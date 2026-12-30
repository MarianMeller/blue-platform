# BLUE Creator ID — official technical overview

**Version:** 1.0 (artifact-backed provenance)  
**Status:** Official protocol profile selected by founder Marian Meller, 30 December 2026  
**Project:** [BLUE for Humanity](https://blueforhumanity.org/)  
**Normative specification:** [PROTOCOL.md](PROTOCOL.md)

## 1. Purpose

BLUE Creator ID v1.0 provides independently verifiable provenance for a presented chain of signed content stages. It is designed to operate offline after installation of local dependencies, without trusting the chain generator or requiring a BLUE server, identity registry or blockchain.

> Successful cryptographic verification establishes the integrity of the Provenance Chain and the validity of the declared public-key association with the Creator ID within the presented chain. It does not establish or authenticate the real-world identity of the human creator.

## 2. Official protocol profile

- JSON envelope: `format: "BLUE-CREATOR-ID"`, `protocol_version: "1.0"`, `artifacts` and `stages`.
- SHA-256 digests of embedded original content bytes, recomputed by the verifier.
- Ed25519 signatures over a domain-separated deterministic binary payload, including the public key.
- Each stage links to the digest of the preceding signed stage; the first stage has a null previous hash.
- One Creator ID and public key for a v1.0 chain.
- Canonical Base64 encoding for public keys and signatures.
- Independent, local verification with one machine-readable status: `VALID`, `INVALID`, `INCOMPLETE` or `ERROR`.

The exact byte construction, encoding constraints, status semantics, limits and compatibility requirements are defined only by [PROTOCOL.md](PROTOCOL.md), not this overview.

## 3. Verification and evidence

From the repository root:

```bash
python -m pip install -r requirements.txt
python -m unittest -v
python verify_chain.py example_chain.json
```

- [Independent verifier](verify_chain.py)
- [Published example](example_chain.json)
- [Security model](SECURITY_MODEL.md)
- [Acceptance tests and recorded results](TESTING.md)

A valid result verifies the presented evidence, not the truth of signed descriptions, real-world identity, trusted timestamps, authorship in law or whether an unseen later stage exists. The current implementation is a demonstrator, not a fully audited production system or standalone spam/disinformation detector.

## 4. Legacy compatibility

The separate canonical-JSON signature demonstrator in `provenance-demo/` is designated **Legacy 0.x**, a pre-official reference implementation. The historical JSON field `spec_version: "1.0"` remains accepted unchanged in that legacy format. It is not the official `protocol_version: "1.0"` format, and their signatures are not compatible.

The prior technical specification remains available as the [archived legacy specification](provenance-demo/SPECIFICATION.md), alongside [legacy canonical rules](BLUE-Creator-ID-Canonical-Rules.md). See the [version and implementation map](docs/CREATOR_ID_IMPLEMENTATIONS.md).

## 5. Future layers

Multi-creator chains, key rotation/revocation, real-world identity and trust binding, external witnessing and production integration need separate design and review. They must preserve the Fundamental Principle and must not silently alter the existing v1.0 signed format.

**License:** Technical documentation — [CC BY 4.0](LICENSE-CC-BY-4.0). Software implementation — [Apache 2.0](LICENSE). See [licensing scope](LICENSING.md).
