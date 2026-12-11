const { getPublicConfig } = require('../lib/config');

module.exports = function config(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed.' });
  }
  try {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(200).json(getPublicConfig());
  } catch (error) {
    console.error('Public storefront configuration is invalid:', error.message);
    return res.status(503).json({ error: 'Store configuration is unavailable. Please try again later.' });
  }
};
