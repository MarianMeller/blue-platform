const programs = {
  basic: 'Grundsicherung für Arbeitsuchende (auch Bürgergeld / ALG II)',
  alg: 'Arbeitslosengeld (ALG I)',
  rent: 'Wohngeld',
  family: 'Kindergeld',
  other: 'Andere Leistung oder noch unklar'
};
const offices = {
  job: 'Jobcenter', agency: 'Agentur für Arbeit', housing: 'Wohngeldbehörde der Stadt oder des Kreises',
  family: 'Familienkasse', other: 'Andere Stelle oder noch unklar'
};
const kinds = {
  denial: 'Antrag abgelehnt', reduction: 'Weniger bewilligt', stop: 'Zahlung eingestellt oder Leistung entzogen',
  request: 'Unterlagen angefordert', hearing: 'Anhörung vor einer Entscheidung',
  reviewed: 'Widerspruchsbescheid oder Einspruchsentscheidung', other: 'Mehrere Anliegen oder noch unklar'
};
const stages = ['Wer schreibt und worum geht es?', 'Welche Vorschrift passt?', 'Wie begründet das Amt sein Schreiben?',
  'Wo steht die Frist?', 'Was möchten Sie vorbereiten?', 'Stimmen die Angaben?'];
const fields = [
  ['country','program','office','kind'], ['basis','land','period','version'], ['evidence','reason','missing'],
  ['instruction','delivery','place','received','deadline','recipient'], ['action'], ['draft']
];
const samples = {
  request: {
    title: 'Jobcenter · Einkommensnachweis fehlt',
    text: 'Jobcenter Musterstadt\nGrundsicherungsgeld · Bitte um Mitwirkung\nFür die Prüfung Ihres Antrags fehlt uns der Einkommensnachweis für November. Bitte reichen Sie eine Kopie bis zum 18.12.2026 beim Jobcenter Musterstadt ein. Über Ihren Antrag entscheiden wir anschließend.'
  },
  alg: {
    title: 'Agentur für Arbeit · Arbeitslosengeld abgelehnt',
    text: 'Agentur für Arbeit Musterstadt\nBescheid über Arbeitslosengeld\nWir lehnen Ihren Antrag ab, weil nach unseren Unterlagen die Anwartschaftszeit nicht erfüllt ist. Die berücksichtigten Zeiten stehen in der Anlage.\nRechtsbehelfsbelehrung (Auszug): Gegen diesen Bescheid können Sie Widerspruch bei der Agentur für Arbeit Musterstadt einlegen.'
  },
  housing: {
    title: 'Wohngeldbehörde · Geringerer Mietzuschuss',
    text: 'Wohngeldbehörde Musterstadt, Bayern\nWohngeldbescheid\nWir bewilligen einen geringeren Mietzuschuss als bisher. Der Berechnung haben wir das geänderte Haushaltseinkommen zugrunde gelegt.\nRechtsbehelfsbelehrung (Auszug): Sie können Widerspruch einlegen oder unmittelbar Klage beim Verwaltungsgericht erheben.'
  },
  family: {
    title: 'Familienkasse · Kindergeld nach dem EStG',
    text: 'Familienkasse Musterregion\nBescheid über Kindergeld nach dem EStG\nWir lehnen Ihren Antrag ab. Aus den Unterlagen geht nicht hervor, in welchen Monaten sich Ihr volljähriges Kind in Ausbildung befand.\nRechtsbehelfsbelehrung (Auszug): Gegen diesen Bescheid können Sie Einspruch bei der Familienkasse einlegen.'
  },
  court: {
    title: 'Jobcenter · Antwort auf einen Widerspruch',
    text: 'Jobcenter Musterstadt\nWiderspruchsbescheid zum Bürgergeld\nIhr Widerspruch gegen unseren Bescheid für Mai 2026 wird zurückgewiesen. Die berücksichtigten Einnahmen stehen in der Anlage.\nRechtsbehelfsbelehrung (Auszug): Gegen diesen Bescheid können Sie Klage beim Sozialgericht erheben.'
  }
};
for (const sample of Object.values(samples)) sample.context = 'Erfundenes Beispiel aus Deutschland. Daten und Behörden im Beispiel gehören zu keinem echten Fall.';
samples.custom = {title:'Eigenen anonymisierten Text verwenden', context:'Grundlage ist nur Ihr Auszug. Prüfen Sie auch die übrigen Seiten im Original.'};

