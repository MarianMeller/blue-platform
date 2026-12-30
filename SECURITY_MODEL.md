# BLUE Creator ID — Security Model

**Target:** Official BLUE Creator ID v1.0 repository-root artifact-backed verifier ([PROTOCOL.md](PROTOCOL.md))  
**Status:** Design boundary for implementation review

## 1. Security objective

The v1.0 objective is to let an independent verifier determine whether a presented Provenance Chain is structurally consistent and whether its declared hashes, stage links, signatures, and Creator ID/public-key association verify under the protocol.

The verifier evaluates the evidence contained in the presented chain. It does not consult an external authority. The separate Legacy 0.x canonical-JSON demonstrator has a different, narrower evidentiary scope; see the [implementation map](docs/CREATOR_ID_IMPLEMENTATIONS.md).

## 2. Trust boundary

The verifier must treat the input JSON and every value inside it as untrusted until checks succeed.

The verifier must not trust:
- The chain generator.
- A claim made in a stage's descriptive text.
- A Creator ID as proof of a real-world identity.
- A public key as proof of ownership by a named person.
- A timestamp as proof that an event occurred at that real-world time.
- A participation label as proof that the described human participation actually occurred.

The verifier may trust only the result of the specified local cryptographic and structural checks, subject to the correctness of its own implementation and cryptographic dependencies.

## 3. What successful verification means

A `VALID` result means that the chain presented to the verifier satisfies the documented v1.0 verification rules: its required structure is present, its cryptographic signatures validate, its hash relationships are consistent, and the declared Creator ID/public-key association is valid within the signed chain.

It does not establish:
- The real-world identity of a human creator.
- That the declared Creator ID belongs to a particular person.
- The truthfulness of statements about actions or human participation.
- The real-world time or circumstances of creation.
- The legal ownership, originality, or copyright status of the content.
- Any fact not cryptographically established by the presented chain.

## 4. Threats and required controls

| Threat | Required control |
|---|---|
| Stage content is modified after signing | Signature verification must fail. |
| Content hash is altered | Recompute and compare the hash; reject mismatch. |
| A stage is inserted, removed from the interior, or reordered without valid reconstruction | Validate stage sequence and previous-hash linkage. A valid presented prefix does not prove that no later stage exists. |
| A signature is replaced | Verify each stage signature against the public key carried by the signed protocol data. |
| Creator ID is altered | Verify the signed association between Creator ID and public key. |
| Malformed or hostile JSON is supplied | Parse defensively; reject invalid structure; do not execute input content. |
| Network or external service is unavailable | Verification remains fully offline. |
| Generator is compromised or misleading | Independent verifier checks the chain without trusting or invoking the generator. |
| A valid chain is misrepresented as proof of human identity | Display the Fundamental Principle prominently after every `VALID` result. |

## 5. Key-handling boundary

The verifier requires public keys only. It must not request, store, derive, or transmit private keys.

Private-key generation, storage, backup, rotation, and compromise recovery are not established by the v1.0 verifier specification and must not be implied by its verification result.

## 6. Implementation cautions

Before release, implementation review must verify:
- A single unambiguous serialization/signing procedure.
- Strict validation of required fields and data types.
- Explicit algorithm identifiers or a fixed, documented algorithm profile.
- Safe handling of invalid encodings and oversized inputs.
- No execution of embedded code or shell commands from input data.
- No network calls, telemetry, or remote lookups.
- Clear separation between parse errors, incomplete evidence, and cryptographic invalidity.

The exact algorithms and serialization rules must be taken from the implementation protocol and documented explicitly. This document does not silently select algorithms or canonicalization rules.

## 7. Fundamental Principle

> Successful cryptographic verification establishes the integrity of the Provenance Chain and the validity of the declared public-key association with the Creator ID within the presented chain. It does not establish or authenticate the real-world identity of the human creator.

This limitation is an architectural requirement, not a disclaimer that may be removed from the verifier interface.
