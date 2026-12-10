import './home.css';
import { WORDMARK } from '@/generated/wordmark';

export const metadata = {
  title: 'Brand Advantage by More & Other',
  description: 'Brand Advantage reads what a brand and its competitors say, and what customers, the press and search demand say back, then shows where the advantage is and what to do about it.',
};

const CONTACT = 'https://www.moreandother.com/contact/';
const NB = ' ';
// The wordmark is the production drawing. Only its inks change with the ground.
const onDark = WORDMARK;
const onLight = WORDMARK.replace(/style="[^"]*"/, 'style="--l:#3341FF;--r:#FF9CC2;--t:#3416D0;--w:#16133A;--a:#3416D0"');
const Mark = ({ svg }: { svg: string }) => <span dangerouslySetInnerHTML={{ __html: svg }} />;
const Arrow = () => <span className="ar" aria-hidden="true">→</span>;

const GIVES = [
  ['A reason to be chosen', 'Where the advantage sits, in a paragraph a chief executive can repeat to the board.'],
  ['Moves you can brief', 'Every finding ends in a specific move, written so an agency or an internal team could start on it.'],
  ['Decisions you can defend', 'Each count, quote and source sits under the finding it supports, so the argument holds up when it is challenged.'],
  ['A test for every claim', 'Each finding names the result that would prove it wrong and how to get it, so budget follows evidence.'],
  ['Time spent on judgement', 'The reading, coding and counting is done for you. The strategist’s time goes on deciding what it means.'],
  ['A plan to take away', 'Accepted findings become interventions and a Brand Development Plan, with a brief and an evaluation for each.'],
];
const STEPS = [
  ['Brief', 'Name the brand, its competitors, the decision to be made and what success would look like.'],
  ['Evidence', 'Bring in what each brand has put into the market and what the market says back. Each source is coded against a codebook you can read, and gaps are shown before any analysis runs.'],
  ['Compare', 'See the brands side by side: the claims they share, the assets only one of them uses, the language they have in common, and the signals from search, reviews and press.'],
  ['Findings', 'Read the short answer and the findings behind it. Edit them, accept them or set them aside. Nothing reaches the plan until you accept it.'],
  ['Plan', 'Turn accepted findings into interventions, each with a commissioning brief and a way to evaluate it, and export the plan.'],
];
const LAYERS = [
  ['Advertising', 'Paid work from the ad libraries, for the brand and every competitor.'],
  ['Websites', 'Homepages, product pages and the claims they lead with.'],
  ['Social', 'What each brand posts in its own name.'],
  ['Reviews', 'What customers of every brand praise and complain about.'],
  ['Press', 'What gets covered, and which brand owns which story.'],
  ['Search demand', 'What buyers look for, and how often they look for each brand by name.'],
  ['Strategy and guidelines', 'What the brand intends, set against what reaches the market.'],
];
const SCHOOLS = [
  ['var(--cobalt)', 'var(--cream)', 'Distinctiveness', 'After Sharp and Romaniuk at the Ehrenberg-Bass Institute', 'Are the brand’s assets famous and unmistakably its own, and which buying situations is it linked to?'],
  ['var(--yellow)', 'var(--ink)', 'Meaningful difference', 'After Porter, Ries and Trout, and Kantar', 'What does only this brand say, what does everyone say, and is there proof beside the claim?'],
  ['var(--pink)', 'var(--ink)', 'Behavioural science', 'After Kahneman, Thaler and Sunstein, and Cialdini', 'How does the work use social proof, authority, ease and the reduction of risk?'],
  ['var(--mint)', 'var(--ink)', 'Long and short', 'After Binet and Field', 'How much of the work builds the brand for later, and how much asks for a response now?'],
];
const CHECKS = [
  ['Quotes are matched word for word', 'A finding has to quote its sources exactly. If the words are not in the evidence, the finding is dropped.'],
  ['Figures come from the evidence', 'A draft that uses a number the evidence does not contain is discarded before you see it.'],
  ['Counts show their working', 'Every count gives its numerator, its denominator and what was counted.'],
  ['Limits are stated', 'Each finding says what the evidence cannot show, including what buyers think.'],
  ['A strategist decides', 'AI drafts the read. A person edits it, accepts it or sets it aside, and that decision is recorded.'],
  ['Client evidence stays separate', 'Each workspace is closed to every other, and access is by invitation.'],
];
const WHO = [
  ['var(--cobalt)', 'var(--cream)', 'For strategists and consultancies', 'Arrive with the evidence already read', 'Use it for a pitch, an audit or a repositioning. Walk into the first workshop with the category coded, compared and argued, and spend the session on what to do.'],
  ['var(--pink)', 'var(--ink)', 'For brand and marketing teams', 'Know where the next brief should point', 'See where your brand sounds like its category, what customers credit you for, and which of your assets are doing too little work.'],
  ['var(--yellow)', 'var(--ink)', 'With More & Other', 'Have the studio run it with you', 'More & Other uses Brand Advantage in its own client work. If you would rather have a strategist lead the investigation, ask the studio.'],
];

