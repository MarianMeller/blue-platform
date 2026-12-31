# BLUE Creator ID — Demonstrator
**Independently Verifiable Provenance (v1.0)**

<!-- creator-id-versions -->
> **Retired format (legacy-1.0).** Kept only to verify earlier signatures. For new signatures use [PROTOCOL.md](../PROTOCOL.md). See [versions and compatibility](../CREATOR-ID-VERSIONS.md).

Self-contained demonstration of BLUE Creator ID.
No external servers. Fully offline. No real-world identity authentication.

## Fundamental Principle

> Successful cryptographic verification establishes the integrity of the Provenance Chain and the validity of the declared public-key association with the Creator ID within the presented chain.
>
> It does not establish or authenticate the real-world identity of the human creator.

## Contents

| File | Description |
|---|---|
| `provenance_demo.py` | Reference generator |
| `verify_chain.py` | Independent verifier |
| `../BLUE-Creator-ID.md` | Technical Specification v1.0 |
| `../BLUE-Creator-ID-Canonical-Rules.md` | Canonical serialization, hashing and signing rules |

## Requirements

- Python 3.10 or newer
- PyNaCl

```bash
python -m pip install pynacl
```

## Usage

Run these commands from this directory:

```bash
# Generate an example chain
python provenance_demo.py

# Verify it independently (offline)
python verify_chain.py example_chain.json
```

The generator writes `example_chain.json` in the current directory. The generated example file is an output artifact and is not required to be committed to the repository.

## What is verified

- Ed25519 signatures for every stage
- Canonical payload reconstruction using the specified signed fields
- SHA-256 content-hash format
- Stage order and required field types/formats
- Provenance Chain continuity (`previous_hash`)

## What is not verified

- Real-world identity of any creator
- Truthfulness of participation declarations
- The original content (the verifier checks the declared hash's format and signed association; it does not possess the original content to recompute the hash)

## Notes

- The verifier does not import, invoke or trust the generator.
- All verification is local and offline.
- No network connection is required.
- The verifier enforces the recommended chain-continuity check: each stage's `previous_hash` must equal the preceding stage's `content_hash`.
- After successful verification, the verifier displays the Fundamental Principle.
