# BLUE Creator ID — archived Legacy 0.x technical specification
**Historical canonical-JSON signature reference demonstration**

|||
|---|---|
|**Status**|Legacy 0.x (pre-official reference profile)|
|**Historical wire marker**|`spec_version: "1.0"` (preserved)|
|**Date**|2026-12-27|
|**Project**|[BLUE for Humanity](https://blueforhumanity.org/)|
|**Repository**|[MarianMeller/blue-platform](https://github.com/MarianMeller/blue-platform)|
***
> Archived from the former root technical specification. The founder designated this demonstrator Legacy 0.x on 30 December 2026. Historical references to v1.0 describe the legacy profile, not the official artifact-backed protocol. See the [official technical overview](../BLUE-Creator-ID.md), [official protocol](../PROTOCOL.md) and [implementation map](../docs/CREATOR_ID_IMPLEMENTATIONS.md). The historical wire marker is unchanged.

## Scope Boundary (legacy profile)
The legacy BLUE Creator ID reference demo demonstrates **Independently Verifiable Provenance**.
It is intentionally limited to what can be cryptographically verified without external services after installing local dependencies.
**Explicitly out of scope for the legacy profile:**
- External identity services
- Trust registries
- Blockchain or distributed ledgers
- Real-world identity authentication
- Any claim that verification proves who a human creator actually is

***
## Fundamental Principle
> **Successful cryptographic verification establishes the integrity of the Provenance Chain and the validity of the declared public-key association with the Creator ID within the presented chain. It does not establish or authenticate the real-world identity of the human creator.**

This principle is architectural and non-negotiable.
***
## 1. Purpose
The legacy reference demo provides a self-contained, repeatable mechanism for documenting and independently verifying the declared provenance of content.
**We do not promise that we know who created the material.**
**We prove what can actually be verified.**
## 2. What the legacy profile establishes

|Establishes|Does Not Establish|
|---|---|
|Integrity of the Provenance Chain|Real-world identity of any human|
|Validity of all signatures in the chain|That a Creator ID belongs to a specific person|
|Declared public-key association with Creator ID *within the presented chain*|Authenticity or truthfulness of participation claims|
|Consistency of content hashes across stages|Any fact outside the signed chain|
## 3. Provenance Chain
An ordered sequence of individually signed stages.
Each stage contains:
- Stage number
- Creator ID
- Action
- Human participation level
- Content hash
- Previous hash (except first stage)
- Timestamp
- Signature
- Public key (for independent verification)

The chain is self-contained for verifying the signed declarations and declared hash links; it does not embed original content bytes, so their digests cannot be recomputed by this verifier.
## 4. Independent Verifier
The verifier must be:
- Completely independent of any chain generator
- Able to operate on a single JSON file
- Fully offline
- Free of any dependency on BLUE servers or services
- Free of any network requirement
- Explicit in communicating the Fundamental Principle after successful verification

## 5. Demonstrator

The repository includes a reference demonstrator under `provenance-demo/`:

- A reference generator (`provenance_demo.py`) that creates a sample multi-stage chain
- An independent verifier (`verify_chain.py`) that does not import or invoke the generator
- A demonstrator README with local installation and usage instructions
- The legacy serialization, hashing and signing rules in [BLUE-Creator-ID-Canonical-Rules.md](../BLUE-Creator-ID-Canonical-Rules.md)

The generator writes `example_chain.json` locally when run. The verifier accepts the resulting JSON file as input and performs verification offline. The generated example is an output artifact; it need not be committed to the repository.

The generator is not a trusted component of verification. The verifier independently reconstructs each canonical payload and verifies its Ed25519 signature.

## 6. Future layers (outside the legacy profile)
The following may be considered in later versions, but are deliberately excluded from the legacy profile:
- Optional Identity & Trust Layer
- Creator Identity Registry with stronger binding
- External anchoring or witnessing
- Reputation or trust signals

Any future layer must preserve the ability to verify historical legacy chains independently and must never weaken the Fundamental Principle.
***
**BLUE Creator ID Legacy 0.x — historical reference demonstration**
*We do not promise that we know who created the material.*
*We prove what can actually be verified.*
*BLUE for Humanity*
