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
  const state = {step: 0, answers: {}, sourceIds: [], fileRevision: 0, feedback: ''};
  const stepNames = ['Wer schreibt?', 'Gehört die Forderung zu Ihnen?', 'Wie setzt sich der Betrag zusammen?', 'Termine und Hinweise', 'Was möchten Sie vorbereiten?', 'Was ist geklärt?'];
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
    if (state.feedback) {
      const feedback=el('p',state.feedback,'step-feedback');
      feedback.setAttribute('role','status');
      byId('body').prepend(feedback);
      state.feedback='';
    }
    byId('stepTitle').textContent = caption;
    const nav=byId('stepNav');
    nav.replaceChildren();
    stepNames.forEach((name,index)=>{
      const item=el('span',(index+1)+'. '+name);
      if(state.step===index) item.setAttribute('aria-current','step');
      if(state.step>index) item.classList.add('done');
      nav.append(item);
    });
    byId('progress').textContent=state.step>5 ? 'Übung abgeschlossen · 6 von 6 Schritten' : 'Schritt '+Math.min(state.step+1,6)+' von 6';
    if (state.step>5) renderTakeaway();
    if (focus) byId('stepTitle').focus();
  }
  function renderTakeaway() {
    const box=el('section',undefined,'final-card');
    box.setAttribute('aria-labelledby','takeawayTitle');
    const title=el('h3','Ihre persönliche Checkliste');
    title.id='takeawayTitle';
    box.append(title);
    box.append(el('p','Sie haben die folgenden Punkte in dieser Übung bearbeitet. Nicht ausgewählte oder nicht geprüfte Angaben bleiben offen.'));
    const items=[
      ['Absender und Briefart',state.answers.route ? 'eingeordnet: '+(pack.routes.find(x=>x[0]===state.answers.route)?.[1]||state.answers.route) : 'offen'],
      ['Registervergleich',state.answers.route && state.answers.route!=='private' ? 'nicht einschlägig bei diesem Gerichtsdokument' : (state.answers.register ? ({match:'Name und Anschrift stimmen laut Ihrem Vergleich überein',different:'Abweichung festgestellt',unknown:'nicht abschließend geprüft'}[state.answers.register]) : 'offen')],
      ['Zuordnung der Forderung',state.answers.claim ? (pack.choices.claim.find(x=>x[0]===state.answers.claim)?.[1]||'eingeordnet') : 'offen'],
      ['Betrag und Kosten',state.answers.cost ? (pack.choices.cost.find(x=>x[0]===state.answers.cost)?.[1]||'eingeordnet') : 'offen'],
      ['Frist / Reaktion',state.answers.pressure ? (pack.choices.pressure.find(x=>x[0]===state.answers.pressure)?.[1]||'eingeordnet') : 'offen']
    ];
    const list=el('ul');
    items.forEach(([label,value])=>list.append(el('li',label+': '+value)));
    box.append(list);
    const flagged=pack.disclosures.map((label,i)=>({label,value:state.answers['rdg'+i]})).filter(x=>x.value==='missing');
    box.append(el('h3','Von Ihnen markierte fehlende oder unklare Angaben'));
    box.append(flagged.length ? el('p',flagged.map(x=>x.label).join('; ')) : el('p','Keine Angabe als fehlend markiert. Nicht markiert bedeutet nicht automatisch geprüft.'));
    const questions=[];
    const a=state.answers;
    const courtDocument=['order','enforce'].includes(a.route);
    if(!courtDocument && (!a.register || a.register==='different' || a.register==='unknown')) questions.push('Bitte bestätigen Sie den vollständigen Firmennamen und die Geschäftsanschrift und erläutern Sie Ihre Beauftragung.');
    if(!courtDocument && (!a.claim || ['unknown','wrong'].includes(a.claim))) questions.push('Bitte nennen Sie den ursprünglichen Gläubiger, den konkreten Forderungsgrund und die Grundlage der Zuordnung zu meiner Person.');
    if(!courtDocument && a.claim==='paid') questions.push('Bitte gleichen Sie den beigefügten Zahlungsnachweis mit Ihrer Forderungsaufstellung ab und bestätigen Sie den verbleibenden Saldo.');
    if(!courtDocument && (!a.cost || ['unknown','fee','interest','extra'].includes(a.cost))) questions.push('Bitte schlüsseln Sie Hauptforderung, Gebühren, Auslagen, Umsatzsteuer und Zinsen mit Berechnungsgrundlage und Zeitraum einzeln auf.');
    if(flagged.length) questions.push('Bitte erläutern Sie die im Schreiben fehlenden oder unklaren Pflichtangaben: '+flagged.map(x=>x.label).join('; ')+'.');
    if(a.pressure==='court' || ['order','enforce'].includes(a.route)) questions.push('Bitte beachten Sie: Gerichtliche Fristen sind unabhängig von dieser Übung direkt anhand des Originaldokuments zu prüfen.');
    if(courtDocument) questions.push('Welche Rechtsbehelfsfrist, welches zuständige Gericht und welche Form sind im Originalbescheid genannt? Lassen Sie das Dokument umgehend fachkundig prüfen.');
    if(!questions.length) questions.push('Welche Unterlagen belegen die Forderung und wie setzen sich die einzelnen Positionen zusammen?');
    const qTitle=el('h3','Fragen, die Sie bei Bedarf stellen können');
    const qList=el('ol');questions.forEach(q=>qList.append(el('li',q)));
    box.append(qTitle,qList);
    const actions=el('div',undefined,'question-actions');
    const copy=el('button','Fragen und Checkliste kopieren');copy.type='button';
    copy.onclick=async()=>{const content='BLUE CLAIMS / DEBT — persönliche Checkliste\n'+items.map(x=>x.join(': ')).join('\n')+'\n\nFragen:\n'+questions.map((q,i)=>(i+1)+'. '+q).join('\n');try{await navigator.clipboard.writeText(content);copy.textContent='Kopiert';}catch{copy.textContent='Kopieren nicht verfügbar – bitte markieren';}};
    const restartButton=el('button','Mit einem anderen Beispiel neu starten','secondary');restartButton.type='button';restartButton.onclick=()=>{sample.selectedIndex=(sample.selectedIndex+1)%sample.options.length;restart();byId('sample').focus();};
    actions.append(copy,restartButton);box.append(actions);
    const rating=el('div',undefined,'rating');
    rating.append(el('h3','Hat Ihnen diese Übung geholfen?'));
    rating.append(el('p','Wissen Sie jetzt besser, was Sie bei einem Inkassoschreiben prüfen können? Ihre Auswahl bleibt nur in diesem Tab; es werden keine Antworten übertragen.'));
    const choices=el('div',undefined,'question-actions');
    [['yes','Ja, deutlich'],['some','Ein wenig'],['no','Nein']].forEach(([value,label])=>{const b=el('button',label,'secondary');b.type='button';b.setAttribute('aria-pressed',state.answers.rating===value?'true':'false');b.onclick=()=>{state.answers.rating=value;[...choices.children].forEach(x=>x.setAttribute('aria-pressed','false'));b.setAttribute('aria-pressed','true');ratingStatus.textContent='Danke für Ihre Rückmeldung. Sie bleibt lokal und wird nicht übermittelt.';};choices.append(b);});
    const ratingStatus=el('p','Noch keine Rückmeldung ausgewählt.');ratingStatus.setAttribute('role','status');
    rating.append(choices,ratingStatus);
    const links=el('ul');
    const refs=[['BfJ-Register','https://www.bundesjustizamt.de/DE/Themen/ZentraleRegister/Rechtsdienstleistungsregister/Rechtsdienstleistungsregister_node.html'],['Verbraucherzentrale Inkasso-Check','https://www.verbraucherzentrale.de/inkasso-check-start'],['Beratung vor Ort','https://www.verbraucherzentrale.de/beratung']];
    refs.forEach(([label,url])=>{const li=el('li');const a=el('a',label+' ↗');a.href=url;a.target='_blank';a.rel='noopener noreferrer';li.append(a);links.append(li);});
    box.append(el('h3','Offizielle Hilfe und nächste Schritte'),links,rating);
    byId('body').append(box);
  }
  function restart() {
    state.fileRevision++;
    state.step = 0;
    state.answers = {};
    state.sourceIds = [];
    state.feedback = '';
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
  byId('zoomLetter').onclick = () => {
    const letter=byId('letter');
    const expanded=letter.classList.toggle('zoomed');
    byId('zoomLetter').setAttribute('aria-pressed',String(expanded));
    byId('zoomLetter').textContent=expanded ? 'Brieftext normal anzeigen' : 'Brieftext vergrößern';
  };
  window.addEventListener('pagehide',clear);
  window.addEventListener('pageshow', event => { if (event.persisted) clear(); });
  clear();
}
