/* ---------- shell ---------- */
var M_SVG = function (l, r, t) {
  var NS = 'http://www.w3.org/2000/svg', s = document.createElementNS(NS, 'svg'); s.setAttribute('viewBox', '-2 -2 1704 1004'); s.setAttribute('aria-hidden', 'true');
  [[l, 'M680 1000L350 515L350 1000L0 1000L0 0L390 0L849 675L853 674L853 1000Z'], [r, 'M1350 1000L1350 515L1020 1000L850 1000L850 676L1310 0L1700 0L1700 1000Z'], [t, 'M850 679L388 0L1312 0Z']].forEach(function (p) { var e = document.createElementNS(NS, 'path'); e.setAttribute('fill', p[0]); e.setAttribute('d', p[1]); s.append(e); });
  return s;
};
function btn(label, fn, o) { o = o || {}; return h('button', { type: 'button', class: 'b' + (o.line ? ' line' : '') + (o.s ? ' s' : '') + (o.on ? ' on' : ''), id: o.id, disabled: o.disabled, title: o.title, onclick: fn }, label, o.arrow ? h('span', { class: 'ar', 'aria-hidden': 'true' }, '→') : null); }
function chip(text, cls) { return h('span', { class: 'chip' + (cls ? ' ' + cls : '') }, text); }
function head(kick, title, lede, cls) { if (head.off) return null; return h('div', { class: 'head' }, kick ? h('p', { class: 'kick' }, kick) : null, h('h2', { class: cls || 'h2' }, title), lede ? h('p', { class: 'lede' }, lede) : null); }
function field(label, obj, key, o) {
  o = o || {}; var id = 'f-' + key + '-' + (o.id || obj.id || 'x'), input;
  if (o.options) { input = h('select', { id: id }, Object.keys(o.options).map(function (k) { return h('option', { value: k }, o.options[k]); })); }
  else if (o.area) input = h('textarea', { id: id, rows: o.rows || 3, placeholder: o.ph });
  else input = h('input', { id: id, type: o.type || 'text', placeholder: o.ph, step: o.step, min: o.min, max: o.max });
  input.value = obj[key] == null ? '' : obj[key];
  input.addEventListener('change', function () { obj[key] = o.type === 'number' ? Number(input.value) : input.value; if (o.after) o.after(); else save(); if (o.rerender) render(); });
  return h('label', { class: 'f' + (o.wide ? ' wide' : ''), for: id }, h('span', null, label, o.hint ? h('span', { class: 'h' }, ' ' + o.hint) : null), input);
}
function twoStep(label, confirmLabel, fn, o) {
  var b = btn(label, function () { if (b.dataset.armed) return fn(); b.dataset.armed = '1'; b.firstChild.textContent = confirmLabel; setTimeout(function () { delete b.dataset.armed; if (b.firstChild) b.firstChild.textContent = label; }, 4000); }, Object.assign({ line: true, s: true }, o || {}));
  return b;
}
function seg(options, value, fn, label) { return h('div', { class: 'seg', role: 'group', 'aria-label': label }, Object.keys(options).map(function (k) { return h('button', { type: 'button', 'aria-pressed': String(k === value), onclick: function () { fn(k); } }, options[k]); })); }
function srcById(id) { return sources().filter(function (s) { return s.id === id; })[0]; }
function srcChip(id) { return h('button', { type: 'button', class: 'chip src', onclick: function () { showSource(id); }, title: 'Open ' + id }, id); }
function measure(m) { return m.value != null ? m.value : m.n + '/' + m.N; }
function bar(m, subj) { var p = m.N ? Math.round(100 * m.n / m.N) : 0; return h('div', { class: 'bar' + (subj ? ' subj' : ''), 'aria-hidden': 'true' }, h('i', { style: 'width:' + p + '%' })); }
function stateChips(s) {
  var out = [];
  if (s.parse !== 'ok') out.push(chip(s.parse === 'unsupported' ? 'Not analysed: unsupported file' : 'Not analysed: failed', 'bad'));
  if (s.dupOf) out.push(chip('Exact duplicate of ' + s.dupOf, 'warn'));
  if (s.variantOf) out.push(chip('Variant of ' + s.variantOf, 'warn'));
  if (s.excluded) out.push(chip('Excluded', 'warn'));
  if (C.unique(s)) out.push(C.coded(s) ? chip(s.coded.method === 'claude' ? 'Coded by Claude' : s.coded.method === 'rule' ? 'Coded by keyword rule' : 'Coded by hand', 'ok') : chip('Not coded yet'));
  return out;
}
function showSource(id) {
  var s = srcById(id), d = document.getElementById('dlg'); if (!s) return toast(id + ' is no longer in the evidence library.');
  d.textContent = '';
  add(d, [h('div', { class: 'in stack tight' },
    h('div', { class: 'row', style: 'justify-content:space-between' }, h('h2', { class: 'h3', id: 'dlg-t' }, s.id + ' · ' + bname(s.brandId)), btn('Close', function () { d.close(); }, { line: true, s: true })),
    h('div', { class: 'src' }, h('div', { class: 'meta' }, chip(C.TYPES[s.type] || s.type), s.channel ? chip(s.channel) : null, s.volume ? chip(String(s.volume).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + ' searches a month') : null, stateChips(s)),
      s.title ? h('p', { class: 'label' }, s.title) : null, s.text ? h('p', { class: 'quote', style: 'white-space:pre-wrap' }, s.text.slice(0, 4000) + (s.text.length > 4000 ? ' …' : '')) : null,
      s.image ? h('img', { class: 'thumb', src: s.image, alt: s.visual || 'Uploaded image for ' + s.id }) : null,
      s.visual ? h('p', { class: 'vis' }, 'Visual note: ' + s.visual) : null, s.parseNote ? h('p', { class: 'small sub' }, s.parseNote) : null),
    h('div', { class: 'row' }, (s.obs || []).filter(function (o) { return o.status !== 'rejected'; }).map(function (o) { var t = tagById(o.tag); return chip(t ? t.name : o.tag); })),
    h('p', { class: 'small sub' }, 'Captured ' + (s.capturedAt || 'date not recorded') + ' · ' + (RIGHTS[s.rights] || s.rights) + (s.hash ? ' · hash ' + s.hash.slice(0, 12) : '')))]);
  d.setAttribute('aria-labelledby', 'dlg-t'); d.showModal();
}
function gate(i) {
  if (i.manifest.approved) return null;
  return h('div', { class: 'card stack tight' }, h('h2', { class: 'h3' }, 'Approve the coverage manifest first'),
    h('p', null, i.manifest.stale ? 'The evidence changed after the manifest was approved, so approval was withdrawn.' : 'Analysis stays closed until someone has looked at what was collected, what is missing and what was left out.', ' A sparse, honest investigation is better than a complete-looking one.'),
    h('div', null, btn('Check coverage', function () { S.ui.evTab = 'coverage'; go('evidence'); }, { arrow: true })));
}

