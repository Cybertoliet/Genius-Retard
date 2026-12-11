const { EMAIL_PATTERN } = require('../lib/commerce');
const { getStore } = require('../lib/store');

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

  try {
    const store = await getStore();
    await store.saveNewsletterSignup({ email, name });
    return res.status(201).json({ message: 'You are on the dispatch list.' });
  } catch (error) {
    console.error('Newsletter signup could not be saved:', error.message);
    return res.status(503).json({ error: 'Signup could not be saved right now. Please try again.' });
  }
};
