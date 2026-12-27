/* ---------- journey: five stages, one next step ---------- */
var STEPS = [['brief', 'Brief'], ['evidence', 'Evidence'], ['compare', 'Compare'], ['findings', 'Findings'], ['plan', 'Plan']];
var STEP_HELP = { brief: 'The decision and who you are compared with', evidence: 'Collect it, code it, check what is missing', compare: 'See how the category looks and sounds', findings: 'Decide what the patterns mean', plan: 'Interventions, briefs and the plan to export' };
function hingeBoard(i, J) {
  var done = STEPS.filter(function (s) { return J[s[0]].s === 'done'; }).length, to = done / STEPS.length;
  S.hinge = S.hinge || {}; var from = S.hinge[i.id] === undefined ? 0 : S.hinge[i.id]; S.hinge[i.id] = to;
  return hingeSvg(from, to, plural(done, 'stage') + ' of ' + STEPS.length + ' complete');
}
function journey(i) {
  var all = S.src[i.id] || [], uniq = all.filter(C.unique), unc = uniq.filter(function (s) { return !C.coded(s); }).length;
  var comps = i.brands.filter(function (b) { return b.role === 'direct' && b.approved !== false && b.name; }).length, ok = i.manifest.approved;
  var live = i.findings.filter(function (f) { return !f.gone; }), toRev = live.filter(function (f) { return f.status === 'proposed' || f.stale; }).length, acc = live.filter(function (f) { return f.status === 'accepted' && !f.stale; }).length;
  var so = i.interventions.filter(function (v) { return v.signedOff; }).length, J = {};
  J.brief = i.name && i.objective && comps ? { s: 'done', t: i.name + ' against ' + plural(comps, 'direct competitor') } : { s: 'now', t: !i.name ? 'Name the brand and the decision it faces' : !i.objective ? 'Add the business objective' : 'Add at least one direct competitor' };
  J.evidence = ok ? { s: 'done', t: plural(uniq.length, 'unique asset') + ', coverage approved' } : !all.length ? { s: J.brief.s === 'done' ? 'now' : 'later', t: 'Nothing collected yet' } : { s: 'now', t: plural(uniq.length, 'unique asset') + (unc ? ', ' + unc + ' not coded' : '') + ', coverage not approved yet' };
  J.compare = ok ? { s: 'open', t: 'Ready to explore' } : { s: 'locked', t: 'Opens when coverage is approved' };
  J.findings = !ok ? { s: 'locked', t: 'Opens when coverage is approved' } : toRev ? { s: 'now', t: toRev + ' to review' + (acc ? ', ' + acc + ' accepted' : '') } : acc ? { s: 'done', t: plural(acc, 'finding') + ' accepted' } : { s: 'now', t: 'Nothing accepted yet' };
  J.plan = !acc ? { s: 'locked', t: 'Opens when a finding is accepted' } : i.report.approved ? { s: 'done', t: 'Version ' + i.report.version + ' approved' } : { s: 'now', t: i.interventions.length ? so + ' of ' + plural(i.interventions.length, 'intervention') + ' signed off' : 'No interventions yet' };
  J.next = ['brief', 'evidence', 'findings', 'plan'].filter(function (k) { return J[k].s === 'now'; })[0] || null;
  return J;
}
var STATE_LABEL = { done: 'Done', now: 'To do', open: 'Ready', locked: 'Locked', later: 'Later' };
function subtabs(options, value, fn, label) { return h('div', { class: 'subtabs', role: 'group', 'aria-label': label }, Object.keys(options).map(function (k) { return h('button', { type: 'button', id: 'sub-' + k, 'aria-pressed': String(k === value), onclick: function () { fn(k); } }, options[k]); })); }
function nextBar(view, label, note) { return h('div', { class: 'nextbar' }, btn('Next: ' + label, function () { go(view); }, { arrow: true, id: 'next-step' }), note ? h('span', { class: 'small sub' }, note) : null); }
function bodyOf(fn, i) { head.off = true; try { return fn(i); } finally { head.off = false; } }
function viewOverview(i) {
  var J = journey(i);
  return h('div', { class: 'stack' },
    h('div', { class: 'card flat' }, h('ol', { class: 'steplist' }, STEPS.map(function (s, k) {
      var st = J[s[0]], next = J.next === s[0];
      return h('li', { class: st.s + (next ? ' next' : '') }, h('button', { type: 'button', id: 'step-' + s[0], onclick: function () { go(s[0]); } },
        h('span', { class: 'no', 'aria-hidden': 'true' }, st.s === 'done' ? '✓' : k + 1),
        h('span', { class: 'what' }, h('strong', null, s[1]), h('span', { class: 'small sub' }, STEP_HELP[s[0]]), h('span', { class: 'small' }, st.t)),
        next ? h('span', { class: 'b s', 'aria-hidden': 'true' }, 'Continue') : chip(STATE_LABEL[st.s], st.s === 'done' ? 'ok' : '')));
    }))),
    h('p', { class: 'small sub' }, h('button', { type: 'button', class: 'link', onclick: function () { go('method'); } }, 'How the numbers are made'), ' · codebook, thresholds, what is not built yet and the audit trail.'));
}
function viewEvidencePage(i) {
  var U = S.ui, tab = U.evTab || 'sources', J = journey(i);
  return h('div', { class: 'stack' }, head('Stage 2 of 5', 'Evidence', 'Add what each brand has put into the market, code it, then check what is missing before any analysis.'),
    subtabs({ sources: 'Sources', coverage: i.manifest.approved ? 'Coverage: approved' : 'Check coverage' }, tab, function (k) { U.evTab = k; render(); }, 'Evidence views'),
    tab === 'sources' && sources().length ? layersCard() : null,
    bodyOf(tab === 'coverage' ? viewCoverage : viewEvidence, i),
    tab === 'sources' && sources().length && !i.manifest.approved ? h('div', { class: 'nextbar' }, btn('Next: check coverage', function () { U.evTab = 'coverage'; render.viewChanged = true; render(); }, { arrow: true, id: 'to-coverage' })) : null,
    i.manifest.approved ? nextBar('compare', 'compare the category') : null);
}
function viewComparePage(i) {
  var U = S.ui, tab = U.cmpTab || 'side';
  var g = gate(i); if (g) return h('div', { class: 'stack' }, head('Stage 3 of 5', 'Compare'), g);
  return h('div', { class: 'stack' }, head('Stage 3 of 5', 'Compare', 'Shared codes are not weaknesses in themselves. The question is which overlaps get in the way of being recognised or preferred.'),
    subtabs({ side: 'Side by side', themes: 'Themes', language: 'Language', assets: 'Assets', signals: 'Signals', lenses: 'Frameworks' }, tab, function (k) { U.cmpTab = k; render(); }, 'Comparison views'),
    bodyOf(tab === 'assets' ? viewAssets : tab === 'lenses' ? viewFrameworks : tab === 'signals' ? viewSignals : viewCategory, i),
    nextBar('findings', 'review the findings'));
}

