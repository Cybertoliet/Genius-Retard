const test = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

test('newsletter consent persists and a signed unsubscribe clears it', () => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'genius-retard-crm-api-'));
  const script = `
    const { createHmac } = require('node:crypto');
    const newsletter = require(process.env.NEWSLETTER_API);
    const unsubscribe = require(process.env.UNSUBSCRIBE_API);
    const admin = require(process.env.ADMIN_API);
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
      const email = 'drop-list@example.com';
      const rejectedSignup = await call(newsletter, {
        method: 'POST', body: { email, consent: false }
      });
      const signup = await call(newsletter, {
        method: 'POST', body: { email, name: 'Drop Fan', consent: true }
      });
      const token = createHmac('sha256', process.env.UNSUBSCRIBE_SECRET).update(email).digest('hex');
      const rejectedUnsubscribe = await call(unsubscribe, {
        method: 'POST', body: { email, token: '0'.repeat(64) }
      });
      const optedOut = await call(unsubscribe, {
        method: 'POST', body: { email, token }
      });
      const adminDenied = await call(admin, { method: 'GET', headers: {} });
      const statusPending = await call(require(process.env.ORDER_STATUS_API), {
        method: 'GET', query: { session_id: 'cs_test_notrecorded' }
      });
      const customer = (await (await getStore()).listAdminRecords()).customers[0];
      process.stdout.write(JSON.stringify({
        rejectedSignup: rejectedSignup.statusCode,
        signup: signup.statusCode,
        rejectedUnsubscribe: rejectedUnsubscribe.statusCode,
        optedOut: optedOut.statusCode,
        adminDenied: adminDenied.statusCode,
        statusPending: statusPending.statusCode,
        marketingConsent: customer.marketingConsent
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
        UNSUBSCRIBE_SECRET: 'test-secret-that-is-at-least-thirty-two-characters',
        NEWSLETTER_API: apiPath('newsletter'),
        UNSUBSCRIBE_API: apiPath('unsubscribe'),
        ADMIN_API: apiPath('admin'),
        ORDER_STATUS_API: apiPath('order-status'),
        STORE_MODULE: path.resolve(__dirname, '../lib/store.js')
      }
    });

    assert.deepEqual(JSON.parse(output), {
      rejectedSignup: 400,
      signup: 201,
      rejectedUnsubscribe: 400,
      optedOut: 200,
      adminDenied: 401,
      statusPending: 202,
      marketingConsent: false
    });
  } finally {
    fs.rmSync(directory, { recursive: true, force: true });
  }
});