/* ---------- home ---------- */
function viewHome() {
  var own = S.invs.filter(function (i) { return !i.demo; });
  var card = function (i) {
    var n = (S.src[i.id] || []).filter(C.unique).length;
    return h('article', { class: 'card stack tight' },
      h('div', { class: 'bandtop', style: i.demo ? 'background:var(--pink)' : 'background:var(--cobalt);color:var(--cream)' }, h('span', null, i.demo ? 'Demonstration · fictional data' : (i.mode === 'preview' ? 'Intelligence preview' : 'Full brand investigation')), h('span', null, 'Updated ' + day(i.updatedAt))),
      h('h3', { class: 'h3' }, i.name || 'Untitled investigation'),
      h('div', { class: 'rows small' },
        h('div', null, h('span', { class: 'label' }, 'Decision'), h('br'), DECISIONS[i.decisionType] + (i.objective ? ': ' + i.objective : '')),
        h('div', null, h('span', { class: 'label' }, 'Category'), h('br'), i.category || 'Not set'),
        h('div', { class: 'row' }, chip(statusOf(i), i.report.approved ? 'ok' : ''), S.src[i.id] ? chip(plural(n, 'unique asset')) : null, chip(i.report.approved ? 'Report v' + i.report.version + ' approved' : 'Report not approved'))),
      h('div', { class: 'row' }, btn('Open', function () { openInv(i.id, 'overview'); }, { arrow: true, id: 'open-' + i.id }),
        i.demo ? null : twoStep('Delete', 'Confirm delete', function () { Store.delInv(i, S.src[i.id] || []); S.invs = S.invs.filter(function (x) { return x !== i; }); delete S.src[i.id]; render(); })));
  };
  var storeLine = Store.mode === 'account' ? (window.BA_HOSTED ? 'Your investigations are saved to your workspace and follow you across devices.' : 'Your investigations are saved privately to your Claude account and follow you across devices.') : Store.mode === 'browser' ? 'Storage on your Claude account was not available in this view, so investigations are saved in this browser only.' : Store.mode === 'starting' ? 'Connecting to storage.' : 'Storage is unavailable in this view. Anything you create will be lost when you close the page.';
  return h('main', { class: 'band' }, h('div', { class: 'wrap stack' },
    h('div', { class: 'head' }, h('p', { class: 'kick' }, 'Competitive brand intelligence'), h('h1', { class: 'h1' }, 'Investigations'),
      h('p', { class: 'lede' }, 'If competitors can offer much the same thing as you, what makes people want to choose you?')),
    h('div', { class: 'row' }, btn('New investigation', function () { var i = blankInv(); S.invs.push(i); S.src[i.id] = []; S.cur = i.id; resetUi(); log('Investigation created', ''); save(); go('brief'); }, { arrow: true, id: 'new-inv', disabled: Store.mode === 'starting' }), h('span', { class: 'small sub' }, storeLine)),
    S.loadError ? h('p', { class: 'note warn' }, 'Your saved investigations could not be loaded just now. They have not been deleted. Check your connection and reload.') : null,
    h('div', { class: 'grid2' }, S.invs.map(card)),
    !own.length && Store.mode !== 'starting' ? h('p', { class: 'note info' }, 'You have no investigations of your own yet. Open the demonstration to follow the whole path from source to brief, then start one with real material.') : null,
    h('div', { class: 'card' }, h('details', null, h('summary', null, 'What this first build does, and what it does not do yet'),
      h('div', { class: 'grid2', style: 'margin-top:12px' },
        h('div', null, h('p', { class: 'label' }, 'Working now'), h('ul', { class: 'small' }, ['Create an investigation with an approved comparison set', 'Paste, upload (text, PDF text, images) or CSV-import evidence, each with a stable source ID, rights flag and content hash', 'Exact-duplicate and variant detection, so repeats do not inflate counts', 'A coverage manifest that must be approved before analysis opens', 'A versioned codebook; keyword-rule coding, and Claude coding where every excerpt is checked against its source', 'Metrics with numerator, denominator and scope; thin evidence is left out, never shown as zero', 'Verbal resemblance, matched pairs side by side, recurring language', 'Asset inventory, findings review, interventions with commissioning briefs', 'A Brand Development Plan that needs approval before export'].map(function (x) { return h('li', null, x); }))),
        h('div', null, h('p', { class: 'label' }, 'Not built yet'), h('ul', { class: 'small' }, ['Website and ad-library collection: a page like this cannot reach other sites, so capture is manual', 'Visual similarity and embeddings: resemblance here is verbal and lexical only', 'PowerPoint, Word, video and OCR parsing', 'Teams, client reviewer access and tenant isolation: each person’s cases are private to their own account', 'Word and PDF export: this build exports HTML, Markdown and CSV', 'Monitoring, creative review, billing', 'A reviewed golden set to measure how reliable the automated coding is'].map(function (x) { return h('li', null, x); })),
          h('p', { class: 'small sub' }, 'This is a working slice to test the method. It is not the production stack described in the brief.')))))));
}

