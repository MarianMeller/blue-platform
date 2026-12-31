(function () {
  'use strict';
  const V = globalThis.BlueVerifier, G = globalThis.BlueSigner, D = globalThis.BlueDemo, L = globalThis.BlueI18n;
  const X = globalThis.BlueI18nDemo;
  const PC = globalThis.BluePartners;
  Object.keys(L).forEach((l) => Object.assign(L[l], X[l], { P: PC && PC[l] }));
  const $ = (id) => document.getElementById(id);
  const enc = new TextEncoder();
  let lang = 'pl', tab = 4, step = 0, caseId = 'genuine', guess = null, last = null, key = null, chain = G.empty(), vbytes = null, busy = false;
  const t = () => L[lang];
  const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  const lab = (o, k) => (has(o, k) ? o[k] : k === 'unspecified' ? t().unspec : k);

  function el(tag, attrs, ...kids) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (k === 'on') n.addEventListener('click', v); else if (k === 'class') n.className = v; else n.setAttribute(k, v);
    }
    for (const c of kids.flat(Infinity)) if (c !== null && c !== undefined && c !== false) n.append(c);
    return n;
  }
  const fill = (id, ...kids) => $(id).replaceChildren(...kids.flat(Infinity).filter(Boolean));
  const fpFmt = (f) => f.match(/.{4}/g).join(' ');
  const readFile = async (f, max) => { if (f.size > max) { const e = new Error('limit'); e.code = 'limit'; throw e; } return new Uint8Array(await f.arrayBuffer()); };
  function download(name, data, type) {
    const u = URL.createObjectURL(new Blob([data], { type: type || 'application/json' }));
    const a = el('a', { href: u, download: name }); document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(u), 5000);
  }
  const json = (o) => JSON.stringify(o, null, 2) + '\n';
  function asText(b) {
    try { const s = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(b); return /[\u0000-\u0008\u000e-\u001f]/.test(s) ? null : s; } catch (e) { return null; }
  }
  function imgType(b) {
    if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return ['image/png', 'png'];
    if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return ['image/jpeg', 'jpg'];
    if (b[0] === 0x25 && b[1] === 0x50 && b[2] === 0x44 && b[3] === 0x46) return ['application/pdf', 'pdf'];
    return null;
  }
  const errText = (c) => (c && has(t().e, c) ? t().e[c] : t().e.internal);

  /* ---------- rendering a result ---------- */
  function checkRow(kind, title, body) {
    const ic = { ok: '✓', bad: '✗', warn: '!', na: '?' }[kind];
    return el('li', {}, el('span', { class: 'ic i-' + kind, 'aria-hidden': 'true' }, ic), el('div', {}, el('strong', {}, title), el('div', {}, body)));
  }
  function contentView(s) {
    const b = s.content, txt = asText(b), ty = imgType(b), out = [];
    if (txt !== null) out.push(el('pre', {}, txt.length > 20000 ? txt.slice(0, 20000) + '…' : txt));
    else if (ty && ty[0].startsWith('image/')) {
      const u = URL.createObjectURL(new Blob([b], { type: ty[0] }));
      const im = el('img', { class: 'prev', alt: '#' + s.stage_number, src: u }); im.onload = im.onerror = () => URL.revokeObjectURL(u); out.push(im);
    } else out.push(el('p', { class: 'muted' }, t().bin + ' · ' + b.length + ' B'));
    out.push(el('button', { on: () => download('stage-' + s.stage_number + '.' + (txt !== null ? 'txt' : ty ? ty[1] : 'bin'), b, 'application/octet-stream') }, t().save));
    return out;
  }
  function stageItem(s, full) {
    return el('li', {}, el('strong', {}, s.stage_number + '. ', el('bdi', {}, lab(t().acts, s.action))),
      el('div', { class: 'muted' }, t().part + ': ', el('bdi', {}, lab(t().parts, s.human_participation)), ' · ' + t().time + ': ' + s.timestamp),
      full ? contentView(s) : null, full ? el('div', { class: 'mono muted' }, s.content_hash) : null);
  }
  function principle(r) {
    const T = t();
    if (lang === 'en') return [el('p', { class: 'principle' }, el('strong', {}, r.limitation))];
    return [el('p', { class: 'principle' }, el('strong', {}, T.principle)), el('p', { class: 'muted', lang: 'en' }, r.limitation)];
  }
  function renderLegacy(r) {
    const T = t();
    const head = el('div', { class: 'box warn' }, el('h2', {}, T.legH, el('span', { class: 'tag' }, 'LEGACY 1.0')), principle(r), el('p', {}, T.legP));
    const ol = el('ol', { class: 'tl' }, r.stages.slice(0, 100).map((s) => el('li', {},
      el('strong', {}, s.stage + '. ', el('bdi', {}, s.action)),
      el('div', {}, T.declared + ': ', el('bdi', {}, s.creator_id)),
      el('div', { class: 'muted' }, T.part + ': ', el('bdi', {}, s.human_participation), ' · ' + T.time + ': ' + s.timestamp),
      el('div', { class: 'muted' }, T.fp), el('div', { class: 'mono' }, fpFmt(s.fingerprint)),
      el('div', { class: 'muted' }, 'content_hash'), el('div', { class: 'mono' }, s.content_hash))));
    return [head, el('h3', {}, T.history), el('p', { class: 'muted' }, T.claimNote), ol, r.stages.length > 100 ? el('p', { class: 'muted' }, '100 / ' + r.stages.length) : null];
  }
  function render(r, c, full) {
    if (r.profile === 'legacy-1.0') return renderLegacy(r);
    const T = t();
    const kind = r.status === 'VALID' ? (c.key === 'mismatch' || c.content === 'mismatch' || c.head === 'mismatch' ? 'warn' : 'ok') : r.status === 'INVALID' ? 'bad' : 'warn';
    const head = el('div', { class: 'box ' + kind }, el('h2', {}, T.st[r.status], el('span', { class: 'tag' }, r.status)));
    if (r.status !== 'VALID') {
      head.append(el('p', {}, r.code === 'nocrypto' ? T.nocrypto : errText(r.code)));
      if (r.where || r.detail) head.append(el('div', { class: 'mono muted' }, [r.where, r.detail].filter(Boolean).join(' — ')));
      return [head];
    }
    head.append(...principle(r));
    const K = { match: 'ok', mismatch: 'bad', unchecked: 'warn', older: 'warn', newer: 'ok' };
    const rows = [checkRow('ok', T.rows[0], T.r.chain), checkRow(K[c.key], T.rows[1], T.r.key[c.key])];
    if (c.content !== 'unchecked') rows.push(checkRow(K[c.content], T.rows[2], T.r.content[c.content] + (c.content === 'older' ? ' ' + c.contentStages.join(', ') : '')));
    if (c.head !== 'unchecked') rows.push(checkRow(K[c.head], T.rows[3], T.r.head[c.head]));
    rows.push(checkRow('na', T.rows[4], T.r.truth));
    head.append(el('ul', { class: 'checks' }, rows));
    const out = [head];
    if (full && D.demoKeys.includes(r.public_key)) out.push(el('p', { class: 'box warn' }, T.demoKey));
    if (r.stages.some((s) => /[\u061c\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/.test(s.creator_id + s.action + s.human_participation))) out.push(el('p', { class: 'box warn' }, T.bidi));
    const dl = el('dl', {}, el('dt', {}, T.declared), el('dd', {}, el('bdi', {}, r.creator_id)), el('dt', {}, T.fp), el('dd', { class: 'mono' }, fpFmt(r.fingerprint)));
    if (full) dl.append(el('dt', {}, T.pub), el('dd', { class: 'mono' }, r.public_key), el('dt', {}, T.head), el('dd', { class: 'mono' }, r.final_stage_hash));
    out.push(el('div', { class: 'card' }, dl));
    const ol = el('ol', { class: 'tl' }, r.stages.slice(0, 50).map((s) => stageItem(s, full)));
    out.push(el('h3', {}, T.history), el('p', { class: 'muted' }, T.claimNote), ol);
    if (r.stages.length > 50) { const b = el('button', { on: () => { ol.append(...r.stages.slice(50).map((s) => stageItem(s, full))); b.remove(); } }, T.more + ' (' + r.stages.length + ')'); out.push(b); }
    if (full) {
      out.push(el('div', { class: 'card' }, el('h2', {}, T.ask), el('ul', {}, T.askList.map((q) => el('li', {}, q)))));
      out.push(el('button', { on: () => download('verification-report.json', json({ status: r.status, stages_verified: r.stages_verified, artifacts_verified: r.artifacts_verified, final_stage_hash: r.final_stage_hash, declared_creator_id: r.creator_id, public_key: r.public_key, key_fingerprint: r.fingerprint, comparisons: c, fundamental_principle: r.limitation })) }, T.report));
    }
    return out;
  }

  /* ---------- exercise ---------- */
  const CASES = ['genuine', 'tampered', 'impostor', 'claim'];
  async function renderLearn() {
    const T = t(), cs = D.cases[lang][caseId];
    fill('cases', CASES.map((id) => el('button', { 'aria-pressed': String(id === caseId), on: () => { caseId = id; guess = null; renderLearn(); } }, T.cases[id])));
    $('msg').textContent = cs.shown;
    fill('guesses', T.guesses.map((g, i) => el('button', { 'aria-pressed': String(i === guess), on: () => { guess = i; renderLearn(); } }, g)));
    if (guess === null) return fill('lesson');
    const r = await V.verify(JSON.stringify(cs.chain));
    const c = await V.compare(r, { expectedKey: D.known });
    const i = CASES.indexOf(caseId);
    fill('lesson', el('p', { class: 'box info' }, el('strong', {}, T.lesson[caseId])), render(r, c, false),
      i < 3 ? el('button', { class: 'primary', on: () => { caseId = CASES[i + 1]; guess = null; renderLearn(); $('cases').scrollIntoView(); } }, T.next) : null);
  }

  /* ---------- verify ---------- */
  async function runVerify() {
    const input = vbytes || $('vjson').value;
    let r = await V.verify(input);
    if (r.code === 'legacy') r = await V.verifyLegacy(input);
    let content = null; const f = $('cfile').files[0];
    if (f) content = new Uint8Array(await f.arrayBuffer());
    else if ($('ctext').value) content = enc.encode($('ctext').value);
    const c = await V.compare(r, { expectedKey: $('ekey').value, expectedHead: $('ehead').value, content });
    last = [r, c]; fill('vout', render(r, c, true));
  }
  async function loadV(f) {
    if (!f) return;
    if (f.size > V.LIMITS.json) { last = [{ status: 'ERROR', code: 'toobigjson' }, {}]; return fill('vout', render(...last, true)); }
    vbytes = new Uint8Array(await f.arrayBuffer());
    $('vjson').value = vbytes.length < 200000 ? new TextDecoder().decode(vbytes) : f.name + ' (' + vbytes.length + ' B)';
    runVerify();
  }
  function setV(obj) { vbytes = null; $('vfile').value = ''; $('vjson').value = json(obj); }
  $('vfile').onchange = (e) => loadV(e.target.files[0]);
  $('vjson').oninput = () => { vbytes = null; $('vfile').value = ''; };
  $('vgo').onclick = runVerify;
  $('vsample').onclick = () => { clearV(); setV(D.example.chain); runVerify(); };
  $('vdl').onclick = () => dlEx(); $('vcard').onclick = () => dlCard();
  const clearV = () => { ['vjson', 'vfile', 'ekey', 'ehead', 'cfile', 'ctext'].forEach((i) => ($(i).value = '')); vbytes = null; last = null; fill('vout'); };
  $('vclear').onclick = clearV;
  const dz = $('drop');
  dz.ondragover = (e) => { e.preventDefault(); dz.classList.add('over'); };
  dz.ondragleave = () => dz.classList.remove('over');
  dz.ondrop = (e) => { e.preventDefault(); dz.classList.remove('over'); loadV(e.dataTransfer.files[0]); };
  window.addEventListener('dragover', (e) => e.preventDefault());
  window.addEventListener('drop', (e) => e.preventDefault());

  /* ---------- sign ---------- */
  const fail = (code) => { const e = new Error(code); e.code = code; throw e; };
  const guard = (fn) => async (e) => {
    if (busy) return; busy = true; $('serr').hidden = true;
    try { await fn(e); } catch (x) { $('serr').textContent = errText(x.code); $('serr').hidden = false; $('serr').scrollIntoView({ block: 'nearest' }); }
    finally { busy = false; renderSign(); }
  };
  function renderSign() {
    const T = t(), n = chain.stages.length;
    fill('kinfo', key ? el('dl', {}, el('dt', {}, T.fp), el('dd', { class: 'mono' }, fpFmt(key.fingerprint))) : el('p', { class: 'muted' }, T.nokeyYet));
    ['kcard', 'kdel', 'kexp'].forEach((i) => ($(i).disabled = !key));
    ['sdl', 'sver', 'sc2', 'sreset'].forEach((i) => ($(i).disabled = !n));
    $('cid').disabled = n > 0; if (n) $('cid').value = chain.stages[0].creator_id;
    $('reuse').parentElement.hidden = !n; if (!n) $('reuse').checked = false;
    $('cin').hidden = $('reuse').checked;
    fill('slist', n ? chain.stages.map((s) => el('li', {}, el('bdi', {}, lab(T.acts, s.action)), ' · ', el('bdi', {}, lab(T.parts, s.human_participation)), ' · ' + s.timestamp)) : el('li', { class: 'muted' }, T.none));
  }
  $('reuse').onchange = renderSign;
  $('act').onchange = () => { if (chain.stages.length) { $('reuse').checked = ['reviewed', 'approved', 'published'].includes($('act').value); renderSign(); } };
  $('kgen').onclick = guard(async () => { key = await G.generate(); chain = G.empty(); });
  $('kdel').onclick = guard(async () => { key = null; chain = G.empty(); $('kpass').value = ''; });
  $('kexp').onclick = guard(async () => { download('private-key-encrypted.json', await G.exportKey(key, $('kpass').value)); $('kpass').value = ''; });
  $('kimp').onchange = guard(async (e) => {
    const f = e.target.files[0]; e.target.value = ''; if (!f) return;
    key = await G.importKey(new TextDecoder().decode(await readFile(f, 10000)), $('kpass').value); $('kpass').value = '';
    if (chain.stages.length && chain.stages[0].public_key !== key.publicKey) chain = G.empty();
  });
  $('kcard').onclick = guard(async () => download('public-key-card.txt', 'Creator ID: ' + ($('cid').value || '-') + '\nEd25519 public key: ' + key.publicKey + '\nSHA-256 fingerprint: ' + fpFmt(key.fingerprint) + '\n', 'text/plain'));
  $('sadd').onclick = guard(async () => {
    if (!key) fail('nokey');
    let content; const f = $('sfile').files[0];
    if ($('reuse').checked) {
      const h = chain.stages[chain.stages.length - 1].content_hash;
      content = Uint8Array.from(atob(chain.artifacts.find((a) => a.content_hash === h).content_base64), (ch) => ch.charCodeAt(0));
    } else if (f) content = await readFile(f, 10 * 1048576);
    else if ($('stext').value.trim()) content = $('stext').value;
    else fail('nocontent');
    chain = await G.append(chain, key, { creator_id: $('cid').value, action: $('act').value, human_participation: $('part').value, content });
    $('sfile').value = ''; $('act').value = 'edited'; $('reuse').checked = false;
  });
  $('sdl').onclick = () => download('provenance-chain.json', json(chain));
  $('sver').onclick = () => { clearV(); setV(chain); show(1); runVerify(); };
  $('sc2').onclick = guard(async () => download('c2pa-manifest.json', json(G.toC2pa(await V.verify(json(chain))))));
  $('sreset').onclick = guard(async () => { chain = G.empty(); $('act').value = 'created'; });
  $('scont').onchange = guard(async (e) => {
    const f = e.target.files[0]; e.target.value = ''; if (!f) return;
    if (!key) fail('nokey');
    const r = await V.verify(await readFile(f, V.LIMITS.json));
    if (r.status !== 'VALID') fail('notvalid');
    if (r.public_key !== key.publicKey) fail('otherkey');
    chain = G.fromVerified(r); $('act').value = 'edited';
  });

  /* ---------- guided demo ---------- */
  const EX = D.example;
  const unb = (s) => Uint8Array.from(atob(s), (ch) => ch.charCodeAt(0));
  const tob = (b) => { let s = ''; b.forEach((x) => (s += String.fromCharCode(x))); return btoa(s); };
  const exHead = EX.chain.stages[EX.chain.stages.length - 1];
  const exText = asText(unb(EX.chain.artifacts.find((x) => x.content_hash === exHead.content_hash).content_base64));
  const dlEx = () => download('demo-chain.json', json(EX.chain));
  const dlCard = () => download('demo-key-card.txt', EX.card, 'text/plain');
  const dlRow = () => el('div', { class: 'row' }, el('button', { on: dlEx }, t().dlEx), el('button', { on: dlCard }, t().dlCard));
  function openV(c, withKey) {
    clearV(); setV(c);
    if (withKey) { $('ekey').value = fpFmt(EX.fingerprint); $('extra').open = true; }
    show(1); runVerify(); $('tabs').scrollIntoView();
  }
  async function judge(c, withKey) {
    const r = await V.verify(json(c));
    return [r, await V.compare(r, { expectedKey: withKey ? EX.fingerprint : '' })];
  }
  const go = (i) => { step = i; renderTour(); $('tabs').scrollIntoView(); };
  function renderTour() {
    const T = t(), out = el('div', { 'aria-live': 'polite' });
    let seq = 0;
    const run = async (c, withKey, note, preview) => {
      const my = ++seq, [r, cmp] = await judge(c, withKey);
      if (my !== seq) return;
      out.replaceChildren(...[note && r.status === 'VALID' ? el('p', { class: 'box info' }, el('strong', {}, note)) : null, ...render(r, cmp, false), ...(preview && r.status === 'VALID' ? contentView(r.stages[0]) : []),
        el('button', { on: () => openV(c, withKey) }, T.open)].filter(Boolean));
    };
    const safe = (fn) => async () => { try { await fn(); } catch (e) { out.replaceChildren(el('p', { class: 'box bad' }, e && e.code ? errText(e.code) : T.nocrypto)); } };
    let body;
    if (step === 0) body = [el('blockquote', {}, el('pre', {}, exText)), el('button', { class: 'primary', id: 'go', on: () => run(EX.chain, true, T.s1ok) }, T.s1b)];
    else if (step === 1) {
      const ta = el('textarea', { rows: '8', id: 'tamper', spellcheck: 'false' }); ta.value = exText;
      const upd = () => { const c = JSON.parse(json(EX.chain)); c.artifacts.find((x) => x.content_hash === exHead.content_hash).content_base64 = tob(enc.encode(ta.value)); run(c, true); };
      ta.addEventListener('input', upd); upd();
      body = [el('label', {}, el('span', {}, T.s2l), ta), el('div', { class: 'row' },
        el('button', { class: 'primary', id: 'go', on: () => { ta.value = exText.replace(/11:00/g, '18:00'); upd(); } }, T.s2b),
        el('button', { id: 'restore', on: () => { ta.value = exText; upd(); } }, T.s2r))];
    } else if (step === 2) body = [el('blockquote', {}, T.s3fake), el('button', { class: 'primary', id: 'go', on: safe(async () => {
      const k = await G.generate();
      await run(await G.append(null, k, { creator_id: exHead.creator_id, action: 'published', human_participation: 'unspecified', content: T.s3fake }), true, T.s3ok);
    }) }, T.s3b)];
    else if (step === 3) {
      const ta = el('textarea', { rows: '3', id: 'own', maxlength: '5000' }); ta.value = T.s4d;
      const fi = el('input', { type: 'file', id: 'ownfile' });
      body = [el('label', {}, el('span', {}, T.txt), ta), el('label', {}, el('span', {}, T.s4f), fi), el('p', { class: 'muted' }, T.s4w), el('div', { class: 'row' }, el('button', { class: 'primary', id: 'go', on: safe(async () => {
        const f = fi.files[0];
        if (!f && !ta.value.trim()) fail('nocontent');
        const content = f ? await readFile(f, 10 * 1048576) : ta.value;
        const k = await G.generate();
        await run(await G.append(null, k, { creator_id: 'demo-visitor', action: 'created', human_participation: 'unspecified', content }), false, null, !!f);
      }) }, T.s4b), el('button', { on: () => { show(2); $('tabs').scrollIntoView(); } }, T.s4more)), el('p', { class: 'muted' }, T.keyNote)];
    } else body = [el('pre', { class: 'cmd' }, 'python3 verify_chain.py demo-chain.json'), dlRow(), el('p', { class: 'box info' }, el('strong', {}, T.s5n)),
      el('div', { class: 'row' }, PC ? el('button', { class: 'primary', on: () => { show(5); $('tabs').scrollIntoView(); } }, T.s5c) : null, el('button', { on: () => { show(0); $('tabs').scrollIntoView(); } }, T.s5b))];
    const n = step + 1;
    fill('p4', el('p', {}, T.tourIntro),
      el('div', { class: 'row', id: 'steps' }, T.steps.map((s, i) => el('button', { 'aria-pressed': String(i === step), on: () => { step = i; renderTour(); } }, (i + 1) + '. ' + s))),
      el('div', { class: 'card' }, el('h2', {}, T['s' + n + 'h']), el('p', {}, T['s' + n + 'p']), body),
      out,
      el('div', { class: 'row nav' }, step > 0 ? el('button', { on: () => go(step - 1) }, '← ' + T.prev) : el('span'),
        step < 4 ? el('button', { class: 'primary', id: 'nextstep', on: () => go(step + 1) }, T.next + ' →') : null));
  }

  /* ---------- partners ---------- */
  function renderPartners() {
    const P = t().P;
    if (!P) return;
    const list = (tag, xs) => el(tag, {}, xs.map((x) => el('li', {}, x)));
    const card = (h, ...k) => el('div', { class: 'card' }, el('h2', {}, h), k);
    const dl = (xs) => el('dl', {}, xs.map(([k, v]) => [el('dt', {}, k), el('dd', {}, v)]));
    const link = (href, x) => el('a', { class: 'btn', href, rel: 'noopener noreferrer' }, x);
    fill('p5', el('h2', {}, P.h), el('p', { class: 'lead' }, P.lead), el('p', { class: 'box info' }, el('strong', {}, P.phil)),
      el('div', { class: 'row' }, el('button', { class: 'primary', on: () => { show(4); go(0); } }, P.start), el('button', { on: dlEx }, t().dlEx), el('button', { on: dlCard }, t().dlCard)),
      card(P.what[0], el('p', {}, P.what[1])),
      el('div', { class: 'cols' }, card(P.yesH, list('ul', P.yes)), card(P.noH, list('ul', P.no))),
      card(P.techH, dl(P.tech)), card(P.tourH, list('ol', P.tour)), card(P.useH, list('ul', P.use)),
      card(P.coopH, dl(P.coop)), card(P.roadH, P.road.map(([h, xs]) => [el('h3', {}, h), list('ul', xs)])),
      card(P.licH, list('ul', globalThis.BlueLicenseActive ? [P.licOn, P.licEx, P.audit] : [P.licOff, P.audit])),
      el('p', { class: 'box warn' }, P.status),
      card(P.contactH, el('div', { class: 'row' }, link('mailto:founder@blueforhumanity.org?subject=Creator%20ID%20partnership', P.mail),
        link('https://github.com/MarianMeller/blue-platform/tree/main/creator-id', P.repo), link('https://blueforhumanity.org/', P.site))));
  }

  /* ---------- shell ---------- */
  const ORDER = PC ? [4, 0, 1, 2, 3, 5] : [4, 0, 1, 2, 3], NAMES = ['exercise', 'verify', 'sign', 'about', 'demo', 'partners'];
  function show(i) {
    tab = i;
    ORDER.forEach((k, j) => { $('p' + k).hidden = k !== i; $('tabs').children[j].setAttribute('aria-selected', String(k === i)); });
  }
  function options(id, map) { const s = $(id), v = s.value; s.replaceChildren(...Object.entries(map).map(([k, x]) => el('option', { value: k }, x))); if (v) s.value = v; }
  function setLang(l) {
    lang = l; document.documentElement.lang = l; document.title = t().title;
    document.querySelectorAll('[data-t]').forEach((n) => (n.textContent = t()[n.dataset.t]));
    document.querySelectorAll('#langs button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.l === l)));
    const names = t().tabs.concat([t().tabTour, t().tabPartners]);
    fill('tabs', ORDER.map((k) => el('button', { role: 'tab', 'data-tab': NAMES[k], on: () => show(k) }, names[k])));
    options('act', t().acts); options('part', Object.assign({ '': '—' }, t().parts));
    fill('p3', t().about.map(([h, p]) => el('div', { class: 'card' }, el('h2', {}, h), el('p', {}, p))));
    $('serr').hidden = true;
    show(tab); renderTour(); renderPartners(); renderLearn(); renderSign(); if (last) fill('vout', render(...last, true));
  }
  document.querySelectorAll('#langs button').forEach((b) => (b.onclick = () => setLang(b.dataset.l)));
  const qs = new URLSearchParams(location.search), q = qs.get('lang'), qt = NAMES.indexOf(qs.get('tab'));
  if (ORDER.includes(qt)) tab = qt;
  const nav = (navigator.language || '').slice(0, 2).toLowerCase();
  setLang(has(L, q) ? q : has(L, nav) ? nav : 'en');
  if (qt === 1 && qs.get('example') === '1') $('vsample').click();
  const logo = $('logo');
  if (logo) { const on = () => { if (logo.naturalWidth) logo.hidden = false; }; logo.addEventListener('load', on); if (logo.complete) on(); }
  V.supported().then((ok) => { $('nocrypto').hidden = ok; });
})();
