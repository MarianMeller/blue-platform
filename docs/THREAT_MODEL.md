# BLUE for Humanity — Threat Model v0.1

**Scope:** Current static browser demonstrations in CLAIMS, ADMIN, HEALTH, BENEFITS / SOCIAL and WORK.

**Purpose:** Record the current trust boundaries, plausible threats, existing controls and unresolved risks before expanding functionality. This is an initial engineering threat model, not an independent penetration test or security certification.

## 1. Security objectives

1. Keep user-entered case text within the browser session unless the user deliberately opens an external source link.
2. Prevent user-controlled text from becoming executable HTML or script.
3. Reject oversized or unsupported imported files.
4. Keep module code and source references reviewable and traceable.
5. Avoid presenting a generated or rule-based summary as an official decision or professional opinion.
6. Ensure no consequential action is submitted automatically.
7. Prevent future AI, analytics or backend integrations from silently changing the data boundary.

## 2. Assets

- Confidentiality of text entered by a user, including potentially sensitive case details.
- Integrity of module rules, source references, examples and generated drafts.
- Integrity of the public repository, release workflow and deployment.
- Optional aggregate CLAIMS feedback stored locally on the user's device.
- User understanding, autonomy and trust.

## 3. Trust boundaries

| Boundary | Data crossing it | Current status |
|---|---|---|
| User input → browser UI | Text, selections, imported .txt | Local browser handling; input is untrusted |
| File picker → module | File name, size and text contents | .txt only; 65,536-byte limit |
| Browser UI → local storage | Optional aggregate CLAIMS feedback | Explicit user action; no case text |
| Browser → external source | User-clicked source link | Leaves BLUE; external site has its own policies |
| Repository → CI runner | Source code and test dependencies | GitHub Actions; supply-chain risk remains |
| BLUE → AI provider/backend | No current flow | Not implemented; new threat boundary if introduced |

## 4. Threat register

| Threat | Potential impact | Existing controls / evidence | Residual risk |
|---|---|---|---|
| Script injection through user text | Script execution, data theft or UI manipulation | Shared renderer uses text-oriented DOM operations; browser test injects an HTML-like payload and verifies no image element is created | Every new renderer and module must preserve this rule; no independent XSS assessment |
| Malformed or oversized file | Browser resource exhaustion or unexpected parsing | .txt extension check, 65,536-byte size limit, local File API read; automated boundary test | MIME type and content are user-controlled; future parsers need their own validation |
| Unintended network exfiltration | Disclosure of entered text | connect-src none, no application API calls found in reviewed modules, automated tests observe no outbound requests in tested flows | Meta CSP and test coverage do not establish hosting headers or all browser/platform behaviour |
| Accidental persistence | Sensitive case text remains after leaving the page | Shared controller clears on pagehide; refresh tests confirm working text is not in localStorage; CLAIMS feedback can be deleted in-app | CLAIMS feedback remains until the user deletes it or clears browser site data |
| Dependency or build pipeline compromise | Malicious code enters a public release | Playwright pinned for tests; CI syntax and runtime tests | CodeQL analysis and TruffleHog secret scanning are configured in CI; npm audit runs in quality CI. No package-lock.json is present, so npm install does not provide a fully locked dependency graph. GitHub's dependency-review action is currently unsupported because the repository dependency graph is disabled. No independent supply-chain audit has been performed |
| Compromised repository credentials or accidental secret commit | Repository takeover or disclosure | Public code review and restricted CI permissions | Branch protection is not yet confirmed; secret scanning and least-privilege review remain open |
| Malicious or misleading external source | User follows a harmful or incorrect destination | Links are explicit and visible; source labels are part of modules | External sites are outside BLUE's control; verify destinations and avoid implying endorsement |
| Incomplete operator / third-party transparency | Users cannot identify the operator or understand external processing | Page has a brief local-data notice, a visible contact email and explicit SumUp/mailto/social hand-offs | No dedicated imprint or full privacy notice was found in the reviewed landing page; hosting logs and SumUp processing need clearer operator, purpose, recipient and retention information |
| Stale or misapplied legal/health information | Harmful user decision | Sources and limitations are displayed; drafts require user review | No independent domain validation for every rule, jurisdiction and date |
| User over-reliance on a generated draft | Incorrect or premature real-world action | Human confirmation, no automatic sending, explicit limitations | User may still rely on an inaccurate draft; professional escalation and comprehension tests required |
| Future prompt injection through documents or AI output | Model manipulation, data disclosure or unsafe recommendation | No AI provider is currently integrated | Must be threat-modelled before any AI feature is enabled |

## 5. Existing controls confirmed in the reviewed source

- Five module pages declare a restrictive CSP meta policy.
- The policy denies default resources, outbound connections and form submissions, and restricts scripts and styles to the same origin.
- The shared controller accepts only .txt files up to 65,536 bytes.
- Working state is cleared on pagehide and on back-forward cache restoration.
- The current modules contain no application fetch, XMLHttpRequest, WebSocket or sendBeacon calls in the reviewed source.
- Browser tests cover all five modules in Chromium, Firefox, Microsoft Edge and WebKit baseline runs; the expanded mobile/Edge matrix is tracked in the draft PR.
- User text is tested as inert text, not executable markup.
- Optional CLAIMS feedback is stored locally only after an explicit user action and can be deleted from the CLAIMS completion screen.

## 6. Required security work before a real-user pilot

1. Review CodeQL alerts in GitHub Security; a successful upload is not the same as an alert-free result.
2. Complete a full-branch TruffleHog scan and review any findings; rotate any exposed credential rather than merely deleting it.
3. Keep npm audit and Dependabot updates active. Enable GitHub dependency graph before relying on dependency-review-action.
4. Verify deployed HTTP response headers, TLS configuration and hosting-provider behaviour.
5. Review the entire repository history and deployment secrets.
6. Confirm main-branch protection, required reviews and CI status checks.
7. Verify the in-app deletion control for CLAIMS feedback in the cross-browser suite.
8. Conduct a manual threat-led code review and an independent security assessment.
9. Test keyboard, screen-reader and mobile behaviour with real assistive technology and devices.
10. Define incident response, vulnerability intake, release rollback and ownership.
11. Re-run the threat model whenever persistence, external APIs, AI, analytics, authentication or server-side processing is introduced.
12. Complete the operator imprint and privacy information after legal review, covering hosting connection data, local storage, SumUp checkout and user-initiated email/social hand-offs; assess DDG § 5 and GDPR transparency duties.
13. Generate and commit a reviewed npm lockfile, then use npm ci so CI installs a reproducible dependency tree.

## 7. Non-negotiable design rules

- User-provided content is untrusted data.
- Never render user text with innerHTML or evaluate it as code.
- Never transmit user case text without a separately designed, disclosed and reviewed data flow.
- Never add automatic submission, payment, registration or other consequential action.
- A model output is not an authoritative source or an official decision.
- When a required source or service is unavailable, state that it is unavailable; do not silently invent a replacement.
- Human review and explicit user approval remain required for consequential steps.

## 8. Current release classification

**Prototype / public demonstration only.** Not approved for real sensitive documents, professional reliance, automated decisions or production service operation.
