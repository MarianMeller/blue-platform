// Reviewed country content. The review controller owns navigation and session state.
const claimsDE = {
  examples: {
    simple: {
      title: 'Übersichtlich · Angaben wirken vollständig',
      text: 'FIKTIVES MUSTER — Inkasso Partner GmbH\\nMusterstraße 12, 10115 Berlin · Tel.: 030 0000000\\nIm Auftrag der Beispiel Versand GmbH fordern wir 84,00 € aus Bestellung Nr. DEMO-45821 vom 12.03.2026.\\nHauptforderung: 79,00 €\\nZinsen: 2,50 €\\nInkassokosten: 2,50 €\\nBitte überweisen Sie innerhalb von 14 Tagen nach Erhalt dieses Schreibens. Eine Kopie der Rechnung ist beigefügt. Bei Rückfragen erreichen Sie uns unter den oben genannten Kontaktdaten.\\nIBAN: DE00 0000 0000 0000 0000 00 (ungültige Demo-Angabe)',
      context: 'Fiktives Übungsbeispiel mit übersichtlichen Angaben, nachvollziehbarer Aufschlüsselung und angemessener privater Frist. Die Demo-IBAN ist absichtlich ungültig. Vollständige Angaben und eine Rechnung beweisen weder die Echtheit des Absenders noch, dass die Forderung besteht. Prüfen Sie beides unabhängig.',
      expectedFlags: [],
      route: 'private'
    },
    incomplete: {
      title: 'Lückenhaft · wichtige Angaben fehlen',
      text: 'FIKTIVES MUSTER — Schnell Inkasso\\nBerlin\\nWir fordern Sie auf, sofort 156,40 € zu zahlen. Eine Bestellung in unserem Shop wurde nicht bezahlt. Bitte überweisen Sie innerhalb von fünf Tagen, andernfalls wird die Angelegenheit weitergegeben.\\nEs fehlen: Bestellnummer, Aufschlüsselung des Betrags, Name des ursprünglichen Gläubigers und Angaben zur Rechnung oder zum Vertrag.',
      context: 'Fiktiver Brief mit fehlenden Absenderdaten, ohne benannten ursprünglichen Gläubiger, ohne Bestell- oder Rechnungsbezug und ohne Aufschlüsselung. Die kurze Frist und die pauschale Druckformulierung sind weitere Prüfanlässe. Das beweist für sich allein weder Betrug noch, dass keine Forderung besteht.',
      expectedFlags: [1,3,4,5,6,8,11],
      route: 'private'
    },
    suspicious: {
      title: 'Auffällig · Zahlungsweg und Drohungen prüfen',
      text: 'FIKTIVES MUSTER — Euro Collect Service\\nAnschrift: unvollständig\\nLETZTE ZAHLUNGSAUFFORDERUNG: 247,90 €. Zahlen Sie innerhalb von drei Tagen. Andernfalls werden die Zwangsvollstreckung durch den Gerichtsvollzieher und ein Eintrag im Schuldnerverzeichnis veranlasst.\\nEine Rechnung, Vertragsgrundlage oder der ursprüngliche Gläubiger werden nicht genannt. Eine Aufschlüsselung fehlt.\\nZahlung an: PL00 0000 0000 0000 0000 0000 0000 (ungültige Demo-Angabe)',
      context: 'Fiktiver Warnfall: unvollständige Absenderangaben, fehlende Forderungsgrundlage und Betragsaufstellung, sehr kurze Frist, erheblicher Druck sowie eine unbelegte Vollstreckungsdrohung. Die ausländische Demo-IBAN ist absichtlich ungültig und dient nur als Übungsmerkmal. Eine Zwangsvollstreckung setzt grundsätzlich einen Vollstreckungstitel voraus. Prüfen Sie Absender und Zahlungsdaten unabhängig; der Musterbrief beweist keinen Betrug.',
      expectedFlags: [1,3,4,5,6,7,8,9,11],
      route: 'private'
    },
    identity: {
      title: 'Gleicher Name, andere Anschrift',
      text: 'Muster-Inkasso · Zahlungsaufforderung\nIm Auftrag des Beispielversands fordern wir 84,00 € aus einer Bestellung. Bitte überweisen Sie binnen fünf Tagen. Eine Rechnungsnummer oder Bestellbeschreibung fehlt.',
      context: 'Sie kennen den Shop nicht. Der Name stimmt, aber die auf dem Brief genannte frühere Anschrift gehört Ihnen nicht. Prüfen Sie eine mögliche Personenverwechslung, bevor Sie reagieren.',
      route: 'private'
    },
    fees: {
      title: 'Kauf bekannt, Gebühr unklar',
      text: 'Muster-Inkasso · Erste Zahlungsaufforderung\nAuftraggeber: Beispielmarkt. Kauf eines Regals vom 04.11.2026. Hauptforderung 84,00 €. Geschäftsgebühr: 66,95 € (Satz 1,3).',
      context: 'Übungsannahmen: Auftrag im November 2026. Die unbestrittene Hauptforderung wurde binnen zwei Wochen nach der ersten Zahlungsaufforderung beglichen. Die Tätigkeit war einfach. Betrachtet wird allein die Geschäftsgebühr.',
      route: 'private'
    },
    order: {
      title: 'Mahnbescheid vom Gericht',
      text: 'Amtsgericht Musterstadt · Mahnbescheid\nAntragsteller: Beispielmarkt. Aktenzeichen: ÜBUNG-M. Dem Schreiben liegt ein Widerspruchsformular bei.',
      context: 'Der Umschlag trägt ein Zustelldatum. Sie können die behauptete Bestellung nicht zuordnen.',
      route: 'order'
    },
    enforce: {
      title: 'Vollstreckungsbescheid vom Gericht',
      text: 'Amtsgericht Musterstadt · Vollstreckungsbescheid\nAktenzeichen: ÜBUNG-V. Beachten Sie die Rechtsbehelfsbelehrung.',
      context: 'Die Forderung ist Ihnen unbekannt. Das Zustelldatum steht auf dem Umschlag.',
      route: 'enforce'
    },
    custom: {title: 'Eigenen fiktiven Text verwenden',text: '',context: '',route: ''}
  },
  routes: [
    ['private','Außergerichtlicher Brief eines Inkassounternehmens'],
    ['order','Gerichtlicher Mahnbescheid'],
    ['enforce','Gerichtlicher Vollstreckungsbescheid'],
    ['unknown','Andere Post oder noch unklar']
  ],
  court: {
    order: 'Beim deutschen gerichtlichen Mahnbescheid ist ein Widerspruch gegen die ganze Forderung oder einen Teil möglich. Die reguläre Reaktionszeit beträgt zwei Wochen ab Zustellung. Maßgeblich ist der Eingang beim genannten Gericht. Prüfen Sie Umschlag und Formular. Das Gericht hat den Anspruch beim Erlass noch nicht inhaltlich geprüft.',
    enforce: 'Beim deutschen Vollstreckungsbescheid heißt der Rechtsbehelf Einspruch. Die Frist beträgt im Regelfall zwei Wochen ab Zustellung. Beachten Sie das im Bescheid genannte Gericht. Vollstreckung kann trotz Einspruchs möglich sein. Holen Sie bei einem echten Bescheid umgehend fachkundige Hilfe.',
    unknown: 'Vergleichen Sie Überschrift, Absender und Zustellvermerk. Bei Gerichtspost, einer Klageschrift oder unklarer Frist prüfen Sie heute die Hinweise im Original mit dem Gericht oder einer qualifizierten Beratungsstelle.'
  },
  steps: ['Wer schreibt Ihnen?', 'Gehört die Forderung zu Ihnen?', 'Wie setzt sich der Betrag zusammen?', 'Was kündigt der Brief an?', 'Welche Reaktion möchten Sie vorbereiten?', 'Was ist geklärt, was bleibt offen?'],
  redFlags: [
    'Ich erkenne weder das Unternehmen noch die Bestellung oder den Vorgang wieder',
    'Vollständige Absenderdaten fehlen (Name, Anschrift oder Rechtsform)',
    'Die Firmendaten stimmen nicht mit dem amtlichen Register überein',
    'Der ursprüngliche Gläubiger wird nicht genannt',
    'Der Betrag ist nicht in Hauptforderung, Zinsen und Kosten aufgeschlüsselt',
    'Rechnungsnummer, Vertrag oder ein anderer Beleg für die Forderung fehlen',
    'Die Zahlungs- oder Antwortfrist ist ungewöhnlich kurz',
    'Es wird mit sofortiger Pfändung ohne erkennbaren Vollstreckungstitel oder irreführend mit einem Schuldnerregistereintrag gedroht',
    'Es fehlen Hinweise, wie ich den Vorgang klären oder Einwände mitteilen kann',
    'Die Zahlung soll auf ein ungewöhnliches oder privates Konto erfolgen',
    'Das Schreiben enthält auffällige Sprachfehler oder wirkt unprofessionell',
    'Es fehlen Kontaktdaten, über die ich die Angelegenheit unabhängig klären kann'
  ],
  disclosures: [
    'Auftraggeber und Anschrift oder begründete Ausnahme',
    'Forderungsgrund, bei Vertrag Gegenstand und Abschlussdatum, bei unerlaubter Handlung Art und Datum',
    'Bei Zinsen: Bezugsbetrag, Zinssatz und Zeitraum',
    'Bei erhöhtem Zinssatz: gesonderter Hinweis und Begründung',
    'Bei Inkassokosten: Art, Höhe und Entstehungsgrund',
    'Bei Umsatzsteuer auf Inkassokosten: Erklärung zum fehlenden Vorsteuerabzug',
    'Bei anderweitig ermittelter Anschrift: Herkunft der Anschrift und Weg zur Fehlerkorrektur',
    'Zuständige Aufsichtsbehörde mit Anschrift und elektronischem Kontakt'
  ],
  choices: {
    claim: [['unknown','Unterlagen fehlen oder Angaben sind unklar'],['wrong','Person oder Vertrag passt nicht'],['paid','Zahlung ist belegt'],['known','Ich erkenne die Hauptforderung wieder']],
    pressure: [['unknown','Noch offen'],['threat','Ein gerichtlicher Schritt wird angekündigt'],['deadline','Private Zahlungsfrist im Brief'],['court','Ein tatsächliches Gerichtsdokument liegt bei']],
    action: [['evidence','Belege und Aufschlüsselung anfordern'],['dispute','Forderung gegenüber dem Inkassodienstleister bestreiten'],['fees','Nur die Gebührenposition klären'],['advice','Fragen für eine Beratungsstelle sammeln'],['none','Keinen Entwurf erstellen']]
  },
  drafts: {
    evidence: 'Sehr geehrte Damen und Herren,\n\nbitte erläutern Sie den Grund Ihrer Forderung zum Zeichen [Aktenzeichen]. Bitte nennen Sie den ursprünglichen Gläubiger und die wesentlichen Umstände des behaupteten Vertragsschlusses. Bitte schlüsseln Sie Hauptforderung, Zinsen und Kosten auf.\n\nMit freundlichen Grüßen\n[Name]',
    dispute: 'Sehr geehrte Damen und Herren,\n\nich bestreite die von Ihnen geltend gemachte Forderung zum Zeichen [Aktenzeichen]. Mein Einwand: [nur zutreffende Tatsachen ergänzen]. Bitte übersenden Sie die Unterlagen, auf die Sie sich stützen, und erläutern Sie die Zuordnung zu meiner Person.\n\nMit freundlichen Grüßen\n[Name]',
    fees: 'Sehr geehrte Damen und Herren,\n\nbitte erläutern Sie die Position [Gebühr] zum Zeichen [Aktenzeichen]. Welchen Gegenstandswert, welche Gebührenvorschrift und welchen Satz haben Sie angesetzt? Bitte schlüsseln Sie Auslagen, Zinsen und Umsatzsteuer gesondert auf.\n\nMit freundlichen Grüßen\n[Name]',
    advice: 'Für das Beratungsgespräch\n\nWelcher Betrag ist belegt? Welche Zuordnung oder Gebühr ist offen? Welche Frist und welcher Empfänger stehen im Original?\n\nMeine Fragen: [ergänzen]'
  }
};

