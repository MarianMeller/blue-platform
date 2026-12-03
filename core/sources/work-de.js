// SHA-256 of each quoted UTF-8 excerpt, without a trailing newline.
const workSources = {
  "dismiss": {
    "label": "§ 4 KSchG · Klage beim Arbeitsgericht",
    "url": "https://www.gesetze-im-internet.de/kschg/BJNR004990951.html",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "version": "Konsolidierter Wortlaut am Prüftag. Geltung am Ereignistag gesondert prüfen.",
    "excerpt": "innerhalb von drei Wochen nach Zugang der schriftlichen Kündigung Klage beim Arbeitsgericht",
    "excerptSha256": "adaf2b4e1e2df9ea7af352b75311cb47393eea2b50bf351d1c7b2f44466c645d"
  },
  "dismissHelp": {
    "label": "BMAS · Kündigungsschutz",
    "url": "https://bmas.bund.de/DE/Arbeit/Arbeitsrecht/Arbeitnehmerrechte/Kuendigungsschutz/kuendigungsschutz.html",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "version": "Informationsseite in der am Prüftag abgerufenen Fassung.",
    "excerpt": "Wer sich gegen eine Kündigung wehren möchte, muss innerhalb von drei Wochen nach Zugang Klage beim Arbeitsgericht erheben.",
    "excerptSha256": "234ca8fd9f66af4ef3429df3242a5233cbd16a85f449eb499b8d2be4d02b197e"
  },
  "written": {
    "label": "§ 623 BGB · Schriftform",
    "url": "https://www.gesetze-im-internet.de/bgb/__623.html",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "version": "Konsolidierter Wortlaut am Prüftag. Geltung am Ereignistag gesondert prüfen.",
    "excerpt": "die elektronische Form ist ausgeschlossen.",
    "excerptSha256": "2e592a669f0a949e4f6d5d6ac22e015dbbd2d39162a4f9f3518d57467a051643"
  },
  "jobseek": {
    "label": "§ 38 Abs. 1 SGB III · Arbeitsuchendmeldung",
    "url": "https://www.gesetze-im-internet.de/sgb_3/__38.html",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "version": "Konsolidierter Wortlaut am Prüftag. Geltung am Ereignistag gesondert prüfen.",
    "excerpt": "innerhalb von drei Tagen nach Kenntnis des Beendigungszeitpunktes",
    "excerptSha256": "cb84a1f718160ebf4b4dd1662ef3196520013a119fac07f98b5076a23581286e"
  },
  "unemployed": {
    "label": "Bundesagentur für Arbeit · Arbeitslosmeldung",
    "url": "https://www.arbeitsagentur.de/arbeitslos-arbeit-finden/arbeitslosengeld/ihre-schritte-wenn-sie-arbeitslos-werden/wie-sie-sich-arbeitslos-melden",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "version": "Informationsseite in der am Prüftag abgerufenen Fassung.",
    "excerpt": "Spätestens am ersten Tag Ihrer Arbeitslosigkeit sollten Sie sich arbeitslos melden.",
    "excerptSha256": "234ee0fde91ea0f8994709a97b7a1638c1a342a513462454487db0d5abf25996"
  },
  "fixed": {
    "label": "§ 17 TzBfG · Ende eines befristeten Vertrags",
    "url": "https://www.gesetze-im-internet.de/tzbfg/__17.html",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "version": "Konsolidierter Wortlaut am Prüftag. Geltung am Ereignistag gesondert prüfen.",
    "excerpt": "innerhalb von drei Wochen nach dem vereinbarten Ende des befristeten Arbeitsvertrages",
    "excerptSha256": "3f45af93ef92221bcb2a505df20f7a127f84900b02d4480c1065613952974a76"
  },
  "contract": {
    "label": "§ 611a BGB · Arbeitsvertrag",
    "url": "https://www.gesetze-im-internet.de/bgb/__611a.html",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "version": "Konsolidierter Wortlaut am Prüftag. Geltung am Ereignistag gesondert prüfen.",
    "excerpt": "Für die Feststellung, ob ein Arbeitsvertrag vorliegt, ist eine Gesamtbetrachtung aller Umstände vorzunehmen.",
    "excerptSha256": "20c46936f482feaea9ee9b73b8acefc66e92f9e7051e7c0b0a55009ec3a7bd98"
  },
  "hours": {
    "label": "§ 3 ArbZG · Arbeitszeit",
    "url": "https://www.gesetze-im-internet.de/arbzg/__3.html",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "version": "§ 3 in der Fassung vom 01.07.1994. Siehe auch Satz 2 zum Ausgleich.",
    "excerpt": "Die werktägliche Arbeitszeit der Arbeitnehmer darf acht Stunden nicht überschreiten.",
    "excerptSha256": "199d949d26b00ede1b5910e0d9cc9901bba15fc6b8c6fa2a41bc64ff86a483d8"
  },
  "pay": {
    "label": "Bundesarbeitsgericht · 5 AZR 359/21, Pressemitteilung 16/22",
    "url": "https://www.bundesarbeitsgericht.de/presse/darlegungs-und-beweislast-im-ueberstundenverguetungsprozess/",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "version": "Entscheidung vom 04.05.2022.",
    "excerpt": "ausdrücklich oder konkludent angeordnet, geduldet oder nachträglich gebilligt",
    "excerptSha256": "deadc332e79b9e33a68a4a7cf8fbf4f6368c65c3c140699fa76bae6b8502016b"
  },
  "complaint": {
    "label": "§ 84 BetrVG · Beschwerde im Betrieb",
    "url": "https://www.gesetze-im-internet.de/betrvg/__84.html",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "version": "Konsolidierter Wortlaut am Prüftag. Geltung am Ereignistag gesondert prüfen.",
    "excerpt": "Er kann ein Mitglied des Betriebsrats zur Unterstützung oder Vermittlung hinzuziehen.",
    "excerptSha256": "f03516417b65f78f45e6745278791e386375c2cd37ab6748619ebda3796cdff2"
  },
  "agg": {
    "label": "§ 13 Abs. 1 AGG · Beschwerdestelle",
    "url": "https://www.gesetze-im-internet.de/agg/__13.html",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "version": "Konsolidierter Wortlaut am Prüftag. Geltung am Ereignistag gesondert prüfen.",
    "excerpt": "wegen eines in § 1 genannten Grundes benachteiligt fühlen.",
    "excerptSha256": "6ca0222d7cfd1e00a9391b553a3199a6b41b88db6645cb01463177d48ca07ec5"
  },
  "grounds": {
    "label": "§ 1 AGG · Geschützte Merkmale",
    "url": "https://www.gesetze-im-internet.de/agg/__1.html",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "version": "Konsolidierter Wortlaut am Prüftag. Geltung am Ereignistag gesondert prüfen.",
    "excerpt": "der Religion oder Weltanschauung, einer Behinderung, des Alters oder der sexuellen Identität",
    "excerptSha256": "544c38f75f10f6a559f9a72030e7b5e68cea3952f346ac12eea5dc9ed1f08a27"
  },
  "aggTime": {
    "label": "§ 15 Abs. 4 AGG · Schriftliche Geltendmachung",
    "url": "https://www.gesetze-im-internet.de/agg/__15.html",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "version": "Konsolidierter Wortlaut am Prüftag. Geltung am Ereignistag gesondert prüfen.",
    "excerpt": "innerhalb einer Frist von zwei Monaten schriftlich geltend gemacht",
    "excerptSha256": "8b9979d06da0f268460c0fad4dee21c58013182ad982fce9bdeee859a48f3abb"
  },
  "aggCourt": {
    "label": "§ 61b Abs. 1 ArbGG · Entschädigungsklage",
    "url": "https://www.gesetze-im-internet.de/arbgg/__61b.html",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "version": "Konsolidierter Wortlaut am Prüftag. Geltung am Ereignistag gesondert prüfen.",
    "excerpt": "innerhalb von drei Monaten, nachdem der Anspruch schriftlich geltend gemacht worden ist",
    "excerptSha256": "60f4a507f0a001eb1562bbaa7b2eba6264527fa35ebe7c05bd91f2f3902b71a3"
  },
  "finder": {
    "label": "Bundesinstitut für Berufsbildung · Anerkennungs-Finder",
    "url": "https://www.anerkennung-in-deutschland.de/de/interest/finder/profession",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "version": "Informationsseite in der am Prüftag abgerufenen Fassung.",
    "excerpt": "Das Informationsportal der Bundesregierung zur Anerkennung ausländischer Berufsqualifikationen",
    "excerptSha256": "c560ff1d71b8814462cf7ecc041651fab4b74ac888315e9f253cc9a7978b84d9"
  },
  "proof": {
    "label": "§ 5 BQFG · Unterlagen im Anwendungsbereich dieser Vorschrift",
    "url": "https://www.gesetze-im-internet.de/bqfg/__5.html",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "version": "Konsolidierter Wortlaut am Prüftag. Geltung am Ereignistag gesondert prüfen.",
    "excerpt": "im Ausland erworbene Ausbildungsnachweise",
    "excerptSha256": "a53484a223f2ffbe37da9875f5746a49a5d9a0061c124817ea37ec5d3a7a4601"
  },
  "alg": {
    "label": "§ 137 Abs. 1 SGB III · Arbeitslosengeld",
    "url": "https://www.gesetze-im-internet.de/sgb_3/__137.html",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "version": "Konsolidierter Wortlaut am Prüftag. Geltung am Ereignistag gesondert prüfen.",
    "excerpt": "die Anwartschaftszeit erfüllt hat.",
    "excerptSha256": "d65324159fdb35dceceb35a3b6c90f4c0a119d8c39d8c0c3507d8356837131c2"
  },
  "objection": {
    "label": "§ 84 Abs. 1 SGG · Widerspruch",
    "url": "https://www.gesetze-im-internet.de/sgg/__84.html",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "version": "Konsolidierter Wortlaut am Prüftag. Geltung am Ereignistag gesondert prüfen.",
    "excerpt": "Die Frist beträgt bei Bekanntgabe im Ausland drei Monate.",
    "excerptSha256": "3310cd33d406894041b54b4ad9af9e5b85a512ac54f0b96dfe9eeb66c5f78460"
  },
  "union": {
    "label": "DGB · Mitgliedsgewerkschaften",
    "url": "https://www.dgb.de/der-dgb/wer-wir-sind/",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "version": "Informationsseite in der am Prüftag abgerufenen Fassung.",
    "excerpt": "Gewerkschaft der Polizei",
    "excerptSha256": "bd761b70298ee0e2a94fc12ee97cd19a8b932f98414758fedb44a1dcb79c0c69"
  },
  "mobile": {
    "label": "Faire Mobilität · Arbeitsrechtliche Beratung",
    "url": "https://www.faire-mobilitaet.de/beratung/",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "version": "Informationsseite in der am Prüftag abgerufenen Fassung.",
    "excerpt": "Hier erhalten Sie Unterstützung zu arbeitsrechtlichen Fragen - bundesweit und in mehreren Sprachen.",
    "excerptSha256": "1c19967d58e57890419de1e2186c900bd7f1257c6b74df6b7ac0bbb2162cc13c"
  },
  "migration": {
    "label": "Faire Integration · Für Geflüchtete und Beschäftigte aus Drittstaaten",
    "url": "https://www.faire-integration.de/",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "version": "Informationsseite in der am Prüftag abgerufenen Fassung.",
    "excerpt": "Die Beratung wird kostenlos, anonym und in verschiedenen Herkunftssprachen angeboten.",
    "excerptSha256": "5db8ac307484d1e49611ce77d361556280be0f0418f9b0abb6831c4772885fef"
  },
  "consumer": {
    "label": "Verbraucherzentrale · Für zusätzliche Verbraucherfragen",
    "url": "https://www.verbraucherzentrale.de/beratung",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "version": "Informationsseite in der am Prüftag abgerufenen Fassung.",
    "excerpt": "Wählen Sie Ihr Bundesland",
    "excerptSha256": "1878835b0c42dd174b3bcc399fbec97b0551aab56295f45635a3648d58b1fdad"
  },
  "austria": {
    "label": "Arbeiterkammer Österreich · Arbeit und Recht",
    "url": "https://www.arbeiterkammer.at/beratung/arbeitundrecht/index.html",
    "jurisdiction": "AT",
    "checked": "2026-12-03",
    "version": "Informationsseite in der am Prüftag abgerufenen Fassung.",
    "excerpt": "Bundesland wählen",
    "excerptSha256": "d0f9226fcb161e4c2771b6516a36c93ede081bbfa85f25ee1ada942e6f0a6417"
  },
  "jobcenter": {
    "label": "§ 6d SGB II · Jobcenter",
    "url": "https://www.gesetze-im-internet.de/sgb_2/__6d.html",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "version": "Konsolidierter Wortlaut am Prüftag. Geltung am Ereignistag gesondert prüfen.",
    "excerpt": "führen die Bezeichnung Jobcenter.",
    "excerptSha256": "8c76902890d9ad854d2b60f32172902ea9b20ef5746d9486438ba9528d1c3164"
  }
};
