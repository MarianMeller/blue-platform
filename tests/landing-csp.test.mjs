import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
const inlineScripts = scripts.filter(match => !/\bsrc\s*=/i.test(match[1]));
const scriptSources = scripts.map(match => {
  const src = match[1].match(/\bsrc=["']([^"']+)["']/i);
  return src ? src[1] : null;
}).filter(Boolean);
const csp = html.match(/<meta[^>]+http-equiv=["']Content-Security-Policy["'][^>]+content=["']([^"']+)["']/i)?.[1] || '';

test('landing page has no inline executable scripts or inline event handlers', () => {
  assert.equal(inlineScripts.length, 0, 'all executable scripts must be external files so script-src self can remain strict');
  assert.doesNotMatch(html, /\son[a-z]+\s*=\s*["']/i, 'inline event handlers are prohibited');
  assert.deepEqual(scriptSources, ['landing-data.js', 'landing.js', 'landing-ui.js']);
});

test('landing page applies a restrictive browser-side CSP and referrer policy', () => {
  for (const directive of [
    "default-src 'none'",
    "script-src 'self'",
    "script-src-attr 'none'",
    "connect-src 'none'",
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'none'",
    "frame-src 'none'"
  ]) assert.ok(csp.includes(directive), 'missing CSP directive: ' + directive);

  assert.match(html, /<meta\s+name=["']referrer["']\s+content=["']strict-origin-when-cross-origin["']/i);
});

test('landing page script and style assets are local-only', () => {
  assert.ok(scriptSources.every(src => !/^https?:\/\//i.test(src)));
  assert.match(csp, /style-src\s+'self'\s+'unsafe-inline'/);
  assert.match(csp, /img-src\s+'self'\s+data:/);
});
