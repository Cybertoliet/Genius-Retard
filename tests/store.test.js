const test = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

function runIsolatedStoreScript(script, env = {}) {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'genius-retard-store-'));
  const modulePath = path.resolve(__dirname, '../lib/store.js');
  try {
    return execFileSync(process.execPath, ['-e', script], {
      cwd: directory,
      encoding: 'utf8',
      env: {
        ...process.env,
        NODE_ENV: 'development',
        VERCEL_ENV: '',
        STORE_MODULE: modulePath,
        ...env
      }
    });
  } finally {
    fs.rmSync(directory, { recursive: true, force: true });
  }
}

const duplicateDeliveryScript = `
  const { getStore } = require(process.env.STORE_MODULE);
  (async () => {
    const store = await getStore();
    const order = {
      stripeSessionId: 'cs_test_duplicate',
      customerEmail: 'consent-regression@example.com',
      customerName: 'Test Customer',
      phone: '+12125550123',
      shippingAddress: { country: 'US' },
      amountTotal: 5495,
      currency: 'usd',
      items: [{ size: 'L', quantity: 1, syncVariantId: 103 }],
      marketingConsent: true,
      orderStatus: 'paid',
      fulfillmentStatus: 'test_mode_skipped'
    };
    await store.recordPaidOrder(order);
    const expiresAt = new Date(Date.now() + 60000).toISOString();
    await store.createConsentVerification({
      nonce: 'a'.repeat(43),
      email: order.customerEmail,
      name: order.customerName,
      source: 'newsletter_signup',
      expiresAt
    });
    await store.confirmConsentVerification({
      nonce: 'a'.repeat(43),
      expiresAt
    });
    await store.unsubscribeCustomer(order.customerEmail);
    const duplicate = await store.recordPaidOrder(order);
    const customer = (await store.listAdminRecords()).customers[0];
    process.stdout.write(JSON.stringify({
      duplicateCreated: duplicate.created,
      marketingConsent: customer.marketingConsent
    }));
  })().catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
`;

test('duplicate local paid-order webhook does not resubscribe an unsubscribed customer', () => {
  const output = runIsolatedStoreScript(duplicateDeliveryScript);

  assert.deepEqual(JSON.parse(output), {
    duplicateCreated: false,
    marketingConsent: false
  });
});

test('local store revokes consent created by the former direct-opt-in flow', () => {
  const script = `
    const fs = require('node:fs');
    fs.mkdirSync('.data', { recursive: true });
    fs.writeFileSync('.data/store.json', JSON.stringify({
      customers: [{
        email: 'legacy@example.com',
        marketingConsent: true,
        consentSource: 'stripe_checkout',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }],
      orders: []
    }));
    const { getStore } = require(process.env.STORE_MODULE);
    (async () => {
      const store = await getStore();
      const customer = (await store.listAdminRecords()).customers[0];
      process.stdout.write(JSON.stringify({
        marketingConsent: customer.marketingConsent,
        hasUnsubscribeTimestamp: Boolean(customer.marketingUnsubscribedAt)
      }));
    })().catch((error) => {
      console.error(error);
      process.exitCode = 1;
    });
  `;
  const output = runIsolatedStoreScript(script);

  assert.deepEqual(JSON.parse(output), {
    marketingConsent: false,
    hasUnsubscribeTimestamp: true
  });
});

