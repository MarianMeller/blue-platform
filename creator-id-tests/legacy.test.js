// Run: node --test creator-id-tests/legacy.test.js   Optional cross-check: LEGACY_REF=provenance-demo/verify_chain.py
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path'), cp = require('child_process');
const V = require('../creator-id/verifier.js');
for (const c of require('./legacy-index.json')) {
  test(c.id, async () => {
    const f = path.join(__dirname, 'legacy', c.id + '.json'), data = fs.readFileSync(f);
    const cur = await V.verify(data);
    assert.strictEqual(cur.code, 'legacy');
    const r = await V.verifyLegacy(data);
    assert.strictEqual(r.status === 'VALID', c.valid, JSON.stringify([r.code, r.where]));
    if (c.valid) assert.strictEqual(r.profile, 'legacy-1.0'); else assert.ok(!r.stages);
    if (process.env.LEGACY_REF) {
      const o = cp.spawnSync('python3', [process.env.LEGACY_REF, f], { encoding: 'utf8' });
      assert.ok(o.status === 0 || o.status === 1, o.stdout + o.stderr);
      assert.ok(/VERIFIED|VERIFICATION FAILED/.test(o.stdout), o.stderr);
      assert.strictEqual(o.status === 0, c.valid, o.stdout);
    }
  });
}
test('current-format file is not accepted as legacy', async () => {
  assert.strictEqual((await V.verifyLegacy(fs.readFileSync(path.join(__dirname, 'fixtures', 'T01.json')))).status, 'INVALID');
});
test('installed principle matches the reference verifier', { skip: !process.env.REF || !process.env.CHECK_PRINCIPLE }, () => {
  const o = cp.spawnSync('python3', [process.env.REF, path.join(__dirname, 'fixtures', 'T01.json')], { encoding: 'utf8' });
  assert.strictEqual(V.LIMITATION, JSON.parse(o.stdout).fundamental_principle);
});
