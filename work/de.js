'use strict';

const workTopics = {
  dismissal: {
    title: 'Kündigung durch den Arbeitgeber',
    pattern: /kündigung(?:sschreiben)?\b|(?:kündigen|beenden) wir (?:hiermit )?(?:ihr|das) arbeitsverhältnis/i,
    sources: ['dismiss', 'written', 'dismissHelp', 'jobseek', 'unemployed'],
    evidence: 'Halten Sie Kündigung, Umschlag oder Zustellnachweis, Vertrag und spätere Schreiben bereit. Wer hat unterschrieben? Wann konnten Sie das Schreiben erstmals zur Kenntnis nehmen?',
    route: 'Eine Klage gegen die Kündigung gehört zum Arbeitsgericht. Für die Arbeitsuchendmeldung ist die Agentur für Arbeit zuständig. Beide Wege haben einen eigenen Auslöser.',
    timing: [
      ['dismiss', 'Für eine Klage gegen eine schriftliche Kündigung gelten grundsätzlich drei Wochen ab Zugang. Ist eine behördliche Zustimmung erforderlich, prüfen Sie den besonderen Fristbeginn in § 4 Satz 4. Bei möglicherweise versäumter Frist sofort auch § 5 prüfen lassen. Eine Rückfrage im Betrieb wahrt die Klagefrist nicht.'],
      ['jobseek', 'Arbeitsuchendmeldung grundsätzlich spätestens drei Monate vor dem Ende. Erfahren Sie weniger als drei Monate vorher vom Endtermin, gilt grundsätzlich eine Frist von drei Tagen ab Kenntnis. Das gilt auch bei einer Klage. § 38 Abs. 1 enthält eine Ausnahme für betriebliche Ausbildungsverhältnisse.'],
      ['unemployed', 'Für Arbeitslosengeld ist die Arbeitslosmeldung ein eigener Schritt. Die Agentur empfiehlt, sie spätestens am ersten Tag der Arbeitslosigkeit vorzunehmen.']
    ],
    prompts: ['Zugang der schriftlichen Kündigung', 'Kenntnis vom Endtermin', 'Vorgesehenes Ende der Beschäftigung'],
    request: 'Welche Fristen laufen ab welchem Ereignis, und welches Arbeitsgericht kommt für mich in Betracht?'
  },
  fixed: {
    title: 'Befristeter Vertrag endet',
    pattern: /befrist(?:et|ung)|entfristung/i, sources: ['fixed', 'jobseek', 'unemployed'],
    evidence: 'Vergleichen Sie die Befristungsabrede und alle Verlängerungen. Notieren Sie das vereinbarte Ende. Haben Sie danach weitergearbeitet oder eine weitere schriftliche Erklärung erhalten?',
    route: 'Für die gerichtliche Prüfung der Befristung ist das Arbeitsgericht zuständig. Prüfen Sie parallel die Meldungen bei der Agentur für Arbeit.',
    timing: [
      ['fixed', 'Wer die Befristung angreifen will, hat grundsätzlich drei Wochen ab dem vereinbarten Vertragsende für die Klage. Bei Fortsetzung nach diesem Ende nennt § 17 Satz 3 einen anderen Auslöser, den Zugang der schriftlichen Erklärung des Arbeitgebers.'],
      ['jobseek', 'Arbeitsuchendmeldung grundsätzlich spätestens drei Monate vor dem Ende oder, bei späterer Kenntnis weniger als drei Monate vorher, innerhalb von drei Tagen ab Kenntnis. Prüfen Sie die Ausnahme zur betrieblichen Ausbildung.'],
      ['unemployed', 'Bei anschließender Arbeitslosigkeit die eigene Arbeitslosmeldung spätestens zum ersten Tag prüfen.']
    ],
    prompts: ['Vereinbartes Ende', 'Kenntnis vom Endtermin', 'Weiterarbeit und gegebenenfalls Zugang einer späteren Erklärung'],
    request: 'Welches Ereignis zählt für die Befristung und muss ich mich bereits bei der Agentur melden?'
  },
  contract: {
    title: 'Arbeitsvertrag oder Status',
    pattern: /arbeitsvertrag|vertragsklausel|weisungsgebunden|scheinselbst/i, sources: ['contract'],
    evidence: 'Vergleichen Sie Klausel, Nachträge und tatsächliche Praxis. Wer bestimmt Zeit, Ort und Ablauf? Markieren Sie die Stelle, die Sie erklärt haben möchten.',
    route: 'Für eine Vertragsfrage kommen eine Rückfrage beim Vertragspartner oder eine Beratung durch die Gewerkschaft in Betracht. Bei streitigem Status zuerst die tatsächliche Durchführung klären.',
    timing: [['contract', '§ 611a beschreibt die Prüfung des Arbeitsverhältnisses. Eine persönliche Antwort- oder Ausschlussfrist lässt sich daraus allein nicht ableiten. Suchen Sie nach Daten und Fristklauseln in Ihren Unterlagen.']],
    prompts: ['Zeitraum oder Datum der Vertragsänderung'], request: 'Bitte erläutern Sie, wie die folgende Vertragsregel auf meine Tätigkeit angewendet wird.'
  },
  overtime: {
    title: 'Überstunden oder fehlender Lohn',
    pattern: /überstunden|mehrarbeit|zeitkonto|stundenzettel|lohnabrechnung/i, sources: ['hours', 'pay'],
    evidence: 'Legen Sie für jede Schicht Beginn, Ende und Pausen neben Dienstplan, Abrechnung und Nachrichten. Wer ordnete die Mehrarbeit an, wusste davon oder billigte sie später?',
    route: 'Vergleichen Sie Zeitkonto und Abrechnung. Eine nachvollziehbare Aufstellung hilft bei einer Rückfrage an die Lohnbuchhaltung oder bei der Gewerkschaft.',
    timing: [['hours', '§ 3 ArbZG regelt die werktägliche Arbeitszeit und deren Ausgleich.'], ['pay', 'Bei einer Vergütungsfrage sind geleistete Stunden und ihre Veranlassung durch den Arbeitgeber gesondert zu prüfen. Suchen Sie im Arbeits- oder Tarifvertrag nach möglichen Ausschlussfristen und lassen Sie deren Geltung prüfen.']],
    prompts: ['Abrechnungszeitraum und gegebenenfalls Frist aus dem Vertrag'], request: 'Bitte teilen Sie mir mit, wie die aufgeführten Arbeitszeiten für diesen Zeitraum verbucht und abgerechnet wurden.'
  },
  bullying: {
    title: 'Mobbing, Benachteiligung oder Konflikt',
    pattern: /mobbing|schikan|diskriminier|benachteilig|herabwürdig/i, sources: ['complaint', 'grounds', 'agg', 'aggTime', 'aggCourt'],
    evidence: 'Notieren Sie konkrete Vorfälle mit Datum, Wortlaut und möglichen Zeugen. Halten Sie eigene Beobachtungen und Vermutungen auseinander. Prüfen Sie, ob ein in § 1 AGG genanntes Merkmal eine Rolle spielen könnte.',
    route: 'Als Anlaufstellen kommen je nach Situation eine Vertrauensperson, der Betriebsrat, die betriebliche Beschwerdestelle oder die Gewerkschaft infrage. Sie wählen, wem Sie Ihre Notizen zeigen.',
    timing: [
      ['complaint', '§ 84 BetrVG beschreibt die betriebliche Beschwerde in seinem Anwendungsbereich.'],
      ['agg', 'Bei einem Bezug zu einem geschützten Merkmal kommt zusätzlich die Beschwerde nach § 13 AGG in Betracht.'],
      ['aggTime', 'Nur wenn der Sachverhalt einen Anspruch nach § 15 Abs. 1 oder 2 AGG begründen kann, muss dieser grundsätzlich binnen zwei Monaten schriftlich geltend gemacht werden. Die Frist beginnt je nach Fall mit Zugang der Ablehnung oder Kenntnis der Benachteiligung; tarifliche Abweichungen sind möglich. Eine interne Beschwerde wahrt diese Frist nicht automatisch. Diese AGG-Frist gilt nicht für jeden allgemeinen Teamkonflikt oder jedes als Mobbing bezeichnete Verhalten.'],
      ['aggCourt', 'Für eine Klage auf Entschädigung nach § 15 AGG gilt grundsätzlich eine weitere Frist von drei Monaten ab schriftlicher Geltendmachung. Das ist keine allgemeine Klagefrist für alle Konflikte am Arbeitsplatz.']
    ],
    prompts: ['Vorfall und Kenntnis', 'Etwaige schriftliche Geltendmachung'], request: 'Ich möchte die folgenden Vorfälle vertraulich besprechen. Welche Möglichkeiten stehen mir offen und welche Fristen sind zu prüfen?'
  },
  recognition: {
    title: 'Anerkennung eines Berufsabschlusses',
    pattern: /anerkennung|berufsqualifikation|ausländische[rns]? (?:berufs)?abschluss/i, sources: ['finder', 'proof'],
    evidence: 'Halten Sie Zielberuf, vorgesehenen Arbeitsort, Abschluss und die genaue Anforderung der Stelle fest. Vergleichen Sie Zeugnisse, Ausbildungsinhalte und vorhandene Übersetzungen mit der Liste für Ihren Beruf.',
    route: 'Nutzen Sie den Anerkennungs-Finder für Zielberuf und Arbeitsort. Klären Sie bei der dort genannten Stelle, welche Unterlagen in welcher Form verlangt werden.',
    timing: [['proof', 'Eine Aufforderung zur Ergänzung kann eine eigene Frist setzen. § 5 BQFG nennt Unterlagen für Verfahren in seinem Anwendungsbereich. Prüfen Sie die berufs- und landesspezifische Grundlage. Bei einem Bescheid zusätzlich die Rechtsbehelfsbelehrung lesen.']],
    prompts: ['Frist für Ergänzungen oder Wortlaut der Rechtsbehelfsbelehrung'], request: 'Bitte bestätigen Sie mir, welche Unterlagen für meinen Zielberuf noch fehlen, in welcher Form Sie diese benötigen und bis wann.'
  },
  benefits: {
    title: 'Arbeitslosengeld oder Post vom Jobcenter',
    pattern: /arbeitslosengeld|jobcenter|leistungsbescheid|anwartschaft/i, sources: ['alg', 'jobseek', 'unemployed', 'objection'],
    evidence: 'Welcher Träger schreibt über welche Leistung? Suchen Sie Entscheidung, Berechnungszeitraum, Begründung und Rechtsbehelfsbelehrung. Halten Sie Bescheid, Nachweise und Empfangsdatum bereit.',
    route: 'Für einen Leistungsbescheid führt BLUE BENEFITS / SOCIAL durch die dort genannte Leistung, Stelle und Rechtsbehelfsbelehrung. Ihre Eingaben bleiben hier.',
    timing: [['objection', 'Wenn gegen einen sozialrechtlichen Bescheid Widerspruch vorgesehen ist, gilt grundsätzlich ein Monat ab Bekanntgabe im Inland oder drei Monate bei Bekanntgabe im Ausland. Beim Widerspruchsbescheid die eigene Klagebelehrung prüfen. Bei einer Unterlagenanforderung das ausdrücklich genannte Antwortdatum lesen.']],
    prompts: ['Bekanntgabe des Bescheids', 'Frist und Empfänger laut Belehrung'], request: 'Bitte erläutern Sie mir die folgende Anforderung zu meinem Leistungsfall und welche Nachweise Sie noch benötigen.'
  },
  open: {
    title: 'Mehrere Themen oder noch unklar', sources: [],
    evidence: 'Markieren Sie Absender, Anliegen und die Passage, die Sie nicht einordnen können. Prüfen Sie getrennt, ob mehrere Schreiben oder Fristen vorliegen.',
    route: 'Klären Sie Land, Status und zuständige Stelle mit einer örtlichen Beratung. Halten Sie das Original und Ihre offenen Fragen bereit.',
    timing: [], prompts: ['Wortlaut zu Terminen und zuständiger Stelle'], request: 'Welche Stelle ist für meinen Fall zuständig, und welche Fristen muss ich zuerst klären?'
  }
};

