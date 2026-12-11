const { PRODUCT_NAME, getBaseUrl, integerSetting, parseVariantMap } = require('./config');

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_QUANTITY = 10;

function normalizeCart(input, env = process.env) {
  if (!Array.isArray(input) || input.length < 1 || input.length > 5) {
    throw new Error('Choose at least one size before checkout.');
  }

  const variants = parseVariantMap(env.PRINTFUL_VARIANTS_JSON);
  const seen = new Set();
  return input.map((item) => {
    if (!item || typeof item !== 'object') throw new Error('Your bag contains an invalid item.');
    const { size, quantity } = item;
    if (typeof size !== 'string' || !Object.hasOwn(variants, size)) {
      throw new Error(`Size ${String(size || '')} is not available for checkout.`);
    }
    if (seen.has(size)) throw new Error('Combine quantities for each size in your bag.');
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > MAX_QUANTITY) {
      throw new Error(`Quantity must be between 1 and ${MAX_QUANTITY}.`);
    }
    seen.add(size);
    return { size, quantity, syncVariantId: variants[size] };
  });
}

function buildCheckoutSessionParams({
  cart,
  customerEmail,
  customerName,
  customerPhone,
  marketingConsent,
  env = process.env
}) {
  const items = normalizeCart(cart, env);
  const email = String(customerEmail || '').trim().toLowerCase();
  if (!EMAIL_PATTERN.test(email) || email.length > 254) {
    throw new Error('Enter a valid email address to continue.');
  }

  const name = String(customerName || '').trim().slice(0, 120);
  if (!name) throw new Error('Enter your name to continue.');
  const phone = String(customerPhone || '').trim();
  const phoneDigits = phone.replace(/\D/g, '');
  if (!/^\+?[0-9\s().-]{7,20}$/.test(phone) || phoneDigits.length < 7 || phoneDigits.length > 15) {
    throw new Error('Enter a valid phone number for shipping updates.');
  }

  const priceCents = integerSetting(env, 'PRODUCT_PRICE_CENTS', 4800, 1);
  const shippingCents = integerSetting(env, 'SHIPPING_PRICE_CENTS', 695);
  const freeShippingThreshold = integerSetting(env, 'FREE_SHIPPING_THRESHOLD_CENTS', 12000, 1);
  const subtotal = items.reduce((sum, item) => sum + item.quantity * priceCents, 0);
  const shippingAmount = subtotal >= freeShippingThreshold ? 0 : shippingCents;
  const baseUrl = getBaseUrl(env);

  return {
    mode: 'payment',
    customer_email: email,
    billing_address_collection: 'auto',
    shipping_address_collection: { allowed_countries: ['US'] },
    phone_number_collection: { enabled: true },
    line_items: items.map((item) => ({
      quantity: item.quantity,
      price_data: {
        currency: 'usd',
        unit_amount: priceCents,
        product_data: {
          name: `${PRODUCT_NAME} — BLACK / SIZE ${item.size}`,
          description: 'Heavyweight oversized streetwear tee. Printed on demand.'
        }
      }
    })),
    shipping_options: [{
      shipping_rate_data: {
        type: 'fixed_amount',
        fixed_amount: { amount: shippingAmount, currency: 'usd' },
        display_name: shippingAmount === 0 ? 'US Standard Shipping (Free)' : 'US Standard Shipping'
      }
    }],
    metadata: {
      customer_name: name,
      customer_phone: phone,
      marketing_consent: marketingConsent === true ? 'yes' : 'no',
      cart: JSON.stringify(items)
    },
    success_url: `${baseUrl}/success.html?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${baseUrl}/?checkout=cancelled#purchase`
  };
}

module.exports = { EMAIL_PATTERN, MAX_QUANTITY, buildCheckoutSessionParams, normalizeCart };
