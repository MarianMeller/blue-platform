# BLUE Creator ID — Verification Test Plan

**Target:** BLUE Creator ID Technical Specification v1.0  
**Status:** Test requirements; execution pending implementation review  
**Scope:** Independent, offline verification of a self-contained Provenance Chain

## 1. Purpose

This document defines the minimum acceptance tests for the independent verifier. It does not claim that these tests have already been executed or passed.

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
| T09 | Remove a required stage or leave a detectable gap in stage numbering | `INCOMPLETE` if the chain is demonstrably truncated; otherwise `INVALID` for contradictory ordering |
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
| Valid baseline | Not run |
| Signature and hash tampering | Not run |
| Creator ID / public-key binding | Not run |
| Missing and reordered stages | Not run |
| Malformed input handling | Not run |
| Offline and independence checks | Not run |
| Repeatability | Not run |

## 8. Protocol details that must be fixed before final test automation

The implementation review must confirm and document:
1. The exact JSON schema and required fields.
2. The exact byte representation covered by each signature.
3. The canonicalization rules, if JSON objects are signed or hashed.
4. The precise content-hash algorithm and encoding.
5. The precise previous-stage hash construction.
6. The signature algorithm and public-key encoding.
7. Whether stage numbering starts at zero or one.
8. The rule that distinguishes a truncated chain (`INCOMPLETE`) from a contradictory chain (`INVALID`).

Tests must follow the actual documented protocol; they must not invent or silently assume these rules.

## 9. Release gate

BLUE Creator ID v1.0 must not be described as having a fully tested independent verifier until:
- All applicable acceptance tests pass.
- Offline execution is demonstrated.
- The verifier is shown to operate without the generator.
- The test fixtures and execution record are published.
- The Fundamental Principle is displayed after every successful verification.
