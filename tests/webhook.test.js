const test = require('node:test');
const assert = require('node:assert/strict');
const { processStripeEvent } = require('../lib/webhook');

function paidSession(overrides = {}) {
  return {
    id: 'cs_test_abc123',
    livemode: false,
    mode: 'payment',
    payment_status: 'paid',
    payment_intent: 'pi_test_123',
    amount_total: 5495,
    currency: 'usd',
    customer_email: 'buyer@example.com',
    customer_details: {
      name: 'Alex Buyer',
      email: 'buyer@example.com',
      phone: '+12125550123'
    },
    shipping_details: {
      name: 'Alex Buyer',
      address: {
        line1: '123 Main Street',
        line2: null,
        city: 'New York',
        state: 'NY',
        postal_code: '10001',
        country: 'US'
      }
    },
    metadata: {
      marketing_consent: 'yes',
      cart: JSON.stringify([{ size: 'L', quantity: 1, syncVariantId: 103 }])
    },
    ...overrides
  };
}

function fakeStore() {
  const orders = new Map();
  return {
    orders,
    async recordPaidOrder(order) {
      const current = orders.get(order.stripeSessionId);
      if (current) return { order: current, created: false };
      orders.set(order.stripeSessionId, { ...order });
      return { order: orders.get(order.stripeSessionId), created: true };
    },
    async claimFulfillment(id) {
      const order = orders.get(id);
      if (!order || order.fulfillmentStatus !== 'pending' || order.orderStatus !== 'paid') return null;
      order.fulfillmentStatus = 'submitting';
      return order;
    },
    async updateFulfillment(id, update) {
      const order = orders.get(id);
      Object.assign(order, {
        fulfillmentStatus: update.status,
        printfulOrderId: update.printfulOrderId || order.printfulOrderId,
        fulfillmentError: update.error || null
      });
    }
  };
}

test('unpaid checkout events never create CRM orders or trigger fulfillment', async () => {
  const store = fakeStore();
  let fulfillments = 0;
  const result = await processStripeEvent({
    type: 'checkout.session.completed',
    livemode: false,
    data: { object: paidSession({ payment_status: 'unpaid' }) }
  }, { store, fulfill: async () => { fulfillments += 1; }, mode: 'test' });

  assert.equal(result.status, 'unpaid');
  assert.equal(store.orders.size, 0);
  assert.equal(fulfillments, 0);
});

test('a verified paid order is recorded before one Printful handoff', async () => {
  const store = fakeStore();
  const sentOrders = [];
  const event = {
    type: 'checkout.session.completed',
    livemode: true,
    data: { object: paidSession({ id: 'cs_live_abc123', livemode: true }) }
  };
  const result = await processStripeEvent(event, {
    store,
    mode: 'live',
    fulfill: async (order) => {
      sentOrders.push(order);
      return { orderId: 'pf_987' };
    }
  });

  assert.equal(result.status, 'fulfilled');
  assert.equal(store.orders.get('cs_live_abc123').orderStatus, 'paid');
  assert.equal(store.orders.get('cs_live_abc123').fulfillmentStatus, 'submitted');
  assert.equal(store.orders.get('cs_live_abc123').printfulOrderId, 'pf_987');
  assert.equal(store.orders.get('cs_live_abc123').marketingConsent, false);
  assert.equal(sentOrders.length, 1);
  assert.equal(sentOrders[0].shippingAddress.country, 'US');
});

test('duplicate Stripe events do not place a second Printful order', async () => {
  const store = fakeStore();
  let fulfillments = 0;
  const event = {
    type: 'checkout.session.completed',
    livemode: true,
    data: { object: paidSession({ id: 'cs_live_abc123', livemode: true }) }
  };
  const dependencies = { store, mode: 'live', fulfill: async () => { fulfillments += 1; return { orderId: 'pf_987' }; } };
  await processStripeEvent(event, dependencies);
  const duplicate = await processStripeEvent(event, dependencies);
  assert.equal(duplicate.status, 'already_recorded');
  assert.equal(fulfillments, 1);
});

test('a malformed paid order is recorded for review but is not sent to Printful', async () => {
  const store = fakeStore();
  let fulfillments = 0;
  const result = await processStripeEvent({
    type: 'checkout.session.async_payment_succeeded',
    livemode: false,
    data: { object: paidSession({ shipping_details: null, metadata: { cart: '[]' } }) }
  }, { store, fulfill: async () => { fulfillments += 1; }, mode: 'test' });

  assert.equal(result.status, 'recorded_needs_attention');
  assert.equal(store.orders.size, 1);
  assert.equal(store.orders.get('cs_test_abc123').orderStatus, 'paid');
  assert.equal(store.orders.get('cs_test_abc123').fulfillmentStatus, 'needs_attention');
  assert.equal(fulfillments, 0);
});

test('failed Printful handoff is not blindly retried by Stripe redelivery', async () => {
  const store = fakeStore();
  let attempts = 0;
  const event = {
    type: 'checkout.session.completed',
    livemode: true,
    data: { object: paidSession({ id: 'cs_live_abc123', livemode: true }) }
  };
  const dependencies = {
    store,
    mode: 'live',
    fulfill: async () => { attempts += 1; throw new Error('timeout'); }
  };
  assert.equal((await processStripeEvent(event, dependencies)).status, 'fulfillment_attention');
  assert.equal((await processStripeEvent(event, dependencies)).status, 'already_recorded');
  assert.equal(attempts, 1);
  assert.equal(store.orders.get('cs_live_abc123').fulfillmentStatus, 'needs_attention');
});

test('paid Stripe test-mode sessions are recorded without a Printful handoff', async () => {
  const store = fakeStore();
  let fulfillments = 0;
  const result = await processStripeEvent({
    type: 'checkout.session.completed',
    livemode: false,
    data: { object: paidSession() }
  }, { store, mode: 'test', fulfill: async () => { fulfillments += 1; } });

  assert.equal(result.status, 'recorded_test_mode');
  assert.equal(store.orders.get('cs_test_abc123').fulfillmentStatus, 'test_mode_skipped');
  assert.equal(fulfillments, 0);
});

test('Stripe live/test mode mismatches are not recorded or fulfilled', async () => {
  const store = fakeStore();
  let fulfillments = 0;
  const mismatchedMode = await processStripeEvent({
    type: 'checkout.session.completed',
    livemode: true,
    data: { object: paidSession({ id: 'cs_live_wrong_mode', livemode: true }) }
  }, { store, mode: 'test', fulfill: async () => { fulfillments += 1; } });
  const mismatchedSession = await processStripeEvent({
    type: 'checkout.session.completed',
    livemode: false,
    data: { object: paidSession({ id: 'cs_test_wrong_mode', livemode: true }) }
  }, { store, mode: 'test', fulfill: async () => { fulfillments += 1; } });

  assert.equal(mismatchedMode.status, 'mode_mismatch');
  assert.equal(mismatchedSession.status, 'mode_mismatch');
  assert.equal(store.orders.size, 0);
  assert.equal(fulfillments, 0);
});
