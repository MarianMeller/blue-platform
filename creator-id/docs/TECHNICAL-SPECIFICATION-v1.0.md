# BLUE Creator ID — Technical Specification v1.0

**Project:** BLUE for Humanity  
**Product:** BLUE Creator ID  
**Status:** Initial engineering specification — proposed, not production-approved  
**Version:** 1.0  
**Date:** 27 December 2026  
**Model:** Independent core + open interoperability + commercial integrations

## 1. Purpose

BLUE Creator ID is a privacy-preserving trust infrastructure for verifying digital credentials, creator-controlled keys, and the provenance and integrity of published content.

It is not a global reputation score, universal identity database, content-truth oracle, or automated punishment system.

The first demonstrator must prove that a creator can control a cryptographic identifier, sign a content-provenance record, and allow another person to independently verify the signature and the limits of the claim.

## 2. Product principles

1. **Human agency:** no consequential action or sanction is imposed automatically.
2. **Evidence, not scores:** show verifiable claims and evidence; do not rank people.
3. **Separation of claims:** distinguish key control, civil identity, authorship, content provenance, expertise, and factual accuracy.
4. **Privacy by design:** collect the minimum data needed; support pseudonymous use.
5. **User control:** credentials can be presented selectively and revoked by an authorised issuer or holder, subject to the credential model.
6. **Interoperability:** use established standards where practical; avoid proprietary identity or provenance formats.
7. **Transparency:** show what was checked, by whom, when, and what remains unknown.
8. **Due process:** no guilt inference from missing credentials, failed checks, pseudonymity, or unknown AI contribution.
9. **Security first:** private keys remain under the holder's control; secrets never enter public repositories.
10. **Honest limits:** a valid signature does not establish that a statement is true or that a key holder is a particular civil person.

## 3. First demonstrator scope

### Included
- Demo creator registration using a generated cryptographic key pair.
- Pseudonymous Creator ID derived from or associated with a public key / DID method selected after an interoperability review.
- Signed demo credential or equivalent verifiable statement.
- Local selection of a sample image or document.
- Content-provenance record containing a cryptographic digest and creator-controlled signature.
- Verification page validating the signature and detecting content alteration.
- Clear display of status, evidence, timestamps, issuer/subject roles, and limitations.
- Demo revocation/status handling.
- Synthetic sample accounts and files only.
- Basic audit events without unnecessary personal data.

### Explicitly excluded from MVP
- Government-ID checks or collection of identity documents.
- Biometric identification.
- Cross-platform account linking or covert correlation.
- Bot detection claims or automated attribution of coordinated activity.
- Reputation scores, trust scores, public leaderboards, penalties, or shadow bans.
- Automated truth/fact assessment.
- Production-scale credential issuance.
- Public blockchain anchoring or tokenisation.
- Native integrations with X, Telegram, Facebook, or LinkedIn.
- Claims of legal certification or regulatory compliance.

## 4. Terminology and claim model

The interface and API must not collapse distinct concepts into a single "verified" badge.

| Claim | What it can establish | What it cannot establish by itself |
|---|---|---|
| Key control | A party can produce a valid signature for a public key | Civil identity or good conduct |
| Credential validity | Signature and credential status validate under the selected trust framework | Truth of every statement in the credential |
| Civil identity | An identified issuer has asserted an identity attribute under its process | Authorship of every post or content truth |
| Content integrity | Checked bytes match the signed digest | That the content depicts reality |
| Provenance | A declared chain of origin/actions is cryptographically supported | That every declared event is honest or complete |
| AI disclosure | A creator or tool has declared AI involvement | Complete detection of AI-generated material |
| Accountability | A defined party or issuer accepted a stated role/claim | Automatic liability or guilt |

Unknown, absent, expired, revoked, invalid, and not checked are distinct states and must have distinct UI labels.

## 5. Standards strategy

Use established standards rather than inventing replacements:
- **W3C Verifiable Credentials Data Model 2.0** for portable credential data where appropriate.
- **W3C Decentralized Identifiers (DID)** only after selecting and documenting a suitable DID method and its trade-offs. A DID is not inherently private, decentralised, or censorship-resistant.
- **C2PA** for content provenance and authenticity metadata where supported by the relevant file type and tooling.
- **Web Crypto API** or a vetted cryptographic library for browser-side cryptographic operations.
- **OpenID4VCI / OpenID4VP** may be considered for later issuer and presentation flows; not required for the first local demonstrator.

Before implementation, record exact supported specification versions, compatible libraries, algorithm profiles, and test vectors in an Architecture Decision Record (ADR). Never silently substitute algorithms or downgrade verification.

## 6. Logical architecture

### Creator Portal
Create a demo creator profile; generate or import a supported key through a safe, explicit flow; display Creator ID and public verification material; create a signed content statement; display credential status and recovery/revocation guidance.

### Identity Core
Represent a pseudonymous creator identifier; bind public keys to the identifier; verify signatures and credential issuer trust; support key rotation and revocation/status checks.

The MVP must not collect civil identity data. A later identity-assurance integration must use an independent, qualified issuer and disclose exactly what attribute is asserted.

### Content Core
Calculate a cryptographic digest of exact file bytes; create or validate a provenance manifest using C2PA-compatible tooling where feasible; bind a content statement to a creator-controlled key; detect byte-level changes. Keep the original file in the browser during the first demo where technically feasible.

A digest does not prove that content is genuine, accurate, or complete.

### Verification API / Library
Verify signatures against trusted public keys; validate credential structure, issuer, validity period, and status; validate supported C2PA manifests; return structured results with evidence and limitations. Fail closed on invalid cryptographic checks; return "unknown / unsupported" rather than a positive result when a format or algorithm is unsupported.

