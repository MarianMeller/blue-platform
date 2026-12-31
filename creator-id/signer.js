/* Signer for the BLUE Creator ID v1.0 binary protocol. Independent of verifier.js. */
(function (root) {
  'use strict';
  const MIB = 1024 * 1024;
  const enc = new TextEncoder();
  const S = () => globalThis.crypto.subtle;
  const ED = { name: 'Ed25519' };

  const b64 = (b) => { let s = ''; for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode.apply(null, b.subarray(i, i + 0x8000)); return btoa(s); };
  const unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  const hex = (b) => Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('');
  const unhex = (h) => Uint8Array.from(h.replace('sha256:', '').match(/../g), (x) => parseInt(x, 16));
  const sha = async (b) => new Uint8Array(await S().digest('SHA-256', b));
  const join = (parts) => { const o = new Uint8Array(parts.reduce((a, p) => a + p.length, 0)); let i = 0; parts.forEach((p) => { o.set(p, i); i += p.length; }); return o; };
  const be = (n, len) => { const b = new Uint8Array(len); const v = new DataView(b.buffer); v.setUint32(len - 4, n); return b; };
  const lp = (b) => join([be(b.length, 4), b]);
  const dom = (t) => join([enc.encode(t), Uint8Array.of(0)]);

  function fail(code) { const e = new Error(code); e.code = code; throw e; }
  function clean(v, max, code) {
    const t = String(v || '').normalize('NFC').trim();
    if (!t || /[\u0000-\u001f\u007f-\u009f]/.test(t) || enc.encode(t).length > max) fail(code);
    if (t.isWellFormed && !t.isWellFormed()) fail(code);
    return t;
  }
  function payload(st) {
    return join([dom('BLUE-CREATOR-ID:STAGE-SIGNATURE:V1'), be(st.stage_number, 8),
      lp(enc.encode(st.creator_id)), lp(enc.encode(st.action)), lp(enc.encode(st.human_participation)),
      unhex(st.content_hash), st.previous_hash ? unhex(st.previous_hash) : new Uint8Array(32),
      lp(enc.encode(st.timestamp)), unb64(st.public_key)]);
  }
  const stageHash = async (st) => 'sha256:' + hex(await sha(join([dom('BLUE-CREATOR-ID:STAGE-HASH:V1'), payload(st), unb64(st.signature)])));

  async function wrap(priv, pubRaw) {
    return { priv, publicKey: b64(pubRaw), fingerprint: hex(await sha(pubRaw)) };
  }
  async function generate() {
    const kp = await S().generateKey(ED, true, ['sign', 'verify']);
    return wrap(kp.privateKey, new Uint8Array(await S().exportKey('raw', kp.publicKey)));
  }
  async function fromSeed(seed) {
    const pkcs8 = join([unhex('302e020100300506032b657004220420'), seed]);
    const priv = await S().importKey('pkcs8', pkcs8, ED, true, ['sign']);
    const jwk = await S().exportKey('jwk', priv);
    return wrap(priv, unb64(jwk.x.replace(/-/g, '+').replace(/_/g, '/') + '='));
  }

  /* Password-protected key file: PBKDF2-SHA256 + AES-256-GCM. */
  const ITER = 600000;
  async function kek(pass, salt, iter) {
    const base = await S().importKey('raw', enc.encode(pass.normalize('NFC')), 'PBKDF2', false, ['deriveKey']);
    return S().deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: iter }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
  }
  async function exportKey(k, pass) {
    if (!pass || pass.length < 12) fail('pass');
    const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
    const pk8 = new Uint8Array(await S().exportKey('pkcs8', k.priv));
    const ct = new Uint8Array(await S().encrypt({ name: 'AES-GCM', iv, additionalData: enc.encode(k.publicKey) }, await kek(pass, salt, ITER), pk8));
    pk8.fill(0);
    return JSON.stringify({ type: 'encrypted-ed25519-key', kdf: 'PBKDF2-SHA256', iterations: ITER, salt: b64(salt), iv: b64(iv), public_key: k.publicKey, ciphertext: b64(ct) }, null, 2);
  }
  async function importKey(textIn, pass) {
    try {
      const f = JSON.parse(textIn);
      if (f.type !== 'encrypted-ed25519-key' || !Number.isInteger(f.iterations) || f.iterations < 100000 || f.iterations > 5000000) fail('keyfile');
      const pk8 = await S().decrypt({ name: 'AES-GCM', iv: unb64(f.iv), additionalData: enc.encode(f.public_key) }, await kek(pass, unb64(f.salt), f.iterations), unb64(f.ciphertext));
      const priv = await S().importKey('pkcs8', pk8, ED, true, ['sign']);
      const k = await wrap(priv, unb64(f.public_key));
      const probe = enc.encode('probe');
      const pub = await S().importKey('raw', unb64(f.public_key), ED, false, ['verify']);
      if (!(await S().verify(ED, pub, await S().sign(ED, priv, probe), probe))) fail('keyfile');
      return k;
    } catch (e) { fail('keyfile'); }
  }

  const now = () => new Date().toISOString().slice(0, 19) + 'Z';
  const empty = () => ({ format: 'BLUE-CREATOR-ID', protocol_version: '1.0', artifacts: [], stages: [] });

  async function append(chain, k, f) {
    const c = chain || empty();
    const last = c.stages[c.stages.length - 1];
    if (c.stages.length >= 1000) fail('limit');
    if (last && last.public_key !== k.publicKey) fail('otherkey');
    const bytes = f.content instanceof Uint8Array ? f.content : enc.encode(String(f.content));
    if (bytes.length > 10 * MIB) fail('limit');
    const h = 'sha256:' + hex(await sha(bytes));
    const artifacts = c.artifacts.slice();
    if (!artifacts.some((a) => a.content_hash === h)) {
      const total = artifacts.reduce((n, a) => n + Math.floor(a.content_base64.length * 3 / 4), bytes.length);
      if (total > 25 * MIB) fail('limit');
      artifacts.push({ content_hash: h, content_base64: b64(bytes) });
    }
    const st = {
      stage_number: c.stages.length + 1,
      creator_id: last ? last.creator_id : clean(f.creator_id, 128, 'cid'),
      action: clean(f.action, 256, 'act'),
      human_participation: clean(f.human_participation, 128, 'part'),
      content_hash: h,
      previous_hash: last ? await stageHash(last) : null,
      timestamp: f.timestamp || now(),
      public_key: k.publicKey
    };
    st.signature = b64(new Uint8Array(await S().sign(ED, k.priv, payload(st))));
    return { format: c.format, protocol_version: c.protocol_version, artifacts, stages: c.stages.concat([st]) };
  }

  /* Rebuild a clean chain object from a VALID verification result. */
  function fromVerified(r) {
    const seen = new Map();
    const stages = r.stages.map((s) => {
      if (!seen.has(s.content_hash)) seen.set(s.content_hash, b64(s.content));
      return { stage_number: s.stage_number, creator_id: s.creator_id, action: s.action, human_participation: s.human_participation,
        content_hash: s.content_hash, previous_hash: s.previous_hash, timestamp: s.timestamp, public_key: s.public_key, signature: s.signature };
    });
    return { format: 'BLUE-CREATOR-ID', protocol_version: '1.0', artifacts: Array.from(seen, ([content_hash, content_base64]) => ({ content_hash, content_base64 })), stages };
  }

  /* Experimental one-way mapping to a c2patool manifest definition. */
  const IPTC = 'http://cv.iptc.org/newscodes/digitalsourcetype/';
  const SRC = { 'human-only': 'humanEdits', 'ai-assisted': 'compositeWithTrainedAlgorithmicMedia', 'ai-generated-human-reviewed': 'trainedAlgorithmicMedia', 'ai-generated': 'trainedAlgorithmicMedia' };
  const ACT = { created: 'c2pa.created', edited: 'c2pa.edited', translated: 'c2pa.translated', published: 'c2pa.published' };
  function toC2pa(r) {
    if (r.status !== 'VALID') fail('notvalid');
    const actions = r.stages.map((s, i) => {
      const a = { action: i === 0 ? 'c2pa.created' : (ACT[s.action] && s.action !== 'created' ? ACT[s.action] : 'c2pa.unknown'), when: s.timestamp };
      if (a.action === 'c2pa.unknown') a.description = s.action;
      let src = SRC[s.human_participation];
      if (src === 'humanEdits' && i === 0) src = 'digitalCreation';
      if (src) a.digitalSourceType = IPTC + src;
      return a;
    });
    return {
      claim_generator_info: [{ name: 'creator-id-bridge-prototype', version: '0.1' }],
      assertions: [
        { label: 'c2pa.actions.v2', data: { actions, allActionsIncluded: false } },
        { label: 'org.example.creator-id.chain', data: { protocol_version: '1.0', final_stage_hash: r.final_stage_hash, content_hash: r.stages[r.stages.length - 1].content_hash,
          stages: r.stages.map((s) => ({ stage_number: s.stage_number, creator_id: s.creator_id, action: s.action, human_participation: s.human_participation, content_hash: s.content_hash, previous_hash: s.previous_hash, timestamp: s.timestamp, public_key: s.public_key, signature: s.signature })) } }
      ]
    };
  }

  const api = { generate, fromSeed, exportKey, importKey, append, empty, fromVerified, stageHash, toC2pa };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.BlueSigner = api;
})(globalThis);
