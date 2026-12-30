# BLUE Creator ID — Canonical Protocol Rules

**Protocol profile:** BLUE Creator ID v1.0  
**Status:** Official normative v1.0 protocol (founder decision, 30 December 2026)  
**Applies to:** JSON Provenance Chain and independent offline verifier

This document fixes the byte-level rules for the **repository-root artifact-backed verifier** (`verify_chain.py`, `example_chain.json`). It does not expand the v1.0 trust model.

> The canonical-JSON signature reference demonstrator in `provenance-demo/` is Legacy 0.x. Its historical `spec_version: "1.0"` identifier is preserved for backward compatibility. It has a different envelope, signing payload and chain linkage; it is not the official v1.0 protocol. See the [implementation map](docs/CREATOR_ID_IMPLEMENTATIONS.md).

## 1. Cryptographic profile

| Purpose | Required algorithm / encoding |
|---|---|
| Content digest | SHA-256 |
| Stage digest / chain link | SHA-256 |
| Digital signature | Ed25519 |
| Text encoding | UTF-8 |
| Unicode normalization | NFC before UTF-8 encoding |
| Public key | 32 raw Ed25519 bytes, standard Base64 in JSON |
| Signature | 64 raw Ed25519 bytes, standard Base64 in JSON |
| Digest text form | `sha256:` followed by 64 lowercase hexadecimal characters |

No algorithm negotiation is permitted in v1.0. An unknown algorithm identifier or protocol version must not be silently accepted.

## 2. JSON envelope

The UTF-8 JSON document has exactly four top-level members:

```json
{
  "format": "BLUE-CREATOR-ID",
  "protocol_version": "1.0",
  "artifacts": [],
  "stages": []
}
```

The four members are `format`, `protocol_version`, `artifacts`, and `stages`. No additional top-level members are permitted in v1.0.

- `format`: exact string `BLUE-CREATOR-ID`.
- `protocol_version`: exact string `1.0`.
- `artifacts`: array of content objects, each with exactly `content_hash` and `content_base64`.
- `stages`: non-empty ordered array of signed stages.

The JSON document is a transport container. JSON whitespace, indentation, and object-member order are not signed. The verifier parses the defined fields and constructs the signature bytes using the deterministic binary procedure in section 5.

JSON requirements:
- Input must be valid UTF-8 without a byte-order mark.
- Duplicate object member names are rejected.
- Non-standard values such as NaN and Infinity are rejected.
- The root must be an object; arrays and scalar roots are rejected.
- Unknown or missing members are rejected as `INCOMPLETE` or `INVALID` according to whether required evidence is absent or contradictory.
- JSON values must have the exact types defined here; implicit type conversion is forbidden.

## 3. Content artifacts

Every stage refers to content using `content_hash`. To make the JSON file self-contained and allow the verifier to recompute the content digest offline, every referenced content object must be present in `artifacts`.

Each artifact has exactly:
- `content_hash`: `sha256:` plus 64 lowercase hexadecimal characters.
- `content_base64`: standard Base64 encoding of the exact original content bytes, with padding and no whitespace or line breaks.

Verification procedure for each artifact:
1. Strictly Base64-decode `content_base64`.
2. Re-encode the decoded bytes using standard Base64; the result must exactly equal the supplied string.
3. Compute SHA-256 over the decoded bytes.
4. Encode the digest as lowercase hexadecimal with the `sha256:` prefix.
5. Compare it to `content_hash`; a mismatch is `INVALID`.

An empty content artifact is permitted and hashes the zero-length byte sequence. Duplicate artifact hashes are rejected. Every artifact must be referenced by at least one stage; every stage reference must resolve to exactly one artifact.

**Size limits for the v1.0 demonstrator:** maximum 10 MiB decoded per artifact, 25 MiB total decoded artifact bytes, 1,000 stages, and 50 MiB JSON input. A verifier must reject inputs exceeding these limits before allocating unbounded resources.

## 4. Stage JSON schema

Every stage has exactly these members:

| Member | JSON type | Rule |
|---|---|---|
| `stage_number` | integer | Consecutive positive integer, starting at 1; booleans are not integers for this purpose. |
| `creator_id` | string | 1–128 UTF-8 bytes after NFC normalization; no NUL or control characters. |
| `action` | string | 1–256 UTF-8 bytes after NFC normalization; no NUL or control characters. |
| `human_participation` | string | 1–128 UTF-8 bytes after NFC normalization; descriptive claim only. |
| `content_hash` | string | Must exactly match one artifact digest. |
| `previous_hash` | string or null | Null only for stage 1; otherwise the prior computed stage digest in the format defined above. |
| `timestamp` | string | UTC timestamp exactly `YYYY-MM-DDTHH:MM:SSZ`; no fractional seconds or offsets. |
| `public_key` | string | Canonical Base64 encoding of exactly 32 Ed25519 public-key bytes. |
| `signature` | string | Canonical Base64 encoding of exactly 64 Ed25519 signature bytes. |

All stages in one v1.0 chain must carry the same `creator_id` and the same `public_key`. Key rotation and multi-creator chains are outside this profile. A later protocol version may define them explicitly.

Text fields are normalized to Unicode NFC before encoding. The verifier must reject a value that is not already NFC rather than silently changing the signed meaning. Control characters, including U+0000 through U+001F and U+007F, are forbidden in `creator_id`, `action`, and `human_participation`.