const programPatterns = {
  basic: /grundsicherungsgeld|bürgergeld|arbeitslosengeld\s*(?:II|2)\b|\balg\s*(?:II|2)\b|grundsicherung für arbeitsuchende|\bsgb\s*(?:II|2)\b/i,
  alg: /arbeitslosengeld(?!\s*(?:II|2)\b)|\balg\s*(?:I|1)\b|\bsgb\s*(?:III|3)\b/i,
  rent: /wohngeld|mietzuschuss|lastenzuschuss/i, family: /\bkindergeld(?:bescheid|festsetzung)?\b/i
};
const officePatterns = {job:/jobcenter/i, agency:/agentur für arbeit/i, housing:/wohngeld(?:stelle|behörde|amt)/i, family:/familienkasse/i};
const kindPatterns = {
  reviewed: /\b(?:widerspruchsbescheid|einspruchsentscheidung)\b/i,
  hearing: /\banhörung\b|gelegenheit zur stellungnahme/i,
  request: /bitte um mitwirkung|bitte reichen sie|aufforderung zur mitwirkung|bitte um unterlagen/i,
  denial: /wir lehnen.{0,80}\bab\b|(?:antrag|leistung).{0,55}(?:abgelehnt|versagt)|ablehnungsbescheid/i,
  reduction: /geringere[nrs]?|teilbewilligung|herabsetzung|(?:leistung|zahlung).{0,50}(?:gekürzt|gemindert)/i,
  stop: /einstellungsbescheid|(?:zahlung|leistung).{0,60}(?:eingestellt|entzogen|aufgehoben)/i
};
function matches(text, patterns) {
  return Object.keys(patterns).filter(key => patterns[key].test(text));
}
const requiredOffice = {basic:'job', alg:'agency', rent:'housing', family:'family'};
const infoSources = {
  basic:['sgb2','name','old','policy','forms'], alg:['sgb3','qualifying','algGuide','forms'],
  rent:['rent','housingGuide','vwgo'], family:['family','familyForms'], other:['advice']
};
const comparisons = {
  basic:'Bei einer Einkommensfrage: Welches Einkommen rechnet das Jobcenter für welchen Monat an? Vergleichen Sie Begründung und Berechnungsbogen mit dem Nachweis. Bei einem anderen Grund suchen Sie den ausdrücklich genannten Paragrafen.',
  alg:'Welche Voraussetzung nennt die Agentur? Bei fehlender Anwartschaftszeit vergleichen Sie die anerkannten Versicherungszeiten mit Ihren Unterlagen. Prüfen Sie auch, wann Sie sich arbeitslos gemeldet haben.',
  rent:'Vergleichen Sie die Zahl der Haushaltsmitglieder, die berücksichtigte Miete oder Belastung und das Gesamteinkommen mit dem Berechnungsbogen. Welche Position erklärt die Änderung?',
  family:'Für welches Kind und welche Monate entscheidet die Familienkasse? Suchen Sie die strittige Voraussetzung und den verlangten Nachweis. Halten Sie unterschiedliche Zeiträume getrennt.',
  other:'Suchen Sie die Bezeichnung der Leistung, die Begründung und die im Schreiben genannte Vorschrift.'
};
const basisOptions = {tax:'Einkommensteuergesetz (EStG)', social:'Bundeskindergeldgesetz (BKGG)', unknown:'Nicht eindeutig angegeben'};
const landOptions = {by:'Bayern', other:'Anderes Bundesland', unknown:'Noch ungeklärt'};
const versionOptions = {yes:'Fassung für den Zeitraum geprüft', open:'Fassung oder Zeitraum noch offen'};
const evidenceOptions = {matches:'Ich kann die Begründung im Schreiben belegen', differs:'Wortlaut oder Nachweise weichen voneinander ab', open:'Begründung oder Nachweise fehlen'};
const instructions = {w:'Widerspruch', e:'Einspruch', k:'Klage', both:'Widerspruch oder unmittelbar Klage',
  reply:'Unterlagen oder Stellungnahme erbeten', unclear:'Fehlt, erscheint fehlerhaft oder ist unklar'};
