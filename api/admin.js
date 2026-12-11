const { getStore } = require('../lib/store');
const { createHmac, timingSafeEqual } = require('node:crypto');
const { getBaseUrl } = require('../lib/config');

const MAX_CAMPAIGN_RECIPIENTS = 250;

function authorized(req) {
  const expected = process.env.ADMIN_API_TOKEN;
  const received = req.headers.authorization || '';
  const expectedHeader = Buffer.from(`Bearer ${expected || ''}`);
  const receivedHeader = Buffer.from(received);
  return Boolean(
    expected &&
    expected.length >= 32 &&
    expectedHeader.length === receivedHeader.length &&
    timingSafeEqual(expectedHeader, receivedHeader)
  );
}

async function sendAnnouncement({ store, subject, message }) {
  if (!process.env.EMAIL_API_URL || !process.env.EMAIL_API_KEY || !process.env.EMAIL_FROM || !process.env.UNSUBSCRIBE_SECRET || process.env.UNSUBSCRIBE_SECRET.length < 32) {
    throw new Error('Announcement email and unsubscribe settings are not configured.');
  }
  const emails = await store.listMarketingEmails();
  if (emails.length > MAX_CAMPAIGN_RECIPIENTS) {
    throw new Error(`This endpoint is limited to ${MAX_CAMPAIGN_RECIPIENTS} recipients per announcement.`);
  }
  if (emails.length === 0) return { sent: 0 };
  const baseUrl = getBaseUrl();
  const recipients = emails.map((email) => {
    const token = createHmac('sha256', process.env.UNSUBSCRIBE_SECRET).update(email).digest('hex');
    return {
      email,
      unsubscribeUrl: `${baseUrl}/unsubscribe.html?email=${encodeURIComponent(email)}&token=${token}`
    };
  });
  const gatewayUrl = new URL(process.env.EMAIL_API_URL);
  if (gatewayUrl.protocol !== 'https:' && !(process.env.NODE_ENV !== 'production' && gatewayUrl.hostname === 'localhost')) {
    throw new Error('EMAIL_API_URL must use HTTPS.');
  }

  const response = await fetch(gatewayUrl, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.EMAIL_API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      from: process.env.EMAIL_FROM,
      recipients,
      subject,
      text: message
    }),
    signal: AbortSignal.timeout(20000)
  });
  if (!response.ok) throw new Error(`Email gateway returned HTTP ${response.status}.`);
  return { sent: recipients.length };
}

module.exports = async function admin(req, res) {
  if (!['GET', 'POST'].includes(req.method)) {
    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }
  if (!authorized(req)) return res.status(401).json({ error: 'Admin authorization required.' });

  try {
    const store = await getStore();
    if (req.method === 'GET') {
      return res.status(200).json(await store.listAdminRecords());
    }
    if (req.body?.action !== 'announce') {
      return res.status(400).json({ error: 'Unknown admin action.' });
    }
    const subject = String(req.body.subject || '').trim();
    const message = String(req.body.message || '').trim();
    if (subject.length < 2 || subject.length > 150 || message.length < 10 || message.length > 10000) {
      return res.status(400).json({ error: 'Add a subject and an announcement between 10 and 10,000 characters.' });
    }
    const result = await sendAnnouncement({ store, subject, message });
    return res.status(200).json({ message: `Announcement sent to ${result.sent} opted-in subscribers.`, ...result });
  } catch (error) {
    const unavailable = /not configured|limited to|must use HTTPS/i.test(error.message);
    if (!unavailable) console.error('Admin request failed:', error.message);
    return res.status(unavailable ? 503 : 502).json({
      error: unavailable ? error.message : 'Admin request could not be completed.'
    });
  }
};

module.exports.sendAnnouncement = sendAnnouncement;
