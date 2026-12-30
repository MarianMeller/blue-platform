# BLUE Creator ID — Legacy 0.x canonical rules

**Serialization, Hashing and Signing Rules**

These historical rules describe the canonical-JSON signature reference demonstrator (`provenance-demo/`), designated Legacy 0.x on 30 December 2026. Implementations of this legacy profile **must** follow the same historical signing rules for compatibility.

> The official v1.0 specification is [PROTOCOL.md](PROTOCOL.md) (artifact-backed verifier). This legacy document intentionally preserves the prior JSON envelope, byte-level rules and `spec_version: "1.0"` wire marker; it is not an alternate official v1.0 format. See the [implementation map](docs/CREATOR_ID_IMPLEMENTATIONS.md).

## 1. Content Hash

- Algorithm: **SHA-256**
- Input: raw content bytes (UTF-8 for text)
- Output format: `sha256:` followed by lowercase hexadecimal (64 characters)

Example:

```text
sha256:2c26b46b68ffc68ff99b453c1d30413413422d706483bfa0f98a5e886266e7ae
```

## 2. Stage Payload (Canonical Form for Signing)

A stage is signed over its **canonical JSON representation**.

### Rules for canonical JSON

- Encoding: UTF-8
- No insignificant whitespace
- Object keys sorted lexicographically (Unicode code point order)
- Separators: `,` and `:` (no spaces)
- Only the following fields are included in the signed payload:

| Field | Required | Notes |
|---|---|---|
| `stage` | yes | integer |
| `creator_id` | yes | string |
| `action` | yes | string |
| `human_participation` | yes | string |
| `content_hash` | yes | string (`sha256:...`) |
| `previous_hash` | no | string; omitted for stage 1 |
| `timestamp` | yes | ISO-8601 UTC (`YYYY-MM-DDTHH:MM:SSZ`) |

### Excluded from the signed payload

- `signature`
- `public_key`

### Example canonical payload (stage 2)

```json
{"action":"edited","content_hash":"sha256:abc123...","creator_id":"human:demo","human_participation":"human-led","previous_hash":"sha256:def456...","stage":2,"timestamp":"2026-12-27T12:00:00Z"}
```

## 3. Signature

- Algorithm: **Ed25519**
- Library reference: PyNaCl / libsodium
- The signature is computed over the UTF-8 bytes of the canonical JSON payload.
- Signature encoding: lowercase hexadecimal
- Public key encoding: lowercase hexadecimal (32 bytes → 64 hex characters)

## 4. Full Stage Object (in the Chain File)

The full stage object contains the signed fields together with the signature and public key:

```json
{
  "stage": 2,
  "creator_id": "human:demo",
  "action": "edited",
  "human_participation": "human-led",
  "content_hash": "sha256:...",
  "previous_hash": "sha256:...",
  "timestamp": "2026-12-27T12:00:00Z",
  "signature": "<hex>",
  "public_key": "<hex>"
}
```

For stage 1, `previous_hash` is omitted.

## 5. Chain File Structure

A chain file has the following top-level structure:

```json
{
  "spec_version": "1.0",
  "provenance_chain": []
}
```

- `spec_version` carries the historical legacy identifier `"1.0"`; it is not the official `protocol_version` field.
- `provenance_chain` is an ordered array of full stage objects as defined above.

## 6. Verification Steps (Normative)

For each stage, the verifier must:

1. Extract `signature` and `public_key`.
2. Rebuild the canonical payload from the signed fields, using sorted keys and no insignificant whitespace.
3. Verify the Ed25519 signature over the UTF-8 bytes of the canonical payload.
4. Confirm that `content_hash` starts with `sha256:` and is 71 characters long.
5. Check that `previous_hash` of stage N equals `content_hash` of stage N−1 (optional but recommended). For stage 1, `previous_hash` is omitted.
6. If any stage fails verification, the entire chain is invalid.
7. After successful verification, the verifier must display the Fundamental Principle.

## Fundamental Principle

> Successful cryptographic verification establishes the integrity of the Provenance Chain and the validity of the declared public-key association with the Creator ID within the presented chain.
>
> It does not establish or authenticate the real-world identity of the human creator.

---

These rules are retained for the historical Legacy 0.x reference profile; use [PROTOCOL.md](PROTOCOL.md) for official v1.0.
