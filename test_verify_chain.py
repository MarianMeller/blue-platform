import base64
import copy
import hashlib
import unittest

from cryptography.hazmat.primitives import serialization
from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PrivateKey

from verify_chain import (
    InputError, Incomplete, Invalid, build_signature_payload,
    verify_document,
)


def b64(value: bytes) -> str:
    return base64.b64encode(value).decode("ascii")


def digest(value: bytes) -> str:
    return "sha256:" + hashlib.sha256(value).hexdigest()


def make_document() -> dict:
    # Public, deterministic test key only. Never use this seed for real content.
    private_key = Ed25519PrivateKey.from_private_bytes(bytes(range(32)))
    public_key = private_key.public_key().public_bytes(
        encoding=serialization.Encoding.Raw,
        format=serialization.PublicFormat.Raw,
    )
    artifacts_data = [
        b"BLUE Creator ID demonstration artifact A",
        b"BLUE Creator ID demonstration artifact B",
    ]
    artifacts = [
        {"content_hash": digest(data), "content_base64": b64(data)}
        for data in artifacts_data
    ]
    stages = []
    previous = None
    for number, content, action, timestamp in [
        (1, artifacts_data[0], "created", "2026-12-27T10:00:00Z"),
        (2, artifacts_data[1], "revised", "2026-12-27T10:05:00Z"),
    ]:
        content_hash = hashlib.sha256(content).digest()
        previous_bytes = bytes(32) if previous is None else previous
        payload = build_signature_payload(
            number, b"BLUE-DEMO-CREATOR-001", action.encode("utf-8"),
            b"human-led", content_hash, previous_bytes,
            timestamp.encode("ascii"), public_key,
        )
        signature = private_key.sign(payload)
        stages.append({
            "stage_number": number,
            "creator_id": "BLUE-DEMO-CREATOR-001",
            "action": action,
            "human_participation": "human-led",
            "content_hash": "sha256:" + content_hash.hex(),
            "previous_hash": None if previous is None else "sha256:" + previous.hex(),
            "timestamp": timestamp,
            "public_key": b64(public_key),
            "signature": b64(signature),
        })
        previous = hashlib.sha256(
            b"BLUE-CREATOR-ID:STAGE-HASH:V1\x00" + payload + signature
        ).digest()
    return {
        "format": "BLUE-CREATOR-ID",
        "protocol_version": "1.0",
        "artifacts": artifacts,
        "stages": stages,
    }


class VerifierTests(unittest.TestCase):
    def test_valid_two_stage_chain(self):
        result = verify_document(make_document())
        self.assertEqual(result["status"], "VALID")
        self.assertEqual(result["stages_verified"], 2)
        self.assertEqual(result["artifacts_verified"], 2)
        self.assertIn("does not establish or authenticate", result["fundamental_principle"])

    def test_artifact_tampering_is_invalid(self):
        doc = make_document()
        doc["artifacts"][0]["content_base64"] = b64(b"tampered")
        with self.assertRaises(Invalid):
            verify_document(doc)

    def test_signature_tampering_is_invalid(self):
        doc = make_document()
        sig = bytearray(base64.b64decode(doc["stages"][0]["signature"]))
        sig[0] ^= 1
        doc["stages"][0]["signature"] = b64(bytes(sig))
        with self.assertRaises(Invalid):
            verify_document(doc)

    def test_public_key_substitution_is_invalid(self):
        doc = make_document()
        replacement = Ed25519PrivateKey.from_private_bytes(bytes(reversed(range(32))))
        public = replacement.public_key().public_bytes(
            encoding=serialization.Encoding.Raw,
            format=serialization.PublicFormat.Raw,
        )
        for stage in doc["stages"]:
            stage["public_key"] = b64(public)
        with self.assertRaises(Invalid):
            verify_document(doc)

    def test_previous_hash_tampering_is_invalid(self):
        doc = make_document()
        doc["stages"][1]["previous_hash"] = "sha256:" + "0" * 64
        with self.assertRaises(Invalid):
            verify_document(doc)

    def test_creator_id_tampering_is_invalid(self):
        doc = make_document()
        doc["stages"][0]["creator_id"] = "SOMEONE-ELSE"
        with self.assertRaises(Invalid):
            verify_document(doc)

    def test_invalid_digest_text_is_invalid(self):
        doc = make_document()
        doc["stages"][0]["content_hash"] = "sha256:" + "A" * 64
        with self.assertRaises(Invalid):
            verify_document(doc)

    def test_missing_stage_member_is_incomplete(self):
        doc = make_document()
        del doc["stages"][0]["action"]
        with self.assertRaises(Incomplete):
            verify_document(doc)

    def test_missing_envelope_member_is_incomplete(self):
        with self.assertRaises(Incomplete):
            verify_document({})

    def test_missing_referenced_artifact_is_incomplete(self):
        doc = make_document()
        doc["artifacts"].pop(0)
        with self.assertRaises(Incomplete):
            verify_document(doc)

    def test_reordered_stages_are_invalid(self):
        doc = make_document()
        doc["stages"].reverse()
        with self.assertRaises(Invalid):
            verify_document(doc)

    def test_repeatability(self):
        doc = make_document()
        self.assertEqual(verify_document(doc), verify_document(copy.deepcopy(doc)))

    def test_duplicate_json_keys_are_rejected(self):
        from verify_chain import _load_document
        with self.assertRaises(InputError):
            _load_document(b'{"format":"BLUE-CREATOR-ID","format":"BLUE-CREATOR-ID"}')

    def test_malformed_json_is_error(self):
        from verify_chain import _load_document
        with self.assertRaises(InputError):
            _load_document(b'{not-json')


if __name__ == "__main__":
    unittest.main()