const workExamples = {
  dismissal: ['Kündigung im Briefkasten', 'Mein Arbeitgeber schreibt: „Hiermit kündigen wir Ihr Arbeitsverhältnis zum Monatsende.“ Das Schreiben lag heute im Briefkasten. Was muss ich zuerst prüfen?', 'employer', 'employee'],
  fixed: ['Befristeter Vertrag läuft aus', 'Mein befristeter Vertrag endet laut Vereinbarung Ende des Monats. In der nächsten Woche stehe ich weiter im Dienstplan.', 'employer', 'employee'],
  contract: ['Vertrag und tatsächliche Tätigkeit', 'Im Vertrag stehe ich als selbstständig. Der Betrieb gibt mir Arbeitszeiten und Arbeitsort vor. Wie kann ich meinen Arbeitsvertrag oder Status prüfen?', 'employer', 'self'],
  overtime: ['Stunden auf der Abrechnung fehlen', 'Meine Lohnabrechnung weist vier Überstunden aus. In meinem Schichtplan stehen acht. Für zwei Schichten habe ich die Anweisung der Teamleitung.', 'employer', 'employee'],
  bullying: ['Vorfälle im Team dokumentieren', 'Eine Führungskraft macht mich vor anderen wiederholt lächerlich. Ich befürchte Mobbing und habe mir zwei Vorfälle mit Datum notiert.', 'employer', 'employee'],
  recognition: ['Kammer fordert Nachweise', 'Die Kammer bittet für die Anerkennung meines Berufsabschlusses um eine Übersicht der Ausbildungsinhalte. Welche Unterlagen soll ich einreichen?', 'chamber', 'seeker'],
  benefits: ['Bescheid über Arbeitslosengeld', 'Die Agentur für Arbeit hat meinen Antrag auf Arbeitslosengeld abgelehnt. Im Bescheid fehlt mir die Erklärung für zwei Versicherungszeiten.', 'agency', 'seeker']
};
const examples = Object.fromEntries(Object.entries(workExamples).map(([id, [title, text]]) =>
  [id, {title, text, context: 'Fiktives Beispiel aus Deutschland.'}]));