/* ---------- setup ---------- */
function viewSetup(i) {
  var sub = subject(), canSuggest = S.ai && i.name && i.category;
  var brandRow = function (b) {
    var n = sources().filter(function (s) { return s.brandId === b.id; }).length;
    return h('div', { class: 'form', style: 'align-items:end' },
      field(b.role === 'subject' ? 'Subject brand' : 'Comparator', b, 'name', { id: b.id, after: function () { if (b.role === 'subject') i.name = b.name; save(); }, rerender: b.role === 'subject' }),
      b.role === 'subject' ? h('p', { class: 'small sub' }, 'The brand under investigation.') : field('Role', b, 'role', { id: b.id, options: { direct: ROLES.direct, substitute: ROLES.substitute, aspirational: ROLES.aspirational }, after: function () { evidenceChanged('Comparator role changed'); }, rerender: true }),
      b.role === 'subject' ? null : field('Why it belongs in the set', b, 'note', { id: b.id, wide: true }),
      b.role === 'subject' ? null : h('div', { class: 'row wide' },
        h('label', { class: 'check' }, h('input', { type: 'checkbox', id: 'ap-' + b.id, checked: b.approved !== false, onchange: function (e) { b.approved = e.target.checked; log(b.approved ? 'Comparator approved' : 'Comparator approval removed', b.name); evidenceChanged('Comparison set changed'); render(); } }), 'Approved for this investigation'),
        b.origin === 'claude' ? chip('Suggested by Claude, unverified', 'warn') : null, b.role !== 'direct' ? chip('Adjacent: kept out of the direct benchmark') : null,
        twoStep('Remove', n ? 'It has ' + plural(n, 'source') + ': remove those first' : 'Confirm remove', function () { if (n) return; i.brands = i.brands.filter(function (x) { return x !== b; }); log('Comparator removed', b.name); save(); render(); })));
  };
  return h('div', { class: 'stack' },
    head('Stage 1 of 5', 'Brief', 'Start with the decision, not the data. Everything later is judged against what the business is trying to decide.'),
    h('div', { class: 'card stack tight' }, h('h3', { class: 'h3' }, 'The decision'),
      h('div', { class: 'form' },
        field('Brand under investigation', sub, 'name', { id: 'subject', after: function () { i.name = sub.name; save(); }, rerender: true }), field('Category', i, 'category', { rerender: true }),
        field('Decision the business faces', i, 'decisionType', { options: DECISIONS, rerender: true, wide: true }),
        field('Business objective', i, 'objective', { area: true, wide: true, ph: 'What is the business trying to achieve?', rerender: true })),
      h('details', null, h('summary', null, 'Scope: market, dates, success and exclusions'), h('div', { class: 'form', style: 'margin-top:8px' },
        field('Mode', i, 'mode', { options: { full: 'Full brand investigation', preview: 'Intelligence preview (public data, 1 to 3 findings)' } }), field('Brand website', i, 'url', { type: 'url', hint: 'kept as a reference' }),
        field('What success would look like', i, 'success', { area: true, rows: 2 }), field('Explicitly out of scope', i, 'outOfScope', { area: true, rows: 2 }),
        field('Geography', i, 'geography'), field('Language', i, 'language'),
        field('Evidence window from', i, 'periodFrom', { type: 'date' }), field('Evidence window to', i, 'periodTo', { type: 'date' })))),
    h('div', { class: 'card stack tight' }, h('h3', { class: 'h3' }, 'Who it is compared with'),
      h('p', { class: 'small sub' }, 'Benchmarks use approved direct competitors only. Substitutes and aspirational comparators are labelled and kept separate.'),
      i.brands.length > 1 ? h('div', { class: 'rows' }, i.brands.filter(function (b) { return b.role !== 'subject'; }).map(brandRow)) : null,
      h('div', { class: 'row' }, btn('Add a comparator', function () { i.brands.push({ id: uid('b'), name: '', role: 'direct', note: '', approved: true }); save(); render(); }, { line: true, s: true, id: 'add-brand' }),
        S.ai ? btn('Suggest with Claude', suggestCompetitors, { line: true, s: true, id: 'suggest', disabled: !canSuggest }) : null,
        S.ai && !canSuggest ? h('span', { class: 'small sub' }, 'Add the brand name and category first.') : null)),
    nextBar('evidence', 'add evidence'));
}

