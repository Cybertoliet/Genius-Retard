const { createHmac, randomBytes, timingSafeEqual } = require('node:crypto');
const { getBaseUrl } = require('./config');

const CONSENT_TOKEN_TTL_MS = 24 * 60 * 60 * 1000;

function verificationConfigError(env = process.env) {
  if (!env.EMAIL_API_URL || !env.EMAIL_API_KEY || !env.EMAIL_FROM) {
    return 'Email verification is not configured; no marketing subscription was created.';
  }
  if (!env.CONSENT_VERIFICATION_SECRET || env.CONSENT_VERIFICATION_SECRET.length < 32) {
    return 'Email verification is not configured; no marketing subscription was created.';
  }
  try {
    const url = new URL(env.EMAIL_API_URL);
    const localHttp = env.NODE_ENV !== 'production' && url.hostname === 'localhost' && url.protocol === 'http:';
    if (url.protocol !== 'https:' && !localHttp) return 'EMAIL_API_URL must use HTTPS.';
    getBaseUrl(env);
  } catch {
    return 'Email verification is not configured; no marketing subscription was created.';
  }
  return null;
}

function createConsentToken(nonce, expiresAt, secret) {
  const expiry = Math.floor(new Date(expiresAt).getTime() / 1000);
  if (!/^[A-Za-z0-9_-]{40,}$/.test(nonce) || !Number.isSafeInteger(expiry)) {
    throw new Error('Invalid consent verification token data.');
  }
  const payload = `${nonce}.${expiry}`;
  const signature = createHmac('sha256', secret).update(payload).digest('hex');
  return `${payload}.${signature}`;
}

function verifyConsentToken(token, { secret, now = Date.now() }) {
  if (typeof token !== 'string' || typeof secret !== 'string' || secret.length < 32) return null;
  const match = /^([A-Za-z0-9_-]{40,})\.(\d{10})\.([a-f0-9]{64})$/.exec(token);
  if (!match) return null;
  const [, nonce, expiryText, signature] = match;
  const expiry = Number(expiryText);
  if (!Number.isSafeInteger(expiry) || expiry * 1000 <= now) return null;
  const expected = Buffer.from(createHmac('sha256', secret).update(`${nonce}.${expiryText}`).digest('hex'));
  const received = Buffer.from(signature);
  if (expected.length !== received.length || !timingSafeEqual(expected, received)) return null;
  return { nonce, expiresAt: new Date(expiry * 1000).toISOString() };
}

async function sendConsentVerification({ store, email, name, source, env = process.env, fetchImpl = fetch, now = Date.now() }) {
  const configError = verificationConfigError(env);
  if (configError) throw new Error(configError);

  const nonce = randomBytes(32).toString('base64url');
  const expiresAt = new Date(Math.floor((now + CONSENT_TOKEN_TTL_MS) / 1000) * 1000).toISOString();
  await store.createConsentVerification({ nonce, email, name, source, expiresAt });
  const token = createConsentToken(nonce, expiresAt, env.CONSENT_VERIFICATION_SECRET);
  const baseUrl = getBaseUrl(env);
  const verificationUrl = `${baseUrl}/verify.html?token=${encodeURIComponent(token)}`;
  const response = await fetchImpl(env.EMAIL_API_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.EMAIL_API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      from: env.EMAIL_FROM,
      recipients: [{ email, name: name || undefined, verificationUrl }],
      subject: 'Confirm your Genius Retard drop list subscription',
      text: `Confirm your email address to receive Genius Retard drop announcements. This link expires in 24 hours: ${verificationUrl}`
    }),
    signal: AbortSignal.timeout(20000)
  });
  if (!response.ok) throw new Error(`Email verification gateway returned HTTP ${response.status}.`);
  return { expiresAt };
}

module.exports = {
  CONSENT_TOKEN_TTL_MS,
  createConsentToken,
  sendConsentVerification,
  verificationConfigError,
  verifyConsentToken
};
