const adminDE = {
  choose: 'Bitte auswählen',
  continueLabel: 'Angaben bestätigen und weiter',
  sourceLabel: 'Quellen und Belegstellen',
  excerptLabel: 'Wortlaut und SHA-256 des Ausschnitts',
  checked: 'Geprüft am',
  empty: 'Fügen Sie einen anonymisierten Auszug ein oder wählen Sie ein Beispiel.',
  invalidFile: 'Bitte eine .txt-Datei mit höchstens 64 KiB wählen oder den Text einfügen.',
  fileRead: 'Text im Tab geöffnet.',
  examples: {
    documents: {
      title: 'Bürgerbüro bittet um einen Nachweis', kind: 'request',
      text: 'Bürgerbüro Musterstadt, Niedersachsen · M-12\nIhre Meldebescheinigung\nWir können Ihren Antrag noch nicht zuordnen. Bitte weisen Sie Ihre Identität bis zum 18. Dezember 2026 bei uns nach. Erst danach entscheiden wir über Ihren Antrag.',
      context: 'Fiktives Beispiel. Das Datum gilt nur für die Nachforderung in diesem Brief.'
    },
    permit: {
      title: 'Bauamt lehnt eigenen Bauantrag ab', kind: 'initial',
      text: 'Bauaufsicht Musterstadt, Niedersachsen · B-24\nBescheid über Ihren Bauantrag vom 10. November 2026\nWir lehnen die beantragte Baugenehmigung ab. Nach unserer Prüfung überschreitet der Anbau die im Bebauungsplan festgesetzte Baugrenze (§ 30 Abs. 1 BauGB).\nRechtsbehelfsbelehrung: Gegen diesen Bescheid können Sie innerhalb eines Monats nach Bekanntgabe Widerspruch bei der Bauaufsicht Musterstadt, Rathausplatz 1, Musterstadt, erheben.',
      context: 'Fiktiver Ausgangsbescheid über die Genehmigung selbst. Planzeichnung und Nachweis der Bekanntgabe fehlen. Behörde und Anschrift sind erfunden.'
    },
    refusal: {
      title: 'Meldebehörde nennt den Klageweg', kind: 'initial',
      text: 'Meldebehörde Musterstadt, Niedersachsen · M-15\nBescheid über eine Meldebescheinigung\nWir lehnen Ihren Antrag auf eine eigene Meldebescheinigung ab. Wir konnten unter den angegebenen Daten keinen Eintrag zuordnen.\nRechtsbehelfsbelehrung (Auszug): Gegen diesen Bescheid kann Klage beim Verwaltungsgericht erhoben werden.',
      context: 'Fiktiver Auszug. Sitz des Gerichts, Fristangabe und Nachweis der Bekanntgabe fehlen hier.'
    },
    reviewed: {
      title: 'Widerspruchsbescheid nach einem Bauantrag', kind: 'reviewed',
      text: 'Musterbehörde, Niedersachsen · B-31\nWiderspruchsbescheid\nIhren Widerspruch gegen die Ablehnung der Baugenehmigung weisen wir zurück. Die Gründe und die Rechtsbehelfsbelehrung finden Sie auf den Folgeseiten.',
      context: 'Fiktive erste Seite. Die Folgeseiten und der Zustellnachweis fehlen.'
    },
    custom: {title: 'Eigenen anonymisierten Text lesen', context: 'Nur der hier sichtbare Wortlaut steht für die Zuordnung zur Verfügung.'}
  },
  render: renderAdmin
};

