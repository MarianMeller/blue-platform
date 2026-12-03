# BLUE WORK · Global pilot design v1.1

A worker who receives a dismissal letter may need to contact both a court and an employment agency. Each action has its own purpose, trigger and recipient. BLUE WORK helps people identify them, check the evidence and choose what they want to do.

[Open the German prototype](https://marianmeller.github.io/blue-platform/work/)

## From a letter to a decision

| Step | What the person checks | What they can change or keep open |
| --- | --- | --- |
| 1. Identify the situation | Country, employment status, other party and issue. A pasted excerpt, a local text file or a fictional example starts the review. | Confirm or override a suggested topic. Mark a cross-border case or uncertain status explicitly. |
| 2. Locate the rules | Open the provision, judgment or official guidance and compare its date and scope with the event. | Record whether the historical version and its applicability have been checked. |
| 3. Compare the facts | Put one sentence from the letter or a firsthand observation next to a record, such as a shift plan. | Distinguish evidence, a disputed assertion and a missing document. |
| 4. Check the procedure | Identify the act, trigger, recipient, form and relevant papers. Record different dates separately. | Leave a date open. Ask a qualified adviser to check a short or possibly missed deadline. |
| 5. Choose an action | Complete a checklist, prepare questions for an adviser or, on supported routes, request clarification. Benefit decisions also link to BLUE BENEFITS / SOCIAL. | Select the intended recipient and decide whether a draft would help. |
| 6. Review | Check the summary, sourced rules and unresolved points. | Confirm before creating a draft, edit it, go back or clear the session. The user controls any subsequent contact. |

## German country pack

| Situation | Starting evidence | Main source or destination |
| --- | --- | --- |
| Dismissal | Written notice, access or delivery facts, date the worker learned the end date | Labour court route under [§ 4 KSchG](https://www.gesetze-im-internet.de/kschg/BJNR004990951.html). Separate [jobseeker registration](https://www.gesetze-im-internet.de/sgb_3/__38.html) and [unemployment registration](https://www.arbeitsagentur.de/arbeitslos-arbeit-finden/arbeitslosengeld/ihre-schritte-wenn-sie-arbeitslos-werden/wie-sie-sich-arbeitslos-melden). |
| Fixed term | Agreed end, extensions, continued work and any later written declaration | [§ 17 TzBfG](https://www.gesetze-im-internet.de/tzbfg/__17.html) gives this challenge a different trigger. |
| Contract or disputed status | Contract language alongside actual control of time, place and work | [§ 611a BGB](https://www.gesetze-im-internet.de/bgb/__611a.html). |
| Overtime and pay | Hours worked, breaks, payslip and employer instructions or knowledge | [§ 3 ArbZG](https://www.gesetze-im-internet.de/arbzg/__3.html) covers working time. The [Federal Labour Court, 5 AZR 359/21](https://www.bundesarbeitsgericht.de/presse/darlegungs-und-beweislast-im-ueberstundenverguetungsprozess/) addresses evidence in a pay claim. |
| Bullying or discrimination | Dates, specific incidents, witnesses and possible link to a protected characteristic | [§ 84 BetrVG](https://www.gesetze-im-internet.de/betrvg/__84.html), [§ 13 AGG](https://www.gesetze-im-internet.de/agg/__13.html), [§ 15 AGG](https://www.gesetze-im-internet.de/agg/__15.html) and [§ 61b ArbGG](https://www.gesetze-im-internet.de/arbgg/__61b.html). Review internal complaints and compensation deadlines separately. |
| Professional recognition | Target occupation, proposed place of work, qualification and requested evidence | Use the federal [Recognition Finder](https://www.anerkennung-in-deutschland.de/de/interest/finder/profession) and the requirements of the authority it identifies. |
| Employment benefits | Issuing agency, decision, period, evidence and instructions about review | [Federal Employment Agency benefits under SGB III](https://www.gesetze-im-internet.de/sgb_3/__137.html) and [Jobcenter under SGB II](https://www.gesetze-im-internet.de/sgb_2/__6d.html). A decision can be reviewed in the [benefits navigator](../benefits/) in a new, empty session. |

A topic match is a suggestion from the wording. The current pack uses local keyword matching and reviewed passages. A listed rule can be verified while its application to a particular person remains open. Users may have multiple employment relationships, a change in status or several documents with separate clocks. The navigator lets them review each issue separately. A short query to an employer or an adviser is not a court filing. A qualification assessment depends on the profession and jurisdiction.

## Sources and privacy

The [German source register](../core/sources/work-de.js) stores the jurisdiction, provision or publisher, URL, check date, version note, short quotation and SHA-256 of that exact quotation. An excerpt fingerprint can verify the recorded text. Dates of decisions and verified dates of effect are shown where available. When historical applicability is unresolved, the interface records that explicitly. For a new rule, check the version for the event period, add its commencement reference and have a local reviewer check the proposed wording and route.

People can find a union through the [DGB](https://www.dgb.de/der-dgb/wer-wir-sind/), multilingual employment advice through [Faire Mobilität](https://www.faire-mobilitaet.de/beratung/) or [Faire Integration](https://www.faire-integration.de/), and the [Verbraucherzentrale](https://www.verbraucherzentrale.de/beratung) for a separate consumer issue. These are public referral routes. Independent review by an organisation remains a pilot objective.

The public prototype accepts pasted text and local plain-text files up to 64 KiB. It processes case text in browser memory, sends no case data, and uses no accounts, analytics, model training or paid API. Clearing the review or leaving the page clears its application state. Loading a public page or following an external link involves an ordinary request to the respective host. Partners can self-host the static files, retaining the relative paths to work/, core/, the shared stylesheet and the linked benefits navigator.

## BLUE FORCE evaluation

Use comparable fictional scenarios with the navigator and with ordinary official guidance. Vary their order. A union or qualified employment advice service should define the scoring key and review responses without knowing which condition produced them where possible.

| Measure | How to score it |
| --- | --- |
| Time to understanding | Median time from receiving a scenario to identifying the issue, first action, recipient and relevant trigger correctly. Record incomplete attempts. |
| Correct legal or procedural basis | Share of participants who identify the right source and explain how it relates to the stated facts. Accept a justified “insufficient information”. |
| Usable draft | Among participants who chose to draft, share whose text identifies the issue, recipient, requested action and necessary evidence without an independently flagged material error. |
| Human override | Number of changed or rejected suggestions divided by suggestions shown. Ask whether the correction improved the result. |
| Missed formal requirements | Count missed triggers, wrong recipients or forms and missed parallel actions. For voluntary real-case follow-up, count a timely step only with supporting evidence. Record unknown outcomes separately. |

No participant outcomes have been measured by this release. No tracking is built into the public page.

## Second-country test

Austria is the proposed second country. Start with one comparable employment problem and have an Austrian adviser verify the procedure against [RIS](https://www.ris.bka.gv.at/) and the [Arbeiterkammer](https://www.arbeiterkammer.at/beratung/arbeitundrecht/index.html). Use local deadlines, institutions, language and examples with the same six confirmation steps, evidence format and outcome measures. Austria currently has a referral link only. A second working country pack and independent evaluation remain to be demonstrated.
