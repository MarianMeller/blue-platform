# BLUE Creator ID
**Technical Specification v1.0**
**Independently Verifiable Provenance**

|||
|---|---|
|**Status**|v1.0|
|**Version**|1.0|
|**Date**|2026-12-27|
|**Project**|[BLUE for Humanity](https://blueforhumanity.org/)|
|**Repository**|[MarianMeller/blue-platform](https://github.com/MarianMeller/blue-platform)|
***
> **Implementation scope:** This document describes the canonical-JSON signature reference demonstrator in `provenance-demo/`. The repository-root artifact-backed verifier uses a different binary signature payload and JSON envelope specified in [PROTOCOL.md](PROTOCOL.md). These formats are not interchangeable. See the [implementation map](docs/CREATOR_ID_IMPLEMENTATIONS.md).

## Scope Boundary (v1.0)
BLUE Creator ID v1.0 delivers **Independently Verifiable Provenance**.
It is intentionally limited to what can be cryptographically verified without external dependencies.
**Explicitly out of scope for v1.0:**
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
BLUE Creator ID v1.0 provides a self-contained, repeatable, and tamper-resistant mechanism for documenting and independently verifying the declared provenance of content.
**We do not promise that we know who created the material.**
**We prove what can actually be verified.**
## 2. What v1.0 Establishes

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

The chain is self-contained. All information required for verification is present in the chain itself.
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
- The normative serialization, hashing and signing rules in `BLUE-Creator-ID-Canonical-Rules.md`

The generator writes `example_chain.json` locally when run. The verifier accepts the resulting JSON file as input and performs verification offline. The generated example is an output artifact; it need not be committed to the repository.

The generator is not a trusted component of verification. The verifier independently reconstructs each canonical payload and verifies its Ed25519 signature.

## 6. Future Layers (Out of Scope for v1.0)
The following may be considered in later versions, but are deliberately excluded from v1.0:
- Optional Identity & Trust Layer
- Creator Identity Registry with stronger binding
- External anchoring or witnessing
- Reputation or trust signals

Any future layer must preserve the ability to verify v1.0 chains independently and must never weaken the Fundamental Principle.
***
**BLUE Creator ID v1.0 — Independently Verifiable Provenance**
*We do not promise that we know who created the material.*
*We prove what can actually be verified.*
*BLUE for Humanity*
