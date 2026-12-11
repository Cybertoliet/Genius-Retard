const Stripe = require('stripe');

function verifyStripeEvent(payload, signature, signingSecret, apiKey) {
  if (!apiKey || !signingSecret || !signature) {
    throw new Error('Stripe webhook signature configuration is incomplete.');
  }
  const stripe = new Stripe(apiKey);
  return stripe.webhooks.constructEvent(payload, signature, signingSecret);
}

module.exports = { verifyStripeEvent };
