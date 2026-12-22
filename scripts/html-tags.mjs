// Small, dependency-free HTML tag reader for the fixed static landing-page audit.
// It deliberately avoids regular expressions for parsing HTML.
function readAttributes(source, start, end) {
  const attributes = new Map();
  let i = start;
  while (i < end) {
    while (i < end && /[\\t\\n\\f\\r ]/.test(source[i])) i++;
    if (i >= end || source[i] === '/' || source[i] === '>') break;
    const nameStart = i;
    while (i < end && !/[\\t\\n\\f\\r =/>]/.test(source[i])) i++;
    if (i === nameStart) { i++; continue; }
    const name = source.slice(nameStart, i).toLowerCase();
    while (i < end && /[\\t\\n\\f\\r ]/.test(source[i])) i++;
    let value = '';
    if (source[i] === '=') {
      i++;
      while (i < end && /[\\t\\n\\f\\r ]/.test(source[i])) i++;
      const quote = source[i] === '"' || source[i] === "'" ? source[i++] : null;
      const valueStart = i;
      if (quote) {
        while (i < end && source[i] !== quote) i++;
        value = source.slice(valueStart, i);
        if (source[i] === quote) i++;
      } else {
        while (i < end && !/[\\t\\n\\f\\r >]/.test(source[i])) i++;
        value = source.slice(valueStart, i);
      }
    }
    if (!attributes.has(name)) attributes.set(name, value);
  }
  return attributes;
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
    if (boundary && !/[\\t\\n\\f\\r />]/.test(boundary)) {
      cursor = afterName;
      continue;
    }
    let end = afterName;
    let quote = null;
    while (end < html.length) {
      const ch = html[end];
      if (quote) {
        if (ch === quote) quote = null;
      } else if (ch === '"' || ch === "'") {
        quote = ch;
      } else if (ch === '>') {
        break;
      }
      end++;
    }
    if (end >= html.length) break;
    const attributes = readAttributes(html, afterName, end);
    let content = '';
    let elementEnd = end + 1;
    if (tag === 'script') {
      const close = lower.indexOf('</script', elementEnd);
      if (close < 0) break;
      const closeBoundary = lower[close + 8];
      if (closeBoundary && !/[\\t\\n\\f\\r >]/.test(closeBoundary)) {
        cursor = close + 8;
        continue;
      }
      content = html.slice(elementEnd, close);
      let closeEnd = close + 8;
      while (closeEnd < html.length && html[closeEnd] !== '>') closeEnd++;
      elementEnd = Math.min(closeEnd + 1, html.length);
    }
    elements.push({ attributes, content });
    cursor = elementEnd;
  }
  return elements;
}
