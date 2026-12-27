/* Demonstration fixture. Every brand, line and review here is invented.
   It only ever loads into an investigation flagged demo:true, which is labelled on every screen and export.
   No metric is stored: the demonstration runs through the same engine as a real case. */
(function (root) {
'use strict';
var B = [
  ['northfold', 'Northfold', 'subject', 'The fictional subject brand.'],
  ['tallis', 'Tallis Plan', 'direct', 'Sells to the same finance teams with a near-identical product scope.'],
  ['quorient', 'Quorient', 'direct', 'Leads on AI forecasting; appears on the same shortlists.'],
  ['brightsum', 'Brightsum', 'direct', 'Mid-market entrant moving up into enterprise deals.'],
  ['arkwell', 'Arkwell', 'direct', 'Established enterprise consolidation vendor.'],
  ['vantarel', 'Vantarel', 'direct', 'Positions planning as a route to influence for finance.'],
  ['sheets', 'Spreadsheets and in-house models', 'substitute', 'What most buyers use today. Adjacent comparator, kept out of the direct benchmark.']
];
var UI = 'Product dashboard screenshot on a blue background.', UIN = 'Dashboard screenshot, navy background.';
var KEEPER = 'Hand-drawn illustration of a lighthouse keeper ';
/* [brand, type, channel, title, text, visual, sentiment] */
var S = [
  ['northfold','ad','LinkedIn','Close in days','Close the month in days, not weeks. Northfold automates consolidation so your team stops chasing spreadsheets. Book a demo.',UI],
  ['northfold','ad','LinkedIn','Still in spreadsheets','Still planning in spreadsheets? Northfold automates the manual work and gives you one version of the numbers.',UI],
  ['northfold','ad','LinkedIn','Forecast faster','Forecast faster. Automated data collection from your ERP means budgets built in half the time.','Product screenshot with a blue chart.'],
  ['northfold','ad','Meta','Connected data','Northfold connects to your ERP, HR and CRM data. Accurate forecasts, fewer errors, less manual effort.',KEEPER+'holding a ledger.'],
  ['northfold','ad','LinkedIn','Enterprise grade','Enterprise-grade planning with SOC 2 security and a full audit trail. See it in action.',UIN],
  ['northfold','ad','LinkedIn','30 hours','Save 30 hours a month on reporting. Automated board packs, built from live data.','Product screenshot of a board pack.'],
  ['northfold','ad','Meta','Scenario planning','Scenario planning without the manual rework. Change one assumption and every entity updates automatically.',KEEPER+'watching a beam cross a sea of spreadsheets.'],
  ['northfold','ad','LinkedIn','Most complete','The most complete planning platform for finance. Budgeting, forecasting and reporting, automated.',UI],
  ['northfold','ad','Meta','An extra week','What would your team do with an extra week every quarter? Automate the close with Northfold.',KEEPER+'asleep in a deckchair.'],
  ['northfold','ad','LinkedIn','Meet the specialists','Every implementation is led by a qualified accountant who has sat in your seat. Meet the Northfold specialists.',KEEPER+'shaking hands with a customer.'],
  ['northfold','ad','LinkedIn','AI forecasting','AI-assisted forecasting that explains itself. Predictive models your auditors can follow.','Product screenshot, blue palette.'],
  ['northfold','ad','LinkedIn','Budget season','Budget season, automated. Northfold collects, consolidates and checks so you can get on with the analysis. Request a demo.',UI],
  ['northfold','ad','Meta','Close in days (second placement)','Close the month in days, not weeks. Northfold automates consolidation so your team stops chasing spreadsheets. Book a demo.',UI],
  ['northfold','ad','Meta','Still in spreadsheets (with CTA)','Still planning in spreadsheets? Northfold automates the manual work and gives you one version of the numbers. Book a demo.',UI],
  ['northfold','web','Website','Homepage','Planning software for finance teams that want their time back. Northfold automates budgeting, forecasting and consolidation across every entity. Trusted by 400 finance teams. Book a demo.','Product screenshot hero on blue.'],
  ['northfold','web','Website','Product page','Integrates with your ERP in days. Automated data collection, driver-based models and scenario planning. Enterprise-grade security with SOC 2 and ISO 27001.',UI],
  ['northfold','web','Website','Customers page','Our customers cut reporting time by 40%. "We closed two days faster in the first quarter," says the Finance Director of a logistics group.','Photograph of an office exterior.'],
  ['northfold','guideline','Client upload','Brand guidelines, summary','Northfold brand guidelines, summary. Our lighthouse keeper is our signature asset and should appear in all advertising. Our people are our difference: every customer works with a named specialist who is a qualified accountant. Tone: calm, expert, plain-spoken.',KEEPER+'in the brand colours.'],
  ['northfold','review','Review site','Review 1','Our specialist stayed on the call until the consolidation balanced. You never feel like you are on your own.','','positive'],
  ['northfold','review','Review site','Review 2','The implementation lead was a qualified accountant who understood our chart of accounts straight away.','','positive'],
  ['northfold','review','Review site','Review 3','Support is the reason we renewed. A real person who knows finance, not a ticket queue.','','positive'],
  ['northfold','review','Review site','Review 4','Good product. Forecasting is quick once the models are set up and the ERP integration works.','','positive'],
  ['northfold','review','Review site','Review 5','When our year end went wrong their support team picked up the phone at 7pm.','','positive'],
  ['northfold','review','Review site','Review 6','Saves us days every month on reporting. Board packs are far less painful.','','positive'],
  ['northfold','review','Review site','Review 7','Our named specialist has become part of the team. She challenges our assumptions before the board does.','','positive'],
  ['northfold','review','Review site','Review 8','Powerful, but the interface takes time to learn and pricing went up at renewal.','','negative'],

  ['tallis','ad','LinkedIn','Close in days','Close the month in days, not weeks. Tallis Plan automates consolidation so finance stops chasing spreadsheets.',UI],
  ['tallis','ad','LinkedIn','Spreadsheets','Still budgeting in spreadsheets? Automate the manual work with Tallis Plan.','Product screenshot, blue palette.'],
  ['tallis','ad','LinkedIn','Enterprise','Enterprise-grade planning, SOC 2 certified. Request a demo.',UIN],
  ['tallis','ad','Meta','Forecast faster','Forecast faster with automated data from your ERP.',UI],
  ['tallis','ad','Meta','Leading platform','The leading planning platform for modern finance teams.','Stock photo of a team at a whiteboard.'],
  ['tallis','web','Website','Homepage','Tallis Plan automates budgeting, forecasting and reporting. Trusted by 600 finance teams. Book a demo.',UI],

  ['quorient','ad','LinkedIn','AI forecasting','AI forecasting for finance. Predictive models that learn from your actuals.','Abstract blue dashboard.'],
  ['quorient','ad','LinkedIn','Rolling forecast','Automate your rolling forecast. Quorient saves finance teams hours every week.',UI],
  ['quorient','ad','Meta','Number one','Number one for predictive planning, according to our customers.','Product screenshot on navy.'],
  ['quorient','ad','LinkedIn','200 sources','Connects to 200 data sources. Your ERP, your CRM, your data warehouse.','Diagram of connected data sources, blue.'],
  ['quorient','ad','Meta','Minutes not months','Budgeting in minutes, not months. See it in action.',UI],
  ['quorient','web','Website','Homepage','Quorient is the AI planning platform. Machine learning forecasts, automated variance analysis, enterprise-grade security.',UIN],

  ['brightsum','ad','Meta','Actually like','Planning your whole team will actually like using. Brightsum is simple to set up and live in weeks.','Hand-drawn illustration of a sun rising over a bar chart.'],
  ['brightsum','ad','Meta','No code','No code. No consultants. Automated budgets up and running in days.','Product screenshot on yellow.'],
  ['brightsum','ad','LinkedIn','Simple pricing','Free trial. Simple pricing per user.','Pricing table screenshot.'],
  ['brightsum','ad','LinkedIn','Month end','Streamline month end with automated reconciliations.','Product screenshot on yellow.'],
  ['brightsum','ad','Meta','Easy and accurate','Easy enough for the whole business, accurate enough for finance.','Photo of a small team laughing at a laptop.'],
  ['brightsum','web','Website','Homepage','Brightsum makes planning simple. Automated budgeting for growing companies, from £40 per user.','Product screenshot on yellow.'],

  ['arkwell','ad','LinkedIn','Complex organisations','Planning for complex organisations. Arkwell scales across every entity, currency and ledger.',UIN],
  ['arkwell','ad','LinkedIn','Audit trail','Enterprise-grade consolidation with a full audit trail. Compliance built in.',UIN],
  ['arkwell','ad','LinkedIn','Intercompany','Automate intercompany eliminations. Fewer errors, faster close.','Dashboard screenshot, navy.'],
  ['arkwell','ad','LinkedIn','Trusted by','Trusted by Halden Freight and 300 global finance teams.','Photo of a container port.'],
  ['arkwell','ad','Meta','Rated','Rated 4.6 by users on an independent review site. Request a demo.','Star rating graphic on navy.'],
  ['arkwell','web','Website','Homepage','Arkwell is the enterprise planning platform for global finance. Secure, scalable, automated.',UIN],

  ['vantarel','ad','LinkedIn','Strategic partner','From finance function to strategic partner. Vantarel gives your team the numbers the room listens to.','Portrait of a finance director presenting.'],
  ['vantarel','ad','LinkedIn','Seat at the table','Automated reporting that frees your analysts for the work that earns a seat at the table.','Portrait of an analyst in a boardroom.'],
  ['vantarel','ad','Meta','Three futures','Scenario planning in minutes. Show the board three futures before lunch.','Product screenshot on green.'],
  ['vantarel','ad','LinkedIn','Influence','Accurate forecasts build influence. Start with a single source of truth.','Portrait of a finance team.'],
  ['vantarel','ad','LinkedIn','250 teams','Book a demo and see why 250 finance teams chose Vantarel.','Product screenshot on green.'],
  ['vantarel','web','Website','Homepage','Vantarel helps finance lead. Automated planning, forecasting and reporting for ambitious finance teams.','Portrait of a finance director.'],
  /* rival reviews, press and search demand: the layers beyond what brands say about themselves */
  ['tallis','review','Review site','Review 1','We have had three account managers in a year and none of them understood consolidation.','','negative'],
  ['tallis','review','Review site','Review 2','Fast once it is set up. Reporting takes a fraction of the time it did.','','positive'],
  ['tallis','review','Review site','Review 3','You cannot get a real person on the phone at month end. Everything goes through tickets.','','negative'],
  ['quorient','review','Review site','Review 1','The forecasts are clever but nobody could explain them to our auditors, and the support team sent links to help articles.','','negative'],
  ['quorient','review','Review site','Review 2','Impressive machine learning. Our rolling forecast improved within two quarters.','','positive'],
  ['quorient','review','Review site','Review 3','Implementation was handed to a partner at extra cost. The account manager disappeared after we signed.','','negative'],
  ['arkwell','review','Review site','Review 1','Handles our forty entities without trouble. Solid audit trail.','','positive'],
  ['arkwell','review','Review site','Review 2','Rock solid, but the support team works to a five day response time and year end does not wait.','','negative'],
  ['arkwell','review','Review site','Review 3','Does what a global group needs. Expensive to change anything.','','mixed'],
  ['brightsum','review','Review site','Review 1','Live in three weeks and the team liked it straight away.','','positive'],
  ['brightsum','review','Review site','Review 2','Simple to start. We outgrew it when we added a second entity.','','mixed'],
  ['northfold','press','Trade press','AI release','Northfold adds AI-assisted forecasting to its planning platform.'],
  ['northfold','press','Regional press','Leeds office','Northfold opens a Leeds office and plans to hire twenty accountants as implementation specialists.'],
  ['quorient','press','Trade press','AI funding','Quorient raises new funding to build AI forecasting for finance teams.'],
  ['quorient','press','National press','AI in finance','How AI is changing the finance function: Quorient says predictive models now beat analyst forecasts.'],
  ['quorient','press','Trade press','AI award','Quorient named AI product of the year at a finance technology awards evening.'],
  ['quorient','press','Trade press','AI research','Quorient publishes research on machine learning accuracy in budgeting.'],
  ['tallis','press','Trade press','Acquisition','Tallis Plan acquires a reporting start-up and passes 600 customers.'],
  ['tallis','press','Trade press','New chief executive','Tallis Plan appoints a new chief executive to lead expansion into Europe.'],
  ['vantarel','press','Trade press','CFO report','Vantarel report finds finance directors want more influence over strategy.'],
  ['arkwell','press','Trade press','Partnership','Arkwell announces a partnership with a global audit firm.'],
  ['northfold','search','Keyword tool','northfold planning software','northfold planning software','','',720],
  ['tallis','search','Keyword tool','tallis plan software','tallis plan software','','',2900],
  ['quorient','search','Keyword tool','quorient ai planning','quorient ai planning','','',2400],
  ['arkwell','search','Keyword tool','arkwell consolidation','arkwell consolidation','','',1900],
  ['brightsum','search','Keyword tool','brightsum budgeting','brightsum budgeting','','',1600],
  ['vantarel','search','Keyword tool','vantarel planning','vantarel planning','','',880],
  ['','search','Keyword tool','fp&a software','fp&a software for finance teams','','',5400],
  ['','search','Keyword tool','budgeting software','budgeting software for business','','',4400],
  ['','search','Keyword tool','financial consolidation software','financial consolidation software','','',2400],
  ['','search','Keyword tool','month end close software','month end close software','','',1300],
  ['','search','Keyword tool','ai forecasting software','ai forecasting software for finance','','',1000],
  ['','search','Keyword tool','spreadsheet alternative','alternative to spreadsheets for budgeting','','',590],
  ['','search','Keyword tool','implementation support','planning software with implementation support','','',480],
  ['','search','Keyword tool','tallis plan alternatives','tallis plan alternatives','','',390]
];
function build(core) {
  var inv = {
    id: 'demo', demo: true, name: 'Northfold', mode: 'full', url: '', category: 'Enterprise financial planning software',
    geography: 'United Kingdom', language: 'English', periodFrom: '2026-09-01', periodTo: '2026-11-30', decisionType: 'campaign',
    objective: 'Generate more qualified leads from enterprise finance teams.',
    success: 'A reason to prefer Northfold that competitors cannot claim as easily, and a brief the agency can start on.',
    outOfScope: 'Pricing strategy, product roadmap.',
    brands: B.map(function (b) { return { id: b[0], name: b[1], role: b[2], note: b[3], approved: true }; }),
    manifest: { approved: false, note: '' }, cfg: {},
    customTags: [['CEP.CLOSE', 'Closing the month or year', ['close the month', 'month end', 'year end', 'faster close', 'automate the close', 'consolidation']], ['CEP.BUDGET', 'Budget season', ['budget']], ['CEP.SHEETS', 'Outgrowing spreadsheets', ['spreadsheets']], ['CEP.BOARD', 'Reporting to the board', ['board pack', 'the board', 'reporting']], ['CEP.FORECAST', 'Forecasting and scenarios', ['forecast', 'scenario']], ['CEP.GROW', 'Growing or becoming more complex', ['growing companies', 'complex organisations', 'every entity', 'global finance', 'global teams']]]
      .map(function (c) { return { id: c[0], name: c[1], dim: 'cep', kind: 'objective', on: 'text', def: 'The asset links the brand to this buying situation.', excl: '', hints: c[2] }; }),
    assets: [{ id: 'A1', name: 'Lighthouse keeper illustration', kind: 'Illustration', tagId: 'VI.ILLUSTRATION', action: '', rationale: '' },
             { id: 'A2', name: 'Named specialist who is a qualified accountant', kind: 'Service promise', tagId: 'X.HUMAN', action: '', rationale: '' }],
    findings: [], interventions: [], plan: { diagnosis: '', route: '', caveats: '', actions: [] }, report: { approved: false },
    audit: [], createdAt: '2026-12-09T00:00:00Z', updatedAt: '2026-12-09T00:00:00Z', status: 'Evidence collected'
  };
  var sources = S.map(function (r, i) {
    return { id: 'SRC-' + String(i + 1).padStart(4, '0'), inv: 'demo', brandId: r[0], type: r[1], channel: r[2], title: r[3], text: r[4], visual: r[5] || '',
      sentiment: r[6] || '', volume: r[7] || 0, url: '', image: '', fileName: '', capturedAt: '2026-12-01', publishedAt: '', geography: 'United Kingdom',
      rights: 'fixture', origin: 'fixture', parse: 'ok', parseNote: '', excluded: false, obs: [], coded: null };
  });
  sources.push({ id: 'SRC-' + String(S.length + 1).padStart(4, '0'), inv: 'demo', brandId: 'northfold', type: 'other', channel: 'Client upload', title: 'Sales deck', text: '', visual: '',
    sentiment: '', url: '', image: '', fileName: 'Northfold sales deck.pptx', capturedAt: '2026-12-01', publishedAt: '', geography: 'United Kingdom', rights: 'fixture', origin: 'fixture',
    parse: 'unsupported', parseNote: 'PowerPoint files can’t be read. Nothing in this file was analysed; add it as a PDF or paste the text.', excluded: false, obs: [], coded: null });
  return { inv: inv, sources: sources };
}
/* The strategic read for the demonstration, written by hand to show the standard.
   Every count is taken from the engine at load time, so nothing here can drift from the evidence. */
function read(C, inv, sources, cands) {
  var comp = inv.brands.filter(function (b) { return b.role === 'direct'; }).map(function (b) { return b.id; });
  var tag = function (id) { return C.CODEBOOK.filter(function (t) { return t.id === id; })[0]; };
  var pv = function (id, types) { return C.prevalence(sources, tag(id), { brandId: 'northfold', types: types || C.EXPRESSED }); };
  var pr = function (id) { return C.presence(sources, tag(id), comp, C.EXPRESSED, C.DEFAULTS); };
  var fr = function (m) { return m.n + ' of ' + m.N; };
  var q = function (brand, title, quote) { var s = sources.filter(function (x) { return x.brandId === brand && x.title === title && C.unique(x); })[0]; return s ? { id: s.id, quote: quote } : null; };
  var eff = pv('F.EFFICIENCY'), effP = pr('F.EFFICIENCY'), hum = pv('X.HUMAN'), humR = pv('X.HUMAN', ['review']), humP = pr('X.HUMAN');
  var ill = pv('VI.ILLUSTRATION'), illP = pr('VI.ILLUSTRATION'), blue = pv('VI.BLUE'), blueP = pr('VI.BLUE');
  var proof = (cands || []).filter(function (f) { return f.key === 'proof:functional'; })[0], pm = proof ? proof.metrics[0] : null;
  var revs = C.pool(sources, { brandId: 'northfold', types: ['review'], on: 'text' }), pos = revs.filter(function (s) { return s.sentiment === 'positive'; }).length;
  var keys = {}; (cands || []).forEach(function (f) { keys[f.key] = 1; });
  var based = function (a) { return a.filter(function (k) { return keys[k]; }); };
  var limit = 'Counts are unique assets in a three-month sample of communications, and say nothing about media weight or what buyers remember.';
  var G = C.signals(inv, sources, C.CODEBOOK.concat(inv.customTags || [])), num = function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); };
  var pvB = function (b, id) { return C.prevalence(sources, tag(id), { brandId: b, types: C.EXPRESSED }); };
  var rivalRev = { n: 0, N: 0 }; G.reviews.forEach(function (r) { if (r.brand.role === 'direct') { rivalRev.N += r.N; rivalRev.n += r.negTags['X.HUMAN'] || 0; } });
  var sOf = function (id) { return G.search.brands.filter(function (x) { return x.brand.id === id; })[0]; }, nfS = sOf('northfold'), tlS = sOf('tallis');
  var term = function (t) { return G.search.cat.filter(function (x) { return x.title === t; })[0]; }, alt = term('tallis plan alternatives'), sup = term('implementation support'), aiS = term('ai forecasting software');
  var qP = G.press.filter(function (r) { return r.brand.id === 'quorient'; })[0];
  var mix = C.lensLS(inv, sources, C.CODEBOOK, C.DEFAULTS).filter(function (r) { return r.brand.id === 'northfold'; })[0];
  var mixLine = mix ? ((mix.brandLed + mix.both) ? (mix.brandLed + mix.both) + ' of Northfold’s ' + mix.N + ' assets in the sample carry emotional or brand-building content.' : 'None of Northfold’s ' + mix.N + ' assets in the sample carries emotional or brand-building content.') + ' The rest are calls to action and product claims.' : '';
  var answer = 'Northfold spends most of its advertising on a promise all ' + effP.N + ' direct rivals make. The reason customers give for renewing, a qualified accountant who picks up the phone, appears in ' + fr(hum) + ' assets. The advantage is the people. Lead with them, give the lighthouse keeper that story to carry, and back it with named customers.';
  var core3 = [
      { title: 'Northfold is paying to advertise the category',
        argument: fr(eff) + ' Northfold assets lead on time saved through automation, and ' + fr(effP) + ' direct competitors make the same promise. Tallis Plan runs Northfold’s headline almost word for word, and claims 600 finance teams to Northfold’s 400. Cover the logo and a buyer could not say whose advertisement it is.',
        why: 'A promise six suppliers make gives a finance director no reason to choose one of them. The spend still teaches buyers that planning software saves time, and Tallis Plan, with the larger claimed customer base, is better placed to collect on that lesson. For a brief that asks for more qualified enterprise leads, this is an expensive way to stay level.',
        move: 'Stop leading with speed and automation. Keep them as the second line of every asset, where they reassure, and give the headline to the one thing no rival in the sample claims: Northfold’s people.',
        test: 'If the efficiency adverts already bring in qualified enterprise leads at a lower cost than the rest of the work, the claim is earning its place. Check cost per qualified lead by message before changing anything.',
        limits: limit,
        quotes: [q('northfold', 'Close in days', 'Close the month in days, not weeks. Northfold automates consolidation so your team stops chasing spreadsheets.'), q('tallis', 'Close in days', 'Close the month in days, not weeks. Tallis Plan automates consolidation so finance stops chasing spreadsheets.'), q('tallis', 'Homepage', 'Trusted by 600 finance teams'), q('northfold', 'Homepage', 'Trusted by 400 finance teams')],
        patterns: based(['shared:F.EFFICIENCY', 'near:tallis']) , lenses: [['eb', 'Sharing a category claim is normal and does little harm. The damage is that most of this work carries nothing that marks it as Northfold’s.'], ['md', 'A claim all six brands make is parity. It keeps Northfold on the shortlist and gives no reason to be chosen from it.'], ['ls', mixLine]] },
      { title: 'Customers renew for the accountant, and the advertising leaves her out',
        argument: fr(humR) + ' sampled reviews credit a named specialist or the support team. Only ' + fr(hum) + ' of Northfold’s own assets mentions them, although the brand guidelines say "Our people are our difference". ' + (humP.n ? fr(humP) + ' direct competitors claim this ground' : 'None of the ' + humP.N + ' direct competitors claims this ground') + ', and Brightsum sells the opposite: "No code. No consultants."',
        why: 'Enterprise planning software is bought by people who will be blamed if the year end goes wrong. A qualified accountant who answers the phone at 7pm speaks to that fear more directly than hours saved. It is also hard to copy, because a rival would have to hire accountants, where matching an efficiency claim only takes a copywriter. This is the strongest candidate for Northfold’s advantage in the evidence.',
        move: 'Lead the proposition with the named specialist: planning software that comes with a qualified accountant who has sat in the buyer’s seat. Put real specialists and customers in the work, and prove the claim with renewal figures and named customers' + (pm ? ', because ' + fr(pm) + ' assets that make a functional claim carry no proof beside it.' : '.'),
        test: 'The reviews come from customers, who already know the specialists. Prospects may read "comes with an expert" as "needs an expert", and one review already says the interface takes time to learn. Test the specialist-led proposition against the efficiency one with enterprise buyers who have never used Northfold.',
        limits: revs.length + ' reviews, self-selected, ' + pos + ' of them positive. They show what satisfied customers value and say nothing about buyers who chose a rival.',
        quotes: [q('northfold', 'Review 3', 'Support is the reason we renewed. A real person who knows finance, not a ticket queue.'), q('northfold', 'Review 5', 'When our year end went wrong their support team picked up the phone at 7pm.'), q('northfold', 'Brand guidelines, summary', 'Our people are our difference: every customer works with a named specialist who is a qualified accountant.'), q('brightsum', 'No code', 'No code. No consultants.'), q('northfold', 'Review 8', 'the interface takes time to learn')],
        patterns: based(['gap:X.HUMAN', 'drift:X.HUMAN', 'proof:functional']) , lenses: [['md', 'This is the only difference in the evidence that customers credit and no rival claims.'], ['bs', 'Buyers weigh the fear of a failed year end more heavily than hours saved. A named person reduces that fear in a way a feature cannot.'], ['eb', 'A difference only helps if buyers think of Northfold when the need arises, so it has to be tied to buying situations such as year end and repeated for years.']] },
      { title: 'Northfold’s signature asset is being used as decoration',
        argument: 'The guidelines call the lighthouse keeper the signature asset and say it should appear in all advertising. It appears in ' + fr(ill) + ' assets, and ' + (illP.n === 1 ? 'only one of ' + illP.N + ' competitors uses' : fr(illP) + ' competitors use') + ' illustration at all. The rest of the work looks like the category: ' + fr(blue) + ' Northfold assets are blue-led, as are those of ' + fr(blueP) + ' competitors. Where the keeper does appear, the picture is about time saved, and in one advert the keeper is asleep in a deckchair.',
        why: 'A keeper is someone who stays awake so that others are safe, which is the specialist story in a single image. Northfold already owns a symbol for its advantage and is spending it on the claim every rival makes. Used consistently, it could tell a buyer whose advertisement this is before they read a word, which a blue dashboard cannot do.',
        move: 'Put the keeper in every asset and give it the specialist’s job: watching the close, picking up the phone, catching the error before the board does. Retire the blue dashboard as the lead image.',
        test: 'Rarity in a sample of adverts says nothing about whether buyers link the keeper to Northfold. Measure fame and uniqueness with category buyers before committing budget. If recognition is very low, this becomes a decision to build an asset over years.',
        limits: limit,
        quotes: [q('northfold', 'Brand guidelines, summary', 'Our lighthouse keeper is our signature asset and should appear in all advertising.'), q('northfold', 'An extra week', 'asleep in a deckchair'), q('northfold', 'Review 7', 'She challenges our assumptions before the board does.')],
        patterns: based(['rare:VI.ILLUSTRATION']) , lenses: [['eb', 'This is the case the distinctive asset grid exists for. Without fame and uniqueness scores from buyers the keeper cannot be placed on it, so that research comes first.'], ['ls', 'A character is a long-term asset. It pays back over years of consistent use and does little in a single quarter.']] }
    ];
  var extra = [];
  if (G.has.reviews && rivalRev.N) extra.push({ at: 2, f:
      { title: 'Rivals’ customers are complaining about the thing Northfold does best',
        argument: rivalRev.n + ' of ' + rivalRev.N + ' sampled reviews of rival products are complaints about support: account managers who change, help articles in place of answers, nobody to call at month end. In Northfold’s own reviews the same subject is the main source of praise (' + fr(humR) + ').' + (alt ? ' About ' + num(alt.volume) + ' searches a month are for alternatives to Tallis Plan' + (sup ? ', and ' + num(sup.volume) + ' for planning software with implementation support.' : '.') : ''),
        why: 'The advantage is worth most where rivals are weakest. Their unhappy customers already know what poor support costs, so nobody has to persuade them it matters, and they come up for renewal every year. This is the shortest route from the advantage to qualified enterprise leads.',
        move: 'Run a switching programme aimed at rival customers ahead of renewal: comparison pages for those searches, a named specialist assigned before the contract is signed, and a migration led by that specialist. Start with Tallis Plan, the closest rival in what it says.',
        test: rivalRev.N + ' rival reviews is a thin sample, and complaints are over-represented on review sites. Ask the sales team how often support comes up in competitive deals, and check whether lost deals cite the risk of switching.',
        limits: 'Reviews are self-selected. Search volumes are monthly estimates from a keyword tool.',
        quotes: [q('tallis', 'Review 3', 'You cannot get a real person on the phone at month end.'), q('quorient', 'Review 3', 'The account manager disappeared after we signed.'), q('arkwell', 'Review 2', 'the support team works to a five day response time and year end does not wait'), q('northfold', 'Review 3', 'A real person who knows finance, not a ticket queue.'), q('', 'tallis plan alternatives', 'tallis plan alternatives')],
        patterns: based(['gap:X.HUMAN']) , lenses: [['md', 'A difference is worth most where the rival is weakest, and here that is with their own unhappy customers.'], ['bs', 'Dissatisfied customers still stay, because switching planning software feels risky. The offer has to make leaving feel safer than staying.']] } });
  if (G.has.search && nfS && tlS && G.search.total) extra.push({ at: 3, f:
      { title: 'Northfold is the least searched-for name in its own category',
        argument: 'Buyers search for Northfold by name about ' + num(nfS.vol) + ' times a month, ' + Math.round(100 * nfS.vol / G.search.total) + '% of branded search across the six brands. Tallis Plan gets ' + num(tlS.vol) + '. Northfold claims 400 finance teams to Tallis Plan’s 600, and attracts about ' + Math.round(100 * nfS.vol / tlS.vol) + '% of its search interest. ' + mixLine,
        why: 'Demo adverts can only harvest buyers who already have Northfold in mind, and few do. That is the likeliest reason the brief is asking for more qualified leads: the pool being fished is small. More activation will raise the cost of each lead before it raises the number of them.',
        move: 'Move a fixed share of the budget from demo adverts to brand work that runs all year, built on the specialist and the keeper and aimed at finance teams who are not yet in the market. Make share of branded search the measure and review it each quarter.',
        test: 'If most of Northfold’s leads arrive through partners or referrals, branded search understates its standing. Check where current leads come from before moving budget.',
        limits: 'Search volumes are monthly estimates from a keyword tool, for one brand term per brand. They indicate relative interest and are not market share.',
        quotes: [q('northfold', 'northfold planning software', 'northfold planning software'), q('tallis', 'tallis plan software', 'tallis plan software'), q('northfold', 'Homepage', 'Trusted by 400 finance teams'), q('tallis', 'Homepage', 'Trusted by 600 finance teams')],
        patterns: [] , lenses: [['ls', 'Les Binet’s work suggests share of search tends to move ahead of market share. A brand with a low share and no brand-building work should expect each lead to cost more over time.'], ['eb', 'Low branded search is a sign of low mental availability: few buyers think of Northfold unprompted when the need arises.']] } });
  if (G.has.press && qP && qP.N) extra.push({ at: 99, f:
      { title: 'Quorient owns the AI story, and Northfold is paying to join it',
        argument: (qP.tags['F.AI'] || 0) + ' of ' + qP.N + ' press items about Quorient are about AI forecasting, and ' + fr(pvB('quorient', 'F.AI')) + ' of its own assets lead on it. Northfold’s only product news in the sample is an AI forecasting release, and ' + fr(pv('F.AI')) + ' of its assets makes the same claim. On this ground Northfold arrives second, with less coverage and a smaller name.' + (aiS ? ' About ' + num(aiS.volume) + ' searches a month are for AI forecasting software.' : ''),
        why: 'Buyers will expect AI, so Northfold needs an answer. Competing for the claim itself means outspending the brand that already owns it. Northfold’s own advert points to a better answer, forecasts that explain themselves, which is the specialist promise applied to AI.',
        move: 'Stop presenting AI as a headline feature. Present it as forecasts a qualified accountant will stand behind and walk the auditors through, and take that story to the press with a named specialist as the spokesperson.',
        test: 'If enterprise buyers shortlist on AI capability before anything else, Northfold needs to match the claim to stay on the list. Check the criteria in recent requests for proposal.',
        limits: 'Press items are a small hand-collected sample over three months and do not measure reach.',
        quotes: [q('quorient', 'AI in finance', 'Quorient says predictive models now beat analyst forecasts'), q('quorient', 'AI forecasting', 'AI forecasting for finance.'), q('northfold', 'AI forecasting', 'AI-assisted forecasting that explains itself. Predictive models your auditors can follow.'), q('quorient', 'Review 1', 'nobody could explain them to our auditors')],
        patterns: [] , lenses: [['md', 'Quorient got there first, in the press and in its advertising. Arriving second with the same claim makes Northfold a follower.'], ['bs', 'Buyers distrust a forecast they cannot explain. An accountant who can walk an auditor through the model answers that worry directly.']] } });
  extra.forEach(function (e) { if (e.at >= core3.length) core3.push(e.f); else core3.splice(e.at, 0, e.f); });
  return { answer: answer + (G.has.search && nfS && G.search.total ? ' Aim it first at rivals’ unhappy customers, and put money behind the brand: Northfold has ' + Math.round(100 * nfS.vol / G.search.total) + '% of branded search.' : ''),
    findings: core3.map(function (f) { f.quotes = f.quotes.filter(Boolean); f.lenses = (f.lenses || []).filter(function (x) { return x[1]; }).map(function (x) { return { id: x[0], text: x[1] }; }); return f; }) };
}
var api = { build: build, read: read };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.BA_FIXTURE = api;
})(typeof window !== 'undefined' ? window : globalThis);
