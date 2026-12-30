# BLUE Creator ID — version decision and implementation map

**Decision (30 December 2026):** Founder Marian Meller selected the repository-root artifact-backed format as the sole official BLUE Creator ID v1.0 protocol. The canonical-JSON signature reference demonstrator is designated **Legacy 0.x** (pre-official profile). Both remain independently runnable for review and historical compatibility.

This designation is a documentation/release label, not a retroactive change to signed bytes. The legacy envelope still carries `spec_version: "1.0"`; the official envelope uses `format: "BLUE-CREATOR-ID"` and `protocol_version: "1.0"`. They must never be treated as interchangeable. Existing signatures, fixtures, and cryptographic rules are unchanged.

| | **Official v1.0** — artifact-backed verifier (repository root) | **Legacy 0.x** — canonical-JSON reference demo (`provenance-demo/`) |
|---|---|---|
| Specification | [Official technical overview](../BLUE-Creator-ID.md) · [PROTOCOL.md](../PROTOCOL.md) | [Archived specification](../provenance-demo/SPECIFICATION.md) · [Legacy canonical rules](../BLUE-Creator-ID-Canonical-Rules.md) |
| Entry point | [verify_chain.py](../verify_chain.py) | [verify_chain.py](../provenance-demo/verify_chain.py) |
| JSON envelope | `format`, `protocol_version`, `artifacts`, `stages` | `spec_version`, `provenance_chain` |
| Signature input | Domain-separated deterministic binary payload, includes raw public key | Canonical UTF-8 JSON signed fields |
| Signature / key encoding | Standard Base64 | Lowercase hexadecimal |
| Link | Digest of previous signed stage; null for stage 1 | Previous stage's declared content hash; omitted for stage 1 |
| Artifact evidence | Embedded original bytes, digest recomputed | Declared content hashes only; original bytes not embedded |
| Creators | One Creator ID / public key per chain | Multiple Creator IDs / keys permitted |
| Dependency | cryptography | PyNaCl |
| Successful result | JSON status `VALID` | Text `VERIFIED` |
| Tests | [Test plan](../TESTING.md), [unit tests](../test_verify_chain.py), [CI](../.github/workflows/creator-id-tests.yml) | [CLI smoke tests](../provenance-demo/tests/test_demo.py), [CI](../.github/workflows/creator-id-demo-tests.yml) |

## Run official v1.0 (artifact-backed verifier)

From the repository root:

```bash
python -m pip install -r requirements.txt
python -m unittest -v
python verify_chain.py example_chain.json
```

The committed fixture is an artifact-backed two-stage example. The root verifier is independent of any generator. A `VALID` result includes the Fundamental Principle and the final-stage digest.

## Run Legacy 0.x (canonical-JSON reference demo)

From the repository root:

```bash
python -m pip install -r provenance-demo/requirements.txt
python provenance-demo/provenance_demo.py
python provenance-demo/verify_chain.py provenance-demo/example_chain.json
```

The demo generates fresh sample keys and a three-stage example, then a separate verifier checks the signed declarations and declared hash links. The generated JSON is ignored by Git and must not overwrite the root fixture. See the [demonstrator README](../provenance-demo/README.md).

## Shared boundary

Both tools verify only the evidence represented by their respective profile. Neither identifies a real-world human, verifies the truth of content or participation claims, establishes trusted timestamps or proves ownership. A valid presented chain cannot establish that no unseen later stage exists. Neither is a standalone spam or disinformation detector.

> Successful cryptographic verification establishes the integrity of the Provenance Chain and the validity of the declared public-key association with the Creator ID within the presented chain. It does not establish or authenticate the real-world identity of the human creator.

## Compatibility and change control

Do not feed one profile's fixture to the other verifier, or silently reinterpret, re-sign or convert an existing chain. New integrations claiming official BLUE Creator ID v1.0 must follow [PROTOCOL.md](../PROTOCOL.md). Any future change to its signed payload, artifact model, linkage, schema or status semantics requires a new protocol version and corresponding test vectors. Multi-creator support, key-management changes and any identity/trust layer need separate design review. A migration or conversion tool is outside this decision.
