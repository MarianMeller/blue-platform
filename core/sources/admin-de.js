// SHA-256 covers the UTF-8 excerpt, without a trailing newline.
const adminSources = {
  "act": {
    "label": "§ 35 Satz 1 VwVfG · Verwaltungsakt",
    "url": "https://www.gesetze-im-internet.de/vwvfg/__35.html",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "version": "Lesestand 03.12.2026. Die für den Fall geltende Fassung ist gesondert zu prüfen.",
    "excerpt": "zur Regelung eines Einzelfalls auf dem Gebiet des öffentlichen Rechts",
    "excerptSha256": "a1d2e24356b21268a8de60e4f82044bafa072bfa40ea5ed53a9562940026af1c"
  },
  "notice": {
    "label": "§ 37 Abs. 6 VwVfG · Rechtsbehelfsbelehrung",
    "url": "https://www.gesetze-im-internet.de/vwvfg/__37.html",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "version": "Lesestand 03.12.2026. Die für den Fall geltende Fassung ist gesondert zu prüfen.",
    "excerpt": "über die Behörde oder das Gericht, bei denen der Rechtsbehelf einzulegen ist",
    "excerptSha256": "92531218b31e5351ebc691ff82df38524d9cdf3c3cd10600acb9acbc7a49907a"
  },
  "reasons": {
    "label": "§ 39 Abs. 1 und 2 VwVfG · Gründe und Ausnahmen",
    "url": "https://www.gesetze-im-internet.de/vwvfg/__39.html",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "version": "Lesestand 03.12.2026. Die für den Fall geltende Fassung ist gesondert zu prüfen.",
    "excerpt": "In der Begründung sind die wesentlichen tatsächlichen und rechtlichen Gründe mitzuteilen",
    "excerptSha256": "25ab2d6af6da183a1d157cfeaf3600c77a1ca3cbc6c1d2728c5bc2509fcbc65f"
  },
  "preliminary": {
    "label": "§ 68 VwGO · Vorverfahren und Ausnahmen",
    "url": "https://www.gesetze-im-internet.de/vwgo/__68.html",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "version": "Lesestand 03.12.2026. Die für den Fall geltende Fassung ist gesondert zu prüfen.",
    "excerpt": "Einer solchen Nachprüfung bedarf es nicht, wenn ein Gesetz dies bestimmt",
    "excerptSha256": "87bfed2f07ae71382b9437864c90911371a0d2b5247e66230e76d72ceb6d0e47"
  },
  "ni": {
    "label": "Niedersächsische Justiz · Vor einem Klageverfahren",
    "url": "https://justizportal.niedersachsen.de/startseite/gerichte_und_staatsanwaltschaften/verwaltungsgerichtsbarkeit/verwaltungsgerichtsprozess/verwaltungsgerichtsprozess-156679.html",
    "jurisdiction": "DE-NI",
    "checked": "2026-12-03",
    "version": "Lesestand 03.12.2026. Die für den Fall geltende Fassung ist gesondert zu prüfen.",
    "excerpt": "Oft kann deshalb gegen einen belastenden bzw. ablehnenden Bescheid der Behörde sogleich Klage beim Verwaltungsgericht erhoben werden.",
    "excerptSha256": "787bd6c25bb974693c6bc49cc7f0f94bc5dae745118721aed8a1c1960430ff9d"
  },
  "njg": {
    "label": "§ 80 Abs. 1–3 NJG · Landesrecht, Lesefassung bei anwalt24",
    "url": "https://www.anwalt24.de/gesetze/njg/80",
    "jurisdiction": "DE-NI",
    "checked": "2026-12-03",
    "version": "Lesestand 03.12.2026. Die für den Fall geltende Fassung ist gesondert zu prüfen.",
    "excerpt": "des Baugesetzbuchs und der Niedersächsischen Bauordnung",
    "excerptSha256": "43cbd592171aff42df25e8c24bfeae843214d48f81632b0fa8d8ea64a31b9d98"
  },
  "stateLaw": {
    "label": "NI-VORIS · Amtlicher Zugang zu den Landesvorschriften",
    "url": "https://www.mk.niedersachsen.de/startseite/service/rechts_und_verwaltungsvorschriften/voris/niedersachsisches-vorschrifteninformationssystem-ni-voris-88457.html",
    "jurisdiction": "DE-NI",
    "checked": "2026-12-03",
    "version": "Lesestand 03.12.2026. Die für den Fall geltende Fassung ist gesondert zu prüfen.",
    "excerpt": "NI-VORIS ist das Niedersächsische Vorschrifteninformationssystem",
    "excerptSha256": "1dc6ae9e2fce6d13faa3336f6b7bd845ca67cc8bd1b7ca5e3a590bcca06e4377"
  },
  "objection": {
    "label": "§ 70 Abs. 1 VwGO · Widerspruch, Frist und Form",
    "url": "https://www.gesetze-im-internet.de/vwgo/BJNR000170960.html",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "version": "Lesestand 03.12.2026. Die für den Fall geltende Fassung ist gesondert zu prüfen.",
    "excerpt": "Der Widerspruch ist innerhalb eines Monats, nachdem der Verwaltungsakt dem Beschwerten bekanntgegeben worden ist",
    "excerptSha256": "860b058deab34b895514001fa3b073d2e744890daeb13b6464dd145cdc925d45"
  },
  "court": {
    "label": "§ 74 Abs. 1 und 2 VwGO · Klagefrist",
    "url": "https://www.gesetze-im-internet.de/vwgo/__74.html",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "version": "Lesestand 03.12.2026. Die für den Fall geltende Fassung ist gesondert zu prüfen.",
    "excerpt": "innerhalb eines Monats nach Bekanntgabe des Verwaltungsakts",
    "excerptSha256": "02d71668a0cf3dd555bacf02086a3d786d397cba93f9f89ccf50e7ba5288e04e"
  },
  "incomplete": {
    "label": "§ 58 VwGO · Fehlende oder fehlerhafte Belehrung",
    "url": "https://www.gesetze-im-internet.de/vwgo/__58.html",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "version": "Lesestand 03.12.2026. Die für den Fall geltende Fassung ist gesondert zu prüfen.",
    "excerpt": "Ist die Belehrung unterblieben oder unrichtig erteilt",
    "excerptSha256": "977dba3fe7ce7813695f032b6e1f97f641878c0b99d784bcb88526ca5a2c3484"
  },
  "plan": {
    "label": "§ 30 Abs. 1–3 BauGB · Bebauungspläne",
    "url": "https://www.gesetze-im-internet.de/bbaug/__30.html",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "version": "Lesestand 03.12.2026. Die für den Fall geltende Fassung ist gesondert zu prüfen.",
    "excerpt": "wenn es diesen Festsetzungen nicht widerspricht und die Erschließung gesichert ist",
    "excerptSha256": "8568947aa8bdb268ecc9209d4c07e6d92365823a66e45028abcdc5c17aee9c20"
  },
  "bauamt": {
    "label": "Stadt Hannover · Hinweise zum Bauantragsverfahren und Widerspruch",
    "url": "https://hannover.gov.de/buergerservice/dienstleistungen/bauantragsverfahren-900000148-0.html",
    "jurisdiction": "DE-NI",
    "checked": "2026-12-03",
    "version": "Lesestand 03.12.2026. Die für den Fall geltende Fassung ist gesondert zu prüfen.",
    "excerpt": "Eine einfache E-Mail reicht hierzu grundsätzlich nicht aus.",
    "excerptSha256": "de51619329cb565c210728b1dce2d74589df29f921cf175544a5d0c8ecdf13ec"
  },
  "registration": {
    "label": "§ 18 Abs. 1 BMG · Eigene Meldebescheinigung",
    "url": "https://www.gesetze-im-internet.de/bmg/__18.html",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "version": "§ 18 BMG in dieser Fassung seit 01.05.2022 (Art. 5 des 2. BMGÄndG, BGBl. I S. 530).",
    "excerpt": "Die Meldebehörde erteilt der betroffenen Person auf deren Antrag eine schriftliche oder elektronische Meldebescheinigung.",
    "excerptSha256": "cf5f8286d4237a3d622b10acaad5244d85996b869d83e180f0dbb17463d7ea76",
    "effectiveFrom": "2022-05-01"
  },
  "meldeamt": {
    "label": "Stadt Hannover · Unterlagen für die Meldebescheinigung",
    "url": "https://hannover.gov.de/buergerservice/dienstleistungen/meldebescheinigung-900000026-0.html?myMedium=1",
    "jurisdiction": "DE-NI",
    "checked": "2026-12-03",
    "version": "Lesestand 03.12.2026. Die für den Fall geltende Fassung ist gesondert zu prüfen.",
    "excerpt": "Ihr Personalausweis oder Reisepass.",
    "excerptSha256": "f06f5807b523dc7286904c25e74c54feb5dc79412efac9bcb85e3964a876a4e2"
  },
  "help": {
    "label": "Justiz-Services · Beratungshilfe und weitere Beratungsangebote",
    "url": "https://service.justiz.de/beratungshilfe",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "version": "Lesestand 03.12.2026. Die für den Fall geltende Fassung ist gesondert zu prüfen.",
    "excerpt": "Kostengünstige Beratungsstellen finden",
    "excerptSha256": "eb6c3f249ca70ff69f9a5f43c38d504d10a2c093c11078e8d8e68db60fb4af7d"
  },
  "courtHelp": {
    "label": "Verwaltungsgericht Hannover · Aufgaben der Rechtsantragstelle",
    "url": "https://www.verwaltungsgericht-hannover.niedersachsen.de/gericht/rechtsantragstelle/rechtsantragstelle-71415.html",
    "jurisdiction": "DE-NI",
    "checked": "2026-12-03",
    "version": "Lesestand 03.12.2026. Die für den Fall geltende Fassung ist gesondert zu prüfen.",
    "excerpt": "Bitte bringen Sie alle das Verfahren betreffenden Unterlagen mit",
    "excerptSha256": "dd0e87665f7c4b8de6ab2b62bda6cf6e12554d9433928889b8d162733e2fa164"
  }
};
