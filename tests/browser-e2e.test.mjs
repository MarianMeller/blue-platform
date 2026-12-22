import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { chromium, firefox, webkit } from 'playwright';

const browserName = process.env.BLUE_BROWSER || 'chromium';
const browserType = browserName === 'msedge' ? chromium : { chromium, firefox, webkit }[browserName];
if (!browserType) throw new Error('Unsupported BLUE_BROWSER: ' + browserName);

const root = resolve(process.cwd());
const pages = ['claims', 'admin', 'health', 'benefits', 'work'];
let server;
let browser;
let baseUrl;

const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8'
};

before(async () => {
  server = createServer(async (request, response) => {
    try {
      const pathname = decodeURIComponent(new URL(request.url, 'http://127.0.0.1').pathname);
      const relative = pathname === '/' ? '/index.html' : pathname.endsWith('/') ? pathname + 'index.html' : pathname;
      const file = resolve(root, '.' + relative);
      if (file !== root && !file.startsWith(root + sep)) {
        response.writeHead(403).end('Forbidden');
        return;
      }
      const body = await readFile(file);
      response.writeHead(200, {
        'content-type': mime[extname(file)] || 'application/octet-stream',
        'x-content-type-options': 'nosniff'
      });
      response.end(body);
    } catch {
      response.writeHead(404).end('Not found');
    }
  });
  await new Promise((resolveListen) => server.listen(0, '127.0.0.1', resolveListen));
  baseUrl = 'http://127.0.0.1:' + server.address().port;
  browser = await browserType.launch({ headless: true, ...(browserName === 'msedge' ? { channel: 'msedge' } : {}) });
});

after(async () => {
  if (browser) await browser.close();
  if (server) await new Promise((resolveClose) => server.close(resolveClose));
});

async function openModule(name) {
  const page = await browser.newPage();
  page.setDefaultTimeout(7000);
  const errors = [];
  const externalRequests = [];
  page.on('pageerror', error => errors.push(error.message));
  const localHost = new URL(baseUrl).host;
  page.on('request', request => {
    if (new URL(request.url()).host !== localHost) externalRequests.push(request.url());
  });
  await page.goto(baseUrl + '/' + name + '/', { waitUntil: 'networkidle' });
  if (name === 'claims') await page.locator('#startExercise').click();
  return { page, errors, externalRequests };
}

test('landing page loads under strict CSP and its local interactions remain functional', async () => {
  const page = await browser.newPage();
  page.setDefaultTimeout(7000);
  const errors = [];
  const externalRequests = [];
  page.on('pageerror', error => errors.push(error.message));
  const localHost = new URL(baseUrl).host;
  page.on('request', request => {
    if (new URL(request.url()).host !== localHost) externalRequests.push(request.url());
  });
  try {
    await page.goto(baseUrl + '/', { waitUntil: 'networkidle' });
    assert.ok((await page.locator('h1').innerText()).includes('BLUE'));
    assert.equal(await page.locator('#blue-language').isVisible(), true);
    assert.equal(await page.locator('#topic').isVisible(), true);

    const currentLanguage = await page.locator('#blue-language').inputValue();
    const targetLanguage = currentLanguage === 'de' ? 'en' : 'de';
    await page.locator('#blue-language').selectOption(targetLanguage);
    await page.locator('#topic').selectOption('appeal');
    const demoText = await page.locator('#demoOutput').innerText();
    assert.ok(demoText.trim().length > 30, 'translated demo content should render');
    assert.deepEqual(errors, [], 'strict CSP must not block required local scripts');
    assert.deepEqual(externalRequests, [], 'landing-page interactions must not call external services');
  } finally {
    await page.close();
  }
});

