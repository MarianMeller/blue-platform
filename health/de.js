const healthDE = {
  choose: 'Bitte auswählen',
  continueLabel: 'Angaben bestätigen und weiter',
  sourceLabel: 'Quellen und Belegstellen ansehen',
  excerptLabel: 'Zitierter Ausschnitt und SHA-256',
  checked: 'Quelle geprüft am',
  empty: 'Fügen Sie einen anonymisierten Auszug ein oder wählen Sie oben einen Beispielbrief.',
  invalidFile: 'Bitte eine .txt-Datei mit höchstens 64 KiB wählen oder den Text einfügen.',
  fileRead: 'Text im Tab geöffnet.',
  examples: {
    walker: {
      title: 'Ablehnung · Rollator', system: 'gkv', kind: 'refusal', fund: 'other',
      text: 'Gesetzliche Musterkrankenkasse\nBescheid über Ihren Antrag auf einen Rollator\nWir lehnen die Versorgung mit dem beantragten Rollator ab. Aus den vorgelegten Unterlagen geht nicht hervor, warum Ihre vorhandene Gehhilfe nicht ausreicht.\nRechtsbehelfsbelehrung: Gegen diesen Bescheid können Sie Widerspruch einlegen. [Auszug endet hier.]',
      context: 'Fiktiver Auszug. Verordnung, vollständige Belehrung und Zustellnachweis liegen hier nicht vor.'
    },
    nursing: {
      title: 'Teilbewilligung · Häusliche Krankenpflege', system: 'gkv', kind: 'limit', fund: 'other',
      text: 'Gesetzliche Musterkrankenkasse\nBescheid über häusliche Krankenpflege\nWir bewilligen die verordnete Behandlungspflege für zwei Wochen. Die weiteren beantragten Wochen lehnen wir ab. Uns fehlt die Begründung für die längere Dauer.',
      context: 'Fiktiver Auszug. Die Rückseite mit den Verfahrenshinweisen und die Verordnung fehlen.'
    },
    records: {
      title: 'Bitte um Unterlagen · Kostenerstattung', system: 'gkv', kind: 'request', fund: 'other',
      text: 'Gesetzliche Musterkrankenkasse\nZu Ihrem Antrag auf Kostenerstattung bitten wir um eine Kopie der Rechnung. Bitte reichen Sie diese bis zum im vollständigen Schreiben genannten Datum ein. Über Ihren Antrag entscheiden wir anschließend.',
      context: 'Fiktive Nachforderung. Im Auszug steht keine endgültige Entscheidung.'
    },
    court: {
      title: 'Antwort auf einen Widerspruch', system: 'gkv', kind: 'reviewed', fund: 'other',
      text: 'Gesetzliche Musterkrankenkasse\nWiderspruchsbescheid\nIhr Widerspruch gegen unseren Bescheid wird zurückgewiesen. Die Rechtsbehelfsbelehrung nennt das zuständige Sozialgericht.',
      context: 'Fiktiver Auszug. Das Gericht, die vollständige Belehrung und die Bekanntgabe sind zu prüfen.'
    },
    private: {
      title: 'Private Krankenversicherung · Erstattung', system: 'pkv', kind: 'refund',
      text: 'Private Musterkrankenversicherung\nLeistungsabrechnung\nAuf Grundlage Ihres vereinbarten Tarifs erstatten wir einen Teil der Rechnung. Einzelheiten entnehmen Sie bitte der Tarifbeschreibung.',
      context: 'Fiktiver Auszug. Der vereinbarte Tarif liegt nicht vor.'
    },
    invoice: {
      title: 'Inkasso · Rechnung aus einer Praxis', system: 'unknown', kind: 'invoice',
      text: 'Muster-Inkasso\nWir verlangen im Auftrag einer Praxis die Zahlung einer offenen Rechnung. Bitte prüfen Sie das angegebene Aktenzeichen.',
      context: 'Fiktiver Auszug. Eine Erstattungsentscheidung der Versicherung wäre ein eigenes Schreiben.'
    },
    custom: {title: 'Eigenen anonymisierten Text verwenden', context: 'Grundlage ist nur der eingefügte Wortlaut.'}
  },
  steps: ['Wer schreibt und worüber?', 'Welche Regeln passen zur Leistung?', 'Was begründet die Entscheidung?', 'Welche Frist und welcher Weg kommen infrage?', 'Was möchten Sie vorbereiten?', 'Stimmen Ihre Angaben?'],
  render: renderHealth
};