Object.assign(claimsDE, {
  choose: 'Bitte auswählen', sourceLabel: 'Quellen und Prüfstand anzeigen',
  checked: 'Quelle geprüft am', excerptLabel: 'Belegstelle und SHA-256 des Auszugs',
  continueLabel: 'Schritt bestätigen und weiter', empty: 'Ihr fiktiver Text erscheint hier.',
  invalidFile: 'Bitte eine lesbare .txt-Datei mit höchstens 64 KB wählen.',
  fileRead: 'Datei lokal eingelesen.'
});

function registryComparison(ui) {
  const {el,state}=ui;
  const panel=el('details');
  panel.append(el('summary','Firmendaten aus Brief und Registereintrag vergleichen'));
  panel.append(el('p','Tragen Sie nur Firmendaten ein. Die zweite Angabe übernehmen Sie selbst aus dem geöffneten amtlichen Register. Für erfundene Firmen können Sie den Vergleich offenlassen.'));
  const keys=['senderName','regName','senderAddress','regAddress'];
  const labels=['Firmenname im Brief','Firmenname im amtlichen Register','Geschäftsanschrift im Brief','Geschäftsanschrift im amtlichen Register'];
  const result=el('p',undefined,'result');
  result.setAttribute('role','status');
  const normalize=value => value.trim().normalize('NFC').replace(/\s+/gu,' ').toLocaleLowerCase('de');
  function update() {
    const [name,regName,address,regAddress]=keys.map(key=>normalize(state.answers[key] || ''));
    const complete=name && regName && address && regAddress;
    result.textContent = !complete ? 'Vergleich offen: Für den Abgleich werden beide Firmennamen und Anschriften benötigt.' :
      name===regName && address===regAddress ? 'Beide Eingaben stimmen in Name und Anschrift überein. Prüfen Sie die Echtheit des Briefs über unabhängig ermittelte Kontaktdaten.' :
      'Die Schreibweisen unterscheiden sich. Prüfen Sie Abkürzungen, Niederlassung und mögliche Verwechslungen im Register.';
    state.answers.comparison=complete ? result.textContent : '';
  }
  keys.forEach((key,i)=>{
    const label=el('label',labels[i]);const input=el('input');input.id=key;input.maxLength=220;input.autocomplete='off';input.spellcheck=false;label.htmlFor=key;
    input.value=state.answers[key] || '';input.oninput=()=>{state.answers[key]=input.value;update();};panel.append(label,input);
  });
  update();panel.append(result);return panel;
}

