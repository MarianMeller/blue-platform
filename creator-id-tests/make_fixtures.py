#!/usr/bin/env python3
"""Builds fixed test vectors. Needs the 'cryptography' package. Keys are public test keys."""
import base64, copy, hashlib, json, struct, pathlib
from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PrivateKey
from cryptography.hazmat.primitives.serialization import Encoding, PublicFormat

OUT = pathlib.Path(__file__).parent / "fixtures"
OUT.mkdir(exist_ok=True)
b64 = lambda b: base64.b64encode(b).decode()
h = lambda b: "sha256:" + hashlib.sha256(b).hexdigest()
raw = lambda s: bytes.fromhex(s[7:])
lp = lambda b: struct.pack(">I", len(b)) + b

def key(n):
    k = Ed25519PrivateKey.from_private_bytes(bytes([n]) * 32)
    return k, k.public_key().public_bytes(Encoding.Raw, PublicFormat.Raw)

K1, P1 = key(21); K2, P2 = key(22)

def sign(st, k=K1, p=P1):
    st["public_key"] = b64(p)
    pl = (b"BLUE-CREATOR-ID:STAGE-SIGNATURE:V1\0" + struct.pack(">Q", st["stage_number"]) +
          lp(st["creator_id"].encode()) + lp(st["action"].encode()) + lp(st["human_participation"].encode()) +
          raw(st["content_hash"]) + (raw(st["previous_hash"]) if st["previous_hash"] else bytes(32)) +
          lp(st["timestamp"].encode()) + p)
    sig = k.sign(pl); st["signature"] = b64(sig)
    return h(b"BLUE-CREATOR-ID:STAGE-HASH:V1\0" + pl + sig)

def build(items, cid="test-creator"):
    arts, stages, prev = {}, [], None
    for i, it in enumerate(items, 1):
        c = it["c"]; arts[h(c)] = {"content_hash": h(c), "content_base64": b64(c)}
        st = {"stage_number": i, "creator_id": it.get("cid", cid), "action": it.get("a", "created" if i == 1 else "edited"),
              "human_participation": "human-only", "content_hash": h(c), "previous_hash": prev,
              "timestamp": it.get("t", f"2027-01-0{i}T10:00:00Z")}
        prev = sign(st, *it.get("k", (K1, P1))); stages.append(st)
    return {"format": "BLUE-CREATOR-ID", "protocol_version": "1.0", "artifacts": list(arts.values()), "stages": stages}

A, B, C = b"first draft", "drugi szkic – zażółć".encode(), "final".encode()
base = build([{"c": A}, {"c": B}, {"c": C}])
index = []

def add(tid, status, desc, doc=None, mut=None, data=None):
    if data is None:
        d = copy.deepcopy(doc if doc is not None else base)
        if mut: mut(d)
        data = json.dumps(d, indent=1, ensure_ascii=False).encode()
    (OUT / f"{tid}.json").write_bytes(data)
    index.append({"id": tid, "expected": status, "description": desc})

def setp(path, v):
    def f(d):
        for p in path[:-1]: d = d[p]
        d[path[-1]] = v
    return f
def delp(path):
    def f(d):
        for p in path[:-1]: d = d[p]
        del d[path[-1]]
    return f
S = lambda i, k: ("stages", i, k)
J = json.dumps(base).encode()

add("T01", "VALID", "three-stage chain")
add("T01b", "VALID", "reused content, empty content, non-ASCII creator id", build([{"c": b""}, {"c": A}, {"c": A, "a": "approved"}], cid="Zespół-Łódź"))
add("T01c", "VALID", "truncated tail is still valid by design", build([{"c": A}, {"c": B}]))
add("T02a", "INVALID", "content changed", mut=setp(("artifacts", 0, "content_base64"), b64(b"other")))
add("T02b", "INVALID", "action changed", mut=setp(S(1, "action"), "approved"))
add("T03", "INVALID", "signature replaced", mut=setp(S(2, "signature"), b64(bytes(64))))
add("T04", "INVALID", "content hash swapped", mut=setp(S(1, "content_hash"), h(A)))
add("T05", "INVALID", "link broken", mut=setp(S(2, "previous_hash"), h(b"x")))
add("T06", "INVALID", "creator id changed everywhere", mut=lambda d: [s.update(creator_id="mallory") for s in d["stages"]])
add("T07", "INVALID", "public key substituted", mut=lambda d: [s.update(public_key=b64(P2)) for s in d["stages"]])
add("T08", "INCOMPLETE", "missing stage field", mut=delp(S(0, "action")))
add("T08b", "INCOMPLETE", "missing artifact", mut=delp(("artifacts", 1)))
add("T09", "INVALID", "middle stage removed", mut=delp(("stages", 1)))
add("T10", "INVALID", "stages reordered", mut=lambda d: d["stages"].reverse())
add("T11", "ERROR", "malformed JSON", data=J[:-5])
add("T12a", "INCOMPLETE", "empty object", data=b"{}")
add("T12b", "INVALID", "array root", data=b"[]")
add("X01", "ERROR", "duplicate key", data=J.replace(b'{"format"', b'{"format":"X","format"', 1))
add("X02", "ERROR", "BOM", data=b"\xef\xbb\xbf" + J)
add("X03", "ERROR", "invalid UTF-8", data=J.replace(b"created", b"cre\xffated"))
add("X04", "ERROR", "NaN", data=J.replace(b'"stage_number": 1', b'"stage_number": NaN'))
add("X05", "INVALID", "float stage number", data=J.replace(b'"stage_number": 1', b'"stage_number": 1.0'))
add("X06", "INVALID", "boolean stage number", mut=setp(S(0, "stage_number"), True))
add("X07", "INVALID", "unknown field", mut=setp(S(0, "verified"), True))
add("X08", "INVALID", "unknown version", mut=setp(("protocol_version",), "2.0"))
add("X09", "INVALID", "mixed keys, validly signed", build([{"c": A}, {"c": B, "k": (K2, P2)}]))
add("X10", "INVALID", "non-NFC text, validly signed", build([{"c": A}], cid="Zoë"))
add("X11", "INVALID", "control char, validly signed", build([{"c": A, "a": "a\nb"}]))
add("X12", "INVALID", "impossible date, validly signed", build([{"c": A, "t": "2027-02-29T10:00:00Z"}]))
add("X13", "INVALID", "unused artifact", mut=lambda d: d["artifacts"].append({"content_hash": h(b"z"), "content_base64": b64(b"z")}))
add("X14", "INVALID", "non-canonical base64", build([{"c": b"a"}]), mut=setp(("artifacts", 0, "content_base64"), "YR=="))
add("X15", "INVALID", "uppercase hash", mut=setp(("artifacts", 0, "content_hash"), "sha256:" + h(A)[7:].upper()))
add("X16", "INCOMPLETE", "no stages", mut=setp(("stages",), []))
add("X17", "INVALID", "text too long, validly signed", build([{"c": A}], cid="x" * 129))
add("X18", "INCOMPLETE", "legacy provenance-demo layout", {"spec_version": "1.0", "provenance_chain": []})
add("X19", "ERROR", "lone surrogate", data=J.replace(b'"created"', b'"\\ud800"'))
(OUT.parent / "index.json").write_text(json.dumps(index, indent=1))
