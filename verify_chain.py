#!/usr/bin/env python3
"""Independent, offline verifier for BLUE Creator ID protocol v1.0."""
from __future__ import annotations

import argparse
import base64
import binascii
import hashlib
import json
import re
import sys
import unicodedata
from datetime import datetime
from pathlib import Path
from typing import Any

from cryptography.exceptions import InvalidSignature
from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PublicKey

FORMAT = "BLUE-CREATOR-ID"
PROTOCOL_VERSION = "1.0"
MAX_JSON_BYTES = 50 * 1024 * 1024
MAX_ARTIFACT_BYTES = 10 * 1024 * 1024
MAX_TOTAL_ARTIFACT_BYTES = 25 * 1024 * 1024
MAX_STAGES = 1000
DIGEST_RE = re.compile(r"^sha256:[0-9a-f]{64}$")
TIMESTAMP_RE = re.compile(r"^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}Z$")

FUNDAMENTAL_PRINCIPLE = (
    "Successful cryptographic verification establishes the integrity of the "
    "Provenance Chain and the validity of the declared public-key association "
    "with the Creator ID within the presented chain. It does not establish or "
    "authenticate the real-world identity of the human creator."
)


class VerificationProblem(Exception):
    status = "ERROR"


class Incomplete(VerificationProblem):
    status = "INCOMPLETE"


class Invalid(VerificationProblem):
    status = "INVALID"


class InputError(VerificationProblem):
    status = "ERROR"


class DuplicateKeyError(ValueError):
    pass


def _object_without_duplicate_keys(pairs: list[tuple[str, Any]]) -> dict[str, Any]:
    result: dict[str, Any] = {}
    for key, value in pairs:
        if key in result:
            raise DuplicateKeyError(f"duplicate JSON member: {key}")
        result[key] = value
    return result


def _reject_constant(value: str) -> None:
    raise ValueError(f"non-standard JSON constant: {value}")


def _require_object(value: Any, label: str) -> dict[str, Any]:
    if not isinstance(value, dict):
        raise Invalid(f"{label} must be a JSON object")
    return value


def _exact_members(obj: dict[str, Any], required: set[str], label: str) -> None:
    missing = required - obj.keys()
    extra = obj.keys() - required
    if missing:
        raise Incomplete(f"{label} is missing required member(s): {', '.join(sorted(missing))}")
    if extra:
        raise Invalid(f"{label} contains unknown member(s): {', '.join(sorted(extra))}")


def _text(value: Any, label: str, max_bytes: int) -> bytes:
    if not isinstance(value, str):
        raise Invalid(f"{label} must be a string")
    if not value:
        raise Invalid(f"{label} must not be empty")
    if unicodedata.normalize("NFC", value) != value:
        raise Invalid(f"{label} is not Unicode NFC")
    if any(unicodedata.category(ch) == "Cc" for ch in value):
        raise Invalid(f"{label} contains a control character")
    encoded = value.encode("utf-8", errors="strict")
    if len(encoded) > max_bytes:
        raise Invalid(f"{label} exceeds {max_bytes} UTF-8 bytes")
    return encoded


def _digest_bytes(value: Any, label: str) -> bytes:
    if not isinstance(value, str) or not DIGEST_RE.fullmatch(value):
        raise Invalid(f"{label} must be sha256: followed by 64 lowercase hexadecimal characters")
    return bytes.fromhex(value[7:])


def _canonical_b64(value: Any, label: str, expected_len: int) -> bytes:
    if not isinstance(value, str):
        raise Invalid(f"{label} must be a Base64 string")
    try:
        decoded = base64.b64decode(value, validate=True)
    except (binascii.Error, ValueError) as exc:
        raise Invalid(f"{label} is not valid standard Base64") from exc
    if base64.b64encode(decoded).decode("ascii") != value:
        raise Invalid(f"{label} is not canonical Base64")
    if len(decoded) != expected_len:
        raise Invalid(f"{label} must decode to exactly {expected_len} bytes")
    return decoded


def _u32(value: int) -> bytes:
    if not 0 <= value <= 0xFFFFFFFF:
        raise Invalid("field length is outside the U32 range")
    return value.to_bytes(4, "big")


def _u64(value: int) -> bytes:
    if not 0 <= value <= 0xFFFFFFFFFFFFFFFF:
        raise Invalid("stage_number is outside the U64 range")
    return value.to_bytes(8, "big")


