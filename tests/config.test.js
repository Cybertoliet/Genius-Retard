const test = require('node:test');
const assert = require('node:assert/strict');
const { getCommerceMode, getPublicConfig } = require('../lib/config');

const testEnvironment = {
  COMMERCE_MODE: 'test',
  STRIPE_SECRET_KEY: 'sk_test_example',
  STRIPE_WEBHOOK_SECRET: 'whsec_test_example',
  PRINTFUL_VARIANTS_JSON: '{"S":101,"M":102,"L":103}'
};

test('test mode enables Stripe test checkout without enabling Printful', () => {
  const config = getPublicConfig(testEnvironment);

  assert.equal(config.checkoutReady, true);
  assert.equal(config.checkoutMode, 'test');
  assert.equal(config.fulfillmentEnabled, false);
  assert.equal(config.consentVerificationReady, false);
  assert.deepEqual(config.availableSizes, ['S', 'M', 'L']);
});

test('Stripe key modes must match the configured commerce mode', () => {
  assert.equal(getPublicConfig({
    ...testEnvironment,
    STRIPE_SECRET_KEY: 'sk_live_example'
  }).checkoutReady, false);
  assert.equal(getPublicConfig({
    ...testEnvironment,
    COMMERCE_MODE: 'live',
    STRIPE_SECRET_KEY: 'sk_test_example',
    PRINTFUL_API_TOKEN: 'pf_test',
    PRINTFUL_STORE_ID: '123'
  }).checkoutReady, false);
});

test('live mode requires Printful credentials and configured variants', () => {
  const liveEnvironment = {
    ...testEnvironment,
    COMMERCE_MODE: 'live',
    STRIPE_SECRET_KEY: 'sk_live_example',
    PRINTFUL_API_TOKEN: 'pf_live',
    PRINTFUL_STORE_ID: '123'
  };

  assert.equal(getPublicConfig(liveEnvironment).checkoutReady, true);
  assert.equal(getPublicConfig(liveEnvironment).fulfillmentEnabled, true);
  assert.equal(getPublicConfig({
    ...liveEnvironment,
    PRINTFUL_API_TOKEN: ''
  }).checkoutReady, false);
});

test('Vercel test mode requires its own database and canonical HTTPS URL', () => {
  const previewEnvironment = {
    ...testEnvironment,
    VERCEL_ENV: 'preview',
    DATABASE_URL: 'postgres://preview.example/db',
    APP_BASE_URL: 'https://preview.example'
  };

  assert.equal(getPublicConfig(previewEnvironment).checkoutReady, true);
  assert.equal(getPublicConfig({
    ...previewEnvironment,
    DATABASE_URL: ''
  }).checkoutReady, false);
});

test('commerce mode rejects unknown values and defaults to test', () => {
  assert.equal(getCommerceMode({}), 'test');
  assert.throws(() => getCommerceMode({ COMMERCE_MODE: 'staging' }), /either test or live/);
});
