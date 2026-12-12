const Stripe = require('stripe');
const { buildCheckoutSessionParams } = require('../lib/commerce');
const { getPublicConfig } = require('../lib/config');
const { sendConsentVerification, verificationConfigError } = require('../lib/consent');
const { getStore } = require('../lib/store');

module.exports = async function checkout(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }
  try {
    if (!getPublicConfig().checkoutReady) {
      return res.status(503).json({ error: 'Secure checkout is not configured yet.' });
    }
  } catch (error) {
    console.error('Checkout configuration is invalid:', error.message);
    return res.status(503).json({ error: 'Secure checkout is not configured yet.' });
  }

  let params;
  try {
    params = buildCheckoutSessionParams({
      cart: req.body?.items,
      customerEmail: req.body?.email,
      customerName: req.body?.name,
      customerPhone: req.body?.phone
    });
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }

  try {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    const session = await stripe.checkout.sessions.create(params);
    if (!session.url) throw new Error('Stripe did not return a checkout URL.');
    let consentVerification = 'not_requested';
    if (req.body?.marketingConsent === true) {
      if (verificationConfigError()) {
        consentVerification = 'not_configured';
      } else {
        try {
          const store = await getStore();
          await sendConsentVerification({
            store,
            email: params.customer_email,
            name: params.metadata.customer_name,
            source: 'stripe_checkout'
          });
          consentVerification = 'sent';
        } catch (error) {
          console.error('Checkout consent verification email could not be sent.');
          consentVerification = 'failed';
        }
      }
    }
    return res.status(200).json({ url: session.url, consentVerification });
  } catch (error) {
    console.error('Checkout session creation failed:', error.message);
    return res.status(502).json({ error: 'Secure checkout could not be started. Please try again.' });
  }
};
