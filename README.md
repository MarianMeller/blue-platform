# BLUE for Humanity

**Humanity & AI Cooperation**  
*Different intelligences. Shared purpose. Human progress.*

[![BLUE for Humanity](blue-official-logo.png)](https://blueforhumanity.org/)

**Website:** https://blueforhumanity.org/  
**Project founder:** Marian Meller

> Human beings do not exist to serve procedures. Procedures exist to serve human beings.

## What is BLUE?

BLUE for Humanity is an independent, human-centred initiative exploring how people and AI can cooperate to make complex systems easier to understand and navigate. Its purpose is to strengthen people's capabilities—not replace human judgement or autonomy.

BLUE is designed as a multilingual, country-independent core with local modules adapted to each jurisdiction's language, institutions, official sources and rules.

## What is available now?

The public website presents the project, its principles and early interactive demonstrations. The repository contains the corresponding web platform and domain materials.

- **CLAIMS / DEBT** — a German-language demonstration for examining fictional debt-collection and court letters, identifying unresolved questions, checking sources and considering possible next steps.
- **ADMIN** — administrative communication and procedure support.
- **BENEFITS / SOCIAL** — guidance concepts for navigating public benefits and social-support systems.
- **WORK** — employment-related administrative support.
- **HEALTH / CARE** — educational demonstrations for understanding health-insurance and care-related communications.
- **ALGORITHMS / DECISIONS** — exercises for understanding automated decisions and preparing questions about explanation, correction or human review.

Start here: [BLUE for Humanity](https://blueforhumanity.org/) · [CLAIMS demonstration](https://blueforhumanity.org/claims/)

## Design principles

- Human judgement remains in control; AI supports understanding and informed action.
- No consequential action is taken automatically. Explicit human confirmation is required.
- Prefer official, verifiable sources; show citations, dates, uncertainty and unresolved issues.
- Apply privacy by design and data minimisation.
- Check whether a procedure is meaningful, necessary and proportionate before simplifying it; automate only where justified.
- Keep the limits of each demonstration visible. Public examples are educational and are not individual legal, medical or financial advice.

## Current development status

BLUE is an early-stage initiative with public demonstrations and a proposed pilot methodology. The project is seeking independent review, research and civil-society partners, pilot participants, technical collaboration, mentoring and suitable funding.

No confirmed pilot partner, sponsorship, independent evaluation result or production deployment is implied by this repository. Proposed impact measures include comprehension, correct identification of next steps, time to completion and avoidable errors.

## Repository structure

- `claims/` — CLAIMS / DEBT demonstration and documentation.
- `admin/` — ADMIN materials.
- `benefits/` — BENEFITS / SOCIAL materials.
- `health/` — HEALTH materials.
- `work/` — WORK materials.
- `algorithms/` — automated-decision materials.
- `core/` — shared platform components.
- `provenance-demo/` — BLUE Creator ID v1.0 reference generator and independent offline verifier.

See the individual module documentation for scope, limitations, sources and evaluation plans.

## Privacy and safety

Do not submit real personal, health, financial or legal documents to public demonstrations or issue trackers. Use fictional or properly anonymised examples only. A demonstration must not be treated as a substitute for a qualified adviser, an official authority or a court deadline.

The CLAIMS prototype is designed to keep entered letter text in the browser session rather than transmit it to an AI service. Review the relevant module documentation and the live site's privacy information before using any feature.

## BLUE Creator ID — Independently Verifiable Provenance

<!-- creator-id-versions -->
> **Current protocol:** [BLUE-CREATOR-ID 1.0](PROTOCOL.md). See [versions and compatibility](CREATOR-ID-VERSIONS.md).
>
> - [Try the public demonstrator](https://blueforhumanity.org/creator-id/) (source: [`creator-id/`](creator-id/))
> - [Protocol rules](PROTOCOL.md) and [independent Python verifier](verify_chain.py)
> - [Cross-implementation tests](creator-id-tests/)
>
> The Canonical Rules and `provenance-demo/` linked below describe the retired **legacy-1.0** format. They are kept so that earlier signatures can still be verified.

BLUE Creator ID v1.0 defines a self-contained Provenance Chain and an offline independent-verification model. Its scope is limited to cryptographic integrity and the declared public-key association with a Creator ID within the presented chain; it does not authenticate a human creator's real-world identity.

- [Technical Specification v1.0](BLUE-Creator-ID.md)
- [Canonical Rules v1.0](BLUE-Creator-ID-Canonical-Rules.md)
- [Reference generator and independent verifier](provenance-demo/README.md)
- [Security Model](SECURITY_MODEL.md)
- [Verification Test Plan](TESTING.md)

The demonstrator generates a signed example chain locally. The verifier is a separate program: it does not import or invoke the generator and requires no network connection. Run instructions and implementation limits are documented in the demonstrator README.

## Collaboration

BLUE welcomes exploratory collaboration with civic-tech initiatives, consumer-advice organisations, debt-counselling services, universities, researchers, public-interest technologists and responsible technology partners.

Potential contributions include independent review of fictional cases, usability testing, accessibility and security review, local legal-source validation, pilot evaluation and technical mentoring.

For project information and contact, visit https://blueforhumanity.org/.

## Licensing

The repository is publicly viewable. **No open-source licence is currently declared.** Public visibility does not itself grant permission to reuse, modify or redistribute the code. Please contact the project founder before reusing repository materials.

---

*AI as a partner, not a replacement. Human dignity, autonomy and the common good come first.*
