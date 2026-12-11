const { createHmac, timingSafeEqual } = require('node:crypto');
const { EMAIL_PATTERN } = require('../lib/commerce');
const { getStore } = require('../lib/store');

function isValidToken(email, token) {
  const secret = process.env.UNSUBSCRIBE_SECRET;
  if (!secret || !/^[a-f0-9]{64}$/i.test(token)) return false;
  const expected = Buffer.from(createHmac('sha256', secret).update(email).digest('hex'));
  const received = Buffer.from(token.toLowerCase());
  return expected.length === received.length && timingSafeEqual(expected, received);
}

module.exports = async function unsubscribe(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }
  const email = String(req.body?.email || '').trim().toLowerCase();
  const token = String(req.body?.token || '');
  if (!EMAIL_PATTERN.test(email) || email.length > 254 || !isValidToken(email, token)) {
    return res.status(400).json({ error: 'This unsubscribe link is invalid or expired.' });
  }

  try {
    const store = await getStore();
    await store.unsubscribeCustomer(email);
    return res.status(200).json({ message: 'Your email preferences have been updated.' });
  } catch (error) {
    console.error('Unsubscribe request could not be saved:', error.message);
    return res.status(503).json({ error: 'Your preferences could not be updated. Please try again.' });
  }
};
