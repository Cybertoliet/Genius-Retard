const { getStore } = require('../../lib/store');
const { createPrintfulOrder } = require('../../lib/fulfillment');
const { processStripeEvent } = require('../../lib/webhook');
const { verifyStripeEvent } = require('../../lib/stripe-signature');
const { getPublicConfig } = require('../../lib/config');

async function rawBody(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  return Buffer.concat(chunks);
}

module.exports = async function stripeWebhook(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).send('Method not allowed.');
  }
  let config;
  try {
    config = getPublicConfig();
    if (!config.checkoutReady) return res.status(503).send('Store checkout is not configured.');
  } catch (error) {
    console.error('Stripe webhook configuration is invalid:', error.message);
    return res.status(503).send('Stripe webhook is not configured.');
  }

  let event;
  try {
    event = verifyStripeEvent(
      await rawBody(req),
      req.headers['stripe-signature'],
      process.env.STRIPE_WEBHOOK_SECRET,
      process.env.STRIPE_SECRET_KEY
    );
  } catch (error) {
    console.warn('Stripe webhook signature verification failed.');
    return res.status(400).send('Invalid webhook signature.');
  }

  try {
    const store = await getStore();
    const result = await processStripeEvent(event, {
      store,
      mode: config.checkoutMode,
      fulfill: (order) => createPrintfulOrder(order)
    });
    if (result.status === 'fulfillment_attention') {
      console.error('Paid order requires manual fulfillment review:', result.error.message);
    }
    return res.status(200).json({ received: true, status: result.status });
  } catch (error) {
    console.error('Verified Stripe event could not be processed:', error.message);
    return res.status(500).send('Verified event could not be processed.');
  }
};

module.exports.config = { api: { bodyParser: false } };