for (const name of pages) {
  test(name + ': first-step navigation, back navigation and reset work in Chromium', async () => {
    const { page, errors, externalRequests } = await openModule(name);
    try {
      const initialTitle = (await page.locator('#stepTitle').innerText()).trim();
      assert.ok(initialTitle.length > 0, 'initial step title is rendered');

      if (name === 'claims') {
        await page.locator('#choice-route').selectOption('private');
      }

      const next = page.locator('#next');
      assert.equal(await next.isDisabled(), false, 'first example should satisfy the first-step gate');
      await next.click();
      const secondProgress = await page.locator('#progress').innerText();
      assert.match(secondProgress, /2\s+von\s+6|2\s*\/\s*6|Schritt\s+2/i);
      assert.equal(await page.locator('#back').isVisible(), true);

      await page.locator('#back').click();
      assert.match(await page.locator('#progress').innerText(), /1\s+von\s+6|1\s*\/\s*6|Schritt\s+1/i);

      await page.locator('#clear').click();
      assert.match(await page.locator('#progress').innerText(), /1\s+von\s+6|1\s*\/\s*6|Schritt\s+1/i);
      assert.deepEqual(errors, [], 'no uncaught browser exceptions');
      assert.deepEqual(externalRequests, [], 'the local exercise must not contact external services');
    } finally {
      await page.close();
    }
  });

  test(name + ': the user can progress through the full review and reach a completion state', async () => {
    const { page, errors } = await openModule(name);
    try {
      if (name === 'claims') await page.locator('#choice-route').selectOption('private');

      async function completeVisibleFields() {
        for (let pass = 0; pass < 10; pass++) {
          const pending = await page.locator('#body select:visible').evaluateAll(selects =>
            selects.map(select => ({
              id: select.id,
              value: select.value,
              firstValid: [...select.options].find(option => option.value !== '')?.value
            })).find(item => !item.value && item.firstValid)
          );
          if (!pending) break;
          await page.locator('#' + pending.id).selectOption(pending.firstValid);
        }

        const fields = await page.locator('#body input:visible, #body textarea:visible').evaluateAll(elements =>
          elements.filter(element => !['file','checkbox','radio','button','submit','hidden'].includes(element.type))
            .map(element => ({ id: element.id, type: element.type, value: element.value }))
        );
        for (const field of fields) {
          if (!field.id || field.value) continue;
          await page.locator('#' + field.id).fill(field.type === 'date' ? '2026-01-15' : 'Fiktiver BLUE-Testwert');
        }

        const unchecked = page.locator('#body input[type="checkbox"]:visible:not(:checked)');
        if (await unchecked.count()) await unchecked.first().check();
        const unselected = page.locator('#body input[type="radio"]:visible:not(:checked)');
        if (await unselected.count()) await unselected.first().check();
      }

      let transitions = 0;
      for (let attempt = 0; attempt < 8; attempt++) {
        await completeVisibleFields();
        const next = page.locator('#next');
        if (await next.isVisible()) {
          assert.equal(await next.isDisabled(), false,
            name + ' step ' + (transitions + 1) + ' should be completable with explicit fictional selections');
          await next.click();
          transitions++;
          continue;
        }

        const confirmation = page.locator('#body button').filter({ hasText: /bestätigen|abschließen/i }).first();
        if (await confirmation.isVisible()) {
          await confirmation.click();
        }
        break;
      }

      assert.ok(transitions >= 5, name + ' should expose all six review stages');
      const progress = await page.locator('#progress').innerText();
      assert.match(progress, /6|abgeschlossen/i, 'the final stage or completion status should be visible');
      assert.ok((await page.locator('#body').innerText()).trim().length > 0,
        'the final review or summary should contain useful content');
      assert.deepEqual(errors, [], 'full review must not cause uncaught browser exceptions');
    } finally {
      await page.close();
    }
  });

  test(name + ': narrow mobile viewport has no horizontal page overflow', async () => {
    const { page, errors } = await openModule(name);
    try {
      await page.setViewportSize({ width: 390, height: 844 });
      const dimensions = await page.evaluate(() => {
        const offenders = [...document.querySelectorAll('body *')].map(element => {
          const rect = element.getBoundingClientRect();
          return {
            tag: element.tagName,
            id: element.id,
            className: typeof element.className === 'string' ? element.className : '',
            left: Math.round(rect.left * 10) / 10,
            right: Math.round(rect.right * 10) / 10,
            width: Math.round(rect.width * 10) / 10,
            scrollWidth: element.scrollWidth,
            clientWidth: element.clientWidth
          };
        }).filter(item => item.right > document.documentElement.clientWidth + 1 || item.left < -1 || item.scrollWidth > item.clientWidth + 1)
          .sort((a, b) => b.right - a.right).slice(0, 12);
        return {
          documentWidth: document.documentElement.scrollWidth,
          bodyWidth: document.body.scrollWidth,
          viewportWidth: document.documentElement.clientWidth,
          offenders
        };
      });
      assert.ok(Math.max(dimensions.documentWidth, dimensions.bodyWidth) <= dimensions.viewportWidth + 1,
        name + ' should not require horizontal scrolling at 390 CSS pixels: ' + JSON.stringify(dimensions));
      assert.deepEqual(errors, [], 'mobile viewport must not cause uncaught exceptions');
    } finally {
      await page.close();
    }
  });

  test(name + ': visible controls have accessible names and keyboard focus moves', async () => {
    const { page, errors } = await openModule(name);
    try {
      const unnamed = await page.locator('button, input, select, textarea').evaluateAll(elements =>
        elements.filter(element => !element.hidden && !element.closest('[hidden]') && !element.disabled)
          .filter(element => {
            const text = (element.innerText || element.value || '').trim();
            return !element.getAttribute('aria-label') &&
              !element.getAttribute('aria-labelledby') &&
              !(element.labels && element.labels.length) &&
              !text && !element.title;
          })
          .map(element => element.outerHTML.slice(0, 180))
      );
      assert.deepEqual(unnamed, [], 'each visible interactive control should have a programmatic or textual name');

      const sample = page.locator('#sample');
      await sample.focus();
      const before = await page.evaluate(() => document.activeElement?.id);
      await page.keyboard.press('Tab');
      const after = await page.evaluate(() => document.activeElement?.id);
      assert.notEqual(after, before, 'Tab should move focus to the next control');
      assert.deepEqual(errors, [], 'keyboard interaction must not cause an uncaught exception');
    } finally {
      await page.close();
    }
  });

  test(name + ': custom fictional text is rendered as text, not executable markup', async () => {
    const { page, errors, externalRequests } = await openModule(name);
    try {
      await page.locator('#sample').selectOption('custom');
      const payload = '<img src=x onerror=alert(1)> BLUE synthetic test';
      await page.locator('#custom').fill(payload);
      assert.ok((await page.locator('#letter').innerText()).includes(payload));
      assert.equal(await page.locator('#letter img').count(), 0, 'user text must not create an image element');
      assert.deepEqual(errors, [], 'custom text must not cause an uncaught exception');
      assert.deepEqual(externalRequests, [], 'custom text must not trigger outbound requests');
    } finally {
      await page.close();
    }
  });

  test(name + ': refresh clears the working text and does not persist it', async () => {
    const { page, errors, externalRequests } = await openModule(name);
    try {
      await page.locator('#sample').selectOption('custom');
      const privateText = 'SYNTHETIC-REFRESH-CHECK-DO-NOT-PERSIST';
      await page.locator('#custom').fill(privateText);
      assert.ok((await page.locator('#letter').innerText()).includes(privateText));
      const storedBeforeReload = await page.evaluate(() => Object.values(localStorage));
      assert.equal(storedBeforeReload.some(value => value.includes(privateText)), false,
        'fictional working text must not be written to local storage');

      await page.reload({ waitUntil: 'networkidle' });
      if (name === 'claims') await page.locator('#startExercise').click();
      assert.equal(await page.locator('#custom').inputValue(), '');
      assert.equal(await page.locator('#sample').inputValue(), await page.locator('#sample option').first().getAttribute('value'));
      assert.deepEqual(errors, [], 'refresh must not cause an uncaught exception');
      assert.deepEqual(externalRequests, [], 'refresh must not contact external services');
    } finally {
      await page.close();
    }
  });

  test(name + ': .txt import accepts a small fictional file and rejects files over 64 KiB', async () => {
    const { page, errors, externalRequests } = await openModule(name);
    try {
      await page.locator('#sample').selectOption('custom');
      const fileInput = page.locator('#file');
      await fileInput.setInputFiles({
        name: 'blue-fictional-example.txt',
        mimeType: 'text/plain',
        buffer: Buffer.from('FIKTIVER BLUE TESTTEXT — keine echten Personendaten.')
      });
      await page.waitForFunction(() => document.querySelector('#fileStatus')?.textContent.length > 0);
      assert.match(await page.locator('#fileStatus').innerText(), /geöffnet|eingelesen|opened/i);
      assert.ok((await page.locator('#letter').innerText()).includes('FIKTIVER BLUE TESTTEXT'));

      await fileInput.setInputFiles({
        name: 'too-large.txt',
        mimeType: 'text/plain',
        buffer: Buffer.alloc(65537, 65)
      });
      assert.match(await page.locator('#fileStatus').innerText(), /höchstens 64 KiB|64 KiB|64 KB/i);
      assert.deepEqual(errors, [], 'file handling must not cause an uncaught exception');
      assert.deepEqual(externalRequests, [], 'file import must remain local');
    } finally {
      await page.close();
    }
  });
}

