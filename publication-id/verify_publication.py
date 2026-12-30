#!/usr/bin/env python3
"""BLUE Publication ID v0.1 — independent offline receipt verifier."""
from __future__ import annotations

import argparse
import hashlib
import json
import re
import sys
from datetime import datetime
from pathlib import Path
from uuid import UUID, RFC_4122

from cryptography.exceptions import InvalidSignature
from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PublicKey

FORMAT = "BLUE-PUBLICATION-ID"
VERSION = "0.1"
SIGN_DOMAIN = b"BLUE-PUBLICATION-ID:RECEIPT:V01\x00"
HASH_DOMAIN = b"BLUE-PUBLICATION-ID:RECEIPT-HASH:V01\x00"
KEY_DOMAIN = b"BLUE-PUBLICATION-ID:SENDER-ID:V01\x00"
MAX_JSON = 2 * 1024 * 1024
MAX_CONTENT = 25 * 1024 * 1024
MAX_RECEIPTS = 1000
HASH = re.compile(r"sha256:[0-9a-f]{64}")
KEY = re.compile(r"[0-9a-f]{64}")
SIG = re.compile(r"[0-9a-f]{128}")
SENDER = re.compile(r"blue:sender:[0-9a-f]{64}")
SERIAL = re.compile(r"blue:pub:[0-9a-f-]{36}")
TIME = re.compile(r"[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}Z")
FIELDS = {"publication_id", "sender_id", "public_key", "action", "content_hash", "previous_receipt_hash", "timestamp", "creator_provenance_hash"}
LIMITS = ("Signatures establish control of the corresponding keys and integrity of the supplied chain; "
          "not civil identity, truth, authorship, actual publication, trusted time, or complete distribution history.")


class Invalid(ValueError):
    pass


def require(condition, message):
    if not condition:
        raise Invalid(message)


def matches(pattern, value):
    return isinstance(value, str) and pattern.fullmatch(value) is not None


def canonical(value):
    return json.dumps(value, sort_keys=True, separators=(",", ":"), ensure_ascii=False, allow_nan=False).encode("utf-8")


def digest(data):
    return "sha256:" + hashlib.sha256(data).hexdigest()


def sender_id(public_key):
    return "blue:sender:" + hashlib.sha256(KEY_DOMAIN + public_key).hexdigest()


def receipt_hash(receipt):
    return digest(HASH_DOMAIN + canonical(receipt))


def signature_payload(receipt):
    return SIGN_DOMAIN + canonical({key: receipt[key] for key in FIELDS})


def validate_serial(value):
    require(matches(SERIAL, value), "malformed publication ID")
    suffix = value[len("blue:pub:"):]
    try:
        parsed = UUID(suffix)
    except ValueError as exc:
        raise Invalid("malformed publication UUID") from exc
    require(str(parsed) == suffix and parsed.version == 4 and parsed.variant == RFC_4122, "publication ID must contain a canonical UUIDv4")


def validate_time(value):
    require(matches(TIME, value), "timestamp must use UTC YYYY-MM-DDTHH:MM:SSZ")
    try:
        datetime.strptime(value, "%Y-%m-%dT%H:%M:%SZ")
    except ValueError as exc:
        raise Invalid("invalid timestamp") from exc


def strict_json(raw):
    require(len(raw) <= MAX_JSON, "receipt document exceeds 2 MiB")
    def pairs(items):
        output = {}
        for key, value in items:
            require(key not in output, "duplicate JSON member: " + key)
            output[key] = value
        return output
    def reject_constant(value):
        raise Invalid("invalid JSON constant: " + value)
    try:
        return json.loads(raw.decode("utf-8"), object_pairs_hook=pairs, parse_constant=reject_constant)
    except (UnicodeError, ValueError, RecursionError) as exc:
        raise Invalid(f"invalid strict UTF-8 JSON: {exc}") from exc


