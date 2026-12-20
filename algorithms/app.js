'use strict';

(() => {
  const copy = {
    en: {
      pageTitle: 'BLUE ALGORITHMS / DECISIONS · Practice exercise',
      home: 'BLUE home', skip: 'Skip to the exercise', back: 'All BLUE sectors', languageLabel: 'Language',
      title: 'Turn an unclear decision into clear questions.',
      intro: 'Practise with an invented notice, separate what it says from what is unknown, and prepare questions for the organisation that issued it.',
      badge: 'Fictional practice exercise',
      scope: 'This exercise organises your selected questions. It does not analyse a real case or determine your rights. You choose the next steps; nothing is sent.',
      jurisdiction: 'Choosing a language does not choose a country or legal system.',
      scenarioHeading: '1. Read a fictional notice', scenarioLabel: 'Example situation', noticeHeading: 'Invented notice', readingHeading: 'What can you tell from this wording?',
      questionsHeading: '2. Choose what you want to clarify',
      questionsIntro: 'Select the questions that would help you understand this example. Asking a question does not establish a right to a particular response or outcome.',
      questionLegend: 'Questions for the issuing organisation', prepare: 'Prepare my questions', reset: 'Start again',
      selectionNone: 'Select at least one question to continue.', selectionCount: 'Questions selected: ',
      resultHeading: '3. Review your preparation notes',
      reviewNote: 'This text refers to an invented example. Check the recipient, facts and local procedure before using any questions in a real case.',
      outputLabel: 'Your selected questions — nothing has been sent', copy: 'Copy questions', download: 'Download text',
      copied: 'Questions copied. Nothing has been sent.', copyFallback: 'Copying is not available here. The text is selected; use your device’s Copy command.',
      downloaded: 'A text download was requested. Keep or delete the copy on your device as you choose.',
      realHeading: 'Have a real notice?',
      realNote: 'Read the original notice and seek suitable local advice about dates and next steps. This exercise does not calculate deadlines, submit requests or guarantee a review.',
      privacy: 'No personal details or documents are requested. Your selections stay in this tab; only your language preference may be saved on this device. Copying or downloading creates a copy for you to manage.',
      privacyHeading: 'Data protection', privacyBlock: 'This exercise runs locally in your browser. Your selections are not sent to BLUE or stored on our servers. Only your language preference may be saved locally. Use fictional examples only; do not enter real documents or personal data.',
      draftHeading: 'BLUE · Preparation questions · FICTIONAL EXAMPLE',
      draftScenario: 'Example: ', draftStatus: 'What the wording establishes: ',
      draftTo: 'To the organisation that issued the notice:',
      draftIntro: 'I would like to understand the response in this example. Please clarify the following points:',
      draftEnd: 'Preparation notes only. Nothing has been submitted. For a real case, check the facts, recipient, local procedure and dates before taking action.',
      scenarios: {
        platform: {name: 'Platform account restriction', notice: '“An automated rule has restricted posting on this account after detecting an unusual activity pattern. The notice gives no further explanation.”', status: 'Automation is explicitly stated.', reading: 'The notice says an automated rule was used. It does not say which activity triggered it, whether the information was accurate, or whether a person reviewed the restriction.'},
        credit: {name: 'Credit application response', notice: '“We cannot proceed with this application. Automated checks supported our assessment. Please contact our service team with questions.”', status: 'Automation is mentioned; its role is unclear.', reading: 'Automated checks were part of the assessment. This wording does not establish whether the final response was automatic or whether a person reviewed it.'},
        benefits: {name: 'Public benefit notice', notice: '“Your application has been declined. This extract does not state the reason or describe how the assessment was carried out.”', status: 'Automation is not established.', reading: 'This extract describes an outcome but gives no evidence that an automated system made it. Read the full notice and ask how the assessment was carried out before making that assumption.'}
      },
      questions: {
        reason: 'What reasons and criteria explain this result?',
        information: 'What information was used, and how can inaccurate information be corrected?',
        automation: 'Was an automated system used, what role did it play, and did a person review the result?',
        review: 'Is a review by a person available, and how can it be requested?',
        procedure: 'Which response route, required information and applicable time limits should I check?',
        accessibility: 'Can you provide the explanation in a form that is accessible to me?'
      }
    },
    de: {
      pageTitle: 'BLUE ALGORITHMS / DECISIONS · Übungsbeispiel',
      home: 'BLUE Startseite', skip: 'Zur Übung springen', back: 'Alle BLUE-Bereiche', languageLabel: 'Sprache',
      title: 'Aus einer unklaren Entscheidung werden klare Fragen.',
      intro: 'Üben Sie mit einem erfundenen Schreiben. Unterscheiden Sie zwischen den enthaltenen Angaben und offenen Fragen. Bereiten Sie Fragen an die ausstellende Stelle vor.',
      badge: 'Übung mit erfundenen Beispielen',
      scope: 'Diese Übung ordnet Ihre ausgewählten Fragen. Sie analysiert keinen echten Fall und stellt keine Rechte fest. Sie bestimmen die nächsten Schritte; nichts wird versendet.',
      jurisdiction: 'Die Sprachauswahl legt kein Land und keine Rechtsordnung fest.',
      scenarioHeading: '1. Ein erfundenes Schreiben lesen', scenarioLabel: 'Beispielsituation', noticeHeading: 'Erfundenes Schreiben', readingHeading: 'Was lässt sich aus diesem Wortlaut erkennen?',
      questionsHeading: '2. Offene Fragen auswählen',
      questionsIntro: 'Wählen Sie Fragen, die beim Verständnis dieses Beispiels helfen würden. Eine Frage begründet keinen Anspruch auf eine bestimmte Antwort oder ein bestimmtes Ergebnis.',
      questionLegend: 'Fragen an die ausstellende Stelle', prepare: 'Meine Fragen vorbereiten', reset: 'Neu beginnen',
      selectionNone: 'Wählen Sie mindestens eine Frage aus.', selectionCount: 'Ausgewählte Fragen: ',
      resultHeading: '3. Vorbereitete Notizen prüfen',
      reviewNote: 'Dieser Text bezieht sich auf ein erfundenes Beispiel. Prüfen Sie Empfänger, Tatsachen und örtliches Verfahren, bevor Sie Fragen in einem echten Fall verwenden.',
      outputLabel: 'Ihre ausgewählten Fragen — nichts wurde versendet', copy: 'Fragen kopieren', download: 'Text herunterladen',
      copied: 'Fragen kopiert. Nichts wurde versendet.', copyFallback: 'Kopieren ist hier nicht verfügbar. Der Text ist markiert; nutzen Sie die Kopierfunktion Ihres Geräts.',
      downloaded: 'Der Textdownload wurde angefordert. Sie können die Kopie auf Ihrem Gerät behalten oder löschen.',
      realHeading: 'Liegt ein echtes Schreiben vor?',
      realNote: 'Lesen Sie das Originalschreiben und holen Sie geeignete Beratung vor Ort zu Terminen und nächsten Schritten ein. Diese Übung berechnet keine Fristen, reicht keine Anträge ein und garantiert keine Überprüfung.',
      privacy: 'Es werden keine persönlichen Angaben oder Dokumente angefordert. Ihre Auswahl bleibt in diesem Tab; nur die Spracheinstellung kann auf diesem Gerät gespeichert werden. Durch Kopieren oder Herunterladen entsteht eine Kopie, die Sie selbst verwalten.',
      privacyHeading: 'Datenschutz', privacyBlock: 'Diese Übung läuft lokal in Ihrem Browser. Ihre Auswahl wird nicht an BLUE übermittelt und nicht auf unseren Servern gespeichert. Nur Ihre Spracheinstellung kann lokal gespeichert werden. Verwenden Sie ausschließlich erfundene Beispiele und geben Sie keine echten Dokumente oder personenbezogenen Daten ein.',
      draftHeading: 'BLUE · Fragen zur Vorbereitung · ERFUNDENES BEISPIEL',
      draftScenario: 'Beispiel: ', draftStatus: 'Was der Wortlaut erkennen lässt: ',
      draftTo: 'An die Stelle, die das Schreiben ausgestellt hat:',
      draftIntro: 'Ich möchte die Antwort in diesem Beispiel verstehen. Bitte erläutern Sie die folgenden Punkte:',
      draftEnd: 'Nur Notizen zur Vorbereitung. Nichts wurde eingereicht. Prüfen Sie bei einem echten Fall Tatsachen, Empfänger, örtliches Verfahren und Termine, bevor Sie handeln.',
      scenarios: {
        platform: {name: 'Einschränkung eines Plattformkontos', notice: '„Eine automatische Regel hat die Veröffentlichung von Beiträgen auf diesem Konto eingeschränkt, nachdem ein ungewöhnliches Aktivitätsmuster erkannt wurde. Das Schreiben enthält keine weitere Erklärung.“', status: 'Automatisierung wird ausdrücklich genannt.', reading: 'Laut Schreiben wurde eine automatische Regel verwendet. Es bleibt offen, welche Aktivität sie ausgelöst hat, ob die Angaben korrekt waren und ob ein Mensch die Einschränkung geprüft hat.'},
        credit: {name: 'Antwort auf einen Kreditantrag', notice: '„Wir können diesen Antrag nicht weiterbearbeiten. Automatisierte Prüfungen haben unsere Bewertung unterstützt. Bei Fragen wenden Sie sich bitte an unser Serviceteam.“', status: 'Automatisierung wird erwähnt; ihre Rolle bleibt unklar.', reading: 'Automatisierte Prüfungen waren Teil der Bewertung. Aus diesem Wortlaut geht nicht hervor, ob die endgültige Antwort automatisch erfolgte oder von einem Menschen geprüft wurde.'},
        benefits: {name: 'Bescheid über eine Sozialleistung', notice: '„Ihr Antrag wurde abgelehnt. Dieser Auszug nennt weder den Grund noch die Art der durchgeführten Prüfung.“', status: 'Automatisierung ist nicht belegt.', reading: 'Der Auszug nennt ein Ergebnis, aber keinen Beleg dafür, dass ein automatisiertes System es bestimmt hat. Lesen Sie das vollständige Schreiben und fragen Sie nach dem Prüfverfahren, bevor Sie dies annehmen.'}
      },
      questions: {
        reason: 'Welche Gründe und Kriterien erklären dieses Ergebnis?',
        information: 'Welche Angaben wurden verwendet und wie lassen sich unrichtige Angaben korrigieren?',
        automation: 'Wurde ein automatisiertes System eingesetzt, welche Rolle hatte es und hat ein Mensch das Ergebnis geprüft?',
        review: 'Ist eine Überprüfung durch einen Menschen möglich und wie kann ich darum bitten?',
        procedure: 'Welchen Antwortweg, welche erforderlichen Angaben und welche einschlägigen Fristen sollte ich prüfen?',
        accessibility: 'Können Sie die Erklärung in einer für mich zugänglichen Form bereitstellen?'
      }
    },
    pl: {
      pageTitle: 'BLUE ALGORITHMS / DECISIONS · Ćwiczenie',
      home: 'Strona główna BLUE', skip: 'Przejdź do ćwiczenia', back: 'Wszystkie sektory BLUE', languageLabel: 'Język',
      title: 'Zamień niejasną decyzję w konkretne pytania.',
      intro: 'Przećwicz fikcyjne pismo, oddziel zawarte w nim informacje od niewiadomych i przygotuj pytania do organizacji, która je wystawiła.',
      badge: 'Ćwiczenie na fikcyjnych przykładach',
      scope: 'Ćwiczenie porządkuje wybrane pytania. Nie analizuje rzeczywistej sprawy ani nie ustala Twoich praw. Ty wybierasz kolejne kroki; nic nie jest wysyłane.',
      jurisdiction: 'Wybór języka nie oznacza wyboru kraju ani systemu prawnego.',
      scenarioHeading: '1. Przeczytaj fikcyjne pismo', scenarioLabel: 'Przykładowa sytuacja', noticeHeading: 'Fikcyjne pismo', readingHeading: 'Co wynika z tego sformułowania?',
      questionsHeading: '2. Wybierz, co chcesz wyjaśnić',
      questionsIntro: 'Wybierz pytania, które pomogłyby Ci zrozumieć ten przykład. Samo zadanie pytania nie oznacza prawa do określonej odpowiedzi ani wyniku.',
      questionLegend: 'Pytania do organizacji wystawiającej pismo', prepare: 'Przygotuj moje pytania', reset: 'Zacznij od nowa',
      selectionNone: 'Wybierz przynajmniej jedno pytanie.', selectionCount: 'Liczba wybranych pytań: ',
      resultHeading: '3. Przejrzyj przygotowane notatki',
      reviewNote: 'Ten tekst dotyczy fikcyjnego przykładu. Zanim użyjesz pytań w prawdziwej sprawie, sprawdź adresata, fakty i właściwą lokalną procedurę.',
      outputLabel: 'Twoje wybrane pytania — nic nie zostało wysłane', copy: 'Kopiuj pytania', download: 'Pobierz tekst',
      copied: 'Pytania skopiowane. Nic nie zostało wysłane.', copyFallback: 'Kopiowanie jest tutaj niedostępne. Tekst został zaznaczony; użyj polecenia Kopiuj na swoim urządzeniu.',
      downloaded: 'Rozpoczęto pobieranie tekstu. Możesz zachować lub usunąć kopię na swoim urządzeniu.',
      realHeading: 'Masz prawdziwe pismo?',
      realNote: 'Przeczytaj oryginalne pismo i skorzystaj z odpowiedniej lokalnej pomocy w sprawie terminów i kolejnych kroków. Ćwiczenie nie oblicza terminów, nie składa wniosków ani nie gwarantuje ponownego rozpatrzenia.',
      privacy: 'Nie prosimy o dane osobowe ani dokumenty. Twój wybór pozostaje w tej karcie; na urządzeniu może być zapisana tylko preferencja języka. Kopiowanie lub pobieranie tworzy kopię, którą samodzielnie zarządzasz.',
      privacyHeading: 'Ochrona danych', privacyBlock: 'To ćwiczenie działa lokalnie w Twojej przeglądarce. Twoje wybory nie są wysyłane do BLUE ani przechowywane na naszych serwerach. Lokalnie może być zapisana jedynie preferencja języka. Używaj wyłącznie fikcyjnych przykładów; nie wpisuj prawdziwych dokumentów ani danych osobowych.',
      draftHeading: 'BLUE · Pytania przygotowawcze · FIKCYJNY PRZYKŁAD',
      draftScenario: 'Przykład: ', draftStatus: 'Co wynika z treści pisma: ',
      draftTo: 'Do organizacji, która wystawiła pismo:',
      draftIntro: 'Chcę zrozumieć odpowiedź przedstawioną w tym przykładzie. Proszę o wyjaśnienie poniższych kwestii:',
      draftEnd: 'To wyłącznie notatki przygotowawcze. Nic nie zostało złożone. W prawdziwej sprawie przed podjęciem działania sprawdź fakty, adresata, lokalną procedurę i terminy.',
      scenarios: {
        platform: {name: 'Ograniczenie konta na platformie', notice: '„Automatyczna reguła ograniczyła publikowanie na tym koncie po wykryciu nietypowego wzorca aktywności. Pismo nie zawiera dalszych wyjaśnień.”', status: 'Automatyzacja jest wskazana wprost.', reading: 'Pismo mówi o użyciu automatycznej reguły. Nie wskazuje, jaka aktywność ją uruchomiła, czy informacje były prawidłowe ani czy człowiek sprawdził ograniczenie.'},
        credit: {name: 'Odpowiedź na wniosek kredytowy', notice: '„Nie możemy kontynuować rozpatrywania tego wniosku. Naszą ocenę wspierały automatyczne kontrole. W razie pytań prosimy o kontakt z zespołem obsługi.”', status: 'Automatyzacja jest wspomniana; jej rola pozostaje niejasna.', reading: 'Automatyczne kontrole stanowiły część oceny. Z tego sformułowania nie wynika, czy końcowa odpowiedź była automatyczna ani czy sprawdził ją człowiek.'},
        benefits: {name: 'Decyzja w sprawie świadczenia', notice: '„Twój wniosek został odrzucony. Ten fragment nie podaje przyczyny ani sposobu przeprowadzenia oceny.”', status: 'Nie potwierdzono automatyzacji.', reading: 'Fragment przedstawia wynik, lecz nie dowodzi, że ustalił go system automatyczny. Przeczytaj całe pismo i zapytaj o sposób przeprowadzenia oceny, zanim przyjmiesz takie założenie.'}
      },
      questions: {
        reason: 'Jakie powody i kryteria wyjaśniają ten wynik?',
        information: 'Jakie informacje wykorzystano i jak można poprawić informacje nieprawidłowe?',
        automation: 'Czy wykorzystano system automatyczny, jaką odegrał rolę i czy człowiek sprawdził wynik?',
        review: 'Czy możliwa jest weryfikacja przez człowieka i jak można o nią poprosić?',
        procedure: 'Jaką drogę odpowiedzi, wymagane informacje i właściwe terminy należy sprawdzić?',
        accessibility: 'Czy możecie przedstawić wyjaśnienie w formie dla mnie dostępnej?'
      }
    }
  };

  const byId = id => document.getElementById(id);
  const languageControl = byId('language');
  const scenarioControl = byId('scenario');
  const result = byId('result');
  const output = byId('prepared-text');
  const selected = new Set();
  let language = 'en';
  let generated = false;
  try {
    const saved = localStorage.getItem('blue-language');
    if (Object.prototype.hasOwnProperty.call(copy, saved)) language = saved;
  } catch (_) { /* The exercise also works with device storage unavailable. */ }

  function invalidateResult() {
    generated = false;
    output.value = '';
    result.hidden = true;
    byId('copy-status').textContent = '';
  }

  function updateSelection() {
    byId('prepare').disabled = selected.size === 0;
    byId('selection-status').textContent = selected.size
      ? copy[language].selectionCount + selected.size
      : copy[language].selectionNone;
  }

  function renderScenario() {
    const scenario = copy[language].scenarios[scenarioControl.value];
    byId('notice').textContent = scenario.notice;
    byId('automation-label').textContent = scenario.status;
    byId('reading').textContent = scenario.reading;
  }

  function buildNotes() {
    const text = copy[language];
    const scenario = text.scenarios[scenarioControl.value];
    const questions = Object.entries(text.questions)
      .filter(([id]) => selected.has(id))
      .map(([, question], index) => `${index + 1}. ${question}`);
    return [text.draftHeading, '', text.draftScenario + scenario.name,
      text.draftStatus + scenario.status, '', text.draftTo, text.draftIntro, '',
      ...questions, '', text.draftEnd].join('\n');
  }

  function renderLanguage() {
    const text = copy[language];
    document.documentElement.lang = language;
    document.title = text.pageTitle;
    languageControl.value = language;
    document.querySelector('.brand').setAttribute('aria-label', text.home);
    for (const element of document.querySelectorAll('[data-copy]')) {
      element.textContent = text[element.dataset.copy];
    }
    for (const option of scenarioControl.options) {
      option.textContent = text.scenarios[option.value].name;
    }
    const list = byId('question-list');
    list.replaceChildren();
    for (const [id, question] of Object.entries(text.questions)) {
      const label = document.createElement('label');
      label.className = 'question-option';
      const input = document.createElement('input');
      input.type = 'checkbox';
      input.id = `question-${id}`;
      input.value = id;
      input.checked = selected.has(id);
      const span = document.createElement('span');
      span.textContent = question;
      label.append(input, span);
      list.append(label);
    }
    renderScenario();
    updateSelection();
    byId('copy-status').textContent = '';
    if (generated) output.value = buildNotes();
  }

  function reset() {
    selected.clear();
    scenarioControl.value = 'platform';
    invalidateResult();
    renderLanguage();
  }

  languageControl.addEventListener('change', () => {
    language = Object.prototype.hasOwnProperty.call(copy, languageControl.value)
      ? languageControl.value : 'en';
    try { localStorage.setItem('blue-language', language); } catch (_) {}
    renderLanguage();
  });

  scenarioControl.addEventListener('change', () => {
    selected.clear();
    invalidateResult();
    renderLanguage();
  });

  byId('question-list').addEventListener('change', event => {
    const input = event.target;
    if (!(input instanceof HTMLInputElement) || input.type !== 'checkbox') return;
    if (input.checked) selected.add(input.value);
    else selected.delete(input.value);
    invalidateResult();
    updateSelection();
  });

  byId('prepare').addEventListener('click', () => {
    if (!selected.size) return;
    output.value = buildNotes();
    generated = true;
    result.hidden = false;
    byId('result-heading').focus();
  });

  byId('reset').addEventListener('click', () => {
    reset();
    scenarioControl.focus();
  });

  byId('copy').addEventListener('click', async () => {
    if (!generated || !output.value) return;
    const prepared = output.value;
    try {
      if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(prepared);
      if (generated && output.value === prepared) byId('copy-status').textContent = copy[language].copied;
    } catch (_) {
      if (!generated || output.value !== prepared) return;
      output.focus();
      output.select();
      byId('copy-status').textContent = copy[language].copyFallback;
    }
  });

  byId('download').addEventListener('click', () => {
    if (!generated || !output.value) return;
    const file = new Blob([output.value + '\n'], {type: 'text/plain;charset=utf-8'});
    const url = URL.createObjectURL(file);
    const link = document.createElement('a');
    link.href = url;
    link.download = `BLUE_ALGORITHMS_questions_${language}.txt`;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    byId('copy-status').textContent = copy[language].downloaded;
  });

  window.addEventListener('pagehide', reset);
  window.addEventListener('pageshow', event => { if (event.persisted) reset(); });
  renderLanguage();
})();