### Public Verification Page
Display Creator ID or pseudonym; exact claim being checked; signature result; content-integrity result; provenance result; issuer and trust-framework information; issue/expiry/revocation status where applicable; verification time; and limitations.

Do not expose private contact details, identity documents, hidden account links, or unnecessary telemetry.

## 7. Conceptual data objects

These are conceptual schemas, not final interoperable JSON-LD definitions.

**Creator record**
- creator_id
- public_key_set
- display_name_or_pseudonym (optional)
- created_at
- key_status
- credential_references (optional)

**Credential record**
- credential_id
- issuer
- subject
- type
- issued_at
- valid_until (optional)
- credential_status_reference (where supported)
- proof / cryptographic signature

**Content provenance record**
- content_digest
- digest_algorithm
- media_type
- creator_id or key reference
- created_at
- declared_ai_involvement (self-declared / tool-attested / unknown)
- provenance_manifest_reference (optional)
- signature

Do not put email addresses, government identifiers, residential addresses, or raw identity documents into public records.

## 8. Verification result model

Return independent results rather than one opaque score.

- signature: valid | invalid | unknown
- credential: valid | expired | revoked | invalid | unknown
- content_integrity: intact | altered | unknown
- provenance: valid | invalid | unsupported | absent | unknown
- identity_assurance: none | issuer-asserted | not_checked
- ai_disclosure: declared | tool_attested | unknown
- checked_at: timestamp
- verifier_version: software version
- limitations: human-readable list

A successful result means only that the specified cryptographic and status checks passed under the displayed trust framework.

## 9. Security and privacy requirements

- Use established, maintained cryptographic libraries and documented algorithms.
- Do not implement cryptographic primitives manually.
- Do not transmit private keys to the server.
- Do not log secrets, private keys, raw identity documents, or unnecessary content.
- Provide clear warnings before key export or recovery.
- Design key rotation and revocation before public pilot use.
- Protect against replay, substitution, malformed credentials, algorithm confusion, and downgrade attacks.
- Validate MIME type and file size; treat uploaded files as untrusted input.
- Apply content-security controls and standard web security headers.
- Rate-limit public verification endpoints.
- Avoid public correlation of different pseudonyms by default.
- Publish a threat model and data-flow diagram before external pilot testing.
- Conduct dependency, code, and security testing before any production claim.

## 10. Initial threat model

| Threat | Initial mitigation |
|---|---|
| Stolen creator key | Key rotation, revocation, clear compromise workflow |
| Fake issuer | Explicit issuer trust policy and issuer verification |
| Altered file | Digest and signature validation |
| Forged manifest | C2PA/tooling validation and signature checks |
| Malicious upload | File validation, isolation, size limits |
| Pseudonym correlation | Pairwise identifiers and data minimisation |
| Misleading green badge | Claim-specific results and visible limitations |
| Compromised verifier | Reproducible tests, dependency review, independent audit |
| False identity assertion | Display issuer and assurance level; no unsupported identity claim |

## 11. MVP acceptance tests

The demonstrator is not ready to present as a working verification product until:
1. A generated demo key can sign a supported statement.
2. The corresponding public key validates the signature.
3. A one-byte change to the signed file is detected.
4. A signature made with the wrong key fails.
5. A revoked demo credential is not shown as valid.
6. An unsupported format returns an explicit unsupported/unknown result.
7. An absent provenance manifest is not described as proof of fraud.
8. Unknown AI contribution remains unknown; the system does not claim perfect AI detection.
9. Private keys and sample personal data do not appear in network requests or logs.
10. A user can understand exactly what the verification result proves and does not prove.

## 12. Delivery sequence

### Phase 0 — Architecture decisions
- Confirm repository stack and deployment constraints.
- Select credential and signing libraries.
- Select C2PA implementation and supported file types.
- Decide whether MVP uses a DID or a simpler key-bound identifier.
- Complete data-flow and threat-model documents.

### Phase 1 — Local demonstrator
- Synthetic creator registration.
- Key generation and signing.
- Content digest and signed statement.
- Verification page.
- Revocation simulation.
- Automated tests.

### Phase 2 — Public sandbox
- Deploy with synthetic data only.
- Publish supported formats and limitations.
- Add rate limits and security headers.
- Conduct independent technical review.

### Phase 3 — Controlled pilot
- Recruit a small, voluntary group of creators.
- Obtain informed consent.
- Measure usability, verification success, false acceptance/rejection, key-loss recovery, and privacy leakage.
- Do not integrate with social platforms until pilot findings justify it.

## 13. Success metrics

Measure:
- Signature verification correctness on supported test vectors.
- Detection rate for modified signed files.
- False acceptance and false rejection rates.
- Credential revocation propagation time.
- Percentage of users who correctly understand the result.
- Key recovery/rotation success.
- Unnecessary personal data collected (target: none in MVP).
- Independent security findings resolved.

Do not use follower counts, engagement, popularity, or a single reputation score as success metrics.

## 14. Governance and ownership

- BLUE defines product principles, public claims, and acceptance criteria.
- Technical contributors may propose changes through documented review.
- Trust and issuer-onboarding policies must be public before real credentials are issued.
- Commercial partners may fund or integrate the service but must not gain unilateral control over creator identity or public verification outcomes.
- The repository's existing licensing position must be reviewed before describing this module as open source. Public visibility alone does not grant reuse rights.

## 15. Release disclaimer

The first demonstrator is an experimental technical proof of concept. It is not a civil identity service, legal certification, universal content-authenticity guarantee, automated moderation system, or proof that a statement is true. Use fictional data until privacy, security, governance, and legal reviews are complete.

---

**BLUE for Humanity**  
*Different intelligences. Shared purpose. Human progress.*
