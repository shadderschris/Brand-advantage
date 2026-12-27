/* Brand Advantage analysis engine. Pure functions: no DOM, no network.
   Everything a report shows is computed here from saved source records. */
(function (root) {
'use strict';

var CODEBOOK_VERSION = '0.1';

var DIMS = {
  functional: 'Functional', emotional: 'Emotional and social', reputational: 'Reputational',
  behavioural: 'Behavioural', experiential: 'Experiential', commercial: 'Commercial',
  verbal: 'Verbal', visual: 'Visual', cep: 'Category entry points'
};

/* kind: objective = something is present; interpretive = a reading of tone or intent.
   on: which field the keyword rules read. Keyword rules are a first pass, never a verdict. */
var CODEBOOK = [
  { id: 'F.EFFICIENCY', name: 'Efficiency or automation claim', dim: 'functional', kind: 'objective', on: 'text',
    def: 'Says the product saves time, automates work or removes manual effort.',
    excl: 'Speed of the software itself with no saving for the user.',
    hints: ['automat', 'sav(e|es|ed|ing) (\\w+ ){0,2}(time|hours|days)', 'manual (work|effort|tasks|spreadsheets|processes)', 'efficien', 'streamlin', 'in minutes', 'in half the time', 'faster (close|planning|reporting|budget)'] },
  { id: 'F.ACCURACY', name: 'Accuracy or reliability claim', dim: 'functional', kind: 'objective', on: 'text',
    def: 'Says outputs are accurate, consistent or dependable.', excl: 'Security claims.',
    hints: ['accura', 'error[- ]free', 'fewer errors', 'single source of truth', 'one version of the', 'reliable (numbers|data|forecast)'] },
  { id: 'F.INTEGRATION', name: 'Integration claim', dim: 'functional', kind: 'objective', on: 'text',
    def: 'Says the product connects to other systems or data.', excl: '',
    hints: ['integrat', 'connects? (to|with)', '\\bERP\\b', 'plugs? into', 'works with your'] },
  { id: 'F.AI', name: 'AI or prediction claim', dim: 'functional', kind: 'objective', on: 'text',
    def: 'Names AI, machine learning or predictive capability as a benefit.', excl: '',
    hints: ['\\bAI\\b', 'machine learning', 'predictive', 'artificial intelligence'] },
  { id: 'F.SECURITY', name: 'Security or compliance cue', dim: 'functional', kind: 'objective', on: 'text',
    def: 'Names security, compliance, audit or certification.', excl: '',
    hints: ['secur', 'complian', 'SOC ?2', 'ISO ?27001', 'audit trail', 'encrypt'] },
  { id: 'F.SCALE', name: 'Scale or enterprise-readiness claim', dim: 'functional', kind: 'objective', on: 'text',
    def: 'Says the product suits large or complex organisations.', excl: '',
    hints: ['enterprise[- ](grade|scale|ready)', 'scal(e|es|able)\\b', 'global (teams|finance)', 'complex organisations', 'every entity'] },
  { id: 'E.REASSURANCE', name: 'Reassurance', dim: 'emotional', kind: 'interpretive', on: 'text',
    def: 'Offers calm, confidence or freedom from worry.', excl: 'Security certifications with no emotional framing.',
    hints: ['peace of mind', 'confiden(t|ce)', 'no surprises', 'without the worry', 'in safe hands', 'never on your own', 'sleep'] },
  { id: 'E.AMBITION', name: 'Professional ambition', dim: 'emotional', kind: 'interpretive', on: 'text',
    def: 'Appeals to the standing, influence or career of the buyer or their team.', excl: 'Company growth with no reference to the people.',
    hints: ['strategic (partner|seat|role|voice)', 'seat at the table', 'the room listens', 'career', 'influence', 'ambitio', 'proud', 'most valued team'] },
  { id: 'E.ENJOYMENT', name: 'Enjoyment or humour', dim: 'emotional', kind: 'interpretive', on: 'text',
    def: 'Uses wit, play or pleasure in use.', excl: '',
    hints: ['\\benjoy', 'delight', '\\bfun\\b', '\\bjoy\\b', 'actually like', 'look forward to'] },
  { id: 'E.BELONGING', name: 'Belonging or community', dim: 'emotional', kind: 'interpretive', on: 'text',
    def: 'Invites the buyer into a group of peers.', excl: 'Customer counts used only as proof (use B.SOCIALPROOF).',
    hints: ['community', 'peers', 'join (the|a|our)'] },
  { id: 'R.NAMED_CLIENT', name: 'Named customer', dim: 'reputational', kind: 'objective', on: 'text',
    def: 'Names a specific customer organisation.', excl: 'Unnamed "leading companies".',
    hints: ['[Tt]rusted by [A-Z]', '[Uu]sed by [A-Z]', 'customers (like|including)', 'case study'] },
  { id: 'R.TESTIMONIAL', name: 'Testimonial', dim: 'reputational', kind: 'objective', on: 'text',
    def: 'Quotes a customer in their own words.', excl: 'Paraphrased praise.',
    hints: ['["\\u201c][^"\\u201d]{20,}["\\u201d]', ', (CFO|FD|Finance Director|Head of [A-Z])'] },
  { id: 'R.STAT', name: 'Specific figure as proof', dim: 'reputational', kind: 'objective', on: 'text',
    def: 'Gives a number as evidence of a benefit.', excl: 'Prices and dates.',
    hints: ['\\d+ ?%', '\\b\\d+x\\b', '\\d+ (hours|days|weeks) (saved|faster|less|shorter|a month)'] },
  { id: 'R.INDEPENDENT', name: 'Independent evidence', dim: 'reputational', kind: 'objective', on: 'text',
    def: 'Cites an analyst, award, rating or certification from a third party.', excl: 'Self-declared leadership.',
    hints: ['analyst', '\\baward', 'independent(ly)?', 'rated \\d', 'certified', 'review site'] },
  { id: 'R.GUARANTEE', name: 'Guarantee or service level', dim: 'reputational', kind: 'objective', on: 'text',
    def: 'Commits to a guarantee, refund or service level.', excl: '',
    hints: ['guarantee', 'money[- ]back', '\\bSLA\\b'] },
  { id: 'B.RISK', name: 'Risk reduction', dim: 'behavioural', kind: 'interpretive', on: 'text',
    def: 'Addresses the risk of choosing, switching or getting it wrong.', excl: '',
    hints: ['\\brisk', 'no lock-in', 'cancel any ?time', '\\bpilot\\b', 'without disruption', 'safe choice'] },
  { id: 'B.EASE', name: 'Ease of adoption', dim: 'behavioural', kind: 'interpretive', on: 'text',
    def: 'Says getting started or switching is easy.', excl: '',
    hints: ['\\beasy\\b', '\\bsimple\\b', 'no code', 'up and running', 'live in (days|weeks)', 'no IT'] },
  { id: 'B.SOCIALPROOF', name: 'Social proof by numbers', dim: 'behavioural', kind: 'objective', on: 'text',
    def: 'Uses the number or type of existing customers as a reason to choose.', excl: 'A single named customer (use R.NAMED_CLIENT).',
    hints: ['\\d[\\d,]* (finance teams|companies|customers|businesses|organisations)', 'most popular', 'the choice of'] },
  { id: 'X.HUMAN', name: 'Visible human expertise or support', dim: 'experiential', kind: 'objective', on: 'text',
    def: 'Makes named people, specialists or human support part of the offer.', excl: 'Chatbots and help centres.',
    hints: ['specialist', '\\bexperts?\\b', 'named (contact|consultant|analyst|specialist)', 'real (person|people|human)', 'account manager', 'support team', 'picked up the phone', 'our people', 'someone who knows', 'stayed on the call', 'qualified accountant'] },
  { id: 'X.ONBOARDING', name: 'Implementation or onboarding', dim: 'experiential', kind: 'objective', on: 'text',
    def: 'Describes how the customer gets set up.', excl: '',
    hints: ['implementation', 'onboarding', 'go[- ]live', 'migration'] },
  { id: 'C.PRICE', name: 'Price framing', dim: 'commercial', kind: 'objective', on: 'text',
    def: 'Mentions price, cost or commercial terms.', excl: '',
    hints: ['pric(e|ing)', '\\u00a3\\d', 'per (user|seat|month)', '\\bfree\\b', 'cost of'] },
  { id: 'C.CTA_DEMO', name: 'Demo or trial call to action', dim: 'commercial', kind: 'objective', on: 'text',
    def: 'Asks the reader to book a demo, start a trial or similar.', excl: '',
    hints: ['book a demo', 'request a demo', 'free trial', 'see it in action', 'get a demo'] },
  { id: 'V.QUESTION', name: 'Question headline', dim: 'verbal', kind: 'objective', on: 'text',
    def: 'Opens with a question.', excl: '',
    hints: ['^[^.!?\\n]{8,140}\\?'] },
  { id: 'V.SUPERLATIVE', name: 'Superlative or leadership language', dim: 'verbal', kind: 'objective', on: 'text',
    def: 'Claims to be the best, leading or most advanced.', excl: 'Claims backed by a named third party in the same sentence.',
    hints: ['\\b(best|leading|#1|number one|world[- ]class|next[- ]generation)\\b', 'most (powerful|advanced|complete)'] },
  { id: 'VI.ILLUSTRATION', name: 'Illustration', dim: 'visual', kind: 'objective', on: 'visual',
    def: 'Uses drawn illustration as the main image.', excl: 'Icons inside product screenshots.',
    hints: ['illustrat', 'hand[- ]drawn', 'drawn character'] },
  { id: 'VI.PRODUCT_UI', name: 'Product interface shown', dim: 'visual', kind: 'objective', on: 'visual',
    def: 'Shows the product screen or a dashboard.', excl: '',
    hints: ['screenshot', 'dashboard', 'product (ui|screen|interface)', 'interface'] },
  { id: 'VI.PEOPLE', name: 'Photography of people', dim: 'visual', kind: 'objective', on: 'visual',
    def: 'Uses photographs of people.', excl: 'Illustrated people.',
    hints: ['photo(graph)?s? of', 'portrait', 'stock photo'] },
  { id: 'VI.BLUE', name: 'Blue-led palette', dim: 'visual', kind: 'objective', on: 'visual',
    def: 'Blue is the dominant colour.', excl: '',
    hints: ['\\bblue\\b', '\\bnavy\\b'] }
];

var DEFAULTS = {
  minAssets: 5,        // smallest denominator a prevalence finding may rest on
  minBrandAssets: 3,   // assets a brand needs before it counts in category presence
  sharedSubject: 0.4, sharedPresence: 0.6,
  rareMinN: 3, rarePresenceMax: 0.2,
  reviewShare: 0.3, reviewMinN: 3, expressedMax: 0.15,
  proofGap: 0.5,
  simThreshold: 0.3,   // lexical similarity above which a pair is shown as close
  nearDup: 0.8         // shingle overlap above which two assets are variants
};

var EXPRESSED = ['ad', 'web', 'social'];
var TYPES = { ad: 'Advertising', web: 'Website', social: 'Social', review: 'Review', guideline: 'Strategy or guidelines', press: 'Press', search: 'Search demand', other: 'Other' };

/* ---------- text ---------- */
var STOP = {};
('a an the and or of to in on for with is are be it its this that your you our we us as at by from than more most can will not no all any into out up so if when what how why who they their them i my me have has had do does was were been being about over just also every one get got').split(' ').forEach(function (w) { STOP[w] = 1; });

function norm(s) {
  return String(s || '').toLowerCase().replace(/[‘’]/g, "'").replace(/[^a-z0-9£%' ]+/g, ' ').replace(/\s+/g, ' ').trim();
}
function tokens(s) { return norm(s).split(' ').filter(function (w) { return w.length > 1 && !STOP[w]; }); }
function shingles(s, k) {
  k = k || 3; var t = norm(s).split(' '), out = {}, i, n = 0;
  for (i = 0; i <= t.length - k; i++) { out[t.slice(i, i + k).join(' ')] = 1; n++; }
  if (!n && t.length && t[0]) out[t.join(' ')] = 1;
  return out;
}
function jaccard(a, b) {
  var i = 0, na = 0, nb = 0, k;
  for (k in a) { na++; if (b[k]) i++; }
  for (k in b) nb++;
  var u = na + nb - i; return u ? i / u : 0;
}
function sentences(s) { return String(s || '').split(/(?<=[.!?])\s+|\n+/).map(function (x) { return x.trim(); }).filter(Boolean); }

async function sha256(input) {
  var buf = typeof input === 'string' ? new TextEncoder().encode(input) : input;
  var d = await crypto.subtle.digest('SHA-256', buf);
  return Array.prototype.map.call(new Uint8Array(d), function (b) { return b.toString(16).padStart(2, '0'); }).join('');
}
/* The hash that decides exact duplicates: normalised words plus the visual note. */
function contentKey(s) { return norm(s.text) + '|' + norm(s.visual) + '|' + (s.imageHash || ''); }

/* ---------- deduplication ---------- */
function usable(s) { return s.parse === 'ok' && !s.excluded; }
function dedup(sources, cfg) {
  cfg = cfg || DEFAULTS;
  var list = sources.slice().sort(function (a, b) { return a.id < b.id ? -1 : 1; });
  var seen = {}, kept = {};
  list.forEach(function (s) { s.dupOf = null; s.variantOf = null; });
  list.forEach(function (s) {
    if (!usable(s) || !s.hash) return;
    var g = s.brandId + '|' + s.type, k = g + '|' + s.hash;
    if (seen[k]) { s.dupOf = seen[k]; return; }
    seen[k] = s.id;
    if (s.text && norm(s.text).split(' ').length >= 6) {
      var sh = shingles(s.text), arr = kept[g] || (kept[g] = []);
      for (var i = 0; i < arr.length; i++) {
        if (jaccard(sh, arr[i].sh) >= cfg.nearDup) { s.variantOf = arr[i].id; return; }
      }
      arr.push({ id: s.id, sh: sh });
    }
  });
  return list;
}
function unique(s) { return usable(s) && !s.dupOf && !s.variantOf; }
function coded(s) { return !!(s.coded && s.coded.version); }
function hasMedium(s, on) { return on === 'visual' ? !!(s.visual || s.image) : !!s.text; }
function tagsOf(s) {
  var out = {};
  (s.obs || []).forEach(function (o) { if (o.status !== 'rejected') out[o.tag] = 1; });
  return out;
}

/* ---------- keyword-rule coder (first pass, labelled as such) ---------- */
function ruleCode(s, book) {
  var out = [];
  (book || CODEBOOK).forEach(function (t) {
    if (!t.hints || !t.hints.length) return;
    var field = t.on === 'visual' ? s.visual : s.text;
    if (!field) return;
    var parts = t.on === 'visual' ? [field] : sentences(field);
    for (var h = 0; h < t.hints.length; h++) {
      var re; try { re = new RegExp(t.hints[h], /[A-Z]/.test(t.hints[h].replace(/\\[A-Za-z]/g, '')) ? '' : 'i'); } catch (e) { continue; }
      for (var p = 0; p < parts.length; p++) {
        if (t.id === 'V.QUESTION' && p > 0) break;
        if (re.test(parts[p])) {
          out.push({ tag: t.id, excerpt: parts[p].slice(0, 240), method: 'rule', confidence: 'low', status: 'auto' });
          return;
        }
      }
    }
  });
  return out;
}

/* ---------- validation of anything a model returns ---------- */
function squash(s) { return String(s || '').replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, ' ').trim().toLowerCase(); }
/* Keeps only observations whose tag exists and whose excerpt is really in the source. */
function validateObservations(raw, s, book) {
  var ids = {}; (book || CODEBOOK).forEach(function (t) { ids[t.id] = t; });
  var ok = [], rejected = [], seen = {};
  if (!Array.isArray(raw)) return { ok: ok, rejected: [{ reason: 'Reply was not a list' }] };
  var text = squash(s.text), vis = squash(s.visual);
  raw.forEach(function (r) {
    if (!r || typeof r !== 'object') { rejected.push({ reason: 'Not an object' }); return; }
    var t = ids[String(r.tag)];
    if (!t) { rejected.push({ tag: String(r.tag).slice(0, 40), reason: 'Tag is not in the codebook' }); return; }
    if (seen[t.id]) return;
    var ex = String(r.excerpt || '').trim();
    if (t.on === 'text') {
      if (ex.length < 3 || text.indexOf(squash(ex)) < 0) { rejected.push({ tag: t.id, reason: 'Excerpt is not in the source text' }); return; }
    } else if (!s.image && (ex.length < 3 || vis.indexOf(squash(ex)) < 0)) { rejected.push({ tag: t.id, reason: 'Excerpt is not in the visual note' }); return; }
    var c = ['low', 'medium', 'high'].indexOf(r.confidence) >= 0 ? r.confidence : 'low';
    seen[t.id] = 1;
    ok.push({ tag: t.id, excerpt: ex.slice(0, 240), method: 'claude', confidence: c, status: 'auto' });
  });
  return { ok: ok, rejected: rejected };
}
/* Any ID a model cites must exist. Returns the ones that do not. */
function unknownRefs(cited, known) {
  var k = {}; known.forEach(function (x) { k[x] = 1; });
  return (cited || []).filter(function (x) { return !k[x]; });
}

/* ---------- metrics: always numerator, denominator and scope ---------- */
function pool(sources, f) {
  return sources.filter(function (s) {
    return unique(s) && coded(s) && (!f.brandId || s.brandId === f.brandId) && (!f.types || f.types.indexOf(s.type) >= 0) && (!f.on || hasMedium(s, f.on));
  });
}
function prevalence(sources, tag, f) {
  var on = tag.on || 'text', p = pool(sources, { brandId: f.brandId, types: f.types, on: on });
  var hit = p.filter(function (s) { return tagsOf(s)[tag.id]; });
  return { n: hit.length, N: p.length, ids: hit.map(function (s) { return s.id; }) };
}
function presence(sources, tag, brandIds, types, cfg) {
  cfg = cfg || DEFAULTS; var using = [], without = [], thin = [];
  brandIds.forEach(function (b) {
    var pv = prevalence(sources, tag, { brandId: b, types: types });
    if (pv.N < cfg.minBrandAssets) thin.push(b); else if (pv.n > 0) using.push(b); else without.push(b);
  });
  return { n: using.length, N: using.length + without.length, using: using, without: without, thin: thin };
}
function share(m) { return m.N ? m.n / m.N : null; }
function pct(x) { return x == null ? 'n/a' : Math.round(x * 100) + '%'; }

/* ---------- lexical resemblance (TF-IDF cosine over words and word pairs) ---------- */
function vectorise(docs) {
  var df = {}, raw = docs.map(function (d) {
    var t = tokens(d.text), tf = {}, i;
    for (i = 0; i < t.length; i++) { tf[t[i]] = (tf[t[i]] || 0) + 1; if (i < t.length - 1) { var bg = t[i] + ' ' + t[i + 1]; tf[bg] = (tf[bg] || 0) + 1; } }
    for (var k in tf) df[k] = (df[k] || 0) + 1;
    return tf;
  });
  var N = docs.length;
  return raw.map(function (tf) {
    var v = {}, sum = 0, k;
    for (k in tf) { var w = Math.log(1 + tf[k]) * (Math.log((N + 1) / (df[k] + 1)) + 1); v[k] = w; sum += w * w; }
    sum = Math.sqrt(sum) || 1; for (k in v) v[k] /= sum;
    return v;
  });
}
function cosine(a, b) { var s = 0; for (var k in a) if (b[k]) s += a[k] * b[k]; return s; }
function sharedTerms(a, b, n) {
  var out = []; for (var k in a) if (b[k]) out.push([k, a[k] * b[k]]);
  out.sort(function (x, y) { return y[1] - x[1]; });
  var words = [], used = {};
  out.forEach(function (o) { if (words.length < (n || 6) && !used[o[0]]) { words.push(o[0]); o[0].split(' ').forEach(function (w) { used[w] = 1; }); } });
  return words;
}
function median(a) { if (!a.length) return null; var s = a.slice().sort(function (x, y) { return x - y; }), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; }

function resemblance(sources, brandIds, types) {
  var docs = sources.filter(function (s) { return unique(s) && s.text && brandIds.indexOf(s.brandId) >= 0 && (!types || types.indexOf(s.type) >= 0) && tokens(s.text).length >= 4; });
  var vec = vectorise(docs), by = {}, pairs = [], matrix = {};
  docs.forEach(function (d, i) { (by[d.brandId] = by[d.brandId] || []).push(i); });
  brandIds.forEach(function (a) {
    matrix[a] = {};
    brandIds.forEach(function (b) {
      if (a === b || !by[a] || !by[b]) return;
      var best = by[a].map(function (i) {
        var top = -1, tj = -1;
        by[b].forEach(function (j) { var c = cosine(vec[i], vec[j]); if (c > top) { top = c; tj = j; } });
        if (a < b) pairs.push({ a: docs[i].id, b: docs[tj].id, brandA: a, brandB: b, sim: top, terms: sharedTerms(vec[i], vec[tj]) });
        return top;
      });
      matrix[a][b] = { median: median(best), n: best.length, m: by[b].length };
    });
  });
  var seen = {};
  pairs = pairs.sort(function (x, y) { return y.sim - x.sim; }).filter(function (p) { var k = p.a + '|' + p.b; if (seen[k]) return false; seen[k] = 1; return true; });
  return { matrix: matrix, pairs: pairs, counts: Object.keys(by).reduce(function (o, k) { o[k] = by[k].length; return o; }, {}), docs: docs.length };
}

/* ---------- coverage manifest ---------- */
function manifest(brands, sources) {
  return brands.map(function (b) {
    var row = { brand: b, cells: {}, total: 0, unique: 0, failed: 0, dup: 0, uncoded: 0 };
    sources.forEach(function (s) {
      if (s.brandId !== b.id) return;
      var c = row.cells[s.type] || (row.cells[s.type] = { all: 0, unique: 0 });
      c.all++; row.total++;
      if (s.parse !== 'ok') row.failed++;
      else if (s.dupOf || s.variantOf) row.dup++;
      else if (!s.excluded) { c.unique++; row.unique++; if (!coded(s)) row.uncoded++; }
    });
    return row;
  });
}

/* ---------- candidate findings: observations with their arithmetic, no verdicts ---------- */
/* ---------- advantage: what a finding could mean for the brand ---------- */
var ADVANTAGE = {
  own: { label: 'Own it', text: 'Something the brand does that rivals rarely do, or that customers credit more than the brand says. This is where an advantage is most likely to sit.' },
  protect: { label: 'Protect it', text: 'Shared with rivals, so it cannot carry an advantage alone. It keeps the brand in the category conversation, and it becomes a risk only if nothing else sets the brand apart.' },
  fix: { label: 'Fix it', text: 'The intent or the promise is there, but the evidence does not back it up. Closing the gap strengthens whatever advantage sits beside it.' },
  watch: { label: 'Watch for confusion', text: 'Close enough to a rival that buyers may struggle to tell the two apart. Check the matched pairs before deciding anything.' },
  other: { label: 'Your observation', text: 'Added by you, so the engine rules did not place it. Decide what it means for the advantage.' }
};
var ADV_BY_KEY = { shared: 'protect', rare: 'own', gap: 'own', drift: 'fix', proof: 'fix', near: 'watch' };
function advantageOf(f) { var p = String((f && f.key) || '').split(':')[0]; return ADV_BY_KEY[p] || 'other'; }

function candidates(inv, sources, book, cfg) {
  cfg = Object.assign({}, DEFAULTS, cfg || {}); book = book || CODEBOOK;
  var subject = inv.brands.filter(function (b) { return b.role === 'subject'; })[0];
  if (!subject) return [];
  var comp = inv.brands.filter(function (b) { return b.role === 'direct' && b.approved !== false; }).map(function (b) { return b.id; });
  var name = function (id) { var b = inv.brands.filter(function (x) { return x.id === id; })[0]; return b ? b.name : id; };
  var out = [], S = subject.name;
  var frac = function (m) { return m.n + ' of ' + m.N; };

  book.forEach(function (t) {
    var sub = prevalence(sources, t, { brandId: subject.id, types: EXPRESSED });
    var pres = presence(sources, t, comp, EXPRESSED, cfg);
    var metrics = [
      { label: 'Theme prevalence, ' + S, n: sub.n, N: sub.N, scope: 'Unique coded advertising, website and social assets' },
      { label: 'Category presence, direct competitors', n: pres.n, N: pres.N, scope: 'Brands with at least ' + cfg.minBrandAssets + ' comparable assets' + (pres.thin.length ? '; ' + pres.thin.map(name).join(', ') + ' left out for thin evidence' : '') }
    ];
    if (['functional', 'emotional', 'behavioural', 'verbal', 'commercial'].indexOf(t.dim) >= 0 &&
        sub.N >= cfg.minAssets && share(sub) >= cfg.sharedSubject && pres.N >= 2 && share(pres) >= cfg.sharedPresence) {
      out.push({ key: 'shared:' + t.id, engine: 'Competitive resemblance', tag: t.id,
        title: t.name + ' is a category convention in this sample',
        observation: frac(sub) + ' ' + S + ' assets carry "' + t.name + '". ' + frac(pres) + ' direct competitors with usable evidence do the same (' + pres.using.map(name).join(', ') + ').',
        question: 'Is this a cue buyers need in order to take any supplier seriously, or a place where ' + S + ' sounds like everyone else? What evidence would justify changing it?',
        caveats: ['A shared code is not a weakness in itself. Some shared cues help buyers understand the category.', 'Counts are unique assets in the sample, not media weight.'],
        metrics: metrics, evidence: sub.ids.slice(0, 6) });
    }
    if (sub.n >= cfg.rareMinN && pres.N >= 2 && share(pres) <= cfg.rarePresenceMax) {
      var minority = share(sub) < 0.3;
      out.push({ key: 'rare:' + t.id, engine: 'Asset investment', tag: t.id,
        title: t.name + ' is relatively rare among direct competitors' + (minority ? ' and little used' : ''),
        observation: frac(sub) + ' ' + S + ' assets carry "' + t.name + '". ' + frac(pres) + ' direct competitors with usable evidence use a matching code.',
        question: minority ? 'Is this an asset worth using more consistently, and would buyers attribute it to ' + S + '?' : 'Do buyers already link this to ' + S + ', and is it protected well enough?',
        caveats: ['Observed rarity in a sample of communications. It is not a measure of what buyers remember; attribution needs testing with real category buyers.'],
        metrics: metrics.concat([{ label: 'Observed category rarity', n: pres.N - pres.n, N: pres.N, scope: '1 minus category presence' }]), evidence: sub.ids.slice(0, 6) });
    }
    var rv = prevalence(sources, t, { brandId: subject.id, types: ['review'] });
    if (rv.N >= cfg.minAssets && rv.n >= cfg.reviewMinN && share(rv) >= cfg.reviewShare && sub.N >= cfg.minAssets && share(sub) <= cfg.expressedMax) {
      var revs = pool(sources, { brandId: subject.id, types: ['review'], on: 'text' });
      var pos = revs.filter(function (s) { return s.sentiment === 'positive'; }).length, neg = revs.filter(function (s) { return s.sentiment === 'negative'; }).length;
      out.push({ key: 'gap:' + t.id, engine: 'Unrealised potential', tag: t.id,
        title: 'Customers mention "' + t.name + '" far more than ' + S + ' does',
        observation: frac(rv) + ' sampled reviews of ' + S + ' carry "' + t.name + '". Only ' + frac(sub) + ' of its own assets do.',
        question: 'Could this be a more credible basis for preference than what ' + S + ' currently leads with?',
        caveats: ['Reviews are self-selected and are not a survey. ' + pos + ' of ' + revs.length + ' sampled reviews are marked positive and ' + neg + ' negative' + (neg === 0 ? ', so the sample cannot show where this experience falls short.' : '.'), 'A theme in reviews suggests a territory to explore. It does not prove the wider market values it.'],
        metrics: [{ label: 'Theme prevalence in reviews, ' + S, n: rv.n, N: rv.N, scope: 'Unique coded reviews in the sample' }, metrics[0]],
        evidence: rv.ids.slice(0, 4).concat(sub.ids.slice(0, 2)) });
    }
    var gl = prevalence(sources, t, { brandId: subject.id, types: ['guideline'] });
    if (gl.n >= 1 && sub.N >= cfg.minAssets && share(sub) <= cfg.expressedMax) {
      out.push({ key: 'drift:' + t.id, engine: 'Coherence', tag: t.id,
        title: '"' + t.name + '" is intended but rarely expressed',
        observation: t.name + ' appears in ' + frac(gl) + ' strategy or guideline documents supplied for ' + S + '. It appears in ' + frac(sub) + ' assets in market.',
        question: 'Is this a deliberate choice by channel or market, or has execution drifted from the strategy?',
        caveats: ['Guidelines describe intent. They are not evidence that an asset or association exists in buyers’ minds.'],
        metrics: [{ label: 'In intended-brand documents', n: gl.n, N: gl.N, scope: 'Unique coded strategy or guideline sources' }, metrics[0]],
        evidence: gl.ids.slice(0, 2).concat(sub.ids.slice(0, 4)) });
    }
  });

  /* promise to proof */
  var exp = pool(sources, { brandId: subject.id, types: EXPRESSED, on: 'text' });
  var isDim = function (s, dim) { var tg = tagsOf(s); return book.some(function (t) { return t.dim === dim && tg[t.id]; }); };
  var claims = exp.filter(function (s) { return isDim(s, 'functional'); });
  var bare = claims.filter(function (s) { return !isDim(s, 'reputational'); });
  if (claims.length >= cfg.minAssets && bare.length / claims.length >= cfg.proofGap) {
    out.push({ key: 'proof:functional', engine: 'Promise to proof',
      title: 'Most functional claims appear without proof alongside them',
      observation: bare.length + ' of ' + claims.length + ' ' + S + ' assets that make a functional claim carry no named customer, testimonial, figure, independent evidence or guarantee in the same asset.',
      question: 'Which of these promises matter most to the decision, and where does the strongest proof already exist?',
      caveats: ['Unsupported in this sample does not mean untrue. Proof may sit elsewhere, for example on a page that was not collected.'],
      metrics: [{ label: 'Claim assets with no proof in the same asset', n: bare.length, N: claims.length, scope: 'Unique coded ' + S + ' assets with at least one functional tag' }],
      evidence: bare.slice(0, 6).map(function (s) { return s.id; }) });
  }

  /* nearest verbal neighbour */
  var res = resemblance(sources, [subject.id].concat(comp), EXPRESSED);
  var row = res.matrix[subject.id] || {}, best = null;
  Object.keys(row).forEach(function (b) { if (row[b].n >= cfg.minAssets && row[b].m >= cfg.minBrandAssets && (!best || row[b].median > row[best].median)) best = b; });
  if (best) {
    var close = res.pairs.filter(function (p) { return (p.brandA === subject.id && p.brandB === best) || (p.brandB === subject.id && p.brandA === best); });
    var above = close.filter(function (p) { return p.sim >= cfg.simThreshold; });
    out.push({ key: 'near:' + best, engine: 'Competitive resemblance',
      title: row[best].median >= cfg.simThreshold ? name(best) + ' reads close to ' + S + ' in this sample' : name(best) + ' is the nearest verbal neighbour, though not a close one',
      observation: 'Across ' + row[best].n + ' ' + S + ' assets, the median similarity to the nearest ' + name(best) + ' asset is ' + row[best].median.toFixed(2) + ' on a 0 to 1 lexical scale. ' + above.length + ' matched pairs sit at or above the working threshold of ' + cfg.simThreshold.toFixed(2) + '.',
      question: 'Read the matched pairs side by side. Could either line belong to the other brand?',
      caveats: ['Lexical similarity (shared words and word pairs, TF-IDF cosine). It is not a probability that buyers confuse the brands.', 'The threshold is a working default and has not been calibrated against strategist-labelled pairs.'],
      metrics: [{ label: 'Median nearest-neighbour similarity', value: row[best].median.toFixed(2), n: row[best].n, N: row[best].n, scope: S + ' assets compared with ' + row[best].m + ' ' + name(best) + ' assets, advertising, website and social text' }],
      evidence: close.slice(0, 3).reduce(function (a, p) { return a.concat([p.a, p.b]); }, []) });
  }
  out.forEach(function (f) { f.sig = JSON.stringify(f.metrics.map(function (m) { return [m.n, m.N, m.value]; })); });
  return out;
}

/* ---------- framework lenses: several schools, none of them the house view ---------- */
var LENSES = [
  { id: 'eb', name: 'Distinctiveness', after: 'After Byron Sharp, How Brands Grow (2010), and Jenni Romaniuk, Building Distinctive Brand Assets (2018), Ehrenberg-Bass Institute.',
    holds: 'Brands grow mainly by reaching more buyers and by being easy to notice and recall in buying situations. Build a few assets that are famous and unique to the brand, use them consistently, and link the brand to many category entry points. Perceived differentiation matters much less than marketers assume.',
    contested: 'Critics, including Kantar’s brand equity researchers, argue that perceived meaningful difference still supports preference and pricing power, and that much of the evidence comes from frequently bought consumer categories.',
    needs: 'Fame and uniqueness come from unprompted research with category buyers, and so does mental availability. From communications alone Brand Advantage can only show what brands put into the market.' },
  { id: 'md', name: 'Meaningful difference', after: 'After Michael Porter, Competitive Advantage (1985), Al Ries and Jack Trout, Positioning (1981), and Kantar’s work on meaningful difference.',
    holds: 'Brands are chosen, and can charge more, when they offer something relevant that competitors do not, and buyers believe it.',
    contested: 'Ehrenberg-Bass research reports that buyers rarely see competing brands as different, and that users of rival brands describe them in similar terms. On that view difference is weak and hard to sustain.',
    needs: 'Whether a difference is meaningful is a question for buyers. Brand Advantage shows only what is claimed and whether proof sits beside it.' },
  { id: 'bs', name: 'Behavioural science', after: 'After Daniel Kahneman, Thinking, Fast and Slow (2011), Richard Thaler and Cass Sunstein, Nudge (2008), and Robert Cialdini, Influence (1984).',
    holds: 'Choices are shaped by context and mental shortcuts as much as by deliberate comparison: what others do, who vouches for it, how risky it feels and how easy it is.',
    contested: 'Many effects depend heavily on context, some well-known findings have not replicated, and an effect in an experiment is no guarantee of an effect in a market.',
    needs: 'Which principles the work uses can be counted. Whether they change behaviour needs a test with real buyers.' },
  { id: 'ls', name: 'Long and short', after: 'After Les Binet and Peter Field, The Long and the Short of It (IPA, 2013) and The 5 Principles of Growth in B2B Marketing (LinkedIn B2B Institute, 2019).',
    holds: 'Growth needs both long-term brand building, which is broad and emotional, and short-term activation, which is targeted and rational. Their analysis put the most effective budget balance at about 60% brand to 40% activation on average, and about 46% to 54% in B2B.',
    contested: 'The evidence comes from campaigns entered for effectiveness awards, which are not a random sample, and the right balance varies by category, brand size and price.',
    needs: 'Their finding is about budgets. Brand Advantage counts messages and has no spend data, so the mix below describes the work and cannot be read against those ratios.' }
];
var PRINCIPLES = [
  { id: 'social', name: 'Social proof', after: 'Cialdini', tags: ['B.SOCIALPROOF', 'R.TESTIMONIAL', 'R.NAMED_CLIENT'] },
  { id: 'authority', name: 'Authority', after: 'Cialdini', tags: ['R.INDEPENDENT', 'X.HUMAN'] },
  { id: 'risk', name: 'Loss and risk aversion', after: 'Kahneman and Tversky', tags: ['B.RISK', 'R.GUARANTEE', 'E.REASSURANCE'] },
  { id: 'ease', name: 'Ease', after: 'Thaler and Sunstein', tags: ['B.EASE', 'X.ONBOARDING'] },
  { id: 'affect', name: 'Feeling', after: 'Kahneman', tags: ['E.ENJOYMENT', 'E.AMBITION', 'E.BELONGING'] },
  { id: 'anchor', name: 'Price framing', after: 'Kahneman and Tversky', tags: ['C.PRICE'] }
];
var READINGS = {
  shared: { eb: 'Expected. Competing brands tend to be seen in much the same way, so sharing a category claim does little harm. What matters is whether these assets are unmistakably {S}’s when the name is covered.', md: 'A claim every rival makes gives buyers no reason to prefer {S} or to pay more for it. Look for something relevant that only {S} can say and prove.', bs: 'Familiar claims are easy to process and believe. When every option says the same thing, buyers fall back on price, the incumbent or whoever feels safest.', ls: 'This is a rational product message. It suits activation for buyers already in the market, and is unlikely to build memory among those who are not buying yet.', split: 'Distinctiveness says keep the claim and fix the branding. Differentiation says change the claim.' },
  rare: { eb: 'A candidate distinctive asset. Rarity in the category is a precondition; the test is fame and uniqueness among category buyers, which only research can show. If it passes, use it everywhere and consistently.', md: 'Being unusual is only worth something if it stands for a benefit buyers care about. Ask what "{T}" tells them about choosing {S}.', bs: 'Consistent, distinctive cues are recognised faster, and what is easy to recognise tends to be trusted and chosen more readily.', ls: 'Assets like this earn their value over years of consistent use in brand-building work. Occasional use wastes the effect.', split: 'Distinctiveness holds that the asset needs no meaning, only consistent use. Differentiation holds that it should carry a reason to choose.' },
  gap: { eb: 'What existing customers praise is not what makes most buyers notice or recall a brand. Treat it as a possible message, and ask which buying situations it could link {S} to.', md: 'The strongest kind of lead: something customers value, which {S} delivers and rivals do not claim. It may be the meaningful difference.', bs: 'Praise in customers’ own words is social proof, and reassurance from people lowers the perceived risk of a large purchase.', ls: 'A human story of this kind could carry emotional brand-building work, which rational advertising lacks.', split: 'Differentiation would build the positioning on this. Distinctiveness would warn that reviews come from existing customers, who are not the buyers growth depends on.' },
  drift: { eb: 'Inconsistency is the main way distinctive assets fail. If the strategy names it, it should be in nearly everything.', md: 'A difference that is promised internally and absent in market is one buyers cannot perceive.', bs: 'Repetition builds familiarity. Intermittent use gives buyers little to learn.', ls: 'Long-term effects depend on sustained, consistent exposure.', split: 'The schools broadly agree here. The open question is whether the strategy or the execution is right.' },
  proof: { eb: 'Proof matters less than being noticed and recalled. Most buyers will not process the detail of a claim.', md: 'An unproven difference is only an assertion. Pair each important promise with its strongest evidence.', bs: 'Specific, verifiable proof and independent authority make claims more believable, especially where a wrong choice is costly.', ls: 'Proof belongs mostly in activation, close to the decision. Brand-building work can carry less of it.', split: 'The schools differ on how much buyers attend to proof at all, and so on how much space to give it.' },
  near: { eb: 'The danger is misattribution: advertising that buyers credit to {B}. Check whether {S}’s branding is prominent and distinctive in these assets.', md: 'Interchangeable language signals an interchangeable offer, which invites comparison on price.', bs: 'When two options seem the same, buyers tend to stay with the default or with whichever comes to mind first.', ls: 'Similar activation messages are common in any category. It matters more if the brand-building work is interchangeable too.', split: 'Distinctiveness would change how the work looks and sounds. Differentiation would change what it says.' }
};
function pctNum(v) { if (v === '' || v == null) return null; var n = parseFloat(v); return isFinite(n) && n >= 0 && n <= 100 ? n : null; }
/* Quadrant names are those of the Ehrenberg-Bass Distinctive Asset Grid; 50% is the conventional midpoint. */
function quadrant(fame, uniq) { if (fame == null || uniq == null) return null; return fame >= 50 && uniq >= 50 ? 'Use or lose' : uniq >= 50 ? 'Investment potential' : fame >= 50 ? 'Avoid solo use' : 'Ignore or test'; }
function lensParts(inv) { var s = inv.brands.filter(function (b) { return b.role === 'subject'; })[0]; return { sub: s, comp: inv.brands.filter(function (b) { return b.role === 'direct' && b.approved !== false; }) }; }
function lensEB(inv, sources, book, cfg) {
  var P = lensParts(inv), compIds = P.comp.map(function (b) { return b.id; }), tag = function (id) { return book.filter(function (t) { return t.id === id; })[0]; };
  var assets = (inv.assets || []).map(function (a) {
    var t = tag(a.tagId), use = t ? prevalence(sources, t, { brandId: P.sub.id, types: EXPRESSED }) : { n: 0, N: 0, ids: [] }, pres = t ? presence(sources, t, compIds, EXPRESSED, cfg) : { n: 0, N: 0, using: [] };
    var fame = pctNum(a.fame), uniq = pctNum(a.uniq);
    return { asset: a, use: use, pres: pres, fame: fame, uniq: uniq, quadrant: quadrant(fame, uniq), adoption: use.N ? 100 * use.n / use.N : null, rarity: pres.N ? 100 * (1 - pres.n / pres.N) : null };
  });
  var ceps = book.filter(function (t) { return t.dim === 'cep'; }), brands = [P.sub].concat(P.comp);
  var rows = ceps.map(function (t) { return { tag: t, cells: brands.map(function (b) { return prevalence(sources, t, { brandId: b.id, types: EXPRESSED }); }) }; });
  var breadth = brands.map(function (b, k) { var N = rows.length ? rows[0].cells[k].N : 0; return { brand: b, n: rows.filter(function (r) { return r.cells[k].n > 0; }).length, N: ceps.length, thin: N < cfg.minBrandAssets }; });
  return { assets: assets, ceps: rows, breadth: breadth, brands: brands };
}
function lensMD(inv, sources, book, cfg) {
  var P = lensParts(inv), compIds = P.comp.map(function (b) { return b.id; }), parity = [], own = [], rivals = [];
  var hasProof = function (s) { var tg = tagsOf(s); return book.some(function (t) { return t.dim === 'reputational' && tg[t.id]; }); };
  book.forEach(function (t) {
    if (['functional', 'emotional', 'experiential', 'behavioural'].indexOf(t.dim) < 0) return;
    var sub = prevalence(sources, t, { brandId: P.sub.id, types: EXPRESSED }), pres = presence(sources, t, compIds, EXPRESSED, cfg);
    if (pres.N < 2) return;
    if (sub.n >= 2 && share(pres) >= cfg.sharedPresence) parity.push({ tag: t, sub: sub, pres: pres });
    else if (sub.n >= 2 && share(pres) <= cfg.rarePresenceMax) { var proved = sub.ids.filter(function (id) { var s = sources.filter(function (x) { return x.id === id; })[0]; return s && hasProof(s); }).length; own.push({ tag: t, sub: sub, pres: pres, proved: proved }); }
    else if (sub.n === 0 && pres.n === 1) { var m = prevalence(sources, t, { brandId: pres.using[0], types: EXPRESSED }); if (m.n >= 2) rivals.push({ tag: t, brandId: pres.using[0], m: m }); }
  });
  return { parity: parity, own: own, rivals: rivals };
}
function lensBS(inv, sources, book, cfg) {
  var P = lensParts(inv), brands = [P.sub].concat(P.comp);
  return { brands: brands, rows: PRINCIPLES.map(function (p) {
    return { p: p, cells: brands.map(function (b) { var pl = pool(sources, { brandId: b.id, types: EXPRESSED, on: 'text' }), hit = pl.filter(function (s) { var tg = tagsOf(s); return p.tags.some(function (id) { return tg[id]; }); }); return { n: hit.length, N: pl.length, ids: hit.map(function (s) { return s.id; }) }; }) };
  }) };
}
function lensLS(inv, sources, book, cfg) {
  var P = lensParts(inv), brands = [P.sub].concat(P.comp);
  return brands.map(function (b) {
    var pl = pool(sources, { brandId: b.id, types: EXPRESSED, on: 'text' }), r = { brand: b, N: pl.length, activation: 0, brandLed: 0, both: 0, neither: 0 };
    pl.forEach(function (s) { var tg = tagsOf(s), act = tg['C.CTA_DEMO'] || tg['C.PRICE'], emo = book.some(function (t) { return t.dim === 'emotional' && tg[t.id]; }); if (act && emo) r.both++; else if (act) r.activation++; else if (emo) r.brandLed++; else r.neither++; });
    return r;
  });
}
function readings(f, inv) {
  var type = String(f.key || '').split(':')[0], R = READINGS[type]; if (!R) return null;
  var P = lensParts(inv), t = CODEBOOK.concat(inv.customTags || []).filter(function (x) { return x.id === f.tag; })[0], nb = inv.brands.filter(function (b) { return b.id === String(f.key).split(':')[1]; })[0];
  var fill = function (s) { return s.replace(/\{S\}/g, P.sub.name).replace(/\{T\}/g, t ? t.name : 'this').replace(/\{B\}/g, nb ? nb.name : 'a competitor'); };
  return { lenses: LENSES.map(function (l) { return { id: l.id, name: l.name, text: fill(R[l.id]) }; }), split: fill(R.split) };
}

/* ---------- market signals: search demand, reviews by brand, press. Sums and counts only. ---------- */
function signals(inv, sources, book) {
  book = book || CODEBOOK;
  var brands = inv.brands.filter(function (b) { return b.role === 'subject' || (b.role === 'direct' && b.approved !== false); });
  var live = sources.filter(function (s) { return unique(s); }), count = function (list) { var o = {}; list.forEach(function (s) { var t = tagsOf(s); for (var k in t) o[k] = (o[k] || 0) + 1; }); return o; };
  var srch = live.filter(function (s) { return s.type === 'search' && Number(s.volume) > 0; }), vol = function (list) { return list.reduce(function (a, s) { return a + Number(s.volume); }, 0); };
  var sb = brands.map(function (b) { var l = srch.filter(function (s) { return s.brandId === b.id; }); return { brand: b, vol: vol(l), terms: l.length, ids: l.map(function (s) { return s.id; }) }; });
  var cat = srch.filter(function (s) { return !s.brandId; }).sort(function (a, b) { return b.volume - a.volume; });
  var topics = book.map(function (t) { var l = cat.filter(function (s) { return tagsOf(s)[t.id]; }); return { tag: t, vol: vol(l), terms: l.length }; }).filter(function (x) { return x.vol > 0; }).sort(function (a, b) { return b.vol - a.vol; });
  var by = function (type) { return brands.map(function (b) { var l = live.filter(function (s) { return s.type === type && s.brandId === b.id && coded(s); }), neg = l.filter(function (s) { return s.sentiment === 'negative'; });
    return { brand: b, N: l.length, pos: l.filter(function (s) { return s.sentiment === 'positive'; }).length, neg: neg.length, tags: count(l), negTags: count(neg), ids: l.map(function (s) { return s.id; }) }; }); };
  var rev = by('review'), press = by('press');
  return { search: { brands: sb, total: vol(srch.filter(function (s) { return s.brandId; })), cat: cat, catTotal: vol(cat), topics: topics }, reviews: rev, press: press,
    has: { search: srch.length > 0, reviews: rev.some(function (r) { return r.N; }), press: press.some(function (r) { return r.N; }) } };
}

var api = {
  signals: signals,
  LENSES: LENSES, PRINCIPLES: PRINCIPLES, quadrant: quadrant, pctNum: pctNum, lensEB: lensEB, lensMD: lensMD, lensBS: lensBS, lensLS: lensLS, readings: readings,
  CODEBOOK_VERSION: CODEBOOK_VERSION, CODEBOOK: CODEBOOK, DIMS: DIMS, DEFAULTS: DEFAULTS, EXPRESSED: EXPRESSED, TYPES: TYPES,
  norm: norm, tokens: tokens, shingles: shingles, jaccard: jaccard, sentences: sentences, sha256: sha256, contentKey: contentKey,
  dedup: dedup, usable: usable, unique: unique, coded: coded, tagsOf: tagsOf, ruleCode: ruleCode,
  validateObservations: validateObservations, unknownRefs: unknownRefs,
  pool: pool, prevalence: prevalence, presence: presence, share: share, pct: pct,
  resemblance: resemblance, manifest: manifest, candidates: candidates, median: median, ADVANTAGE: ADVANTAGE, advantageOf: advantageOf
};
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.BA = api;
})(typeof window !== 'undefined' ? window : globalThis);
