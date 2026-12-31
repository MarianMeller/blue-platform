# Creator ID web verifier tests

Requires Node.js 20 or newer. Run from the repository root:

    node --test creator-id-tests/verifier.test.js creator-id-tests/legacy.test.js

Cross-check against both Python verifiers (needs `requirements.txt` and `pynacl`):

    REF=verify_chain.py LEGACY_REF=provenance-demo/verify_chain.py node --test creator-id-tests/verifier.test.js creator-id-tests/legacy.test.js

Set `CHECK_PRINCIPLE=1` to also require that `creator-id/verifier.js` carries the exact Fundamental Principle from `verify_chain.py`.

- `fixtures/`, `index.json`: vectors for BLUE-CREATOR-ID 1.0 (`make_fixtures.py`).
- `legacy/`, `legacy-index.json`: vectors for legacy-1.0 (`make_legacy_fixtures.py`).
- `make_example.js`: replaces the public example in `creator-id/examples/`.
- `bundle.py`: builds a single offline HTML file, e.g. `python3 creator-id-tests/bundle.py creator-id creator-id-demo.html`. When sharing that file, include the license that applies to it.

All keys used here are test keys. Passing these tests is not a security audit.