test('CLAIMS: optional feedback is stored only on explicit action and can be deleted locally', async () => {
  const { page, errors, externalRequests } = await openModule('claims');
  try {
    await page.locator('#choice-route').selectOption('private');

    for (let attempt = 0; attempt < 8; attempt++) {
      const pending = await page.locator('#body select:visible').evaluateAll(selects =>
        selects.map(select => ({
          id: select.id,
          value: select.value,
          firstValid: [...select.options].find(option => option.value !== '')?.value
        })).find(item => !item.value && item.firstValid)
      );
      if (pending) await page.locator('#' + pending.id).selectOption(pending.firstValid);

      const fields = await page.locator('#body input:visible, #body textarea:visible').evaluateAll(elements =>
        elements.filter(element => !['file','checkbox','radio','button','submit','hidden'].includes(element.type))
          .map(element => ({ id: element.id, type: element.type, value: element.value }))
      );
      for (const field of fields) {
        if (field.id && !field.value) await page.locator('#' + field.id).fill('Fiktiver BLUE-Testwert');
      }
      const unchecked = page.locator('#body input[type="checkbox"]:visible:not(:checked)');
      if (await unchecked.count()) await unchecked.first().check();
      const unselected = page.locator('#body input[type="radio"]:visible:not(:checked)');
      if (await unselected.count()) await unselected.first().check();

      const next = page.locator('#next');
      if (await next.isVisible() && !(await next.isDisabled())) {
        await next.click();
        continue;
      }
      break;
    }

    await page.getByRole('button', { name: 'Ja, deutlich besser' }).click();
    await page.getByRole('button', { name: 'Antworten lokal speichern' }).click();
    const saved = await page.evaluate(() => localStorage.getItem('blue.claims.feedback.v1'));
    assert.ok(saved, 'feedback should be stored only after the explicit save action');

    await page.getByRole('button', { name: 'Gespeicherte Rückmeldung auf diesem Gerät löschen' }).click();
    const afterDelete = await page.evaluate(() => localStorage.getItem('blue.claims.feedback.v1'));
    assert.equal(afterDelete, null, 'the in-app control should remove the local aggregate');
    assert.deepEqual(errors, [], 'feedback save/delete should not cause browser exceptions');
    assert.deepEqual(externalRequests, [], 'feedback must not be transmitted');
  } finally {
    await page.close();
  }
});

test('WORK: all seven fictional employment scenarios initialise their own topic and source references', async () => {
  const { page, errors, externalRequests } = await openModule('work');
  try {
    const scenarios = ['dismissal', 'fixed', 'contract', 'overtime', 'bullying', 'recognition', 'benefits'];
    for (const scenario of scenarios) {
      await page.locator('#sample').selectOption(scenario);
      assert.equal(await page.locator('#choice-topic').inputValue(), scenario,
        scenario + ' should map to its own review topic');
      assert.equal(await page.locator('#choice-country').inputValue(), 'de',
        scenario + ' should identify the fictional example as Germany');
      const next = page.locator('#next');
      assert.equal(await next.isDisabled(), false, scenario + ' should satisfy the preset first-step gate');
      await next.click();
      assert.ok((await page.locator('#sources').innerText()).trim().length > 0,
        scenario + ' should show its relevant source references');
      await page.locator('#clear').click();
    }
    assert.deepEqual(errors, [], 'all WORK scenarios should render without browser exceptions');
    assert.deepEqual(externalRequests, [], 'WORK scenario selection must not contact external services');
  } finally {
    await page.close();
  }
});

