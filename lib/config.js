const PRODUCT_NAME = 'THOUSAND THINGS OVERSIZED TEE';
const SIZES = ['S', 'M', 'L', 'XL', '2XL'];
const COMMERCE_MODES = ['test', 'live'];

function getCommerceMode(env = process.env) {
  const mode = env.COMMERCE_MODE || 'test';
  if (!COMMERCE_MODES.includes(mode)) {
    throw new Error('COMMERCE_MODE must be either test or live.');
  }
  return mode;
}

function stripeKeyMatchesMode(secretKey, mode) {
  return mode === 'live'
    ? /^sk_live_/.test(secretKey || '')
    : /^sk_test_/.test(secretKey || '');
}

function parseVariantMap(value = '{}') {
  let parsed;
  try {
    parsed = JSON.parse(value);
  } catch {
    throw new Error('PRINTFUL_VARIANTS_JSON must be valid JSON.');
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new Error('PRINTFUL_VARIANTS_JSON must be a size-to-variant object.');
  }

  const variants = {};
  for (const [size, rawId] of Object.entries(parsed)) {
    if (!SIZES.includes(size)) {
      throw new Error(`Unsupported Printful size: ${size}.`);
    }
    const id = String(rawId);
    if (!/^[1-9]\d*$/.test(id) || !Number.isSafeInteger(Number(id))) {
      throw new Error(`Printful variant ID for ${size} must be a positive numeric sync variant ID.`);
    }
    variants[size] = Number(id);
  }
  return variants;
}

function integerSetting(env, name, fallback, minimum = 0) {
  const raw = env[name];
  const value = raw === undefined || raw === '' ? fallback : Number(raw);
  if (!Number.isSafeInteger(value) || value < minimum) {
    throw new Error(`${name} must be an integer of at least ${minimum}.`);
  }
  return value;
}

function getPublicConfig(env = process.env) {
  const { verificationConfigError } = require('./consent');
  const variants = parseVariantMap(env.PRINTFUL_VARIANTS_JSON);
  const mode = getCommerceMode(env);
  const production = env.NODE_ENV === 'production' || env.VERCEL_ENV === 'production' || env.VERCEL_ENV === 'preview';
  const stripeConfigured = stripeKeyMatchesMode(env.STRIPE_SECRET_KEY, mode) && Boolean(env.STRIPE_WEBHOOK_SECRET);
  const fulfillmentConfigured = Boolean(
    env.PRINTFUL_API_TOKEN &&
    env.PRINTFUL_STORE_ID &&
    Object.keys(variants).length
  );
  const checkoutReady = Boolean(
    stripeConfigured &&
    (mode === 'test' || fulfillmentConfigured) &&
    Object.keys(variants).length &&
    (!production || (env.DATABASE_URL && env.APP_BASE_URL))
  );
  return {
    productName: PRODUCT_NAME,
    currency: 'usd',
    checkoutMode: mode,
    priceCents: integerSetting(env, 'PRODUCT_PRICE_CENTS', 4800, 1),
    shippingCents: integerSetting(env, 'SHIPPING_PRICE_CENTS', 695),
    freeShippingThresholdCents: integerSetting(env, 'FREE_SHIPPING_THRESHOLD_CENTS', 12000, 1),
    availableSizes: Object.keys(variants),
    checkoutReady,
    fulfillmentEnabled: mode === 'live' && checkoutReady,
    consentVerificationReady: !verificationConfigError(env)
  };
}

function getBaseUrl(env = process.env) {
  const configured = env.APP_BASE_URL;
  if (configured) {
    const url = new URL(configured);
    const production = env.NODE_ENV === 'production' || env.VERCEL_ENV === 'production' || env.VERCEL_ENV === 'preview';
    if (url.protocol !== 'https:' && !(!production && url.hostname === 'localhost')) {
      throw new Error('APP_BASE_URL must use HTTPS outside local development.');
    }
    return url.origin;
  }
  if (env.NODE_ENV !== 'production' && env.VERCEL_ENV !== 'production' && env.VERCEL_ENV !== 'preview') return 'http://localhost:3000';
  throw new Error('APP_BASE_URL must be configured for production.');
}

module.exports = {
  PRODUCT_NAME,
  SIZES,
  getCommerceMode,
  getBaseUrl,
  getPublicConfig,
  integerSetting,
  parseVariantMap,
  stripeKeyMatchesMode
};
