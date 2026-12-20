# BLUE CLAIMS / DEBT

Global layer design 1.1 · German-language prototype · Reviewed on 3 December 2026

[Open the German prototype](https://marianmeller.github.io/blue-platform/claims/)

A person opening a collection letter needs to know who wrote it, what supports the amount and where a reply belongs. BLUE keeps the letter visible while the reader checks each answer. The reader can go back, mark a point unresolved, change a draft or leave without acting. This is one domain of BLUE for Humanity, founded by Marian Meller.

## Six checkpoints

| Checkpoint | German pilot | Reader decision |
| --- | --- | --- |
| Identify the document | Look at the sender and heading first. A court order immediately opens the relevant court guidance. Compare the collector's name and address with the Federal Office of Justice register. | Confirm the document type or choose “unclear”. |
| Check the principal | Compare the name, address, original creditor, contract, invoice, payment evidence and dates. Distinguish the claim, default and limitation. | Mark what is recognized, disputed, paid or unknown. |
| Separate fees | Inspect principal, interest, collection fee, expenses and tax. A scoped calculator compares the claimed business fee with a statutory example. | Review the assumptions and choose the item that needs clarification. |
| Read demands and threats | Distinguish a threatened court application from a served order. For the first private collection letter, check all eight disclosure categories in § 13a(1) RDG and the applicable conditions. | Record what is in the letter, missing or inapplicable. |
| Consider a response | Options include requesting documents, disputing the claim, asking about fees and taking questions to an adviser. The consequences of partial payment appear before the choice. | Select an option, including leaving without a draft. |
| Human review | See the findings, unresolved points, sources and legal-information notice together. | Explicitly confirm before displaying an editable draft. The reader decides whether to use it. |

The court shortcut is available before the first checkpoint. A Mahnbescheid and a Vollstreckungsbescheid have different remedies. A letter addressed to a collector cannot stand in for the prescribed response to a court. Unknown document types go to human review.

## What readers can try

Seven fictional examples cover a straightforward-looking letter, missing information, suspicious payment demands, a possible identity mix-up, a recognized purchase with a disputed fee, and two court documents. The exercise begins with learning goals, shows six named checkpoints and step feedback, and ends with a local checklist, tailored questions, official help links and an optional in-tab usefulness rating. The sample letter can be enlarged. A reader can also paste a fictional letter or open a local UTF-8 text file. The reader checks the original wording. A local keyword hint draws attention to possible court language, including where a collector merely mentions court proceedings. This prototype uses rules and templates.

The browser keeps input in tab memory. It sends no letter text, form data or model requests. Resetting the exercise clears the input. Hosting and external advice sites may process ordinary connection data. Partners can serve the static files in `claims/` and `core/` together, preserving their relative paths. The source code uses no paid services, trackers, model training or external assets.

The reader opens the official register. An optional local comparison checks the entered company name and address against the details copied from the registry entry. A programmatic live lookup needs an official or otherwise authorized interface and a way to distinguish a match, no match, ambiguity and an unavailable service. A name match alone cannot authenticate a letter. PDF/image extraction, real-case processing and a general fee engine are future work. The German calculator covers a simple, undisputed claim over €50 and up to €500 with a November 2026 instruction. It calculates the business fee alone and displays the difference from the amount entered. Older mandates, other fee bases and disputed claims need separate treatment.

## Country packs and evidence

The neutral controller handles session state, explicit navigation and source display. The country pack owns legal content, language, document types, fee rules, examples, routes and templates. Each source record carries the jurisdiction, citation, issuer or provision, URL, review date and a SHA-256 digest of the quoted UTF-8 excerpt. Git history retains each published pack. An excerpt digest identifies the cited passage. Whole-document capture and effective-date histories for a production retrieval service are planned. On a rule change, retain the previous pack, verify applicability to the relevant dates and rerun affected cases before publishing the replacement.

Source strength and case uncertainty are shown separately. A verified statutory rule can coexist with an unknown contract, disputed identity or missing service date. A failed search or an absent disclosure leaves the corresponding fact open.

## BLUE FORCE evaluation

Use counterbalanced fictional cases. Compare BLUE with existing public guidance, including the free Inkasso-Check. An independent adviser first sets the expected finding and acceptable action for each case, including “insufficient evidence”. Invite a Verbraucherzentrale or qualified debt adviser to score the answers independently. Participation and outcomes have yet to be confirmed.

| Measure | How to record it |
| --- | --- |
| Time to understanding | In a simulation, time from first opening the sample to an accurate explanation of the sender, claim and next step. In a later consented field pilot, report receipt-to-understanding separately. |
| Correct assessment | Cases correctly classified as supported, disputed or unresolved against the independent answer key, divided by scored cases. Record missed court documents separately. |
| Objections and avoided payments | For a later consented pilot, distinguish a timely objection, a creditor's documented withdrawal or reduction, and final resolution. Report unresolved cases and follow-up coverage. Record averted payments only where the evidence supports the amount and the counterfactual. |
| Human override | Changed or rejected suggestions divided by suggestions actually shown. Record reasons without copying the letter. |
| Stress | Optional 0–10 self-rating before and after the same case. Report paired change and sample size. |

The prototype sends no telemetry. During a pilot a consenting participant and an observer can record these measures on a separate score sheet. A partner can review the design with fictional letters before considering a real-data pilot and the applicable German legal-service and privacy requirements.

## Second-country test

Austria is the proposed next comparison. It allows a German-language usability comparison while the legal sources and procedures change. Start with the [Austrian government consumer guidance](https://www.konsumentenfragen.at/konsumentenfragen/Rund_um_den_Vertrag/Nach_dem_Kauf/Inkassobuero.html), [GISA trade register](https://www.gisa.gv.at/) and an Austrian consumer adviser. For a transfer test, run the same identity, fee and court-document scenarios with Austrian documents and expected answers. Verify local court terminology, time limits, fee rules and referral routes. Confirm the shared controller can run them without edits. The Netherlands and France remain candidates for a subsequent language and jurisdiction test. Only the German pack is active.
