/* Partner information and roadmap. Not covered by any open-source license granted for the demonstrator code. */
globalThis.BluePartners = {
 "pl": {
  "h": "Dla partnerów",
  "lead": "BLUE Creator ID to przejrzysty sposób dokumentowania, jak powstała treść. Każdy może samodzielnie sprawdzić, czy po podpisaniu nic w niej nie zmieniono.",
  "phil": "Filozofia BLUE: decentralizacja, niezależność, dobrowolność, prywatność oraz współpraca człowieka i AI. Bez centralnego monopolisty, obowiązkowego konta i blockchaina.",
  "start": "Uruchom pokaz",
  "what": [
   "Jak to działa",
   "Historia treści to ciąg etapów. Każdy etap zawiera skrót SHA-256 treści, deklarację czynności i udziału człowieka, czas oraz podpis Ed25519. Etapy są powiązane skrótami, więc zmiana, usunięcie środkowego etapu lub przestawienie kolejności zostaną wykryte."
  ],
  "yesH": "Co potwierdza",
  "yes": [
   "Że treść i historia etapów nie zmieniły się od podpisania.",
   "Że wszystkie podpisy są poprawne.",
   "Że w tym łańcuchu dany klucz jest powiązany z podanym Creator ID."
  ],
  "noH": "Czego nie potwierdza",
  "no": [
   "Rzeczywistej tożsamości autora.",
   "Prawdziwości treści.",
   "Że dany Creator ID należy do konkretnej osoby."
  ],
  "techH": "Dane techniczne",
  "tech": [
   [
    "Protokół",
    "BLUE Creator ID v1.0 (PROTOCOL.md)"
   ],
   [
    "Zgodność wstecz",
    "Podpisy w starszym formacie legacy-1.0 nadal można sprawdzić"
   ],
   [
    "Kryptografia",
    "Ed25519, SHA-256"
   ],
   [
    "Implementacje",
    "Python oraz JavaScript (Web Crypto)"
   ],
   [
    "Testy",
    "Automatyczne testy porównują implementacje w Pythonie i JavaScripcie. Niezależny audyt jest jeszcze przed nami"
   ],
   [
    "Dane",
    "Dowolne pliki do 10 MiB, do 1000 etapów, jeden podpisujący na łańcuch"
   ],
   [
    "Infrastruktura",
    "Statyczna strona lub plik offline. Brak backendu, kont i telemetrii"
   ],
   [
    "Wyniki",
    "VALID, INVALID, INCOMPLETE, ERROR"
   ]
  ],
  "tourH": "Co warto zobaczyć",
  "tour": [
   "Poprawny komunikat i historię jego zmian.",
   "Zmianę jednego znaku, która od razu daje INVALID.",
   "Podszywanie się: podpis jest poprawny, ale klucz obcy.",
   "Podpisanie własnego tekstu bez zakładania konta.",
   "Niezależną weryfikację tego samego pliku offline."
  ],
  "useH": "Pierwsze zastosowania",
  "use": [
   "Komunikaty organizacji, których odbiorcy znają nadawcę.",
   "Jawna historia powstawania poradników i materiałów edukacyjnych.",
   "Lekcje o dezinformacji i o tym, co naprawdę znaczy podpis cyfrowy.",
   "Dokumentowanie deklarowanego udziału AI w pracy nad treścią."
  ],
  "coopH": "Jak można współpracować",
  "coop": [
   [
    "Organizacje i wydawcy",
    "Wspólny pilotaż na fikcyjnych lub publicznych komunikatach."
   ],
   [
    "Zespoły techniczne",
    "Przegląd bezpieczeństwa, niezależna implementacja weryfikatora, testy integracji."
   ],
   [
    "Partnerzy finansowi",
    "Wsparcie audytu bezpieczeństwa, pilotażu i rozwoju, bez obejmowania udziałów w BLUE."
   ]
  ],
  "roadH": "Plan rozwoju (jeszcze niedostępne)",
  "road": [
   [
    "Wiarygodność nadawcy",
    [
     "Powiązanie klucza z niezależnie potwierdzoną tożsamością osoby lub organizacji.",
     "Użytkownik zachowuje prywatność i kontrolę.",
     "Integralność treści i autentyczność tożsamości pozostają wyraźnie rozdzielone."
    ]
   ],
   [
    "Integracja z platformami",
    [
     "Rozszerzenia przeglądarek i API dla innych systemów.",
     "Współpraca z C2PA. Dzisiejszy eksport jest eksperymentalny.",
     "Przygotowanie do integracji z platformami społecznościowymi."
    ]
   ],
   [
    "Partnerstwa",
    [
     "Prezentacja działającej technologii potencjalnym partnerom.",
     "Niezależna walidacja technologiczna."
    ]
   ]
  ],
  "status": "Status: działający prototyp bez audytu bezpieczeństwa. Nie jest kwalifikowanym podpisem elektronicznym w rozumieniu eIDAS.",
  "contactH": "Kontakt i kod",
  "mail": "Napisz w sprawie współpracy",
  "repo": "Kod demonstratora na GitHubie",
  "site": "blueforhumanity.org",
  "licH": "Licencja i audyt",
  "licOff": "Kod tego demonstratora nie ma jeszcze otwartej licencji. Zasady korzystania opisuje README repozytorium.",
  "licOn": "Wyłącznie kod tego demonstratora i jego testy są dostępne na licencji Apache-2.0.",
  "licEx": "Licencja nie obejmuje reszty repozytorium, dokumentów protokołu, manifestu, koncepcji strategicznych ani marki i logo BLUE.",
  "audit": "Niezależny audyt bezpieczeństwa planujemy zlecić zewnętrznym ekspertom. Do tego czasu demonstrator służy do testów."
 },
 "en": {
  "h": "For partners",
  "lead": "BLUE Creator ID is a transparent way to record how content was made. Anyone can check for themselves that nothing was altered after signing.",
  "phil": "BLUE philosophy: decentralisation, independence, voluntary participation, privacy, and cooperation between humans and AI. No central monopolist, no mandatory account, no blockchain.",
  "start": "Start the demo",
  "what": [
   "How it works",
   "The history of a piece of content is a sequence of stages. Each stage holds a SHA-256 hash of the content, a declared action and level of human involvement, a timestamp and an Ed25519 signature. Stages are linked by hashes, so edits, removed middle stages and reordering are detected."
  ],
  "yesH": "What it confirms",
  "yes": [
   "That the content and its history are unchanged since signing.",
   "That every signature is valid.",
   "That within this chain the key is tied to the stated Creator ID."
  ],
  "noH": "What it does not confirm",
  "no": [
   "The real-world identity of the author.",
   "Whether the content is true.",
   "That a Creator ID belongs to a particular person."
  ],
  "techH": "Technical facts",
  "tech": [
   [
    "Protocol",
    "BLUE Creator ID v1.0 (PROTOCOL.md)"
   ],
   [
    "Backward compatibility",
    "Signatures in the older legacy-1.0 format can still be checked"
   ],
   [
    "Cryptography",
    "Ed25519, SHA-256"
   ],
   [
    "Implementations",
    "Python and JavaScript (Web Crypto)"
   ],
   [
    "Tests",
    "Automated tests cross-check the Python and JavaScript implementations. An independent audit is still ahead"
   ],
   [
    "Data",
    "Any file up to 10 MiB, up to 1,000 stages, one signer per chain"
   ],
   [
    "Infrastructure",
    "Static page or offline file. No backend, accounts or telemetry"
   ],
   [
    "Results",
    "VALID, INVALID, INCOMPLETE, ERROR"
   ]
  ],
  "tourH": "What to look at",
  "tour": [
   "A valid announcement and its edit history.",
   "A one-character change that immediately yields INVALID.",
   "Impersonation: the signature is valid but the key is foreign.",
   "Signing your own text without creating an account.",
   "Independent offline verification of the same file."
  ],
  "useH": "First use cases",
  "use": [
   "Announcements from organisations whose readers know the sender.",
   "A transparent history of how guides and learning materials were made.",
   "Lessons on disinformation and on what a digital signature really means.",
   "Recording the declared role of AI in producing content."
  ],
  "coopH": "Ways to work together",
  "coop": [
   [
    "Organisations and publishers",
    "A joint pilot using fictional or public announcements."
   ],
   [
    "Engineering teams",
    "Security review, an independent verifier implementation, integration tests."
   ],
   [
    "Funding partners",
    "Support for a security audit, the pilot and further development, without taking equity in BLUE."
   ]
  ],
  "roadH": "Roadmap (not available yet)",
  "road": [
   [
    "Sender credibility",
    [
     "Linking a key to the independently confirmed identity of a person or organisation.",
     "Users keep their privacy and control.",
     "Content integrity and identity authenticity stay clearly separate."
    ]
   ],
   [
    "Platform integration",
    [
     "Browser extensions and an API for other systems.",
     "Interoperability with C2PA. Today’s export is experimental.",
     "Preparation for integration with social platforms."
    ]
   ],
   [
    "Partnerships",
    [
     "Presenting the working technology to potential partners.",
     "Independent technical validation."
    ]
   ]
  ],
  "status": "Status: working prototype, not security-audited. Not a qualified electronic signature under eIDAS.",
  "contactH": "Contact and code",
  "mail": "Write about working together",
  "repo": "Demonstrator code on GitHub",
  "site": "blueforhumanity.org",
  "licH": "License and audit",
  "licOff": "The code of this demonstrator has no open-source license yet. Terms of use are described in the repository README.",
  "licOn": "Only the code of this demonstrator and its tests is available under the Apache-2.0 license.",
  "licEx": "The license does not cover the rest of the repository, the protocol documents, the manifesto, strategic concepts, or the BLUE brand and logo.",
  "audit": "We plan to commission an independent security audit from external experts. Until then the demonstrator is for testing."
 },
 "de": {
  "h": "Für Partner",
  "lead": "BLUE Creator ID ist ein nachvollziehbarer Weg, festzuhalten, wie ein Inhalt entstanden ist. Jeder kann selbst prüfen, ob nach dem Signieren etwas verändert wurde.",
  "phil": "Philosophie von BLUE: Dezentralität, Unabhängigkeit, Freiwilligkeit, Privatsphäre und Zusammenarbeit von Mensch und KI. Kein zentraler Monopolist, kein Pflichtkonto, keine Blockchain.",
  "start": "Demo starten",
  "what": [
   "So funktioniert es",
   "Die Geschichte eines Inhalts ist eine Folge von Stufen. Jede Stufe enthält einen SHA-256-Hash des Inhalts, Angaben zu Tätigkeit und menschlicher Beteiligung, einen Zeitpunkt und eine Ed25519-Signatur. Die Stufen sind über Hashes verkettet. Änderungen, entfernte mittlere Stufen und Umstellungen fallen auf."
  ],
  "yesH": "Was bestätigt wird",
  "yes": [
   "Dass Inhalt und Verlauf seit dem Signieren unverändert sind.",
   "Dass alle Signaturen gültig sind.",
   "Dass der Schlüssel in dieser Kette mit der angegebenen Creator ID verknüpft ist."
  ],
  "noH": "Was nicht bestätigt wird",
  "no": [
   "Die echte Identität des Urhebers.",
   "Ob der Inhalt wahr ist.",
   "Dass eine Creator ID einer bestimmten Person gehört."
  ],
  "techH": "Technische Eckdaten",
  "tech": [
   [
    "Protokoll",
    "BLUE Creator ID v1.0 (PROTOCOL.md)"
   ],
   [
    "Abwärtskompatibilität",
    "Signaturen im älteren Format legacy-1.0 lassen sich weiterhin prüfen"
   ],
   [
    "Kryptografie",
    "Ed25519, SHA-256"
   ],
   [
    "Implementierungen",
    "Python und JavaScript (Web Crypto)"
   ],
   [
    "Tests",
    "Automatische Tests gleichen die Implementierungen in Python und JavaScript ab. Ein unabhängiges Audit steht noch aus"
   ],
   [
    "Daten",
    "Beliebige Dateien bis 10 MiB, bis zu 1000 Stufen, ein Signierer pro Kette"
   ],
   [
    "Infrastruktur",
    "Statische Seite oder Offline-Datei. Kein Backend, keine Konten, keine Telemetrie"
   ],
   [
    "Ergebnisse",
    "VALID, INVALID, INCOMPLETE, ERROR"
   ]
  ],
  "tourH": "Was Sie sich ansehen sollten",
  "tour": [
   "Eine gültige Mitteilung mit Änderungsverlauf.",
   "Ein geändertes Zeichen, das sofort zu INVALID führt.",
   "Nachahmung: Die Signatur ist gültig, der Schlüssel aber fremd.",
   "Eigenen Text signieren, ohne ein Konto anzulegen.",
   "Unabhängige Offline-Prüfung derselben Datei."
  ],
  "useH": "Erste Einsatzfelder",
  "use": [
   "Mitteilungen von Organisationen, deren Leser den Absender kennen.",
   "Nachvollziehbare Entstehungsgeschichte von Ratgebern und Lernmaterialien.",
   "Unterricht über Desinformation und darüber, was eine digitale Signatur wirklich aussagt.",
   "Dokumentation der angegebenen Rolle von KI bei der Erstellung."
  ],
  "coopH": "Möglichkeiten der Zusammenarbeit",
  "coop": [
   [
    "Organisationen und Herausgeber",
    "Ein gemeinsamer Pilot mit fiktiven oder öffentlichen Mitteilungen."
   ],
   [
    "Technische Teams",
    "Sicherheitsprüfung, eine unabhängige Prüfer-Implementierung, Integrationstests."
   ],
   [
    "Förderpartner",
    "Unterstützung für Sicherheitsaudit, Pilot und Weiterentwicklung, ohne Beteiligung an BLUE."
   ]
  ],
  "roadH": "Fahrplan (noch nicht verfügbar)",
  "road": [
   [
    "Glaubwürdigkeit des Absenders",
    [
     "Verknüpfung eines Schlüssels mit der unabhängig bestätigten Identität einer Person oder Organisation.",
     "Nutzende behalten Privatsphäre und Kontrolle.",
     "Integrität des Inhalts und Echtheit der Identität bleiben klar getrennt."
    ]
   ],
   [
    "Integration in Plattformen",
    [
     "Browser-Erweiterungen und eine API für andere Systeme.",
     "Zusammenspiel mit C2PA. Der heutige Export ist experimentell.",
     "Vorbereitung auf die Integration in soziale Plattformen."
    ]
   ],
   [
    "Partnerschaften",
    [
     "Vorstellung der funktionierenden Technologie bei möglichen Partnern.",
     "Unabhängige technische Validierung."
    ]
   ]
  ],
  "status": "Stand: funktionsfähiger Prototyp ohne Sicherheitsaudit. Keine qualifizierte elektronische Signatur nach eIDAS.",
  "contactH": "Kontakt und Code",
  "mail": "Wegen Zusammenarbeit schreiben",
  "repo": "Code des Demonstrators auf GitHub",
  "site": "blueforhumanity.org",
  "licH": "Lizenz und Audit",
  "licOff": "Für den Code dieses Demonstrators gibt es noch keine Open-Source-Lizenz. Die Nutzungsbedingungen stehen in der README des Repositorys.",
  "licOn": "Ausschließlich der Code dieses Demonstrators und seiner Tests steht unter der Lizenz Apache-2.0.",
  "licEx": "Die Lizenz umfasst weder das übrige Repository noch die Protokolldokumente, das Manifest, strategische Konzepte oder Marke und Logo von BLUE.",
  "audit": "Ein unabhängiges Sicherheitsaudit soll an externe Fachleute vergeben werden. Bis dahin dient der Demonstrator Testzwecken."
 }
};
globalThis.BlueLicenseActive = false;