/* ---------- evidence ---------- */
function viewEvidence(i) {
  var all = sources(), U = S.ui, uniq = all.filter(C.unique), uncoded = uniq.filter(function (s) { return !C.coded(s); });
  var named = i.brands.filter(function (b) { return b.name; });
  if (!named.length) return h('div', { class: 'stack' }, head('Evidence', 'Name the subject brand first'), h('div', null, btn('Go to setup', function () { go('setup'); }, { arrow: true })));
  var A = U.add || (U.add = { brandId: named[0].id, type: 'ad', channel: '', rights: 'public-link', capturedAt: day(now()) });
  if (!brand(A.brandId)) A.brandId = named[0].id;
  var val = function (id) { var e = document.getElementById(id); return e ? e.value.trim() : ''; };
  var base = function () { return { brandId: A.brandId, type: A.type, channel: A.channel, rights: A.rights, capturedAt: A.capturedAt }; };
  var noSave = function () {};
  var shared = h('div', { class: 'form' },
    field('Brand', A, 'brandId', { id: 'add', after: noSave, options: named.reduce(function (o, b) { o[b.id] = b.name + ' (' + ROLES[b.role] + ')'; return o; }, {}) }),
    field('Source type', A, 'type', { id: 'add', after: noSave, options: C.TYPES, rerender: true }),
    field('Channel', A, 'channel', { id: 'add', after: noSave, ph: 'LinkedIn, Meta Ad Library, homepage…' }),
    field('Rights and access', A, 'rights', { id: 'add', after: noSave, options: { 'public-link': RIGHTS['public-link'], 'client-upload': RIGHTS['client-upload'], licensed: RIGHTS.licensed, unknown: RIGHTS.unknown } }),
    field('Captured on', A, 'capturedAt', { id: 'add', after: noSave, type: 'date' }));
  var panel;
  if (U.addTab === 'paste') panel = h('div', { class: 'stack tight' },
    h('div', { class: 'form' },
      h('label', { class: 'f', for: 'p-title' }, 'Title or label', h('input', { id: 'p-title', type: 'text' })), h('label', { class: 'f', for: 'p-url' }, h('span', null, 'Source link ', h('span', { class: 'h' }, 'kept as a reference')), h('input', { id: 'p-url', type: 'url' })),
      h('label', { class: 'f wide', for: 'p-text' }, 'Text exactly as it appears', h('textarea', { id: 'p-text', rows: 4 })),
      h('label', { class: 'f wide', for: 'p-vis' }, h('span', null, 'Visual note ', h('span', { class: 'h' }, 'what the image shows, in your words; optional')), h('input', { id: 'p-vis', type: 'text' })),
      A.type === 'review' ? h('label', { class: 'f', for: 'p-sent' }, 'Review sentiment', h('select', { id: 'p-sent' }, [['', 'Not recorded'], ['positive', 'Positive'], ['negative', 'Negative'], ['mixed', 'Mixed']].map(function (o) { return h('option', { value: o[0] }, o[1]); }))) : null),
    h('div', null, btn('Add source', async function () {
      if (!val('p-text') && !val('p-vis')) return toast('Add the text or a visual note.');
      var s = await addSource(Object.assign(base(), { title: val('p-title'), url: val('p-url'), text: val('p-text'), visual: val('p-vis'), sentiment: val('p-sent') }));
      evidenceChanged('Source added'); render(); toast(s.id + ' added' + (s.dupOf ? ' and flagged as an exact duplicate of ' + s.dupOf : s.variantOf ? ' and flagged as a variant of ' + s.variantOf : '') + '.');
    }, { id: 'add-paste' })));
  else if (U.addTab === 'upload') panel = h('div', { class: 'stack tight' },
    h('label', { class: 'f', for: 'u-files' }, h('span', null, 'Files ', h('span', { class: 'h' }, 'text, PDF with a text layer, PNG, JPEG or WebP; up to 20 MB each')), h('input', { id: 'u-files', type: 'file', multiple: true, accept: '.txt,.md,.pdf,.png,.jpg,.jpeg,.webp,.gif,.pptx,.docx' })),
    h('p', { class: 'small sub' }, 'Files are read in your browser. Any other file type is recorded as not analysed, so it shows up as a gap.'),
    h('div', null, btn('Add files', async function () {
      var fs = Array.prototype.slice.call(document.getElementById('u-files').files || []); if (!fs.length) return toast('Choose at least one file.');
      S.busy = { text: 'Reading ' + plural(fs.length, 'file') }; render(); var bad = 0;
      for (var k = 0; k < fs.length; k++) { var s = await ingestFile(fs[k], base()); if (s.parse !== 'ok') bad++; }
      S.busy = null; evidenceChanged('Files added'); render(); toast(plural(fs.length, 'file') + ' recorded' + (bad ? '; ' + bad + ' could not be analysed and ' + (bad === 1 ? 'is' : 'are') + ' marked as such.' : '.'));
    }, { id: 'add-files' })));
  else if (U.addTab === 'csv') panel = h('div', { class: 'stack tight' },
    h('p', { class: 'small' }, 'For manual captures from an ad library or review site. First row is the header. Required columns: brand, text. Optional: type, channel, title, visual, url, published, sentiment, volume. Types: ad, web, social, review, press, guideline, search. For search demand, put the search term in text and monthly searches in volume, and use the brand “category” for terms that name no brand. Brand names must match the approved set exactly.'),
    h('label', { class: 'f', for: 'c-file' }, 'CSV file', h('input', { id: 'c-file', type: 'file', accept: '.csv,text/csv' })),
    h('label', { class: 'f', for: 'c-text' }, 'Or paste CSV', h('textarea', { id: 'c-text', rows: 4, placeholder: 'brand,type,channel,text,visual' })),
    h('div', null, btn('Import rows', async function () {
      var f = (document.getElementById('c-file').files || [])[0], text = f ? await readAs(f, 'readAsText') : val('c-text'); if (!text) return toast('Choose a file or paste some rows.');
      var r = await importCsv(text, base()); evidenceChanged('CSV imported'); U.csvRejected = r.rejected; render(); toast(plural(r.added, 'row') + ' imported' + (r.rejected.length ? ', ' + r.rejected.length + ' rejected.' : '.'));
    }, { id: 'add-csv' })),
    U.csvRejected && U.csvRejected.length ? h('div', { class: 'note warn small' }, h('p', { class: 'label' }, 'Rows left out'), U.csvRejected.slice(0, 12).map(function (x) { return h('p', null, x); })) : null);
  else panel = h('div', { class: 'note warn' }, h('p', { class: 'label' }, 'Not available in this build'), h('p', { class: 'small' }, 'A page like this cannot reach other websites, so there is no automatic collection from sites, the Meta Ad Library, Google Ads Transparency Center or the LinkedIn Ad Library. Capture by hand: paste the text, upload a screenshot, and keep the link as the reference. Nothing is collected behind a login or paywall.'));

  var list = all.filter(function (s) {
    if (U.evBrand && s.brandId !== U.evBrand) return false; if (U.evType && s.type !== U.evType) return false;
    if (U.evState === 'uncoded') return C.unique(s) && !C.coded(s); if (U.evState === 'dup') return s.dupOf || s.variantOf; if (U.evState === 'problem') return s.parse !== 'ok' || s.excluded;
    return true;
  });
  var show = U.evMore ? list : list.slice(0, 12);
  var filter = function (id, key, opts, label) { var sel = h('select', { id: id, onchange: function () { U[key] = sel.value; render(); } }, opts.map(function (o) { return h('option', { value: o[0] }, o[1]); })); sel.value = U[key] || ''; return h('label', { class: 'f', for: id }, label, sel); };

  var problems = all.filter(function (s) { return s.parse !== 'ok'; }).length, dups = all.filter(function (s) { return s.dupOf || s.variantOf; }).length, filtered = U.evBrand || U.evType || U.evState;
  var codable = function (l) { return l.filter(function (s) { return s.text || s.visual; }).slice(0, 120); };
  return h('div', { class: 'stack' },
    all.length ? h('div', { class: 'row' }, chip(plural(uniq.length, 'unique asset'), 'ok'), dups ? chip(dups + ' duplicates or variants') : null, problems ? chip(problems + ' not analysed', 'bad') : null, uncoded.length ? chip(uncoded.length + ' not coded', 'warn') : chip('All coded', 'ok')) : null,
    uncoded.length ? h('div', { class: 'card stack tight' }, h('h3', { class: 'h3' }, plural(uncoded.length, 'asset') + ' not coded yet'),
      h('p', { class: 'small' }, 'Coding tags what each asset contains so brands can be compared. ' + (S.ai ? 'Claude reads each asset against the codebook, and any tag whose excerpt is not found word for word in the source is thrown away.' : 'Keyword rules give a quick first pass.') + ' You can correct any tag afterwards.'),
      h('div', { class: 'row' }, S.ai ? btn('Code with Claude', function () { codeClaude(codable(uncoded)); }, { id: 'code-claude' }) : null,
        btn('Code with keyword rules', function () { var n = codeRules(false); evidenceChanged('Assets coded'); render(); toast(plural(n, 'asset') + ' coded by keyword rule. Treat these as unreviewed.'); }, { line: !!S.ai, id: 'code-rules' }))) : null,
    U.addOpen || !all.length ? h('div', { class: 'card stack tight' }, h('div', { class: 'row', style: 'justify-content:space-between' }, h('h3', { class: 'h3' }, 'Add evidence'), all.length ? btn('Close', function () { U.addOpen = false; render(); }, { line: true, s: true }) : null),
      seg({ paste: 'Paste', upload: 'Upload files', csv: 'Import CSV', web: 'From a website' }, U.addTab, function (k) { U.addTab = k; render(); }, 'How to add evidence'), U.addTab === 'web' ? null : shared, panel) :
      h('div', null, btn('Add evidence', function () { U.addOpen = true; render(); }, { id: 'add-open', line: true })),
    all.length ? h('div', { class: 'card stack tight' },
      h('details', { open: !!filtered }, h('summary', null, 'Filter' + (filtered ? ': showing ' + list.length + ' of ' + all.length : '')), h('div', { class: 'form', style: 'margin-top:8px' }, filter('fl-b', 'evBrand', [['', 'All brands']].concat(named.map(function (b) { return [b.id, b.name]; })), 'Brand'), filter('fl-t', 'evType', [['', 'All types']].concat(Object.keys(C.TYPES).map(function (k) { return [k, C.TYPES[k]]; })), 'Type'), filter('fl-s', 'evState', [['', 'Everything'], ['uncoded', 'Not coded yet'], ['dup', 'Duplicates and variants'], ['problem', 'Not analysed or excluded']], 'Show'))),
      list.length ? h('div', { class: 'rows' }, show.map(sourceRow)) : h('p', { class: 'note info' }, 'Nothing matches these filters.'),
      list.length > show.length ? h('div', null, btn('Show all ' + list.length, function () { U.evMore = true; render(); }, { line: true, s: true })) : null) : null,
    uniq.length && !uncoded.length ? h('details', null, h('summary', null, 'Code everything again'), h('div', { class: 'row', style: 'margin-top:8px' },
      S.ai ? btn('Re-code all with Claude', function () { codeClaude(codable(uniq)); }, { s: true, line: true, id: 'recode-claude' }) : null,
      btn('Re-code all with keyword rules', function () { codeRules(true); evidenceChanged('Assets re-coded'); render(); }, { s: true, line: true }), h('span', { class: 'small sub' }, 'Tags you confirmed, rejected or added by hand are kept.'))) : null);
}
function sourceRow(s) {
  var det = h('details', { id: 'det-' + s.id });
  det.append(h('summary', null, 'Tags and record'));
  var fill = function () {
    if (det.dataset.built) return; det.dataset.built = '1';
    var obs = s.obs || [], sel = h('select', { id: 'tag-' + s.id, 'aria-label': 'Tag to add to ' + s.id }, h('option', { value: '' }, 'Add a tag…'), book().map(function (t) { return h('option', { value: t.id }, C.DIMS[t.dim] + ': ' + t.name); }));
    var re = function () { saveSrc(s); if (inv().report.approved) { inv().report.approved = false; } save(); S.ui.openSrc = s.id; render(); };
    add(det, [h('div', { class: 'stack tight', style: 'padding:6px 0 10px' },
      obs.length ? h('div', { class: 'rows small' }, obs.map(function (o) {
        var t = tagById(o.tag) || { name: o.tag, kind: '' };
        return h('div', { class: 'stack tight', style: 'gap:6px' },
          h('div', { class: 'row' }, chip(t.name, o.status === 'rejected' ? '' : 'ink'), chip(t.kind === 'interpretive' ? 'Interpretive' : 'Objective'), chip(o.status === 'rejected' ? 'Rejected by you' : o.status === 'confirmed' ? 'Confirmed by you' : o.status === 'manual' ? 'Added by you' : (o.method === 'claude' ? 'Claude, ' + o.confidence + ' confidence, unreviewed' : 'Keyword rule, unreviewed'), o.status === 'rejected' ? 'bad' : o.status === 'auto' ? 'warn' : 'ok')),
          o.excerpt ? h('p', { style: o.status === 'rejected' ? 'text-decoration:line-through' : '' }, '“' + o.excerpt + '”') : null,
          h('div', { class: 'row' }, o.status !== 'confirmed' && o.status !== 'manual' ? h('button', { class: 'link small', type: 'button', onclick: function () { o.status = 'confirmed'; log('Tag confirmed', s.id + ' ' + o.tag); re(); } }, 'Confirm') : null,
            o.status !== 'rejected' ? h('button', { class: 'link small', type: 'button', onclick: function () { o.status = 'rejected'; log('Tag rejected', s.id + ' ' + o.tag); re(); } }, 'Reject') : h('button', { class: 'link small', type: 'button', onclick: function () { o.status = 'confirmed'; log('Tag restored', s.id + ' ' + o.tag); re(); } }, 'Restore')));
      })) : h('p', { class: 'small sub' }, C.coded(s) ? 'Coded, and no tag applied.' : 'Not coded yet.'),
      C.usable(s) ? h('div', { class: 'row' }, h('div', { style: 'flex:1;min-width:200px' }, sel), btn('Add tag', function () { if (!sel.value) return; s.obs = (s.obs || []).filter(function (o) { return o.tag !== sel.value; }); s.obs.push({ tag: sel.value, excerpt: '', method: 'manual', confidence: 'high', status: 'manual' }); if (!C.coded(s)) s.coded = { version: C.CODEBOOK_VERSION, method: 'manual', at: now() }; log('Tag added by hand', s.id + ' ' + sel.value); re(); }, { s: true, line: true })) : null,
      h('div', { class: 'form' },
        field('Visual note', s, 'visual', { id: s.id, wide: true, hint: s.visualBy === 'claude' ? 'written by Claude; check it against the image' : '', after: async function () { s.visualBy = ''; s.hash = await C.sha256(C.contentKey(s)); saveSrc(s); evidenceChanged('Visual note edited'); } }),
        s.type === 'review' ? field('Review sentiment', s, 'sentiment', { id: s.id, options: { '': 'Not recorded', positive: 'Positive', negative: 'Negative', mixed: 'Mixed' }, after: function () { saveSrc(s); } }) : null,
        field('Rights and access', s, 'rights', { id: s.id, options: RIGHTS, after: function () { saveSrc(s); } })),
      h('label', { class: 'check' }, h('input', { type: 'checkbox', id: 'ex-' + s.id, checked: s.excluded, onchange: function (e) { s.excluded = e.target.checked; log(s.excluded ? 'Source excluded' : 'Source included', s.id); saveSrc(s); evidenceChanged('Exclusion changed'); S.ui.openSrc = s.id; render(); } }), 'Exclude from analysis (it stays in the register and is listed as an exclusion)'),
      h('p', { class: 'small sub' }, 'Captured ' + (s.capturedAt || 'date not recorded') + (s.url ? ' · ' + s.url : '') + (s.fileName ? ' · ' + s.fileName : '') + ' · added by ' + s.origin + (s.hash ? ' · hash ' + s.hash.slice(0, 12) : '') + (s.coded ? ' · codebook v' + s.coded.version : '')),
      h('div', { class: 'row' }, s.image && C.usable(s) ? btn('Describe this image with Claude', function () { describeImage(s); }, { s: true, line: true, disabled: !S.ai }) : null,
        twoStep('Delete source', 'Confirm delete', function () { S.src[S.cur] = sources().filter(function (x) { return x !== s; }); Store.delSrc(s); log('Source deleted', s.id); evidenceChanged('Source deleted'); render(); })))]);
  };
  det.addEventListener('toggle', function () { if (det.open) fill(); });
  if (S.ui.openSrc === s.id) { det.open = true; fill(); S.ui.openSrc = null; }
  return h('div', { class: 'src' },
    h('div', { class: 'meta' }, h('span', { class: 'id' }, s.id), chip(bname(s.brandId), brand(s.brandId) && brand(s.brandId).role === 'subject' ? 'ink' : ''), h('span', { class: 'small sub' }, (C.TYPES[s.type] || s.type) + (s.channel ? ', ' + s.channel : '')), stateChips(s).filter(function (c) { return !/ok/.test(c.className); })),
    s.text ? h('p', { class: 'quote' }, s.text.slice(0, 300) + (s.text.length > 300 ? ' …' : '')) : null,
    s.image ? h('img', { class: 'thumb', src: s.image, alt: s.visual || 'Uploaded image for ' + s.id, loading: 'lazy' }) : null,
    s.visual ? h('p', { class: 'vis' }, 'Visual note: ' + s.visual) : null,
    s.parseNote ? h('p', { class: 'small sub' }, s.parseNote) : null, det);
}

