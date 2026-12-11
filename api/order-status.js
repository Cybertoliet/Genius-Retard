const { getStore } = require('../lib/store');

module.exports = async function orderStatus(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed.' });
  }
  const sessionId = String(req.query?.session_id || '');
  if (!/^cs_(test|live)_[A-Za-z0-9]+$/.test(sessionId)) {
    return res.status(400).json({ error: 'A valid checkout session is required.' });
  }
  try {
    const store = await getStore();
    const order = await store.getOrder(sessionId);
    if (!order) return res.status(202).json({ status: 'awaiting_confirmation' });
    return res.status(200).json({
      status: order.orderStatus,
      fulfillmentStatus: order.fulfillmentStatus,
      orderReference: sessionId.slice(-8).toUpperCase()
    });
  } catch (error) {
    console.error('Order status lookup failed:', error.message);
    return res.status(503).json({ error: 'Order status is temporarily unavailable.' });
  }
};
