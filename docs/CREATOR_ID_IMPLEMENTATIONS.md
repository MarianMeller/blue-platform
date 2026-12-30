# BLUE Creator ID — implementation map

The repository currently contains two independently runnable implementations that both use a v1.0 label. They demonstrate the same broad provenance approach, but their byte-level protocols differ. This map identifies existing behavior; it does not rename a published version, change either protocol, or select a future canonical profile.

| | Artifact-backed verifier (repository root) | Canonical-JSON signature reference demo (`provenance-demo/`) |
|---|---|---|
| Normative rules for this implementation | [PROTOCOL.md](../PROTOCOL.md) | [Canonical Rules](../BLUE-Creator-ID-Canonical-Rules.md) |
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

## Run the artifact-backed verifier

From the repository root:

```bash
python -m pip install -r requirements.txt
python -m unittest -v
python verify_chain.py example_chain.json
```

The committed fixture is an artifact-backed two-stage example. The root verifier is independent of any generator. A `VALID` result includes the Fundamental Principle and the final-stage digest.

## Run the canonical-JSON reference demo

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

Do not feed one profile's fixture to the other verifier, or silently reinterpret, re-sign or convert an existing chain. A future unified specification should explicitly select the signed payload, artifact model, linkage, version identifier, test vectors and migration rules. Multi-creator support and any identity/trust layer need a separate design review. No protocol consolidation is performed by this map.
