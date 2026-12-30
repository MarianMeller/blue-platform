# BLUE Publication ID — Digital Provenance & Accountability

<img src="../blue-official-logo.png" alt="BLUE for Humanity" width="300">

**Version:** 0.1 experimental demonstrator · **Date:** 2026-12-30  
**Initiative:** BLUE for Humanity · **Founder:** Marian Meller

## Purpose

A privacy-preserving, independently verifiable publication receipt for digital content. The design combines a **digital fingerprint** (SHA-256 of exact content bytes) and a **banknote-like serial number** (a unique random publication ID), bound to a pseudonymous sender by an Ed25519 signature. A recipient can make a new signed repost receipt that references the prior complete signed receipt. Multiple independent senders can therefore participate in an explicitly supplied distribution path.

This is an experimental, opt-in extension alongside BLUE Creator ID v1.0, not a replacement or a new identity registry. No existing Creator ID format is modified. No biometrics, real names, mandatory account, blockchain, online server or platform-specific API is required for verification.

## Separation of identities

| Field | Role |
| --- | --- |
| `content_hash` | Fingerprint of exact bytes; identical copies have the same digest. |
| `publication_id` | Random UUIDv4 per signed publication/repost event, not per person. |
| `sender_id` | Pseudonymous identifier derived from an Ed25519 public key. |
| `creator_provenance_hash` | Optional hash reference to an independently verifiable creator-provenance document. Does not itself authenticate the creator. |
| `previous_receipt_hash` | Signed link to the complete preceding receipt, including its signature. |

A publisher need not be the creator. A first receipt claims publication, not authorship. Subsequent receipts claim reposts of the **same exact bytes**. The first receipt is not a trusted statement of the earliest real-world publication.

## Run the demonstrator

From the repository root, using Python 3.10+:

```sh
python -m pip install -r requirements.txt
python -m unittest discover -s publication-id -v
python publication-id/publication_demo.py demo-output
python publication-id/verify_publication.py demo-output/receipts.json demo-output/content.txt
```

Use a new output directory; the demo will not overwrite existing files. It generates three ephemeral signing keys and synthetic content, not actual media posts. The verifier does not import the generator. The successful result includes the head hash, first and last sender IDs, publication ID, receipt count, and explicit limits. Modify the content file or a signed receipt to observe a failure. No network is needed once dependencies are installed.

If the final receipt hash was obtained independently, pass it with `--expected-head sha256:...` to detect truncation or substitution of the presented path. If an exact Creator ID document is available, pass it with `--creator-provenance path.json` to check the signed reference; run its corresponding independent Creator ID verifier separately. A matched reference only verifies its bytes, not its claims or connection to the media payload.

## Wire format (v0.1)

The strict UTF-8 JSON envelope has exactly `format` (`BLUE-PUBLICATION-ID`), `version` (`0.1`), and `receipts` (an ordered array of 1–1,000 objects). Each receipt has exactly these nine members; all fields except `signature` are signed.

| Field | Encoding / rule |
| --- | --- |
| `publication_id` | `blue:pub:` + canonical lowercase UUIDv4; unique within the presented path |
| `sender_id` | `blue:sender:` + lowercase SHA-256 hex of ASCII `BLUE-PUBLICATION-ID:SENDER-ID:V01` + NUL byte + raw 32-byte public key |
| `public_key` | 32 raw Ed25519 public key bytes, encoded as 64 lowercase hex characters |
| `action` | `publish` on first receipt, otherwise `repost` |
| `content_hash` | `sha256:` + 64 lowercase hex characters (SHA-256 of supplied content bytes), constant throughout the path |
| `previous_receipt_hash` | JSON null on first receipt, otherwise the preceding receipt digest |
| `timestamp` | Declared UTC timestamp `YYYY-MM-DDTHH:MM:SSZ` (not externally authenticated) |
| `creator_provenance_hash` | JSON null or `sha256:` + lowercase SHA-256 hex of exact optional document bytes, unchanged throughout path |
| `signature` | 64 raw Ed25519 signature bytes as 128 lowercase hex characters |

Canonical JSON: UTF-8; lexicographically sorted keys; no insignificant whitespace; separators `,` and `:`; literal Unicode (all currently permitted receipt field values are ASCII); no duplicate members or nonstandard numerical constants. The signature is over ASCII `BLUE-PUBLICATION-ID:RECEIPT:V01` + NUL byte + canonical JSON of the eight signed members. The complete receipt digest is `sha256:` + lowercase SHA-256 hex of ASCII `BLUE-PUBLICATION-ID:RECEIPT-HASH:V01` + NUL byte + canonical JSON of all nine members. Domain separation prevents reuse as other BLUE signature types.

The verifier independently computes each digest, derives each sender ID from the offered key, validates each signature, validates strict membership and encodings, checks publication ID uniqueness within the path, requires constant content and provenance digests and validates the ordered links. In v0.1 the receipt document is bounded at 2 MiB and the exact content at 25 MiB. A valid document returns `VALID`; invalid/unavailable inputs return a nonzero exit code, not a verdict about the person or message.

## What the proof does not establish

- A pseudonymous public key is not a civil identity or proof of a real social-media account. A signer may control multiple keys, and a stolen key weakens attribution.
- Anyone can sign a false assertion or an unauthorized copy. Receipt validity does not prove true statements, authorship, ownership, platform activity, trusted time or exclusive origin.
- The verifier cannot see missing or unsigned media activity. A valid prefix or fork is possible unless an independently obtained expected head is available. Reposting does not make an exclusive or complete global chain.
- UUIDv4 is collision-resistant at practical scales, not a global uniqueness registry. Sender IDs can correlate activity across receipts. Use consent, context-specific keys and minimal disclosure.
- Re-encoding, screenshots, crops, edits and platform transformations change the exact-byte hash. Changed content needs a separately signed publication and a future explicit derivation mechanism. A missing receipt is **unverified**, not proof of fraud.
- Optional creator provenance is only a hash reference in this module. Actual provenance verification, real-identity attestations, key storage/rotation/recovery/revocation, interoperable packaging, platform integration and independent security audit are future work.
- The demo provides no production key-management or publishing service. It must not be used to police, rank or automatically sanction users.

## Positioning and next steps

An interoperable pilot can evaluate whether media readers can distinguish a signed publisher, an unverified claim, and a modified payload without requiring disclosure of an identity. Compare and integrate with existing standards, notably C2PA/Content Credentials and the CAWG Identity Assertion ([C2PA](https://c2pa.org/), [CAWG](https://cawg.io/specs/)). Do not claim first-in-the-world or patent novelty without independent prior-art review.

Next: independently review the protocol and threat model; build a reference receiving UI; test media transformations and cross-platform carriage; evaluate consent-based external identity binding without changing the existing offline verification layers. Seek a research/pilot partner for measurable evaluations before deployment.

*BLUE for Humanity — Different intelligences. Shared purpose. Human progress.*
