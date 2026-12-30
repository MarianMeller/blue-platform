# BLUE Creator ID — Legacy 0.x reference demonstrator
**Historical canonical-JSON signature profile**

Self-contained demonstration of the historical **canonical-JSON signature reference profile** of BLUE Creator ID, designated Legacy 0.x on 30 December 2026. It is retained for compatibility and educational review, not for new official v1.0 integrations.
No external servers. Fully offline after dependency installation. No real-world identity authentication.

The historical legacy wire marker remains `spec_version: "1.0"` in generated files and the verifier. Do not relabel or re-sign existing chains. This generator and verifier use a different JSON format, hash linkage and signature encoding from the official v1.0 [root protocol](../PROTOCOL.md) and its fixture. See the [version and implementation map](../docs/CREATOR_ID_IMPLEMENTATIONS.md).

## Fundamental Principle

> Successful cryptographic verification establishes the integrity of the Provenance Chain and the validity of the declared public-key association with the Creator ID within the presented chain.
>
> It does not establish or authenticate the real-world identity of the human creator.

## Contents

| File | Description |
|---|---|
| `provenance_demo.py` | Reference generator |
| `verify_chain.py` | Independent verifier |
| [SPECIFICATION.md](SPECIFICATION.md) | Archived Legacy 0.x technical specification |
| [Legacy canonical rules](../BLUE-Creator-ID-Canonical-Rules.md) | Historical serialization, hashing and signing rules |

## Requirements

- Python 3.10 or newer
- PyNaCl

```bash
python -m pip install -r requirements.txt
```

## Usage

Run these commands from this directory:

```bash
# Generate an example chain
python provenance_demo.py

# Verify it independently (offline)
python verify_chain.py example_chain.json
```

The generator writes `example_chain.json` next to `provenance_demo.py`. The generated example file is an output artifact and is ignored by Git; the committed root `../example_chain.json` is a different fixture.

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
- Whether a later stage exists, whether timestamps are trustworthy, or whether the content is true
- Strong identity binding between separate creators or across independent chains

## Smoke tests

From the repository root, install both profiles' dependencies and run the CLI smoke tests:

```bash
python -m pip install -r requirements.txt -r provenance-demo/requirements.txt
python -m unittest discover -s provenance-demo/tests -v
```

The tests generate an ephemeral sample, verify it, reject signed-data/key/link tampering and confirm that the two formats are not accepted by each other's verifier. They are smoke tests, not an independent security audit or a complete conformance suite.

Local execution record (2026-12-30): all 6 CLI smoke tests passed on Python 3.12.16, PyNaCl 1.6.2 and cryptography 50.0.0 using the repository implementations. This does not establish a network-isolation test or a complete audit.

## Notes

- The verifier does not import, invoke or trust the generator.
- All verification is local and offline.
- No network connection is required.
- The verifier enforces the recommended chain-continuity check: each stage's `previous_hash` must equal the preceding stage's `content_hash`.
- After successful verification, the verifier displays the Fundamental Principle.
