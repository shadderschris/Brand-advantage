import './home.css';
import { WORDMARK } from '@/generated/wordmark';

export const metadata = {
  title: 'Brand Advantage by More & Other',
  description: 'A competitive intelligence platform from More & Other. Understand where your brand stands, what sets it apart and where there are opportunities to strengthen its position.',
};

const CONTACT = 'https://www.moreandother.com/contact/';
const NB = ' ';
// The wordmark is the production drawing. Only its inks change with the ground.
const onDark = WORDMARK;
const onLight = WORDMARK.replace(/style="[^"]*"/, 'style="--l:#3341FF;--r:#FF9CC2;--t:#3416D0;--w:#16133A;--a:#3416D0"');
const Mark = ({ svg }: { svg: string }) => <span dangerouslySetInnerHTML={{ __html: svg }} />;
const Arrow = () => <span className="ar" aria-hidden="true">→</span>;

const STEPS = [
  ['Define your market', 'Identify the brand, its competitors and the strategic questions you want to answer.'],
  ['Build your evidence base', 'Bring together advertising, websites, customer reviews, search data and other market intelligence.'],
  ['Examine the competition', 'Explore where brands converge, where they differ and what customers appear to value.'],
  ['Identify opportunities', 'Uncover potential sources of competitive advantage, supported by evidence from your market.'],
  ['Decide what to do next', 'Develop strategic briefs around the opportunities worth pursuing.'],
];
const SCHOOLS = [
  ['var(--cobalt)', 'var(--cream)', 'Distinctiveness', 'How recognisable is your brand, and which assets could make it more memorable?'],
  ['var(--yellow)', 'var(--ink)', 'Meaningful difference', 'What gives customers a compelling reason to choose you over the alternatives?'],
  ['var(--pink)', 'var(--ink)', 'Behavioural science', 'What influences customer decisions, and where could you make choosing your brand easier?'],
  ['var(--mint)', 'var(--ink)', 'Long and short', 'How effectively are you balancing immediate commercial performance with future brand demand?'],
];
const CHECKS = [
  ['Traceable evidence', 'Every finding can be traced back to its original sources.'],
  ['Intellectual rigour', 'Recommendations are open to challenge, with consideration given to alternative explanations and contradictory evidence.'],
  ['Strategic judgement', 'AI accelerates the investigation. Experienced strategists interrogate the findings and shape the recommendations.'],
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
                <h1 className="bh-h1">How much of an advantage is your brand?</h1>
                <p className="bh-lede">Brand Advantage is a competitive intelligence platform developed by More &amp; Other. Understand where your brand stands, what sets it apart and where there are opportunities to strengthen its position.</p>
                <p className="bh-small bh-strap">Grounded in marketing science. Built for commercial decisions.</p>
                <div className="bh-row cta">
                  <a className="bh-btn cream" href={CONTACT}>Request access <Arrow /></a>
                  <a className="bh-btn line" href="#how">Explore the platform</a>
                </div>
              </div>
              <div className="bh-panel" role="img" aria-label="An example of the short answer Brand Advantage gives, using a fictional brand">
                <div className="in" aria-hidden="true">
                  <div className="ans">
                    <p className="bh-label">The short answer</p>
                    <p className="t">Northfold advertises what all five rivals promise. The reason customers renew appears in 1 of 15 adverts.</p>
                  </div>
                  <div className="f"><span className="n">Finding 1</span><strong>Northfold is paying to advertise the category</strong></div>
                  <div className="f"><span className="n">Finding 2</span><strong>Customers renew for the accountant, and the advertising leaves her out</strong></div>
                  <p className="bh-small bh-sub">Illustrative. Fictional brand and data.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section className="bh-band bh-cream">
          <div className="bh-wrap">
            <div className="bh-two">
              <h2 className="bh-h2">Discover what you might be missing</h2>
              <div className="bh-prose">
                <p className="bh-lede">See how your brand compares with its competitors, where your communications are becoming indistinguishable and which strengths you could be making more of.</p>
                <p className="bh-lede">Brand Advantage brings together evidence from across your market to identify opportunities that might otherwise go unnoticed.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bh-band bh-white">
          <div className="bh-wrap">
            <div className="bh-two">
              <div>
                <h2 className="bh-h2">From intelligence to opportunity</h2>
                <p className="bh-lede">Every finding is supported by evidence, with an explanation of its commercial significance and a recommendation for what to explore next.</p>
                <p className="bh-lede">Understand where the thinking comes from, challenge the conclusions and turn promising opportunities into actionable briefs.</p>
              </div>
              <article className="bh-finding" aria-label="An example finding, using a fictional brand">
                <h3 className="bh-h3">Customers renew for the accountant, and the advertising leaves her{NB}out</h3>
                <blockquote><p>“Support is the reason we renewed. A real person who knows finance, not a ticket queue.”</p><p className="src">Customer review</p></blockquote>
                <div className="part fact"><p className="bh-label">The evidence</p><p>5 of 8 reviews credit the specialists. 1 of 15 adverts mentions them. No rival claims this ground.</p></div>
                <div className="part act"><p className="bh-label">The move</p><p>Lead with the named specialist, and prove it with named customers.</p></div>
                <div className="part hyp"><p className="bh-label">What would prove it wrong</p><p>Buyers who read “comes with an expert” as “needs an expert”.</p></div>
                <p className="bh-small bh-sub">Illustrative. Fictional brand and data.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="bh-band bh-ink on-dark" id="how">
          <div className="bh-wrap">
            <div className="bh-head"><h2 className="bh-h2">How it{NB}works</h2></div>
            <ol className="bh-rules bh-steps">{STEPS.map(([t, d], k) => <li key={t}><span className="num">{String(k + 1).padStart(2, '0')}</span><h3>{t}</h3><p>{d}</p></li>)}</ol>
          </div>
        </section>

        <section className="bh-band bh-cream">
          <div className="bh-wrap">
            <div className="bh-head">
              <h2 className="bh-h2">Built on decades of marketing{NB}science</h2>
              <p className="bh-lede">There are different schools of thought about what makes brands successful. Brand Advantage draws on four established strategic perspectives to develop a more complete picture of your competitive position.</p>
            </div>
            <div className="bh-cards four" style={{ ['--n' as string]: 4 }}>
              {SCHOOLS.map(([bg, fg, name, q]) => <div className="bh-card" key={name}><p className="top" style={{ background: bg, color: fg }}>{name}</p><div className="body"><p className="bh-q">{q}</p></div></div>)}
            </div>
          </div>
        </section>

        <section className="bh-band bh-pink">
          <div className="bh-wrap">
            <div className="bh-head"><h2 className="bh-h2">Intelligence you can{NB}interrogate</h2></div>
            <ul className="bh-rules bh-three">{CHECKS.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ul>
          </div>
        </section>

        <section className="bh-band bh-cobalt on-dark">
          <div className="bh-wrap">
            <h2 className="bh-h2">Discover where your next advantage could come{NB}from</h2>
            <p className="bh-lede">Brand Advantage is currently in private beta. Register your interest to explore the platform.</p>
            <div className="bh-row" style={{ marginTop: 32 }}>
              <a className="bh-btn cream" href={CONTACT}>Request access <Arrow /></a>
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
          <p className="bh-small note">Examples use a fictional brand. Brand Advantage reads public signals and does not measure what buyers think. © 2026 More &amp; Other Studio Ltd.</p>
        </div>
      </footer>
    </div>
  );
}
