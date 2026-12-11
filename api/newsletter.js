const { EMAIL_PATTERN } = require('../lib/commerce');
const { getStore } = require('../lib/store');
const { sendConsentVerification, verificationConfigError } = require('../lib/consent');

module.exports = async function newsletter(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }
  const email = String(req.body?.email || '').trim().toLowerCase();
  const name = String(req.body?.name || '').trim().slice(0, 120);
  if (!EMAIL_PATTERN.test(email) || email.length > 254) {
    return res.status(400).json({ error: 'Enter a valid email address.' });
  }
  if (req.body?.consent !== true) {
    return res.status(400).json({ error: 'Please confirm consent to receive drop announcements.' });
  }

  const configError = verificationConfigError();
  if (configError) return res.status(503).json({ error: configError });

  try {
    const store = await getStore();
    await sendConsentVerification({ store, email, name, source: 'newsletter_signup' });
    return res.status(202).json({ message: 'Check your email and confirm the link to join the dispatch list.' });
  } catch (error) {
    console.error('Newsletter signup could not be saved:', error.message);
    return res.status(503).json({ error: 'Verification email could not be sent. You are not subscribed; please try again.' });
  }
};
