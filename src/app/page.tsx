import './home.css';
import Hinge from './Hinge';
import Reveal from './Reveal';

export const metadata = {
  title: 'Brand Advantage by More & Other',
  description: 'A competitive intelligence platform from More & Other. Understand where your brand stands, what sets it apart and where there are opportunities to strengthen its position.',
};

const CONTACT = 'https://www.moreandother.com/contact/';

const STEPS = [
  ['Define your market', 'Identify the brand, its competitors and the strategic questions you want to answer.'],
  ['Build your evidence base', 'Bring together advertising, websites, customer reviews, search data and other market intelligence.'],
  ['Examine the competition', 'Explore where brands converge, where they differ and what customers appear to value.'],
  ['Identify opportunities', 'Uncover potential sources of competitive advantage, supported by evidence from your market.'],
  ['Decide what to do next', 'Develop strategic briefs around the opportunities worth pursuing.'],
];
const SCHOOLS = [
  ['Distinctiveness', 'How recognisable is your brand, and which assets could make it more memorable?'],
  ['Meaningful difference', 'What gives customers a compelling reason to choose you over the alternatives?'],
  ['Behavioural science', 'What influences customer decisions, and where could you make choosing your brand easier?'],
  ['Long and short', 'How effectively are you balancing immediate commercial performance with future brand demand?'],
];
const CHECKS = [
  ['Traceable evidence', 'Every finding can be traced back to its original sources.'],
  ['Intellectual rigour', 'Recommendations are open to challenge, with consideration given to alternative explanations and contradictory evidence.'],
  ['Strategic judgement', 'AI accelerates the investigation. Experienced strategists interrogate the findings and shape the recommendations.'],
];

export default function Home() {
  return (
    <div className="bm">
      {/* If an emailed sign-in link lands here, pass it on to the page that completes sign-in. */}
      <script dangerouslySetInnerHTML={{ __html: "if(/[?&](code|token_hash)=/.test(location.search))location.replace('/auth/callback'+location.search);" }} />
      <a className="skip" href="#main">Skip to content</a>

      <header className="bm-top mo-on-cobalt">
        <a className="logo" href="/" aria-label="Brand Advantage by More & Other, home"><img src="/brand/wordmark-on-cobalt.svg" alt="More &amp; Other" /></a>
        <nav aria-label="Main">
          <a className="plain" href="/app">Sign in</a>
          <a className="mo-btn" href={CONTACT}>Request access</a>
        </nav>
      </header>

      <div className="bm-hero mo-on-cobalt">
        <div>
          <h1 aria-label="How much of an advantage is your brand?">{'How much of an advantage is your brand?'.split(' ').map((w, i) => <span key={i} aria-hidden="true"><span className="w" style={{ animationDelay: (i * 70) + 'ms' }}>{w}</span>{' '}</span>)}</h1>
          <p className="lede">Brand Advantage is a competitive intelligence platform developed by More &amp; Other. Understand where your brand stands, what sets it apart and where there are opportunities to strengthen its position.</p>
          <p className="strap">Grounded in marketing science. Built for commercial decisions.</p>
          <div className="row">
            <a className="mo-btn" href={CONTACT}>Request access</a>
            <a className="mo-btn mo-line" href="#how">Explore the platform</a>
          </div>
        </div>
        <Hinge className="board" />
      </div>

      <main id="main" className="bm-sheets">
        <div className="mo-sheet" data-rv><section className="s-paper">
          <div className="in two">
            <h2>Discover what you might be missing</h2>
            <div className="prose">
              <p className="lede">See how your brand compares with its competitors, where your communications are becoming indistinguishable and which strengths you could be making more of.</p>
              <p className="lede">Brand Advantage brings together evidence from across your market to identify opportunities that might otherwise go unnoticed.</p>
            </div>
          </div>
        </section></div>

        <div className="mo-sheet l" data-rv><section className="s-bone">
          <div className="in two">
            <div className="prose">
              <h2>From intelligence to opportunity</h2>
              <p className="lede">Every finding is supported by evidence, with an explanation of its commercial significance and a recommendation for what to explore next.</p>
              <p className="lede">Understand where the thinking comes from, challenge the conclusions and turn promising opportunities into actionable briefs.</p>
            </div>
            <article className="find" aria-label="An example finding, using a fictional brand">
              <h3>Customers renew for the accountant, and the advertising leaves her out</h3>
              <blockquote><p>“Support is the reason we renewed. A real person who knows finance, not a ticket queue.”</p><cite>Customer review</cite></blockquote>
              <div className="part"><b>The evidence</b><p>5 of 8 reviews credit the specialists. 1 of 15 adverts mentions them. No rival claims this ground.</p></div>
              <div className="part"><b>The move</b><p>Lead with the named specialist, and prove it with named customers.</p></div>
              <div className="part"><b>What would prove it wrong</b><p>Buyers who read “comes with an expert” as “needs an expert”.</p></div>
              <p className="ill">Illustrative. Fictional brand and data.</p>
            </article>
          </div>
        </section></div>

        <div className="mo-sheet" data-rv><section className="s-saffron" id="how">
          <div className="in">
            <h2>How it works</h2>
            <ol className="steps">{STEPS.map(([t, d], k) => <li key={t}><span className="num">{String(k + 1).padStart(2, '0')}</span><h3>{t}</h3><p>{d}</p></li>)}</ol>
          </div>
        </section></div>

        <div className="mo-sheet l" data-rv><section className="s-paper">
          <div className="in">
            <h2>Built on decades of marketing science</h2>
            <p className="lede wide">There are different schools of thought about what makes brands successful. Brand Advantage draws on four established strategic perspectives to develop a more complete picture of your competitive position.</p>
            <div className="cards">{SCHOOLS.map(([n, q], k) => <div className="card" key={n}><span className="num">{String(k + 1).padStart(2, '0')}</span><h3>{n}</h3><p>{q}</p></div>)}</div>
          </div>
        </section></div>

        <div className="mo-sheet" data-rv><section className="s-rose">
          <div className="in">
            <h2>Intelligence you can interrogate</h2>
            <ul className="checks">{CHECKS.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ul>
          </div>
        </section></div>

        <div className="mo-sheet l" data-rv><section className="s-persimmon">
          <div className="in">
            <h2>Discover where your next advantage could come from</h2>
            <p className="lede">Brand Advantage is currently in private beta. Register your interest to explore the platform.</p>
            <div className="row"><a className="mo-btn" href={CONTACT}>Request access</a></div>
          </div>
        </section></div>
      </main>

      <Reveal />
      <footer className="bm-foot">
        <div className="cols">
          <a href="https://www.moreandother.com" aria-label="More & Other"><img src="/brand/wordmark-on-cobalt.svg" alt="More &amp; Other" /></a>
          <nav aria-label="Footer"><a href="/app">Sign in</a><a href={CONTACT}>Request access</a><a href="https://www.moreandother.com">moreandother.com</a></nav>
        </div>
        <div className="legal"><p>Examples use a fictional brand. Brand Advantage reads public signals and does not measure what buyers think.</p><p className="copy">© 2026 More &amp; Other Studio Ltd</p></div>
      </footer>
    </div>
  );
}
