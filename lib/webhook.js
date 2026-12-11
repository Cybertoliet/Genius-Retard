const { EMAIL_PATTERN, MAX_QUANTITY } = require('./commerce');
const { SIZES } = require('./config');

function readPaidOrder(session) {
  let items = [];
  let fulfillmentError = null;
  try {
    const rawItems = JSON.parse(session.metadata?.cart || 'null');
    if (!Array.isArray(rawItems) || rawItems.length < 1 || rawItems.length > SIZES.length) {
      throw new Error('missing items');
    }
    items = rawItems.map((item) => {
      if (
        !SIZES.includes(item.size) ||
        !Number.isInteger(item.quantity) ||
        item.quantity < 1 ||
        item.quantity > MAX_QUANTITY ||
        !Number.isSafeInteger(Number(item.syncVariantId)) ||
        Number(item.syncVariantId) < 1
      ) {
        throw new Error('invalid item');
      }
      return {
        size: item.size,
        quantity: item.quantity,
        syncVariantId: Number(item.syncVariantId)
      };
    });
  } catch {
    fulfillmentError = 'Verified payment is missing valid product metadata; review before fulfillment.';
  }

  const customerDetails = session.customer_details || {};
  const shipping = session.shipping_details || {};
  const address = shipping.address || customerDetails.address || null;
  const email = String(customerDetails.email || session.customer_email || '').trim().toLowerCase();
  const customerName = String(shipping.name || customerDetails.name || session.metadata?.customer_name || '').trim();
  const phone = customerDetails.phone || session.metadata?.customer_phone || null;
  const validAddress = Boolean(
    address?.line1 && address?.city && address?.state && address?.postal_code && address?.country === 'US'
  );
  if (!email || !EMAIL_PATTERN.test(email) || !customerName || !phone || !validAddress) {
    fulfillmentError = 'Verified payment is missing customer or US shipping details; review before fulfillment.';
  }

  return {
    stripeSessionId: session.id,
    stripePaymentIntentId: typeof session.payment_intent === 'string' ? session.payment_intent : null,
    customerEmail: email && EMAIL_PATTERN.test(email) ? email : null,
    customerName: customerName || null,
    phone,
    shippingAddress: address,
    amountTotal: session.amount_total,
    currency: String(session.currency).toLowerCase(),
    items,
    marketingConsent: session.metadata?.marketing_consent === 'yes',
    orderStatus: 'paid',
    fulfillmentStatus: fulfillmentError ? 'needs_attention' : 'pending',
    fulfillmentError
  };
}

async function processStripeEvent(event, { store, fulfill, mode = 'test' }) {
  if (!['checkout.session.completed', 'checkout.session.async_payment_succeeded'].includes(event.type)) {
    return { status: 'ignored_event' };
  }
  if (!['test', 'live'].includes(mode)) {
    throw new Error('Stripe processing mode must be either test or live.');
  }
  const session = event.data?.object;
  if (event.livemode !== (mode === 'live') || session?.livemode !== (mode === 'live')) {
    return { status: 'mode_mismatch' };
  }
  if (!session || session.mode !== 'payment' || session.payment_status !== 'paid') {
    return { status: 'unpaid' };
  }
  if (
    typeof session.id !== 'string' ||
    !Number.isSafeInteger(session.amount_total) ||
    session.amount_total < 1 ||
    String(session.currency || '').toLowerCase() !== 'usd'
  ) {
    throw new Error('Verified paid session is missing a valid USD amount or checkout reference.');
  }

  const order = readPaidOrder(session);
  if (mode === 'test' && !order.fulfillmentError) {
    order.fulfillmentStatus = 'test_mode_skipped';
    order.fulfillmentError = 'Test-mode payment recorded; Printful fulfillment is disabled.';
  }
  const saved = await store.recordPaidOrder(order);
  if (!saved.created) return { status: 'already_recorded' };
  if (saved.order.fulfillmentStatus === 'test_mode_skipped') {
    return { status: 'recorded_test_mode' };
  }
  if (saved.order.fulfillmentStatus !== 'pending') {
    return { status: 'recorded_needs_attention' };
  }

  const claimed = await store.claimFulfillment(session.id);
  if (!claimed) return { status: 'already_claimed' };

  try {
    const result = await fulfill(claimed);
    await store.updateFulfillment(session.id, {
      status: 'submitted',
      printfulOrderId: result.orderId
    });
    return { status: 'fulfilled' };
  } catch (error) {
    await store.updateFulfillment(session.id, {
      status: 'needs_attention',
      error: 'Paid order saved, but Printful submission failed; reconcile before retrying.'
    });
    return { status: 'fulfillment_attention', error };
  }
}

module.exports = { processStripeEvent, readPaidOrder };