test('duplicate PostgreSQL paid-order webhook does not update customer consent', () => {
  const script = `
    const Module = require('node:module');
    class FakePool {
      constructor() {
        this.customers = new Map();
        this.orders = new Map();
        this.verifications = new Map();
      }
      async query(sql, values = []) {
        if (sql.includes('CREATE TABLE IF NOT EXISTS customers')) return { rows: [] };
        if (sql.includes('INSERT INTO consent_verifications')) {
          this.verifications.set(values[0], {
            nonce: values[0], email: values[1], name: values[2], source: values[3],
            expires_at: values[4], consumed_at: null
          });
          return { rows: [] };
        }
        if (sql.includes('UPDATE customers SET marketing_consent = FALSE')) {
          const customer = this.customers.get(values[0]);
          if (customer && customer.marketing_consent) {
            customer.marketing_consent = false;
            customer.marketing_unsubscribed_at = new Date().toISOString();
            return { rows: [{ email: customer.email }], rowCount: 1 };
          }
          return { rows: [], rowCount: 0 };
        }
        if (sql.includes('UPDATE consent_verifications SET consumed_at = NOW()')) {
          this.verifications.forEach((verification) => {
            if (verification.email === values[0] && !verification.consumed_at) verification.consumed_at = new Date().toISOString();
          });
          return { rows: [] };
        }
        if (sql.includes('SELECT email, name, phone, address, marketing_consent')) {
          return { rows: [...this.customers.values()] };
        }
        if (sql.includes('SELECT * FROM orders ORDER BY')) {
          return { rows: [...this.orders.values()] };
        }
        throw new Error('Unexpected pool query: ' + sql);
      }
      async connect() {
        return {
          query: async (sql, values = []) => {
            if (sql === 'BEGIN' || sql === 'COMMIT' || sql === 'ROLLBACK') return { rows: [] };
            if (sql.includes('SELECT nonce, email, name, source FROM consent_verifications')) {
              const verification = this.verifications.get(values[0]);
              return {
                rows: verification &&
                  !verification.consumed_at &&
                  verification.expires_at === values[1] &&
                  Date.parse(verification.expires_at) > Date.now()
                  ? [verification]
                  : []
              };
            }
            if (sql.includes('UPDATE consent_verifications SET consumed_at = NOW()')) {
              this.verifications.forEach((verification) => {
                if (verification.email === values[0] && !verification.consumed_at) verification.consumed_at = new Date().toISOString();
              });
              return { rows: [] };
            }
            if (sql.includes('UPDATE customers SET marketing_consent = FALSE')) {
              const customer = this.customers.get(values[0]);
              if (!customer || !customer.marketing_consent) return { rows: [], rowCount: 0 };
              customer.marketing_consent = false;
              customer.marketing_unsubscribed_at = new Date().toISOString();
              return { rows: [{ email: customer.email }], rowCount: 1 };
            }
            if (sql.includes('INSERT INTO orders')) {
              const id = values[0];
              if (this.orders.has(id)) return { rows: [] };
              const row = {
                stripe_session_id: id,
                stripe_payment_intent_id: values[1],
                customer_email: values[2],
                customer_name: values[3],
                phone: values[4],
                shipping_address: JSON.parse(values[5]),
                amount_total: values[6],
                currency: values[7],
                items: JSON.parse(values[8]),
                order_status: 'paid',
                fulfillment_status: values[9],
                fulfillment_error: values[10]
              };
              this.orders.set(id, row);
              return { rows: [row] };
            }
            if (sql.includes('SELECT * FROM orders WHERE stripe_session_id')) {
              return { rows: [this.orders.get(values[0])].filter(Boolean) };
            }
            if (sql.includes('INSERT INTO customers')) {
              if (sql.includes('VALUES ($1, $2, TRUE')) {
                const [email, name, source] = values;
                const current = this.customers.get(email);
                this.customers.set(email, {
                  ...current,
                  email,
                  name: name || current?.name,
                  marketing_consent: true,
                  consent_source: source,
                  consent_at: new Date().toISOString(),
                  marketing_unsubscribed_at: null
                });
              } else {
                const [email, name, phone, address] = values;
                const current = this.customers.get(email);
                this.customers.set(email, {
                  email,
                  name: name || current?.name,
                  phone: phone || current?.phone,
                  address: address ? JSON.parse(address) : current?.address,
                  marketing_consent: Boolean(current?.marketing_consent),
                  consent_source: current?.consent_source,
                  consent_at: current?.consent_at,
                  marketing_unsubscribed_at: current?.marketing_unsubscribed_at
                });
              }
              return { rows: [] };
            }
            throw new Error('Unexpected client query: ' + sql);
          },
          release() {}
        };
      }
    }
    const originalLoad = Module._load;
    Module._load = function(request, parent, isMain) {
      if (request === 'pg') return { Pool: FakePool };
      return originalLoad.call(this, request, parent, isMain);
    };
    const { getStore } = require(process.env.STORE_MODULE);
    (async () => {
      const store = await getStore();
      const order = {
        stripeSessionId: 'cs_live_duplicate',
        customerEmail: 'consent-regression@example.com',
        customerName: 'Test Customer',
        phone: '+12125550123',
        shippingAddress: { line1: '123 Main', city: 'New York', state: 'NY', postal_code: '10001', country: 'US' },
        amountTotal: 5495,
        currency: 'usd',
        items: [{ size: 'L', quantity: 1, syncVariantId: 103 }],
        marketingConsent: true,
        orderStatus: 'paid',
        fulfillmentStatus: 'pending'
      };
      await store.recordPaidOrder(order);
      const expiresAt = new Date(Date.now() + 60000).toISOString();
      await store.createConsentVerification({
        nonce: 'b'.repeat(43),
        email: order.customerEmail,
        name: order.customerName,
        source: 'newsletter_signup',
        expiresAt
      });
      await store.confirmConsentVerification({ nonce: 'b'.repeat(43), expiresAt });
      await store.unsubscribeCustomer(order.customerEmail);
      const duplicate = await store.recordPaidOrder(order);
      const customer = (await store.listAdminRecords()).customers[0];
      process.stdout.write(JSON.stringify({
        duplicateCreated: duplicate.created,
        marketingConsent: customer.marketing_consent
      }));
    })().catch((error) => {
      console.error(error);
      process.exitCode = 1;
    });
  `;
  const output = runIsolatedStoreScript(script, {
    DATABASE_URL: 'postgres://placeholder.invalid/test',
    NODE_ENV: 'production',
    VERCEL_ENV: 'production'
  });

  assert.deepEqual(JSON.parse(output), {
    duplicateCreated: false,
    marketingConsent: false
  });
});
