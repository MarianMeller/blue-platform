import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join, normalize } from 'node:path';
import vm from 'node:vm';

const read = (path) => readFileSync(path, 'utf8');
const modulePages = [
  'claims/index.html',
  'admin/index.html',
  'health/index.html',
  'benefits/index.html',
  'work/index.html'
];

class FakeClassList {
  constructor(owner) { this.owner = owner; this.values = new Set(); }
  add(value) { this.values.add(value); }
  remove(value) { this.values.delete(value); }
  contains(value) { return this.values.has(value); }
  toggle(value) {
    if (this.values.has(value)) { this.values.delete(value); return false; }
    this.values.add(value); return true;
  }
}

class FakeElement {
  constructor(tagName = 'div') {
    this.tagName = tagName.toUpperCase();
    this.children = [];
    this.attributes = {};
    this.listeners = {};
    this.options = [];
    this.files = [];
    this._value = '';
    this.selectedIndex = 0;
    this.textContent = '';
    this.hidden = false;
    this.disabled = false;
    this.className = '';
    this.classList = new FakeClassList(this);
  }
  get value() {
    if (this.tagName === 'SELECT' && this.options[this.selectedIndex]) {
      return this.options[this.selectedIndex].value;
    }
    return this._value;
  }
  set value(value) {
    this._value = String(value ?? '');
    if (this.tagName === 'SELECT') {
      const index = this.options.findIndex((option) => option.value === this._value);
      if (index >= 0) this.selectedIndex = index;
    }
  }
  add(option) {
    this.options.push(option);
    if (this.options.length === 1) {
      this.selectedIndex = 0;
      this._value = option.value;
    }
  }
  append(...nodes) { this.children.push(...nodes); }
  prepend(...nodes) { this.children.unshift(...nodes); }
  replaceChildren(...nodes) { this.children = [...nodes]; }
  addEventListener(name, callback) { this.listeners[name] = callback; }
  setAttribute(name, value) { this.attributes[name] = String(value); }
  getAttribute(name) { return this.attributes[name] ?? null; }
  focus() { this.focused = true; }
}

class FakeOption {
  constructor(text, value) {
    this.text = String(text);
    this.textContent = String(text);
    this.value = String(value);
  }
}

function bootModule(htmlPath) {
  const html = read(htmlPath);
  const elements = new Map();
  for (const match of html.matchAll(/\bid=["']([^"']+)["']/g)) {
    elements.set(match[1], new FakeElement());
  }
  const document = {
    getElementById: (id) => elements.get(id) ?? null,
    createElement: (tag) => new FakeElement(tag)
  };
  const localStore = new Map();
  const windowObject = { addEventListener() {} };
  const context = vm.createContext({
    document,
    window: windowObject,
    Option: FakeOption,
    navigator: { clipboard: { writeText: async () => {} } },
    localStorage: {
      getItem: (key) => localStore.get(key) ?? null,
      setItem: (key, value) => localStore.set(key, String(value))
    },
    URL,
    URLSearchParams,
    console
  });

  const base = dirname(htmlPath);
  const scripts = [...html.matchAll(/<script[^>]+src=["']([^"']+)["']/g)]
    .map((match) => normalize(join(base, match[1])));
  for (const scriptPath of scripts) {
    vm.runInContext(read(scriptPath), context, { filename: scriptPath });
  }
  return elements;
}

for (const page of modulePages) {
  test(page + ' initialises the real module scripts without a browser DOM crash', () => {
    const elements = bootModule(page);
    const title = elements.get('stepTitle');
    const body = elements.get('body');
    const letter = elements.get('letter');
    assert.ok(title && typeof title.textContent === 'string', 'step title must render');
    assert.ok(body && body.children.length > 0, 'first module step must render content');
    assert.ok(letter && typeof letter.textContent === 'string' && letter.textContent.length > 0,
      'fictional sample text must render');
    assert.equal(typeof elements.get('next').disabled, 'boolean');
  });
}
