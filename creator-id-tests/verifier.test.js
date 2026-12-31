// Run: node --test creator-id-tests/verifier.test.js   (Node 20+). Optional cross-check: REF=/path/to/verify_chain.py
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path'), cp = require('child_process');
const V = require('../creator-id/verifier.js');
const index = require('./index.json');
const fx = (id) => fs.readFileSync(path.join(__dirname, 'fixtures', id + '.json'));

for (const c of index) {
  test(c.id + ' ' + c.description, async () => {
    const r = await V.verify(fx(c.id));
    assert.strictEqual(r.status, c.expected, JSON.stringify([r.code, r.where]));
    if (r.status === 'VALID') assert.ok(r.limitation); else assert.ok(!r.stages && !r.limitation);
    if (process.env.REF) {
      const o = cp.spawnSync('python3', [process.env.REF, path.join(__dirname, 'fixtures', c.id + '.json')], { encoding: 'utf8' });
      const ref = JSON.parse(o.stdout);
      assert.strictEqual(ref.status, r.status, 'reference: ' + o.stdout);
      if (r.status === 'VALID') assert.strictEqual(ref.final_stage_hash, r.final_stage_hash);
    }
  });
}
test('T13 repeatable', async () => assert.deepStrictEqual(await V.verify(fx('T01')), await V.verify(fx('T01'))));
test('T14/T15 verifier has no imports or network calls', () => {
  const src = fs.readFileSync(path.join(__dirname, '../creator-id/verifier.js'), 'utf8');
  assert.ok(!/require\(|fetch\(|XMLHttpRequest|WebSocket|import\(|BlueSigner|sendBeacon/.test(src));
});
test('comparisons', async () => {
  const r = await V.verify(fx('T01')), short = await V.verify(fx('T01c'));
  assert.strictEqual((await V.compare(r, { expectedKey: r.public_key })).key, 'match');
  assert.strictEqual((await V.compare(r, { expectedKey: r.fingerprint.toUpperCase() })).key, 'match');
  assert.strictEqual((await V.compare(r, { expectedKey: 'nope' })).key, 'mismatch');
  assert.strictEqual((await V.compare(r, { content: Buffer.from('final') })).content, 'match');
  assert.strictEqual((await V.compare(r, { content: Buffer.from('first draft') })).content, 'older');
  assert.strictEqual((await V.compare(r, { content: Buffer.from('final ') })).content, 'mismatch');
  assert.strictEqual((await V.compare(short, { expectedHead: r.final_stage_hash })).head, 'mismatch');
  assert.strictEqual((await V.compare(r, { expectedHead: short.final_stage_hash })).head, 'newer');
});
test('signer round trip, continuation, key file', async () => {
  const G = require('../creator-id/signer.js');
  const k = await G.generate();
  let c = await G.append(null, k, { creator_id: 'Zoë', action: 'created', human_participation: 'human-only', content: 'a' });
  c = await G.append(c, k, { action: 'approved', human_participation: 'human-only', content: 'a' });
  const r = await V.verify(JSON.stringify(c));
  assert.strictEqual(r.status, 'VALID'); assert.strictEqual(r.artifacts_verified, 1);
  const c2 = await G.append(G.fromVerified(r), k, { action: 'edited', human_participation: 'ai-assisted', content: new Uint8Array([0, 255, 1]) });
  assert.strictEqual((await V.verify(JSON.stringify(c2))).status, 'VALID');
  if (process.env.REF) {
    const f = path.join(require('os').tmpdir(), 'rt.json'); fs.writeFileSync(f, JSON.stringify(c2));
    assert.strictEqual(cp.spawnSync('python3', [process.env.REF, f]).status, 0);
  }
  await assert.rejects(G.append(c, await G.generate(), { action: 'x', human_participation: 'y', content: 'z' }));
  await assert.rejects(G.exportKey(k, 'short'));
  const file = await G.exportKey(k, 'a long test passphrase');
  assert.strictEqual((await G.importKey(file, 'a long test passphrase')).publicKey, k.publicKey);
  await assert.rejects(G.importKey(file, 'wrong passphrase!!'));
  assert.strictEqual(G.toC2pa(r).assertions[0].data.actions[0].action, 'c2pa.created');
});
test('public demo example matches embedded data and key card', async () => {
  const dir = path.join(__dirname, '..', 'creator-id'), file = path.join(dir, 'examples', 'demo-chain.json');
  const g = {}; require('vm').runInNewContext(fs.readFileSync(path.join(dir, 'demo-data.js'), 'utf8'), g);
  const ex = g.BlueDemo.example, r = await V.verify(fs.readFileSync(file));
  assert.strictEqual(r.status, 'VALID');
  assert.strictEqual((await V.verify(JSON.stringify(ex.chain))).final_stage_hash, r.final_stage_hash);
  assert.strictEqual(ex.fingerprint, r.fingerprint);
  const card = fs.readFileSync(path.join(dir, 'examples', 'demo-key-card.txt'), 'utf8');
  assert.strictEqual(card, ex.card);
  assert.ok(card.includes(r.public_key) && card.includes(r.final_stage_hash));
  if (process.env.REF) assert.strictEqual(cp.spawnSync('python3', [process.env.REF, file]).status, 0);
});
