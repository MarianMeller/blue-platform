# BLUE for Humanity — Engineering Roadmap

This roadmap separates completed repository work from future design and verification. A phase is not complete because its documentation exists; completion requires evidence.

## Phase 0 — Establish a controlled baseline

**Status: implemented on the draft branch; CI verification pending for the latest commit.**

- Keep experimental changes off `main`.
- Make the shared controller tolerate optional page elements.
- Give each domain module ownership of its final user-facing summary.
- Add module-contract and restrictive-CSP baseline tests.
- Add continuous JavaScript syntax checks.
- Publish the architecture and security boundaries without claiming production readiness.

## Phase 1 — Prove browser behaviour

**In progress — 48/48 tests pass in Chromium, Firefox and Microsoft Edge. WebKit passed the earlier 43/43 baseline; the expanded 48-test run is pending.**

- Added pinned Playwright end-to-end scenarios for CLAIMS, ADMIN, HEALTH, BENEFITS / SOCIAL and WORK, with Chromium, Firefox, WebKit and Microsoft Edge CI matrix coverage.
- **Verified in Chromium:** first load, first-step navigation, back navigation, reset, custom fictional text rendered without creating executable markup, and .txt import size boundaries for all five modules.
- **Still required:** every step transition and completion path, page refresh/lifecycle behaviour, Firefox/WebKit/Edge and Android browser coverage, keyboard and assistive-technology testing.
- Verify that each module renders its own completion state.
- Test current Chrome, Edge and Firefox on desktop and a representative Android browser.
- Test keyboard-only use, focus order, zoom, labels and screen-reader landmarks.
- Confirm that pagehide/refresh behaviour does not erase work unexpectedly or expose it.

**Exit evidence:** repeatable browser test report, known-issue list and accessibility findings.

## Phase 2 — Security and privacy verification

- Establish a threat model and data-flow inventory for every module.
- Run secret scanning and dependency review; document results and remediation.
- Verify the live Content Security Policy and security headers, not only the HTML meta policy.
- Review file import, text rendering, clipboard access, local storage and browser lifecycle handling.
- Confirm no network transmission of user-entered content in the current demonstrations.
- Define retention, deletion, incident response and vulnerability handling before collecting personal data.
- Commission an independent security review before a real-user pilot involving sensitive data.

**Exit evidence:** dated security review, data map, dependency inventory and remediation record.

## Phase 3 — Legal and domain validation

- Map the controller, operator, processors and purposes before any personal data is collected.
- Assess GDPR legal basis, transparency, data minimisation, retention, data-subject rights and whether a DPIA is required.
- Review each module's jurisdiction, applicable dates, legal references and escalation wording with qualified domain reviewers.
- Classify each proposed AI use under the AI Act; do not assume every use is low-risk or that a general disclaimer is sufficient.
- Assess product-security obligations, including the Cyber Resilience Act where the actual product and placing-on-market scope make it applicable.
- Keep legal conclusions, assumptions and unresolved questions separate.

**Exit evidence:** module-by-module legal review, source-validation record and documented AI-system classification where relevant.

## Phase 4 — Build the intelligence layer

Only after Phases 1–3 have defined safe interfaces:

- Introduce a provider-neutral AI adapter behind an explicit feature flag.
- Require structured outputs: facts, assumptions, hypotheses, recommendations, sources and uncertainty.
- Separate model output from verified source records.
- Add prompt-injection and untrusted-document handling.
- Minimise or redact input before external processing; disclose the provider and data terms.
- Require human approval before any consequential action.
- Preserve a non-AI fallback and allow a person to continue without an AI provider.
- Evaluate models on representative, synthetic cases before any live pilot.

**Exit evidence:** threat-reviewed interface, evaluation report, provider/data-processing review and human-oversight tests.

## Phase 5 — Controlled public-interest pilot

- Start with fictional and synthetic data.
- Involve an independent research or civil-society partner.
- Define consent, participant support, withdrawal and incident routes.
- Measure comprehension, correct identification of next steps, task time, accessibility and avoidable errors.
- Publish limitations and negative findings as well as positive results.
- Expand only when the evidence supports it.

**Exit evidence:** approved pilot protocol, partner responsibilities, evaluation report and documented go/no-go decision.

## Phase 6 — Sustainable cooperation

- Seek research partners, public-interest institutions, sponsors and in-kind technical support.
- Keep governance, funding and technical decisions transparent.
- Prevent sponsors or technology providers from controlling user outcomes or access to essential functionality.
- Preserve BLUE's independence, human-centred mission and the founder's approval of consequential project decisions.

---

## Release rule

A green syntax check is not a security audit. A successful build is not legal approval. A public demonstration is not a production service. Each release must state exactly what has been tested, what remains uncertain and who is responsible for the next gate.
