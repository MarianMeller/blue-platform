# BLUE HEALTH

Global layer design 1.1 · German-language navigation prototype · 3 December 2026

[Open the German navigator](https://marianmeller.github.io/blue-platform/health/)

An insurer may refuse a benefit, approve part of a request or ask for one more document. A reader needs to know which happened, what the insurer relied on and who can receive a response. BLUE HEALTH lets the reader work through those questions with the original wording in view. It is one domain of BLUE for Humanity. CLAIMS / DEBT remains the first proposed full pilot. HEALTH can run in parallel or follow it when an evaluation partner is available.

## The reader's six decisions

| Step | What the reader sees | What the reader confirms |
| --- | --- | --- |
| Identify the letter | Sender, country and insurance system, original decision, partial approval, reimbursement, document request, decision after objection or invoice. | Confirm or correct the category. Choose “unclear” when needed. |
| Find the relevant rules | A local topic suggestion and links from benefit law to G-BA guidance and the insurer. Sources identify the publisher or provision, date checked and cited text. | Select the benefit and check the version that applied at the relevant time. |
| Compare the reasons | Questions tied to the selected benefit, with space for the actual reason, a missing document and the reader's assessment. | Record what the letter establishes and what remains open. |
| Check procedure and timing | Route-specific guidance and a checklist for place, delivery method, receipt, instructions, recipient and form. | Record the evidence or mark it unknown. The prototype leaves the individual calendar deadline open. |
| Choose an option | Options include taking questions to an adviser and finishing with a checklist. A confirmed German statutory first decision also offers an objection draft. | Choose an action. No text is sent. |
| Review | The reader's answers, unresolved points, sources and a medical and legal information notice appear together. | Explicitly confirm before displaying an editable draft or completing the checklist. Go back to change answers. |

A private insurer's benefits statement takes the reader to the policy terms and the private insurance ombudsman. A German statutory Widerspruchsbescheid opens information about the court route. A demand from a practice or collection agency can lead to the separate CLAIMS exercise. Readers carry no letter text or identifiers across that link. In a mixed case, check the creditor's demand and the insurer's decision independently. A real deadline always belongs to a particular document, recipient and procedure.

## Evidence and scope

The initial benefit mappings cover assistive devices (including a walker), home nursing and selected reimbursement questions. A reference to § 13(3) SGB V covers particular self-procurement situations. Other reimbursement bases need separate review. An unrecognized topic opens the G-BA directory and stays unresolved. The TK walker example links to TK's own instructions. Other statutory funds can be located through the GKV directory. Their individual rules and forms need verification for the relevant fund, benefit and date.

The shared controller in `core/review.js` handles local text and file input, source display, navigation and reset for HEALTH and CLAIMS. The German HEALTH pack supplies the procedure, language, examples and templates. Every cited excerpt in `health/sources.js` has a URL, jurisdiction, locator, review date and SHA-256 digest of the quoted UTF-8 passage. The record distinguishes an effective date, a publisher's update date and the date of our check. When a historical effective date has not been established the record says to check the applicable version. The Git revision identifies the published pack. A passage hash covers only that passage.

For a new benefit, retain the previous source record, identify the legal version for the case date, check the G-BA decision's entry into force, and match the insurer's statutes, amendments and forms. A service FAQ can explain how to apply. Attribute it to the issuing insurer. Court authority requires a relevant public decision, court, docket, date and paragraph before using it as support for a conclusion. [BSG and LSG research portal at the LSG Niedersachsen-Bremen](https://landessozialgericht.niedersachsen.de/entscheidungen/)

## Pilot and privacy

Open a fictional example, paste a de-identified excerpt or open a local UTF-8 .txt file up to 64 KiB. German wording and explicit confirmations govern each transition. The prototype uses local rules and templates. It has no model calls, form submissions, tracking, browser storage or training on user text. Resetting the exercise or leaving the page clears its in-memory state. External sites and the host can process ordinary connection data. A partner can self-host the static site with the repository's directory structure. PDF/OCR, historical source retrieval, automatic fund-specific mapping beyond the included examples and clinical assessment are outside the current prototype.

## BLUE FORCE evaluation

Use matched fictional decisions first. Vary whether each participant starts with BLUE or the existing public guidance. Have an independent patient adviser or consumer adviser define acceptable answers and score them without the tool label. Include an incomplete instruction, a PKV case, a document request, a Widerspruchsbescheid and an invoice. Recruitment and independent verification are proposed. No partner participation or outcome is claimed.

| Measure | How to score it |
| --- | --- |
| Time to understanding | In a simulation, time from first opening to a correct explanation of what was decided, on which basis and what the next route is. Report receipt-to-understanding separately in a consented field pilot. |
| Correct basis | Share of scored cases matching the independent answer key, including a correct “insufficient information”. Record a mistaken recipient or procedure separately. |
| Objections prepared | Of eligible attempts, share with the correct decision, disputed part, recipient, form and checkable timing. Report completed drafts, actual timely submissions and insurer outcomes separately. |
| Human override | Changed or rejected suggestions divided by suggestions reviewed. Record why a person corrected one, including when that correction prevented a wrong route. |
| Stress | Optional rating on the same 0–10 scale before and after each exercise. Report paired change and missing responses. |

The browser collects none of these measurements. In a supervised pilot, the evaluator can record anonymous scores without keeping letters or draft text.

## Second-country test

Austria is the proposed second test. For a disputed social-insurance benefit, the Austrian health portal describes a court route following an insurer's Bescheid. That makes a German-language trial meaningful even when translation is unnecessary. The Austrian partner would replace the local authorities, sources, procedure, templates and advice contacts, then score matched cases with the same six checkpoints and metrics. Start with one benefit and publish a route only after local verification. The Netherlands remains an alternative. [Austrian public health portal on challenging a social insurance decision](https://www.gesundheit.gv.at/service/kontaktstelle-patientenmobilitaet/versicherungsmitgliedstaat/verfahren-vor-gerichten.html)
