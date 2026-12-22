// Dependency-free reader for the fixed static HTML audit. No regex is used to parse markup.
const isSpace = (ch) => ch === ' ' || ch === '\t' || ch === '\n' || ch === '\f' || ch === '\r';
const isAttributeDelimiter = (ch) => isSpace(ch) || ch === '=' || ch === '/' || ch === '>';
const isTagBoundary = (ch) => isSpace(ch) || ch === '/' || ch === '>';

function readAttributes(source, start, end) {
  const attributes = new Map();
  let i = start;
  while (i < end) {
    while (i < end && isSpace(source[i])) i++;
    if (i >= end || source[i] === '/' || source[i] === '>') break;
    const nameStart = i;
    while (i < end && !isAttributeDelimiter(source[i])) i++;
    if (i === nameStart) { i++; continue; }
    const name = source.slice(nameStart, i).toLowerCase();
    while (i < end && isSpace(source[i])) i++;
    let value = '';
    if (source[i] === '=') {
      i++;
      while (i < end && isSpace(source[i])) i++;
      const quote = source[i] === '"' || source[i] === "'" ? source[i++] : null;
      const valueStart = i;
      if (quote) {
        while (i < end && source[i] !== quote) i++;
        value = source.slice(valueStart, i);
        if (source[i] === quote) i++;
      } else {
        while (i < end && !isSpace(source[i]) && source[i] !== '>') i++;
        value = source.slice(valueStart, i);
      }
    }
    if (!attributes.has(name)) attributes.set(name, value);
  }
  return attributes;
}

function readTagEnd(html, start) {
  let quote = null;
  let i = start;
  while (i < html.length) {
    const ch = html[i];
    if (quote) {
      if (ch === quote) quote = null;
    } else if (ch === '"' || ch === "'") {
      quote = ch;
    } else if (ch === '>') {
      return i;
    }
    i++;
  }
  return -1;
}

export function findHtmlElements(html, tagName) {
  const tag = tagName.toLowerCase();
  const needle = '<' + tag;
  const lower = html.toLowerCase();
  const elements = [];
  let cursor = 0;
  while (cursor < html.length) {
    const open = lower.indexOf(needle, cursor);
    if (open < 0) break;
    const afterName = open + needle.length;
    const boundary = lower[afterName];
    if (boundary && !isTagBoundary(boundary)) {
      cursor = afterName;
      continue;
    }
    const end = readTagEnd(html, afterName);
    if (end < 0) break;
    const attributes = readAttributes(html, afterName, end);
    let content = '';
    let elementEnd = end + 1;
    if (tag === 'script') {
      const close = lower.indexOf('</script', elementEnd);
      if (close < 0) break;
      const closeBoundary = lower[close + 8];
      if (closeBoundary && !isSpace(closeBoundary) && closeBoundary !== '>') {
        cursor = close + 8;
        continue;
      }
      content = html.slice(elementEnd, close);
      const closeEnd = readTagEnd(html, close + 8);
      if (closeEnd < 0) break;
      elementEnd = closeEnd + 1;
    }
    elements.push({ attributes, content });
    cursor = elementEnd;
  }
  return elements;
}

export function hasInlineEventHandlers(html) {
  const lower = html.toLowerCase();
  let cursor = 0;
  while (cursor < html.length) {
    const open = lower.indexOf('<', cursor);
    if (open < 0) return false;
    const next = lower[open + 1];
    if (!next || next === '/' || next === '!' || next === '?') {
      cursor = open + 1;
      continue;
    }
    let nameEnd = open + 1;
    while (nameEnd < html.length && !isTagBoundary(html[nameEnd])) nameEnd++;
    const end = readTagEnd(html, nameEnd);
    if (end < 0) return false;
    const attrs = readAttributes(html, nameEnd, end);
    for (const name of attrs.keys()) if (name.startsWith('on')) return true;
    cursor = end + 1;
  }
  return false;
}
