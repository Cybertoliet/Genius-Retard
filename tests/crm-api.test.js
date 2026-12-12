const test = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

test('newsletter signup requires email confirmation and unsubscribe invalidates confirmation links', () => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'genius-retard-crm-api-'));
  const script = `
    const { createHmac } = require('node:crypto');
    const { createConsentToken } = require(process.env.CONSENT_MODULE);
    const newsletter = require(process.env.NEWSLETTER_API);
    const verify = require(process.env.VERIFY_API);
    const unsubscribe = require(process.env.UNSUBSCRIBE_API);
    const admin = require(process.env.ADMIN_API);
    const { getStore } = require(process.env.STORE_MODULE);
    let delivery;
    global.fetch = async (url, options) => {
      delivery = JSON.parse(options.body);
      return { ok: true, status: 202 };
    };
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
      const email = 'drop-list@example.com';
      const store = await getStore();
      const rejectedSignup = await call(newsletter, { method: 'POST', body: { email, consent: false } });
      const signup = await call(newsletter, { method: 'POST', body: { email, name: 'Drop Fan', consent: true } });
      const pendingBeforeConfirm = await store.listMarketingEmails();
      const token = new URL(delivery.recipients[0].verificationUrl).searchParams.get('token');
      const tampered = token.slice(0, -1) + (token.endsWith('0') ? '1' : '0');
      const rejectedSignature = await call(verify, { method: 'POST', body: { token: tampered } });
      const expiredToken = createConsentToken('a'.repeat(43), new Date(Date.now() - 1000), process.env.CONSENT_VERIFICATION_SECRET);
      const rejectedExpired = await call(verify, { method: 'POST', body: { token: expiredToken } });
      const confirmed = await call(verify, { method: 'POST', body: { token } });
      const replayed = await call(verify, { method: 'POST', body: { token } });
      const confirmedEmails = await store.listMarketingEmails();
      const unsubscribeToken = createHmac('sha256', process.env.UNSUBSCRIBE_SECRET).update(email).digest('hex');
      const optedOut = await call(unsubscribe, { method: 'POST', body: { email, token: unsubscribeToken } });
      const replayAfterOptOut = await call(verify, { method: 'POST', body: { token } });
      process.env.EMAIL_API_URL = '';
      const unconfiguredSignup = await call(newsletter, {
        method: 'POST', body: { email: 'unconfigured@example.com', consent: true }
      });
      const remainingEmails = await store.listMarketingEmails();
      const adminDenied = await call(admin, { method: 'GET', headers: {} });
      const statusPending = await call(require(process.env.ORDER_STATUS_API), {
        method: 'GET', query: { session_id: 'cs_test_notrecorded' }
      });
      process.stdout.write(JSON.stringify({
        rejectedSignup: rejectedSignup.statusCode,
        signup: signup.statusCode,
        signupMessage: signup.body.message,
        pendingBeforeConfirm: pendingBeforeConfirm.length,
        rejectedSignature: rejectedSignature.statusCode,
        rejectedExpired: rejectedExpired.statusCode,
        confirmed: confirmed.statusCode,
        replayed: replayed.statusCode,
        confirmedEmails: confirmedEmails.length,
        optedOut: optedOut.statusCode,
        replayAfterOptOut: replayAfterOptOut.statusCode,
        unconfiguredSignup: unconfiguredSignup.statusCode,
        unconfiguredMessage: unconfiguredSignup.body.error,
        remainingEmails: remainingEmails.length,
        adminDenied: adminDenied.statusCode,
        statusPending: statusPending.statusCode
      }));
    })().catch((error) => {
      console.error(error);
      process.exitCode = 1;
    });
  `;
  const apiPath = (file) => path.resolve(__dirname, `../api/${file}.js`);

  try {
    const output = execFileSync(process.execPath, ['-e', script], {
      cwd: directory,
      encoding: 'utf8',
      env: {
        ...process.env,
        NODE_ENV: 'development',
        VERCEL_ENV: '',
        APP_BASE_URL: 'http://localhost:3000',
        EMAIL_API_URL: 'https://email.example.test/send',
        EMAIL_API_KEY: 'test-gateway-key',
        EMAIL_FROM: 'Genius Retard <drops@example.test>',
        UNSUBSCRIBE_SECRET: 'test-unsubscribe-secret-with-more-than-thirty-two-characters',
        CONSENT_VERIFICATION_SECRET: 'test-consent-secret-with-more-than-thirty-two-characters',
        CONSENT_MODULE: path.resolve(__dirname, '../lib/consent.js'),
        NEWSLETTER_API: apiPath('newsletter'),
        VERIFY_API: apiPath('verify-consent'),
        UNSUBSCRIBE_API: apiPath('unsubscribe'),
        ADMIN_API: apiPath('admin'),
        ORDER_STATUS_API: apiPath('order-status'),
        STORE_MODULE: path.resolve(__dirname, '../lib/store.js')
      }
    });

    assert.deepEqual(JSON.parse(output), {
      rejectedSignup: 400,
      signup: 202,
      signupMessage: 'Check your email and confirm the link to join the dispatch list.',
      pendingBeforeConfirm: 0,
      rejectedSignature: 400,
      rejectedExpired: 400,
      confirmed: 200,
      replayed: 400,
      confirmedEmails: 1,
      optedOut: 200,
      replayAfterOptOut: 400,
      unconfiguredSignup: 503,
      unconfiguredMessage: 'Email verification is not configured; no marketing subscription was created.',
      remainingEmails: 0,
      adminDenied: 401,
      statusPending: 202
    });
  } finally {
    fs.rmSync(directory, { recursive: true, force: true });
  }
});