examples.custom = {title: 'Eigenen Text einfügen oder öffnen', context: 'Sie prüfen einen selbst gewählten Auszug. Gleichen Sie alle Angaben mit dem Original ab.'};

const countries = {de:'Deutschland', at:'Österreich', cross:'Grenzüberschreitend oder unklar', other:'Anderes Land'};
const statuses = {employee:'Beschäftigt oder vor Kurzem ausgeschieden', seeker:'Arbeitsuchend oder arbeitslos', self:'Selbstständig oder Status streitig', trainee:'In Ausbildung', unknown:'Anderer Status oder offen'};
const offices = {employer:'Arbeitgeber oder Auftraggeber', agency:'Agentur für Arbeit', job:'Jobcenter', chamber:'Kammer oder Anerkennungsstelle', other:'Andere Stelle oder offen'};
const evidenceLevels = {matches:'Ich habe die Passage und einen Beleg gefunden', partial:'Ein Teil ist belegt', open:'Beleg fehlt oder Angaben widersprechen sich'};
const versions = {yes:'Fassung und Anwendungsbereich abgeglichen', open:'Zeitliche oder sachliche Geltung offen'};
const timings = {marked:'Auslöser, Frist und Empfänger im Original geprüft', missing:'Datum, Frist oder Empfänger noch unklar'};
const actions = {check:'Nur die Checkliste abschließen', advice:'Fragen für eine Beratung vorbereiten', inquiry:'Eine sachliche Rückfrage entwerfen'};
const titles = ['Welchen Fall möchten Sie prüfen?', 'Welche Quellen passen?', 'Was können Sie belegen?', 'Welche Fristen laufen?', 'Was möchten Sie tun?', 'Stimmen Ihre Angaben?'];
const stageFields = [
  ['country','topic','status','office'], ['version'], ['evidence','fact','gap'],
  ['timing','dates','destination'], ['action'], ['draft']
];

