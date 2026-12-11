const test = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

test('checkout opt-in sends verification and never subscribes before confirmation', () => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'genius-retard-checkout-consent-'));
  const script = `
    const Module = require('node:module');
    let checkoutParams;
    let email;
    class FakeStripe {
      constructor() {
        this.checkout = { sessions: { create: async (params) => {
          checkoutParams = params;
          return { url: 'https://checkout.stripe.com/c/pay/cs_test_example' };
        } } };
      }
    }
    const originalLoad = Module._load;
    Module._load = function(request, parent, isMain) {
      if (request === 'stripe') return FakeStripe;
      return originalLoad.call(this, request, parent, isMain);
    };
    global.fetch = async (url, options) => {
      email = JSON.parse(options.body);
      return { ok: true, status: 202 };
    };
    const checkout = require(process.env.CHECKOUT_API);
    const verify = require(process.env.VERIFY_API);
    const { getStore } = require(process.env.STORE_MODULE);
    function response() {
      return {
        statusCode: 200,
        headers: {},
        status(code) { this.statusCode = code; return this; },
        setHeader(name, value) { this.headers[name] = value; },
        json(body) { this.body = body; return this; }
      };
    }
    async function call(handler, req) {
      const res = response();
      await handler(req, res);
      return res;
    }
    (async () => {
      const req = {
        method: 'POST',
        body: {
          items: [{ size: 'M', quantity: 1 }],
          name: 'Checkout Buyer',
          email: 'checkout@example.com',
          phone: '+12125550123',
          marketingConsent: true
        }
      };
      const created = await call(checkout, req);
      const store = await getStore();
      const pendingEmails = await store.listMarketingEmails();
      const token = new URL(email.recipients[0].verificationUrl).searchParams.get('token');
      const confirmed = await call(verify, { method: 'POST', body: { token } });
      process.env.EMAIL_API_URL = '';
      const unconfigured = await call(checkout, req);
      process.stdout.write(JSON.stringify({
        created: created.statusCode,
        consentStatus: created.body.consentVerification,
        metadataHasNoConsentClaim: !Object.hasOwn(checkoutParams.metadata, 'marketing_consent'),
        pendingEmails: pendingEmails.length,
        confirmed: confirmed.statusCode,
        emailAfterConfirm: (await store.listMarketingEmails()).length,
        unconfigured: unconfigured.statusCode,
        unconfiguredConsentStatus: unconfigured.body.consentVerification
      }));
    })().catch((error) => {
      console.error(error);
      process.exitCode = 1;
    });
  `;

  try {
    const output = execFileSync(process.execPath, ['-e', script], {
      cwd: directory,
      encoding: 'utf8',
      env: {
        ...process.env,
        NODE_ENV: 'development',
        VERCEL_ENV: '',
        COMMERCE_MODE: 'test',
        STRIPE_SECRET_KEY: 'sk_test_placeholder',
        STRIPE_WEBHOOK_SECRET: 'whsec_placeholder',
        PRINTFUL_VARIANTS_JSON: '{"S":101,"M":102,"L":103}',
        APP_BASE_URL: 'http://localhost:3000',
        EMAIL_API_URL: 'https://email.example.test/send',
        EMAIL_API_KEY: 'test-gateway-key',
        EMAIL_FROM: 'Genius Retard <drops@example.test>',
        CONSENT_VERIFICATION_SECRET: 'test-consent-secret-with-more-than-thirty-two-characters',
        CHECKOUT_API: path.resolve(__dirname, '../api/checkout.js'),
        VERIFY_API: path.resolve(__dirname, '../api/verify-consent.js'),
        STORE_MODULE: path.resolve(__dirname, '../lib/store.js')
      }
    });

    assert.deepEqual(JSON.parse(output), {
      created: 200,
      consentStatus: 'sent',
      metadataHasNoConsentClaim: true,
      pendingEmails: 0,
      confirmed: 200,
      emailAfterConfirm: 1,
      unconfigured: 200,
      unconfiguredConsentStatus: 'not_configured'
    });
  } finally {
    fs.rmSync(directory, { recursive: true, force: true });
  }
});
