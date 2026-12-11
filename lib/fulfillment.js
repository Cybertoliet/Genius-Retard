const { parseVariantMap } = require('./config');

async function createPrintfulOrder(order, env = process.env, fetchImpl = fetch) {
  if (env.COMMERCE_MODE !== 'live') {
    throw new Error('Printful fulfillment is disabled unless COMMERCE_MODE is live.');
  }
  if (order.orderStatus !== 'paid') {
    throw new Error('Printful fulfillment is permitted only for paid orders.');
  }
  if (!env.PRINTFUL_API_TOKEN || !env.PRINTFUL_STORE_ID) {
    throw new Error('Printful API credentials are not configured.');
  }
  if (!order.shippingAddress || !order.customerEmail || !Array.isArray(order.items) || order.items.length === 0) {
    throw new Error('The paid order is missing required fulfillment details.');
  }

  const variants = parseVariantMap(env.PRINTFUL_VARIANTS_JSON);
  const items = order.items.map((item) => {
    if (!Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 10) {
      throw new Error('The paid order contains an invalid item quantity.');
    }
    const syncVariantId = variants[item.size];
    if (!syncVariantId || Number(item.syncVariantId) !== syncVariantId) {
      throw new Error(`Printful variant mapping changed or is missing for size ${item.size}.`);
    }
    return { sync_variant_id: syncVariantId, quantity: item.quantity };
  });
  const address = order.shippingAddress;
  if (address.country !== 'US') throw new Error('Printful fulfillment is currently limited to US shipping addresses.');

  const response = await fetchImpl('https://api.printful.com/orders', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.PRINTFUL_API_TOKEN}`,
      'X-PF-Store-Id': String(env.PRINTFUL_STORE_ID),
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      external_id: `stripe_${order.stripeSessionId}`,
      recipient: {
        name: order.customerName,
        address1: address.line1,
        address2: address.line2 || undefined,
        city: address.city,
        state_code: address.state,
        country_code: address.country,
        zip: address.postal_code,
        email: order.customerEmail,
        phone: order.phone || undefined
      },
      items,
      confirm: true
    }),
    signal: AbortSignal.timeout(15000)
  });
  if (!response.ok) {
    throw new Error(`Printful order request failed with HTTP ${response.status}.`);
  }
  const result = await response.json();
  const orderId = result?.result?.id;
  if (!orderId) throw new Error('Printful did not return an order ID.');
  return { orderId: String(orderId) };
}

module.exports = { createPrintfulOrder };
