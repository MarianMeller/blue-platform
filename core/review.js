// Display state and navigation are shared across country packs.
function mountReview(pack, sourceRegistry) {
  const byId = id => document.getElementById(id);
  const el = (tag, text, cls) => {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (cls) node.className = cls;
    return node;
  };
  const append = (...nodes) => byId('body').append(...nodes);
  const state = {step: 0, answers: {}, sourceIds: [], fileRevision: 0};
  const sample = byId('sample');
  const next = byId('next');
  const back = byId('back');
  let session;
  const text = () => sample.value === 'custom' ? byId('custom').value.trim() : pack.examples[sample.value].text;
  const select = (parent, key, label, options, changed) => {
    const title = el('label',label);
    const input = el('select');
    input.id = 'choice-' + key;
    title.htmlFor = input.id;
    input.add(new Option(pack.choose, ''));
    for (const [value,name] of options) input.add(new Option(name,value));
    input.value = state.answers[key] || '';
    input.addEventListener('change', () => {
      state.answers[key] = input.value;
      if (changed) changed();
    });
    parent.append(title,input);
    return input;
  };
  function sources(...ids) {
    for (const id of ids) {
      if (!state.sourceIds.includes(id)) state.sourceIds.push(id);
    }
    const box = byId('sources');
    box.replaceChildren();
    const details = el('details',undefined,'sources');
    details.append(el('summary',pack.sourceLabel));
    for (const id of ids) {
      const item = sourceRegistry[id];
      const p = el('p');
      const link = el('a', item.label + ' ↗');
      link.href = item.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      p.append(link,el('small',pack.checked + ' ' + item.checked));
      if (item.version) p.append(el('small', item.version));
      const proof = el('details');
      proof.append(el('summary',pack.excerptLabel),el('p',item.excerpt),el('code',item.excerptSha256));
      details.append(p, proof);
    }
    box.append(details);
  }
  function show(focus = false) {
    byId('letter').textContent = text() || pack.empty;
    byId('context').textContent = pack.examples[sample.value].context;
    byId('importBox').hidden = sample.value !== 'custom';
    byId('body').replaceChildren();
    byId('sources').replaceChildren();
    back.hidden = state.step === 0;
    next.hidden = false;
    next.disabled = false;
    next.textContent = pack.continueLabel;
    const caption = pack.render(session);
    byId('stepTitle').textContent = caption;
    if (focus) byId('stepTitle').focus();
  }
  function restart() {
    state.fileRevision++;
    state.step = 0;
    state.answers = {};
    state.sourceIds = [];
    show();
  }
  function clear() {
    sample.selectedIndex = 0;
    byId('custom').value = '';
    byId('file').value = '';
    byId('fileStatus').textContent = '';
    restart();
  }
  session = {byId, el, append, state, sample, next, back, select, sources, show, text, pack};
  for (const [key,item] of Object.entries(pack.examples)) sample.add(new Option(item.title,key));
  sample.onchange = () => {
    byId('file').value = '';
    byId('custom').value = '';
    byId('fileStatus').textContent = '';
    restart();
  };
  byId('custom').oninput = () => {
    byId('file').value = '';
    byId('fileStatus').textContent = '';
    restart();
  };
  byId('file').onchange = async event => {
    const file = event.target.files[0];
    byId('custom').value = '';
    restart();
    if (!file) return;
    if (file.size > 65536 || !/\.txt$/i.test(file.name)) {
      byId('fileStatus').textContent = pack.invalidFile;
      return;
    }
    const revision = state.fileRevision;
    try {
      const data = await file.text();
      if (revision !== state.fileRevision) return;
      byId('custom').value = data;
      byId('fileStatus').textContent = pack.fileRead;
      restart();
    } catch {
      if (revision === state.fileRevision) byId('fileStatus').textContent = pack.invalidFile;
    }
  };
  next.onclick = () => {
    if (next.disabled || next.hidden) return;
    state.step++;
    show(true);
  };
  back.onclick = () => {
    state.step = Math.max(0,state.step - 1);
    show(true);
  };
  byId('clear').onclick = () => { clear(); sample.focus(); };
  window.addEventListener('pagehide',clear);
  window.addEventListener('pageshow', event => { if (event.persisted) clear(); });
  clear();
}
