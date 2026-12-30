#!/usr/bin/env python3
"""Generate synthetic publication/repost receipts; no real media activity."""
from __future__ import annotations

import argparse
import json
from datetime import datetime, timezone
from pathlib import Path
from uuid import uuid4

from cryptography.hazmat.primitives import serialization
from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PrivateKey
from verify_publication import FORMAT, VERSION, digest, receipt_hash, sender_id, signature_payload, verify


def add_receipt(document, content, key, *, creator_provenance=None):
    """Return a new document; verify any prior chain before signing a repost."""
    chain = document["receipts"] if document is not None else []
    if document is not None:
        verify(document, content, creator_provenance=creator_provenance)
    public = key.public_key().public_bytes(serialization.Encoding.Raw, serialization.PublicFormat.Raw)
    receipt = {"publication_id": "blue:pub:" + str(uuid4()), "sender_id": sender_id(public),
               "public_key": public.hex(), "action": "repost" if chain else "publish",
               "content_hash": digest(content), "previous_receipt_hash": receipt_hash(chain[-1]) if chain else None,
               "timestamp": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
               "creator_provenance_hash": chain[0]["creator_provenance_hash"] if chain else (digest(creator_provenance) if creator_provenance is not None else None)}
    receipt["signature"] = key.sign(signature_payload(receipt)).hex()
    result = {"format": FORMAT, "version": VERSION, "receipts": [*chain, receipt]}
    verify(result, content, creator_provenance=creator_provenance)
    return result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path, help="directory for synthetic demo files")
    args = parser.parse_args()
    args.output.mkdir(parents=True, exist_ok=True)
    content = b"BLUE for Humanity: synthetic media verification example.\n"
    document = None
    for _ in range(3):
        document = add_receipt(document, content, Ed25519PrivateKey.generate())
    # Exclusive creation avoids replacing existing data. The keys are ephemeral.
    with (args.output / "content.txt").open("xb") as handle:
        handle.write(content)
    with (args.output / "receipts.json").open("x", encoding="utf-8") as handle:
        json.dump(document, handle, indent=2)
        handle.write("\n")
    print("Synthetic three-sender receipt chain generated; head hash:", receipt_hash(document["receipts"][-1]))


if __name__ == "__main__":
    main()