def _lp(value: bytes) -> bytes:
    return _u32(len(value)) + value


def build_signature_payload(
    stage_number: int,
    creator_id: bytes,
    action: bytes,
    human_participation: bytes,
    content_hash: bytes,
    previous_hash: bytes,
    timestamp: bytes,
    public_key: bytes,
) -> bytes:
    return (
        b"BLUE-CREATOR-ID:STAGE-SIGNATURE:V1\x00"
        + _u64(stage_number)
        + _lp(creator_id)
        + _lp(action)
        + _lp(human_participation)
        + content_hash
        + previous_hash
        + _lp(timestamp)
        + public_key
    )


def _load_document(raw: bytes) -> dict[str, Any]:
    if len(raw) > MAX_JSON_BYTES:
        raise InputError("JSON input exceeds the 50 MiB limit")
    if raw.startswith(b"\xef\xbb\xbf"):
        raise InputError("UTF-8 byte-order mark is not permitted")
    try:
        decoded = raw.decode("utf-8", errors="strict")
        parsed = json.loads(
            decoded,
            object_pairs_hook=_object_without_duplicate_keys,
            parse_constant=_reject_constant,
        )
    except (UnicodeDecodeError, json.JSONDecodeError, DuplicateKeyError, ValueError) as exc:
        raise InputError(f"input is not strict UTF-8 JSON: {exc}") from exc
    return _require_object(parsed, "root")