const areas = { ni: 'Niedersachsen · Landes- oder Kommunalbehörde', other: 'Anderes Land, anderes Bundesland oder Bundesbehörde', unknown: 'Zuständigkeit ist offen' };
const kinds = { initial: 'Erster Bescheid über einen Antrag', request: 'Nur eine Aufforderung oder Anhörung', reviewed: 'Widerspruchsbescheid', special: 'Anderes Verfahren (z. B. Sozialleistung, Steuer, Bußgeld, Gericht)', unknown: 'Unklar oder mehrere Entscheidungen' };
const topics = { registration: 'Eigene Meldebescheinigung', permit: 'Eigener Bauantrag · Genehmigung selbst', other: 'Anderes Thema oder unklar' };
const instructions = { objection: 'Die vollständige Belehrung nennt Widerspruch', court: 'Die Belehrung nennt Klage', supply: 'Das Amt bittet nur um eine Antwort oder Unterlagen', unknown: 'Fehlt, ist unvollständig, widersprüchlich oder unklar' };
const deliveries = { formal: 'Förmliche Zustellung', mail: 'Einfacher Brief', portal: 'Elektronisch oder über ein Portal', other: 'Anderer Weg oder ungeklärt' };
const steps = ['Wer schreibt und was liegt vor?', 'Welche Vorschrift beschreibt das Anliegen?', 'Was begründet oder verlangt das Amt?', 'Wer muss was bis wann erhalten?', 'Was möchten Sie vorbereiten?', 'Stimmen Ihre Angaben?'];
const fieldGroups = [
  ['area','kind','authority','ref','issued'], ['topic'], ['quote','evidence','gap'],
  ['instruction','delivery','received','time','recipient'], ['action'], ['confirmed','draft']
];
const routes = {
  supply: 'Nachforderung oder Anhörung. Prüfen Sie die konkret verlangte Antwort, das Datum im Brief und den vorgesehenen Rückweg.',
  objection: 'Widerspruch kommt für den ausgewählten Bauantrag in Betracht. Vergleichen Sie die Behörde und die zugelassene Form mit der vollständigen Belehrung.',
  court: 'Gerichtlicher Weg. Prüfen Sie das zuständige Verwaltungsgericht, die verlangte Form und die Klagefrist im vollständigen Bescheid.',
  open: 'Der passende Weg bleibt offen. Nehmen Sie alle Seiten, Anlagen und den Zustellnachweis zur Beratung mit.'
};
const routeSources = {
  supply: ['act'], objection: ['objection','njg','ni','bauamt','incomplete'],
  court: ['court','ni','incomplete','courtHelp'], open: ['preliminary','notice','incomplete','help']
};
function suggestedTopic(text) {
  const permit = /bauantrag|baugenehmigung|bebauungsplan/i.test(text);
  const registration = /meldebescheinigung/i.test(text);
  if (permit === registration) return 'other';
  return permit ? 'permit' : 'registration';
}
function adminRoute(a, read, example) {
  if (a.area !== 'ni' || !['initial','request','reviewed'].includes(a.kind)) return 'open';
  if (example.kind && example.kind !== a.kind) return 'open';
  // Conflicting hints are sent to the reader for review. Keywords never select a remedy.
  if (/jobcenter|sozialgericht|krankenkasse|familienkasse|amtsgericht|finanzamt|bußgeld|abgabenbescheid|gebührenbescheid|kostenbescheid/i.test(read)) return 'open';
  if (/^\s*widerspruchsbescheid\b/im.test(read) && a.kind !== 'reviewed') return 'open';
  if (suggestedTopic(read) !== a.topic || a.topic === 'other') return 'open';
  if (a.kind === 'request' && a.instruction === 'supply' && !/rechtsbehelfsbelehrung|wir lehnen|klage erhoben|widerspruch einlegen/i.test(read)) return 'supply';
  if (a.kind === 'reviewed' && ['court','unknown'].includes(a.instruction)) return 'court';
  if (a.kind !== 'initial') return 'open';
  if (a.topic === 'registration' && a.instruction === 'court' && /klage/i.test(read)) return 'court';
  if (a.topic === 'permit' && a.instruction === 'objection' &&
      /(?:widerspruch\s+(?:bei\b|einlegen|erheben)|widerspruch\s+erhoben\s+werden)/i.test(read) &&
      !/klage|kein(?:en)? widerspruch|widerspruch.{0,65}(?:unzulässig|ausgeschlossen|nicht statthaft)|sofortige vollziehung/i.test(read)) return 'objection';
  return 'open';
}
function materialSources(a) {
  if (a.area !== 'ni' || !['initial','request','reviewed'].includes(a.kind)) return ['help'];
  if (a.topic === 'registration') return ['registration','meldeamt'];
  if (a.topic === 'permit') return ['plan','bauamt','stateLaw'];
  return ['stateLaw','help'];
}
function renderAdmin(ui) {
  const {byId,state,sample,el,next,pack} = ui;
  const {step,answers:a} = state;
  const read = ui.text();
  const example = pack.examples[sample.value];
  const body = byId('body');
  const paragraph = (message, cls) => body.append(el('p',message,cls));
  const cite = ids => ui.sources(...new Set(ids));
  function invalidateLater() {
    for (const fields of fieldGroups.slice(step+1)) for (const key of fields) delete a[key];
  }
  function select(key,label,options,refresh) {
    return ui.select(body,key,label,Object.entries(options),() => {
      invalidateLater();
      if (refresh) { ui.show(); byId('choice-'+key).focus(); }
      else check();
    });
  }
  function field(key,label,type='text') {
    const title = el('label',label);
    const input = el('input');
    input.type = type; input.id = 'field-'+key; title.htmlFor = input.id;
    input.maxLength = 400; input.autocomplete = 'off'; input.spellcheck = false;
    input.value = a[key] || '';
    input.oninput = () => { a[key] = input.value; invalidateLater(); };
    body.append(title,input);
  }
  function list(lines) {
    const ul = el('ul');
    for (const line of lines) ul.append(el('li',line));
    body.append(ul);
  }
  function check() {
    const required = [['area','kind'],['topic'],['evidence'],['instruction','delivery'],['action']][step] || [];
    next.disabled = !read || required.some(key => !a[key]);
  }
  if (step === 0 && example.kind) {
    a.area ??= 'ni'; a.kind ??= example.kind;
  }
  const inScope = a.area === 'ni' && ['initial','reviewed','request'].includes(a.kind);
  const route = adminRoute(a,read,example);
  const material = materialSources(a);
  const timing = routeSources[route];
  byId('progress').textContent = 'Schritt '+(step+1)+' von 6';

  if (step === 0) {
    select('area','Welche Behörde ist zuständig?',areas,true);
    select('kind','Welche Art von Schreiben ist das?',kinds,true);
    field('authority','Name der Behörde (freiwillig)');
    field('ref','Aktenzeichen als Platzhalter (freiwillig)');
    field('issued','Datum des Schreibens (falls bekannt)','date');
    paragraph('Ein Aktenzeichen allein sagt wenig aus. Lesen Sie den Satz, in dem das Amt etwas entscheidet oder von Ihnen verlangt. Die Einordnung anhand eines Auszugs ist vorläufig.','muted');
    if (a.kind === 'special') {
      const referrals = el('p');
      const health = el('a','Post von der Krankenkasse'); health.href = '../health/';
      const benefits = el('a','Post zu Sozialleistungen'); benefits.href = '../benefits/';
      referrals.append(health,' · ',benefits); body.append(referrals);
    }
    cite(inScope ? ['act','notice'] : ['help']);
  } else if (step === 1) {
    if (a.topic === undefined) a.topic = inScope ? suggestedTopic(read) : 'other';
    select('topic','Welches Thema erkennen Sie im Schreiben?',topics,true);
    if (!inScope) paragraph('Das örtliche oder fachliche Verfahren ist offen. Die folgenden Schritte ergeben eine Gesprächsnotiz. Für einen Sozialleistungs-, Steuer- oder Bußgeldbescheid sind eigene Regeln zu prüfen.');
    else if (a.topic === 'registration') paragraph('§ 18 BMG betrifft die Meldebescheinigung für die antragstellende Person. Prüfen Sie, ob es um Ihre eigene Bescheinigung geht. Die Stadt Hannover erläutert beispielhaft, welche Ausweise ihr Bürgeramt akzeptiert.');
    else if (a.topic === 'permit') paragraph('Nennt der Bescheid einen Bebauungsplan? § 30 BauGB unterscheidet mehrere Arten von Plänen. Prüfen Sie den maßgeblichen Plan, seine Festsetzungen und die im Bescheid genannten Vorschriften. Die Hinweise der Stadt Hannover gelten für ihr eigenes Verfahren.');
    else paragraph('Suchen Sie die im Schreiben genannte Vorschrift und die Anleitung der zuständigen Stelle. Die materielle Grundlage bleibt offen.');
    paragraph('Die Themenzuordnung beruht auf Wörtern im Text und Ihrer Auswahl. Eine konkrete Rechtsgrundlage und ihre am Stichtag gültige Fassung müssen Sie am Original prüfen.','muted');
    cite(inScope ? ['stateLaw',...material] : material);
  } else if (step === 2) {
    if (!inScope) paragraph('Welche Entscheidung oder Frage soll eine fachkundige Person mit Ihnen prüfen?');
    else if (a.kind === 'request') paragraph('Welcher Nachweis oder welche Stellungnahme wird verlangt? Prüfen Sie auch die Rückseite auf eine zusätzliche Entscheidung.');
    else paragraph('Vergleichen Sie den entscheidenden Satz mit der Begründung. § 39 VwVfG nennt tatsächliche und rechtliche Gründe sowie Ausnahmen von der Begründungspflicht.');
    field('quote','Entscheidenden Satz oder Grund aus dem Brief festhalten');
    field('gap','Was fehlt zur Prüfung (z. B. Anlage, Plan, vollständiger Bescheid)?');
    select('evidence','Wie gut können Sie den Grund oder die Anforderung belegen?',{ clear:'Im Original mit Fundstelle belegt', partial:'Nur teilweise belegt', open:'Offen' });
    paragraph('Belegt ist zunächst der Wortlaut. Ob das Amt den Sachverhalt richtig beurteilt hat, bleibt eine eigene Frage.','muted');
    cite(inScope ? ['reasons',...material] : material);
  } else if (step === 3) {
    select('instruction','Was steht tatsächlich in der Belehrung oder Aufforderung?',instructions,true);
    select('delivery','Wie kam das Schreiben bei Ihnen an?',deliveries);
    field('received','Zugang oder Zustellung laut Nachweis (falls bekannt)','date');
    field('time','Im Original genannte Frist oder Antwortdatum');
    field('recipient','Genannte Behörde oder genanntes Gericht');
    paragraph(routes[route],'result');
    if (route === 'objection') paragraph('§ 70 Abs. 1 VwGO sieht grundsätzlich einen Monat ab Bekanntgabe vor. Prüfen Sie Bekanntgabe, Belehrung und Sonderregeln. Eine einfache E-Mail genügt für den Widerspruch grundsätzlich nicht.');
    if (route === 'court') paragraph('§ 74 VwGO sieht für diese Klagen grundsätzlich einen Monat vor. Bei einem Widerspruchsbescheid zählt die Zustellung, bei direkter Klage die Bekanntgabe des Ausgangsbescheids. Prüfen Sie die vollständige Belehrung und mögliche Sonderregeln.');
    if (route === 'supply') paragraph('Übernehmen Sie das Antwortdatum aus der Aufforderung. Klären Sie bei fehlendem Nachweis mit der zuständigen Stelle, was sie in welcher Form akzeptiert.');
    if (inScope && a.kind !== 'request') paragraph('Eine fehlende oder fehlerhafte Belehrung kann die Frist nach § 58 VwGO verändern. Bei einem bloßen Auszug können Sie das erst anhand des vollständigen Bescheids beurteilen.');
    paragraph('Ein persönliches Fristende bleibt offen. Briefdatum, tatsächlicher Zugang und rechtlich maßgeblicher Fristbeginn können auseinanderfallen.','muted');
    cite(inScope ? [...timing,'incomplete'] : ['help']);
  } else if (step === 4) {
    paragraph(routes[route],'result');
    const actions = { note:'Eine Gesprächsnotiz vorbereiten', checklist:'Mit einer Checkliste abschließen' };
    if (route === 'objection') actions.objection = 'Einen Widerspruchsentwurf vorbereiten';
    if (route === 'supply') actions.supply = 'Eine Antwort auf die Nachforderung vorbereiten';
    select('action','Was hilft Ihnen jetzt?',actions);
    list(['Vollständiges Schreiben mit Anlagen und Zustellnachweis bereitlegen.',
      route === 'supply' ? 'Verlangten Nachweis und sicheren Übermittlungsweg mit dem Amt abgleichen.' : 'Gewünschtes Ergebnis, Begründung und die passenden Belege festhalten.',
      'Empfänger, Form, Unterschrift und rechtzeitigen Eingang prüfen.']);
    paragraph('Die Frist und die Zuständigkeit im Einzelfall bleiben zu prüfen. Der deutsche Justiz-Service nennt örtliche Beratungsangebote für Menschen mit wenig Geld.','muted');
    cite(inScope ? [...timing,'help'] : ['help']);
  } else {
    next.hidden = true;
    const value = (key, fallback='offen') => a[key]?.trim() || fallback;
    paragraph(routes[route],'result');
    list(['Behörde: '+value('authority','siehe Original')+' · Aktenzeichen: '+value('ref','siehe Original'),
      'Briefdatum: '+value('issued')+' · Zugang/Zustellung: '+value('received')+' · Übermittlung: '+deliveries[a.delivery],
      'Thema: '+topics[a.topic]+' · Schreiben: '+kinds[a.kind], 'Wortlaut: '+value('quote','im Original nachlesen'),
      'Beleglage laut eigener Prüfung: '+({clear:'belegt',partial:'teilweise',open:'offen'}[a.evidence]),
      'Hinweis im Brief: '+instructions[a.instruction], 'Fristangabe laut Brief: '+value('time')+' · Empfänger: '+value('recipient')]);
    paragraph('Offen für die Prüfung: '+value('gap','Vollständigkeit der Unterlagen')+'. Auch die anwendbare Fassung und ein individuelles Fristende sind ungeprüft.','caution');
    if (!a.confirmed) {
      const approve = el('button',a.action === 'checklist' ? 'Prüfung bestätigen und abschließen' : 'Angaben bestätigen und Entwurf anzeigen');
      approve.type = 'button';
      approve.onclick = () => { a.confirmed = true; ui.show(true); };
      body.append(approve);
    } else if (a.action === 'checklist') paragraph('Checkliste bestätigt. Sie entscheiden selbst über den nächsten Schritt.');
    else {
      const label = el('label','Ihr bearbeitbarer Entwurf'); label.htmlFor = 'draft';
      const draft = el('textarea'); draft.id = 'draft'; draft.rows = 10; draft.spellcheck = false; draft.autocomplete = 'off';
      const recipient = value('recipient','[Empfänger laut Original]');
      const ref = value('ref','[Aktenzeichen]'); const date = value('issued','[Datum des Schreibens]');
      if (a.draft === undefined) {
        if (a.action === 'objection' && route === 'objection')
          a.draft = [recipient,'Betreff: Widerspruch gegen den Bescheid vom '+date+' · '+ref,'Sehr geehrte Damen und Herren,','hiermit lege ich Widerspruch gegen den oben genannten Bescheid ein.','[Angeben, welchen Teil Sie beanstanden, was Sie erreichen möchten und welche Tatsachen und Belege dies stützen.]','[Name, Anschrift, Datum, gegebenenfalls Unterschrift]'].join('\n\n');
        else if (a.action === 'supply' && route === 'supply')
          a.draft = [recipient,'Betreff: Ihr Schreiben vom '+date+' · '+ref,'Sehr geehrte Damen und Herren,','zu Ihrer Aufforderung teile ich Ihnen Folgendes mit: [Antwort oder tatsächlich beigefügten Nachweis eintragen].','[Name, Datum und gegebenenfalls Unterschrift]'].join('\n\n');
        else a.draft = ['Notiz für die Beratung · '+ref,'Schreiben vom '+date,'Entscheidung oder Anforderung: '+value('quote'),'Im Schreiben genannte Frist: '+value('time'),'Offene Frage: '+value('gap','Welcher Weg, welche Form und welche Frist gelten?')].join('\n\n');
      }
      draft.value = a.draft; draft.oninput = () => { a.draft = draft.value; };
      body.append(label,draft); paragraph('Sie können den Text ändern oder verwerfen. Ein Entwurf wird nicht versandt.');
    }
    cite(inScope ? ['act','notice','reasons',...material,...timing,'help'] : ['help']);
  }
  const certainty = [
    'Vorläufig. Ihre Bestätigung ordnet den Brief ein.',
    'Die zitierte Regel ist nachlesbar. Ihre Anwendbarkeit auf diesen Brief ist zu prüfen.',
    'Maßgeblich sind der Originalwortlaut und Ihre Einschätzung der Belege.',
    route === 'open' ? 'Weg und individuelles Fristende sind offen.' : 'Der mögliche Weg ist anhand Ihrer Angaben eingegrenzt. Das individuelle Fristende bleibt offen.',
    'Die Optionen beruhen auf Ihrer bestätigten Einordnung.',
    'Die Zusammenfassung gibt Ihre Angaben wieder. Offene Punkte stehen oben.'
  ];
  paragraph('Sicherheit der Einordnung: '+(certainty[step] || certainty[5]), 'muted');
  if (step < 5) check();
  return steps[step] || 'Ihre geprüfte Zusammenfassung';
}
mountReview(adminDE, adminSources);
