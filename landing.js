(() => {
  'use strict';
  const copy = {
  "en": {
    "startNav": "Start here",
    "startKicker": "Explore the current prototypes",
    "startHeading": "What would you like to understand?",
    "startIntro": "Choose an area. These are early exercises and public information examples. They do not analyse your case or send anything on your behalf.",
    "countryNote": "Language and country are separate. The five German exercises use German examples; changing the interface language does not change the applicable rules.",
    "germanStatus": "Practice prototype · German",
    "careStatus": "Public information · Germany",
    "algorithmStatus": "Fictional practice · EN / DE / PL",
    "claimsDesc": "A payment demand or debt collection letter: identify the sender, the claim and questions to check.",
    "benefitsDesc": "A benefits letter: understand the decision, requested evidence and the intended recipient of a reply.",
    "adminDesc": "A letter from a public authority: organise what it asks and which details need checking.",
    "workDesc": "Employment correspondence: explore sample questions about work and supporting documents.",
    "healthDesc": "A health insurer’s letter: work through a fictional decision and its explanation.",
    "careDesc": "Long-term care and caregiver support: find starting points and official German resources.",
    "algorithmDesc": "An unclear automated decision: practise preparing questions about reasons, information and human review.",
    "germanAction": "Open the German exercise →",
    "careAction": "Read the care overview →",
    "algorithmAction": "Try the decision exercise →",
    "allAreas": "Browse all seven areas →",
    "languageLabel": "🌐 Language",
    "moreLanguages": "About languages",
    "languageHelp": "The entry overview is available in five languages. The decision exercise supports English, German and Polish. Other sections and exercises retain their stated languages.",
    "algorithmNote": "Choose a fictional example and prepare a list of clarification questions. No personal data is needed and nothing is sent.",
    "footerStatus": "© 2026 BLUE for Humanity · Founder: Marian Meller · Germany. Independent initiative with early prototypes. No institutional affiliation or confirmed partnership is implied.",
    "privacyNote": "This page remembers your language choice in this browser. It has no analytics scripts or form submissions. Hosting providers may process connection data."
  },
  "pl": {
    "startNav": "Zacznij tutaj",
    "startKicker": "Poznaj dostępne prototypy",
    "startHeading": "Co chcesz lepiej zrozumieć?",
    "startIntro": "Wybierz obszar. To wczesne ćwiczenia i przykłady informacji publicznych. Nie analizują Twojej sprawy ani niczego nie wysyłają w Twoim imieniu.",
    "countryNote": "Język i kraj to odrębne kwestie. Pięć niemieckich ćwiczeń wykorzystuje niemieckie przykłady; zmiana języka interfejsu nie zmienia właściwych przepisów.",
    "germanStatus": "Prototyp ćwiczenia · po niemiecku",
    "careStatus": "Informacje publiczne · Niemcy",
    "algorithmStatus": "Ćwiczenie na fikcyjnych danych · EN / DE / PL",
    "claimsDesc": "Wezwanie do zapłaty lub pismo windykacyjne: rozpoznaj nadawcę, żądanie i pytania do sprawdzenia.",
    "benefitsDesc": "Pismo o świadczeniach: zrozum decyzję, wymagane dokumenty i właściwego odbiorcę odpowiedzi.",
    "adminDesc": "Pismo z urzędu: uporządkuj zawarte w nim prośby i informacje wymagające sprawdzenia.",
    "workDesc": "Korespondencja dotycząca pracy: przejdź przez przykładowe pytania i potrzebne dokumenty.",
    "healthDesc": "Pismo z kasy chorych: przeanalizuj fikcyjną decyzję i jej uzasadnienie.",
    "careDesc": "Opieka długoterminowa i wsparcie opiekunów: poznaj pierwsze kroki i oficjalne niemieckie źródła.",
    "algorithmDesc": "Niejasna decyzja automatyczna: przećwicz pytania o powody, wykorzystane informacje i weryfikację przez człowieka.",
    "germanAction": "Otwórz ćwiczenie po niemiecku →",
    "careAction": "Przejdź do informacji o opiece →",
    "algorithmAction": "Wypróbuj ćwiczenie o decyzjach →",
    "allAreas": "Zobacz wszystkie siedem obszarów →",
    "languageLabel": "🌐 Język",
    "moreLanguages": "Informacje o językach",
    "languageHelp": "Przegląd obszarów jest dostępny w pięciu językach. Ćwiczenie o decyzjach działa po angielsku, niemiecku i polsku. Pozostałe sekcje i ćwiczenia zachowują wskazany przy nich język.",
    "algorithmNote": "Wybierz fikcyjny przykład i przygotuj listę pytań wyjaśniających. Dane osobowe nie są potrzebne i nic nie jest wysyłane.",
    "footerStatus": "© 2026 BLUE for Humanity · Założyciel: Marian Meller · Niemcy. Niezależna inicjatywa z wczesnymi prototypami. Strona nie oznacza powiązania z instytucjami ani potwierdzonego partnerstwa.",
    "privacyNote": "Ta strona zapamiętuje wybrany język w tej przeglądarce. Nie zawiera skryptów analitycznych ani formularzy wysyłających dane. Dostawcy hostingu mogą przetwarzać dane połączenia."
  },
  "de": {
    "startNav": "Hier beginnen",
    "startKicker": "Die aktuellen Prototypen entdecken",
    "startHeading": "Was möchten Sie besser verstehen?",
    "startIntro": "Wählen Sie einen Bereich. Dies sind frühe Übungen und Beispiele öffentlicher Informationen. Sie analysieren Ihren Fall nicht und versenden nichts in Ihrem Namen.",
    "countryNote": "Sprache und Land sind getrennte Angaben. Die fünf deutschen Übungen verwenden deutsche Beispiele; ein Sprachwechsel ändert nicht die geltenden Regeln.",
    "germanStatus": "Übungsprototyp · Deutsch",
    "careStatus": "Öffentliche Informationen · Deutschland",
    "algorithmStatus": "Fiktive Übung · EN / DE / PL",
    "claimsDesc": "Zahlungsaufforderung oder Inkassobrief: Absender, Forderung und offene Fragen erkennen.",
    "benefitsDesc": "Ein Leistungsbescheid: Entscheidung, angeforderte Nachweise und Empfänger einer Antwort verstehen.",
    "adminDesc": "Ein Behördenbrief: Anforderungen und Angaben ordnen, die geprüft werden müssen.",
    "workDesc": "Schreiben zur Arbeit: Beispielfragen und benötigte Unterlagen durchgehen.",
    "healthDesc": "Ein Kassenbrief: eine fiktive Entscheidung und ihre Begründung Schritt für Schritt durchgehen.",
    "careDesc": "Pflege und Unterstützung für Angehörige: erste Schritte und offizielle deutsche Informationen finden.",
    "algorithmDesc": "Eine unklare automatisierte Entscheidung: Fragen zu Gründen, Informationen und menschlicher Prüfung vorbereiten.",
    "germanAction": "Deutsche Übung öffnen →",
    "careAction": "Informationen zur Pflege lesen →",
    "algorithmAction": "Entscheidungsübung ausprobieren →",
    "allAreas": "Alle sieben Bereiche ansehen →",
    "languageLabel": "🌐 Sprache",
    "moreLanguages": "Hinweise zu den Sprachen",
    "languageHelp": "Die Bereichsübersicht ist in fünf Sprachen verfügbar. Die Entscheidungsübung unterstützt Englisch, Deutsch und Polnisch. Andere Abschnitte und Übungen behalten die jeweils angegebene Sprache.",
    "algorithmNote": "Wählen Sie ein fiktives Beispiel und erstellen Sie eine Liste von Klärungsfragen. Persönliche Angaben sind nicht erforderlich und nichts wird versendet.",
    "footerStatus": "© 2026 BLUE for Humanity · Gründer: Marian Meller · Deutschland. Unabhängige Initiative mit frühen Prototypen. Eine institutionelle Zugehörigkeit oder bestätigte Partnerschaft wird nicht behauptet.",
    "privacyNote": "Diese Seite merkt sich die Sprachwahl in diesem Browser. Sie enthält keine Analyseskripte oder Formulare zur Datenübermittlung. Hostinganbieter können Verbindungsdaten verarbeiten."
  },
  "fr": {
    "startNav": "Commencer ici",
    "startKicker": "Découvrir les prototypes actuels",
    "startHeading": "Que souhaitez-vous mieux comprendre ?",
    "startIntro": "Choisissez un domaine. Il s’agit de premiers exercices et d’exemples d’informations publiques. Ils n’analysent pas votre dossier et n’envoient rien en votre nom.",
    "countryNote": "La langue et le pays sont distincts. Les cinq exercices allemands utilisent des exemples allemands ; changer de langue ne change pas les règles applicables.",
    "germanStatus": "Prototype d’exercice · Allemand",
    "careStatus": "Informations publiques · Allemagne",
    "algorithmStatus": "Exercice fictif · EN / DE / PL",
    "claimsDesc": "Demande de paiement ou recouvrement : identifier l’expéditeur, la demande et les questions à vérifier.",
    "benefitsDesc": "Courrier sur les prestations : comprendre la décision, les justificatifs demandés et le destinataire de la réponse.",
    "adminDesc": "Courrier administratif : organiser les demandes et les informations à vérifier.",
    "workDesc": "Courrier professionnel : explorer des exemples de questions et de documents utiles.",
    "healthDesc": "Courrier de l’assurance maladie : examiner une décision fictive et ses motifs.",
    "careDesc": "Soins de longue durée et proches aidants : trouver les premières démarches et les sources officielles allemandes.",
    "algorithmDesc": "Décision automatisée peu claire : préparer des questions sur les motifs, les informations et l’examen humain.",
    "germanAction": "Ouvrir l’exercice en allemand →",
    "careAction": "Lire les informations sur les soins →",
    "algorithmAction": "Essayer l’exercice sur les décisions →",
    "allAreas": "Voir les sept domaines →",
    "languageLabel": "🌐 Langue",
    "moreLanguages": "À propos des langues",
    "languageHelp": "L’aperçu des domaines est disponible en cinq langues. L’exercice sur les décisions propose l’anglais, l’allemand et le polonais. Les autres sections et exercices conservent leur langue indiquée.",
    "algorithmNote": "Choisissez un exemple fictif et préparez une liste de questions. Aucune donnée personnelle n’est nécessaire et rien n’est envoyé.",
    "footerStatus": "© 2026 BLUE for Humanity · Fondateur : Marian Meller · Allemagne. Initiative indépendante avec de premiers prototypes. Aucune affiliation institutionnelle ni aucun partenariat confirmé n’est présumé.",
    "privacyNote": "Cette page mémorise votre choix de langue dans ce navigateur. Elle ne contient ni scripts d’analyse ni formulaires d’envoi. Les hébergeurs peuvent traiter les données de connexion."
  },
  "es": {
    "startNav": "Empieza aquí",
    "startKicker": "Explora los prototipos actuales",
    "startHeading": "¿Qué te gustaría entender mejor?",
    "startIntro": "Elige un ámbito. Son ejercicios iniciales y ejemplos de información pública. No analizan tu caso ni envían nada en tu nombre.",
    "countryNote": "El idioma y el país son distintos. Los cinco ejercicios alemanes usan ejemplos alemanes; cambiar el idioma no cambia las normas aplicables.",
    "germanStatus": "Prototipo de práctica · Alemán",
    "careStatus": "Información pública · Alemania",
    "algorithmStatus": "Ejercicio ficticio · EN / DE / PL",
    "claimsDesc": "Requerimiento de pago o cobro de deudas: identifica al remitente, lo reclamado y las preguntas pendientes.",
    "benefitsDesc": "Carta sobre prestaciones: entiende la decisión, las pruebas solicitadas y a quién responder.",
    "adminDesc": "Carta de una autoridad: organiza lo solicitado y los datos que conviene comprobar.",
    "workDesc": "Correspondencia laboral: explora preguntas de ejemplo y documentos de apoyo.",
    "healthDesc": "Carta del seguro de salud: revisa una decisión ficticia y su explicación.",
    "careDesc": "Cuidados de larga duración y apoyo a cuidadores: encuentra primeros pasos y fuentes oficiales alemanas.",
    "algorithmDesc": "Decisión automatizada poco clara: prepara preguntas sobre motivos, información y revisión humana.",
    "germanAction": "Abrir el ejercicio en alemán →",
    "careAction": "Leer información sobre cuidados →",
    "algorithmAction": "Probar el ejercicio de decisiones →",
    "allAreas": "Ver los siete ámbitos →",
    "languageLabel": "🌐 Idioma",
    "moreLanguages": "Información sobre idiomas",
    "languageHelp": "El resumen de ámbitos está disponible en cinco idiomas. El ejercicio de decisiones ofrece inglés, alemán y polaco. Otras secciones y ejercicios mantienen el idioma indicado.",
    "algorithmNote": "Elige un ejemplo ficticio y prepara una lista de preguntas. No se necesitan datos personales y no se envía nada.",
    "footerStatus": "© 2026 BLUE for Humanity · Fundador: Marian Meller · Alemania. Iniciativa independiente con prototipos iniciales. No se presupone afiliación institucional ni colaboración confirmada.",
    "privacyNote": "Esta página recuerda el idioma elegido en este navegador. No contiene scripts de análisis ni formularios de envío. Los proveedores de alojamiento pueden procesar datos de conexión."
  }
};
  const control = document.getElementById('blue-language');
  function apply() {
    const lang = Object.hasOwn(copy, control.value) ? control.value : 'en';
    document.querySelectorAll('[data-blue-entry]').forEach(node => {
      node.textContent = copy[lang][node.dataset.blueEntry];
      node.lang = lang;
    });
    document.getElementById('start').lang = lang;
    // Keep the available care introduction aligned without changing its country.
    if (['en', 'de', 'pl'].includes(lang)) {
      document.querySelectorAll('#care > details[lang]').forEach(details => {
        details.open = details.lang === lang;
      });
    }
  }
  control.addEventListener('change', apply);
  apply();
})();
