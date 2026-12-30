# BLUE Creator ID — Verification Test Plan

**Target:** Official BLUE Creator ID v1.0 repository-root artifact-backed verifier ([PROTOCOL.md](PROTOCOL.md))  
**Status:** Acceptance plan with a partial execution record (section 7); additional validation pending  
**Scope:** Independent, offline verification of a self-contained Provenance Chain

## 1. Purpose

This document defines minimum acceptance tests for the repository-root independent verifier. Only the runs explicitly recorded in section 7 are confirmed. The separate [Legacy 0.x canonical-JSON reference demonstrator](provenance-demo/README.md) has its own smoke tests and is not covered by this acceptance record.

The verifier must be tested independently of the chain generator. Tests must use fixed fixtures (test vectors), so the expected result is deterministic and repeatable.

## 2. Required result states

The verifier must return exactly one machine-readable status for each input:

| Status | Meaning |
|---|---|
| `VALID` | All required structural, hash-linkage, Creator ID/public-key association, and signature checks pass. |
| `INVALID` | The input contains a verifiable contradiction, failed signature, failed hash, invalid ordering, or tampering. |
| `INCOMPLETE` | Required chain data or fields are absent, so a complete verification decision cannot be made. |
| `ERROR` | The input cannot be safely processed, for example malformed JSON, unsupported encoding, or an unexpected processing failure. |

A non-`VALID` result must never be presented as successful verification. Error output must not expose private key material.

## 3. Acceptance test matrix

| ID | Test fixture / mutation | Expected status |
|---|---|---|
| T01 | Untampered, structurally complete chain with valid signatures and hashes | `VALID` |
| T02 | Change signed content or a signed stage field without re-signing | `INVALID` |
| T03 | Replace a stage signature with an invalid signature | `INVALID` |
| T04 | Change a content hash while retaining the original signature | `INVALID` |
| T05 | Break a previous-hash link between adjacent stages | `INVALID` |
| T06 | Change Creator ID while retaining the original signature | `INVALID` |
| T07 | Substitute a public key that does not validate the stage signature | `INVALID` |
| T08 | Remove a required field from an otherwise parseable stage | `INCOMPLETE` |
| T09 | Remove an interior stage or leave a detectable gap in stage numbering | `INVALID` for contradictory ordering. A clean valid prefix is not evidence that the chain is complete; see [PROTOCOL.md](PROTOCOL.md). |
| T10 | Reorder stages without recomputing valid links and signatures | `INVALID` |
| T11 | Supply malformed JSON | `ERROR` |
| T12 | Supply an empty JSON object or unsupported top-level structure | `INCOMPLETE` or `ERROR`, according to the documented parser contract; never `VALID` |
| T13 | Repeat verification of the same fixture in separate runs | Identical status and equivalent verification details |
| T14 | Verify while network access is unavailable | Same result as an ordinary offline run |
| T15 | Verify on a clean environment with only documented local dependencies | Same result; no BLUE service or generator required |

## 4. Independence and offline tests

The verifier must:
- Accept a single local JSON file as its input.
- Complete verification without network access.
- Make no requests to BLUE servers, identity providers, registries, blockchains, or other external services.
- Not import or execute the generator as part of verification.
- Require no private key.
- Work from a clean environment using only documented dependencies.
- Produce deterministic results for the same input and verifier version.

Network independence should be checked by running the verifier in an environment where outbound network access is disabled, not merely by inspecting the source code.

## 5. Creator ID and public-key association

Tests must establish only that the presented chain cryptographically binds the declared Creator ID and public key according to the protocol's signed data.

A successful result must not be interpreted as proof that the Creator ID belongs to a particular real-world person.

The following statement must be displayed after every `VALID` result:

> Successful cryptographic verification establishes the integrity of the Provenance Chain and the validity of the declared public-key association with the Creator ID within the presented chain. It does not establish or authenticate the real-world identity of the human creator.

## 6. Test-vector requirements

Each fixture must include:
- A unique test ID and a short description.
- The input JSON.
- The expected status.
- The exact mutation applied, if any.
- A short explanation of why that status is expected.

At least one valid multi-stage chain must be retained as a known-good baseline. Mutated fixtures must be derived from that baseline and must not overwrite it.

## 7. Execution record

No test is considered passed until it has been run against the actual independent verifier and the result recorded.

| Test group | Status |
|---|---|
| Valid two-stage baseline | **Passed** — CI command-line verifier returned `VALID` for 2 stages and 2 artifacts. |
| Artifact and signature tampering | **Passed** — automated unit tests. |
| Creator ID / public-key binding | **Passed** — automated unit tests. |
| Previous-hash linkage and reordered stages | **Passed** — automated unit tests. |
| Missing fields and referenced artifacts | **Passed** — automated unit tests returned `INCOMPLETE`. |
| Malformed JSON, duplicate keys, invalid digest syntax | **Passed** — automated unit tests. |
| Repeatability | **Passed** — identical result for repeated verification. |
| Clean GitHub Actions checkout on Ubuntu | **Passed** — Python 3.13.18, cryptography 51.0.1. |
| Network-disabled execution | **Not run**. |
| Cross-platform compatibility / full security audit | **Not run**. |

**Confirmed CI execution (2026-12-27):** GitHub Actions run [#2](https://github.com/MarianMeller/blue-platform/actions/runs/52116806504) completed successfully. It ran all 14 unit tests and verified the committed `example_chain.json` as `VALID` (2 stages, 2 artifacts). The first CI run exposed a Base64 transcription error in the second example artifact; the fixture was corrected and the subsequent clean-checkout run passed. This correction is retained in the repository history.

A separate local run also passed 14 unit tests using Python 3.13.5 and cryptography 46.0.4. The passing CI run is the confirmation against the committed repository state. These results do not establish network-isolation testing, cross-platform compatibility, or a full security audit.

**Additional local check (2026-12-30):** All 14 root unit tests passed on Python 3.12.16 / cryptography 50.0.0, and the unchanged committed example returned `VALID` for 2 stages and 2 artifacts. This was a local run against the fetched repository files, not a network-isolation test or independent audit.

## 8. Normative protocol for test automation

The canonical JSON envelope, content-artifact representation, SHA-256 digest rules, Ed25519 signature payload, stage-link construction, field constraints, stage numbering, and status mapping are defined normatively in [PROTOCOL.md](PROTOCOL.md). The implementation and tests must follow those rules exactly. Any protocol change requires a new version and new test vectors.

## 9. Release gate

BLUE Creator ID v1.0 must not be described as having a fully tested independent verifier until:
- All applicable acceptance tests pass.
- Offline execution is demonstrated.
- The verifier is shown to operate without the generator.
- The test fixtures and execution record are published.
- The Fundamental Principle is displayed after every successful verification.