/* ---------- category intelligence ---------- */
var SCOPES = { expressed: ['Advertising, website and social', ['ad', 'web', 'social']], ad: ['Advertising only', ['ad']], web: ['Website only', ['web']] };
function highlight(text, terms, maskNames) {
  var words = {}; terms.forEach(function (t) { t.split(' ').forEach(function (w) { words[w] = 1; }); });
  var out = [], names = maskNames ? inv().brands.map(function (b) { return b.name; }).filter(Boolean).sort(function (a, b) { return b.length - a.length; }) : [];
  names.forEach(function (n) { text = text.split(n).join('███'); });
  text.split(/([A-Za-z0-9£%'’-]+)/).forEach(function (p) { if (!p) return; out.push(words[C.norm(p)] ? h('mark', null, p) : p); });
  return out;
}
function recurring(types) {
  var ids = [subject().id].concat(directs().map(function (b) { return b.id; })), map = {};
  sources().forEach(function (s) {
    if (!C.unique(s) || !s.text || ids.indexOf(s.brandId) < 0 || types.indexOf(s.type) < 0) return;
    var skip = {}; C.norm(bname(s.brandId)).split(' ').forEach(function (w) { skip[w] = 1; });
    var w = C.norm(s.text).split(' ');
    for (var k = 0; k <= w.length - 3; k++) {
      var g = w.slice(k, k + 3); if (g.some(function (x) { return skip[x]; }) || C.tokens(g.join(' ')).length < 2) continue;
      var key = g.join(' '), e = map[key] || (map[key] = { phrase: key, brands: {}, ids: [] }); e.brands[s.brandId] = 1; if (e.ids.indexOf(s.id) < 0) e.ids.push(s.id);
    }
  });
  var list = Object.keys(map).map(function (k) { var e = map[k]; e.n = Object.keys(e.brands).length; return e; }).filter(function (e) { return e.n >= 3; }).sort(function (a, b) { return b.n - a.n || b.ids.length - a.ids.length; });
  var out = []; list.forEach(function (e) { if (out.length < 10 && !out.some(function (o) { var a = o.phrase.split(' '), b = e.phrase.split(' '); return a.filter(function (x) { return b.indexOf(x) >= 0; }).length >= 2 && o.ids.join() === e.ids.join(); })) out.push(e); });
  return out;
}
function viewCategory(i) {
  var g = gate(i); if (g) return h('div', { class: 'stack' }, head('Category intelligence', 'How the category looks and sounds'), g);
  var U = S.ui, types = SCOPES[U.scope][1], sub = subject(), comp = directs(), compIds = comp.map(function (b) { return b.id; }), c = cfg(), all = sources();
  var cols = [sub].concat(comp), dims = {}, any = false;
  book().forEach(function (t) {
    var cells = cols.map(function (b) { return C.prevalence(all, t, { brandId: b.id, types: types }); });
    if (!cells.some(function (m) { return m.n; })) return;
    var pres = C.presence(all, t, compIds, types, c), pooled = { n: 0, N: 0 }; cells.slice(1).forEach(function (m) { if (m.N >= c.minBrandAssets) { pooled.n += m.n; pooled.N += m.N; } });
    (dims[t.dim] = dims[t.dim] || []).push({ t: t, cells: cells, pres: pres, pooled: pooled }); any = true;
  });
  var themeTable = h('div', { class: 'scroll' }, h('table', null, h('caption', { class: 'vh' }, 'Theme prevalence by brand, unique coded assets'),
    h('thead', null, h('tr', null, h('th', { scope: 'col' }, 'Theme'), cols.map(function (b, k) { return h('th', { scope: 'col' }, b.name, k === 0 ? h('span', { class: 'small', style: 'font-weight:400' }, ' (subject)') : null); }), h('th', { scope: 'col' }, 'Competitors using it', h('br'), h('span', { style: 'font-weight:400' }, 'brand-weighted')), h('th', { scope: 'col' }, 'Competitor assets', h('br'), h('span', { style: 'font-weight:400' }, 'asset-weighted')))),
    h('tbody', null, Object.keys(C.DIMS).filter(function (d) { return dims[d]; }).map(function (d) {
      return [h('tr', { class: 'dim' }, h('th', { scope: 'colgroup', colspan: cols.length + 3 }, C.DIMS[d]))].concat(dims[d].map(function (r) {
        return h('tr', null, h('th', { scope: 'row' }, r.t.name), r.cells.map(function (m, k) {
          if (m.N < c.minBrandAssets) return h('td', { class: 'na' }, m.N ? m.n + '/' + m.N + ', too few to compare' : 'No evidence');
          return h('td', null, m.n + '/' + m.N, bar(m, k === 0));
        }), h('td', null, r.pres.N ? r.pres.n + '/' + r.pres.N + ' brands' : 'n/a'), h('td', null, r.pooled.N ? r.pooled.n + '/' + r.pooled.N : 'n/a'));
      }));
    }))));
  var adj = i.brands.filter(function (b) { return (b.role === 'substitute' || b.role === 'aspirational') && b.name; });

  var res = C.resemblance(all, [sub.id].concat(compIds), types);
  var pairs = res.pairs.filter(function (p) { return !U.subjOnly || p.brandA === sub.id || p.brandB === sub.id; }).slice(0, 30);
  if (U.pair >= pairs.length) U.pair = 0;
  var p = pairs[U.pair], pairCard;
  if (!p) pairCard = h('p', { class: 'note info' }, 'There are not enough text assets from at least two brands in this scope to compare.');
  else {
    var a = srcById(p.a), b = srcById(p.b), side = function (s) {
      return h('div', null, h('div', { class: 'who' }, U.mask ? chip('Brand hidden') : chip(bname(s.brandId), s.brandId === sub.id ? 'ink' : ''), chip(C.TYPES[s.type]), U.mask ? null : srcChip(s.id)), h('p', { class: 'line' }, highlight(s.text.slice(0, 260), p.terms, U.mask)), s.visual && !U.mask ? h('p', { class: 'vis', style: 'margin-top:10px' }, s.visual) : null);
    };
    pairCard = h('div', { class: 'stack tight' },
      h('div', { class: 'card flat' }, h('div', { class: 'pair' }, side(a), side(b))),
      h('div', { class: 'row', style: 'justify-content:space-between' },
        h('p', { class: 'small' }, h('strong', null, 'Pair ' + (U.pair + 1) + ' of ' + pairs.length), ' · lexical similarity ' + p.sim.toFixed(2) + (p.sim >= c.simThreshold ? ', above' : ', below') + ' the working threshold of ' + c.simThreshold.toFixed(2) + (p.terms.length ? ' · shared: ' + p.terms.join(', ') : '')),
        h('div', { class: 'row' }, btn('Previous', function () { U.pair = (U.pair - 1 + pairs.length) % pairs.length; render(); }, { line: true, s: true, id: 'pair-prev' }), btn('Next', function () { U.pair = (U.pair + 1) % pairs.length; render(); }, { s: true, id: 'pair-next', arrow: true }))));
  }
  var order = [sub.id].concat(compIds).filter(function (id) { return res.counts[id]; });
  var matrix = order.length > 1 ? h('div', { class: 'scroll' }, h('table', null, h('caption', { class: 'vh' }, 'Median nearest-neighbour lexical similarity between brands'),
    h('thead', null, h('tr', null, h('th', { scope: 'col' }, 'From ↓ to →'), order.map(function (id) { return h('th', { scope: 'col', class: 'num' }, bname(id)); }), h('th', { scope: 'col', class: 'num' }, 'Assets'))),
    h('tbody', null, order.map(function (ra) { return h('tr', null, h('th', { scope: 'row' }, bname(ra)), order.map(function (rb) { var m = (res.matrix[ra] || {})[rb]; return h('td', { class: 'num' + (m ? '' : ' na') }, m ? m.median.toFixed(2) : '–'); }), h('td', { class: 'num' }, res.counts[ra])); })))) : null;
  var rec = recurring(types);
  var collage = [sub].concat(comp).map(function (b) {
    var v = all.filter(function (s) { return s.brandId === b.id && C.unique(s) && types.indexOf(s.type) >= 0 && (s.image || s.visual); }).slice(0, 5);
    return v.length ? h('div', { class: 'stack tight', style: 'gap:8px' }, h('p', { class: 'label' }, b.name), v.map(function (s) { return h('div', { class: 'small' }, s.image ? h('img', { class: 'thumb', src: s.image, alt: s.visual || s.id, loading: 'lazy' }) : null, h('span', null, s.visual || 'Image, no note yet', ' '), srcChip(s.id)); })) : null;
  }).filter(Boolean);

  var tab = U.cmpTab || 'side', scopeSel = h('select', { id: 'scope', onchange: function () { U.scope = scopeSel.value; U.pair = 0; render(); } }, Object.keys(SCOPES).map(function (k) { return h('option', { value: k }, SCOPES[k][0]); })); scopeSel.value = U.scope;
  var scope = h('label', { class: 'f', for: 'scope', style: 'max-width:340px' }, 'Evidence compared', scopeSel);
  if (tab === 'side') return h('div', { class: 'stack' }, scope,
    h('div', { class: 'stack tight' }, h('p', null, 'The closest-sounding lines from different brands. Could either one belong to the other brand?'),
      h('div', { class: 'row' }, h('label', { class: 'check' }, h('input', { type: 'checkbox', id: 'subj-only', checked: U.subjOnly, onchange: function (e) { U.subjOnly = e.target.checked; U.pair = 0; render(); } }), 'Only pairs involving ' + sub.name), h('label', { class: 'check' }, h('input', { type: 'checkbox', id: 'mask', checked: U.mask, onchange: function (e) { U.mask = e.target.checked; render(); } }), 'Hide brand names')),
      pairCard),
    matrix ? h('details', null, h('summary', null, 'Who sounds like whom, brand by brand'), h('div', { class: 'card stack tight', style: 'margin-top:8px' },
      h('p', { class: 'small sub' }, 'For each asset of the row brand, the similarity of its closest match in the column brand; the cell is the median. Scale 0 to 1, shared words and word pairs (TF-IDF cosine, model v0.1). It describes wording only. It is not a probability that buyers confuse the brands, and it says nothing about how the work looks.'), matrix)) : null);
  if (tab === 'themes') return h('div', { class: 'stack' }, scope,
    h('div', { class: 'card stack tight' },
      h('p', { class: 'small sub' }, 'Each cell is unique coded assets carrying the theme, over unique coded assets examined. An asset can carry several themes. Brands with fewer than ' + c.minBrandAssets + ' comparable assets are shown but not compared.'),
      any ? themeTable : h('p', { class: 'note info' }, 'No coded evidence in this scope yet.'),
      adj.length ? h('p', { class: 'small sub' }, 'Adjacent comparators (' + adj.map(function (b) { return b.name + ', ' + ROLES[b.role].toLowerCase(); }).join('; ') + ') are kept out of this benchmark.') : null));
  return h('div', { class: 'stack' }, scope,
    h('div', { class: 'card stack tight' }, h('h3', { class: 'h3' }, 'Phrases several brands use'),
      rec.length ? h('div', { class: 'rows small' }, rec.map(function (e) { return h('div', { class: 'stack tight', style: 'gap:6px' }, h('p', null, h('strong', null, '\u201c' + e.phrase + '\u201d'), ' \u00b7 ' + e.n + ' brands: ' + Object.keys(e.brands).map(bname).join(', ')), h('div', { class: 'row' }, e.ids.slice(0, 8).map(srcChip))); })) : h('p', { class: 'small sub' }, 'No three-word phrase is used by three or more brands in this scope.')),
    collage.length ? h('details', null, h('summary', null, 'What each brand shows: visual records'), h('div', { class: 'card stack tight', style: 'margin-top:8px' }, h('p', { class: 'small sub' }, 'Up to five visual records per brand. Visual comparison in this build is by eye and by coded visual notes; automated visual similarity is not built.'), h('div', { class: 'grid2' }, collage))) : null);
}

/* ---------- assets ---------- */
function viewAssets(i) {
  var g = gate(i); if (g) return h('div', { class: 'stack' }, head('Assets', 'What to protect, amplify, evolve, investigate or retire'), g);
  var sub = subject(), compIds = directs().map(function (b) { return b.id; }), all = sources(), c = cfg();
  var tagOpts = book().reduce(function (o, t) { o[t.id] = C.DIMS[t.dim] + ': ' + t.name; return o; }, { '': 'Choose the code that detects it' });
  var linked = {}; i.assets.forEach(function (a) { linked[a.tagId] = 1; });
  var found = i.findings.filter(function (f) { return f.key.indexOf('rare:') === 0 && !f.gone && !linked[f.tag]; });
  var card = function (a) {
    var t = tagById(a.tagId);
    if (!t) return h('div', { class: 'card stack tight' }, h('h3', { class: 'h3' }, a.name), field('Detected by', a, 'tagId', { id: a.id, options: tagOpts, rerender: true }));
    var use = C.prevalence(all, t, { brandId: sub.id, types: C.EXPRESSED }), pres = C.presence(all, t, compIds, C.EXPRESSED, c);
    return h('article', { class: 'card stack tight' },
      h('div', { class: 'row', style: 'justify-content:space-between' }, h('h3', { class: 'h3' }, a.name), a.kind ? chip(a.kind) : null),
      h('div', { class: 'scroll' }, h('table', null, h('tbody', null,
        h('tr', null, h('th', { scope: 'row' }, 'Asset adoption'), h('td', { class: 'num' }, use.n + '/' + use.N), h('td', null, 'Unique coded ' + sub.name + ' assets carrying "' + t.name + '". Not media-weighted.', bar(use, true))),
        h('tr', null, h('th', { scope: 'row' }, 'Category presence'), h('td', { class: 'num' }, pres.N ? pres.n + '/' + pres.N : 'n/a'), h('td', null, pres.using.length ? 'Also used by ' + pres.using.map(bname).join(', ') : 'No direct competitor with usable evidence uses a matching code', pres.thin.length ? '. Left out for thin evidence: ' + pres.thin.map(bname).join(', ') : '', '.')),
        h('tr', null, h('th', { scope: 'row' }, 'Observed category rarity'), h('td', { class: 'num' }, pres.N ? C.pct(1 - pres.n / pres.N) : 'n/a'), h('td', null, 'One minus category presence. A property of this sample, not of buyer memory.'))))),
      use.ids.length ? h('div', { class: 'row' }, h('span', { class: 'label' }, 'Sightings'), use.ids.slice(0, 10).map(srcChip)) : h('p', { class: 'small sub' }, 'No sightings in coded evidence.'),
      h('div', { class: 'form' }, field('Decision', a, 'action', { id: a.id, options: Object.assign({ '': 'Not decided' }, ACTIONS), rerender: true, after: function () { log('Asset decision', a.name + ': ' + (ACTIONS[a.action] || 'none')); save(); } }), field('Owner', a, 'owner', { id: a.id }),
        field('Rationale and what the decision depends on', a, 'rationale', { id: a.id, area: true, rows: 2, wide: true })),
      h('details', { open: C.pctNum(a.fame) != null || C.pctNum(a.uniq) != null }, h('summary', null, 'Buyer research scores' + (C.quadrant(C.pctNum(a.fame), C.pctNum(a.uniq)) ? ': ' + C.quadrant(C.pctNum(a.fame), C.pctNum(a.uniq)) : '')), h('div', { class: 'stack tight', style: 'margin-top:8px' },
        h('p', { class: 'small sub' }, 'From distinctive asset research with category buyers, if you have it. Fame: the share who link the unbranded asset to ' + sub.name + '. Uniqueness: ' + sub.name + '\u2019s share of all brands named for it. Leave blank if untested; nothing is estimated.'),
        h('div', { class: 'form' }, field('Fame %', a, 'fame', { id: a.id, ph: '0 to 100', rerender: true, after: function () { if (a.fame !== '' && C.pctNum(a.fame) == null) { a.fame = ''; toast('Enter a number from 0 to 100.'); } log('Research score entered', a.name + ' fame ' + a.fame); i.report.approved = false; save(); } }), field('Uniqueness %', a, 'uniq', { id: a.id, ph: '0 to 100', rerender: true, after: function () { if (a.uniq !== '' && C.pctNum(a.uniq) == null) { a.uniq = ''; toast('Enter a number from 0 to 100.'); } log('Research score entered', a.name + ' uniqueness ' + a.uniq); i.report.approved = false; save(); } }), field('Where the scores come from', a, 'surveySource', { id: a.id, wide: true, ph: 'Supplier, sample, date' })))),
      a.action === 'retire' ? h('p', { class: 'note warn small' }, 'Rarity and adoption alone are not grounds to retire an asset. Recognition among real buyers, commercial importance and the cost of transition may need research first.') : null,
      h('div', null, twoStep('Remove from inventory', 'Confirm remove', function () { i.assets = i.assets.filter(function (x) { return x !== a; }); save(); render(); })));
  };
  var N = { name: '', kind: '', tagId: '' };
  return h('div', { class: 'stack' },
    head('Asset investment', 'What to protect, amplify, evolve, investigate or retire', 'An asset can be rare in a sampled category without being recognised by buyers. Guidelines are not evidence that an asset lives in memory.'),
    i.assets.length ? h('div', { class: 'grid2' }, i.assets.map(card)) : h('p', { class: 'note info' }, 'No assets in the inventory yet. Add the ones named in the brand guidelines, and any the analysis finds in the work itself.'),
    found.length ? h('div', { class: 'card stack tight' }, h('h3', { class: 'h3' }, 'Found in the work, not yet in the inventory'), h('div', { class: 'rows small' }, found.map(function (f) { var t = tagById(f.tag); return h('div', { class: 'row', style: 'justify-content:space-between' }, h('span', null, f.observation), btn('Add to inventory', function () { i.assets.push({ id: uid('a'), name: t.name, kind: C.DIMS[t.dim], tagId: t.id, action: '', rationale: '' }); save(); render(); }, { s: true, line: true })); }))) : null,
    h('div', { class: 'card stack tight' }, h('h3', { class: 'h3' }, 'Add an asset'),
      h('div', { class: 'form' }, field('Name', N, 'name', { id: 'newa', after: function () {} }), field('Kind', N, 'kind', { id: 'newa', after: function () {}, ph: 'Colour, character, tagline, service promise…' }), field('Detected by', N, 'tagId', { id: 'newa', after: function () {}, options: tagOpts, wide: true, hint: 'add a custom code on the Method screen if none fits' })),
      h('div', null, btn('Add asset', function () { if (!N.name || !N.tagId) return toast('Give the asset a name and choose the code that detects it.'); i.assets.push({ id: uid('a'), name: N.name, kind: N.kind, tagId: N.tagId, action: '', rationale: '' }); log('Asset added', N.name); save(); render(); }, { s: true, id: 'add-asset' }))));
}

/* ---------- findings: a list, then one at a time ---------- */
function liveFindings(i) { var rank = { proposed: 0, accepted: 1, rejected: 2 }; return i.findings.slice().sort(function (a, b) { return (isRead(b) ? 1 : 0) - (isRead(a) ? 1 : 0) || (a.gone ? 1 : 0) - (b.gone ? 1 : 0) || rank[a.status] - rank[b.status]; }); }
function fStatus(f) { return f.gone ? chip('No longer holds') : f.stale ? chip('Look again', 'warn') : f.status === 'accepted' ? chip('Accepted', 'ok') : f.status === 'rejected' ? chip('Rejected') : chip('To review', 'warn'); }
function openFinding(id) { S.ui.finding = id; S.ui.rejecting = null; render.viewChanged = true; render(); }
function findingDetail(f, list) {
  var i = inv(), U = S.ui, k = list.indexOf(f), reason = h('input', { type: 'text', id: 'rj-' + f.id, 'aria-label': 'Reason for setting this aside', placeholder: 'Why are you setting this aside?' });
  var after = function () { var nx = list.filter(function (x) { return x !== f && !x.gone && (x.status === 'proposed' || x.stale); })[0]; openFinding(nx ? nx.id : null); };
  return h('div', { class: 'stack' },
    h('div', { class: 'row', style: 'justify-content:space-between' }, h('button', { type: 'button', class: 'link', id: 'back-findings', onclick: function () { openFinding(null); } }, '← All findings'), h('span', { class: 'small sub' }, 'Finding ' + (k + 1) + ' of ' + list.length)),
    h('article', { class: 'card stack' },
      h('div', { class: 'stack tight' }, h('div', { class: 'row' }, chip(f.engine), fStatus(f), f.draftedBy === 'claude' && f.status === 'proposed' ? chip('AI draft: edit it', 'warn') : null), h('h2', { class: 'h2' }, f.title)),
      f.stale ? h('p', { class: 'note warn small' }, 'The numbers behind this changed after you accepted it. Read it again, then re-accept or set it aside.') : null,
      f.gone ? h('p', { class: 'note warn small' }, 'On the current evidence this pattern no longer meets the thresholds. It is kept for the record and left out of the plan.') : null,
      h('div', { class: 'stack tight' }, h('p', { class: 'step-h' }, '1. What the evidence shows'),
        h('div', { class: 'claim fact' }, f.origin === 'strategist' ? field('Observation', f, 'observation', { id: f.id, area: true }) : h('p', { class: 'big' }, f.observation)),
        h('div', { class: 'row' }, h('span', { class: 'label' }, 'Sources'), f.evidence.length ? f.evidence.map(srcChip) : h('span', { class: 'small sub' }, 'None linked')),
        f.metrics && f.metrics.length ? h('details', null, h('summary', null, 'Show the arithmetic'), h('div', { class: 'scroll' }, h('table', null, h('caption', { class: 'vh' }, 'Measures behind ' + f.id), h('thead', null, h('tr', null, h('th', { scope: 'col' }, 'Measure'), h('th', { scope: 'col', class: 'num' }, 'Count'), h('th', { scope: 'col', class: 'num' }, 'Share'), h('th', { scope: 'col' }, 'What was counted'))),
          h('tbody', null, f.metrics.map(function (m) { return h('tr', null, h('th', { scope: 'row' }, m.label), h('td', { class: 'num' }, m.value != null ? m.value : m.n + '/' + m.N), h('td', { class: 'num' }, m.value != null ? 'n=' + m.n : C.pct(C.share(m))), h('td', null, m.scope)); }))))) : null,
        f.counter ? h('div', { class: 'claim counter small' }, h('p', { class: 'label' }, 'Limits'), h('p', null, f.counter)) : null),
      h('div', { class: 'stack tight' }, h('p', { class: 'step-h' }, '2. What it means'),
        f.question ? h('p', { class: 'sub' }, f.question) : null,
        h('div', { class: 'claim adv' }, h('p', { class: 'label' }, 'Advantage: ' + C.ADVANTAGE[C.advantageOf(f)].label), h('p', { class: 'small' }, C.ADVANTAGE[C.advantageOf(f)].text)),
        readingsBlock(f),
        h('div', { class: 'claim interp' }, field('Your interpretation', f, 'interpretation', { id: f.id, area: true, rows: 4, ph: 'What might this mean for the business?' })),
        S.ai && f.status !== 'rejected' ? h('div', null, btn('Draft this with AI, then edit', function () { draftFinding(f); }, { s: true, line: true, id: 'draft-' + f.id })) : null,
        h('details', { open: !!f.hypothesis }, h('summary', null, 'Add a hypothesis, or edit the title and limits'), h('div', { class: 'stack tight', style: 'margin-top:8px' },
          h('div', { class: 'claim hyp' }, field('Hypothesis: untested until real buyers respond', f, 'hypothesis', { id: f.id, area: true, rows: 2 })),
          field('Limits and counterevidence', f, 'counter', { id: f.id, area: true, rows: 3 }), field('Title', f, 'title', { id: f.id, after: function () { f.titleEdited = true; save(); } })))),
      h('div', { class: 'stack tight' }, h('p', { class: 'step-h' }, '3. Your decision'),
        f.status === 'rejected' ? h('p', { class: 'small' }, h('strong', null, 'Set aside: '), f.reason) : null,
        h('div', { class: 'row' },
          f.status !== 'accepted' || f.stale ? btn(f.stale ? 'Re-accept' : 'Accept finding', function () { if (!(f.interpretation || '').trim()) return toast('Write the interpretation first. Accepting a finding is a judgement, not a tick.'); f.status = 'accepted'; f.stale = false; f.draftedBy = f.draftedBy === 'claude' ? 'claude-reviewed' : f.draftedBy; f.reviewedAt = now(); i.report.approved = false; log('Finding accepted', f.id + ' ' + f.title); save(); toast(f.id + ' accepted.'); after(); }, { id: 'acc-' + f.id }) : null,
          f.status !== 'rejected' && U.rejecting !== f.id ? btn('Set aside', function () { U.rejecting = f.id; render(); }, { line: true, id: 'rej-' + f.id }) : null,
          f.status !== 'proposed' ? btn('Reopen', function () { f.status = 'proposed'; i.report.approved = false; log('Finding reopened', f.id); save(); render(); }, { line: true, s: true }) : null,
          f.status === 'accepted' && !f.stale ? btn('Build an intervention on this', function () { var v = newIntervention([f]); S.ui.planTab = 'iv'; S.ui.iv = v.id; go('plan'); }, { line: true, id: 'build-' + f.id, arrow: true }) : null),
        U.rejecting === f.id ? h('div', { class: 'row' }, h('div', { style: 'flex:1;min-width:200px' }, reason), btn('Confirm', function () { if (!reason.value.trim()) return toast('Give a reason, so the record shows why it was set aside.'); f.status = 'rejected'; f.reason = reason.value.trim(); i.report.approved = false; U.rejecting = null; log('Finding rejected', f.id + ': ' + f.reason); save(); after(); }, { s: true, id: 'rejc-' + f.id })) : null)),
    h('div', { class: 'row', style: 'justify-content:space-between' }, k > 0 ? btn('Previous', function () { openFinding(list[k - 1].id); }, { line: true, s: true }) : h('span'), k < list.length - 1 ? btn('Next finding', function () { openFinding(list[k + 1].id); }, { line: true, s: true, arrow: true }) : h('span')));
}
function advantageMap(list) {
  var groups = {};
  list.forEach(function (f) { if (f.gone || f.status === 'rejected') return; var a = C.advantageOf(f); (groups[a] = groups[a] || []).push(f); });
  var keys = ['own', 'protect', 'fix', 'watch', 'other'].filter(function (k) { return groups[k]; });
  if (!keys.length) return null;
  return h('div', { class: 'card stack tight', id: 'adv-map' }, h('h3', { class: 'h3' }, 'Where the advantage might sit'),
    h('p', { class: 'small sub' }, 'The engine groups findings by what they could mean for the brand. This is a starting point for your judgement, not a verdict.'),
    keys.map(function (k) { return h('div', { class: 'stack tight', id: 'adv-' + k }, h('p', { class: 'step-h' }, C.ADVANTAGE[k].label + ' · ' + groups[k].length), h('p', { class: 'small sub' }, C.ADVANTAGE[k].text), h('div', { class: 'row' }, groups[k].map(function (f) { return btn(f.title, function () { openFinding(f.id); }, { line: true, s: true }); }))); }));
}
function viewFindings(i) {
  var g = gate(i); if (g) return h('div', { class: 'stack' }, head('Stage 4 of 5', 'Findings'), g);
  var U = S.ui, list = liveFindings(i), cur = list.filter(function (f) { return f.id === U.finding; })[0];
  if (cur) return isRead(cur) ? readDetail(cur, list) : findingDetail(cur, list);
  var known = sources().map(function (s) { return s.id; }), N = { title: '', observation: '', ids: '' };
  var toRev = list.filter(function (f) { return !f.gone && (f.status === 'proposed' || f.stale) && (isRead(f) || !list.some(isRead)); }), acc = accepted(), reads = list.filter(isRead), pats = list.filter(function (f) { return !isRead(f); });
  return h('div', { class: 'stack' },
    head('Stage 4 of 5', 'Findings', 'The strategic read comes first: a short answer and the few findings that carry it. The counted patterns sit underneath as its evidence. Nothing reaches the plan until you accept it.'),
    readPanel(i, list),
    list.length ? h('div', { class: 'row' }, toRev.length ? btn('Review ' + plural(toRev.length, 'finding'), function () { openFinding(toRev[0].id); }, { arrow: true, id: 'review-next' }) : null, h('span', { class: 'small sub' }, acc.length + ' accepted · ' + toRev.length + ' to review · ' + i.findings.filter(function (f) { return f.status === 'rejected'; }).length + ' set aside')) : null,
    pats.length ? h('details', { id: 'patterns', open: U.patOpen != null ? U.patOpen : !reads.length, ontoggle: function (e) { U.patOpen = e.target.open; } }, h('summary', null, 'Patterns behind the read (' + pats.length + ')'), h('div', { class: 'stack', style: 'margin-top:12px' }, advantageMap(pats), h('div', { class: 'card flat' }, h('div', { class: 'frows' }, pats.map(function (f) {
      return h('button', { type: 'button', class: 'frow', id: 'row-' + f.id, onclick: function () { openFinding(f.id); } }, h('span', { class: 'what' }, h('span', { class: 'small sub' }, f.engine + ' · ' + C.ADVANTAGE[C.advantageOf(f)].label), h('strong', null, f.title), h('span', { class: 'small' }, f.observation.slice(0, 150) + (f.observation.length > 150 ? '…' : ''))), fStatus(f));
    }))))) : h('p', { class: 'note info' }, 'No patterns yet. Run the analysis. If the evidence is thin, it may honestly return nothing.'),
    h('details', null, h('summary', null, 'Re-run the analysis, or add a finding of your own'), h('div', { class: 'stack', style: 'margin-top:12px' },
      h('div', { class: 'row' }, btn('Run analysis', function () { runAnalysis(); render(); }, { id: 'run', s: true, line: true }), i.lastRun ? h('span', { class: 'small sub' }, 'Last run ' + day(i.lastRun.at) + ' on ' + plural(i.lastRun.sources, 'unique asset') + ', codebook v' + i.lastRun.codebook + '.') : null),
      h('div', { class: 'card stack tight' }, h('h3', { class: 'h3' }, 'Add a finding of your own'), h('p', { class: 'small sub' }, 'For something you have seen that the rules did not. It must point at sources in the library.'),
        h('div', { class: 'form' }, field('Title', N, 'title', { id: 'newf', after: function () {}, wide: true }), field('What you observed', N, 'observation', { id: 'newf', after: function () {}, area: true, wide: true }), field('Source IDs, separated by commas', N, 'ids', { id: 'newf', after: function () {}, wide: true, ph: 'SRC-0004, SRC-0019' })),
        h('div', null, btn('Add finding', function () {
          var ids = N.ids.split(/[,\s]+/).map(function (x) { return x.trim().toUpperCase(); }).filter(Boolean), bad = C.unknownRefs(ids, known);
          if (!N.title || !N.observation) return toast('Add a title and what you observed.'); if (!ids.length) return toast('Link at least one source ID.'); if (bad.length) return toast(bad.join(', ') + ' is not in the evidence library.');
          var f = { id: 'F' + (i.findings.length + 1), key: uid('own'), engine: 'Strategist observation', origin: 'strategist', title: N.title, observation: N.observation, metrics: [], evidence: ids, caveats: [], counter: '', question: '', interpretation: '', hypothesis: '', status: 'proposed', reason: '', sig: '' };
          i.findings.push(f); log('Finding added by strategist', N.title); save(); openFinding(f.id);
        }, { s: true, id: 'add-finding' }))))),
    acc.length ? nextBar('plan', 'build the plan') : null);
}

/* ---------- interventions: a list, then one at a time ---------- */
function newIntervention(fs) {
  var i = inv(), v = { id: 'I' + (i.interventions.length + 1), findingIds: fs.map(function (f) { return f.id; }), title: '', discovery: fs.map(function (f) { return f.observation; }).join(' '), significance: '', mechanism: '', opportunity: '', intervention: fs.map(function (f) { return f.move || ''; }).filter(Boolean).join(' '), briefFor: '', brief: { objective: '', audience: '', territory: '', deliverables: '', constraints: '' }, evaluation: '', priority: 'test', relevance: '', strength: '', effort: '', risk: '', reversibility: '', signedOff: false };
  i.interventions.push(v); i.report.approved = false; log('Intervention created', v.id + ' from ' + v.findingIds.join(', ')); save(); return v;
}
function ivDetail(v) {
  var i = inv(), lmh = { '': 'Not set', low: 'Low', medium: 'Medium', high: 'High' };
  var fs = i.findings.filter(function (f) { return v.findingIds.indexOf(f.id) >= 0; }), broken = fs.some(function (f) { return f.status !== 'accepted' || f.gone || f.stale; });
  var touch = function () { v.signedOff = false; i.report.approved = false; save(); };
  var F = function (label, key, o) { return field(label, v, key, Object.assign({ id: v.id, area: true, rows: 3, wide: true, after: touch }, o || {})); };
  var B = function (label, key) { return field(label, v.brief, key, { id: v.id, area: true, rows: 2, wide: true, after: touch }); };
  return h('div', { class: 'stack' },
    h('div', null, h('button', { type: 'button', class: 'link', id: 'back-iv', onclick: function () { S.ui.iv = null; render.viewChanged = true; render(); } }, '← All interventions')),
    h('article', { class: 'card stack' },
      h('div', { class: 'stack tight' }, h('div', { class: 'row' }, chip(PRIORITY[v.priority]), v.signedOff ? chip('Signed off', 'ok') : chip('Not signed off', 'warn'), v.draftedBy === 'claude' && !v.signedOff ? chip('AI draft: edit it', 'warn') : null),
        field('What is the intervention, in a line?', v, 'title', { id: v.id, after: function () { save(); } }),
        h('p', { class: 'small sub' }, 'Rests on ' + fs.map(function (f) { return f.id + ' ' + f.title; }).join('; ') + '.'),
        broken ? h('p', { class: 'note warn small' }, 'A finding this rests on is no longer accepted, or its evidence changed. Review it before signing off.') : null,
        S.ai ? h('div', null, btn('Draft every section with AI', function () { draftIntervention(v); }, { s: true, line: true, id: 'draftiv-' + v.id })) : null),
      h('div', { class: 'stack tight' }, h('p', { class: 'step-h' }, '1. Why it matters'), h('div', { class: 'form' },
        F('The discovery', 'discovery'), F('Commercial significance: what it could affect, and why', 'significance'), F('The choice the brand would be making', 'opportunity'), F('How it is meant to work (a hypothesis until tested)', 'mechanism', { rows: 2 }))),
      h('div', { class: 'stack tight' }, h('p', { class: 'step-h' }, '2. What to do'), h('div', { class: 'claim act' }, h('div', { class: 'form' }, F('What to protect, change, stop, develop or investigate, and where', 'intervention'))),
        h('details', { open: !!(v.briefFor || v.brief.objective) }, h('summary', null, 'Commissioning brief'), h('div', { class: 'form', style: 'margin-top:8px' }, field('Who is being briefed', v, 'briefFor', { id: v.id, wide: true, ph: 'Creative agency, research partner, marketing team…', after: touch }), B('Objective', 'objective'), B('Audience', 'audience'), B('Proposition or territory', 'territory'), B('Deliverables', 'deliverables'), B('Constraints', 'constraints')))),
      h('div', { class: 'stack tight' }, h('p', { class: 'step-h' }, '3. How you will know'), h('div', { class: 'form' }, F('What would support or disprove this: baseline, test, measures, time horizon, decision rule', 'evaluation'), field('Portfolio decision', v, 'priority', { id: v.id, options: PRIORITY, rerender: true })),
        h('details', null, h('summary', null, 'Record your judgements'), h('div', { class: 'stack tight', style: 'margin-top:8px' }, h('div', { class: 'form' }, field('Strategic relevance', v, 'relevance', { id: v.id, options: lmh }), field('Evidence strength', v, 'strength', { id: v.id, options: lmh }), field('Effort', v, 'effort', { id: v.id, options: lmh }), field('Risk', v, 'risk', { id: v.id, options: lmh }), field('Reversibility', v, 'reversibility', { id: v.id, options: lmh })),
          h('p', { class: 'small sub' }, 'Shown as recorded. They are not combined into a score, and no revenue forecast is attached.')))),
      h('label', { class: 'check' }, h('input', { type: 'checkbox', id: 'so-' + v.id, checked: v.signedOff, onchange: function (e) {
        if (e.target.checked && (!v.title || !v.intervention || !v.evaluation || broken)) { e.target.checked = false; return toast(broken ? 'Review the findings this rests on first.' : 'It needs a title, what to do and how you will know before sign-off.'); }
        v.signedOff = e.target.checked; v.signedAt = now(); i.report.approved = false; log(v.signedOff ? 'Intervention signed off' : 'Sign-off removed', v.id + ' ' + v.title); save(); render();
      } }), 'I have reviewed this and it can go to the client'),
      h('div', null, twoStep('Delete this intervention', 'Confirm delete', function () { i.interventions = i.interventions.filter(function (x) { return x !== v; }); i.report.approved = false; S.ui.iv = null; log('Intervention deleted', v.id); save(); render(); }))));
}
function viewInterventions(i) {
  var acc = accepted(), pick = {}, cur = i.interventions.filter(function (v) { return v.id === S.ui.iv; })[0];
  if (cur) return ivDetail(cur);
  return h('div', { class: 'stack' },
    i.interventions.length ? h('div', { class: 'card flat' }, h('div', { class: 'frows' }, i.interventions.map(function (v) {
      return h('button', { type: 'button', class: 'frow', id: 'row-' + v.id, onclick: function () { S.ui.iv = v.id; render.viewChanged = true; render(); } }, h('span', { class: 'what' }, h('span', { class: 'small sub' }, PRIORITY[v.priority] + ' · rests on ' + v.findingIds.join(', ')), h('strong', null, v.title || 'Untitled intervention'), v.intervention ? h('span', { class: 'small' }, v.intervention.slice(0, 150)) : null), v.signedOff ? chip('Signed off', 'ok') : chip('Draft', 'warn'));
    }))) : h('p', { class: 'note info' }, 'No interventions yet. Each one starts from findings you have accepted.'),
    h('div', { class: 'card stack tight' }, h('h3', { class: 'h3' }, 'Start an intervention'), h('p', { class: 'small sub' }, 'Choose the accepted findings it rests on.'),
      h('div', { class: 'stack tight', style: 'gap:8px' }, acc.map(function (f) { return h('label', { class: 'check' }, h('input', { type: 'checkbox', id: 'pk-' + f.id, onchange: function (e) { pick[f.id] = e.target.checked; } }), f.id + ' · ' + f.title); })),
      h('div', null, btn('Start', function () { var fs = acc.filter(function (f) { return pick[f.id]; }); if (!fs.length) return toast('Choose at least one accepted finding.'); S.ui.iv = newIntervention(fs).id; render.viewChanged = true; render(); }, { s: true, id: 'new-iv', arrow: true }))));
}
function viewPlanPage(i) {
  var U = S.ui, tab = U.planTab || 'iv';
  if (!accepted().length) return h('div', { class: 'stack' }, head('Stage 5 of 5', 'Plan'), h('div', { class: 'card stack tight' }, h('h2', { class: 'h3' }, 'Accept a finding first'), h('p', null, 'The plan is built from findings you have accepted, and there are none yet.'), h('div', null, btn('Review the findings', function () { go('findings'); }, { arrow: true }))));
  if (tab === 'iv' && U.iv && i.interventions.some(function (v) { return v.id === U.iv; })) return viewInterventions(i);
  var n = i.interventions.length, so = i.interventions.filter(function (v) { return v.signedOff; }).length;
  return h('div', { class: 'stack' }, head('Stage 5 of 5', 'Plan', 'Turn accepted findings into decisions the business can make, then approve the plan before it leaves the studio.'),
    subtabs({ iv: 'Interventions' + (n ? ' ' + so + '/' + n : ''), plan: 'Diagnosis and roadmap', out: i.report.approved ? 'Approved: export' : 'Approve and export' }, tab, function (k) { U.planTab = k; render(); }, 'Plan views'),
    tab === 'iv' ? viewInterventions(i) : bodyOf(viewPlan, i),
    tab === 'iv' && n ? h('div', { class: 'nextbar' }, btn('Next: diagnosis and roadmap', function () { U.planTab = 'plan'; render.viewChanged = true; render(); }, { arrow: true })) : null,
    tab === 'plan' ? h('div', { class: 'nextbar' }, btn('Next: approve and export', function () { U.planTab = 'out'; render.viewChanged = true; render(); }, { arrow: true, id: 'to-out' })) : null);
}

/* ---------- plan and report ---------- */
function reportBlocks(i) {
  var B = [], all = sources(), sub = subject(), acc = accepted(), uniq = all.filter(C.unique), c = cfg();
  var p = function (t) { if (t) B.push({ k: 'p', t: t }); }, lab = function (l, t) { if (t) { B.push({ k: 'lab', t: l }); B.push({ k: 'p', t: t }); } };
  if (i.demo) B.push({ k: 'stamp', t: 'Demonstration · Fictional brands and data · Not a client case study' });
  B.push({ k: 'h1', t: 'Brand Development Plan: ' + (i.name || 'Untitled') });
  p('More & Other / Brand Advantage · ' + DECISIONS[i.decisionType] + ' · ' + (i.report.approved ? 'Version ' + i.report.version + ', approved ' + day(i.report.at) : 'Draft, not approved') + '.');
  B.push({ k: 'h2', t: 'Executive diagnosis' }); lab('Business objective', i.objective); p(i.plan.diagnosis || 'Not written yet.');
  if (i.decisionType === 'rebrand' && i.plan.route) lab('Rebrand route', ROUTES[i.plan.route]);
  lab('Caveats and unresolved evidence gaps', i.plan.caveats);
  B.push({ k: 'h2', t: 'Findings' });
  if (!acc.length) p('No findings have been accepted.');
  if (i.read && i.read.answer && acc.some(isRead)) lab('The short answer', i.read.answer);
  acc.forEach(function (f) { B.push({ k: 'h3', t: f.id + '. ' + f.title }); if (isRead(f)) { lab('The argument', f.observation); (f.quotes || []).forEach(function (q) { p('“' + q.quote + '” (' + q.id + ', ' + bname((sources().filter(function (s) { return s.id === q.id; })[0] || {}).brandId) + ')'); }); lab('Why it matters (judgement)', f.interpretation); (f.lenses || []).forEach(function (l) { p(lensName(l.id) + ': ' + l.text); }); lab('The move', f.move); lab('What would change this', f.hypothesis); lab('Limits', f.counter); return; } lab('Observed (fact)', f.observation); if (f.metrics.length) B.push({ k: 'table', head: ['Measure', 'Count', 'What was counted'], rows: f.metrics.map(function (m) { return [m.label, measure(m), m.scope]; }) }); lab('Interpretation', f.interpretation); lab('Hypothesis (untested)', f.hypothesis); lab('Limits and counterevidence', f.counter); lab('Evidence', f.evidence.join(', ')); });
  B.push({ k: 'h2', t: 'Asset development plan' });
  if (i.assets.length) { B.push({ k: 'table', head: ['Asset', 'Adoption', 'Category presence', 'Buyer research', 'Decision', 'Owner', 'Rationale and dependency'], rows: C.lensEB(i, all, book(), c).assets.map(function (x) { var a = x.asset; return [a.name, x.use.N ? x.use.n + '/' + x.use.N : 'n/a', x.pres.N ? x.pres.n + '/' + x.pres.N + ' brands' : 'n/a', x.quadrant ? 'Fame ' + x.fame + '%, uniqueness ' + x.uniq + '%: ' + x.quadrant + (a.surveySource ? ' (' + a.surveySource + ')' : '') : 'Not tested', ACTIONS[a.action] || 'Not decided', a.owner || '', a.rationale || '']; }) }); p('Adoption and category presence describe communications in the sample. Only the buyer research column, where filled, reflects what buyers recognise; its grid positions follow the Ehrenberg-Bass distinctive asset grid with a 50% midpoint.'); } else p('No assets recorded.');
  B.push({ k: 'h2', t: 'Strategic interventions' });
  if (!i.interventions.length) p('None recorded.');
  i.interventions.forEach(function (v) {
    B.push({ k: 'h3', t: v.id + '. ' + (v.title || 'Untitled') + ' (' + PRIORITY[v.priority] + ')' });
    lab('Discovery', v.discovery); lab('Rests on findings', v.findingIds.join(', ')); lab('Commercial significance', v.significance); lab('Proposed mechanism (hypothesis)', v.mechanism); lab('Strategic opportunity', v.opportunity); lab('Intervention (proposed action)', v.intervention);
    var j = [['Relevance', v.relevance], ['Evidence strength', v.strength], ['Effort', v.effort], ['Risk', v.risk], ['Reversibility', v.reversibility]].filter(function (x) { return x[1]; }).map(function (x) { return x[0] + ': ' + x[1]; }).join('; '); lab('Recorded judgements', j);
    if (v.briefFor || v.brief.objective) { B.push({ k: 'lab', t: 'Commissioning brief' + (v.briefFor ? ' for ' + v.briefFor : '') }); B.push({ k: 'table', head: ['Part', 'Brief'], rows: [['Objective', v.brief.objective], ['Audience', v.brief.audience], ['Proposition or territory', v.brief.territory], ['Deliverables', v.brief.deliverables], ['Constraints', v.brief.constraints]].filter(function (r) { return r[1]; }) }); }
    lab('Evaluation', v.evaluation); p(v.signedOff ? 'Signed off by the strategist ' + day(v.signedAt) + '.' : 'Not signed off.');
  });
  B.push({ k: 'h2', t: 'Investment roadmap' });
  var acts = i.plan.actions.filter(function (a) { return a.text; });
  if (acts.length) B.push({ k: 'table', head: ['Horizon', 'Action', 'Owner', 'Budget'], rows: ['30', '90', '365'].reduce(function (r, hz) { return r.concat(acts.filter(function (a) { return a.horizon === hz; }).map(function (a) { return [hz + ' days', a.text, a.owner || '', a.budget || 'To be supplied by the client']; })); }, []) }); else p('No actions recorded.');
  B.push({ k: 'h2', t: 'Evidence appendix' });
  p('Method: codebook v' + C.CODEBOOK_VERSION + ((i.customTags || []).length ? ' with ' + plural(i.customTags.length, 'custom code') : '') + '. Counts are unique creatives; exact duplicates and close variants within a brand count once. Assets that failed to parse, were excluded or are not coded are left out of every denominator. A brand needs at least ' + c.minBrandAssets + ' comparable assets to count in category presence. Verbal resemblance is lexical (TF-IDF cosine over words and word pairs), working threshold ' + c.simThreshold + '. Thresholds are pilot defaults and have not been validated. Nothing is weighted by media exposure. No measure here is a measure of buyer memory, liking, trust or preference.');
  p('Frameworks: the evidence was also read through four schools of thought, named for attribution only: distinctiveness (Sharp; Romaniuk, Ehrenberg-Bass Institute), meaningful difference (Porter; Ries and Trout; Kantar), behavioural science (Kahneman; Thaler and Sunstein; Cialdini) and long and short (Binet and Field). They disagree with one another and none is treated as settled. No proprietary measure of theirs is reproduced here.');
  p('Window: ' + (i.periodFrom || 'not set') + ' to ' + (i.periodTo || 'not set') + '. Geography: ' + (i.geography || 'not set') + '. Language: ' + (i.language || 'not set') + '. Coverage manifest ' + (i.manifest.approved ? 'approved ' + day(i.manifest.at) : 'not approved') + (i.manifest.note ? '. Note: ' + i.manifest.note : '') + '.');
  var obs = 0, rev = 0; uniq.forEach(function (s) { (s.obs || []).forEach(function (o) { if (o.status !== 'rejected') { obs++; if (o.status !== 'auto') rev++; } }); });
  p(rev + ' of ' + obs + ' tag observations have been confirmed or added by a person. The rest are automated and unreviewed.');
  B.push({ k: 'table', head: ['Brand', 'Role', 'Sources', 'Unique', 'Duplicates', 'Not analysed'], rows: C.manifest(i.brands.filter(function (b) { return b.name; }), all).map(function (r) { return [r.brand.name, ROLES[r.brand.role], r.total, r.unique, r.dup, r.failed]; }) });
  B.push({ k: 'h3', t: 'Source register' });
  B.push({ k: 'table', head: ['ID', 'Brand', 'Type', 'Channel', 'Captured', 'Rights', 'Status', 'Hash'], rows: all.map(function (s) { return [s.id, bname(s.brandId), C.TYPES[s.type] || s.type, s.channel || '', s.capturedAt || '', RIGHTS[s.rights] || s.rights, s.parse !== 'ok' ? 'Not analysed' : s.dupOf ? 'Duplicate of ' + s.dupOf : s.variantOf ? 'Variant of ' + s.variantOf : s.excluded ? 'Excluded' : C.coded(s) ? 'Coded (' + s.coded.method + ')' : 'Not coded', (s.hash || '').slice(0, 12)]; }) });
  return B;
}
var ROUTES = { reinforce: 'Reinforce: existing assets are underused', refine: 'Refine: the problem is execution', reposition: 'Reposition: associations or proposition need investigating', reinvent: 'Reinvent: a fundamental strategic change merits investigation', none: 'No change recommended on this evidence' };
function blocksDom(B) {
  return B.map(function (b) {
    if (b.k === 'table') return h('div', { class: 'scroll' }, h('table', null, h('thead', null, h('tr', null, b.head.map(function (x) { return h('th', { scope: 'col' }, x); }))), h('tbody', null, b.rows.map(function (r) { return h('tr', null, r.map(function (x) { return h('td', /^[\w-]{1,12}$/.test(String(x)) ? { class: 'nw' } : null, x); })); }))));
    if (b.k === 'stamp') return h('p', { class: 'stamp' }, b.t);
    if (b.k === 'lab') return h('p', { class: 'lab' }, b.t);
    return h(b.k, null, b.t);
  });
}
function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function blocksMd(B) {
  return B.map(function (b) {
    var cell = function (x) { return String(x == null ? '' : x).replace(/\|/g, '/').replace(/\n/g, ' '); };
    if (b.k === 'table') return '| ' + b.head.join(' | ') + ' |\n|' + b.head.map(function () { return ' --- |'; }).join('') + '\n' + b.rows.map(function (r) { return '| ' + r.map(cell).join(' | ') + ' |'; }).join('\n');
    return b.k === 'h1' ? '# ' + b.t : b.k === 'h2' ? '## ' + b.t : b.k === 'h3' ? '### ' + b.t : b.k === 'lab' || b.k === 'stamp' ? '**' + b.t + '**' : b.t;
  }).join('\n\n') + '\n';
}
function blocksHtml(B, title) {
  return '<!DOCTYPE html><html lang="en-GB"><head><meta charset="utf-8"><title>' + esc(title) + '</title><style>body{font:16px/1.55 Epilogue,system-ui,sans-serif;color:#19172A;max-width:820px;margin:40px auto;padding:0 24px}h1{font-size:38px;line-height:1.05;font-weight:500;letter-spacing:-.035em}h2{font-weight:500;letter-spacing:-.025em;font-size:25px;margin-top:40px;padding-top:12px;border-top:2px solid #19172A}h3{font-size:18px;margin-top:26px}table{border-collapse:collapse;width:100%;font-size:13px;margin:10px 0 16px}th,td{text-align:left;padding:7px 9px;border-top:1px solid #B9B8BF;vertical-align:top}thead th{border-top:2px solid #19172A}.lab{font-weight:600;font-size:14px;margin:14px 0 2px}.stamp{display:inline-block;background:#F0A7A1;padding:4px 10px;font-weight:500;font-size:13px}</style></head><body>' +
    B.map(function (b) {
      if (b.k === 'table') return '<table><thead><tr>' + b.head.map(function (x) { return '<th>' + esc(x) + '</th>'; }).join('') + '</tr></thead><tbody>' + b.rows.map(function (r) { return '<tr>' + r.map(function (x) { return '<td>' + esc(x) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>';
      if (b.k === 'lab' || b.k === 'stamp') return '<p class="' + b.k + '">' + esc(b.t) + '</p>';
      return '<' + b.k + '>' + esc(b.t) + '</' + b.k + '>';
    }).join('\n') + '</body></html>';
}
function csv(rows) { return rows.map(function (r) { return r.map(function (x) { x = String(x == null ? '' : x); return /[",\n]/.test(x) ? '"' + x.replace(/"/g, '""') + '"' : x; }).join(','); }).join('\n') + '\n'; }
async function download(name, data) {
  if (!S.dl) return toast('Saving files is not available in this view.');
  try { await S.dl.save({ filename: name, data: data }); log('Exported', name); save(); }
  catch (e) { if (e && e.code !== 'declined') toast(e && e.code === 'host_unavailable' ? 'This app cannot save files. Open the page in a browser to export.' : 'The file could not be saved.'); }
}
function viewPlan(i) {
  var acc = accepted(), checks = [
    ['Coverage manifest approved', i.manifest.approved], ['At least one finding accepted, and none waiting for a second look', acc.length > 0 && !acc.some(function (f) { return f.stale; })],
    ['Every intervention signed off', i.interventions.length > 0 && i.interventions.every(function (v) { return v.signedOff; })], ['Executive diagnosis written', !!(i.plan.diagnosis || '').trim()]];
  var ready = checks.every(function (c) { return c[1]; }), slug = (i.name || 'investigation').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'investigation', B = reportBlocks(i);
  var touch = function () { i.report.approved = false; save(); };
  var action = function (a) {
    return h('div', { class: 'form', style: 'align-items:end' }, field('Horizon', a, 'horizon', { id: a.id, options: { '30': '30 days', '90': '90 days', '365': '365 days' }, after: touch }), field('Owner', a, 'owner', { id: a.id, after: touch }), field('Action', a, 'text', { id: a.id, wide: true, after: touch }), field('Budget', a, 'budget', { id: a.id, hint: 'supplied by the client; never estimated here', after: touch }),
      h('div', null, twoStep('Remove', 'Confirm remove', function () { i.plan.actions = i.plan.actions.filter(function (x) { return x !== a; }); touch(); render(); })));
  };
  var themeRows = function () { var all = sources(), cols = [subject()].concat(directs()); return [['Theme', 'Dimension'].concat(cols.map(function (b) { return b.name + ' n'; }), cols.map(function (b) { return b.name + ' N'; }))].concat(book().map(function (t) { var m = cols.map(function (b) { return C.prevalence(all, t, { brandId: b.id, types: C.EXPRESSED }); }); return [t.name, C.DIMS[t.dim]].concat(m.map(function (x) { return x.n; }), m.map(function (x) { return x.N; })); })); };
  if ((S.ui.planTab || 'iv') === 'plan') return h('div', { class: 'stack' },
    h('div', { class: 'card stack tight' }, h('h3', { class: 'h3' }, 'Executive diagnosis'),
      i.plan.diagnosisBy === 'claude' ? h('p', null, chip('Drafted by AI: edit before approving', 'warn')) : null,
      field('The objective, the three or four findings that matter, the recommendation, the decisions requested', i.plan, 'diagnosis', { id: 'plan', area: true, rows: 7, after: function () { i.plan.diagnosisBy = ''; touch(); } }),
      i.decisionType === 'rebrand' ? field('Rebrand route', i.plan, 'route', { id: 'plan', options: Object.assign({ '': 'Not decided' }, ROUTES), after: touch, hint: 'recommend against unnecessary change where the evidence points that way' }) : null,
      field('Caveats and unresolved evidence gaps', i.plan, 'caveats', { id: 'plan', area: true, rows: 3, after: touch }),
      S.ai ? h('div', null, btn('Draft the diagnosis with AI', draftDiagnosis, { s: true, line: true, disabled: !acc.length, id: 'draft-diag' })) : null),
    h('div', { class: 'card stack tight' }, h('h3', { class: 'h3' }, 'Investment roadmap'), i.plan.actions.length ? h('div', { class: 'rows' }, i.plan.actions.map(action)) : h('p', { class: 'small sub' }, 'No actions yet.'),
      h('div', null, btn('Add an action', function () { i.plan.actions.push({ id: uid('act'), horizon: '30', text: '', owner: '', budget: '' }); touch(); render(); }, { s: true, line: true, id: 'add-action' }))));
  return h('div', { class: 'stack' },
    h('div', { class: 'card stack tight' }, h('h3', { class: 'h3' }, i.report.approved ? 'Version ' + i.report.version + ' approved' : 'Approve before anything leaves the studio'),
      h('div', { class: 'rows small' }, checks.map(function (c) { return h('div', { class: 'row' }, chip(c[1] ? 'Done' : 'To do', c[1] ? 'ok' : 'warn'), c[0]); })),
      h('div', { class: 'row' }, i.report.approved ? btn('Withdraw approval', function () { i.report.approved = false; log('Report approval withdrawn', 'By strategist'); save(); render(); }, { s: true, line: true }) :
        btn('Approve this version', function () { i.report.approved = true; i.report.version = (i.report.version || 0) + 1; i.report.at = now(); log('Report approved', 'Version ' + i.report.version); save(); render(); }, { disabled: !ready, id: 'approve-report' }),
        !ready ? h('span', { class: 'small sub' }, 'Exports open once every line above is done.') : null),
      h('div', { class: 'row' },
        btn('Export as HTML', function () { download(slug + '-brand-development-plan-v' + i.report.version + '.html', blocksHtml(B, 'Brand Development Plan: ' + i.name)); }, { s: true, disabled: !i.report.approved || !S.dl, id: 'ex-html' }),
        btn('Export as Markdown', function () { download(slug + '-brand-development-plan-v' + i.report.version + '.md', blocksMd(B)); }, { s: true, line: true, disabled: !i.report.approved || !S.dl, id: 'ex-md' }),
        btn('Source register CSV', function () { var t = B.filter(function (b) { return b.k === 'table' && b.head[0] === 'ID'; })[0]; download(slug + '-source-register.csv', csv([t.head].concat(t.rows))); }, { s: true, line: true, disabled: !i.report.approved || !S.dl, id: 'ex-src' }),
        btn('Theme table CSV', function () { download(slug + '-themes.csv', csv(themeRows())); }, { s: true, line: true, disabled: !i.report.approved || !S.dl, id: 'ex-themes' })),
      h('p', { class: 'small sub' }, (S.dl ? '' : 'Saving files is not available in this view. ') + 'The HTML export opens in Word and prints to PDF. Native Word and PDF export are not built yet.' + (i.demo ? ' Demonstration exports carry the fictional-data label.' : ''))),
    h('div', null, h('p', { class: 'label', style: 'margin-bottom:10px' }, 'Preview'), h('div', { class: 'doc' }, h('div', { class: 'tile' }, hingeSvg(1, 1, 'More & Other')), blocksDom(B))));
}

/* ---------- method ---------- */
function viewMethod(i) {
  var c = i.cfg || (i.cfg = {}), view = cfg(), N = { name: '', dim: 'functional', kind: 'objective', on: 'text', def: '', hints: '' };
  var num = function (label, key, hint) { var o = { v: view[key] }; return field(label, o, 'v', { id: key, type: 'number', step: key === 'minAssets' || key === 'minBrandAssets' || key === 'rareMinN' || key === 'reviewMinN' ? 1 : 0.05, min: 0, hint: hint, after: function () { if (isFinite(o.v) && o.v >= 0) { c[key] = o.v; log('Threshold changed', key + ' = ' + o.v); C.dedup(sources(), cfg()); save(); } } }); };
  var connectors = [['Client uploads: text, PDF text layer, images', 'Working', ''], ['Pasted text and CSV import of manual captures', 'Working', ''], ['Websites', 'Not available', 'This page cannot reach other sites. Manual capture only.'], ['Meta Ad Library, Google Ads Transparency Center, LinkedIn Ad Library', 'Manual only', 'Capture by hand and import. No API connection.'], ['Google Trends and Search Console exports', 'Not built', ''], ['PowerPoint, Word, video frames, audio, OCR', 'Not built', 'These files are recorded as not analysed.'], ['Image and text embeddings, visual similarity', 'Not built', 'Resemblance is lexical and verbal only.'], ['Teams, client reviewers, tenant isolation, billing', 'Not built', 'Cases are private to one account.'], ['Monitoring and review of proposed work', 'Not built', 'Baselines and report versions are recorded ready for it.']];
  return h('div', { class: 'stack' },
    head('Reference', 'How the numbers are made', 'Every threshold is a starting point. Change any of them to suit the category, and the change is recorded in the audit trail.'),
    h('div', { class: 'card stack tight' }, h('h3', { class: 'h3' }, 'Working thresholds'),
      h('div', { class: 'form' }, num('Smallest denominator for a finding', 'minAssets', 'assets'), num('Assets a brand needs to be compared', 'minBrandAssets', 'assets'), num('Convention: subject share at least', 'sharedSubject', '0 to 1'), num('Convention: competitor presence at least', 'sharedPresence', '0 to 1'), num('Rare: competitor presence at most', 'rarePresenceMax', '0 to 1'), num('Review gap: share of reviews at least', 'reviewShare', '0 to 1'), num('Review gap and drift: own assets at most', 'expressedMax', '0 to 1'), num('Proof gap: unsupported share at least', 'proofGap', '0 to 1'), num('Close-pair lexical similarity', 'simThreshold', '0 to 1'), num('Variant: shared wording at least', 'nearDup', '0 to 1')),
      h('p', { class: 'small sub' }, 'Changing a threshold changes which patterns are proposed. Run the analysis again afterwards; accepted findings whose numbers move are flagged for a second look.')),
    h('div', { class: 'card stack tight' }, h('h3', { class: 'h3' }, 'Codebook v' + C.CODEBOOK_VERSION + ((i.customTags || []).length ? ' plus ' + plural(i.customTags.length, 'custom code') : '')),
      h('p', { class: 'small sub' }, 'Objective codes record that something is present. Interpretive codes are a reading of tone or intent and deserve more scepticism. The keyword rules are shown so you can see exactly why a rule fired.'),
      h('div', { class: 'scroll' }, h('table', null, h('thead', null, h('tr', null, ['ID', 'Code', 'Dimension', 'Kind', 'Definition', 'Not', 'Keyword rules'].map(function (x) { return h('th', { scope: 'col' }, x); }))),
        h('tbody', null, book().map(function (t) { return h('tr', null, h('td', null, t.id), h('th', { scope: 'row' }, t.name), h('td', null, C.DIMS[t.dim]), h('td', null, t.kind === 'interpretive' ? 'Interpretive' : 'Objective'), h('td', null, t.def), h('td', null, t.excl || ''), h('td', { class: 'small', style: 'min-width:250px;word-break:break-word' }, (t.hints || []).join('  ·  '))); })))),
      h('details', null, h('summary', null, 'Add a custom code for this investigation'), h('div', { class: 'form', style: 'margin-top:8px' },
        field('Name', N, 'name', { id: 'newt', after: function () {} }), field('Dimension', N, 'dim', { id: 'newt', after: function () {}, options: C.DIMS }), field('Kind', N, 'kind', { id: 'newt', after: function () {}, options: { objective: 'Objective', interpretive: 'Interpretive' } }), field('Read from', N, 'on', { id: 'newt', after: function () {}, options: { text: 'Source text', visual: 'Visual note' } }),
        field('Definition', N, 'def', { id: 'newt', after: function () {}, wide: true }), field('Keywords, separated by commas', N, 'hints', { id: 'newt', after: function () {}, wide: true, hint: 'plain words or phrases; optional' }),
        h('div', null, btn('Add code', function () {
          if (!N.name || !N.def) return toast('A code needs a name and a definition.');
          i.customTags = i.customTags || []; i.customTags.push({ id: 'CUSTOM.' + (i.customTags.length + 1), name: N.name, dim: N.dim, kind: N.kind, on: N.on, def: N.def, excl: '', hints: N.hints.split(',').map(function (x) { return x.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).filter(Boolean) });
          log('Custom code added', N.name + '. Earlier coding does not include it: re-code to compare like with like.'); save(); render(); toast('Code added. Assets coded before now were not checked for it, so re-code before comparing.');
        }, { s: true, id: 'add-code' }))))),
    h('div', { class: 'card stack tight' }, h('h3', { class: 'h3' }, 'Sources and connectors'), h('div', { class: 'scroll' }, h('table', null, h('tbody', null, connectors.map(function (r) { return h('tr', null, h('th', { scope: 'row' }, r[0]), h('td', null, chip(r[1], r[1] === 'Working' ? 'ok' : 'warn'), r[2] ? ' ' + r[2] : '')); }))))),
    h('div', { class: 'card stack tight' }, h('h3', { class: 'h3' }, 'Audit trail'), i.audit.length ? h('div', { class: 'scroll', style: 'max-height:360px;overflow-y:auto' }, h('table', null, h('thead', null, h('tr', null, h('th', { scope: 'col' }, 'When'), h('th', { scope: 'col' }, 'What'), h('th', { scope: 'col' }, 'Detail'))), h('tbody', null, i.audit.slice().reverse().map(function (a) { return h('tr', null, h('td', { style: 'white-space:nowrap' }, a.t.slice(0, 16).replace('T', ' ')), h('th', { scope: 'row' }, a.action), h('td', null, a.detail)); })))) : h('p', { class: 'small sub' }, 'Nothing recorded yet.')));
}

/* ---------- render and boot ---------- */
var VIEW = { overview: viewOverview, brief: viewSetup, evidence: viewEvidencePage, compare: viewComparePage, findings: viewFindings, plan: viewPlanPage, method: viewMethod };
var OLD = { setup: 'brief', coverage: 'evidence', category: 'compare', assets: 'compare', interventions: 'plan' };
function paintBusy() { var b = document.getElementById('busy'); if (!b) return; b.textContent = ''; b.hidden = !S.busy; if (S.busy) add(b, [h('div', { class: 'wrap' }, h('span', { role: 'status' }, S.busy.text + '…'), S.busy.stop ? btn('Stop', S.busy.stop, { s: true, line: true }) : null)]); }
function render() {
  var root = document.getElementById('app'), i = inv(), y = window.scrollY, focus = document.activeElement && document.activeElement.id;
  root.textContent = ''; paintSave(); paintBusy();
  var home = !i || S.view === 'investigations';
  document.body.className = home ? 'on-cob' : S.view === 'overview' ? 'on-cob in-case' : 'in-case';
  document.getElementById('demo').hidden = !(i && i.demo && !home);
  if (home) add(root, [viewHome()]);
  else if (S.view === 'overview') {
    add(root, [h('header', { class: 'case' }, h('div', { class: 'wrap' }, h('div', null, h('button', { type: 'button', class: 'link', id: 'back-all', onclick: function () { go('investigations'); } }, '← All investigations'), h('p', { class: 'k' }, (i.mode === 'preview' ? 'Intelligence preview' : 'Full brand investigation') + (i.category ? ' · ' + i.category : '')), h('h1', null, i.name || 'Untitled investigation'), i.objective ? h('p', { class: 'd' }, DECISIONS[i.decisionType] + ': ' + i.objective) : null), h('div', { class: 'hingebox' }, hingeBoard(i, journey(i))))),
      h('main', { class: 'band' }, h('div', { class: 'wrap' }, viewOverview(i)))]);
  } else {
    /* Each stage opens on its own ground of colour; the working area below it stays white. */
    var J = journey(i), view = (VIEW[S.view] || viewOverview)(i), top = view.firstElementChild;
    if (top && top.classList.contains('head')) top.remove(); else top = null;
    add(root, [
      h('nav', { class: 'steps', 'aria-label': 'Stages of the investigation' }, h('div', { class: 'wrap' },
        h('button', { type: 'button', class: 'crumb', id: 'tab-overview', onclick: function () { go('overview'); } }, '← ' + (i.name || 'Untitled')),
        h('ol', null, STEPS.map(function (s, k) { var st = J[s[0]]; return h('li', null, h('button', { type: 'button', id: 'tab-' + s[0], class: st.s, 'aria-current': S.view === s[0] ? 'step' : null, onclick: function () { go(s[0]); } }, h('span', { class: 'no', 'aria-hidden': 'true' }, st.s === 'done' ? '✓' : k + 1), s[1], h('span', { class: 'vh' }, ', ' + STATE_LABEL[st.s]))); })))),
      top ? h('header', { class: 'stage st-' + S.view }, h('div', { class: 'wrap' }, top)) : null,
      h('main', { class: 'band' }, h('div', { class: 'wrap' }, view))]);
    var cur = document.getElementById('tab-' + S.view); if (cur && cur.scrollIntoView && render.viewChanged) cur.scrollIntoView({ block: 'nearest', inline: 'center' });
  }
  growAll(root);
  if (render.viewChanged) { window.scrollTo(0, 0); render.viewChanged = false; } else window.scrollTo(0, y);
  if (focus) { var el = document.getElementById(focus); if (el && el.focus) try { el.focus({ preventScroll: true }); } catch (e) {} }
}
/* Text areas grow to show everything in them. */
function grow(t) { t.style.height = 'auto'; if (t.scrollHeight) t.style.height = t.scrollHeight + 2 + 'px'; }
function growAll(box) { Array.prototype.forEach.call(box.querySelectorAll('textarea'), grow); }
document.addEventListener('input', function (e) { if (e.target.tagName === 'TEXTAREA') grow(e.target); });
document.addEventListener('toggle', function (e) { if (e.target.open) growAll(e.target); }, true);
function go(view) {
  view = OLD[view] || view;
  if (view === 'investigations') S.cur = null;
  if (view !== S.view) { S.ui.finding = null; S.ui.rejecting = null; if (view !== 'plan') S.ui.iv = null; }
  S.view = view; render.viewChanged = true;
  try { if (location.hash !== '#' + view) location.hash = view; } catch (e) {}
  try { localStorage.setItem('ba-cur', S.cur || ''); } catch (e) {}
  render();
}
window.addEventListener('hashchange', function () { var v = location.hash.slice(1); v = OLD[v] || v; if (v === 'investigations' || (VIEW[v] && inv())) { if (v !== S.view) go(v); } });
window.addEventListener('pagehide', function () { Store.flush(); });
document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') Store.flush(); });
document.getElementById('home').addEventListener('click', function (e) { e.preventDefault(); go('investigations'); });
(async function boot() {
  render();
  await loadDemo(); render();
  await Store.init();
  try { var own = await Store.loadInvs(); own.forEach(function (i) { if (!i.demo && i.id) S.invs.push(i); }); } catch (e) { S.loadError = true; }
  try { var want = location.hash.slice(1), last = localStorage.getItem('ba-cur'); want = OLD[want] || want; if (VIEW[want] && last && S.invs.some(function (i) { return i.id === last; })) await openInv(last, want); else render(); } catch (e) { render(); }
  if (window.claude && claude.use) {
    claude.use('sample').then(function (s) { S.ai = s; if (s) render(); });
    claude.use('downloads').then(function (d) { S.dl = d; if (d) render(); });
  }
})();