def verify_document(document: dict[str, Any]) -> dict[str, Any]:
    _exact_members(document, {"format", "protocol_version", "artifacts", "stages"}, "root")
    if document["format"] != FORMAT:
        raise Invalid("unsupported format identifier")
    if document["protocol_version"] != PROTOCOL_VERSION:
        raise Invalid("unsupported protocol version")

    artifacts_value = document["artifacts"]
    stages_value = document["stages"]
    if not isinstance(artifacts_value, list):
        raise Invalid("artifacts must be an array")
    if not isinstance(stages_value, list):
        raise Invalid("stages must be an array")
    if not stages_value:
        raise Incomplete("stages array must contain at least one stage")
    if len(stages_value) > MAX_STAGES:
        raise Invalid("stage count exceeds the 1,000-stage limit")

    artifacts: dict[str, bytes] = {}
    total_artifact_bytes = 0
    for index, item_value in enumerate(artifacts_value):
        item = _require_object(item_value, f"artifact[{index}]")
        _exact_members(item, {"content_hash", "content_base64"}, f"artifact[{index}]")
        digest_text = item["content_hash"]
        expected_digest = _digest_bytes(digest_text, f"artifact[{index}].content_hash")
        if digest_text in artifacts:
            raise Invalid(f"duplicate artifact digest at artifact[{index}]")
        encoded = item["content_base64"]
        if not isinstance(encoded, str):
            raise Invalid(f"artifact[{index}].content_base64 must be a string")
        try:
            content = base64.b64decode(encoded, validate=True)
        except (binascii.Error, ValueError) as exc:
            raise Invalid(f"artifact[{index}].content_base64 is invalid Base64") from exc
        if base64.b64encode(content).decode("ascii") != encoded:
            raise Invalid(f"artifact[{index}].content_base64 is not canonical Base64")
        if len(content) > MAX_ARTIFACT_BYTES:
            raise Invalid(f"artifact[{index}] exceeds the 10 MiB decoded limit")
        total_artifact_bytes += len(content)
        if total_artifact_bytes > MAX_TOTAL_ARTIFACT_BYTES:
            raise Invalid("total decoded artifact data exceeds the 25 MiB limit")
        if hashlib.sha256(content).digest() != expected_digest:
            raise Invalid(f"content digest mismatch at artifact[{index}]")
        artifacts[digest_text] = content

    common_creator_id: str | None = None
    common_public_key: bytes | None = None
    referenced_artifacts: set[str] = set()
    previous_stage_digest: bytes | None = None
    stage_members = {
        "stage_number", "creator_id", "action", "human_participation",
        "content_hash", "previous_hash", "timestamp", "public_key", "signature",
    }

    for index, stage_value in enumerate(stages_value):
        stage = _require_object(stage_value, f"stage[{index}]")
        _exact_members(stage, stage_members, f"stage[{index}]")
        number = stage["stage_number"]
        if isinstance(number, bool) or not isinstance(number, int):
            raise Invalid(f"stage[{index}].stage_number must be an integer")
        if number != index + 1:
            raise Invalid(f"stage[{index}] has non-consecutive stage_number")

        creator_id = stage["creator_id"]
        creator_id_bytes = _text(creator_id, f"stage[{index}].creator_id", 128)
        action_bytes = _text(stage["action"], f"stage[{index}].action", 256)
        participation_bytes = _text(stage["human_participation"], f"stage[{index}].human_participation", 128)

        content_hash_text = stage["content_hash"]
        content_hash = _digest_bytes(content_hash_text, f"stage[{index}].content_hash")
        if content_hash_text not in artifacts:
            raise Incomplete(f"stage[{index}] references a missing content artifact")
        referenced_artifacts.add(content_hash_text)

        previous_text = stage["previous_hash"]
        if index == 0:
            if previous_text is not None:
                raise Invalid("stage 1 previous_hash must be null")
            previous_hash = bytes(32)
        else:
            if previous_text is None:
                raise Invalid(f"stage[{index}] previous_hash must not be null")
            previous_hash = _digest_bytes(previous_text, f"stage[{index}].previous_hash")
            if previous_hash != previous_stage_digest:
                raise Invalid(f"stage[{index}] previous_hash does not match the preceding stage")

        timestamp = stage["timestamp"]
        if not isinstance(timestamp, str) or not TIMESTAMP_RE.fullmatch(timestamp):
            raise Invalid(f"stage[{index}].timestamp must use YYYY-MM-DDTHH:MM:SSZ")
        try:
            datetime.strptime(timestamp, "%Y-%m-%dT%H:%M:%SZ")
        except ValueError as exc:
            raise Invalid(f"stage[{index}].timestamp is not a valid UTC calendar date") from exc
        timestamp_bytes = timestamp.encode("ascii")

        public_key = _canonical_b64(stage["public_key"], f"stage[{index}].public_key", 32)
        signature = _canonical_b64(stage["signature"], f"stage[{index}].signature", 64)
        if common_creator_id is None:
            common_creator_id, common_public_key = creator_id, public_key
        elif creator_id != common_creator_id or public_key != common_public_key:
            raise Invalid("all stages must use the same Creator ID and public key in protocol v1.0")

        payload = build_signature_payload(
            number, creator_id_bytes, action_bytes, participation_bytes,
            content_hash, previous_hash, timestamp_bytes, public_key,
        )
        try:
            Ed25519PublicKey.from_public_bytes(public_key).verify(signature, payload)
        except InvalidSignature as exc:
            raise Invalid(f"stage[{index}] Ed25519 signature verification failed") from exc
        except ValueError as exc:
            raise Invalid(f"stage[{index}] contains an invalid Ed25519 public key") from exc

        previous_stage_digest = hashlib.sha256(
            b"BLUE-CREATOR-ID:STAGE-HASH:V1\x00" + payload + signature
        ).digest()

    if set(artifacts) - referenced_artifacts:
        raise Invalid("document contains an unreferenced content artifact")

    return {
        "status": "VALID",
        "stages_verified": len(stages_value),
        "artifacts_verified": len(artifacts),
        "final_stage_hash": "sha256:" + previous_stage_digest.hex(),
        "fundamental_principle": FUNDAMENTAL_PRINCIPLE,
    }


def verify_file(path: str | Path) -> dict[str, Any]:
    try:
        with Path(path).open("rb") as handle:
            raw = handle.read(MAX_JSON_BYTES + 1)
        return verify_document(_load_document(raw))
    except VerificationProblem as exc:
        return {"status": exc.status, "message": str(exc)}
    except OSError as exc:
        return {"status": "ERROR", "message": f"cannot read input file: {exc}"}
    except Exception as exc:
        return {"status": "ERROR", "message": f"unexpected verifier error: {type(exc).__name__}"}


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Verify a BLUE Creator ID v1.0 Provenance Chain offline.")
    parser.add_argument("json_file", help="path to one BLUE Creator ID JSON file")
    args = parser.parse_args(argv)
    result = verify_file(args.json_file)
    print(json.dumps(result, ensure_ascii=False, indent=2))
    return {"VALID": 0, "INVALID": 1, "INCOMPLETE": 2, "ERROR": 3}[result["status"]]


if __name__ == "__main__":
    raise SystemExit(main())
