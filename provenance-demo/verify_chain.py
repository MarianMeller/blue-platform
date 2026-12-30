#!/usr/bin/env python3
"""Independent offline verifier for BLUE Creator ID Legacy 0.x Provenance Chains.

This file does not import or invoke provenance_demo.py.
"""

import json
import re
import sys
from datetime import datetime
from pathlib import Path

from nacl.exceptions import BadSignatureError
from nacl.signing import VerifyKey


# Historical legacy wire marker; keep unchanged for compatibility.
SPEC_VERSION = "1.0"
HASH_RE = re.compile(r"^sha256:[0-9a-f]{64}$")
HEX_64_RE = re.compile(r"^[0-9a-f]{64}$")
HEX_128_RE = re.compile(r"^[0-9a-f]{128}$")

SIGNED_FIELDS = (
    "stage",
    "creator_id",
    "action",
    "human_participation",
    "content_hash",
    "previous_hash",
    "timestamp",
)
REQUIRED_FIELDS = {
    "stage",
    "creator_id",
    "action",
    "human_participation",
    "content_hash",
    "timestamp",
}
ALLOWED_STAGE_FIELDS = REQUIRED_FIELDS | {
    "previous_hash",
    "signature",
    "public_key",
}

FUNDAMENTAL_PRINCIPLE = (
    "Successful cryptographic verification establishes the integrity of the "
    "Provenance Chain and the validity of the declared public-key association "
    "with the Creator ID within the presented chain. It does not establish or "
    "authenticate the real-world identity of the human creator."
)


class VerificationError(Exception):
    """Raised when a chain fails legacy reference-profile verification."""


def canonical_payload(stage: dict) -> bytes:
    """Rebuild the canonical payload from the defined signed fields only."""
    fields = {
        key: stage[key]
        for key in SIGNED_FIELDS
        if key in stage
    }
    return json.dumps(
        fields,
        sort_keys=True,
        separators=(",", ":"),
        ensure_ascii=False,
    ).encode("utf-8")


def validate_timestamp(value: object, stage_number: int) -> None:
    if not isinstance(value, str):
        raise VerificationError(f"Stage {stage_number}: timestamp must be a string.")
    if not re.fullmatch(r"\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z", value):
        raise VerificationError(
            f"Stage {stage_number}: timestamp must use YYYY-MM-DDTHH:MM:SSZ."
        )
    try:
        datetime.strptime(value, "%Y-%m-%dT%H:%M:%SZ")
    except ValueError as exc:
        raise VerificationError(
            f"Stage {stage_number}: timestamp is not a valid UTC date/time."
        ) from exc


def validate_stage_shape(stage: object, expected_number: int) -> dict:
    if not isinstance(stage, dict):
        raise VerificationError(f"Stage {expected_number}: stage entry must be a JSON object.")

    missing = REQUIRED_FIELDS - stage.keys()
    if missing:
        raise VerificationError(
            f"Stage {expected_number}: missing required fields: {', '.join(sorted(missing))}."
        )

    unknown = stage.keys() - ALLOWED_STAGE_FIELDS
    if unknown:
        raise VerificationError(
            f"Stage {expected_number}: unexpected fields: {', '.join(sorted(unknown))}."
        )

    if "signature" not in stage or "public_key" not in stage:
        raise VerificationError(
            f"Stage {expected_number}: signature and public_key are required."
        )

    number = stage["stage"]
    if isinstance(number, bool) or not isinstance(number, int) or number != expected_number:
        raise VerificationError(
            f"Stage {expected_number}: stage must be the integer {expected_number}."
        )

    for field in ("creator_id", "action", "human_participation"):
        if not isinstance(stage[field], str) or not stage[field]:
            raise VerificationError(
                f"Stage {expected_number}: {field} must be a non-empty string."
            )

    content_hash = stage["content_hash"]
    if not isinstance(content_hash, str) or not HASH_RE.fullmatch(content_hash):
        raise VerificationError(
            f"Stage {expected_number}: content_hash must be sha256: followed by 64 lowercase hex characters."
        )

    if expected_number == 1:
        if "previous_hash" in stage:
            raise VerificationError("Stage 1: previous_hash must be omitted.")
    else:
        previous_hash = stage.get("previous_hash")
        if not isinstance(previous_hash, str) or not HASH_RE.fullmatch(previous_hash):
            raise VerificationError(
                f"Stage {expected_number}: previous_hash must be a valid sha256 hash."
            )

    signature = stage["signature"]
    if not isinstance(signature, str) or not HEX_128_RE.fullmatch(signature):
        raise VerificationError(
            f"Stage {expected_number}: signature must be 128 lowercase hexadecimal characters."
        )

    public_key = stage["public_key"]
    if not isinstance(public_key, str) or not HEX_64_RE.fullmatch(public_key):
        raise VerificationError(
            f"Stage {expected_number}: public_key must be 64 lowercase hexadecimal characters."
        )

    validate_timestamp(stage["timestamp"], expected_number)
    return stage


def verify_stage(stage: dict, stage_number: int) -> None:
    payload = canonical_payload(stage)
    try:
        verify_key = VerifyKey(bytes.fromhex(stage["public_key"]))
        verify_key.verify(payload, bytes.fromhex(stage["signature"]))
    except (BadSignatureError, ValueError) as exc:
        raise VerificationError(
            f"Stage {stage_number}: Ed25519 signature verification failed."
        ) from exc


def verify_chain_document(document: object) -> list[dict]:
    if not isinstance(document, dict):
        raise VerificationError("The chain file must contain a JSON object.")

    if document.get("spec_version") != SPEC_VERSION:
        raise VerificationError(f"spec_version must be exactly {SPEC_VERSION!r}.")

    chain = document.get("provenance_chain")
    if not isinstance(chain, list) or not chain:
        raise VerificationError("provenance_chain must be a non-empty array.")

    verified = []
    previous_content_hash = None

    for expected_number, raw_stage in enumerate(chain, start=1):
        stage = validate_stage_shape(raw_stage, expected_number)

        if expected_number > 1 and stage["previous_hash"] != previous_content_hash:
            raise VerificationError(
                f"Stage {expected_number}: previous_hash does not match the preceding stage's content_hash."
            )

        verify_stage(stage, expected_number)
        verified.append(stage)
        previous_content_hash = stage["content_hash"]

    return verified


def main() -> int:
    if len(sys.argv) != 2:
        print("Usage: python verify_chain.py <chain-file.json>")
        return 2

    chain_path = Path(sys.argv[1])
    try:
        document = json.loads(chain_path.read_text(encoding="utf-8"))
        stages = verify_chain_document(document)
    except FileNotFoundError:
        print(f"ERROR: File not found: {chain_path}")
        return 2
    except (OSError, UnicodeDecodeError, json.JSONDecodeError) as exc:
        print(f"ERROR: Could not read valid UTF-8 JSON: {exc}")
        return 2
    except VerificationError as exc:
        print(f"VERIFICATION FAILED: {exc}")
        return 1

    print(f"VERIFIED: {len(stages)} stage(s); all Ed25519 signatures are valid.")
    print("Chain continuity: valid.")
    print("\nFundamental Principle:")
    print(FUNDAMENTAL_PRINCIPLE)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
