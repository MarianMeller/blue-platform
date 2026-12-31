/* Independent offline verifier for the BLUE Creator ID v1.0 binary protocol (PROTOCOL.md).
   No dependencies, no network, no private keys, no signer code. */
(function (root) {
  'use strict';
  const MIB = 1024 * 1024;
  const LIMITS = { json: 50 * MIB, artifact: 10 * MIB, total: 25 * MIB, stages: 1000 };
  const ROOT_KEYS = ['format', 'protocol_version', 'artifacts', 'stages'];
  const ART_KEYS = ['content_hash', 'content_base64'];
  const STAGE_KEYS = ['stage_number', 'creator_id', 'action', 'human_participation',
    'content_hash', 'previous_hash', 'timestamp', 'public_key', 'signature'];
  const DIGEST = /^sha256:[0-9a-f]{64}$/;
  const STAMP = /^([0-9]{4})-([0-9]{2})-([0-9]{2})T([0-9]{2}):([0-9]{2}):([0-9]{2})Z$/;
  const LIMITATION = "Successful cryptographic verification establishes the integrity of the Provenance Chain and the validity of the declared public-key association with the Creator ID within the presented chain. It does not establish or authenticate the real-world identity of the human creator.";

  const enc = new TextEncoder();
  const subtle = () => (globalThis.crypto && globalThis.crypto.subtle) || null;

  class Stop extends Error {
    constructor(status, code, where, detail) { super(code); Object.assign(this, { status, code, where: where || '', detail: detail || '' }); }
  }
  const bad = (c, w, d) => { throw new Stop('INVALID', c, w, d); };
  const miss = (c, w, d) => { throw new Stop('INCOMPLETE', c, w, d); };
  const err = (c, w, d) => { throw new Stop('ERROR', c, w, d); };

  /* ---- strict JSON parser: keeps number literals, rejects duplicate keys ---- */
  class Num { constructor(raw) { this.raw = raw; } }
  function parse(s) {
    let i = 0;
    const fail = () => err('json', '', 'offset ' + i);
    const ws = () => { while (i < s.length && ' \t\n\r'.includes(s[i])) i++; };
    const str = () => {
      const start = i++;
      for (;;) {
        if (i >= s.length) fail();
        const c = s.charCodeAt(i);
        if (c === 34) { i++; break; }
        if (c < 32) fail();
        if (c === 92) {
          const e = s[i + 1];
          if (e === 'u') { if (!/^[0-9a-fA-F]{4}$/.test(s.substr(i + 2, 4))) fail(); i += 6; continue; }
          if (e === undefined || !'"\\/bfnrt'.includes(e)) fail();
          i += 2; continue;
        }
        i++;
      }
      return JSON.parse(s.slice(start, i));
    };
    const numRe = /-?(?:0|[1-9][0-9]*)(?:\.[0-9]+)?(?:[eE][+-]?[0-9]+)?/y;
    const val = (depth) => {
      if (depth > 64) err('depth');
      ws();
      const c = s[i];
      if (c === '{') {
        i++; const o = Object.create(null); ws();
        if (s[i] === '}') { i++; return o; }
        for (;;) {
          ws(); if (s[i] !== '"') fail();
          const k = str();
          if (k in o) err('dupkey', '', k.slice(0, 80));
          ws(); if (s[i++] !== ':') fail();
          o[k] = val(depth + 1); ws();
          if (s[i] === ',') { i++; continue; }
          if (s[i] === '}') { i++; return o; }
          fail();
        }
      }
      if (c === '[') {
        i++; const a = []; ws();
        if (s[i] === ']') { i++; return a; }
        for (;;) {
          a.push(val(depth + 1)); ws();
          if (s[i] === ',') { i++; continue; }
          if (s[i] === ']') { i++; return a; }
          fail();
        }
      }
      if (c === '"') return str();
      for (const [w, v] of [['true', true], ['false', false], ['null', null]]) if (s.startsWith(w, i)) { i += w.length; return v; }
      numRe.lastIndex = i; const m = numRe.exec(s);
      if (!m) fail();
      i += m[0].length; return new Num(m[0]);
    };
    const out = val(0); ws();
    if (i !== s.length) fail();
    return out;
  }

  /* ---- byte helpers ---- */
  const hex = (b) => Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('');
  const unhex = (h) => Uint8Array.from(h.match(/../g), (x) => parseInt(x, 16));
  const same = (a, b) => a.length === b.length && a.every((x, k) => x === b[k]);
  function cat(parts) {
    const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
    let o = 0; for (const p of parts) { out.set(p, o); o += p.length; }
    return out;
  }
  function toB64(b) {
    let s = '';
    for (let k = 0; k < b.length; k += 0x8000) s += String.fromCharCode.apply(null, b.subarray(k, k + 0x8000));
    return btoa(s);
  }
  function fromB64(v, where, maxLen) {
    if (typeof v !== 'string') bad('b64', where);
    if (v.length > Math.ceil(maxLen / 3) * 4) bad(maxLen > 64 ? 'toobig' : 'b64', where);
    if (v.length % 4 !== 0 || /[^A-Za-z0-9+/=]/.test(v)) bad('b64', where);
    let bin; try { bin = atob(v); } catch (e) { bad('b64', where); }
    const b = new Uint8Array(bin.length);
    for (let k = 0; k < bin.length; k++) b[k] = bin.charCodeAt(k);
    if (toB64(b) !== v) bad('b64', where);
    return b;
  }
  const sha = async (b) => new Uint8Array(await subtle().digest('SHA-256', b));

  /* ---- field checks ---- */
  const isObj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v) && !(v instanceof Num);
  function shape(v, keys, where) {
    if (!isObj(v)) bad('type', where);
    const m = keys.filter((k) => !(k in v));
    if (m.length) miss('missing', where, m.join(', '));
    const x = Object.keys(v).filter((k) => !keys.includes(k));
    if (x.length) bad('extra', where, x.join(', ').slice(0, 120));
  }
  function text(v, max, where) {
    if (typeof v !== 'string' || !v) bad('text', where);
    if (v.normalize('NFC') !== v) bad('nfc', where);
    if (/[\u0000-\u001f\u007f-\u009f]/.test(v)) bad('control', where);
    if (/[\ud800-\udbff](?![\udc00-\udfff])|(?:^|[^\ud800-\udbff])[\udc00-\udfff]/.test(v)) err('surrogate', where);
    const b = enc.encode(v);
    if (b.length > max) bad('toolong', where);
    return b;
  }
  function digest(v, where) {
    if (typeof v !== 'string' || !DIGEST.test(v)) bad('digestfmt', where);
    return unhex(v.slice(7));
  }
  function stamp(v, where) {
    const m = typeof v === 'string' && STAMP.exec(v);
    if (!m) bad('time', where);
    const [y, mo, d, h, mi, se] = m.slice(1).map(Number);
    const leap = (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
    const dim = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][mo - 1];
    if (y < 1 || !dim || d < 1 || d > dim || h > 23 || mi > 59 || se > 59) bad('time', where);
    return enc.encode(v);
  }
  function fixed(v, n, where) {
    const b = fromB64(v, where, n);
    if (b.length !== n) bad('b64', where);
    return b;
  }
  function uint(n, len) { const b = new Uint8Array(len); for (let k = len - 1; k >= 0; k--) { b[k] = n % 256; n = Math.floor(n / 256); } return b; }
  const lp = (b) => cat([uint(b.length, 4), b]);
  const domain = (t) => cat([enc.encode(t), new Uint8Array(1)]);
  const SIG_DOMAIN = domain('BLUE-CREATOR-ID:STAGE-SIGNATURE:V1');
  const HASH_DOMAIN = domain('BLUE-CREATOR-ID:STAGE-HASH:V1');

  async function supported() {
    if (!subtle()) return false;
    try { await subtle().importKey('raw', new Uint8Array(32).fill(9), { name: 'Ed25519' }, false, ['verify']); return true; }
    catch (e) { return e.name !== 'NotSupportedError'; }
  }

  async function check(doc) {
    if (isObj(doc) && 'provenance_chain' in doc && !('format' in doc)) miss('legacy', 'root');
    shape(doc, ROOT_KEYS, 'root');
    if (doc.format !== 'BLUE-CREATOR-ID') bad('format', 'root.format');
    if (doc.protocol_version !== '1.0') bad('version', 'root.protocol_version');
    if (!Array.isArray(doc.artifacts)) bad('type', 'artifacts');
    if (!Array.isArray(doc.stages)) bad('type', 'stages');
    if (!doc.stages.length) miss('nostages', 'stages');
    if (doc.stages.length > LIMITS.stages) bad('manystages', 'stages');

    const arts = new Map(); let total = 0;
    for (let k = 0; k < doc.artifacts.length; k++) {
      const a = doc.artifacts[k], w = 'artifacts[' + k + ']';
      shape(a, ART_KEYS, w);
      const want = digest(a.content_hash, w + '.content_hash');
      if (arts.has(a.content_hash)) bad('dupart', w);
      const bytes = fromB64(a.content_base64, w + '.content_base64', LIMITS.artifact);
      if (bytes.length > LIMITS.artifact) bad('toobig', w);
      total += bytes.length;
      if (total > LIMITS.total) bad('toobig', 'artifacts');
      if (!same(await sha(bytes), want)) bad('content', w);
      arts.set(a.content_hash, bytes);
    }

    const used = new Set(); const out = [];
    let prev = null, first = null, key = null;
    for (let k = 0; k < doc.stages.length; k++) {
      const s = doc.stages[k], w = 'stages[' + k + ']';
      shape(s, STAGE_KEYS, w);
      if (!(s.stage_number instanceof Num) || !/^-?[0-9]+$/.test(s.stage_number.raw)) bad('type', w + '.stage_number');
      if (BigInt(s.stage_number.raw) !== BigInt(k + 1)) bad('order', w + '.stage_number');
      const cid = text(s.creator_id, 128, w + '.creator_id');
      const act = text(s.action, 256, w + '.action');
      const part = text(s.human_participation, 128, w + '.human_participation');
      const ch = digest(s.content_hash, w + '.content_hash');
      if (!arts.has(s.content_hash)) miss('noart', w + '.content_hash');
      used.add(s.content_hash);
      let link = new Uint8Array(32);
      if (k === 0) { if (s.previous_hash !== null) bad('link', w + '.previous_hash'); }
      else {
        link = digest(s.previous_hash, w + '.previous_hash');
        if (!same(link, prev)) bad('link', w + '.previous_hash');
      }
      const ts = stamp(s.timestamp, w + '.timestamp');
      const pk = fixed(s.public_key, 32, w + '.public_key');
      const sig = fixed(s.signature, 64, w + '.signature');
      if (!first) {
        first = s;
        try { key = await subtle().importKey('raw', pk, { name: 'Ed25519' }, false, ['verify']); }
        catch (e) { bad('sig', w + '.public_key'); }
      } else if (s.creator_id !== first.creator_id || s.public_key !== first.public_key) bad('mixed', w);
      const payload = cat([SIG_DOMAIN, uint(k + 1, 8), lp(cid), lp(act), lp(part), ch, link, lp(ts), pk]);
      let ok = false;
      try { ok = await subtle().verify({ name: 'Ed25519' }, key, sig, payload); } catch (e) { ok = false; }
      if (!ok) bad('sig', w + '.signature');
      prev = await sha(cat([HASH_DOMAIN, payload, sig]));
      out.push(Object.assign({}, s, { stage_number: k + 1, stage_hash: 'sha256:' + hex(prev), content: arts.get(s.content_hash) }));
    }
    if (used.size !== arts.size) bad('unused', 'artifacts');
    return {
      status: 'VALID', stages_verified: out.length, artifacts_verified: arts.size,
      final_stage_hash: 'sha256:' + hex(prev), creator_id: first.creator_id, public_key: first.public_key,
      fingerprint: hex(await sha(fixed(first.public_key, 32, ''))), limitation: LIMITATION, stages: out
    };
  }

  /* ---- legacy profile (provenance-demo, spec_version 1.0). Verify only. ---- */
  const L_REQ = ['stage', 'creator_id', 'action', 'human_participation', 'content_hash', 'timestamp', 'signature', 'public_key'];
  const L_SIGNED = ['action', 'content_hash', 'creator_id', 'human_participation', 'previous_hash', 'stage', 'timestamp'];
  async function checkLegacy(doc) {
    if (!isObj(doc)) bad('type', 'root');
    if (doc.spec_version !== '1.0') bad('version', 'root.spec_version');
    const chain = doc.provenance_chain;
    if (!Array.isArray(chain) || !chain.length) bad('nostages', 'provenance_chain');
    if (chain.length > LIMITS.stages) bad('manystages', 'provenance_chain');
    const out = [];
    for (let k = 0; k < chain.length; k++) {
      const s = chain[k], w = 'provenance_chain[' + k + ']';
      if (!isObj(s)) bad('type', w);
      const m = L_REQ.filter((f) => !(f in s));
      if (m.length) bad('missing', w, m.join(', '));
      const x = Object.keys(s).filter((f) => f !== 'previous_hash' && !L_REQ.includes(f));
      if (x.length) bad('extra', w, x.join(', ').slice(0, 120));
      if (!(s.stage instanceof Num) || !/^-?[0-9]+$/.test(s.stage.raw) || BigInt(s.stage.raw) !== BigInt(k + 1)) bad('order', w + '.stage');
      for (const f of ['creator_id', 'action', 'human_participation']) {
        if (typeof s[f] !== 'string' || !s[f]) bad('text', w + '.' + f);
        if (/[\ud800-\udbff](?![\udc00-\udfff])|(?:^|[^\ud800-\udbff])[\udc00-\udfff]/.test(s[f])) err('surrogate', w + '.' + f);
      }
      digest(s.content_hash, w + '.content_hash');
      if (k === 0) { if ('previous_hash' in s) bad('link', w + '.previous_hash'); }
      else { digest(s.previous_hash, w + '.previous_hash'); if (s.previous_hash !== chain[k - 1].content_hash) bad('link', w + '.previous_hash'); }
      if (typeof s.signature !== 'string' || !/^[0-9a-f]{128}$/.test(s.signature)) bad('sig', w + '.signature');
      if (typeof s.public_key !== 'string' || !/^[0-9a-f]{64}$/.test(s.public_key)) bad('sig', w + '.public_key');
      stamp(s.timestamp, w + '.timestamp');
      const o = {};
      for (const f of L_SIGNED) if (f in s) o[f] = f === 'stage' ? k + 1 : s[f];
      const pk = unhex(s.public_key);
      let ok = false;
      try {
        const key = await subtle().importKey('raw', pk, { name: 'Ed25519' }, false, ['verify']);
        ok = await subtle().verify({ name: 'Ed25519' }, key, unhex(s.signature), enc.encode(JSON.stringify(o)));
      } catch (e) { ok = false; }
      if (!ok) bad('sig', w + '.signature');
      out.push(Object.assign({}, s, { stage: k + 1, fingerprint: hex(await sha(pk)) }));
    }
    return { status: 'VALID', profile: 'legacy-1.0', stages_verified: out.length, limitation: LIMITATION, stages: out };
  }

  async function verify(input, fn) {
    try {
      const raw = typeof input === 'string' ? enc.encode(input) : new Uint8Array(input);
      if (raw.length > LIMITS.json) err('toobigjson');
      if (!(await supported())) err('nocrypto');
      if (raw[0] === 0xef && raw[1] === 0xbb && raw[2] === 0xbf) err('bom');
      let s;
      try { s = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(raw); } catch (e) { err('utf8'); }
      return await (fn || check)(parse(s));
    } catch (e) {
      if (e instanceof Stop) return { status: e.status, code: e.code, where: e.where, detail: e.detail };
      return { status: 'ERROR', code: 'internal', where: '', detail: String(e && e.name) };
    }
  }

  /* Optional checks outside the protocol. They never change the protocol status. */
  async function compare(result, opts) {
    const o = opts || {}; const r = { key: 'unchecked', content: 'unchecked', head: 'unchecked' };
    if (result.status !== 'VALID') return r;
    if (o.expectedKey && o.expectedKey.trim()) {
      const e = o.expectedKey.trim();
      const f = e.replace(/[\s:]/g, '').toLowerCase();
      r.key = (e === result.public_key || f === result.fingerprint) ? 'match' : 'mismatch';
    }
    if (o.content) {
      const h = 'sha256:' + hex(await sha(new Uint8Array(o.content)));
      const hits = result.stages.filter((s) => s.content_hash === h).map((s) => s.stage_number);
      const last = result.stages[result.stages.length - 1];
      r.content = last.content_hash === h ? 'match' : hits.length ? 'older' : 'mismatch';
      r.contentStages = hits;
    }
    if (o.expectedHead && o.expectedHead.trim()) {
      const e = o.expectedHead.trim().toLowerCase();
      const h = e.startsWith('sha256:') ? e : 'sha256:' + e;
      r.head = h === result.final_stage_hash ? 'match' : result.stages.some((s) => s.stage_hash === h) ? 'newer' : 'mismatch';
    }
    return r;
  }

  const api = { verify: (i) => verify(i), verifyLegacy: (i) => verify(i, checkLegacy), compare, supported, LIMITS, LIMITATION };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.BlueVerifier = api;
})(globalThis);
