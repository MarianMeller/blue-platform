// CLAIMS-specific completion summary. Kept outside the shared controller so
// other domain modules can own their own completion and next-step experience.
function renderClaimsTakeaway(session) {
  const {byId, el, state, sample, pack} = session;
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
      remove.disabled=false;
      savedStatus.textContent='Danke. Ihre Rückmeldung wurde lokal auf diesem Gerät gespeichert. Sie wurde nicht übermittelt.';
    }catch{
      savedStatus.textContent='Lokales Speichern ist in diesem Browser nicht verfügbar. Ihre Antwort wurde nicht übermittelt.';
    }
  };
  const remove = el('button','Gespeicherte Rückmeldung auf diesem Gerät löschen','secondary');
  remove.type='button';
  const refreshRemoveState=()=>{
    try{remove.disabled=localStorage.getItem(storageKey)===null;}
    catch{remove.disabled=true;}
  };
  remove.onclick=()=>{
    try{
      localStorage.removeItem(storageKey);
      saved=false;
      save.disabled=false;
      savedStatus.textContent='Gespeicherte Rückmeldung wurde von diesem Gerät gelöscht.';
      refreshRemoveState();
    }catch{
      savedStatus.textContent='Das Löschen ist in diesem Browser nicht verfügbar.';
    }
  };
  rating.append(save,remove,savedStatus);
  refreshRemoveState();
  box.append(rating);
  byId('body').append(box);
  
}

claimsDE.renderTakeaway = renderClaimsTakeaway;
mountReview(claimsDE, claimsSources);
