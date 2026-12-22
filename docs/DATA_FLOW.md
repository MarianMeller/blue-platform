# BLUE for Humanity — Data-Flow Inventory v0.1

**Scope:** Current public browser demonstrations: CLAIMS, ADMIN, HEALTH, BENEFITS / SOCIAL and WORK.

**Status:** Source-code review and automated browser checks. This is not a formal GDPR record of processing activities, a DPIA, a hosting-provider audit or a certification.

## 1. Current system boundary

The current demonstrations are static browser applications. They do not have a BLUE application backend, user account system, AI-provider integration or form-submission API.

\`\`\`text
User
 |
 | selects a fictional example / enters text / chooses controls
 v
Browser page (module UI + shared review controller)
 |                 |
 |                 +--> in-memory session state and DOM
 |
 +--> optional .txt file read locally (max 64 KiB)
 |
 +--> optional CLAIMS feedback aggregate
 |      stored in this browser's localStorage only
 |
 +--> external source links only after the user activates a link
\`\`\`

## 2. Data categories and handling

| Data | Source | Current handling | Persistence / recipient |
|---|---|---|---|
| Fictional example selection | Module dropdown | Browser memory | No application transmission |
| User-entered text | Text field / textarea | Browser memory and rendered page | Cleared on pagehide; not stored as case text |
| Imported text | User-selected .txt file | Read with the browser File API; maximum 65,536 bytes | No upload by the module; working text cleared on pagehide |
| Answers and choices | User controls | In-memory session state | No application transmission |
| Optional CLAIMS feedback | User's explicit feedback action | Aggregate counters keyed by answer category | localStorage key blue.claims.feedback.v1 on that device; not sent by the application |
| Source references | Module content | Static links and source labels | A network connection occurs only if the user opens a source link |
| Technical hosting data | Hosting provider / browser platform | Outside the module's application code | Requires separate hosting-provider and response-header review |

## 3. Network boundary

The five reviewed module pages declare a Content Security Policy meta element with:
- default-src 'none';
- script-src 'self';
- style-src 'self';
- connect-src 'none';
- form-action 'none';
- base-uri 'none'.

Automated browser tests observed no outbound requests during the tested user flows. This is evidence about the tested application paths, not proof about browser extensions, the hosting provider, the user's network, or links the user deliberately opens.

The meta policy is not a substitute for verifying HTTP response headers. Live hosting headers remain an open check.

## 3a. Other user-initiated external routes

- **Card support:** the user activates a link to SumUp's hosted checkout. Card details are entered with SumUp, not into a BLUE form. SumUp processes the payment and its own technical and transaction data under its own terms.
- **Bank transfer:** the page displays the intended receiving details. The user initiates any transfer separately through their bank; BLUE does not initiate a payment instruction.
- **Email links:** `mailto:` links open the user's configured email application. The user reviews and sends any message; nothing is sent automatically by the page.
- **Social sharing:** LinkedIn, X and Facebook links leave BLUE only when activated. Those platforms receive the request and associated connection data under their own policies.

These are external hand-offs, not BLUE application APIs. The user should be told which provider they are opening before leaving the site.

## 4. Lifecycle and retention

- The shared controller clears its working state on pagehide.
- It also clears when a page is restored from the back-forward cache.
- Automated tests verify that custom working text is absent after refresh and is not written to localStorage.
- The optional CLAIMS feedback aggregate is a separate, explicit action and remains in localStorage until the user deletes it with the in-app control or clears browser site data. The CLAIMS completion screen provides a local deletion control; the aggregate is not transmitted.

## 5. AI and external processing

No AI provider or external model endpoint is currently called by these demonstrations. No user text is sent to an AI service by the current module code.

Any future AI-enabled feature is a new data flow and must not be added silently. Before implementation it requires:
- a purpose and field-level data inventory;
- provider identity and processing/retention terms;
- data minimisation and redaction rules;
- legal-basis and transparency review;
- explicit human approval for consequential actions;
- a non-AI fallback;
- tests that verify the actual network boundary.

## 6. User guidance

Until independent privacy and security reviews are complete, use fictional or properly anonymised material only. Do not enter real health, legal, financial, identity or other sensitive documents into the public demonstrations.

## 7. Open verification items

- Verify live HTTP security headers and the deployed CSP.
- Review hosting-provider logs, telemetry and retention terms.
- Add an in-app deletion route for the optional CLAIMS feedback aggregate, or remove that storage if it is not needed.
- Recheck this inventory whenever a module adds persistence, a backend, analytics, external APIs, AI or user accounts.