export default function Home() {
  return (
    <div className="bh">
      {/* If an emailed sign-in link lands here, pass it on to the page that completes sign-in. */}
      <script dangerouslySetInnerHTML={{ __html: "if(/[?&](code|token_hash)=/.test(location.search))location.replace('/auth/callback'+location.search);" }} />

      <header className="bh-cobalt on-dark">
        <div className="bh-wrap">
          <nav className="bh-nav" aria-label="Main">
            <a className="mark" href="/" aria-label="Brand Advantage by More & Other, home"><Mark svg={onDark} /><span className="prod">Brand Advantage</span></a>
            <a className="in" href="/app">Sign in</a>
          </nav>
          <div className="bh-hero">
            <div className="cols">
              <div>
                <p className="bh-kick">Brand intelligence from More &amp; Other · Private beta</p>
                <h1 className="bh-h1">Find the advantage your brand already{NB}has</h1>
                <p className="bh-lede">Brand Advantage reads what your brand and its competitors say, and what customers, the press and search demand say back. It gives you a short answer and a few findings you can act on, each with its evidence, a recommended move and the test that would prove it wrong.</p>
                <div className="bh-row cta">
                  <a className="bh-btn cream" href={CONTACT}>Request access <Arrow /></a>
                  <a className="bh-btn line" href="#how">See how it works</a>
                </div>
              </div>
              <div className="bh-panel" role="img" aria-label="An example of the strategic read Brand Advantage produces, using fictional brands">
                <p className="stamp">Illustrative · Fictional brands and data · Not a client case study</p>
                <div className="in" aria-hidden="true">
                  <div className="ans">
                    <p className="bh-label">The short answer</p>
                    <p className="t">Northfold spends most of its advertising on a promise all 5 direct rivals make. The reason customers give for renewing, a qualified accountant who picks up the phone, appears in 1 of 15 assets. The advantage is the people.</p>
                  </div>
                  <div className="f"><span className="n">Finding 1 <span className="chip">To review</span></span><strong>Northfold is paying to advertise the category</strong><span className="bh-small"><b>The move:</b> stop leading with speed and automation, and give the headline to the one thing no rival claims.</span></div>
                  <div className="f"><span className="n">Finding 2 <span className="chip">To review</span></span><strong>Customers renew for the accountant, and the advertising leaves her out</strong><span className="bh-small"><b>The move:</b> lead the proposition with the named specialist, and prove it with named customers.</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section className="bh-band bh-cream">
          <div className="bh-wrap">
            <div className="bh-head">
              <p className="bh-kick">The question it answers</p>
              <h2 className="bh-h2">Where does your brand have an edge, and can you prove{NB}it?</h2>
              <p className="bh-lede">A brand can spend most of its budget saying what its whole category says, while the reasons customers choose it sit somewhere else: in the reviews, in a service nobody advertises, in an asset the guidelines ask for and the work forgets. Brand Advantage finds those reasons in the evidence and shows what to do with them.</p>
            </div>
            <p className="bh-kick">What it gives the business</p>
            <div className="bh-grid2">
              <ul className="bh-rules">{GIVES.slice(0, 3).map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ul>
              <ul className="bh-rules">{GIVES.slice(3).map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ul>
            </div>
          </div>
        </section>

        <section className="bh-band bh-white">
          <div className="bh-wrap">
            <div className="bh-two">
              <div>
                <p className="bh-kick">What a finding looks like</p>
                <h2 className="bh-h2">An argument, with its evidence and its{NB}test</h2>
                <p className="bh-lede">A count on its own is an observation. A finding joins several of them into a position, says what to do, and says what would change its mind. Each part is marked, so you always know whether you are reading fact, judgement or something still to be tested.</p>
                <ul className="bh-rules bh-key" style={{ marginTop: 32 }}>
                  {[['var(--pink)', 'What the evidence shows, with the counts and the sources’ own words'], ['var(--yellow)', 'Why it matters, as a judgement tied to the business objective'], ['var(--cobalt)', 'The move, specific enough to brief'], ['var(--mint)', 'What would prove it wrong, and how to find out'], ['var(--orange)', 'The limits of the evidence']].map(([c, t]) => <li key={t}><span className="sw" style={{ background: c }} /><span>{t}</span></li>)}
                </ul>
              </div>
              <article className="bh-finding" aria-label="An example finding, using fictional brands">
                <p className="bh-label bh-sub">Illustrative · Enterprise finance software · Fictional brands and data · Not a client case study</p>
                <h3 className="bh-h3">Customers renew for the accountant, and the advertising leaves her{NB}out</h3>
                <div className="part fact"><p className="bh-label">The argument</p><p>5 of 8 sampled reviews credit a named specialist or the support team. Only 1 of 15 of Northfold’s own assets mentions them, although the brand guidelines say “Our people are our difference”. None of the 5 direct competitors claims this ground.</p></div>
                <blockquote><p>“Support is the reason we renewed. A real person who knows finance, not a ticket queue.”</p><p className="src">Northfold · Review, positive</p></blockquote>
                <blockquote><p>“No code. No consultants.”</p><p className="src">Brightsum · Advertising</p></blockquote>
                <div className="part interp"><p className="bh-label">Why it matters (judgement)</p><p>Enterprise planning software is bought by people who will be blamed if the year end goes wrong. A qualified accountant who answers the phone speaks to that fear more directly than hours saved, and is hard for a rival to copy.</p></div>
                <div className="part act"><p className="bh-label">The move</p><p>Lead the proposition with the named specialist. Put real specialists and customers in the work, and prove the claim with renewal figures and named customers.</p></div>
                <div className="part hyp"><p className="bh-label">What would prove this wrong</p><p>Prospects may read “comes with an expert” as “needs an expert”. Test the specialist-led proposition against the efficiency one with buyers who have never used the product.</p></div>
                <div className="part counter"><p className="bh-label">Limits</p><p>8 reviews, self-selected. They show what satisfied customers value and say nothing about buyers who chose a rival.</p></div>
              </article>
            </div>
          </div>
        </section>

        <section className="bh-band bh-ink on-dark" id="how">
          <div className="bh-wrap">
            <div className="bh-head">
              <p className="bh-kick">How it works</p>
              <h2 className="bh-h2">Five stages, from a brief to a{NB}plan</h2>
            </div>
            <ol className="bh-rules bh-steps">{STEPS.map(([t, d], k) => <li key={t}><span className="num">{k + 1}</span><h3>{t}</h3><p>{d}</p></li>)}</ol>
          </div>
        </section>

        <section className="bh-band bh-cream">
          <div className="bh-wrap">
            <div className="bh-head">
              <p className="bh-kick">What it reads</p>
              <h2 className="bh-h2">Seven layers of evidence, read{NB}together</h2>
              <p className="bh-lede">The strongest findings come from joining layers: a claim every rival makes, set against what reviewers praise, what the press covers and what buyers search for.</p>
            </div>
            <div className="bh-grid2">
              <ul className="bh-rules">{LAYERS.slice(0, 4).map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ul>
              <ul className="bh-rules">{LAYERS.slice(4).map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}<li><p className="bh-small bh-sub">During the beta, evidence comes in by paste, upload or spreadsheet import. Direct connections to ad libraries, keyword tools and review sites are planned.</p></li></ul>
            </div>
          </div>
        </section>

        <section className="bh-band bh-white">
          <div className="bh-wrap">
            <div className="bh-head">
              <p className="bh-kick">How it thinks</p>
              <h2 className="bh-h2">Four schools of thought, and no house{NB}view</h2>
              <p className="bh-lede">Marketing’s best-known frameworks disagree with each other. Brand Advantage reads the same evidence through four of them and shows you where they part company, so the judgement stays yours.</p>
            </div>
            <div className="bh-cards four" style={{ ['--n' as string]: 4 }}>
              {SCHOOLS.map(([bg, fg, name, after, q]) => <div className="bh-card" key={name}><p className="top" style={{ background: bg, color: fg }}>{after}</p><div className="body"><h3 className="bh-h3">{name}</h3><p>{q}</p></div></div>)}
            </div>
            <p className="bh-small bh-sub" style={{ marginTop: 24, maxWidth: '70ch' }}>The frameworks are named for attribution only. Brand Advantage is not affiliated with or endorsed by their authors or institutions, and reproduces none of their proprietary measures.</p>
          </div>
        </section>

        <section className="bh-band bh-pink">
          <div className="bh-wrap">
            <div className="bh-head">
              <p className="bh-kick">Why you can trust it</p>
              <h2 className="bh-h2">AI does the reading, and every claim can be{NB}checked</h2>
            </div>
            <div className="bh-grid2">
              <ul className="bh-rules">{CHECKS.slice(0, 3).map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ul>
              <ul className="bh-rules">{CHECKS.slice(3).map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ul>
            </div>
          </div>
        </section>

        <section className="bh-band bh-cream">
          <div className="bh-wrap">
            <div className="bh-head">
              <p className="bh-kick">Who it is for</p>
              <h2 className="bh-h2">Built for the people who have to make the{NB}call</h2>
            </div>
            <div className="bh-cards">
              {WHO.map(([bg, fg, who, t, d], k) => <div className="bh-card" key={who}><p className="top" style={{ background: bg, color: fg }}>{who}</p><div className="body"><h3 className="bh-h3">{t}</h3><p>{d}</p>{k === 2 ? <a className="link" href={CONTACT}>Ask the studio</a> : null}</div></div>)}
            </div>
          </div>
        </section>

        <section className="bh-band bh-cobalt on-dark">
          <div className="bh-wrap">
            <h2 className="bh-h2">See what the evidence says about your{NB}brand</h2>
            <p className="bh-lede">Brand Advantage is in private beta. Access is by invitation while the method is tested on real categories.</p>
            <div className="bh-row" style={{ marginTop: 32 }}>
              <a className="bh-btn cream" href={CONTACT}>Request access <Arrow /></a>
              <a className="bh-btn line" href="/app">Sign in</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="bh-ink on-dark bh-foot">
        <div className="bh-wrap">
          <div className="cols">
            <a href="https://www.moreandother.com" aria-label="More & Other"><Mark svg={onDark} /></a>
            <nav aria-label="Footer"><a href="/app">Sign in</a><a href={CONTACT}>Request access</a><a href="https://www.moreandother.com">More &amp; Other</a></nav>
          </div>
          <p className="bh-small note">Brand Advantage is a proposed methodology in private beta and has not been independently validated. Examples on this page use fictional brands and data. It describes communications and public signals in a sample, and does not measure what buyers remember, like or choose. © 2026 More &amp; Other Studio Ltd.</p>
        </div>
      </footer>
    </div>
  );
}
