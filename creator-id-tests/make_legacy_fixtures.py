"""Builds test vectors for the retired legacy-1.0 profile. Requires `cryptography`."""
import copy, hashlib, json, pathlib
from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PrivateKey
from cryptography.hazmat.primitives import serialization

OUT = pathlib.Path(__file__).parent / "legacy"
OUT.mkdir(exist_ok=True)
keys = [Ed25519PrivateKey.from_private_bytes(bytes([n]) * 32) for n in (21, 22)]
pub = lambda k: k.public_key().public_bytes(serialization.Encoding.Raw, serialization.PublicFormat.Raw).hex()
h = lambda s: "sha256:" + hashlib.sha256(s.encode()).hexdigest()

def sign(f, k):
    body = json.dumps(f, sort_keys=True, separators=(",", ":"), ensure_ascii=False).encode()
    return {**f, "signature": k.sign(body).hex(), "public_key": pub(k)}

def stage(n, k, text, prev=None, cid="test:one"):
    f = {"stage": n, "creator_id": cid, "action": "edited", "human_participation": "test",
         "content_hash": h(text), "timestamp": "2026-12-27T10:00:00Z"}
    if prev: f["previous_hash"] = prev
    return sign(f, k)

a = stage(1, keys[0], "one")
b = stage(2, keys[1], "two", a["content_hash"], 'Zażółć "quoted" \\ <b> \u2028 😀\ttab\x01')
c = stage(3, keys[1], "three", b["content_hash"])
base = {"spec_version": "1.0", "provenance_chain": [a, b, c]}
index = []

def add(name, ok, fn=None):
    d = copy.deepcopy(base)
    if fn: fn(d, d["provenance_chain"])
    (OUT / f"{name}.json").write_text(json.dumps(d, indent=1), encoding="utf-8")
    index.append({"id": name, "valid": ok})

add("L01-valid", True)
add("L02-single", True, lambda d, c: c.__delitem__(slice(1, None)))
add("L03-extra-top-level", True, lambda d, c: d.update(note="ignored"))
add("L04-changed-field", False, lambda d, c: c[1].update(action="x"))
add("L05-broken-link", False, lambda d, c: c[1].update(previous_hash=h("nope")))
add("L06-wrong-key", False, lambda d, c: c[0].update(public_key=pub(keys[1])))
add("L07-version", False, lambda d, c: d.update(spec_version="2.0"))
add("L08-empty", False, lambda d, c: c.clear())
add("L09-unknown-field", False, lambda d, c: c[0].update(x=1))
add("L10-missing-field", False, lambda d, c: c[0].pop("action"))
add("L11-first-has-link", False, lambda d, c: c[0].update(previous_hash=h("x")))
add("L12-reordered", False, lambda d, c: c.reverse())
add("L13-bad-date", False, lambda d, c: c[0].update(timestamp="2026-02-30T10:00:00Z"))
add("L14-bool-stage", False, lambda d, c: c[0].update(stage=True))
add("L15-uppercase-sig", False, lambda d, c: c[0].update(signature=c[0]["signature"].upper()))
(OUT.parent / "legacy-index.json").write_text(json.dumps(index, indent=1))