const systems = {gkv: 'Gesetzliche Krankenkasse in Deutschland', pkv: 'Private Krankenversicherung in Deutschland', other: 'Anderes Land oder anderes System', unknown: 'Noch unklar'};
const kinds = {refusal: 'Erste Ablehnung eines Leistungsantrags', limit: 'Teilbewilligung oder Begrenzung', refund: 'Entscheidung über Kostenerstattung', request: 'Nur eine Bitte um Auskunft oder Unterlagen', reviewed: 'Widerspruchsbescheid nach einem Widerspruch', invoice: 'Rechnung, Mahnung oder Inkasso', unknown: 'Art des Briefs unklar'};
const funds = {tk: 'Techniker Krankenkasse (TK)', other: 'Andere gesetzliche Krankenkasse', unknown: 'Kasse noch unklar'};
const topics = {walker:'Rollator', aids:'Anderes Hilfsmittel', nursing:'Häusliche Krankenpflege', refund:'Kostenerstattung für selbst beschaffte Leistungen', unknown:'Andere Leistung oder noch unklar'};
const evidenceStatus = {seen:'Im Schreiben gefunden und zugeordnet', partial:'Nur teilweise nachvollziehbar', missing:'Angabe fehlt im Auszug', unknown:'Das kann ich noch nicht beurteilen'};
const places = {de:'Bekanntgabe in Deutschland', abroad:'Bekanntgabe im Ausland', unknown:'Ort noch unklar'};
const notices = {full:'Belehrung im vollständigen Schreiben gefunden', absent:'Fehlt im vollständigen Schreiben oder erscheint fehlerhaft', excerpt:'Nur ein Auszug oder noch ungeprüft'};
const deliveries = {post:'Einfacher Brief', formal:'Förmliche Zustellung', digital:'Elektronisch oder über ein Portal', unknown:'Noch unklar'};
const actions = {appeal:'Einen Widerspruch als Entwurf vorbereiten', advice:'Eine Gesprächsnotiz für die Beratung erstellen', none:'Mit der Checkliste abschließen'};
const groups = [
  ['system','kind','fund','fundName'], ['topic'], ['evidence','reason','missing'],
  ['place','notice','delivery','received','deadlineNote'], ['action'], ['draft']
];

function topicHint(text) {
  const hints = [];
  if (/rollator/i.test(text)) hints.push('walker');
  else if (/hilfsmittel|gehhilfe|rollstuhl/i.test(text)) hints.push('aids');
  if (/häusliche[nr]? krankenpflege|behandlungspflege/i.test(text)) hints.push('nursing');
  if (/kostenerstattung|selbstbeschafft/i.test(text)) hints.push('refund');
  return hints.length === 1 ? hints[0] : 'unknown';
}

function routeFor(a, example, text) {
  if (example !== healthDE.examples.custom && (example.system !== a.system || example.kind !== a.kind)) return 'conflict';
  // A strong heading that conflicts with the reader's selection needs a second look.
  const afterObjection = /^\s*widerspruchsbescheid\b/im.test(text) || /ihr(?:en)? widerspruch[^.\n]{0,90}(?:zurückgewiesen|weisen wir zurück)/i.test(text);
  if (afterObjection && a.kind !== 'reviewed') return 'conflict';
  if (/private (?:muster)?krankenversicherung|privatversichert/i.test(text) && a.system === 'gkv') return 'conflict';
  if (/^\s*(mahnbescheid|vollstreckungsbescheid|rechnung|mahnung|inkasso)\b/im.test(text) && a.kind !== 'invoice') return 'conflict';
  if (a.kind === 'invoice') return 'invoice';
  if (a.system !== 'gkv') return a.system === 'pkv' ? 'pkv' : 'unknown';
  if (a.kind === 'reviewed') return 'court';
  if (a.kind === 'request') return 'request';
  return ['refusal','limit','refund'].includes(a.kind) ? 'initial' : 'unknown';
}

