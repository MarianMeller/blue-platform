# BLUE Creator ID: versions and compatibility

## Current protocol

The only format for new signatures is **BLUE-CREATOR-ID 1.0**, defined in [PROTOCOL.md](PROTOCOL.md).

| Name | Recognised by | Status | Specification | Verifiers |
|---|---|---|---|---|
| BLUE-CREATOR-ID 1.0 | `"format": "BLUE-CREATOR-ID"` and `"protocol_version": "1.0"` | Current | [PROTOCOL.md](PROTOCOL.md) | `verify_chain.py`, `creator-id/verifier.js` |
| legacy-1.0 | `"spec_version": "1.0"` and `"provenance_chain"`, no `"format"` | Retired, verify only | [BLUE-Creator-ID-Canonical-Rules.md](BLUE-Creator-ID-Canonical-Rules.md) | `provenance-demo/verify_chain.py`, `creator-id/verifier.js` (`verifyLegacy`) |

Both formats were originally published as "v1.0". Use the names above to tell them apart. The files keep their original version strings, because changing them would break existing chains.

## Where the documents disagree

- [PROTOCOL.md](PROTOCOL.md) is authoritative for encoding, hashing, signing, linking and status values.
- [BLUE-Creator-ID.md](BLUE-Creator-ID.md) still describes purpose and scope. Its references to the legacy rules and the legacy demonstrator are superseded.
- [SECURITY_MODEL.md](SECURITY_MODEL.md) and [TESTING.md](TESTING.md) apply to BLUE-CREATOR-ID 1.0.

## Older signatures

- `provenance-demo/` and the legacy rules stay in place, unchanged apart from a notice, so that earlier chains remain verifiable.
- The browser verifier detects legacy files automatically and labels the result separately.
- A legacy chain cannot be converted while keeping its signatures. To move content forward, sign it again in a new chain.
- Known limits of legacy-1.0: the content itself is not included or checked, and each link covers only the previous content hash.

## Rules for future versions

1. Any change to signed data, hashing, schema, algorithms or status meanings gets a new `protocol_version`.
2. A published version is never edited in a way that changes results for existing chains.
3. Every new version ships with test vectors before release.
4. Verifiers reject unknown versions instead of guessing.
5. Support for verifying retired versions is kept and tested in CI.
6. Later layers, such as sender credibility, stay outside the core and do not change the core verification result.

## Status of testing

`creator-id-tests/` cross-checks the JavaScript verifier against both Python verifiers. This is project testing. It is not an independent security audit.
