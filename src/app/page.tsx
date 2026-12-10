import './home.css';
import { WORDMARK } from '@/generated/wordmark';

export const metadata = {
  title: 'Brand Advantage by More & Other',
  description: 'Brand Advantage reads your category and tells you where you have an edge, and what to do about it.',
};

const CONTACT = 'https://www.moreandother.com/contact/';
const NB = ' ';
// The wordmark is the production drawing. Only its inks change with the ground.
const onDark = WORDMARK;
const onLight = WORDMARK.replace(/style="[^"]*"/, 'style="--l:#3341FF;--r:#FF9CC2;--t:#3416D0;--w:#16133A;--a:#3416D0"');
const Mark = ({ svg }: { svg: string }) => <span dangerouslySetInnerHTML={{ __html: svg }} />;
const Arrow = () => <span className="ar" aria-hidden="true">→</span>;

const GIVES = [
  ['A reason to be chosen', 'Where your advantage sits, in a paragraph the board can repeat.'],
  ['Moves you can brief', 'Every finding ends in something specific to do.'],
  ['Decisions you can defend', 'The evidence sits under every claim.'],
];
const STEPS = [
  ['Brief', 'Name the brand, its competitors and the decision.'],
  ['Evidence', 'Bring in what the brands say and what the market says back.'],
  ['Compare', 'See where they overlap and where one stands apart.'],
  ['Findings', 'Read the answer. Edit it, accept it or set it aside.'],
  ['Plan', 'Turn accepted findings into briefs.'],
];
const LAYERS = ['Advertising', 'Websites', 'Social', 'Reviews', 'Press', 'Search demand', 'Strategy and guidelines'];
const SCHOOLS = [
  ['var(--cobalt)', 'var(--cream)', 'Distinctiveness', 'Is it unmistakably yours?'],
  ['var(--yellow)', 'var(--ink)', 'Meaningful difference', 'What can only you say?'],
  ['var(--pink)', 'var(--ink)', 'Behavioural science', 'What makes choosing you easier?'],
  ['var(--mint)', 'var(--ink)', 'Long and short', 'Are you building for later, or only for now?'],
];
const CHECKS = [
  ['Every quote is checked', 'If the words are not in the evidence, the finding is dropped.'],
  ['No invented figures', 'Numbers come from the evidence or they do not appear.'],
  ['A strategist decides', 'AI drafts. A person accepts, edits or sets aside.'],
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
                <h1 className="bh-h1">Find the advantage your brand already{NB}has</h1>
                <p className="bh-lede">Brand Advantage reads your category and tells you where you have an edge, and what to do about{NB}it.</p>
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
        <section className="bh-band bh-cream">
          <div className="bh-wrap">
            <div className="bh-head"><h2 className="bh-h2">Where do you have an edge, and can you prove{NB}it?</h2></div>
            <ul className="bh-rules bh-three">{GIVES.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ul>
          </div>
        </section>

        <section className="bh-band bh-white">
          <div className="bh-wrap">
            <div className="bh-two">
              <div>
                <p className="bh-kick">What you get</p>
                <h2 className="bh-h2">Findings you can act{NB}on</h2>
                <p className="bh-lede">Each one makes an argument, shows its evidence, and says what to do.</p>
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
            <div className="bh-head"><p className="bh-kick">How it works</p><h2 className="bh-h2">From a brief to a plan in five{NB}stages</h2></div>
            <ol className="bh-rules bh-steps">{STEPS.map(([t, d], k) => <li key={t}><span className="num">{k + 1}</span><h3>{t}</h3><p>{d}</p></li>)}</ol>
          </div>
        </section>

        <section className="bh-band bh-cream">
          <div className="bh-wrap">
            <div className="bh-head"><p className="bh-kick">What it reads</p><h2 className="bh-h2">Seven kinds of evidence, read{NB}together</h2></div>
            <ul className="bh-tags">{LAYERS.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </section>

        <section className="bh-band bh-white">
          <div className="bh-wrap">
            <div className="bh-head"><p className="bh-kick">How it thinks</p><h2 className="bh-h2">Four schools of thought, and no house{NB}view</h2></div>
            <div className="bh-cards four" style={{ ['--n' as string]: 4 }}>
              {SCHOOLS.map(([bg, fg, name, q]) => <div className="bh-card" key={name}><p className="top" style={{ background: bg, color: fg }}>{name}</p><div className="body"><p className="bh-q">{q}</p></div></div>)}
            </div>
          </div>
        </section>

        <section className="bh-band bh-pink">
          <div className="bh-wrap">
            <div className="bh-head"><p className="bh-kick">Why you can trust it</p><h2 className="bh-h2">AI does the reading, and every claim can be{NB}checked</h2></div>
            <ul className="bh-rules bh-three">{CHECKS.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ul>
          </div>
        </section>

        <section className="bh-band bh-cobalt on-dark">
          <div className="bh-wrap">
            <h2 className="bh-h2">See what the evidence says about your{NB}brand</h2>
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