const places = {inland:'In Deutschland', abroad:'Im Ausland', unknown:'Noch unklar'};
const deliveries = {post:'Brief', formal:'Förmliche Zustellung', digital:'Elektronisch / Portal', unknown:'Noch unklar'};
const actions = {w:'Widerspruch entwerfen',e:'Einspruch entwerfen',reply:'Antwort auf die Anforderung entwerfen',
  hearing:'Stellungnahme zur Anhörung vorbereiten',advice:'Fragen für die Beratung sammeln',check:'Mit der Checkliste abschließen'};

function localHints(text) {
  const notice = text.split(/rechtsbehelfsbelehrung[^:\n]{0,20}[:\n]/i)[1]?.split(/\n\s*\n/)[0] || '';
  const remedies = matches(notice,{w:/\bwiderspruch\b/i,e:/\beinspruch\b/i,k:/\bklage\b/i});
  return {remedies,program:matches(text,programPatterns),office:matches(text.split('\n').slice(0,2).join('\n'),officePatterns),
    kind:matches(text,kindPatterns),basis:matches(text,{tax:/\bEStG\b|Einkommensteuergesetz/i,social:/\bBKGG\b|Bundeskindergeldgesetz/i})};
}
function conflict(a, hints) {
  if (a.country !== 'de' || !requiredOffice[a.program] || requiredOffice[a.program] !== a.office || a.kind === 'other') return true;
  return ['program','office','kind','basis'].some(key => {
    if (key === 'basis' && a.program !== 'family') return false;
    const found = hints[key];
    return found.length > 1 || (found.length === 1 && a[key] && a[key] !== found[0]);
  });
}
function determineRoute(a, hints) {
  if (conflict(a, hints)) return 'open';
  const options = hints.remedies;
  if (options.length) {
    if (['hearing','request'].includes(a.kind)) return 'open';
    if (a.instruction === 'both' && !(options.includes('k') && options.includes('w'))) return 'open';
    if (a.instruction !== 'both' && !options.includes(a.instruction)) return 'open';
    if (options.length > 1 && !(a.program === 'rent' && a.land === 'by' && options.length === 2 && options.includes('w') && options.includes('k'))) return 'open';
  }
  if (['request','hearing'].includes(a.kind)) return a.instruction === 'reply' ? a.kind : 'open';
  if (a.program === 'family' && !['tax','social'].includes(a.basis)) return 'open';
  if (a.kind === 'reviewed') return a.instruction === 'k' ? 'court' : 'open';
  if (a.program === 'rent') {
    if (a.land !== 'by') return 'region';
    if (a.instruction === 'k') return 'court';
    return ['w','both'].includes(a.instruction) ? 'w' : 'open';
  }
  const expected = a.program === 'family' && a.basis === 'tax' ? 'e' : 'w';
  return a.instruction === expected ? expected : 'open';
}
function procedure(a) {
  if (a.country !== 'de' || a.program === 'other') return ['advice'];
  if (a.program === 'rent') return ['vwgo','adminCourt',...(a.land === 'by' ? ['by'] : [])];
  if (a.program === 'family' && a.basis !== 'social') return a.basis === 'tax' ? ['family','ao','aoInfo','taxCourt'] : ['family'];
  return ['sgg','sggInfo','socCourt'];
}
function timingText(a) {
  if (a.program === 'rent' && a.kind === 'reviewed') return 'Nach einem Wohngeld-Widerspruchsbescheid prüfen Sie die Klage beim genannten Verwaltungsgericht. § 74 VwGO nennt grundsätzlich einen Monat ab Zustellung des Widerspruchsbescheids.';
  if (a.program === 'rent') return a.land === 'by'
    ? 'In Bayern kann beim ersten Wohngeldbescheid ein Widerspruch oder unmittelbar eine Klage in Betracht kommen. Prüfen Sie beide Wege und deren Fristen in der Belehrung. Für einen Widerspruch nennt die Landesbehörde grundsätzlich einen Monat ab Bekanntgabe.'
    : 'Beim Wohngeld hängt der erste Rechtsweg auch vom Bundesland ab. Prüfen Sie die örtliche Belehrung, das dort genannte Gericht oder die Behörde und die Frist.';
  if (a.program === 'family' && a.basis === 'tax') return a.kind === 'reviewed'
    ? 'Nach einer Einspruchsentscheidung nennt § 47 FGO für die Klage grundsätzlich einen Monat ab Bekanntgabe. Prüfen Sie das genannte Finanzgericht.'
    : 'Nach § 355 AO beträgt die Einspruchsfrist grundsätzlich einen Monat ab Bekanntgabe. Bei unklarer oder fehlender Belehrung § 356 AO prüfen.';
  if (a.program === 'family' && a.basis !== 'social') return 'Lesen Sie die Rechtsgrundlage auf der ersten Seite und den Rechtsbehelf am Ende des Schreibens. Der Verfahrensweg ist noch offen.';
  return a.kind === 'reviewed'
    ? 'Beim Widerspruchsbescheid im Sozialrecht kommt eine Klage beim Sozialgericht in Betracht. § 87 SGG nennt grundsätzlich einen Monat bei Bekanntgabe im Inland und drei Monate bei Bekanntgabe im Ausland.'
    : 'Für den sozialrechtlichen Widerspruch gilt nach § 84 SGG grundsätzlich ein Monat ab Bekanntgabe im Inland, bei Bekanntgabe im Ausland drei Monate. Prüfen Sie die Belehrung und die zugelassene Form. § 66 SGG regelt Fälle mit fehlender oder fehlerhafter Belehrung.';
}
function availableActions(route) {
  const keys = {w:['w'],e:['e'],request:['reply'],hearing:['hearing']}[route] || [];
  return Object.fromEntries([...keys,'advice','check'].map(key => [key,actions[key]]));
}
function makeDraft(a) {
  if (a.action === 'advice') return ['Meine Fragen für die Sozialberatung', programs[a.program], kinds[a.kind],
    'Grund im Schreiben: ' + (a.reason || '[ergänzen]'), 'Offene Frage / Nachweis: ' + (a.missing || '[ergänzen]'),
    'Frist laut Brief: ' + (a.deadline || '[prüfen]'), 'Empfänger laut Brief: ' + (a.recipient || '[prüfen]')].join('\n');
  const remedy = a.action === 'e' ? 'Einspruch' : 'Widerspruch';
  const lines = {
    reply:['Antwort auf Ihre Bitte um Unterlagen','Sie bitten um [genaue Unterlage] für [Zeitraum]. [Was füge ich bei? Welche Unterlage fehlt noch?]'],
    hearing:['Stellungnahme zu Ihrer Anhörung','Zu den von Ihnen genannten Tatsachen möchte ich Folgendes erklären: [eigene Angaben und gegebenenfalls Nachweise].'],
    w:[remedy + ' gegen Ihren Bescheid','Hiermit lege ich Widerspruch gegen Ihren Bescheid vom [Datum] über [Leistung und betroffener Zeitraum] ein. Ich bitte um erneute Prüfung.'],
    e:[remedy + ' gegen Ihren Kindergeldbescheid','Hiermit lege ich Einspruch gegen Ihren Bescheid vom [Datum] über Kindergeld für [Zeitraum] ein. Ich bitte um erneute Prüfung.']
  }[a.action];
  return ['An ' + (a.recipient || '[zuständige Stelle aus dem Schreiben]'),'[Anschrift oder zugelassener Übermittlungsweg]',
    '', '[Ort und Datum]', lines[0] + ' · [Aktenzeichen]', '', 'Sehr geehrte Damen und Herren,', '',lines[1], '',
    '[Bei Bedarf: Begründung und beigefügte Nachweise einzeln benennen.]','', 'Mit freundlichen Grüßen','[Name, bei Briefversand Unterschrift]'].join('\n');
}