The timestamp is a signed declaration supplied by the chain producer. It is not proof of trusted real-world time.

## 5. Exact signature payload

The signature is calculated over a deterministic binary payload, never over the JSON text.

Define:
- `U32(n)`: unsigned 32-bit integer in network byte order (big-endian).
- `U64(n)`: unsigned 64-bit integer in network byte order (big-endian).
- `LP(x)`: `U32(length(x)) || x`.
- `UTF8(s)`: NFC-normalized string encoded as UTF-8.
- `RAW32(hex)`: the 32 digest bytes represented by the 64 hexadecimal characters after `sha256:`.

The payload is the concatenation, in this exact order:

1. Domain separator bytes: ASCII `BLUE-CREATOR-ID:STAGE-SIGNATURE:V1` followed by one zero byte (`00`).
2. `U64(stage_number)`.
3. `LP(UTF8(creator_id))`.
4. `LP(UTF8(action))`.
5. `LP(UTF8(human_participation))`.
6. `RAW32(content_hash)`.
7. Previous-stage digest: 32 zero bytes for stage 1; otherwise `RAW32(previous_hash)`.
8. `LP(ASCII(timestamp))`.
9. The 32 raw public-key bytes.

No signature bytes are included in this payload. No JSON braces, property names, commas, whitespace, or Base64 text representations are included. The field order above is mandatory.

The Ed25519 signature is:

`signature = Ed25519.Sign(private_key, payload)`

Verification uses the public key from that stage and the exact payload reconstructed from the parsed fields. A failed signature check is `INVALID`.

## 6. Stage digest and chain linkage

After constructing the payload and validating the signature, compute the digest for that stage:

`stage_digest = SHA256(ASCII("BLUE-CREATOR-ID:STAGE-HASH:V1") || 00 || payload || signature_raw)`

Represent it as `sha256:` plus 64 lowercase hexadecimal characters.

For stage 1, `previous_hash` must be JSON null.

For every stage N greater than 1:
- `stage_number` must equal N.
- `previous_hash` must equal the computed digest of stage N-1 exactly.
- The verifier computes the digest of the current stage only after its signature and fields have been validated.

A gap, duplicate number, or reordered stage is `INVALID`. A document that ends cleanly after a valid stage is a valid chain of the stages it presents; the verifier cannot infer that an unseen later stage exists.

## 7. Creator ID / public-key association

The `creator_id` and raw `public_key` are both included in every stage's signed payload. All stages in the chain use the same pair.

This establishes only that the holder of the private key corresponding to the presented public key signed stages declaring that Creator ID. It does not establish that the key or Creator ID belongs to a named or identifiable real-world person.

No external identity lookup, registry, certificate authority, blockchain, or network connection is used.

## 8. Independent verifier algorithm

The verifier processes the document in this order:

1. Read one local JSON file; enforce the input-size limit.
2. Decode strict UTF-8 and parse JSON while rejecting duplicate keys and non-standard constants.
3. Validate the exact envelope, member types, and protocol version.
4. Validate and hash every artifact; build a lookup by content digest.
5. Confirm there is at least one stage and no more than 1,000.
6. For each stage in array order:
   - Validate exact members and types.
   - Validate stage number and common Creator ID/public key.
   - Validate NFC and text constraints.
   - Validate timestamp syntax and UTC calendar validity.
   - Strictly Base64-decode and re-encode public key and signature to confirm canonical representation and exact lengths.
   - Confirm the referenced artifact exists.
   - Confirm previous-hash rules.
   - Reconstruct the exact signature payload from section 5.
   - Verify the Ed25519 signature.
   - Compute the stage digest using section 6 for the next stage.
7. Return one status only: `VALID`, `INVALID`, `INCOMPLETE`, or `ERROR`.
8. Display the Fundamental Principle prominently whenever the status is `VALID`.

No network access, generator code, private key, or BLUE service is required.

## 9. Status mapping

| Condition | Status |
|---|---|
| All artifacts, stages, signatures, and links validate | `VALID` |
| Required field or required artifact is absent | `INCOMPLETE` |
| Signature, content digest, stage digest link, numbering, canonical encoding, or declared field is contradictory | `INVALID` |
| Malformed JSON, invalid UTF-8, unreadable file, or unexpected processing failure | `ERROR` |

An implementation may include a human-readable diagnostic, but it must not return more than one machine-readable status. No non-`VALID` status may be described as successful verification.

## 10. Required success statement

Every `VALID` result must display this statement verbatim:

> Successful cryptographic verification establishes the integrity of the Provenance Chain and the validity of the declared public-key association with the Creator ID within the presented chain. It does not establish or authenticate the real-world identity of the human creator.

## 11. Compatibility and change control

These rules are normative for the v1.0 demonstrator. Implementations must not substitute algorithms, change field order, normalize data silently, or accept alternate encodings.

Any change to the signed payload, digest construction, schema, cryptographic algorithms, or status semantics requires a new protocol version and corresponding test vectors. The independent verifier must remain separately implementable and must not depend on the generator.

## 12. Security limitations

- Signatures prove possession of the private key corresponding to the included public key at signing time only in the cryptographic sense; they do not prove a human identity.
- Timestamps are signed claims, not trusted timestamps.
- `human_participation` and `action` are signed descriptive statements, not independently established facts.
- Anyone can create a new Creator ID and key pair. No uniqueness or registry claim is made.
- Private-key generation, storage, backup, revocation, and recovery are outside this v1.0 protocol document.