function feeComparison(ui) {
  const {state, el, sample} = ui;
  const answers = state.answers;
  const group = el('details');
  group.open = sample.value === 'fees';
  group.append(el('summary','Geschäftsgebühr im einfachen Übungsfall vergleichen'));
  group.append(el('p','Rechenbereich: unbestrittene außergerichtliche Forderung über 50 € bis einschließlich 500 €. Vergleich nur für einen einfachen Fall nach Nr. 2300 Abs. 2 VV RVG und einen Auftrag im November 2026. Ohne Auslagen, Zinsen und Umsatzsteuer.'));
  const inputs = [
    ['principal','Gegenstandswert in Euro','84,00'],
    ['charge','Verlangte Geschäftsgebühr in Euro','66,95']
  ];
  const fields = {};
  const output = el('p',undefined,'result');
  output.setAttribute('role','status');
  const decimal = value => /^\d{1,8}([.,]\d{1,2})?$/.test(value.trim()) ? Math.round(Number(value.trim().replace(',','.'))*100) : NaN;
  const euro = cents => (cents/100).toLocaleString('de-DE',{style:'currency',currency:'EUR'});
  function update() {
    const principal = decimal(fields.principal.value);
    const charge = decimal(fields.charge.value);
    if (!confirm.checked || !Number.isFinite(principal) || !Number.isFinite(charge) || principal <= 5000 || principal > 50000) {
      answers.feeResult='';
      output.textContent = 'Kein Vergleich: Angaben, Wertebereich und Übungsannahmen prüfen.';
      return;
    }
    const reference = 2575;
    const diff = charge-reference;
    const result = diff === 0 ? 'Der eingegebene Betrag entspricht dem Vergleichswert.' : 'Der eingegebene Betrag liegt ' + euro(Math.abs(diff)) + (diff>0 ? ' darüber.' : ' darunter.');
    answers.feeResult = euro(charge) + ' angegeben. Vergleichswert 25,75 €. ' + result;
    output.textContent = '51,50 € Wertgebühr × 0,5 = 25,75 € Geschäftsgebühr. ' + result + ' Ob Kosten dem Grunde nach geschuldet sind, bleibt offen.';
  }
  for (const [key,label,example] of inputs) {
    const input = el('input'); input.id = 'fee-'+key; input.inputMode = 'decimal';input.autocomplete='off';
    input.value = answers['fee'+key] ?? (sample.value === 'fees' ? example : '');
    input.oninput = () => {answers['fee'+key]=input.value;update();};
    const tag=el('label',label); tag.htmlFor=input.id;group.append(tag,input); fields[key]=input;
  }
  const confirm=el('input'); confirm.type='checkbox';
  confirm.checked=answers.feeConfirm ?? (sample.value==='fees');
  confirm.onchange=() => {answers.feeConfirm=confirm.checked;update();};
  const consent=el('label');consent.append(confirm,' Die oben genannten Übungsannahmen treffen zu.');
  group.append(consent,output);update();return group;
}