function renderBenefits(ui) {
  const {byId, state, sample, el, next, pack} = ui;
  const {step, answers:a} = state;
  const body = byId('body');
  const text = ui.text();
  const hints = localHints(text);
  function invalidate() {
    for (const group of fields.slice(step + 1)) for (const key of group) delete a[key];
  }
  function choose(key, label, options) {
    return ui.select(body,key,label,Object.entries(options),() => {
      invalidate();
      ui.show();
      byId('choice-' + key)?.focus();
    });
  }
  function note(key,label,type = 'text') {
    const title = el('label',label);
    const input = el('input');
    input.type = type; input.id = 'note-' + key; input.autocomplete = 'off'; input.spellcheck = false;
    input.maxLength = 400; input.value = a[key] || ''; title.htmlFor = input.id;
    input.oninput = () => { a[key] = input.value; invalidate(); };
    body.append(title,input);
  }
  const p = (message,cls) => body.append(el('p',message,cls));
  function list(lines) {
    const ul = el('ul');
    for (const line of lines) ul.append(el('li',line));
    body.append(ul);
  }
  function cite(ids) { ui.sources(...new Set(ids)); }
  function gate(...keys) { next.disabled = keys.some(key => !a[key]); }
  function help(id,label) {
    const link = el('a',label + ' ↗');
    link.href = benefitSources[id].url;
    link.target = '_blank'; link.rel = 'noopener noreferrer';
    const line = el('p'); line.append(link); body.append(line);
  }
  const local = a.country === 'de' && Object.hasOwn(requiredOffice,a.program);
  const laws = local ? [...infoSources[a.program]] : ['advice'];
  if (local && a.program === 'family' && ['tax','social'].includes(a.basis)) laws.unshift(a.basis);
  if (local && a.program === 'family' && a.basis === 'tax') laws.push('child');
  if (local && a.program === 'rent' && a.land === 'by') laws.push('by');
  const socialAdmin = local && (['basic','alg'].includes(a.program) || (a.program === 'family' && a.basis === 'social'));
  const paperSources = socialAdmin && a.kind === 'request' ? ['req'] : socialAdmin && a.kind === 'hearing' ? ['hear'] : [];
  if (local && a.program === 'family' && a.basis === 'tax' && a.kind === 'hearing') paperSources.push('taxHear');
  const timing = procedure(a);
  const route = determineRoute(a,hints);
  const problem = conflict(a,hints);
  const isReply = ['request','hearing'].includes(a.kind);
  byId('progress').textContent = step < 6 ? 'Schritt ' + (step + 1) + ' von 6' : 'Prüfung abgeschlossen';

  if (step === 0) {
    if (!text) {
      p('Wählen Sie einen Beispielbrief oder fügen Sie einen Auszug ein.','muted');
      next.disabled = true; cite(['advice']); return stages[step];
    }
    const suggestions = [];
    for (const [key, labels] of Object.entries({program:programs,office:offices,kind:kinds})) {
      if (hints[key].length === 1) {
        const candidate = hints[key][0];
        suggestions.push(labels[candidate]);
        if (!Object.hasOwn(a,key)) a[key] = candidate;
      }
    }
    if (!Object.hasOwn(a,'country') && sample.value !== 'custom') a.country = 'de';
    p(suggestions.length ? 'Hinweise aus dem Wortlaut: ' + suggestions.join(' · ') + '. Bitte mit dem Original abgleichen.' : 'Keine eindeutige Zuordnung im Auszug. Sie können „unklar“ wählen.','muted');
    choose('country','Zu welchem Land gehört die ausstellende Stelle?',{de:'Deutschland',other:'Anderes Land oder unklar'});
    choose('program','Welche Leistung steht im Brief?',programs);
    choose('office','Wer hat das Schreiben ausgestellt?',offices);
    choose('kind','Was teilt die Stelle mit?',kinds);
    p('Sicherheit der Zuordnung: vorläufig. Legen Sie bei mehreren Anliegen für jedes Schreiben eine eigene Prüfung an.','muted');
    gate('country','program','office','kind'); cite(['name','old','algGuide','family','housingGuide']);
  } else if (step === 1) {
    if (local && a.program === 'family') {
      if (!Object.hasOwn(a,'basis') && hints.basis.length === 1) a.basis = hints.basis[0];
      choose('basis','Welche Rechtsgrundlage nennt die Familienkasse?',basisOptions);
    }
    if (local && a.program === 'rent') choose('land','In welchem Bundesland sitzt die Wohngeldbehörde?',landOptions);
    if (local && a.program === 'basic') p('Bei älteren Schreiben kann dieselbe Leistungsfamilie als Bürgergeld oder Arbeitslosengeld II bezeichnet sein. Die Geldleistung heißt seit Juli 2026 Grundsicherungsgeld. Die geprüfte Fassung richtet sich nach der Frage und dem betroffenen Zeitraum.');
    p(local ? 'Öffnen Sie unten das Gesetz und die Hinweise der zuständigen Stelle. Gleichen Sie den im Brief genannten Paragrafen und den betroffenen Zeitraum ab.' : 'Die Zuordnung ist offen. Halten Sie das Land, die Leistung und die im Original genannte Grundlage für die Beratung fest.');
    note('period','Leistungszeitraum oder genannte Vorschrift (freiwillig)');
    choose('version','Passt die Quelle zeitlich zu Ihrem Fall?',versionOptions);
    p('Belegt sind die zitierten Stellen. Ob sie Ihren Fall vollständig erfassen, bleibt offen.','muted');
    gate('version',...(local && a.program === 'family' ? ['basis'] : []),...(local && a.program === 'rent' ? ['land'] : []));
    cite(laws);
  } else if (step === 2) {
    if (problem) p('Wortlaut, Absender oder Leistung lassen noch keine eindeutige Zuordnung zu. Gehen Sie zurück oder halten Sie die offene Frage für die Beratung fest.','caution');
    if (!problem && a.kind === 'request') p('Welche Unterlage fordert das Amt für welchen Zeitraum? Suchen Sie auch nach einem eigenen Entscheidungssatz. Eine Anforderung und eine bereits getroffene Entscheidung können nebeneinanderstehen.');
    else if (!problem && a.kind === 'hearing') p('Zu welchen Tatsachen möchte die Behörde Sie hören? Notieren Sie, welche Aussage Sie ergänzen oder richtigstellen möchten.');
    else p(!problem && local ? comparisons[a.program] : comparisons.other);
    note('reason','Grund oder Anforderung im Wortlaut (freiwillig)');
    note('missing','Fehlender Nachweis, Zahl oder offene Frage (freiwillig)');
    choose('evidence','Was ergibt der Vergleich mit Ihren Unterlagen?',evidenceOptions);
    p('Die Belegstelle können Sie nachlesen. Ob die Entscheidung rechtmäßig ist und welche Nachweise ausreichen, bleibt ungeprüft.','muted');
    gate('evidence'); cite([...laws,...paperSources]);
  } else if (step === 3) {
    if (problem) p('Der Verfahrensweg ist ungeklärt. Prüfen Sie die Anweisung im vollständigen Schreiben umgehend mit einer Beratungsstelle.','caution');
    else if (isReply) {
      p('Suchen Sie das Antwortdatum, die erbetenen Angaben und den Empfänger. Falls daneben eine Entscheidung steht, prüfen Sie deren eigene Belehrung und Frist getrennt.');
      const dates = [...text.matchAll(/\bbis (?:zum |spätestens (?:zum )?)?(\d{1,2}\.\d{1,2}\.\d{4})\b/gi)];
      if (dates.length === 1) p('Im Auszug gefunden: „' + dates[0][0] + '“. Prüfen Sie am Original, wofür dieses Datum gilt.','result');
    } else p(timingText(a));
    choose('instruction','Was steht im Original als nächster Schritt?',instructions);
    choose('place','Wo wurde Ihnen das Schreiben bekanntgegeben?',places);
    choose('delivery','Wie kam das Schreiben an?',deliveries);
    note('received','Tatsächlicher Zugang, soweit bekannt (freiwillig)','date');
    note('deadline','Frist oder Antwortdatum wörtlich aus dem Schreiben (freiwillig)');
    note('recipient','Genannte Stelle oder Gericht und zulässiger Übermittlungsweg (freiwillig)');
    p('Ihr persönlicher letzter Tag ist offen. Briefdatum, tatsächlicher Zugang, rechtliche Bekanntgabe und Eingang der Antwort können auseinanderfallen. Prüfen Sie eine knappe oder bereits verstrichene Frist sofort.','muted');
    gate('instruction','place','delivery'); cite([...laws,...(isReply ? paperSources : timing)]);
  } else if (step === 4) {
    const available = availableActions(route);
    const notices = {
      open:'Die Angaben reichen für einen bestimmten Verfahrensweg noch nicht aus. Vergleichen Sie die Auswahl mit der vollständigen Belehrung. Sie können zurückgehen oder Fragen für die Beratung sammeln.',
      region:'Für dieses Bundesland ist die örtliche Wohngeld-Regel hier noch offen. Klären Sie anhand der Belehrung, ob Sie sich an die Behörde oder unmittelbar an das Verwaltungsgericht wenden müssen.',
      court:'Die Belehrung nennt eine Klage. Halten Sie Gericht, Frist, Zustellnachweis und den bisherigen Schriftwechsel für die Beratung bereit.',
      w:'Ein Widerspruch passt zu den bestätigten Angaben. Prüfen Sie die genaue Bezeichnung des Bescheids, den betroffenen Teil, die Frist und den zugelassenen Übermittlungsweg.',
      e:'Ein Einspruch passt zur bestätigten Kindergeldentscheidung nach dem EStG. Prüfen Sie Bescheid, Kindergeldzeitraum, Empfangsstelle und die Form laut Belehrung.',
      request:'Für die Antwort brauchen Sie die genaue Bezeichnung des Nachweises, den Zeitraum, das Aktenzeichen und den im Schreiben genannten Rückkanal.',
      hearing:'Nehmen Sie zu den genannten Tatsachen Stellung. Markieren Sie, was Sie belegen können und was Sie erst klären müssen.'
    };
    p(notices[route],['open','region'].includes(route) ? 'caution' : 'result');
    if (route === 'w' && a.instruction === 'both') p('In Bayern nennt Ihr Schreiben außerdem die Möglichkeit der direkten Klage. Sie können beide Wege mit einer Beratungsstelle besprechen.');
    p('Legen Sie das vollständige Schreiben und die relevanten Nachweise bereit. Wenn Sie etwas einreichen, bewahren Sie eine Kopie und einen Eingangsbeleg auf.');
    choose('action','Ihre Auswahl',available);
    help('advice','Sozialberatung in Ihrer Nähe oder online');
    help('awo','Sozialberatung in Nienburg/Weser');
    help('debt','Bei zusätzlichen Schulden eine Schuldnerberatung finden');
    help('consumer','Bei einer Verbraucherfrage die Verbraucherzentrale finden');
    p('Grundlage sind Ihre bestätigten Angaben und die unten zitierten Quellen. Die Erfolgsaussicht bleibt offen.','muted');
    gate('action'); cite([...laws,...paperSources,...(isReply ? [] : timing),'advice','awo','debt','consumer']);
  } else {
    list([
      (a.country === 'de' ? 'Deutschland' : 'Land offen / außerhalb Deutschlands') + ' · ' + programs[a.program] + ' · ' + offices[a.office],
      kinds[a.kind], ...(a.basis ? [basisOptions[a.basis]] : []), ...(a.land ? [landOptions[a.land]] : []),
      'Leistungszeitraum / Vorschrift: ' + (a.period || 'offen') + ' · ' + versionOptions[a.version],
      'Eigene Prüfung: ' + evidenceOptions[a.evidence], 'Grund oder Anforderung: ' + (a.reason || 'nicht festgehalten'),
      'Offene Frage / Nachweis: ' + (a.missing || 'nicht festgehalten'), 'Im Original ausgewählt: ' + instructions[a.instruction],
      'Zugang: ' + deliveries[a.delivery] + ' · ' + places[a.place] + ' · ' + (a.received || 'Datum offen'),
      'Frist laut Brief: ' + (a.deadline || 'offen'), 'Empfänger und Form: ' + (a.recipient || 'offen'), 'Ihre Wahl: ' + actions[a.action]
    ]);
    p('Offen bleiben insbesondere die Vollständigkeit des Originals, der persönliche Fristablauf und der Leistungsanspruch. Mit „Zurück“ können Sie jede Angabe ändern.','muted');
    cite([...laws,...paperSources,...(isReply ? [] : timing),'advice']);
    if (step === 5) next.textContent = a.action === 'check' ? 'Prüfung bestätigen und abschließen' : 'Prüfung bestätigen und Entwurf anzeigen';
    else {
      next.hidden = true;
      if (a.action === 'check') p('Ihre Checkliste ist abgeschlossen.','result');
      else {
        const label = el('label','Ihr Entwurf zum Bearbeiten');
        label.htmlFor = 'draft';
        const draft = el('textarea');
        draft.id = 'draft'; draft.rows = 13; draft.autocomplete = 'off'; draft.spellcheck = false;
        draft.value = a.draft ?? makeDraft(a);
        draft.oninput = () => { a.draft = draft.value; };
        body.append(label,draft);
        p('Ersetzen Sie Platzhalter vor einer Verwendung. Nur Sie entscheiden, ob und wie Sie den Text verwenden.','result');
      }
    }
  }
  return step < 6 ? stages[step] : 'Ihre geprüfte Checkliste';
}

mountReview({
  choose:'Bitte auswählen', continueLabel:'Angaben bestätigen und weiter', sourceLabel:'Quellen und Belegstellen',
  excerptLabel:'Zitierter Ausschnitt und SHA-256', checked:'Geprüft am',empty:'Hier erscheint Ihr Briefauszug.',
  invalidFile:'Bitte eine .txt-Datei mit höchstens 64 KiB wählen oder den Text einfügen.',
  fileRead:'Text im Tab geöffnet.',examples:samples,render:renderBenefits
}, benefitSources);