/* ---------- coverage ---------- */
function viewCoverage(i) {
  var all = sources(), rows = C.manifest(i.brands.filter(function (b) { return b.name; }), all), unav = i.manifest.unavailable || (i.manifest.unavailable = {});
  var types = ['ad', 'web', 'social', 'review', 'guideline', 'press', 'other'].filter(function (t) { return t === 'ad' || t === 'web' || all.some(function (s) { return s.type === t; }); });
  var expected = function (b, t) { return (b.role === 'subject' || (b.role === 'direct' && b.approved !== false)) && (t === 'ad' || t === 'web'); };
  var gaps = [], uncoded = 0, thin = [];
  rows.forEach(function (r) { uncoded += r.uncoded; types.forEach(function (t) { if (expected(r.brand, t) && !(r.cells[t] && r.cells[t].unique) && !unav[r.brand.id + '|' + t]) gaps.push(r.brand.name + ': ' + C.TYPES[t].toLowerCase()); }); if (r.brand.role !== 'substitute' && r.brand.role !== 'aspirational' && r.unique > 0 && r.unique < cfg().minBrandAssets) thin.push(r.brand.name); });
  var problems = all.filter(function (s) { return s.parse !== 'ok' || s.excluded; });
  var cell = function (r, t) {
    var c = r.cells[t], k = r.brand.id + '|' + t;
    if (c && c.unique) return h('td', { class: 'num' }, c.unique + (c.all !== c.unique ? ' of ' + c.all : ''));
    if (unav[k]) return h('td', null, chip('Unavailable'), ' ', h('button', { class: 'link small', type: 'button', onclick: function () { delete unav[k]; save(); render(); } }, 'Undo'));
    if (expected(r.brand, t)) return h('td', null, chip(c ? 'None usable' : 'Not collected', 'warn'), ' ', h('button', { class: 'link small', type: 'button', onclick: function () { unav[k] = true; log('Source type marked unavailable', r.brand.name + ' ' + t); save(); render(); } }, 'Mark unavailable'));
    return h('td', { class: 'na' }, 'Not expected');
  };
  var needNote = gaps.length || uncoded || thin.length;
  return h('div', { class: 'stack' },
    head('Coverage manifest', 'What was collected, what is missing and what was left out', 'Missing evidence is shown as missing. It is never counted as zero activity.'),
    h('div', { class: 'card stack tight' },
      h('div', { class: 'scroll' }, h('table', null, h('caption', { class: 'vh' }, 'Unique usable assets by brand and source type'),
        h('thead', null, h('tr', null, h('th', { scope: 'col' }, 'Brand'), types.map(function (t) { return h('th', { scope: 'col' }, C.TYPES[t]); }), h('th', { scope: 'col', class: 'num' }, 'Unique'), h('th', { scope: 'col', class: 'num' }, 'Duplicates'), h('th', { scope: 'col', class: 'num' }, 'Not analysed'), h('th', { scope: 'col', class: 'num' }, 'Not coded'))),
        h('tbody', null, rows.map(function (r) { return h('tr', null, h('th', { scope: 'row' }, r.brand.name, h('br'), h('span', { class: 'small sub', style: 'font-weight:400' }, ROLES[r.brand.role] + (r.brand.approved === false ? ', not approved' : ''))), types.map(function (t) { return cell(r, t); }), h('td', { class: 'num' }, r.unique), h('td', { class: 'num' }, r.dup), h('td', { class: 'num' }, r.failed), h('td', { class: 'num' }, r.uncoded)); })))),
      h('p', { class: 'small sub' }, 'Counts are unique creatives: exact duplicates and close variants of the same execution within a brand count once. Nothing here is weighted by media spend or exposure, because no source in this build provides it. Advertising and website evidence is expected for the subject and each approved direct competitor.')),
    problems.length ? h('div', { class: 'card stack tight' }, h('h3', { class: 'h3' }, 'Failures and exclusions'), h('div', { class: 'rows small' }, problems.map(function (s) { return h('div', { class: 'row' }, srcChip(s.id), h('span', null, bname(s.brandId) + ' · ' + (s.fileName || s.title || C.TYPES[s.type]) + ' · ' + (s.excluded ? 'Excluded by a strategist' : s.parseNote || 'Not analysed'))); }))) : null,
    h('div', { class: 'card stack tight' }, h('h3', { class: 'h3' }, i.manifest.approved ? 'Manifest approved' : 'Approve the manifest'),
      gaps.length ? h('div', { class: 'note warn' }, h('p', { class: 'label' }, plural(gaps.length, 'gap') + ' against what was expected'), h('p', { class: 'small' }, gaps.join('; ') + '. Collect it, or mark it unavailable if it does not exist or cannot be accessed.')) : h('p', { class: 'note' }, 'No gaps against expected advertising and website evidence.'),
      thin.length ? h('p', { class: 'note warn small' }, thin.join(', ') + (thin.length === 1 ? ' has' : ' have') + ' fewer than ' + cfg().minBrandAssets + ' unique assets and will be left out of category presence rather than counted as not using a theme.') : null,
      uncoded ? h('p', { class: 'note warn small' }, plural(uncoded, 'unique asset') + ' not coded yet. Uncoded assets stay out of every denominator.') : null,
      i.manifest.approved ? h('p', { class: 'small' }, 'Approved ' + day(i.manifest.at) + (i.manifest.note ? '. Note: ' + i.manifest.note : '.')) :
        field('Approval note' + (needNote ? ' (required: say why it is acceptable to go on with these gaps)' : ''), i.manifest, 'note', { id: 'man', area: true, rows: 2 }),
      h('div', { class: 'row' }, i.manifest.approved ?
        btn('Withdraw approval', function () { i.manifest.approved = false; log('Coverage approval withdrawn', 'By strategist'); save(); render(); }, { line: true, s: true, id: 'unapprove' }) :
        btn('Approve and open analysis', function () {
          if (!rows.some(function (r) { return r.unique; })) return toast('There is no usable evidence to approve yet.');
          if (needNote && !(i.manifest.note || '').trim()) return toast('Add a note explaining why the gaps are acceptable.');
          i.manifest.approved = true; i.manifest.stale = false; i.manifest.at = now(); log('Coverage manifest approved', (gaps.length ? plural(gaps.length, 'gap') + ' accepted. ' : '') + (i.manifest.note || '')); runAnalysis(); save(); go('compare');
        }, { arrow: true, id: 'approve' }))));
}
