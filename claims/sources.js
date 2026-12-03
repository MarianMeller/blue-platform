// SHA-256 covers the quoted UTF-8 excerpt, without a trailing newline.
const claimsSources = {
  "register": {
    "label": "Bundesamt für Justiz · Registersuche",
    "url": "https://bundesjustizamt.de/DE/Themen/ZentraleRegister/Rechtsdienstleistungsregister/Rechtsdienstleistungsregister_node.html",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "excerpt": "Über die Registersuche können nach dem RDG",
    "excerptSha256": "99e2f3909b9b06bdb5a8c2447ac5550c17bf3222af0ac2ed828af42904ea2335"
  },
  "fake": {
    "label": "Verbraucherzentrale · falsche Absender",
    "url": "https://www.verbraucherzentrale.de/wissen/geld-versicherungen/kredit-schulden-insolvenz/inkassoforderungen-per-sms-oft-unserioes-13286",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "excerpt": "Die Betrüger benutzen in manchen Fällen die Namen seriöser Inkassounternehmen.",
    "excerptSha256": "5f902f0133e0bcbb0f5fe773e7ec7f522495cf9c8edbac5cf8aff063967084ec"
  },
  "rdg": {
    "label": "§ 13a RDG · Angaben im Inkassobrief",
    "url": "https://www.gesetze-im-internet.de/rdg/__13a.html",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "excerpt": "bei Verträgen unter konkreter Darlegung des Vertragsgegenstands und des Datums des Vertragsschlusses",
    "excerptSha256": "2d91460f01841805d3a02c71629b70482f56b5ad5c9680c1cb05caa00f85387a"
  },
  "cost": {
    "label": "§ 13e RDG · Erstattung von Inkassokosten",
    "url": "https://www.gesetze-im-internet.de/rdg/__13e.html",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "excerpt": "nur bis zur Höhe der Vergütung als Schaden ersetzt verlangen",
    "excerptSha256": "b8ea93a8ada983298c2b09f716b3725ceb27f8763ca57631e27850c14cee7376"
  },
  "rvg": {
    "label": "Nr. 2300 Abs. 2 VV RVG · Gebührensatz",
    "url": "https://www.gesetze-im-internet.de/rvg/anlage_1.html",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "excerpt": "wenn die Forderung innerhalb von zwei Wochen nach der ersten Zahlungsaufforderung beglichen wird",
    "excerptSha256": "76d7e9fc88433f65a7068932316b26e6e1685a1b22a3d1cf98f0028d6cf1cda5"
  },
  "value": {
    "label": "§ 13 RVG · Wertgebühr",
    "url": "https://www.gesetze-im-internet.de/rvg/__13.html",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "excerpt": "beträgt bei einem Gegenstandswert bis 500 Euro die Gebühr 51,50 Euro.",
    "excerptSha256": "6cc658412b348df61bcdf751a341c3f0c713c8cc554b7f36a0ae55cc34b85ac3"
  },
  "transition": {
    "label": "§ 60 RVG · anwendbare Fassung",
    "url": "https://www.gesetze-im-internet.de/rvg/__60.html",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "excerpt": "wenn der unbedingte Auftrag zur Erledigung derselben Angelegenheit vor dem Inkrafttreten einer Gesetzesänderung erteilt worden ist.",
    "excerptSha256": "8e2544a5efb7d13a3b7eb162654b1c0bf2060cd6a039fae05841405accf344ca"
  },
  "default": {
    "label": "§ 286 BGB · Verzug",
    "url": "https://www.gesetze-im-internet.de/bgb/__286.html",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "excerpt": "Der Mahnung bedarf es nicht, wenn",
    "excerptSha256": "4dc2b1adf1e4e6f17853ad45e0f210f0983a1f40f99b5fc157c1ab1070ceb53d"
  },
  "interest": {
    "label": "§ 288 BGB · Verzugszinsen",
    "url": "https://www.gesetze-im-internet.de/bgb/__288.html",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "excerpt": "Der Verzugszinssatz beträgt für das Jahr fünf Prozentpunkte über dem Basiszinssatz.",
    "excerptSha256": "ae5440e5b743040bfd1a3760167295b273cf32d13a4a4a697007c86c8e7e34da"
  },
  "period": {
    "label": "§ 195 BGB · regelmäßige Frist",
    "url": "https://www.gesetze-im-internet.de/bgb/__195.html",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "excerpt": "Die regelmäßige Verjährungsfrist beträgt drei Jahre.",
    "excerptSha256": "b124d671d9c94f510ea1391e4f058d9bbe44213a09e7084f514fc0ee617bd046"
  },
  "start": {
    "label": "§ 199 BGB · Fristbeginn",
    "url": "https://www.gesetze-im-internet.de/bgb/__199.html",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "excerpt": "mit dem Schluss des Jahres, in dem",
    "excerptSha256": "c216c50fca97569e3248363d086174766e158df03c742d92a8c7b636e1df155b"
  },
  "title": {
    "label": "§ 197 BGB · titulierte Ansprüche",
    "url": "https://www.gesetze-im-internet.de/bgb/__197.html",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "excerpt": "rechtskräftig festgestellte Ansprüche",
    "excerptSha256": "2efe932d32ffda3217b60fb597302d4c15e1e352b3ebba6572cb910f9d0e7420"
  },
  "suspend": {
    "label": "§ 204 BGB · Hemmung",
    "url": "https://www.gesetze-im-internet.de/bgb/__204.html",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "excerpt": "Zustellung des Mahnbescheids im Mahnverfahren",
    "excerptSha256": "08fa2b02c2015509cc119a7433929cea54112addfc1c9de32194e05645d45b4e"
  },
  "restart": {
    "label": "§ 212 BGB · Anerkenntnis",
    "url": "https://www.gesetze-im-internet.de/bgb/__212.html",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "excerpt": "durch Abschlagszahlung, Zinszahlung, Sicherheitsleistung oder in anderer Weise anerkennt",
    "excerptSha256": "05ffdb32f5c6cc5f8fbdc7eaf186985daec3c761c3eed80d3f909e6500cb91fe"
  },
  "defence": {
    "label": "§ 214 BGB · Wirkung der Verjährung",
    "url": "https://www.gesetze-im-internet.de/bgb/__214.html",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "excerpt": "Nach Eintritt der Verjährung ist der Schuldner berechtigt, die Leistung zu verweigern.",
    "excerptSha256": "1b59772c22f75817825830c426e02778038fd8f4c8e5262b8aa4b29787f0df0e"
  },
  "partial": {
    "label": "§ 367 BGB · Teilzahlung",
    "url": "https://www.gesetze-im-internet.de/bgb/__367.html",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "excerpt": "zunächst auf die Kosten, dann auf die Zinsen und zuletzt auf die Hauptleistung angerechnet.",
    "excerptSha256": "24687d35848d0e443ffca6d5e31af75affc6ce72b5dbd299f3e5fdb125b2dbd2"
  },
  "order": {
    "label": "§ 692 ZPO · Inhalt des Mahnbescheids",
    "url": "https://www.gesetze-im-internet.de/zpo/__692.html",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "excerpt": "dass das Gericht nicht geprüft hat, ob dem Antragsteller der geltend gemachte Anspruch zusteht",
    "excerptSha256": "2483ef930a99c37eb40f89f73c826c7409bfc869d403c5c05a101b58d2fd0f65"
  },
  "court": {
    "label": "Justiz-Services · Mahnbescheid erhalten",
    "url": "https://www.service.justiz.de/mahnbescheid-erhalten",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "excerpt": "Ihr Widerspruch muss innerhalb dieser 2 Wochen beim Gericht ankommen.",
    "excerptSha256": "f236db3bb0b5f08f34c89e09b0d33b259076bf0e780574ae9053e13cb982f14e"
  },
  "enforce": {
    "label": "Justiz Niedersachsen · Vollstreckungsbescheid",
    "url": "https://justizportal.niedersachsen.de/startseite/gerichte_und_staatsanwaltschaften/zivilgerichtsbarkeit/mahnverfahren/das-gerichtliche-mahnverfahren-156423.html",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "excerpt": "die vorläufige Zwangsvollstreckung zu betreiben.",
    "excerptSha256": "7afa36e6e0ceb4dafe910d0a129ff5b54b5ac25fda043ea45400c33a538214bc"
  },
  "check": {
    "label": "Verbraucherzentrale · Inkasso-Check",
    "url": "https://www.verbraucherzentrale.de/inkasso-check-start",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "excerpt": "Mit dem Inkasso-Check der Verbraucherzentrale können Sie Inkassoforderungen kostenlos überprüfen lassen",
    "excerptSha256": "7fa487f064a499544d4293bbe82c7ff3f21145fb0fdd92dfd3b716db832de242"
  },
  "advice": {
    "label": "Verbraucherzentrale · Beratung vor Ort",
    "url": "https://www.verbraucherzentrale.de/beratung",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "excerpt": "Wählen Sie Ihr Bundesland",
    "excerptSha256": "1878835b0c42dd174b3bcc399fbec97b0551aab56295f45635a3648d58b1fdad"
  },
  "bgh": {
    "label": "BGH · VIII ZR 138/23, Urteil vom 19.02.2025",
    "url": "https://juris.bundesgerichtshof.de/cgi-bin/rechtsprechung/document.py?Gericht=bgh&Art=pm&Datum=2025&nr=140720&linked=urt&Blank=1&file=dokument.pdf",
    "jurisdiction": "DE",
    "checked": "2026-12-03",
    "excerpt": "VIII ZR 138/23",
    "excerptSha256": "1f955f2537b98c309510d4b55c85d4efa1888b3754adc3883cc6f37824c43977"
  },
  "atGuide": {
    "label": "Österreich · Konsumentenfragen",
    "url": "https://www.konsumentenfragen.at/konsumentenfragen/Rund_um_den_Vertrag/Nach_dem_Kauf/Inkassobuero.html",
    "jurisdiction": "AT",
    "checked": "2026-12-03",
    "excerpt": "Inkassobüros sind private Dienstleistungsunternehmen",
    "excerptSha256": "6c48147cf859e60da03b8ccf99a9b8a0788bf93f59660af3596fe3939ccb5d92"
  },
  "atRegister": {
    "label": "Österreich · GISA",
    "url": "https://www.gisa.gv.at/gisa-public/content/gisastatic/verfahrensbeschreibung_oeffentliche_abfrage_de.html",
    "jurisdiction": "AT",
    "checked": "2026-12-03",
    "excerpt": "Öffentliche Abfrage aus dem GISA",
    "excerptSha256": "97a34cc37d6a3f7c253a9d2b1f7de2800ca2894e061106a302d1ea5323332493"
  }
};
