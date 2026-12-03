# BLUE ADMIN

Global layer design 1.1 · German-language navigation prototype · 3 December 2026

[Open the German navigator](https://marianmeller.github.io/blue-platform/admin/)

A municipal office asks for proof of identity. Another letter refuses an application and names a court. A third gives the applicant a right to object to the authority. All three arrive in official envelopes. BLUE ADMIN helps the reader find the sentence that determines which response, recipient and time limit to check.

Germany is the first country. The working examples cover a person's own registration certificate and a decision on their own building-permit application in Lower Saxony. ADMIN also contributes a reusable way to identify an authority, record service, inspect instructions and check a recipient across BLUE. Each domain supplies its own law, courts and routes. CLAIMS / DEBT remains the first proposed full pilot.

## Six confirmations

| Step | What the reader checks | Result |
| --- | --- | --- |
| 1. Identify | Jurisdiction, issuing authority, kind of letter, reference and issue date. Look for an actual decision, request, notice of hearing or decision on an earlier objection. | The reader confirms the classification or records that it is unclear. |
| 2. Find rules | Match the subject to procedural and substantive law, regional provisions, the local plan or instructions, and the version applicable to the case. | A correctable topic suggestion with links and cited passages. An unknown subject stays open. |
| 3. Compare | Put the actual requirement or reason beside the relevant rule. Identify an omitted page, attachment, factual finding or exception. | The reader records an excerpt and marks the evidence as clear, partial or unresolved. |
| 4. Check time and recipient | Read the remedy instructions or request. Identify service method, supporting evidence, date, recipient, form and any urgent procedure. | A checklist with the stated deadline, its possible trigger and remaining questions. A date printed on the letter alone cannot determine the last day. |
| 5. Choose | Review options to respond to a document request, prepare an objection where supported, take questions to an adviser or finish with a checklist. | The user chooses. Court routes lead to court guidance and a preparation note. |
| 6. Review | Read back the facts, evidence gaps, original sources and legal-information notice. Correct any earlier answer. | A separate confirmation reveals the editable draft or completes the checklist. The reader controls any subsequent submission. |

## German rule pack

| Letter | First question | Evidence and possible next step |
| --- | --- | --- |
| Request for proof of identity | Has the office already decided the application? | Record the requested proof, stated reply date and delivery channel. The local office's instructions supplement the statute governing the certificate. [Section 18 BMG](https://www.gesetze-im-internet.de/bmg/__18.html) · [Hannover certificate service](https://hannover.gov.de/buergerservice/dienstleistungen/meldebescheinigung-900000026-0.html?myMedium=1) |
| Refusal of the applicant's own building permit | Which part was refused, and which planning rule and plan does the office cite? Does the full notice provide for an objection? | One example concerns a building line in a local plan. Check the actual plan, the document and the version in force. Lower Saxony has exceptions to its general removal of preliminary proceedings, including specified building matters. A fee decision can follow a different route. [Section 30 BauGB](https://www.gesetze-im-internet.de/bbaug/__30.html) · [Section 80 NJG, reading copy](https://www.anwalt24.de/gesetze/njg/80) · [Hannover building authority](https://hannover.gov.de/buergerservice/dienstleistungen/bauantragsverfahren-900000148-0.html) |
| Refusal naming a court, or decision after an objection | Which court does the complete notice identify? Which event starts the period? | Read the remedy instructions on all pages. Section 74 distinguishes direct court action from action after service of an objection decision. Missing or incorrect instructions require an additional check. [Section 74 VwGO](https://www.gesetze-im-internet.de/vwgo/__74.html) · [Section 58 VwGO](https://www.gesetze-im-internet.de/vwgo/__58.html) · [Lower Saxony justice portal](https://justizportal.niedersachsen.de/startseite/gerichte_und_staatsanwaltschaften/verwaltungsgerichtsbarkeit/verwaltungsgerichtsprozess/verwaltungsgerichtsprozess-156679.html) |

Use the competent Land's procedure and special legislation. In Lower Saxony, start with § 1 NVwVfG for the relationship with the federal VwVfG and § 80 NJG for preliminary proceedings. Municipal instructions apply to the issuing municipality. The registration example in Hannover does not establish a rule for every municipal office. Individual legal judgments still require the complete file. [Official state legislation portal](https://www.mk.niedersachsen.de/startseite/service/rechts_und_verwaltungsvorschriften/voris/niedersachsisches-vorschrifteninformationssystem-ni-voris-88457.html)

The shared Core displays citations from the country pack. Each record in `core/sources/admin-de.js` contains a jurisdiction, pinpoint or heading, URL, date checked, exact excerpt and SHA-256 digest of that excerpt. A verified effective date is recorded where available. Otherwise the display flags the applicable version for review. Git history retains previous packs. A hash allows comparison of the cited wording. It cannot establish that the wording governed a particular case. To add a judgment from the BVerwG or a regional OVG, record the court, date, docket or ECLI, public decision URL, paragraph and relevance to the specific question. Use guidance from an advice centre or ombudsman only for matters within its remit. [BVerwG on case identifiers](https://ssl.bverwg.de/rechtsprechung/ecli) · [Legal aid and local advice services](https://service.justiz.de/beratungshilfe)

## Pilot and privacy

Open a fictional letter, paste a de-identified excerpt or open a local UTF-8 text file up to 64 KiB. The navigator uses local rules and text templates. No backend receives the text. There are no model calls, analytics, training, browser storage or automatic submissions. Reset or leave the page to clear the session. The site host and any external guidance sites a reader chooses to visit can process connection data. A partner can self-host this static repository with its directory structure intact. PDF/image import, live legal research, assessment of legality and verified individual deadline calculation are outside this first implementation.

## BLUE FORCE evaluation

Before a field pilot, ask an independent administrative-law advice service to prepare an answer key. Give participants matched fictional letters with and without BLUE, vary the order and score without identifying the tool used. Include a document request, direct court route, permitted objection, incomplete instructions, a fee decision and a different jurisdiction. The browser does not collect pilot data. A partner can record anonymous scores without keeping letters.

| Measure | How to score it |
| --- | --- |
| Time to understanding | In a simulation, time from first opening to a correct explanation of the decision, recipient and timing. In a consented field pilot, track receipt to understanding separately. |
| Correct legal basis | Correctly identified grounds, or correctly identified insufficient evidence, divided by scored cases. Record wrong authorities, procedures and recipients separately. |
| Usable objections | Drafts an independent reviewer finds usable divided by eligible attempts. Check decision, requested change, recipient, form, attachments and timing. Report actual receipt and eventual decisions separately. |
| Human correction | Record how often people change or reject a suggestion out of all suggestions reviewed, and whether the correction resolves the error. |
| Formal losses | Score whether each eligible timed simulation reached the correct recipient in time and in an accepted form. In real cases count only documented missed deadlines or rejected filings, record unknown outcomes and compare with a baseline before attributing prevention to BLUE. |

## Second-country test

Austria is the proposed second country. Its *Bescheidbeschwerde* provides a practical test. A complaint against an administrative decision is generally lodged with the authority concerned for review by an administrative court. An Austrian partner would replace authorities, routing rules, timing, sources, templates and advice contacts, then repeat matched cases using the same six confirmations and outcome definitions. No Austrian procedure is active in the German navigator. Further countries should be selected with a local evaluator, versioned public guidance and evidence of demand. [Austrian Ministry of Justice guidance](https://www.oesterreich.gv.at/de/themen/gesetze_und_recht/verwaltungsgerichtsbarkeit/Seite.3130005)
