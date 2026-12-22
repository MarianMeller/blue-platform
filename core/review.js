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
  const stepNames = ['Wer schreibt?', 'Worum geht es?', 'Betrag & Kosten', 'Fristen & Warnsignale', 'Was tun?', 'Zusammenfassung'];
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
    const nav = byId('stepNav');
    // Navigation progress is optional: specialised modules may use their own
    // presentation. The shared controller must not assume this element exists.
    if (nav) {
      nav.replaceChildren();
      stepNames.forEach((name,index) => {
        const item = el('span',(index+1)+'. '+name);
        if (state.step === index) item.setAttribute('aria-current','step');
        if (state.step > index) item.classList.add('done');
        nav.append(item);
      });
    }
    byId('progress').textContent=state.step>5 ? 'Übung abgeschlossen · 6 von 6 Schritten' : 'Schritt '+Math.min(state.step+1,6)+' von 6';
    // CLAIMS owns the detailed debt-collection takeaway. Other modules render
    // their own domain-specific final step inside pack.render(session).
    if (state.step > 5 && Array.isArray(pack.disclosures) && Array.isArray(pack.redFlags)) {
      renderTakeaway();
    }
    if (focus) byId('stepTitle').focus();
  }
  function renderTakeaway() {
    const box=el('section',undefined,'final-card');
    box.setAttribute('aria-labelledby','takeawayTitle');
    const title=el('h3','Ihre Zusammenfassung');
    title.id='takeawayTitle';
    box.append(title,el('p','Sie haben die Übung mit einem fiktiven Inkassoschreiben abgeschlossen.'));

    const a=state.answers;
    const courtDocument=['order','enforce'].includes(a.route);
    const checked=[];
    if(a.route) checked.push('Absender und Art des Schreibens eingeordnet');
    if(a.register && !courtDocument) checked.push('Registerangaben verglichen');
    if(a.claim) checked.push('Forderungsgrund und Zuordnung geprüft');
    if(a.cost) checked.push('Betrag und Kosten eingeordnet');
    if(a.pressure) checked.push('Frist und angekündigte Schritte betrachtet');
    const flagged=pack.disclosures.map((label,i)=>({label,value:a['rdg'+i]})).filter(x=>x.value==='missing');
    const selectedIndices=[...new Set(a.redFlags||[])].filter(i=>Number.isInteger(i)&&pack.redFlags[i]);
    const selectedFlags=selectedIndices.map(i=>pack.redFlags[i]);
    const expectedIndices=pack.examples[sample.value]?.expectedFlags || [];
    const correctlyFound=expectedIndices.filter(i=>selectedIndices.includes(i));
    const missedFlags=expectedIndices.filter(i=>!selectedIndices.includes(i));
    const additionalFlags=selectedIndices.filter(i=>!expectedIndices.includes(i));
    const checkedTitle=el('h3','Was Sie geprüft haben');
    box.append(checkedTitle);
    const checkedList=el('ul');
    checked.forEach(item=>checkedList.append(el('li','✓ '+item)));
    if(!checked.length) checkedList.append(el('li','Noch keine Prüfschritte ausgewählt.'));
    box.append(checkedList);

    box.append(el('h3','Von Ihnen markierte Warnsignale oder fehlende Angaben'));
    const flagList=el('ul');
    if(selectedFlags.length) selectedFlags.forEach(label=>flagList.append(el('li',label)));
    if(flagged.length) flagged.forEach(x=>flagList.append(el('li','Checkliste: '+x.label)));
    if(!selectedFlags.length && !flagged.length) flagList.append(el('li','Sie haben keine Warnsignale markiert. Das bedeutet nicht automatisch, dass alle Angaben geprüft oder bestätigt sind.'));
    box.append(flagList);

    box.append(el('h3','Abgleich mit den Warnsignalen im Übungsbeispiel'));
    const comparison=el('ul');
    if(expectedIndices.length){
      comparison.append(el('li','Richtig erkannt: '+(correctlyFound.length ? correctlyFound.map(i=>pack.redFlags[i]).join(' · ') : 'Noch kein erwartetes Warnsignal markiert.')));
      comparison.append(el('li','Noch übersehen: '+(missedFlags.length ? missedFlags.map(i=>pack.redFlags[i]).join(' · ') : 'Keines der im Beispiel angelegten Warnsignale.')));
    } else {
      comparison.append(el('li','Dieses Beispiel ist als übersichtlich gestaltet. Es enthält keine ausdrücklich eingebauten roten Flaggen. Das ist keine Bestätigung der Echtheit oder der Forderung.'));
    }
    if(additionalFlags.length)
      comparison.append(el('li','Zusätzlich markiert – im Beispiel nicht als gezieltes Warnsignal hinterlegt: '+additionalFlags.map(i=>pack.redFlags[i]).join(' · ')));
    comparison.append(el('li','Lernhinweis: Die Musterlösung dient dem Vergleich. Im echten Fall müssen Auffälligkeiten anhand unabhängiger Unterlagen geprüft werden.'));
    box.append(comparison);

    const questions=[];
    if(!courtDocument && (!a.register || ['different','unknown'].includes(a.register)))
      questions.push('Bitte bestätigen Sie, ob Sie die Firma [Name aus dem Schreiben] vertreten und auf welcher Grundlage Sie dazu beauftragt wurden.');
    if(!courtDocument && (!a.claim || ['unknown','wrong'].includes(a.claim)))
      questions.push('Bitte nennen Sie die genaue tatsächliche und rechtliche Grundlage der Forderung (z. B. Vertrag, Rechnung oder Urteil).');
    if(!courtDocument && (!a.claim || ['unknown','wrong'].includes(a.claim)))
      questions.push('Bitte senden Sie mir Kopien der Unterlagen, auf die Sie Ihre Forderung stützen.');
    if(!courtDocument && (!a.cost || ['unknown','fee','interest','extra'].includes(a.cost)))
      questions.push('Bitte bestätigen Sie die Gesamtforderung und schlüsseln Sie Hauptforderung, Zinsen und Kosten jeweils mit Berechnungsgrundlage auf.');
    if(!courtDocument && (!a.pressure || ['unknown','deadline','threat'].includes(a.pressure)))
      questions.push('Bitte teilen Sie mir mit, bis wann ich auf Ihr Schreiben reagieren soll und welche konkreten Folgen eine ausbleibende Antwort hätte.');
    if(flagged.length)
      questions.push('Bitte erläutern Sie die im Schreiben fehlenden oder unklaren Angaben: '+flagged.map(x=>x.label).join('; ')+'.');
    if(courtDocument)
      questions.push('Bitte prüfen Sie im Originaldokument unverzüglich die genannte Rechtsbehelfsfrist, das zuständige Gericht und die vorgeschriebene Form. Gerichtliche Fristen sollten nicht anhand dieses Übungsbeispiels berechnet werden.');
    if(!questions.length)
      questions.push('Bitte bestätigen Sie, auf welche Unterlagen und Angaben Sie Ihre Forderung stützen und wie sich der verlangte Betrag zusammensetzt.');

    box.append(el('h3','Was Sie als Nächstes tun können'));
    const nextSteps=el('ul');
    nextSteps.append(el('li','Kopieren Sie die Fragen, die zu Ihrer Übung passen.'));
    nextSteps.append(el('li','Prüfen Sie das Inkassounternehmen selbst im offiziellen Rechtsdienstleistungsregister.'));
    nextSteps.append(el('li','Wenn etwas unklar bleibt, nutzen Sie den Inkasso-Check der Verbraucherzentrale.'));
    box.append(nextSteps);

    box.append(el('h3','Fragen, die Sie bei Bedarf stellen können'));
    const qList=el('ol');
    questions.forEach(q=>qList.append(el('li',q)));
    box.append(qList);

    const actions=el('div',undefined,'question-actions');
    const copy=el('button','Fragen kopieren');copy.type='button';
    copy.onclick=async()=>{
      const content='BLUE CLAIMS / DEBT — Fragen zur Klärung\\n'+questions.map((q,i)=>(i+1)+'. '+q).join('\\n');
      try{await navigator.clipboard.writeText(content);copy.textContent='Fragen kopiert';}
      catch{copy.textContent='Kopieren nicht verfügbar – bitte Fragen markieren';}
    };
    const register=el('a','BfJ-Register ↗','link-button');
    register.href='https://www.bundesjustizamt.de/DE/Themen/ZentraleRegister/Rechtsdienstleistungsregister/Rechtsdienstleistungsregister_node.html';
    register.target='_blank';register.rel='noopener noreferrer';
    const inkasso=el('a','Verbraucherzentrale Inkasso-Check ↗','link-button');
    inkasso.href='https://www.verbraucherzentrale.de/inkasso-check-start';
    inkasso.target='_blank';inkasso.rel='noopener noreferrer';
    const restartButton=el('button','Mit einem anderen Beispiel neu starten','secondary');
    restartButton.type='button';
    restartButton.onclick=()=>{sample.selectedIndex=(sample.selectedIndex+1)%sample.options.length;restart();byId('sample').focus();};
    actions.append(copy,register,inkasso,restartButton);
    box.append(actions);

    const rating=el('div',undefined,'rating');
    rating.append(el('h3','Übung bewerten'));
    rating.append(el('p','Wie bewerten Sie diese Übung? Wissen Sie nach dem Durcharbeiten besser, worauf Sie bei einem Inkassoschreiben achten sollten?'));
    const choices=el('div',undefined,'question-actions');
    const storageKey='blue.claims.feedback.v1';
    let saved=false;
    const savedStatus=el('p','Ihre Antwort wird nur auf diesem Gerät gespeichert. Sie wird nicht an BLUE gesendet.','muted');
    const primaryChoices=[
      ['yes','Ja, deutlich besser'],
      ['some','Etwas besser'],
      ['no','Eher nicht'],
      ['unsure','Weiß nicht / schwer zu sagen']
    ];
    primaryChoices.forEach(([value,label])=>{
      const b=el('button',label,'secondary');b.type='button';
      b.setAttribute('aria-pressed','false');
      b.onclick=()=>{
        if(saved)return;
        a.rating=value;
        [...choices.children].forEach(x=>x.setAttribute('aria-pressed','false'));
        b.setAttribute('aria-pressed','true');
      };
      choices.append(b);
    });
    rating.append(choices);
    rating.append(el('h3','Würden Sie diese Übung jemandem empfehlen, der ein ähnliches Schreiben erhalten hat?'));
    const recommend=el('div',undefined,'question-actions');
    [['yes','Ja'],['no','Nein'],['maybe','Vielleicht']].forEach(([value,label])=>{
      const b=el('button',label,'secondary');b.type='button';
      b.setAttribute('aria-pressed','false');
      b.onclick=()=>{
        if(saved)return;
        a.recommend=value;
        [...recommend.children].forEach(x=>x.setAttribute('aria-pressed','false'));
        b.setAttribute('aria-pressed','true');
      };
      recommend.append(b);
    });
    rating.append(recommend);
    const save=el('button','Antworten lokal speichern');
    save.type='button';
    save.onclick=()=>{
      if(saved)return;
      if(!a.rating){savedStatus.textContent='Bitte wählen Sie zuerst eine Antwort auf die erste Frage.';return;}
      try{
        const previous=JSON.parse(localStorage.getItem(storageKey)||'{}');
        const totals=previous && typeof previous==='object' ? previous : {};
        totals.total=Number(totals.total||0)+1;
        totals.understanding=totals.understanding||{};
        totals.understanding[a.rating]=Number(totals.understanding[a.rating]||0)+1;
        if(a.recommend){
          totals.recommend=totals.recommend||{};
          totals.recommend[a.recommend]=Number(totals.recommend[a.recommend]||0)+1;
        }
        localStorage.setItem(storageKey,JSON.stringify(totals));
        saved=true;
        save.disabled=true;
        savedStatus.textContent='Danke. Ihre Rückmeldung wurde lokal auf diesem Gerät gespeichert. Sie wurde nicht übermittelt.';
      }catch{
        savedStatus.textContent='Lokales Speichern ist in diesem Browser nicht verfügbar. Ihre Antwort wurde nicht übermittelt.';
      }
    };
    rating.append(save,savedStatus);
    box.append(rating);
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
  const startExercise = byId('startExercise');
  if (startExercise) {
    startExercise.onclick = () => {
      const startScreen = byId('startScreen');
      const sampleSection = byId('sampleSection');
      const reviewSection = byId('reviewSection');
      if (startScreen) startScreen.hidden = true;
      if (sampleSection) sampleSection.hidden = false;
      if (reviewSection) reviewSection.hidden = false;
      show(true);
    };
  }
  next.onclick = () => {
    if (next.disabled || next.hidden) return;
    if (state.step === 0) state.feedback = 'Gut. Sie haben den Absender und – soweit möglich – den Registereintrag geprüft. Jetzt sehen wir uns an, worum es bei der Forderung geht.';
    else if (state.step === 2) state.feedback = 'Betrag und Kosten sind eingeordnet. Jetzt prüfen wir Fristen und mögliche Warnsignale.';
    else if (state.step === 4) state.feedback = 'Zum Schluss erhalten Sie eine Zusammenfassung und eine Liste mit Fragen, die Sie mit einem Klick kopieren können.';
    else if (state.step === 4) state.feedback = 'Zum Schluss erhalten Sie eine Zusammenfassung und eine Liste mit Fragen zum Kopieren.';
    state.step++;
    show(true);
  };
  back.onclick = () => {
    state.step = Math.max(0,state.step - 1);
    show(true);
  };
  byId('clear').onclick = () => { clear(); sample.focus(); };
  const zoomLetter = byId('zoomLetter');
  if (zoomLetter) {
    zoomLetter.onclick = () => {
      const letter = byId('letter');
      const expanded = letter.classList.toggle('zoomed');
      zoomLetter.setAttribute('aria-pressed',String(expanded));
      zoomLetter.textContent = expanded ? 'Brieftext normal anzeigen' : 'Brieftext vergrößern';
    };
  }
  window.addEventListener('pagehide',clear);
  window.addEventListener('pageshow', event => { if (event.persisted) clear(); });
  clear();
}
