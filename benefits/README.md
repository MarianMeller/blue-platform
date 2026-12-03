# BLUE BENEFITS / SOCIAL

Global layer design 1.1 · German-language prototype · 3 December 2026

[Open the German navigator](https://marianmeller.github.io/blue-platform/benefits/)

A letter asking for an income statement calls for a different response from one cutting a payment. This navigator helps a reader find the deciding sentence, compare it with the relevant rule, identify missing evidence and prepare a response they control. It is one domain of BLUE for Humanity. CLAIMS / DEBT remains the first proposed full pilot.

## Six steps the reader controls

| Step | Reader's decision | What the prototype provides |
| --- | --- | --- |
| Identify | Confirm the country of the issuing authority, benefit, sender and type of letter, or mark them unclear. | Tentative suggestions based on words in the letter. Old names remain searchable. |
| Locate the rule | Check the legal basis and the period in question. For child benefit identify the statute. For housing benefit check the state. | Links to statutory provisions, agency guidance and forms, with dated quotations. |
| Compare | Record the office's reason, check it against the notice or calculation sheet, and identify an open question. | Benefit-specific questions on income, insurance periods, rent and household size, or the child and months covered. |
| Check the deadline | Read the remedy or request in the original. Check delivery, actual receipt, wording, recipient and permitted submission method. | Separate guidance for an authority's response date, an administrative objection and a court proceeding. An explicit reply-by date is highlighted when a single matching date is present. |
| Choose an option | Prepare a response, take questions to a local adviser or finish with a checklist. | A document or hearing response, Widerspruch or Einspruch can be available, depending on the confirmed facts. Conflicting or unresolved routes lead to questions for an adviser. |
| Review | Confirm the summary, revisit any step or erase the session. | Sources, open questions and a legal-information notice accompany the review. The reader explicitly confirms before an editable draft appears. |

## German country pack

| Letter | Starting point | What changes the route |
| --- | --- | --- |
| Basic income support for people seeking work | SGB II and the Jobcenter's stated grounds. Check the version that applied in the relevant period. | Older letters may say Arbeitslosengeld II or Bürgergeld. Grundsicherungsgeld is the cash benefit's name from July 2026. A prior objection decision and a request for documents have different next steps. |
| Unemployment insurance | SGB III and the Agentur für Arbeit. For a disputed qualifying period compare the credited insurance periods with records. | Read the remedy in the notice and check whether it is an initial decision or a Widerspruchsbescheid. |
| Housing benefit | WoGG and the local Wohngeldbehörde. Compare household size, eligible rent or costs, and income. | Local procedure matters. The Bavarian example supports a choice of objection or direct court action. Other states require a local procedural check before using an objection template. |
| Child benefit | Familienkasse. Read the legal basis and the months actually covered. | EStG normally leads to Einspruch and then the finance court. BKGG normally leads to Widerspruch and then the social court. Unknown basis, conflicting wording and decisions on a prior remedy need separate review. |

The General Social Counselling service of Caritas and AWO Nienburg/Weser are listed as external help. Advice on a distinct debt or consumer issue is available through separate directories. These links do not imply a pilot partnership.

## Sources and uncertainty

The [German source register](../core/sources/benefits-de.js) supplies the shared [review interface](../core/review.js) with a cited passage, URL, jurisdiction, date checked, version note and SHA-256 digest of the displayed UTF-8 excerpt. Repository history preserves previous records. The digest identifies the excerpt. Full documents and historical consolidations are not archived in this prototype. A retrieval date alone does not establish that a rule applied to the period covered by a letter.

The register distinguishes benefit law, procedure, agency guidance, forms and advice. Published case law can be researched in the [BSG decisions collection](https://www.bsg.bund.de/DE/Entscheidungen/entscheidungen_node.html) and via the [social courts' decisions guide](https://www.berlin.de/gerichte/sozialgericht/service/entscheidungen/). A partner adding a judgment should record the court, docket, date, pinpoint passage and relevance to the specific question. No outcome prediction relies on a case-law match.

Text matches are suggestions. Quoted sources provide evidence for general rules. The reader's notes remain their own account. The prototype leaves eligibility, the legality of a particular decision and the individual last filing day open. The original, attachments, delivery evidence and local rules matter, especially if time or living expenses are already critical.

## Data handling and self-hosting

A reader can paste anonymised text, open a local UTF-8 .txt file up to 64 KiB, or choose a fictional example. There is no model endpoint, training pipeline, analytics or submission function. Local matching, sources, review and editing run in the tab. Clear resets the session. Links to official sources and advice open separately with no letter data or referrer. The static host can receive ordinary page requests. A partner can serve the repository on its own static web server, keeping the relative paths to benefits/, core/ and claims/style.css. The prototype reads plain text. OCR, PDF import and automated historical retrieval are outside this release.

## BLUE FORCE evaluation

Use fictional or consented, de-identified cases. An independent social counselling partner should prepare an answer key by jurisdiction and period, review drafts blind to the study arm when possible, and report denominators, missing outcomes and sample size. Participation and follow-up are voluntary. No metrics are collected by the public prototype.

| Outcome | How to measure it |
| --- | --- |
| Time to understand | Compare time from first reading to a correct explanation in a pilot session. Separately record receipt-to-understanding intervals from consenting participants in real cases. |
| Correct legal basis | Share of evaluated cases where the reader identifies the correct provision or correctly flags insufficient evidence, scored against the answer key. |
| Response prepared correctly | Share of draft tasks with the correct procedure, recipient, form, notice reference and necessary evidence. Score requests for documents separately from objections. |
| Human override | Count suggestions a participant rejects or changes, divided by suggestions reviewed. Record whether the correction improved the result. |
| Benefits lost for formal reasons | In a consented follow-up, record verified missed deadlines or incomplete submissions and remaining cases with unknown outcomes. Report avoided loss only where a case reviewer can substantiate it. |

Germany is the first country pack. Austria is the proposed second test. Select one comparable benefit with an Austrian counselling partner, verify its own competent authority, sources, language and remedies, and run the same six-step journey and evaluation without changing the shared review engine. The Austrian pack, partner review and outcome data are pending.
