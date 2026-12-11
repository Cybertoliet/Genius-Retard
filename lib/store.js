const fs = require('node:fs/promises');
const path = require('node:path');
const { randomUUID } = require('node:crypto');

const DATA_FILE = path.join(process.cwd(), '.data', 'store.json');
let pool;
let schemaPromise;
let localConsentMigrationPromise;
let localWriteQueue = Promise.resolve();

function isProduction(env = process.env) {
  return env.NODE_ENV === 'production' || env.VERCEL_ENV === 'production' || env.VERCEL_ENV === 'preview';
}

async function getPool(env = process.env) {
  if (!env.DATABASE_URL) {
    throw new Error('DATABASE_URL is required for the production data store.');
  }
  if (!pool) {
    const { Pool } = require('pg');
    const options = { connectionString: env.DATABASE_URL };
    if (env.DATABASE_SSL === 'true') options.ssl = { rejectUnauthorized: true };
    pool = new Pool(options);
  }
  if (!schemaPromise) {
    schemaPromise = pool.query(`
      CREATE TABLE IF NOT EXISTS customers (
        email TEXT PRIMARY KEY,
        name TEXT,
        phone TEXT,
        address JSONB,
        marketing_consent BOOLEAN NOT NULL DEFAULT FALSE,
        consent_source TEXT,
        consent_at TIMESTAMPTZ,
        marketing_unsubscribed_at TIMESTAMPTZ,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
      ALTER TABLE customers ADD COLUMN IF NOT EXISTS marketing_unsubscribed_at TIMESTAMPTZ;
      UPDATE customers
      SET marketing_consent = FALSE, marketing_unsubscribed_at = COALESCE(marketing_unsubscribed_at, NOW()), updated_at = NOW()
      WHERE marketing_consent = TRUE AND consent_source IN ('stripe_checkout', 'newsletter_signup');
      CREATE TABLE IF NOT EXISTS orders (
        stripe_session_id TEXT PRIMARY KEY,
        stripe_payment_intent_id TEXT,
        customer_email TEXT,
        customer_name TEXT,
        phone TEXT,
        shipping_address JSONB,
        amount_total INTEGER NOT NULL,
        currency TEXT NOT NULL,
        items JSONB NOT NULL,
        order_status TEXT NOT NULL CHECK (order_status = 'paid'),
        fulfillment_status TEXT NOT NULL,
        printful_order_id TEXT,
        fulfillment_error TEXT,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
      CREATE INDEX IF NOT EXISTS orders_customer_email_idx ON orders(customer_email);
      CREATE INDEX IF NOT EXISTS orders_created_at_idx ON orders(created_at DESC);
      CREATE TABLE IF NOT EXISTS consent_verifications (
        nonce TEXT PRIMARY KEY,
        email TEXT NOT NULL,
        name TEXT,
        source TEXT NOT NULL,
        expires_at TIMESTAMPTZ NOT NULL,
        consumed_at TIMESTAMPTZ,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
      CREATE INDEX IF NOT EXISTS consent_verifications_expiry_idx ON consent_verifications(expires_at);
    `).catch((error) => {
      schemaPromise = undefined;
      throw error;
    });
  }
  await schemaPromise;
  return pool;
}

async function readLocalFile() {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  try {
    const raw = await fs.readFile(DATA_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed.customers) || !Array.isArray(parsed.orders)) {
      throw new Error('Local store data has an invalid shape.');
    }
    return parsed;
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    return { customers: [], orders: [], consentVerifications: [] };
  }
}

async function writeLocalFile(data) {
  const temporary = `${DATA_FILE}.${randomUUID()}.tmp`;
  await fs.writeFile(temporary, JSON.stringify(data, null, 2), { mode: 0o600 });
  await fs.rename(temporary, DATA_FILE);
}

function mutateLocal(mutator) {
  const result = localWriteQueue.then(async () => {
    const data = await readLocalFile();
    const output = await mutator(data);
    await writeLocalFile(data);
    return output;
  });
  localWriteQueue = result.then(() => undefined, () => undefined);
  return result;
}

