/* Generates the public demo example with a one-time key. The private key is discarded. */
const G = require('../creator-id/signer.js'), V = require('../creator-id/verifier.js'), fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..', 'creator-id');
const id = 'demo-library (fictional)';
const draft = [
  'DEMO – fictional library / fikcyjna biblioteka / fiktive Bibliothek',
  '',
  'EN (draft): Free workshop on checking online messages. Saturday, 10:00.',
  'PL (szkic): Bezpłatne warsztaty o sprawdzaniu wiadomości z internetu. Sobota, 10:00.',
  'DE (Entwurf): Kostenloser Workshop zum Prüfen von Online-Nachrichten. Samstag, 10 Uhr.'
].join('\n');
const fin = [
  'DEMO – fictional library / fikcyjna biblioteka / fiktive Bibliothek',
  '',
  'EN: Free workshop on checking online messages. Saturday, 11:00, reading room. No registration needed.',
  'PL: Bezpłatne warsztaty o sprawdzaniu wiadomości z internetu. Sobota, 11:00, czytelnia. Bez zapisów.',
  'DE: Kostenloser Workshop zum Prüfen von Online-Nachrichten. Samstag, 11:00 Uhr, Lesesaal. Keine Anmeldung nötig.'
].join('\n');
(async () => {
  const k = await G.generate();
  const p = 'ai-generated';
  let c = await G.append(null, k, { creator_id: id, action: 'created', human_participation: p, content: draft, timestamp: '2026-12-31T13:00:00Z' });
  c = await G.append(c, k, { action: 'edited', human_participation: p, content: fin, timestamp: '2026-12-31T13:10:00Z' });
  c = await G.append(c, k, { action: 'published', human_participation: p, content: fin, timestamp: '2026-12-31T13:15:00Z' });
  const text = JSON.stringify(c, null, 2) + '\n';
  const r = await V.verify(text);
  if (r.status !== 'VALID') throw new Error(r.status);
  const fp = k.fingerprint.match(/.{4}/g).join(' ');
  const card = [
    'PUBLIC KEY CARD / KARTA KLUCZA PUBLICZNEGO / SCHLÜSSELKARTE',
    'DEMO ONLY / TYLKO DEMO / NUR DEMO',
    '',
    'Creator ID: ' + id,
    'Ed25519 public key: ' + k.publicKey,
    'SHA-256 fingerprint: ' + fp,
    'Final stage hash: ' + r.final_stage_hash,
    '',
    'EN: One-time demo key for a fictional organisation. The private key was discarded.',
    '    In real use, get this card through a different channel than the message itself.',
    '    Paste the fingerprint into the "Expected public key" field of the verifier.',
    'PL: Jednorazowy klucz demonstracyjny fikcyjnej organizacji. Klucz prywatny usunięto.',
    '    W praktyce kartę należy otrzymać innym kanałem niż samą wiadomość.',
    '    Wklej odcisk w polu „Oczekiwany klucz publiczny” w weryfikatorze.',
    'DE: Einmaliger Demo-Schlüssel einer fiktiven Organisation. Der private Schlüssel wurde gelöscht.',
    '    Im echten Einsatz erhalten Sie diese Karte über einen anderen Weg als die Nachricht.',
    '    Fügen Sie den Fingerabdruck im Feld für den erwarteten Schlüssel ein.',
    ''
  ].join('\n');
  fs.mkdirSync(path.join(root, 'examples'), { recursive: true });
  fs.writeFileSync(path.join(root, 'examples', 'demo-chain.json'), text);
  fs.writeFileSync(path.join(root, 'examples', 'demo-key-card.txt'), card);
  const f = path.join(root, 'demo-data.js');
  const src = fs.readFileSync(f, 'utf8');
  const i = src.indexOf('globalThis.BlueDemo = ');
  const D = JSON.parse(src.slice(i + 22).trim().replace(/;$/, ''));
  if (D.example) D.demoKeys = D.demoKeys.filter((x) => x !== D.example.chain.stages[0].public_key);
  D.example = { chain: c, fingerprint: k.fingerprint, head: r.final_stage_hash, card };
  D.demoKeys.push(k.publicKey);
  fs.writeFileSync(f, '/* Fictional exercise and demo data. Never trust these keys. */\nglobalThis.BlueDemo = ' + JSON.stringify(D) + ';\n');
})();
