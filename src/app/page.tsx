import './home.css';
import { WORDMARK } from '@/generated/wordmark';

export const metadata = {
  title: 'Brand Advantage by More & Other',
  description: 'Brand Advantage puts your advertising, your reviews and your rivals side by side, and shows what only you can claim.',
};

const CONTACT = 'https://www.moreandother.com/contact/';
const NB = ' ';
// The wordmark is the production drawing. Only its inks change with the ground.
const onDark = WORDMARK;
const onLight = WORDMARK.replace(/style="[^"]*"/, 'style="--l:#3341FF;--r:#FF9CC2;--t:#3416D0;--w:#16133A;--a:#3416D0"');
const Mark = ({ svg }: { svg: string }) => <span dangerouslySetInnerHTML={{ __html: svg }} />;
const Arrow = () => <span className="ar" aria-hidden="true">→</span>;

const STEPS = [
  ['Brief', 'Say which brand, which rivals and what you need to decide.'],
  ['Evidence', 'Paste in adverts, websites, reviews, press and search data.'],
  ['Compare', 'Every source is tagged by what it claims, so you can see who says what.'],
  ['Findings', 'A first read of where you stand. Edit it, accept it or bin it.'],
  ['Plan', 'Accepted findings become briefs.'],
];
const SCHOOLS = [
  ['var(--cobalt)', 'var(--cream)', 'Distinctiveness', 'Would people know it was you with the logo covered?'],
  ['var(--yellow)', 'var(--ink)', 'Meaningful difference', 'What do you offer that nobody else does?'],
  ['var(--pink)', 'var(--ink)', 'Behavioural science', 'What makes you the easy choice?'],
  ['var(--mint)', 'var(--ink)', 'Long and short', 'Are you building for next year, or only this quarter?'],
];
const CHECKS = [
  ['Quotes are checked word for word', 'If the words are not in your evidence, the finding is dropped.'],
  ['Figures come from the evidence', 'AI drafts the read. A strategist accepts, edits or bins it.'],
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
                <h1 className="bh-h1">What do customers say about you that your advertising doesn’t?</h1>
                <p className="bh-lede">Brand Advantage puts your advertising, your reviews and your rivals side by side, and shows you what only you can{NB}claim.</p>
                <div className="bh-row cta">
                  <a className="bh-btn cream" href={CONTACT}>Request access <Arrow /></a>
                  <a className="bh-btn line" href="#how">See how it works</a>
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
        <section className="bh-band bh-white">
          <div className="bh-wrap">
            <div className="bh-two">
              <div>
                <h2 className="bh-h2">Every finding has the same{NB}parts</h2>
                <p className="bh-lede">A claim, the evidence for it, the move, and what would prove it wrong. This one is for a fictional brand.</p>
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
            <ol className="bh-rules bh-steps">{STEPS.map(([t, d], k) => <li key={t}><span className="num">{k + 1}</span><h3>{t}</h3><p>{d}</p></li>)}</ol>
          </div>
        </section>

        <section className="bh-band bh-cream">
          <div className="bh-wrap">
            <div className="bh-head"><h2 className="bh-h2">Strategists disagree about what makes brands grow, so you get four{NB}readings</h2></div>
            <div className="bh-cards four" style={{ ['--n' as string]: 4 }}>
              {SCHOOLS.map(([bg, fg, name, q]) => <div className="bh-card" key={name}><p className="top" style={{ background: bg, color: fg }}>{name}</p><div className="body"><p className="bh-q">{q}</p></div></div>)}
            </div>
          </div>
        </section>

        <section className="bh-band bh-pink">
          <div className="bh-wrap">
            <div className="bh-head"><h2 className="bh-h2">Checked before you see{NB}it</h2></div>
            <ul className="bh-rules bh-three up2">{CHECKS.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ul>
          </div>
        </section>

        <section className="bh-band bh-cobalt on-dark">
          <div className="bh-wrap">
            <h2 className="bh-h2">Find out what only you can{NB}claim</h2>
            <p className="bh-lede">In private beta. Access is by invitation.</p>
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
          <p className="bh-small note">Examples use a fictional brand. Brand Advantage reads public signals and does not measure what buyers think. © 2026 More &amp; Other Studio Ltd.</p>
        </div>
      </footer>
    </div>
  );
}