function normalizeOrder(row) {
  if (!row) return null;
  return {
    stripeSessionId: row.stripeSessionId ?? row.stripe_session_id,
    stripePaymentIntentId: row.stripePaymentIntentId ?? row.stripe_payment_intent_id,
    customerEmail: row.customerEmail ?? row.customer_email,
    customerName: row.customerName ?? row.customer_name,
    phone: row.phone,
    shippingAddress: row.shippingAddress ?? row.shipping_address,
    amountTotal: row.amountTotal ?? row.amount_total,
    currency: row.currency,
    items: row.items,
    orderStatus: row.orderStatus ?? row.order_status,
    fulfillmentStatus: row.fulfillmentStatus ?? row.fulfillment_status,
    printfulOrderId: row.printfulOrderId ?? row.printful_order_id,
    fulfillmentError: row.fulfillmentError ?? row.fulfillment_error,
    createdAt: row.createdAt ?? row.created_at,
    updatedAt: row.updatedAt ?? row.updated_at
  };
}

class PostgresStore {
  constructor(connection) {
    this.connection = connection;
  }

  async recordPaidOrder(order) {
    const client = await this.connection.connect();
    try {
      await client.query('BEGIN');
      const inserted = await client.query(`
        INSERT INTO orders (
          stripe_session_id, stripe_payment_intent_id, customer_email, customer_name, phone,
          shipping_address, amount_total, currency, items, order_status, fulfillment_status, fulfillment_error
        ) VALUES ($1, $2, $3, $4, $5, $6::jsonb, $7, $8, $9::jsonb, 'paid', $10, $11)
        ON CONFLICT (stripe_session_id) DO NOTHING
        RETURNING *
      `, [
        order.stripeSessionId,
        order.stripePaymentIntentId,
        order.customerEmail,
        order.customerName,
        order.phone,
        order.shippingAddress ? JSON.stringify(order.shippingAddress) : null,
        order.amountTotal,
        order.currency,
        JSON.stringify(order.items),
        order.fulfillmentStatus,
        order.fulfillmentError
      ]);
      let row = inserted.rows[0];
      const created = Boolean(row);
      if (!row) {
        const existing = await client.query('SELECT * FROM orders WHERE stripe_session_id = $1', [order.stripeSessionId]);
        row = existing.rows[0];
        if (!row) throw new Error('Stripe order conflict could not be resolved.');
      } else if (order.customerEmail) {
        await client.query(`
          INSERT INTO customers (email, name, phone, address, marketing_consent, consent_source, consent_at)
          VALUES ($1, $2, $3, $4::jsonb, FALSE, NULL, NULL)
          ON CONFLICT (email) DO UPDATE SET
            name = COALESCE(EXCLUDED.name, customers.name),
            phone = COALESCE(EXCLUDED.phone, customers.phone),
            address = COALESCE(EXCLUDED.address, customers.address),
            updated_at = NOW()
        `, [
          order.customerEmail,
          order.customerName,
          order.phone,
          order.shippingAddress ? JSON.stringify(order.shippingAddress) : null
        ]);
      }
      await client.query('COMMIT');
      return { order: normalizeOrder(row), created };
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }

  async claimFulfillment(sessionId) {
    const result = await this.connection.query(`
      UPDATE orders SET fulfillment_status = 'submitting', updated_at = NOW()
      WHERE stripe_session_id = $1 AND order_status = 'paid' AND fulfillment_status = 'pending'
      RETURNING *
    `, [sessionId]);
    return normalizeOrder(result.rows[0]);
  }

  async updateFulfillment(sessionId, { status, printfulOrderId = null, error = null }) {
    await this.connection.query(`
      UPDATE orders SET fulfillment_status = $2, printful_order_id = COALESCE($3, printful_order_id),
        fulfillment_error = $4, updated_at = NOW()
      WHERE stripe_session_id = $1 AND order_status = 'paid'
    `, [sessionId, status, printfulOrderId, error]);
  }

  async getOrder(sessionId) {
    const result = await this.connection.query('SELECT * FROM orders WHERE stripe_session_id = $1', [sessionId]);
    return normalizeOrder(result.rows[0]);
  }

  async listAdminRecords() {
    const [customers, orders] = await Promise.all([
      this.connection.query('SELECT email, name, phone, address, marketing_consent, consent_source, consent_at, created_at FROM customers ORDER BY updated_at DESC LIMIT 500'),
      this.connection.query('SELECT * FROM orders ORDER BY created_at DESC LIMIT 500')
    ]);
    return {
      customers: customers.rows,
      orders: orders.rows.map(normalizeOrder)
    };
  }

  async listMarketingEmails() {
    const result = await this.connection.query('SELECT email FROM customers WHERE marketing_consent = TRUE ORDER BY created_at');
    return result.rows.map((row) => row.email);
  }

  async unsubscribeCustomer(email) {
    const client = await this.connection.connect();
    try {
      await client.query('BEGIN');
      await client.query(`
        UPDATE consent_verifications SET consumed_at = NOW()
        WHERE email = $1 AND consumed_at IS NULL
      `, [email]);
      const result = await client.query(`
        UPDATE customers SET marketing_consent = FALSE, marketing_unsubscribed_at = NOW(), updated_at = NOW()
        WHERE email = $1 AND marketing_consent = TRUE
        RETURNING email
      `, [email]);
      await client.query('COMMIT');
      return result.rowCount > 0;
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }

  async createConsentVerification({ nonce, email, name, source, expiresAt }) {
    await this.connection.query(`
      INSERT INTO consent_verifications (nonce, email, name, source, expires_at)
      VALUES ($1, $2, $3, $4, $5)
    `, [nonce, email, name || null, source, expiresAt]);
  }

  async confirmConsentVerification({ nonce, expiresAt }) {
    const client = await this.connection.connect();
    try {
      await client.query('BEGIN');
      const result = await client.query(`
        SELECT nonce, email, name, source FROM consent_verifications
        WHERE nonce = $1 AND consumed_at IS NULL AND expires_at = $2 AND expires_at > NOW()
        FOR UPDATE
      `, [nonce, expiresAt]);
      const verification = result.rows[0];
      if (!verification) {
        await client.query('COMMIT');
        return false;
      }
      await client.query(`
        UPDATE consent_verifications SET consumed_at = NOW()
        WHERE email = $1 AND consumed_at IS NULL
      `, [verification.email]);
      await client.query(`
        INSERT INTO customers (email, name, marketing_consent, consent_source, consent_at, marketing_unsubscribed_at)
        VALUES ($1, $2, TRUE, $3, NOW(), NULL)
        ON CONFLICT (email) DO UPDATE SET
          name = COALESCE(EXCLUDED.name, customers.name),
          marketing_consent = TRUE,
          consent_source = EXCLUDED.consent_source,
          consent_at = NOW(),
          marketing_unsubscribed_at = NULL,
          updated_at = NOW()
      `, [verification.email, verification.name, `${verification.source}_verified`]);
      await client.query('COMMIT');
      return true;
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }
}

class LocalStore {
  async revokeUnverifiedMarketingConsent() {
    return mutateLocal((data) => {
      data.customers.forEach((customer) => {
        if (customer.marketingConsent && ['stripe_checkout', 'newsletter_signup'].includes(customer.consentSource)) {
          customer.marketingConsent = false;
          customer.marketingUnsubscribedAt = customer.marketingUnsubscribedAt || new Date().toISOString();
          customer.updatedAt = customer.marketingUnsubscribedAt;
        }
      });
    });
  }

  async recordPaidOrder(order) {
    return mutateLocal((data) => {
      const existing = data.orders.find((candidate) => candidate.stripeSessionId === order.stripeSessionId);
      if (existing) return { order: existing, created: false };

      if (order.customerEmail) {
        const index = data.customers.findIndex((customer) => customer.email === order.customerEmail);
        const current = index < 0 ? null : data.customers[index];
        const now = new Date().toISOString();
        const next = {
          email: order.customerEmail,
          name: order.customerName || current?.name || null,
          phone: order.phone || current?.phone || null,
          address: order.shippingAddress || current?.address || null,
          marketingConsent: Boolean(current?.marketingConsent),
          consentSource: current?.consentSource || null,
          consentAt: current?.consentAt || null,
          marketingUnsubscribedAt: current?.marketingUnsubscribedAt || null,
          createdAt: current?.createdAt || now,
          updatedAt: now
        };
        if (index < 0) data.customers.push(next);
        else data.customers[index] = next;
      }
      const created = { ...order, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
      data.orders.push(created);
      return { order: created, created: true };
    });
  }

  async claimFulfillment(sessionId) {
    return mutateLocal((data) => {
      const order = data.orders.find((candidate) => candidate.stripeSessionId === sessionId);
      if (!order || order.orderStatus !== 'paid' || order.fulfillmentStatus !== 'pending') return null;
      order.fulfillmentStatus = 'submitting';
      order.updatedAt = new Date().toISOString();
      return order;
    });
  }

  async updateFulfillment(sessionId, { status, printfulOrderId = null, error = null }) {
    return mutateLocal((data) => {
      const order = data.orders.find((candidate) => candidate.stripeSessionId === sessionId);
      if (!order || order.orderStatus !== 'paid') return;
      order.fulfillmentStatus = status;
      if (printfulOrderId) order.printfulOrderId = printfulOrderId;
      order.fulfillmentError = error;
      order.updatedAt = new Date().toISOString();
    });
  }

  async getOrder(sessionId) {
    const data = await readLocalFile();
    return data.orders.find((order) => order.stripeSessionId === sessionId) || null;
  }

  async listAdminRecords() {
    const data = await readLocalFile();
    return {
      customers: data.customers.slice().sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).slice(0, 500),
      orders: data.orders.slice().sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 500)
    };
  }

  async listMarketingEmails() {
    const data = await readLocalFile();
    return data.customers.filter((customer) => customer.marketingConsent).map((customer) => customer.email);
  }

  async unsubscribeCustomer(email) {
    return mutateLocal((data) => {
      const customer = data.customers.find((candidate) => candidate.email === email);
      if (!customer || !customer.marketingConsent) return false;
      customer.marketingConsent = false;
      customer.marketingUnsubscribedAt = new Date().toISOString();
      customer.updatedAt = customer.marketingUnsubscribedAt;
      if (!Array.isArray(data.consentVerifications)) data.consentVerifications = [];
      data.consentVerifications.forEach((entry) => {
        if (entry.email === email && !entry.consumedAt) entry.consumedAt = customer.marketingUnsubscribedAt;
      });
      return true;
    });
  }

  async createConsentVerification({ nonce, email, name, source, expiresAt }) {
    return mutateLocal((data) => {
      if (!Array.isArray(data.consentVerifications)) data.consentVerifications = [];
      data.consentVerifications.push({ nonce, email, name: name || null, source, expiresAt, consumedAt: null });
      data.consentVerifications = data.consentVerifications.filter((entry) => Date.parse(entry.expiresAt) > Date.now());
    });
  }

  async confirmConsentVerification({ nonce, expiresAt }) {
    return mutateLocal((data) => {
      if (!Array.isArray(data.consentVerifications)) data.consentVerifications = [];
      const verification = data.consentVerifications.find((entry) =>
        entry.nonce === nonce &&
        entry.expiresAt === expiresAt &&
        !entry.consumedAt &&
        Date.parse(entry.expiresAt) > Date.now()
      );
      if (!verification) return false;
      verification.consumedAt = new Date().toISOString();
      const index = data.customers.findIndex((customer) => customer.email === verification.email);
      const current = index < 0 ? null : data.customers[index];
      const now = new Date().toISOString();
      const customer = {
        email: verification.email,
        name: verification.name || current?.name || null,
        phone: current?.phone || null,
        address: current?.address || null,
        marketingConsent: true,
        consentSource: `${verification.source}_verified`,
        consentAt: now,
        marketingUnsubscribedAt: null,
        createdAt: current?.createdAt || now,
        updatedAt: now
      };
      if (index < 0) data.customers.push(customer);
      else data.customers[index] = customer;
      data.consentVerifications.forEach((entry) => {
        if (entry.email === verification.email && !entry.consumedAt) entry.consumedAt = now;
      });
      return true;
    });
  }
}

async function getStore(env = process.env) {
  if (env.DATABASE_URL) {
    const connection = await getPool(env);
    return new PostgresStore(connection);
  }
  if (isProduction(env)) throw new Error('DATABASE_URL must be configured before production traffic is enabled.');
  const store = new LocalStore();
  if (!localConsentMigrationPromise) {
    localConsentMigrationPromise = store.revokeUnverifiedMarketingConsent().catch((error) => {
      localConsentMigrationPromise = undefined;
      throw error;
    });
  }
  await localConsentMigrationPromise;
  return store;
}

module.exports = { getStore };
