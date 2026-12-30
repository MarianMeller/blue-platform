"""CLI smoke tests for the canonical-JSON reference demo and profile boundary."""
import copy
import json
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path


DEMO = Path(__file__).resolve().parents[1]
ROOT = DEMO.parent


class DemoSmokeTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.temp = tempfile.TemporaryDirectory()
        cls.addClassCleanup(cls.temp.cleanup)
        cls.work = Path(cls.temp.name)
        for name in ("provenance_demo.py", "verify_chain.py"):
            shutil.copyfile(DEMO / name, cls.work / name)
        result = cls.run_script(cls.work / "provenance_demo.py")
        if result.returncode != 0:
            raise RuntimeError(result.stdout + result.stderr)
        cls.sample = cls.work / "example_chain.json"
        cls.document = json.loads(cls.sample.read_text(encoding="utf-8"))

    @staticmethod
    def run_script(script, *args):
        return subprocess.run(
            [sys.executable, str(script), *map(str, args)],
            capture_output=True, text=True, timeout=30, check=False,
        )

    def assert_rejected(self, document):
        path = self.work / "mutated.json"
        path.write_text(json.dumps(document), encoding="utf-8")
        result = self.run_script(self.work / "verify_chain.py", path)
        self.assertEqual(result.returncode, 1, result.stdout + result.stderr)
        self.assertIn("VERIFICATION FAILED", result.stdout)

    def test_valid_generated_chain(self):
        result = self.run_script(self.work / "verify_chain.py", self.sample)
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        self.assertIn("VERIFIED: 3 stage(s)", result.stdout)
        self.assertIn("does not establish or authenticate", result.stdout)

    def test_signed_field_tampering(self):
        document = copy.deepcopy(self.document)
        document["provenance_chain"][1]["action"] = "tampered"
        self.assert_rejected(document)

    def test_wrong_public_key(self):
        document = copy.deepcopy(self.document)
        stages = document["provenance_chain"]
        stages[1]["public_key"] = stages[0]["public_key"]
        self.assert_rejected(document)

    def test_broken_previous_hash(self):
        document = copy.deepcopy(self.document)
        document["provenance_chain"][1]["previous_hash"] = "sha256:" + "0" * 64
        self.assert_rejected(document)

    def test_demo_rejects_root_fixture(self):
        result = self.run_script(self.work / "verify_chain.py", ROOT / "example_chain.json")
        self.assertEqual(result.returncode, 1, result.stdout + result.stderr)
        self.assertIn("VERIFICATION FAILED", result.stdout)

    def test_root_verifier_rejects_demo_fixture(self):
        result = self.run_script(ROOT / "verify_chain.py", self.sample)
        self.assertIn(result.returncode, (1, 2), result.stdout + result.stderr)
        self.assertIn(json.loads(result.stdout)["status"], ("INVALID", "INCOMPLETE"))


if __name__ == "__main__":
    unittest.main()
