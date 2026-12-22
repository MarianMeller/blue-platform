import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const core = read('../core/review.js');

const modules = [
  { name: 'CLAIMS', html: '../claims/index.html', initializer: 'review.js' },
  { name: 'ADMIN', html: '../admin/index.html', initializer: 'de.js' },
  { name: 'HEALTH', html: '../health/index.html', initializer: 'de.js' },
  { name: 'BENEFITS / SOCIAL', html: '../benefits/index.html', initializer: 'de.js' },
  { name: 'WORK', html: '../work/index.html', initializer: 'de.js' }
];

const requiredIds = [
  'sample', 'importBox', 'custom', 'file', 'fileStatus', 'letter', 'context',
  'progress', 'stepTitle', 'body', 'sources', 'back', 'next', 'clear'
];

test('shared controller treats optional navigation as optional', () => {
  assert.match(core, /if\s*\(nav\)\s*\{/);
  assert.match(core, /if\s*\(startExercise\)\s*\{/);
  assert.match(core, /if\s*\(zoomLetter\)\s*\{/);
});

const claimsReview = read('../claims/review.js');
const adminRenderer = read('../admin/de.js');

test('domain-specific completion rendering is owned by each module', () => {
  assert.match(core, /state\.step\s*>\s*5\s*&&\s*typeof pack\.renderTakeaway === 'function'/);
  assert.match(claimsReview, /claimsDE\.renderTakeaway = renderClaimsTakeaway/);
  assert.match(adminRenderer, /return steps\[step\] \|\| 'Ihre geprüfte Zusammenfassung'/);
});


test('CLAIMS users can delete the optional feedback aggregate stored on this device', () => {
  assert.ok(claimsReview.includes('localStorage.removeItem(storageKey)'));
  assert.ok(claimsReview.includes('Gespeicherte Rückmeldung auf diesem Gerät löschen'));
});


const workRenderer = read('../work/de.js');
test('WORK presents AGG deadlines as conditional, not as rules for every workplace conflict', () => {
  assert.ok(workRenderer.includes('Diese AGG-Frist gilt nicht für jeden allgemeinen Teamkonflikt'));
  assert.ok(workRenderer.includes('keine allgemeine Klagefrist für alle Konflikte am Arbeitsplatz'));
});

for (const module of modules) {
  test(module.name + ' page satisfies the shared DOM contract and loads its controller first', () => {
    const html = read(module.html);
    const ids = new Set([...html.matchAll(/\bid=["']([^"']+)["']/g)].map((match) => match[1]));
    for (const id of requiredIds) assert.ok(ids.has(id), module.name + ' is missing #' + id);

    const scripts = [...html.matchAll(/<script[^>]+src=["']([^"']+)["']/g)].map((match) => match[1]);
    const coreIndex = scripts.indexOf('../core/review.js');
    const initializerIndex = scripts.indexOf(module.initializer);
    assert.ok(coreIndex >= 0, module.name + ' does not load the shared controller');
    assert.ok(initializerIndex > coreIndex, module.name + ' initialises before the shared controller');
  });
}

test('all reviewed module pages use a restrictive baseline CSP', () => {
  for (const module of modules) {
    const html = read(module.html);
    assert.match(html, /Content-Security-Policy/);
    assert.match(html, /default-src\s+'none'/);
    assert.match(html, /connect-src\s+'none'/);
    assert.match(html, /base-uri\s+'none'/);
  }
});
