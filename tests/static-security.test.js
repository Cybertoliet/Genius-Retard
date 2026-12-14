const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const pages = [
  'index.html',
  'admin.html',
  'success.html',
  'unsubscribe.html',
  'verify.html'
];

test('deployed pages use same-origin static CSS and contain no inline code', () => {
  for (const page of pages) {
    const html = fs.readFileSync(path.join(root, page), 'utf8');

    assert.match(html, /href="\/assets\/css\/storefront\.css"/, `${page} loads built Tailwind CSS`);
    assert.doesNotMatch(html, /<style\b/i, `${page} has no inline stylesheet`);
    assert.doesNotMatch(html, /<script\b(?![^>]*\bsrc\s*=)[^>]*>/i, `${page} has no inline script`);
    assert.doesNotMatch(html, /\sstyle\s*=/i, `${page} has no inline style attribute`);
    assert.doesNotMatch(html, /\son[a-z]+\s*=/i, `${page} has no inline event handler`);
    assert.doesNotMatch(html, /cdn\.tailwindcss\.com|fonts\.googleapis\.com/i, `${page} has no runtime style CDN`);

    const scriptSources = [...html.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["'][^>]*>/gi)]
      .map((match) => match[1]);
    assert.ok(scriptSources.every((source) => source.startsWith('/assets/js/')), `${page} scripts are same-origin`);
  }
});

test('Vercel applies a restrictive CSP without unsafe-inline or third-party origins', () => {
  const config = JSON.parse(fs.readFileSync(path.join(root, 'vercel.json'), 'utf8'));
  const headers = config.headers.find((entry) => entry.source === '/(.*)').headers;
  const csp = headers.find((header) => header.key === 'Content-Security-Policy').value;

  assert.match(csp, /script-src 'self'/);
  assert.match(csp, /style-src 'self'/);
  assert.match(csp, /object-src 'none'/);
  assert.match(csp, /frame-ancestors 'none'/);
  assert.doesNotMatch(csp, /unsafe-inline|unsafe-eval|https?:\/\//);
});