const routes = {
  initial: {sources:['act','reasons','remedy'], text:'Prüfen Sie, welchen Teil Ihres Antrags die Kasse abgelehnt hat. Für einen ersten GKV-Bescheid kommt ein Widerspruch in Betracht.'},
  court: {sources:['court','notice','guide'], text:'Nach einem ablehnenden Widerspruchsbescheid kommt eine Klage beim Sozialgericht in Betracht. Lesen Sie die Belehrung jetzt und prüfen Sie das dort genannte Gericht und die Frist.'},
  pkv: {sources:['overview','pkv'], text:'Für eine private Versicherung sind Ihr Tarif, die Vertragsbedingungen und die Leistungsabrechnung die ersten Anlaufstellen. Sie können eine Erläuterung verlangen oder die Voraussetzungen einer Schlichtung prüfen.'},
  request: {sources:['act','guide'], text:'Suchen Sie die angeforderte Unterlage, den Empfänger und das Antwortdatum. Prüfen Sie im ganzen Brief, ob die Kasse daneben bereits über einen Teil des Antrags entscheidet.'},
  invoice: {sources:['act','upd'], text:'Ordnen Sie die Zahlungsforderung dem Absender zu. Die Rechnung der Praxis und der Bescheid über eine Erstattung können unterschiedliche Schritte und Fristen auslösen.'},
  unknown: {sources:['overview','upd'], text:'Land, Versicherung oder Verfahrensstand sind offen. Halten Sie die Fragen für eine örtliche Beratungsstelle fest.'},
  conflict: {sources:['act','guide','court'], text:'Ihre Auswahl und der Wortlaut weisen auf verschiedene Verfahren hin. Prüfen Sie Absender und Überschrift erneut oder nehmen Sie beide Angaben mit zur Beratung.'}
};

function topicSources(a) {
  const byTopic = {walker:['aids','aidsGuide'], aids:['aids','aidsGuide'], nursing:['nursing','nursingGuide'], refund:['refund'], unknown:['guidelines']};
  const ids = [...byTopic[a.topic || 'unknown'], 'funds'];
  if (a.fund === 'tk') {
    ids.push('tk');
    if (a.topic === 'walker') ids.push('tkRollator');
  }
  return ids;
}

const comparisons = {
  walker:'Nach § 33 Abs. 1 SGB V kommt es unter anderem darauf an, wozu das Hilfsmittel im Einzelfall erforderlich ist. Welche Alltagssituation beschreibt der Antrag? Was führt die Kasse zur vorhandenen Gehhilfe aus?',
  aids:'§ 33 Abs. 1 SGB V nennt Zwecke und Grenzen der Hilfsmittelversorgung. Welchen Bedarf beschreibt der Antrag? Welche Voraussetzung bezweifelt die Kasse?',
  nursing:'§ 37 SGB V unterscheidet mehrere Leistungsgründe. Prüfen Sie insbesondere bei Behandlungspflege nach Abs. 2 das Behandlungsziel. Welche Maßnahme und welchen Zeitraum deckt der Bescheid ab?',
  refund:'Bei selbst beschafften Leistungen kann § 13 Abs. 3 SGB V einschlägig sein. Ordnen Sie Antrag, Entscheidung, Beschaffung und Kosten zeitlich. Welchen Grund für die Erstattung haben Sie geltend gemacht?',
  unknown:'Suchen Sie zuerst den Namen der Leistung und die im Brief genannte Vorschrift. Die materielle Grundlage bleibt bis dahin offen.'
};

