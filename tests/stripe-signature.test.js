const test = require('node:test');
const assert = require('node:assert/strict');
const Stripe = require('stripe');
const { verifyStripeEvent } = require('../lib/stripe-signature');

test('Stripe webhook accepts a valid signature and rejects changed payloads', () => {
  const apiKey = 'sk_test_local_only';
  const secret = 'whsec_local_test_secret';
  const payload = Buffer.from(JSON.stringify({
    id: 'evt_local_123',
    object: 'event',
    type: 'checkout.session.completed',
    data: { object: { id: 'cs_test_abc123' } }
  }));
  const signature = new Stripe(apiKey).webhooks.generateTestHeaderString({ payload, secret });

  assert.equal(verifyStripeEvent(payload, signature, secret, apiKey).id, 'evt_local_123');
  assert.throws(() => verifyStripeEvent(Buffer.from(`${payload.toString()} `), signature, secret, apiKey));
});
