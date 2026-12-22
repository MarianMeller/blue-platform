import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { findHtmlElements, hasInlineEventHandlers } from '../scripts/html-tags.mjs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const scripts = findHtmlElements(html, 'script');
const inlineScripts = scripts.filter(({ attributes }) => !attributes.has('src'));
const scriptSources = scripts.map(({ attributes }) => attributes.get('src')).filter(Boolean);
const meta = findHtmlElements(html, 'meta').find(({ attributes }) =>
  (attributes.get('http-equiv') || '').toLowerCase() === 'content-security-policy');
const csp = meta?.attributes.get('content') || '';

test('landing page has no inline executable scripts or inline event handlers', () => {
  assert.equal(inlineScripts.length, 0, 'all executable scripts must be external files so script-src self can remain strict');
  assert.equal(hasInlineEventHandlers(html), false, 'inline event handlers are prohibited');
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

  assert.ok(html.includes('name="referrer"') && html.includes('content="strict-origin-when-cross-origin"'));
});

test('landing page script and style assets are local-only', () => {
  assert.ok(scriptSources.every(src => !src.startsWith('http://') && !src.startsWith('https://')));
  assert.ok(csp.includes("style-src 'self' 'unsafe-inline'"));
  assert.ok(csp.includes('img-src \'self\' data:'));
});
