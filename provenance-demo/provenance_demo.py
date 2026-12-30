#!/usr/bin/env python3
"""Generate a small BLUE Creator ID Legacy 0.x Provenance Chain example.

This reference generator is not trusted by the verifier. Verification is
performed independently by verify_chain.py.
"""

import hashlib
import json
from datetime import datetime, timezone
from pathlib import Path

from nacl.encoding import HexEncoder
from nacl.signing import SigningKey


# Historical legacy wire marker; keep unchanged for compatibility.
SPEC_VERSION = "1.0"
OUTPUT_FILE = Path(__file__).with_name("example_chain.json")


def sha256_content(content: bytes) -> str:
    """Return the BLUE content-hash representation for raw content bytes."""
    return "sha256:" + hashlib.sha256(content).hexdigest()


def now_iso() -> str:
    """Return an ISO-8601 UTC timestamp with whole-second precision."""
    return datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def canonical_payload(stage_fields: dict) -> bytes:
    """Serialize only the signed stage fields into canonical UTF-8 JSON."""
    return json.dumps(
        stage_fields,
        sort_keys=True,
        separators=(",", ":"),
        ensure_ascii=False,
    ).encode("utf-8")


class Creator:
    """A demo creator identity backed by a fresh Ed25519 signing key."""

    def __init__(self, creator_id: str):
        self.creator_id = creator_id
        self.signing_key = SigningKey.generate()
        self.public_key = self.signing_key.verify_key.encode(encoder=HexEncoder).decode("ascii")

    def sign(self, payload: bytes) -> str:
        return self.signing_key.sign(payload).signature.hex()


def build_stage(
    stage_number: int,
    creator: Creator,
    action: str,
    human_participation: str,
    content: bytes,
    previous_hash: str | None = None,
) -> dict:
    """Build and sign one stage according to the historical legacy canonical rules."""
    fields = {
        "stage": stage_number,
        "creator_id": creator.creator_id,
        "action": action,
        "human_participation": human_participation,
        "content_hash": sha256_content(content),
        "timestamp": now_iso(),
    }
    if previous_hash is not None:
        fields["previous_hash"] = previous_hash

    signature = creator.sign(canonical_payload(fields))
    return {
        **fields,
        "signature": signature,
        "public_key": creator.public_key,
    }


def main() -> None:
    ai_creator = Creator("ai:demo-model-01")
    human_creator = Creator("human:demo-editor")

    content_v1 = b"An illustrative draft created with AI assistance."
    content_v2 = b"An illustrative draft edited by a human."
    content_v3 = b"An illustrative version approved by a human."

    stage_1 = build_stage(
        1, ai_creator, "generated", "AI-generated", content_v1
    )
    stage_2 = build_stage(
        2,
        human_creator,
        "edited",
        "human-led",
        content_v2,
        previous_hash=stage_1["content_hash"],
    )
    stage_3 = build_stage(
        3,
        human_creator,
        "approved",
        "human-led",
        content_v3,
        previous_hash=stage_2["content_hash"],
    )

    chain = {
        "spec_version": SPEC_VERSION,
        "provenance_chain": [stage_1, stage_2, stage_3],
    }

    OUTPUT_FILE.write_text(
        json.dumps(chain, indent=2, ensure_ascii=False) + "\n",
        encoding="utf-8",
    )
    print(f"Generated {OUTPUT_FILE.name} with {len(chain['provenance_chain'])} signed stages.")


if __name__ == "__main__":
    main()
