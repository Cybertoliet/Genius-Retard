const test = require('node:test');
const assert = require('node:assert/strict');
const { buildCheckoutSessionParams, normalizeCart } = require('../lib/commerce');

const env = {
  APP_BASE_URL: 'https://store.example',
  PRINTFUL_VARIANTS_JSON: '{"S":101,"M":102,"L":103,"XL":104,"2XL":105}',
  PRODUCT_PRICE_CENTS: '4800',
  SHIPPING_PRICE_CENTS: '695',
  FREE_SHIPPING_THRESHOLD_CENTS: '12000'
};

test('checkout prices come from server settings and include only configured sizes', () => {
  const params = buildCheckoutSessionParams({
    cart: [{ size: 'L', quantity: 3 }],
    customerEmail: 'buyer@example.com',
    customerName: 'Alex Buyer',
    customerPhone: '+1 212 555 0123',
    marketingConsent: true,
    env
  });

  assert.equal(params.line_items[0].price_data.unit_amount, 4800);
  assert.equal(params.line_items[0].quantity, 3);
  assert.equal(params.shipping_options[0].shipping_rate_data.fixed_amount.amount, 0);
  assert.equal(JSON.parse(params.metadata.cart)[0].syncVariantId, 103);
  assert.equal(Object.hasOwn(params.metadata, 'marketing_consent'), false);
  assert.equal(params.success_url, 'https://store.example/success.html?session_id={CHECKOUT_SESSION_ID}');
  assert.deepEqual(params.shipping_address_collection.allowed_countries, ['US']);
});

test('checkout rejects forged variants, quantities, duplicate sizes, and invalid customer data', () => {
  assert.throws(() => normalizeCart([{ size: '3XL', quantity: 1 }], env), /not available/);
  assert.throws(() => normalizeCart([{ size: 'L', quantity: 11 }], env), /between 1 and 10/);
  assert.throws(() => normalizeCart([{ size: 'L', quantity: 1 }, { size: 'L', quantity: 1 }], env), /Combine quantities/);
  assert.throws(() => buildCheckoutSessionParams({
    cart: [{ size: 'L', quantity: 1 }],
    customerEmail: 'not-an-email',
    customerName: 'Alex',
    customerPhone: '212-555-0123',
    env
  }), /valid email/);
  assert.throws(() => buildCheckoutSessionParams({
    cart: [{ size: 'L', quantity: 1 }],
    customerEmail: 'buyer@example.com',
    customerName: 'Alex Buyer',
    customerPhone: 'phone',
    env
  }), /valid phone number/);
});

test('checkout never accepts a browser-supplied price or Printful ID', () => {
  const params = buildCheckoutSessionParams({
    cart: [{ size: 'M', quantity: 1, price: 1, syncVariantId: 999999 }],
    customerEmail: 'buyer@example.com',
    customerName: 'Alex Buyer',
    customerPhone: '212-555-0123',
    env
  });
  assert.equal(params.line_items[0].price_data.unit_amount, 4800);
  assert.equal(JSON.parse(params.metadata.cart)[0].syncVariantId, 102);
});
