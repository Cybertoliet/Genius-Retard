const { getStore } = require('../lib/store');
const { verifyConsentToken } = require('../lib/consent');

module.exports = async function verifyConsent(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }
  const verification = verifyConsentToken(req.body?.token, {
    secret: process.env.CONSENT_VERIFICATION_SECRET
  });
  if (!verification) {
    return res.status(400).json({ error: 'This confirmation link is invalid or expired.' });
  }
  try {
    const store = await getStore();
    const confirmed = await store.confirmConsentVerification(verification);
    if (!confirmed) return res.status(400).json({ error: 'This confirmation link is invalid, expired, or already used.' });
    return res.status(200).json({ message: 'Your email is confirmed. You are subscribed to drop announcements.' });
  } catch (error) {
    console.error('Consent confirmation could not be saved:', error.message);
    return res.status(503).json({ error: 'Your confirmation could not be saved right now. Please try again.' });
  }
};