function renderHealth(ui) {
  const {byId, state, sample, el, next, text, pack} = ui;
  const step = state.step;
  const a = state.answers;
  const example = pack.examples[sample.value];
  const body = byId('body');
  const read = text();
  const paragraph = (message, cls) => body.append(el('p',message,cls));
  function link(label, url) {
    const node = el('a',label);
    node.href = url;
    node.target = '_blank';
    node.rel = 'noopener noreferrer';
    const line = el('p');
    line.append(node);
    body.append(line);
  }
  function invalidateLater() {
    for (const fields of groups.slice(step + 1)) for (const key of fields) delete a[key];
  }
  function choice(key, label, options, effect) {
    return ui.select(body,key,label,Object.entries(options),() => {
      invalidateLater();
      if (effect) effect();
    });
  }
  function note(key, label, type = 'text') {
    const title = el('label',label);
    const input = el('input');
    input.type = type;
    input.id = 'field-' + key;
    input.autocomplete = 'off';
    input.spellcheck = false;
    input.maxLength = 400;
    input.value = a[key] || '';
    input.oninput = () => { a[key] = input.value; invalidateLater(); };
    title.htmlFor = input.id;
    body.append(title,input);
  }
  function redrawAt(id) {
    ui.show();
    byId(id)?.focus();
  }
  function requireKeys(...keys) { next.disabled = keys.some(key => !a[key]); }
  function list(lines) {
    const ul = el('ul');
    for (const line of lines) ul.append(el('li',line));
    body.append(ul);
  }
  function sources(ids) { ui.sources(...new Set(ids)); }
  if (step === 0 && sample.value !== 'custom') {
    for (const key of ['system','kind','fund']) if (a[key] === undefined && example[key]) a[key] = example[key];
  }
  const route = routeFor(a, example, read);
  const localBenefit = ['initial','request','court'].includes(route);
  const procedure = ['initial','court'].includes(route);
  const routeIds = routes[route].sources;
  const benefitIds = localBenefit ? topicSources(a) : routeIds;
  const timingIds = procedure ? [route === 'court' ? 'court' : 'remedy','service','notice','guide'] : routeIds;
  byId('progress').textContent = 'Schritt ' + Math.min(step + 1,6) + ' von 6';

  if (step === 0) {
    choice('system','Welches System ist zuständig?',systems,() => {
      delete a.fund; delete a.fundName;
      redrawAt('choice-system');
    });
    if (a.system === 'gkv') {
      choice('fund','Welche Krankenkasse ist genannt?',funds,() => {delete a.fundName; redrawAt('choice-fund');});
      if (a.fund === 'other') note('fundName','Name der Kasse (freiwillig)');
    }
    choice('kind','Was für ein Schreiben liegt vor?',kinds,() => redrawAt('choice-kind'));
    if (a.system && a.kind) paragraph(routes[route].text,'result');
    if (route === 'invoice') link('Zur deutschen BLUE CLAIMS-Übung für Inkassopost','../claims/');
    if (route === 'pkv') link('Schlichtungsstelle der privaten Krankenversicherung',healthSources.pkv.url);
    paragraph('Grundlage ist Ihre Einordnung des Schreibens. Ein einzelner Satz kann den Verfahrensstand offenlassen.','muted');
    sources(['act','overview',...routeIds]);
    requireKeys('system','kind',...(a.system === 'gkv' ? ['fund'] : []));
    if (!read) next.disabled = true;
  } else if (step === 1) {
    if (localBenefit) {
      if (a.topic === undefined) a.topic = topicHint(read);
      paragraph('Der Wortlaut liefert einen Themenvorschlag. Prüfen oder ändern Sie die Zuordnung.');
      choice('topic','Welche Leistung prüfen Sie?',topics,() => redrawAt('choice-topic'));
      paragraph(comparisons[a.topic || 'unknown']);
      paragraph('Gehen Sie von der Vorschrift zur passenden Richtlinie und dann zur Satzung, zum Formular oder zur Auskunft Ihrer Kasse. Prüfen Sie die Fassung für den Zeitpunkt des Falls.');
      if (a.fund === 'tk' && a.topic === 'walker') paragraph('Die TK beschreibt für Rollatoren den Bezug über einen Vertragslieferanten. Prüfen Sie die Vorgaben für Ihr Modell.');
      else if (a.fund !== 'tk') paragraph('Eine individuelle Satzung oder ein Formular dieser Kasse ist im Prototyp nicht hinterlegt. Über die Krankenkassenliste finden Sie die Kasse.');
      paragraph('Sicherheit: Die verlinkten Texte belegen die allgemeine Regel. Ob sie Ihren Fall vollständig erfassen, ist offen.','muted');
      sources(topicSources(a)); requireKeys('topic');
    } else {
      paragraph(routes[route].text);
      paragraph('Offen bleibt die passende Vertragsklausel oder örtliche Regel. Prüfen Sie das Original mit der zuständigen Stelle.','muted');
      sources(routeIds);
    }
  } else if (step === 2) {
    if (localBenefit) {
      paragraph(comparisons[a.topic]);
      paragraph(route === 'request' ? 'Welche Unterlage fordert die Kasse konkret an? Von wem und für welchen Antrag?' : 'Welche tatsächlichen und rechtlichen Gründe nennt die Kasse? § 35 SGB X beschreibt die Begründung und ihre Ausnahmen.');
    } else paragraph(routes[route].text);
    note('reason','Aussage oder Begründung aus dem Brief (freiwillig, ohne Gesundheitsdaten)');
    note('missing','Fehlende Unterlage oder offene Frage (freiwillig)');
    choice('evidence','Wie gut können Sie den genannten Grund zuordnen?',evidenceStatus,() => requireKeys('evidence'));
    paragraph('Ihre Zuordnung ist eine Selbsteinschätzung. Ohne vollständiges Schreiben und Unterlagen bleiben der individuelle Anspruch und medizinische Fragen offen.','muted');
    sources(localBenefit ? [...benefitIds,'reasons'] : routeIds); requireKeys('evidence');
  } else if (step === 3) {
    paragraph(routes[route].text);
    if (procedure) {
      choice('place','Wo wurde der Bescheid bekannt gegeben?',places,() => redrawAt('choice-place'));
      choice('delivery','Wie kam der Bescheid an?',deliveries,() => redrawAt('choice-delivery'));
      note('received','Tatsächlicher Zugang, soweit bekannt (freiwillig)','date');
      choice('notice','Was wissen Sie über die Rechtsbehelfsbelehrung?',notices,() => redrawAt('choice-notice'));
      const remedy = route === 'court' ? 'Klage' : 'Widerspruch';
      if (a.notice === 'absent') paragraph('§ 66 SGG sieht bei fehlender oder fehlerhafter Belehrung grundsätzlich eine Jahresfrist mit Ausnahmen vor. Lassen Sie zeitnah klären, welche Frist gilt.','caution');
      else if (a.notice === 'excerpt') paragraph('Die Belehrung kann auf der Rückseite stehen. Aus einem unvollständigen Auszug lässt sich keine verlängerte Frist ableiten.','caution');
      const period = {de:'regelmäßig einen Monat',abroad:'regelmäßig drei Monate',unknown:'regelmäßig einen Monat bei Bekanntgabe im Inland und drei Monate im Ausland'};
      paragraph('Bei ordnungsgemäßer Belehrung beträgt die Frist für ' + remedy + ' ' + (period[a.place] || period.unknown) + ' ab Bekanntgabe.');
      if (a.delivery === 'post' && a.place === 'de') paragraph('Beim einfachen Inlandsbrief gilt grundsätzlich der vierte Tag nach Aufgabe zur Post. Bei späterem Zugang oder ausbleibendem Zugang gelten Ausnahmen. Briefdatum und Postaufgabe können auseinanderfallen.');
      if (a.delivery === 'formal') paragraph('Heben Sie den Umschlag und den Zustellvermerk für die Prüfung auf.');
      if (route === 'initial') paragraph('Prüfen Sie den rechtzeitigen Eingang bei der erlassenden Kasse. Möglich sind unter anderem ein unterschriebener Brief, die Erklärung zur Niederschrift und zugelassene elektronische Wege. Eine gewöhnliche E-Mail genügt nicht. Eine Begründung kann nachgereicht werden.');
      requireKeys('place','delivery','notice');
    } else if (route === 'request') paragraph('Übernehmen Sie die Antwortfrist und den Übermittlungsweg aus dem Schreiben. Prüfen Sie, welche Seite oder Anlage fehlt.');
    note('deadlineNote','Ihr Vermerk zu Frist, Empfänger oder Übermittlungsweg (freiwillig)');
    paragraph('Ein belastbarer letzter Tag ist hier nicht ermittelt. Bei Zeitdruck oder unklarer Bekanntgabe lassen Sie den Termin umgehend mit dem Original prüfen.','muted');
    sources(timingIds);
  } else if (step === 4) {
    paragraph(routes[route].text);
    const offered = {...actions};
    if (route !== 'initial') delete offered.appeal;
    choice('action','Meine Auswahl',offered,() => requireKeys('action'));
    if (route === 'initial') {
      paragraph('Checkliste für Ihren Widerspruch');
      list(['Bescheid mit Datum und Aktenzeichen bereitlegen. Den abgelehnten Teil benennen.',
        'Anschrift oder zugelassenen Übermittlungsweg aus der Belehrung übernehmen. Bei Briefversand unterschreiben und den Eingang belegbar machen.',
        'Für eine Begründung: die strittige Aussage der Kasse festhalten, passende Nachweise in Kopie auswählen und die Anlagen benennen.',
        'Medizinische Fragen mit der behandelnden Praxis klären. Die Begründung kann nachgereicht werden.']);
    }
    if (route === 'request') paragraph('Für die Antwort bereitlegen: die angeforderte Unterlage, das Aktenzeichen und den im Schreiben genannten Rückkanal.');
    if (route === 'court') paragraph('Für die Beratung: Widerspruchsbescheid, Belehrung, Zugangsnachweis und bisherigen Schriftwechsel bereithalten.');
    link('Unabhängige Patientenberatung erreichen',healthSources.upd.url);
    link('Verbraucherzentrale in Ihrem Bundesland finden',healthSources.advice.url);
    if (route === 'pkv') link('Schlichtungsverfahren für Privatversicherte',healthSources.pkv.url);
    if (route === 'invoice') link('Inkassobrief bei BLUE CLAIMS prüfen','../claims/');
    paragraph('Sie bestimmen den nächsten Schritt. Die Erfolgsaussicht Ihres Falls bleibt offen.','muted');
    sources([...routeIds,'upd','advice',...(route === 'initial' ? ['guide'] : [])]); requireKeys('action');
  } else {
    list([
      systems[a.system] + (a.system === 'gkv' ? ' · ' + (a.fund === 'other' && a.fundName ? a.fundName : funds[a.fund]) : ''),
      kinds[a.kind], ...(localBenefit ? ['Leistung: ' + topics[a.topic]] : []),
      'Grundlage laut eigener Prüfung: ' + evidenceStatus[a.evidence],
      'Begründung im Brief: ' + (a.reason || 'nicht festgehalten'),
      'Offene Frage oder Unterlage: ' + (a.missing || 'nicht festgehalten'),
      ...(procedure ? [places[a.place], deliveries[a.delivery], 'Tatsächlicher Zugang: ' + (a.received || 'unbekannt'), notices[a.notice]] : []),
      'Frist und Empfänger laut eigenem Vermerk: ' + (a.deadlineNote || 'offen'),
      'Ihr nächster Schritt: ' + actions[a.action]
    ]);
    paragraph('Offen bleiben insbesondere die Vollständigkeit des Schreibens, die im Fall geltende Fassung und der konkrete Fristablauf. Medizinische Notwendigkeit und Leistungsanspruch bedürfen einer eigenen Prüfung.','muted');
    sources([...routeIds,...benefitIds,...timingIds,'upd','advice']);
    if (step === 5) next.textContent = a.action === 'none' ? 'Checkliste bestätigen und abschließen' : 'Prüfung bestätigen und Entwurf anzeigen';
    else {
      next.hidden = true;
      if (a.action === 'none') paragraph('Ihre Prüfung ist abgeschlossen.','result');
      else {
        const label = el('label',a.action === 'appeal' ? 'Mein Widerspruch · bearbeitbarer Entwurf' : 'Meine Gesprächsnotiz · bearbeitbar');
        label.htmlFor = 'draft';
        const draft = el('textarea');
        draft.id = 'draft'; draft.rows = 10; draft.autocomplete = 'off'; draft.spellcheck = false;
        const fundName = a.fund === 'tk' ? 'Techniker Krankenkasse' : a.fundName || '[Krankenkasse]';
        draft.value = a.draft ?? (a.action === 'appeal' && route === 'initial'
          ? 'An ' + fundName + '\n[Anschrift aus dem Bescheid]\n\n[Ort und Datum]\nBetreff: Widerspruch gegen Ihren Bescheid vom [Datum], Aktenzeichen [Zeichen]\n\nSehr geehrte Damen und Herren,\n\nhiermit lege ich Widerspruch gegen den oben genannten Bescheid ein, soweit Sie [abgelehnte Leistung oder Teil der Entscheidung] abgelehnt haben. Ich bitte um erneute Prüfung und um Bestätigung des Eingangs.\n\nMit freundlichen Grüßen\n[Name und bei Briefversand Unterschrift]'
          : 'Für mein Beratungsgespräch\n\nSchreiben: ' + kinds[a.kind] + '\nGenannter Grund: ' + (a.reason || '[im Brief nachsehen]') + '\nMeine Frage: ' + (a.missing || '[ergänzen]') + '\nFrist und Empfänger: ' + (a.deadlineNote || '[mit dem Original klären]'));
        draft.oninput = () => { a.draft = draft.value; };
        body.append(label,draft);
        paragraph('Prüfen und ändern Sie den Text. Sie entscheiden selbst über eine Verwendung.','result');
      }
    }
  }
  return step > 5 ? 'Ihre geprüfte Checkliste' : pack.steps[step];
}

mountReview(healthDE, healthSources);
