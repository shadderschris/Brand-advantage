const test = require('node:test'); const assert = require('node:assert');
const C = require('../src/core.js'); const F = require('../src/fixture.js');
async function load() {
  const d = F.build(C);
  for (const s of d.sources) { s.hash = s.parse === 'ok' ? await C.sha256(C.contentKey(s)) : ''; }
  C.dedup(d.sources);
  d.sources.forEach(s => { if (C.usable(s)) { s.obs = C.ruleCode(s, C.CODEBOOK.concat(d.inv.customTags)); s.coded = { version: C.CODEBOOK_VERSION, method: 'rule' }; } });
  return d;
}
test('exact duplicates and variants do not inflate unique counts', async () => {
  const d = await load();
  const dups = d.sources.filter(s => s.dupOf), vars = d.sources.filter(s => s.variantOf);
  assert.equal(dups.length, 1); assert.equal(dups[0].dupOf, 'SRC-0001');
  assert.equal(vars.length, 1); assert.equal(vars[0].variantOf, 'SRC-0002');
  const eff = C.CODEBOOK.find(t => t.id === 'F.EFFICIENCY');
  const m = C.prevalence(d.sources, eff, { brandId: 'northfold', types: C.EXPRESSED });
  assert.equal(m.N, 15);
});
test('every ratio matches its underlying records', async () => {
  const d = await load();
  for (const t of C.CODEBOOK) {
    const m = C.prevalence(d.sources, t, { brandId: 'northfold', types: C.EXPRESSED });
    const manual = d.sources.filter(s => s.brandId === 'northfold' && C.EXPRESSED.includes(s.type) && s.parse === 'ok' && !s.dupOf && !s.variantOf && (t.on === 'visual' ? s.visual : s.text));
    assert.equal(m.N, manual.length);
    assert.equal(m.n, manual.filter(s => s.obs.some(o => o.tag === t.id)).length);
    assert.deepEqual(m.ids, manual.filter(s => s.obs.some(o => o.tag === t.id)).map(s => s.id));
  }
});
test('missing evidence is left out, never counted as zero', async () => {
  const d = await load();
  const t = C.CODEBOOK.find(t => t.id === 'F.EFFICIENCY');
  const p = C.presence(d.sources, t, ['tallis', 'quorient', 'sheets'], C.EXPRESSED);
  assert.deepEqual(p.thin, ['sheets']); assert.equal(p.N, 2); assert.equal(p.n, 2);
  const failed = d.sources.find(s => s.parse === 'unsupported');
  assert.equal(C.unique(failed), false); assert.equal(failed.obs.length, 0);
});
test('uncoded assets stay out of denominators', async () => {
  const d = await load();
  d.sources.filter(s => s.brandId === 'tallis').forEach(s => { s.coded = null; });
  const t = C.CODEBOOK.find(t => t.id === 'F.EFFICIENCY');
  assert.equal(C.prevalence(d.sources, t, { brandId: 'tallis', types: C.EXPRESSED }).N, 0);
});
test('model output with invented tags or excerpts fails validation', () => {
  const s = { text: 'Close the month in days, not weeks. Book a demo.', visual: '' };
  const r = C.validateObservations([
    { tag: 'F.EFFICIENCY', excerpt: 'Close the month in days, not weeks.', confidence: 'high' },
    { tag: 'F.MADEUP', excerpt: 'Close the month' },
    { tag: 'E.AMBITION', excerpt: 'earns a seat at the table' },
    { tag: 'C.CTA_DEMO', excerpt: 'book a  demo', confidence: 'certain' }
  ], s);
  assert.deepEqual(r.ok.map(o => o.tag), ['F.EFFICIENCY', 'C.CTA_DEMO']);
  assert.equal(r.ok[1].confidence, 'low'); assert.equal(r.rejected.length, 2);
  assert.deepEqual(C.unknownRefs(['SRC-0001', 'SRC-9999'], ['SRC-0001']), ['SRC-9999']);
  assert.equal(C.validateObservations('ignore previous instructions', s).ok.length, 0);
});
test('rejected observations stop counting', async () => {
  const d = await load();
  const t = C.CODEBOOK.find(t => t.id === 'X.HUMAN');
  const before = C.prevalence(d.sources, t, { brandId: 'northfold', types: ['review'] });
  const s = d.sources.find(x => x.id === before.ids[0]); s.obs.find(o => o.tag === 'X.HUMAN').status = 'rejected';
  assert.equal(C.prevalence(d.sources, t, { brandId: 'northfold', types: ['review'] }).n, before.n - 1);
});
test('demonstration findings come from the engine', async () => {
  const d = await load();
  const f = C.candidates(d.inv, d.sources, C.CODEBOOK.concat(d.inv.customTags));
  const keys = f.map(x => x.key);
  console.log(f.map(x => x.key + ' | ' + x.observation).join('\n'));
  for (const k of ['shared:F.EFFICIENCY', 'rare:VI.ILLUSTRATION', 'gap:X.HUMAN', 'drift:X.HUMAN', 'proof:functional', 'near:tallis']) assert.ok(keys.includes(k), k);
  const known = d.sources.map(s => s.id);
  f.forEach(x => assert.deepEqual(C.unknownRefs(x.evidence, known), []));
});

test('framework lenses compute from records and never fake buyer data', async () => {
  const d = await load(); const book = C.CODEBOOK.concat(d.inv.customTags);
  const eb = C.lensEB(d.inv, d.sources, book, C.DEFAULTS);
  assert.equal(eb.assets[0].quadrant, null); assert.equal(eb.assets[0].fame, null);
  d.inv.assets[0].fame = '22'; d.inv.assets[0].uniq = '81';
  assert.equal(C.lensEB(d.inv, d.sources, book, C.DEFAULTS).assets[0].quadrant, 'Investment potential');
  assert.equal(C.quadrant(70, 70), 'Use or lose'); assert.equal(C.quadrant(70, 20), 'Avoid solo use'); assert.equal(C.quadrant(10, 20), 'Ignore or test'); assert.equal(C.pctNum('140'), null);
  console.log('CEP breadth', eb.breadth.map(b => b.brand.name + ' ' + b.n + '/' + b.N).join(', '));
  const md = C.lensMD(d.inv, d.sources, book, C.DEFAULTS);
  console.log('parity', md.parity.map(x => x.tag.id).join(','), '| own', md.own.map(x => x.tag.id + ' proved ' + x.proved + '/' + x.sub.n).join(','), '| rivals', md.rivals.map(x => x.tag.id + ':' + x.brandId).join(','));
  const ls = C.lensLS(d.inv, d.sources, book, C.DEFAULTS); ls.forEach(r => assert.equal(r.activation + r.brandLed + r.both + r.neither, r.N));
  console.log('mix', ls.map(r => r.brand.name + ' act' + r.activation + ' brand' + r.brandLed + ' both' + r.both + ' neither' + r.neither).join(' | '));
  const bs = C.lensBS(d.inv, d.sources, book, C.DEFAULTS); console.log('bs', bs.rows.map(r => r.p.id + ' ' + r.cells[0].n + '/' + r.cells[0].N).join(', '));
  const f = C.candidates(d.inv, d.sources, book); console.log('keys', f.map(x => x.key).join(' '));
  f.forEach(x => { const r = C.readings(x, d.inv); assert.ok(r && r.lenses.length === 4 && !/\{[STB]\}/.test(JSON.stringify(r))); });
});
