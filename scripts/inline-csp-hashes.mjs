import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)]
  .filter((match) => !/\bsrc\s*=/i.test(match[1]))
  .filter((match) => !/\btype\s*=\s*["']application\/(?:ld\+json|json)["']/i.test(match[1]));

console.log('Inline executable scripts found: ' + scripts.length);
if (scripts.length > 0) {
  console.error('Inline scripts violate the landing-page script-src self policy. Move them to a same-origin JavaScript file.');
  process.exitCode = 1;
}
for (const [index, match] of scripts.entries()) {
  const digest = createHash('sha256').update(match[2], 'utf8').digest('base64');
  console.log('Script ' + (index + 1) + ': ' + "'sha256-" + digest + "'");
}
