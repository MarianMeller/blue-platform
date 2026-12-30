import copy
import hashlib
import json
import unittest
from uuid import uuid4

from cryptography.hazmat.primitives import serialization
from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PrivateKey
from publication_demo import add_receipt
from verify_publication import Invalid, digest, receipt_hash, strict_json, verify


class PublicationTests(unittest.TestCase):
    def setUp(self):
        self.content = b"A synthetic media payload.\n"
        self.keys = [Ed25519PrivateKey.generate() for _ in range(3)]
        self.chain = None
        for key in self.keys:
            self.chain = add_receipt(self.chain, self.content, key)
        self.head = receipt_hash(self.chain["receipts"][-1])

    def invalid_change(self, field, value, index=1):
        altered = copy.deepcopy(self.chain)
        altered["receipts"][index][field] = value
        with self.assertRaises(Invalid):
            verify(altered, self.content)

    def test_three_distinct_senders(self):
        result = verify(self.chain, self.content, expected_head=self.head)
        self.assertEqual(result["status"], "VALID")
        self.assertEqual(result["receipts_verified"], 3)
        self.assertEqual(len({r["sender_id"] for r in self.chain["receipts"]}), 3)
        self.assertEqual(len({r["publication_id"] for r in self.chain["receipts"]}), 3)
        self.assertTrue(result["expected_head_checked"])

    def test_separate_publications_same_sender_and_bytes(self):
        a = add_receipt(None, self.content, self.keys[0])["receipts"][0]
        b = add_receipt(None, self.content, self.keys[0])["receipts"][0]
        self.assertEqual(a["sender_id"], b["sender_id"])
        self.assertEqual(a["content_hash"], b["content_hash"])
        self.assertNotEqual(a["publication_id"], b["publication_id"])

    def test_independent_signature_fixture(self):
        # Construct the signed wire representation without the demo or verifier helpers.
        public_key = self.keys[0].public_key().public_bytes(serialization.Encoding.Raw, serialization.PublicFormat.Raw)
        receipt = {"publication_id": "blue:pub:" + str(uuid4()), "sender_id": "blue:sender:" + hashlib.sha256(b"BLUE-PUBLICATION-ID:SENDER-ID:V01\x00" + public_key).hexdigest(), "public_key": public_key.hex(), "action": "publish", "content_hash": "sha256:" + hashlib.sha256(self.content).hexdigest(), "previous_receipt_hash": None, "timestamp": "2026-12-30T17:00:00Z", "creator_provenance_hash": None}
        payload = b"BLUE-PUBLICATION-ID:RECEIPT:V01\x00" + json.dumps(receipt, sort_keys=True, separators=(",", ":"), ensure_ascii=False).encode()
        receipt["signature"] = self.keys[0].sign(payload).hex()
        self.assertEqual(verify({"format": "BLUE-PUBLICATION-ID", "version": "0.1", "receipts": [receipt]}, self.content)["status"], "VALID")

    def test_content_tampering(self):
        with self.assertRaises(Invalid):
            verify(self.chain, self.content + b"!")

    def test_serial_tampering(self):
        self.invalid_change("publication_id", "blue:pub:" + str(uuid4()))

    def test_sender_tampering(self):
        self.invalid_change("sender_id", "blue:sender:" + "0" * 64)

    def test_key_substitution(self):
        self.invalid_change("public_key", self.chain["receipts"][0]["public_key"])

    def test_signature_tampering(self):
        old = self.chain["receipts"][1]["signature"]
        self.invalid_change("signature", ("1" if old[0] == "0" else "0") + old[1:])

    def test_invalid_prior_hash(self):
        self.invalid_change("previous_receipt_hash", digest(b"fake"))

    def test_duplicate_serial(self):
        self.invalid_change("publication_id", self.chain["receipts"][0]["publication_id"])

    def test_reorder(self):
        self.chain["receipts"].reverse()
        with self.assertRaises(Invalid):
            verify(self.chain, self.content)

    def test_missing_middle_receipt(self):
        del self.chain["receipts"][1]
        with self.assertRaises(Invalid):
            verify(self.chain, self.content)

    def test_truncated_prefix_requires_expected_head(self):
        self.chain["receipts"].pop()
        self.assertEqual(verify(self.chain, self.content)["status"], "VALID")
        with self.assertRaises(Invalid):
            verify(self.chain, self.content, expected_head=self.head)

    def test_alternate_branch_requires_expected_head(self):
        prefix = {**self.chain, "receipts": self.chain["receipts"][:2]}
        alternative = add_receipt(prefix, self.content, Ed25519PrivateKey.generate())
        self.assertEqual(verify(alternative, self.content)["status"], "VALID")
        with self.assertRaises(Invalid):
            verify(alternative, self.content, expected_head=self.head)

    def test_creator_reference_and_attachment(self):
        attachment = b"Illustrative external provenance document; not validated by this module."
        chain = add_receipt(None, self.content, self.keys[0], creator_provenance=attachment)
        chain = add_receipt(chain, self.content, self.keys[1])
        self.assertEqual(verify(chain, self.content)["creator_provenance"], "REFERENCED_NOT_CHECKED")
        self.assertEqual(verify(chain, self.content, creator_provenance=attachment)["creator_provenance"], "HASH_MATCH_ONLY")
        with self.assertRaises(Invalid):
            verify(chain, self.content, creator_provenance=b"wrong")

    def test_provenance_change(self):
        self.invalid_change("creator_provenance_hash", digest(b"new provenance"))

    def test_timestamp_tampering(self):
        self.invalid_change("timestamp", "2000-01-01T00:00:00Z" if self.chain["receipts"][1]["timestamp"] != "2000-01-01T00:00:00Z" else "2000-01-02T00:00:00Z")

    def test_unknown_member(self):
        self.chain["receipts"][1]["untrusted_label"] = "verified person"
        with self.assertRaises(Invalid):
            verify(self.chain, self.content)

    def test_duplicate_json_keys(self):
        with self.assertRaises(Invalid):
            strict_json(b'{"format":"a","format":"b"}')

    def test_nonstandard_json_constant(self):
        with self.assertRaises(Invalid):
            strict_json(b'{"value":NaN}')

    def test_no_receipts(self):
        self.chain["receipts"] = []
        with self.assertRaises(Invalid):
            verify(self.chain, self.content)

    def test_generator_rejects_tampered_prior_chain(self):
        self.chain["receipts"][0]["action"] = "repost"
        with self.assertRaises(Invalid):
            add_receipt(self.chain, self.content, self.keys[0])


if __name__ == "__main__":
    unittest.main()
