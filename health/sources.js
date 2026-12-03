// SHA-256 of each quoted passage, UTF-8 without a trailing newline.
const healthSources = {
  "act": {
    "label": "§ 31 Satz 1 SGB X · Verwaltungsakt",
    "url": "https://www.gesetze-im-internet.de/sgb_10/__31.html",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "version": "Satz 1 gilt seit 01.01.1981.",
    "excerpt": "zur Regelung eines Einzelfalles auf dem Gebiet des öffentlichen Rechts",
    "excerptSha256": "ae4e29d6a1c9b3c75430073247fd8deb568d8a5575516d2a73b43eef815087ab"
  },
  "reasons": {
    "label": "§ 35 Abs. 1 und 2 SGB X · Begründung und Ausnahmen",
    "url": "https://www.gesetze-im-internet.de/sgb_10/__35.html",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "version": "Konsolidierter Text am Prüftag. Für ältere Bescheide ist die damalige Fassung zu prüfen.",
    "excerpt": "die wesentlichen tatsächlichen und rechtlichen Gründe",
    "excerptSha256": "480d751d240706a5885907775d2cf85224af47012f258d528983d6c4cf65dce2"
  },
  "remedy": {
    "label": "§ 84 Abs. 1 SGG · Widerspruch, Frist und Form",
    "url": "https://www.gesetze-im-internet.de/sgg/__84.html",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "version": "Fassung in Kraft seit 01.01.2024.",
    "excerpt": "binnen eines Monats, nachdem der Verwaltungsakt dem Beschwerten bekanntgegeben worden ist",
    "excerptSha256": "9c194cee777a3a2dfdc8fa97015f31e28b6031af1c5c5444c52a3e657b3c75d4"
  },
  "notice": {
    "label": "§ 66 SGG · Rechtsbehelfsbelehrung",
    "url": "https://www.gesetze-im-internet.de/sgg/__66.html",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "version": "Fassung in Kraft seit 01.04.2005.",
    "excerpt": "Ist die Belehrung unterblieben oder unrichtig erteilt",
    "excerptSha256": "977dba3fe7ce7813695f032b6e1f97f641878c0b99d784bcb88526ca5a2c3484"
  },
  "service": {
    "label": "§ 37 Abs. 2 SGB X · Bekanntgabe",
    "url": "https://www.gesetze-im-internet.de/sgb_10/__37.html",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "version": "Fassung geprüft für den Pilotstand. Die Viertagesregel für Inlandspost gilt seit 01.01.2025.",
    "excerpt": "am vierten Tag nach der Aufgabe zur Post",
    "excerptSha256": "f486fb246db3a3db014c4c8e4a2afefd5a657014ee960a6a8ff3457326dc0c31"
  },
  "court": {
    "label": "§ 87 Abs. 1 und 2 SGG · Klagefrist",
    "url": "https://www.gesetze-im-internet.de/sgg/__87.html",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "version": "Konsolidierter Text am Prüftag. Für ältere Bescheide ist die damalige Fassung zu prüfen.",
    "excerpt": "beginnt die Frist mit der Bekanntgabe des Widerspruchsbescheids",
    "excerptSha256": "953291879bd3b64ba58855b785e09229a0d77b33e9828149d09844bded43f327"
  },
  "aids": {
    "label": "§ 33 Abs. 1 SGB V · Hilfsmittel",
    "url": "https://www.gesetze-im-internet.de/sgb_5/__33.html",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "version": "Konsolidierter Text am Prüftag. Für ältere Bescheide ist die damalige Fassung zu prüfen.",
    "excerpt": "die im Einzelfall erforderlich sind, um den Erfolg der Krankenbehandlung zu sichern",
    "excerptSha256": "42eb28c2d683244d4fe640452f95148595a9e64fc79d852fac11388bc2bf499f"
  },
  "aidsGuide": {
    "label": "G-BA · Hilfsmittel-Richtlinie",
    "url": "https://www.g-ba.de/richtlinien/13/",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "version": "Veröffentlichte Fassung in Kraft seit 16.05.2025 (BAnz AT 15.05.2025 B2).",
    "excerpt": "Die Richtlinie regelt die Verordnung von Hilfsmitteln",
    "excerptSha256": "fd488342c269fdfc6db90a384edd0e14669341d5dde056944e26cd114b8a6d39"
  },
  "nursing": {
    "label": "§ 37 Abs. 1, 1a und 2 SGB V · Häusliche Krankenpflege",
    "url": "https://www.gesetze-im-internet.de/sgb_5/__37.html",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "version": "Konsolidierter Text am Prüftag. Für ältere Bescheide ist die damalige Fassung zu prüfen.",
    "excerpt": "wenn diese zur Sicherung des Ziels der ärztlichen Behandlung erforderlich ist",
    "excerptSha256": "4a905cd80244b52f9f6247ece9691c5174eb43933ad0442006a8b49db30e1d74"
  },
  "nursingGuide": {
    "label": "G-BA · Häusliche Krankenpflege-Richtlinie",
    "url": "https://www.g-ba.de/richtlinien/11/",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "version": "Veröffentlichte Fassung in Kraft seit 12.12.2025 (BAnz AT 11.12.2025 B2).",
    "excerpt": "deren Dauer und deren Genehmigung durch die Krankenkassen",
    "excerptSha256": "884225c7657e5ab08a929aa7f12af1aded48ec6d0100b16d6bdc0b3b2cb1228c"
  },
  "refund": {
    "label": "§ 13 Abs. 3 SGB V · Selbstbeschaffte Leistungen",
    "url": "https://www.gesetze-im-internet.de/sgb_5/__13.html",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "version": "Konsolidierter Text am Prüftag. Für ältere Bescheide ist die damalige Fassung zu prüfen.",
    "excerpt": "und sind dadurch Versicherten für die selbstbeschaffte Leistung Kosten entstanden",
    "excerptSha256": "e2cd964c4392df7c1cdf77b509eed73467902bb8a57d4c4cbb72b0c9e27601f0"
  },
  "guidelines": {
    "label": "G-BA · Richtlinien nach Leistungsbereich",
    "url": "https://www.g-ba.de/richtlinien/",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "version": "Verzeichnis am Prüftag. Einträge können sich ändern.",
    "excerpt": "Außer Kraft getretene Richtlinien anzeigen",
    "excerptSha256": "c18d44a3cca424b51cc3188ceb84c9480f182bcce21f69370cb6bde90d95497a"
  },
  "funds": {
    "label": "GKV-Spitzenverband · Krankenkassenliste (PDF)",
    "url": "https://www.gkv-spitzenverband.de/krankenkassenliste.pdf",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "version": "Verzeichnis am Prüftag. Einträge können sich ändern.",
    "excerpt": "Krankenkassenliste",
    "excerptSha256": "0334e686e5242880d86f6d860539a5ccefe02dd962d49cede96c7c6ca00ca1b8"
  },
  "tk": {
    "label": "Techniker Krankenkasse · Satzung und Nachträge",
    "url": "https://www.tk.de/techniker/unternehmensseiten/unternehmen/ueber-die-tk/satzung-tk-2024400",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "version": "Fundstelle der TK. Gültigkeit im konkreten Nachtrag nachsehen.",
    "excerpt": "Satzungsnachträge der Techniker Krankenkasse",
    "excerptSha256": "edea9af6cfcee028f0502bf9a1146d2766cfb7eb16121f8c5f08684e3042567c"
  },
  "tkRollator": {
    "label": "Techniker Krankenkasse · Rollator und Vertragslieferanten",
    "url": "https://www.tk.de/techniker/versicherung/tk-leistungen/weitere-leistungen/hilfsmittel/rollatoren/uebernimmt-tk-kosten-fuer-rollator-2004428",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "version": "Serviceinformation vom 02.05.2025. Gilt nur für die TK.",
    "excerpt": "über einen Vertragslieferanten der TK beziehen",
    "excerptSha256": "3baade277911da9fcc6eb93bcf3efda0352668d5644ff34ff3b0c01ac69d58d5"
  },
  "overview": {
    "label": "Bundesgesundheitsportal · Widerspruch und private Versicherung",
    "url": "https://gesund.bund.de/wege-im-gesundheitswesen/erwachsenenleben/patientenrechte/widerspruch",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "version": "Information vom 20.04.2026. Zitat im Abschnitt für Privatversicherte.",
    "excerpt": "Dafür gibt es allerdings kein offizielles Widerspruchsverfahren",
    "excerptSha256": "a3f8edc7624a059f668f3f1312ff1ec12c1894a00de01215ffaa37180a44a928"
  },
  "guide": {
    "label": "Bundesgesundheitsportal · Widerspruch gegen Bescheide",
    "url": "https://gesund.bund.de/widerspruch-bescheid-krankenkasse",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "version": "Patienteninformation vom 10.11.2025, mit der Stiftung UPD erstellt.",
    "excerpt": "Die Begründung können Sie nachreichen",
    "excerptSha256": "ab4be3dfb8de825cb8de3eae97cb45f7a187a09fc90627dc40f90348c6f6716a"
  },
  "upd": {
    "label": "Stiftung UPD · Telefonische Patientenberatung",
    "url": "https://patientenberatung.de/beratungsangebot/telefonische-beratung/",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "version": "Verzeichnis am Prüftag. Einträge können sich ändern.",
    "excerpt": "deutschlandweit kostenfreies Beratungstelefon",
    "excerptSha256": "5d26bcd3b376923aedf77ea11d4899bf74adb67f61e0602de7d722e73a0dc296"
  },
  "advice": {
    "label": "Verbraucherzentrale · Beratung nach Bundesland",
    "url": "https://www.verbraucherzentrale.de/beratung",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "version": "Verzeichnis am Prüftag. Einträge können sich ändern.",
    "excerpt": "um regionale Angebote und Services zu sehen",
    "excerptSha256": "0433ff35b1213ae26c3bec02ee6f5783179fa9610308397da90ae3b0a0f51e80"
  },
  "pkv": {
    "label": "Ombudsmann Private Kranken- und Pflegeversicherung · Schlichtung",
    "url": "https://www.pkv-ombudsmann.de/",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "version": "Verzeichnis am Prüftag. Einträge können sich ändern.",
    "excerpt": "Voraussetzungen",
    "excerptSha256": "7f746fc447571d1b7a03fa4beddab596c04284b79a826540cad9b45d89880c5b"
  }
};
