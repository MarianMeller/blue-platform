import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { findHtmlElements } from './html-tags.mjs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const scripts = findHtmlElements(html, 'script')
  .filter(({ attributes }) => !attributes.has('src'))
  .filter(({ attributes }) => {
    const type = (attributes.get('type') || '').toLowerCase();
    return type !== 'application/ld+json' && type !== 'application/json';
  });

console.log('Inline executable scripts found: ' + scripts.length);
if (scripts.length > 0) {
  console.error('Inline scripts violate the landing-page script-src self policy. Move them to a same-origin JavaScript file.');
  process.exitCode = 1;
}
for (const [index, script] of scripts.entries()) {
  const digest = createHash('sha256').update(script.content, 'utf8').digest('base64');
  console.log('Script ' + (index + 1) + ': ' + "'sha256-" + digest + "'");
}