function renderWork(ui) {
  const {step, answers: a} = ui.state;
  const {el, byId, next} = ui;
  const body = byId('body');
  const p = (value, cls) => body.append(el('p', value, cls));
  function link(label, url, external = true) {
    const node = el('a', label);
    node.href = url;
    if (external) { node.target = '_blank'; node.rel = 'noopener noreferrer'; }
    return node;
  }
  function select(key, label, options) {
    ui.select(body, key, label, Object.entries(options), () => {
      for (const later of stageFields.slice(step + 1).flat()) delete a[later];
      ui.show();
      byId('choice-' + key).focus();
    });
  }
  function note(key, label) {
    const caption = el('label', label);
    const input = el('textarea');
    caption.htmlFor = input.id = 'work-' + key;
    input.rows = 2; input.maxLength = 2000; input.autocomplete = 'off'; input.spellcheck = false;
    input.value = a[key] || '';
    input.oninput = () => { a[key] = input.value; delete a.draft; };
    body.append(caption, input);
  }
  const input = ui.text();
  const candidates = Object.entries(workTopics).filter(([, t]) => t.pattern?.test(input)).map(([id]) => id);
  const preset = workExamples[ui.sample.value];
  if (step === 0 && !Object.hasOwn(a,'country') && preset) {
    Object.assign(a, {country:'de', office:preset[2], status:preset[3], topic:ui.sample.value});
  } else if (step === 0 && !Object.hasOwn(a,'topic') && candidates.length === 1) a.topic = candidates[0];

  const topic = workTopics[a.topic] || workTopics.open;
  const inDE = a.country === 'de';
  const employerTopic = ['dismissal','fixed','contract','overtime','bullying'].includes(a.topic);
  const employeeUnclear = ['dismissal','fixed','overtime','bullying'].includes(a.topic) && ['self','unknown','trainee'].includes(a.status);
  const wrongOffice = (employerTopic && a.office !== 'employer') ||
    (a.topic === 'benefits' && !['agency','job'].includes(a.office)) ||
    (a.topic === 'recognition' && a.office !== 'chamber');
  const active = inDE && a.topic && a.topic !== 'open' && !employeeUnclear && !wrongOffice;
  const view = active ? topic : workTopics.open;
  const applicableSources = active && a.topic === 'benefits' && a.office === 'job' ? ['jobcenter','objection'] : view.sources;
  const sourceIds = new Set(applicableSources);
  if (inDE) sourceIds.add('mobile');
  if (inDE && employeeUnclear) sourceIds.add('contract');
  if (a.country === 'at') sourceIds.add('austria');
  function sourceLink(id) {
    sourceIds.add(id);
    return link(workSources[id].label, workSources[id].url);
  }
  const gate = (...keys) => { next.disabled = keys.some(key => !a[key]); };
  const last = step >= 5;
  byId('progress').textContent = step < 6 ? 'Schritt ' + (step + 1) + ' von 6' : 'Prüfung abgeschlossen';

  if (step === 0) {
    p(candidates.length ? 'Im Text gefunden: ' + candidates.map(key => workTopics[key].title).join(' · ') + '. Sie können die Auswahl ändern.' : 'Wählen Sie das Thema selbst. Wenn Angaben fehlen, wählen Sie „offen“.', 'muted');
    select('country','In welchem Land spielt der Fall?', countries);
    select('topic','Welches Anliegen möchten Sie zuerst klären?', Object.fromEntries(Object.entries(workTopics).map(([k,t]) => [k,t.title])));
    select('status','Welche berufliche Situation trifft am ehesten zu?', statuses);
    select('office','Mit wem haben Sie in dieser Sache zu tun?', offices);
    if (!input) p('Fügen Sie oben eine kurze Schilderung ein oder wählen Sie ein Beispiel.');
    gate('country','topic','status','office');
    if (!input) next.disabled = true;
  } else if (step === 1) {
    if (active) {
      p('Lesen Sie die für Ihre Auswahl vorgeschlagenen Stellen. Für welchen Zeitraum und welche Personengruppe gilt die Regel?');
      const list = el('ul');
      for (const id of applicableSources) { const item = el('li'); item.append(sourceLink(id)); list.append(item); }
      body.append(list);
    } else {
      p(inDE ? 'Die Zuordnung ist offen. Klären Sie Status, Gegenüber und Thema, bevor Sie eine arbeitsrechtliche Frist übernehmen.' : 'Für diese Auswahl gibt es hier keine geprüfte nationale Fallzuordnung. Sammeln Sie die Fakten für eine örtliche Beratung.', 'caution');
    }
    select('version','Welche Prüfung konnten Sie vornehmen?', versions);
    gate('version');
  } else if (step === 2) {
    p(view.evidence);
    note('fact','Belegter Wortlaut oder beobachteter Vorgang (freiwillig)');
    note('gap','Was fehlt oder ist strittig? (freiwillig)');
    select('evidence','Wie vollständig ist Ihr Nachweis?', evidenceLevels);
    gate('evidence');
  } else if (step === 3) {
    p(view.route);
    for (const [id,rule] of view.timing) {
      const row = el('p', rule + ' ');
      row.append(sourceLink(id)); body.append(row);
    }
    if (!active) p('Die örtlich geltende Frist ist offen. Bei einer kurzfristigen Aufforderung die genannte Stelle oder eine qualifizierte Beratung möglichst sofort kontaktieren.', 'caution');
    note('dates', view.prompts.join(' · ') + ' (freiwillig, getrennt notieren)');
    note('destination','Empfänger, geforderte Form und nötige Anlagen (freiwillig)');
    select('timing','Wie weit sind Sie mit der Fristprüfung?', timings);
    gate('timing');
  } else if (step === 4) {
    p(view.route);
    p(view.evidence);
    if (inDE && a.topic === 'benefits') body.append(link('Leistungsbescheid in BLUE BENEFITS / SOCIAL prüfen', '../benefits/'));
    if (inDE && a.topic === 'recognition') body.append(sourceLink('finder'));
    if (inDE) {
      const options = el('ul');
      for (const id of ['union','mobile','migration','consumer']) {
        const li = el('li'); li.append(sourceLink(id)); options.append(li);
      }
      body.append(options);
    }
    if (a.country === 'at') body.append(sourceLink('austria'));
    select('action','Was möchten Sie nach der abschließenden Prüfung erhalten?',
      active && ['contract','overtime','recognition','benefits'].includes(a.topic) ? actions : {check:actions.check, advice:actions.advice});
    p('Eine Rückfrage oder Beratungsanfrage wahrt für sich genommen keine Klage- oder Widerspruchsfrist.', 'caution');
    gate('action');
  } else if (last) {
    const summary = [
      ['Fall', [countries[a.country], statuses[a.status], offices[a.office], topic.title].join(' · ')],
      ['Quellenprüfung', versions[a.version]], ['Beleglage', evidenceLevels[a.evidence]],
      ['Eigene Feststellung', a.fact || 'offen'], ['Fehlender Nachweis', a.gap || 'offen'],
      ['Fristprüfung', timings[a.timing]], ['Termine und Auslöser', a.dates || 'offen'],
      ['Empfänger, Form und Anlagen', a.destination || 'offen'], ['Ihre Auswahl', actions[a.action]]
    ];
    const dl = el('dl');
    for (const [key,value] of summary) dl.append(el('dt',key), el('dd',value));
    body.append(dl);
    if (step === 5) next.textContent = a.action === 'check' ? 'Checkliste bestätigen' : 'Angaben bestätigen und Entwurf erstellen';
    else {
      next.hidden = true;
      if (a.action === 'check') p('Ihre Checkliste ist fertig.', 'result');
      else {
        const caption = el('label','Ihr bearbeitbarer Entwurf');
        const draft = el('textarea');
        caption.htmlFor = draft.id = 'draft'; draft.rows = 12; draft.autocomplete = 'off'; draft.spellcheck = false;
        const isInquiry = a.action === 'inquiry';
        const question = isInquiry ? topic.request : 'Können Sie mit mir die zuständige Stelle, mögliche Fristen und den nächsten Schritt klären?';
        draft.value = a.draft ?? [
          isInquiry ? 'Betreff: Rückfrage zu ' + topic.title : 'Betreff: Bitte um Beratung – ' + topic.title,
          'Guten Tag,', question, 'Sachverhalt: ' + (a.fact || '[eigene Beobachtung oder Briefstelle]'),
          'Offene Frage: ' + (a.gap || '[bitte ergänzen]'), 'Termine: ' + (a.dates || '[noch zu prüfen]'),
          'Vorhandene Unterlagen: [Belege auswählen]', 'Mit freundlichen Grüßen\n[Name]'
        ].join('\n\n');
        draft.oninput = () => { a.draft = draft.value; };
        body.append(caption, draft);
        p('Prüfen und bearbeiten Sie den Text. Sie entscheiden selbst über eine Verwendung.', 'muted');
      }
    }
  }
  if (inDE && candidates.includes('dismissal') && a.topic !== 'dismissal') {
    const notice = el('p', 'Ihr Text erwähnt auch eine mögliche Kündigung. Prüfen Sie den Zugang und die Klagefrist separat. ', 'caution');
    notice.append(sourceLink('dismiss')); body.append(notice);
  }
  if (last && active) {
    p(view.evidence);
    p(view.route);
    for (const [id, rule] of view.timing) {
      const row = el('p', rule + ' '); row.append(sourceLink(id)); body.append(row);
    }
  }
  if (step > 0 && inDE && candidates.length > 1) p('Mehrere Themen im Text: Prüfen Sie jedes weitere Anliegen mit seiner eigenen Frist.', 'caution');
  const status = !active ? 'Fallzuordnung offen.' : 'Quellenwortlaut belegt. Die Anwendung auf Ihren Fall ist vorläufig.';
  p(status + (last ? ' Offen bleiben insbesondere Vollständigkeit, Ausnahmen und der persönliche letzte Tag. Über „Zurück“ können Sie jede Angabe ändern.' : ' Fehlende Angaben können Sie als offen markieren.'), 'muted');
  if (sourceIds.size) ui.sources(...sourceIds);
  else p('Quellenlage: Für dieses Land ist hier noch kein einschlägiger Beleg hinterlegt.', 'muted');
  return titles[step] || 'Ihre geprüften Unterlagen';
}

mountReview({
  choose:'Bitte auswählen', continueLabel:'Angaben bestätigen und weiter', sourceLabel:'Quellen, Prüfdatum und Belegstellen',
  excerptLabel:'Zitierter Ausschnitt und SHA-256', checked:'Geprüft am', empty:'Hier erscheint Ihr Auszug.',
  invalidFile:'Bitte eine .txt-Datei mit höchstens 64 KiB wählen oder den Text einfügen.',
  fileRead:'Text lokal in diesem Tab geöffnet.', examples, render:renderWork
}, workSources);
