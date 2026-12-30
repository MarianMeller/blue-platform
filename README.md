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

| Area | Live demonstration | Documentation / source |
|---|---|---|
| CLAIMS / DEBT | [Open](https://blueforhumanity.org/claims/) | [claims/](claims/README.md) |
| ADMIN | [Open](https://blueforhumanity.org/admin/) | [admin/](admin/README.md) |
| BENEFITS / SOCIAL | [Open](https://blueforhumanity.org/benefits/) | [benefits/](benefits/README.md) |
| HEALTH | [Open](https://blueforhumanity.org/health/) | [health/](health/README.md) |
| WORK | [Open](https://blueforhumanity.org/work/) | [work/](work/README.md) |
| ALGORITHMS / DECISIONS | [Open](https://blueforhumanity.org/algorithms/) | [algorithms/](algorithms/) |
| Shared platform | — | [core/](core/) |
| Creator ID | Local Python tools | [Implementation map](docs/CREATOR_ID_IMPLEMENTATIONS.md) |
| Public manifesto | — | [English](manifesto-en.txt) · [Chinese](manifesto-cn.txt) |

Site entry point: [`index.html`](index.html). The [`CNAME`](CNAME) file defines the custom domain; the [official logo](blue-official-logo.png) is maintained unchanged.

See the individual module documentation for scope, limitations, sources and evaluation plans.

## Privacy and safety

Do not submit real personal, health, financial or legal documents to public demonstrations or issue trackers. Use fictional or properly anonymised examples only. A demonstration must not be treated as a substitute for a qualified adviser, an official authority or a court deadline.

The CLAIMS prototype is designed to keep entered letter text in the browser session rather than transmit it to an AI service. Review the relevant module documentation and the live site's privacy information before using any feature.

## BLUE Creator ID — Independently Verifiable Provenance

BLUE Creator ID v1.0 defines a self-contained Provenance Chain and an offline independent-verification model. Its scope is limited to cryptographic integrity and the declared public-key association with a Creator ID within the presented chain; it does not authenticate a human creator's real-world identity.

**Official v1.0 (founder decision, 30 December 2026):** the repository-root artifact-backed format defined in [PROTOCOL.md](PROTOCOL.md). The earlier canonical-JSON signature prototype is designated **Legacy 0.x**. Its historical wire marker (`spec_version: "1.0"`) is intentionally preserved for compatibility; it is not the official v1.0 `protocol_version` marker. The two formats are incompatible.

| Implementation | Run / specification |
|---|---|
| **Official v1.0** — artifact-backed verifier, binary signature payload | [Technical overview](BLUE-Creator-ID.md) · [Normative protocol](PROTOCOL.md) · [verify_chain.py](verify_chain.py) · [example_chain.json](example_chain.json) · [root test plan](TESTING.md) |
| **Legacy 0.x** — canonical-JSON reference demonstrator | [Demonstrator README](provenance-demo/README.md) · [Archived specification](provenance-demo/SPECIFICATION.md) · [Legacy canonical rules](BLUE-Creator-ID-Canonical-Rules.md) |

For developers reviewing the root verifier, run from the repository root:

```bash
python -m pip install -r requirements.txt
python -m unittest -v
python verify_chain.py example_chain.json
```

The root verifier recomputes content digests from embedded artifacts. The separate JSON demonstrator verifies signatures and declared hashes, but does not contain original content bytes. Both verify locally without the generator or BLUE services. Neither proves real-world identity, factual truth, trusted time or legal ownership, nor that an unseen later stage does not exist.

See the [implementation map](docs/CREATOR_ID_IMPLEMENTATIONS.md) for precise differences and the [Security Model](SECURITY_MODEL.md) for the root profile's limits.

## Collaboration

BLUE welcomes exploratory collaboration with civic-tech initiatives, consumer-advice organisations, debt-counselling services, universities, researchers, public-interest technologists and responsible technology partners.

Potential contributions include independent review of fictional cases, usability testing, accessibility and security review, local legal-source validation, pilot evaluation and technical mentoring.

For project information and contact, visit https://blueforhumanity.org/.

## Licensing

- **Software source:** [Apache License 2.0](LICENSE) (`Apache-2.0`); see [NOTICE](NOTICE).
- **Technical documentation and specifications:** [Creative Commons Attribution 4.0 International](LICENSE-CC-BY-4.0) (`CC-BY-4.0`). Attribute Marian Meller — BLUE for Humanity and indicate changes as required.
- **Official logo, brand identity, visual assets, and separate nontechnical publications:** excluded from these licensing grants; third-party materials retain their own terms.

See [LICENSING.md](LICENSING.md) for precise file scope, attribution guidance, and reserved materials. The licenses permit use, adaptation and redistribution, including commercial use, under their respective terms. No project endorsement, partnership or transfer of project ownership is implied.

---

*AI as a partner, not a replacement. Human dignity, autonomy and the common good come first.*
