const test = require('node:test');
const assert = require('node:assert/strict');
const { createPrintfulOrder } = require('../lib/fulfillment');

const env = {
  COMMERCE_MODE: 'live',
  PRINTFUL_API_TOKEN: 'test-token',
  PRINTFUL_STORE_ID: '12345',
  PRINTFUL_VARIANTS_JSON: '{"L":103}'
};

const paidOrder = {
  stripeSessionId: 'cs_test_abc123',
  orderStatus: 'paid',
  customerEmail: 'buyer@example.com',
  customerName: 'Alex Buyer',
  phone: '+12125550123',
  shippingAddress: {
    line1: '123 Main Street',
    city: 'New York',
    state: 'NY',
    postal_code: '10001',
    country: 'US'
  },
  items: [{ size: 'L', quantity: 1, syncVariantId: 103 }]
};

test('Printful receives a confirmed order only after the paid-order gate', async () => {
  let request;
  const result = await createPrintfulOrder(paidOrder, env, async (url, options) => {
    request = { url, options };
    return { ok: true, json: async () => ({ result: { id: 987 } }) };
  });

  const payload = JSON.parse(request.options.body);
  assert.equal(request.url, 'https://api.printful.com/orders');
  assert.equal(request.options.headers.Authorization, 'Bearer test-token');
  assert.equal(payload.confirm, true);
  assert.equal(payload.external_id, 'stripe_cs_test_abc123');
  assert.deepEqual(payload.items, [{ sync_variant_id: 103, quantity: 1 }]);
  assert.equal(result.orderId, '987');
});

test('Printful is not called for an unpaid order or changed variant mapping', async () => {
  let calls = 0;
  const fetchImpl = async () => { calls += 1; };
  await assert.rejects(createPrintfulOrder({ ...paidOrder, orderStatus: 'pending' }, env, fetchImpl), /only for paid orders/);
  await assert.rejects(createPrintfulOrder(paidOrder, { ...env, PRINTFUL_VARIANTS_JSON: '{"L":999}' }, fetchImpl), /mapping changed/);
  assert.equal(calls, 0);
});

test('Printful is never called in Stripe test mode', async () => {
  let calls = 0;
  await assert.rejects(
    createPrintfulOrder(paidOrder, { ...env, COMMERCE_MODE: 'test' }, async () => { calls += 1; }),
    /disabled unless COMMERCE_MODE is live/
  );
  assert.equal(calls, 0);
});