function renderClaimsDE(ui) {
  const {byId, el, append, state, sample, next, select, sources, text, pack} = ui;
  const info = message => append(el('p',message));
  const caution = message => append(el('p',message,'caution'));
  const box = byId('body');
  const a = state.answers;
  const chosen = (group,key) => pack.choices[group].find(item => item[0] === a[key])?.[1] || 'Offen';
  const hints = () => {
    const s = text();
    if (/vollstreckungsbescheid/i.test(s)) return 'enforce';
    if (/mahnbescheid/i.test(s)) return 'order';
    if (/klageschrift|gerichtsvollzieher|pfändungsbeschluss/i.test(s)) return 'unknown';
    return '';
  };
  const notice = message => append(el('p',message,'muted'));
  byId('progress').textContent = 'Schritt ' + Math.min(state.step + 1,6) + ' von 6';
  if (state.step === 0) {
    info('Vergleichen Sie Absender und Überschrift. Ein Inkassounternehmen kann einen gerichtlichen Schritt ankündigen. Prüfen Sie, ob tatsächlich ein gesondertes Schreiben vom Gericht vorliegt.');
    const hint = hints();
    if (hint) caution('Hinweis im Brieftext: möglicher Gerichtsbezug. ' + pack.court[hint]);
    const tip = el('p');
    const registryBox = el('div');
    function routeChange() {
      const expected = pack.examples[sample.value].route;
      const mismatch = Boolean(expected && a.route && a.route !== 'unknown' && a.route !== expected);
      next.disabled = !text() || !a.route || mismatch;
      tip.textContent = mismatch ? 'Die Auswahl passt nicht zur Überschrift und zum Absender des Übungsbriefs. Prüfen Sie beides erneut oder wählen Sie „noch unklar“.' : (pack.court[a.route] || '');
      registryBox.hidden = Boolean(a.route && a.route !== 'private');
      if (a.route !== 'private') delete a.draft;
    }
    select(box,'route','Welche Art von Schreiben liegt vor?',pack.routes,routeChange);
    append(tip);
    routeChange();
    {
      registryBox.append(el('p','Bei einem Inkassounternehmen vergleichen Sie den genauen Firmennamen und die Anschrift mit dem BfJ-Register. Unabhängig ermittelte Kontaktdaten helfen, einen nachgeahmten Absender zu erkennen.'));
      const link = el('a','Register beim Bundesamt für Justiz öffnen ↗');
      link.href = claimsSources.register.url;
      link.target = '_blank'; link.rel = 'noopener noreferrer'; registryBox.append(link);
      registryBox.append(registryComparison(ui));
      select(registryBox,'register','Ihr manueller Registervergleich',[['match','Name und Anschrift stimmen überein'],['different','Daten weichen ab'],['unknown','Offen oder nur Übungsfirma']]);
      append(registryBox);
    }
    notice('Sicherheit: Die Briefart wird von Ihnen bestätigt. Ein Registertreffer allein belegt weder die Echtheit des Briefs noch die Forderung.');
    sources('court','enforce','register','fake');
    return pack.steps[0];
  }
  const judicial = a.route !== 'private' || (state.step >= 4 && a.pressure === 'court');
  if (judicial) {
    byId('progress').textContent = 'Gerichtspost und unklare Schreiben';
    const route = a.route === 'private' ? 'unknown' : a.route;
    caution(pack.court[route] || pack.court.unknown);
    info('Offen bleiben insbesondere die Echtheit, das genaue Zustelldatum und der Inhalt des vollständigen Bescheids. Nehmen Sie Schreiben und Umschlag zur Beratung mit. Ein Entwurf an ein Inkassobüro wahrt keine gerichtliche Frist.');
    const link = el('a','Gerichtliche Hinweise und Widerspruchsformular verstehen ↗');
    link.href = claimsSources.court.url;link.target='_blank';link.rel='noopener noreferrer';append(link);
    sources('court','order','enforce','advice');
    next.hidden = true;
    return route === 'order' ? 'Mahnbescheid: Widerspruch beim Gericht' : route === 'enforce' ? 'Vollstreckungsbescheid: Einspruch beim Gericht' : 'Original und Empfänger prüfen';
  }
  if (state.step === 1) {
    info('Vergleichen Sie Name, frühere Anschrift, Bestellung, Rechnungsdatum und Zahlungsbelege. Der erste Inkassobrief muss den Auftraggeber nennen. Den ursprünglichen Gläubiger und Einzelheiten zum Vertrag können Sie erfragen.');
    select(box,'claim','Was können Sie anhand der Unterlagen sagen?',pack.choices.claim);
    info('Prüfen Sie Fälligkeit, Mahnung und mögliche Ausnahmen. Eine fehlende Mahnung allein klärt den Verzug nicht. Die regelmäßige Verjährungsfrist beträgt drei Jahre. Beginn, Kenntnis, Hemmung, Anerkenntnisse und ein bestehender Titel können das Ergebnis ändern.');
    notice('Einzelfall offen: Das Alter des Briefs und ein gleicher Name reichen für eine rechtliche Zuordnung nicht aus.');
    sources('rdg','default','period','start','suspend','restart','title','defence');
  } else if (state.step === 2) {
    info('Trennen Sie Hauptforderung, Geschäftsgebühr, Zinsen, Auslagen und Umsatzsteuer. Für die Erstattung von Inkassokosten gilt grundsätzlich die entsprechende Anwaltsvergütung als Obergrenze. Ob Kosten überhaupt geschuldet sind, ist eine eigene Frage.');
    append(feeComparison(ui));
    info('Bei einer unbestrittenen Forderung nach Nr. 2300 Abs. 2 VV RVG gilt im einfachen Fall der Satz 0,5. Ein solcher Fall liegt regelmäßig bei Ausgleich binnen zwei Wochen nach der ersten Zahlungsaufforderung vor. Über 0,9 setzt besondere Schwierigkeit oder besonderen Umfang voraus. Für diese Fallgruppe gilt maximal 1,3.');
    info('Bei Verbraucherforderungen beträgt der gesetzliche Verzugszins grundsätzlich fünf Prozentpunkte über dem jeweiligen Basiszinssatz. Prüfen Sie Betrag, Zeitraum, Satz und die Trennung von anderen Kosten.');
    select(box,'cost','Welche Position möchten Sie prüfen?',[['fee','Geschäftsgebühr'],['interest','Zinsen oder Zeitraum'],['extra','Auslagen, Steuer oder doppelte Position'],['clear','Aufstellung nachvollziehbar'],['unknown','Angaben fehlen']]);
    notice('Prüfstand: Gesetzliche Regeln sind belegt. Bei anderen Briefen bleiben anwendbare Fassung, Gegenstandswert, Verzug und tatsächlicher Aufwand zu klären. Der BGH hat im Fall VIII ZR 138/23 die Erstattungsfähigkeit bei Konzerninkasso unter den dortigen Umständen bejaht.');
    sources('cost','rvg','value','transition','interest','bgh');
  } else if (state.step === 3) {
    info('„Wir werden gerichtliche Schritte prüfen“ beschreibt eine Ankündigung. Prüfen Sie getrennt, ob Gerichtspost oder ein bestehender Titel vorliegt.');
    const urgent = el('div');
    function updateWarning(){urgent.textContent = a.pressure === 'court' ? pack.court.unknown : '';urgent.className = urgent.textContent ? 'caution' : '';}
    select(box,'pressure','Was liegt vor?',pack.choices.pressure,updateWarning);append(urgent);updateWarning();
    const checklist = el('details');
    checklist.append(el('summary','Erstes Inkassoschreiben an eine Privatperson · § 13a Abs. 1 RDG'));
    const flags = el('details');
    flags.open = true;
    flags.append(el('summary','Welche Warnsignale erkennen Sie in diesem Übungsbrief? (Mehrfachauswahl)'));
    for (const [i,label] of pack.redFlags.entries()) {
      const row = el('label',label,'flag-choice');
      const input = el('input');
      input.type = 'checkbox';
      input.checked = Boolean(a.redFlags && a.redFlags.includes(i));
      input.onchange = () => {
        const selected = new Set(a.redFlags || []);
        if (input.checked) selected.add(i); else selected.delete(i);
        a.redFlags = [...selected].sort((x,y)=>x-y);
      };
      row.prepend(input);
      flags.append(row);
    }
    append(flags);
    for (const [i,name] of pack.disclosures.entries()) {
      select(checklist,'rdg'+i,name,[['seen','Gefunden'],['missing','Fehlt oder unklar'],['na','Für diesen Brief nicht einschlägig']]);
    }
    append(checklist);
    info('Bei einem Angebot zu Raten oder Stundung müssen entstehende Kosten vorab mitgeteilt werden. Bei einem verlangten Schuldanerkenntnis gelten zusätzliche Hinweise.');
    notice('Offen: Eine fehlende Pflichtangabe allein entscheidet nichts über den zugrunde liegenden Vertrag.');
    sources('rdg','order','court','enforce');
  } else if (state.step === 4) {
    info('Wählen Sie, was Sie vorbereiten möchten. Eine Beratungsstelle kann insbesondere Identitätsfehler, Verjährung und Kosten prüfen.');
    caution('Teilzahlung prüfen lassen: Sie kann als Anerkenntnis wirken und die Verjährung neu beginnen lassen. Bei einer unzureichenden Zahlung gilt für geschuldete Beträge grundsätzlich die Reihenfolge Kosten, Zinsen, Hauptforderung. Eine abweichende Bestimmung kann der Gläubiger ablehnen.');
    select(box,'action','Meine Auswahl',pack.choices.action,() => {delete a.draft;next.disabled = !a.action;});
    next.disabled = !a.action;
    notice('Einzelfall offen: Prüfen Sie die Folgen einer Zahlung und ob ein Bestreiten zum belegten Sachverhalt passt.');
    sources('restart','partial','check','advice');
  } else {
    info('Ihre Sicht auf die Hauptforderung: ' + chosen('claim','claim') + '.');
    const findings = el('ul');
    const items = [
      ['Registervergleich', {match:'Name und Anschrift laut eigener Prüfung passend',different:'Abweichung laut eigener Prüfung',unknown:'offen'}[a.register] || 'offen'],
      ['Kostenprüfung', {fee:'Geschäftsgebühr',interest:'Zinsen oder Zeitraum',extra:'Auslagen, Steuer oder doppelte Position',clear:'laut eigener Prüfung nachvollziehbar',unknown:'Angaben fehlen'}[a.cost] || 'offen'],
      ['Ankündigung',chosen('pressure','pressure')],['Gewählte Reaktion',chosen('action','action')]
    ];
    for (const [label,value] of items) findings.append(el('li',label + ': ' + value));
    append(findings);
    if (a.comparison) info(a.comparison);
    if (a.feeResult) info('Gebührenvergleich im Übungsfall: ' + a.feeResult);
    const outstanding = pack.disclosures.filter((_,i) => !a['rdg'+i] || a['rdg'+i]==='missing');
    info(outstanding.length ? 'Offen oder ungeprüft nach § 13a RDG: ' + outstanding.join(' · ') + '.' : 'Alle acht Punkte der Checkliste wurden von Ihnen eingeordnet.');
    notice('Ungewiss bleiben die Echtheit und die materielle Rechtslage. Ihre Angaben und die Annahmen des Übungsfalls sind keine unabhängigen Nachweise.');
    if (a.action !== 'none') {
      if (state.step === 5) {
        next.textContent = 'Prüfung bestätigen und Entwurf anzeigen';
      } else {
        const label = el('label',a.action==='advice' ? 'Bearbeitbare Gesprächsnotiz' : 'Bearbeitbarer Entwurf · außergerichtlich');
        label.htmlFor = 'draft';
        const draft = el('textarea');draft.id='draft';draft.rows=9;draft.spellcheck=false;draft.autocomplete='off';
        draft.value = a.draft ?? pack.drafts[a.action];
        draft.oninput = () => {a.draft = draft.value;};
        append(label,draft);info('Lesen und ändern Sie jede Aussage, bevor Sie den Text selbst verwenden. Es wurde nichts versandt.');
        next.hidden=true;
      }
    } else {
      next.textContent = 'Prüfung abschließen';
      if (state.step>5) {notice('Übung abgeschlossen.');next.hidden = true;}
    }
    sources(...new Set([...state.sourceIds,'check','advice']));
    return state.step > 5 ? 'Ihre geprüfte Zusammenfassung' : pack.steps[5];
  }
  return pack.steps[state.step];
}
claimsDE.render = renderClaimsDE;