def verify(document, content, *, expected_head=None, creator_provenance=None):
    """Verify exact content bytes and each signed receipt; do not trust a generator.

    expected_head, if obtained independently, prevents acceptance of a truncated
    prefix or alternate branch. A provenance attachment is hash-checked only.
    """
    require(isinstance(content, bytes) and len(content) <= MAX_CONTENT, "content must be bytes, at most 25 MiB")
    require(isinstance(document, dict) and set(document) == {"format", "version", "receipts"}, "invalid document members")
    require(document["format"] == FORMAT and document["version"] == VERSION, "unsupported receipt protocol")
    receipts = document["receipts"]
    require(isinstance(receipts, list) and 1 <= len(receipts) <= MAX_RECEIPTS, "receipt count must be 1–1000")
    expected_content = digest(content)
    previous = None
    provenance = None
    seen = set()
    for index, receipt in enumerate(receipts):
        require(isinstance(receipt, dict) and set(receipt) == FIELDS | {"signature"}, f"receipt {index + 1}: invalid members")
        validate_serial(receipt["publication_id"])
        require(receipt["publication_id"] not in seen, "duplicate publication ID")
        seen.add(receipt["publication_id"])
        require(matches(KEY, receipt["public_key"]), "invalid public key")
        require(matches(SIG, receipt["signature"]), "invalid signature encoding")
        key = bytes.fromhex(receipt["public_key"])
        require(matches(SENDER, receipt["sender_id"]) and receipt["sender_id"] == sender_id(key), "sender ID does not match public key")
        require(receipt["content_hash"] == expected_content, "content fingerprint mismatch")
        require(receipt["action"] == ("publish" if index == 0 else "repost"), "incorrect action/order")
        require(receipt["previous_receipt_hash"] == previous, "previous receipt hash mismatch")
        validate_time(receipt["timestamp"])
        claim = receipt["creator_provenance_hash"]
        require(claim is None or matches(HASH, claim), "invalid creator provenance hash")
        if index == 0:
            provenance = claim
        require(claim == provenance, "creator provenance reference changed during repost")
        try:
            Ed25519PublicKey.from_public_bytes(key).verify(bytes.fromhex(receipt["signature"]), signature_payload(receipt))
        except (InvalidSignature, ValueError) as exc:
            raise Invalid(f"receipt {index + 1}: Ed25519 signature failed") from exc
        previous = receipt_hash(receipt)
    if expected_head is not None:
        require(matches(HASH, expected_head) and previous == expected_head, "independently expected head mismatch")
    if creator_provenance is not None:
        require(isinstance(creator_provenance, bytes) and len(creator_provenance) <= MAX_CONTENT, "invalid creator provenance attachment")
        require(provenance is not None and digest(creator_provenance) == provenance, "creator provenance attachment hash mismatch")
    return {"status": "VALID", "receipts_verified": len(receipts), "content_hash": expected_content,
            "first_sender_id": receipts[0]["sender_id"], "last_sender_id": receipts[-1]["sender_id"],
            "publication_id": receipts[-1]["publication_id"], "head_hash": previous,
            "expected_head_checked": expected_head is not None,
            "creator_provenance": "HASH_MATCH_ONLY" if creator_provenance is not None else ("REFERENCED_NOT_CHECKED" if provenance else "NOT_PROVIDED"),
            "limitations": LIMITS}


def read_bounded(path, maximum):
    with Path(path).open("rb") as handle:
        raw = handle.read(maximum + 1)
    require(len(raw) <= maximum, f"file exceeds limit: {path}")
    return raw


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("receipts", help="signed receipt-chain JSON")
    parser.add_argument("content", help="exact original content file")
    parser.add_argument("--expected-head", help="independently obtained final receipt hash")
    parser.add_argument("--creator-provenance", help="optional exact referenced Creator ID document")
    args = parser.parse_args()
    try:
        result = verify(strict_json(read_bounded(args.receipts, MAX_JSON)), read_bounded(args.content, MAX_CONTENT),
                        expected_head=args.expected_head, creator_provenance=read_bounded(args.creator_provenance, MAX_CONTENT) if args.creator_provenance else None)
    except (OSError, Invalid) as exc:
        print(json.dumps({"status": "INVALID_OR_UNAVAILABLE", "reason": str(exc)}, ensure_ascii=False))
        return 1
    print(json.dumps(result, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
