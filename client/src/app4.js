/* ---------- framework lenses ---------- */
function sv(tag, a, text) { var e = document.createElementNS('http://www.w3.org/2000/svg', tag); for (var k in a) e.setAttribute(k, a[k]); if (text != null) e.textContent = text; return e; }
function gridSvg(points, xLabel, yLabel, quads, title) {
  var s = sv('svg', { viewBox: '0 0 340 330', role: 'img', 'aria-label': title, class: 'grid' }), x0 = 44, y0 = 14, W = 280, H = 270;
  s.append(sv('rect', { x: x0, y: y0, width: W, height: H, fill: '#fff', stroke: '#19172A', 'stroke-width': 1.5 }));
  s.append(sv('line', { x1: x0 + W / 2, y1: y0, x2: x0 + W / 2, y2: y0 + H, stroke: '#B9B8BF', 'stroke-width': 1.5 })); s.append(sv('line', { x1: x0, y1: y0 + H / 2, x2: x0 + W, y2: y0 + H / 2, stroke: '#B9B8BF', 'stroke-width': 1.5 }));
  if (quads) [[quads[0], x0 + 8, y0 + 16], [quads[1], x0 + W / 2 + 8, y0 + 16], [quads[2], x0 + 8, y0 + H - 8], [quads[3], x0 + W / 2 + 8, y0 + H - 8]].forEach(function (q) { s.append(sv('text', { x: q[1], y: q[2], 'font-size': 10.5, 'font-weight': 500, fill: '#45435A' }, q[0])); });
  [0, 50, 100].forEach(function (v) { s.append(sv('text', { x: x0 + W * v / 100, y: y0 + H + 14, 'font-size': 10, 'text-anchor': 'middle', fill: '#45435A' }, v + '%')); s.append(sv('text', { x: x0 - 6, y: y0 + H - H * v / 100 + 3, 'font-size': 10, 'text-anchor': 'end', fill: '#45435A' }, v + '%')); });
  s.append(sv('text', { x: x0 + W / 2, y: y0 + H + 30, 'font-size': 11, 'font-weight': 500, 'text-anchor': 'middle', fill: '#19172A' }, xLabel));
  s.append(sv('text', { x: 12, y: y0 + H / 2, 'font-size': 11, 'font-weight': 500, 'text-anchor': 'middle', fill: '#19172A', transform: 'rotate(-90 12 ' + (y0 + H / 2) + ')' }, yLabel));
  points.forEach(function (p, k) { var cx = x0 + W * p.x / 100, cy = y0 + H - H * p.y / 100; s.append(sv('rect', { x: cx - 10, y: cy - 10, width: 20, height: 20, fill: '#1D2CC4' })); s.append(sv('text', { x: cx, y: cy + 4, 'font-size': 11, 'font-weight': 500, 'text-anchor': 'middle', fill: '#EFE6D6' }, k + 1)); });
  return s;
}
function nN(m) { return m.N ? m.n + '/' + m.N : 'n/a'; }
function lensTable(caption, headCells, rows) { return h('div', { class: 'scroll' }, h('table', null, h('caption', { class: 'vh' }, caption), h('thead', null, h('tr', null, headCells.map(function (x) { return h('th', { scope: 'col' }, x); }))), h('tbody', null, rows))); }
function viewFrameworks(i) {
  var U = S.ui, id = U.lens || 'eb', L = C.LENSES.filter(function (l) { return l.id === id; })[0], all = sources(), c = cfg(), sub = subject(), body = [];
  var names = C.LENSES.reduce(function (o, l) { o[l.id] = l.name; return o; }, {});
  if (id === 'eb') {
    var eb = C.lensEB(i, all, book(), c), scored = eb.assets.filter(function (a) { return a.quadrant; }), proxy = eb.assets.filter(function (a) { return a.adoption != null && a.rarity != null; });
    var legend = function (list, fn) { return h('ol', { class: 'small', style: 'margin:0;padding-left:20px' }, list.map(function (a) { return h('li', null, h('strong', null, a.asset.name), ' · ' + fn(a)); })); };
    body.push(h('div', { class: 'card stack tight' }, h('h3', { class: 'h3' }, 'Distinctive asset grid'),
      scored.length ? [h('p', { class: 'small sub' }, 'Plotted from the buyer research scores you entered. Quadrant names are those of the Ehrenberg-Bass grid, with 50% as the midpoint.'),
        gridSvg(scored.map(function (a) { return { x: a.uniq, y: a.fame }; }), 'Uniqueness', 'Fame', ['Avoid solo use', 'Use or lose', 'Ignore or test', 'Investment potential'], 'Distinctive asset grid from buyer research'),
        legend(scored, function (a) { return 'fame ' + a.fame + '%, uniqueness ' + a.uniq + '%: ' + a.quadrant + (a.asset.surveySource ? ' (' + a.asset.surveySource + ')' : ''); })] :
        h('p', { class: 'note warn small' }, 'No buyer research scores entered yet, so the true grid cannot be drawn. Fame is the share of category buyers who link the asset to ' + sub.name + ' unprompted; uniqueness is ' + sub.name + '’s share of all the brands they name for it.'),
      eb.assets.length ? h('div', null, btn(scored.length ? 'Edit research scores' : 'Enter research scores', function () { U.cmpTab = 'assets'; render.viewChanged = true; render(); }, { s: true, line: true, id: 'to-scores' })) : h('p', { class: 'small sub' }, 'Add assets on the Assets tab first.')));
    if (proxy.length) body.push(h('div', { class: 'card stack tight' }, h('h3', { class: 'h3' }, 'A proxy from the communications'),
      h('p', { class: 'note warn small' }, 'This is not the Ehrenberg-Bass measure. It shows how consistently ' + sub.name + ' uses each asset and how rare a matching code is among direct competitors in the sample. It says nothing about what buyers recognise.'),
      gridSvg(proxy.map(function (a) { return { x: a.rarity, y: a.adoption }; }), 'Rarity among competitors (sample)', 'Own use', null, 'Proxy grid from communications'),
      legend(proxy, function (a) { return 'used in ' + nN(a.use) + ' own assets; ' + nN(a.pres) + ' competitors use a matching code'; })));
    body.push(h('div', { class: 'card stack tight' }, h('h3', { class: 'h3' }, 'Category entry points in the work'),
      eb.ceps.length ? [h('p', { class: 'small sub' }, 'The buying situations each brand links itself to in what it says. Breadth of links in communications is an input to mental availability; what buyers actually recall needs a survey.'),
        lensTable('Category entry points by brand', ['Entry point'].concat(eb.brands.map(function (b) { return b.name; })), eb.ceps.map(function (r) { return h('tr', null, h('th', { scope: 'row' }, r.tag.name), r.cells.map(function (m, k) { return h('td', { class: m.N < c.minBrandAssets ? 'na' : '' }, nN(m), m.N >= c.minBrandAssets ? bar(m, k === 0) : null); })); })
          .concat([h('tr', { class: 'dim' }, h('th', { scope: 'row' }, 'Entry points linked'), eb.breadth.map(function (b) { return h('th', null, b.thin ? 'too few assets' : b.n + ' of ' + b.N); }))]))] :
        h('p', { class: 'note info small' }, 'No entry points defined yet. They are specific to each category: the occasions, needs and triggers that start a purchase (why, when, where, with whom, with what). Add each one as a custom code in the "Category entry points" dimension on the Method screen, then code the evidence again.')));
  } else if (id === 'md') {
    var md = C.lensMD(i, all, book(), c);
    var list = function (title, note, items, fn, empty) { return h('div', { class: 'card stack tight' }, h('h3', { class: 'h3' }, title), h('p', { class: 'small sub' }, note), items.length ? h('div', { class: 'rows small' }, items.map(fn)) : h('p', { class: 'note info small' }, empty)); };
    body.push(list('What only ' + sub.name + ' says', 'Claims in at least two of its assets that at most ' + C.pct(c.rarePresenceMax) + ' of direct competitors make.', md.own, function (x) { return h('div', null, h('strong', null, x.tag.name), ' · ' + nN(x.sub) + ' own assets, ' + nN(x.pres) + ' competitors. Proof alongside in ' + x.proved + ' of ' + x.sub.n + '. ', h('span', { class: 'row chips' }, x.sub.ids.slice(0, 4).map(srcChip))); }, 'On this evidence ' + sub.name + ' makes no claim that its direct competitors do not also make. For this school, that is the finding.'));
    body.push(list('What everyone says', 'Claims ' + sub.name + ' makes that at least ' + C.pct(c.sharedPresence) + ' of direct competitors also make. Points of parity may be needed to be considered at all.', md.parity, function (x) { return h('div', null, h('strong', null, x.tag.name), ' · ' + nN(x.sub) + ' own assets, ' + nN(x.pres) + ' competitors'); }, 'No shared claims met the threshold.'));
    body.push(list('What one rival says alone', 'Claims a single direct competitor makes in at least two assets, and ' + sub.name + ' never does.', md.rivals, function (x) { return h('div', null, h('strong', null, bname(x.brandId) + ': ' + x.tag.name), ' · ' + nN(x.m) + ' of its assets ', h('span', { class: 'row chips' }, x.m.ids.slice(0, 3).map(srcChip))); }, 'No competitor holds a claim alone in this sample.'));
  } else if (id === 'bs') {
    var bs = C.lensBS(i, all, book(), c);
    body.push(h('div', { class: 'card stack tight' }, h('h3', { class: 'h3' }, 'Principles at work in the communications'), h('p', { class: 'small sub' }, 'Share of each brand’s unique coded text assets that use the principle, grouped from the codebook. Presence in the work is not evidence that it changes behaviour.'),
      lensTable('Behavioural principles by brand', ['Principle'].concat(bs.brands.map(function (b) { return b.name; })), bs.rows.map(function (r) { return h('tr', null, h('th', { scope: 'row' }, r.p.name, h('br'), h('span', { class: 'small sub', style: 'font-weight:400' }, r.p.after)), r.cells.map(function (m, k) { return h('td', { class: m.N < c.minBrandAssets ? 'na' : '' }, nN(m), m.N >= c.minBrandAssets ? bar(m, k === 0) : null); })); })),
      h('details', null, h('summary', null, 'Which codes make up each principle'), h('ul', { class: 'small' }, C.PRINCIPLES.map(function (p) { return h('li', null, p.name + ': ' + p.tags.map(function (t) { var x = tagById(t); return x ? x.name : t; }).join('; ')); })))));
  } else {
    var ls = C.lensLS(i, all, book(), c);
    body.push(h('div', { class: 'card stack tight' }, h('h3', { class: 'h3' }, 'Message mix by asset'), h('p', { class: 'small sub' }, 'Activation-led: a price or call to action with no emotional code. Brand-led: an emotional code with no price or call to action. Counts of unique coded text assets, not spend.'),
      lensTable('Message mix by brand', ['Brand', 'Activation-led', 'Brand-led', 'Both', 'Neither', 'Assets'], ls.map(function (r) { var thin = r.N < c.minBrandAssets; return h('tr', null, h('th', { scope: 'row' }, r.brand.name), [r.activation, r.brandLed, r.both, r.neither].map(function (n) { return h('td', { class: 'num' + (thin ? ' na' : '') }, n + (r.N && !thin ? ' (' + Math.round(100 * n / r.N) + '%)' : '')); }), h('td', { class: 'num' }, r.N)); })),
      h('p', { class: 'small sub' }, '"Neither" is mostly rational product description with no call to action: it is neither building feeling nor asking for a response.')));
  }
  return h('div', { class: 'stack' },
    h('p', null, 'Four schools of thought, each read against the same evidence. They disagree with one another, and none is the house view.'),
    seg(names, id, function (k) { U.lens = k; render(); }, 'Framework'),
    h('div', { class: 'card stack tight' }, h('h3', { class: 'h3' }, L.name), h('p', { class: 'small sub' }, L.after), h('div', { class: 'claim interp' }, h('p', { class: 'label' }, 'What it holds'), h('p', null, L.holds)), h('div', { class: 'claim counter' }, h('p', { class: 'label' }, 'Where it is contested'), h('p', null, L.contested))),
    body,
    h('p', { class: 'note small' }, h('span', { class: 'label' }, 'What this lens needs that is not here'), h('br'), L.needs),
    h('p', { class: 'small sub' }, 'Sources are named for attribution. Brand Advantage is not affiliated with or endorsed by these authors or institutions, and does not reproduce their proprietary measures.'));
}
function readingsBlock(f) {
  var r = C.readings(f, inv()); if (!r) return null;
  return h('details', { id: 'readings-' + f.id }, h('summary', null, 'How four schools of thought would read this'), h('div', { class: 'stack tight', style: 'margin-top:8px' },
    h('div', { class: 'rows small' }, r.lenses.map(function (l) { return h('div', null, h('span', { class: 'label' }, l.name), h('br'), l.text); })),
    h('div', { class: 'claim counter small' }, h('p', { class: 'label' }, 'Where they part company'), h('p', null, r.split)),
    h('p', { class: 'small sub' }, 'A summary of how each school would tend to read it, offered for debate. It is not a statement by the authors, and the judgement is still yours.')));
}
