import './home.css';
import Hinge from './Hinge';
import Reveal from './Reveal';
import { Foot, Head } from './Chrome';
import { ACCESS, ASSESSMENT, CONTACT } from './links';

export const metadata = {
  title: 'Brand Advantage | More & Other',
  description: 'More & Other’s proprietary framework and technology for understanding what a brand is worth and how to grow it. In private beta.',
};

const YOUR_OTHER = CONTACT + '?topic=your-other';

const VALUES = [
  ['Choice', 'Why customers pick you when there are cheaper or better known alternatives.'],
  ['Price', 'How much more they’ll pay for you, and what makes it feel worth it.'],
  ['Permission', 'What else they’d happily buy from you, given what you’re already known for.'],
];
const STEPS = [
  ['Define your market', 'Set out the decision you’re facing and the competitors you’re up against.'],
  ['Build your evidence base', 'Add advertising, website copy, customer reviews and search data.'],
  ['Examine the competition', 'See where everyone sounds the same and what customers value.'],
  ['Identify opportunities', 'Find the ground your brand could own, with the evidence behind it.'],
  ['Decide what to do next', 'Turn the best opportunities into briefs your teams can act on.'],
];
const SCHOOLS = [
  ['Distinctiveness', 'How easily do people recognise you?'],
  ['Meaningful difference', 'What makes you worth choosing over the alternatives?'],
  ['Behavioural science', 'Where could choosing you be easier?'],
  ['Long and short', 'Are you building future demand as well as today’s sales?'],
];

const H1 = 'How much of an advantage is your brand?';

export default function Home() {
  return (
    <div className="bm">
      {/* If an emailed sign-in link lands here, pass it on to the page that completes sign-in. */}
      <script dangerouslySetInnerHTML={{ __html: "if(/[?&](code|token_hash)=/.test(location.search))location.replace('/auth/callback'+location.search);" }} />
      <a className="skip" href="#main">Skip to content</a>
      <Head over />
      <main id="main">
        <section className="hero g-cob">
          <div className="field" aria-hidden="true" />
          <div className="wrap hero-in">
            <p className="id">Brand Advantage by More &amp; Other</p>
            <h1 aria-label={H1}>{H1.split(' ').map((w, i) => <span key={i} aria-hidden="true"><span className="w" style={{ animationDelay: (i * 60) + 'ms' }}>{w}</span>{' '}</span>)}</h1>
            <div className="hero-b">
              <p className="lede">Our proprietary framework and technology for understanding what a brand is worth and how to grow it.</p>
              <p className="l2">It shows where your brand stands, what sets it apart and what it could do next.</p>
              <p className="acts"><a className="btn" href={ACCESS}>Request access</a><a className="go in" href="/app">Sign in</a></p>
            </div>
          </div>
          <Hinge className="board" />
        </section>

        <section className="two g-ink"><div className="wrap sec" data-rv>
          <h2>Discover what you might be missing</h2>
          <div className="txt">
            <p className="lede">See how you compare with your competitors, where you’ve started to sound like them and which of your strengths you could make more of.</p>
          </div>
        </div></section>

        <section className="g-paper"><div className="wrap sec" data-rv>
          <h2>Brand makes a business worth more than what it sells</h2>
          <ul className="cpp">{VALUES.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ul>
          <p className="acts"><a className="go" href={ASSESSMENT}>Explore your brand’s value</a></p>
        </div></section>

        <section className="g-saf" id="how"><div className="wrap sec" data-rv>
          <h2>How it works</h2>
          <ol className="rows">{STEPS.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
        </div></section>

        <section className="find">
          <div className="say g-bone">
            <h2>Intelligence you can interrogate</h2>
            <p>Every finding traces back to its sources and says what would prove it wrong, so you can challenge it before you act on it.</p>
            <p>AI speeds up the investigation, and a strategist decides what to recommend.</p>
          </div>
          <article className="g-paper" aria-label="An example finding, using a fictional brand">
            <p className="ill">Illustrative example</p>
            <h3>Customers renew for the accountant, and the advertising leaves her out</h3>
            <blockquote><p>“Support is the reason we renewed. A real person who knows finance, not a ticket queue.”</p><cite>Customer review of a fictional software company</cite></blockquote>
            <dl>
              <div><dt>The evidence</dt><dd>5 of 8 reviews credit the specialists. 1 of 15 adverts mentions them.</dd></div>
              <div><dt>The move</dt><dd>Lead with the named specialist, and prove it with named customers.</dd></div>
              <div><dt>What would prove it wrong</dt><dd>Buyers who read “comes with an expert” as “needs an expert”.</dd></div>
            </dl>
          </article>
        </section>

        <section>
          <div className="sch-h g-paper two"><div className="wrap">
            <h2>Built on decades of marketing science</h2>
            <p className="lede txt">The experts disagree about what makes brands grow, so Brand Advantage reads your market through four schools of thought.</p>
          </div></div>
          <ul className="sch">{SCHOOLS.map(([n, q], k) => <li key={n} className={['g-cob', 'g-ros', 'g-saf', 'g-ink'][k]}><h3>{n}</h3><p>{q}</p></li>)}</ul>
        </section>

        <section className="yo g-per" id="your-other">
          <img src="/brand/other-side.jpg" width={2000} height={1100} loading="lazy" alt="A pink and blue building with a person waving from a high window, and the same building seen in reverse in cobalt and orange" />
          <div className="two"><div className="wrap sec">
            <div><p className="kick">Your Other by More &amp; Other</p><h2>Meet the other side of your business</h2></div>
            <div className="txt">
              <p className="l1">The better we know your business, the more valuable our thinking can become.</p>
              <p>Your Other is an ongoing strategy and intelligence partnership. We use Brand Advantage throughout, and bring you opportunities you haven’t had time to look for.</p>
              <p className="acts"><a className="btn" href={YOUR_OTHER}>Build Your Other</a></p>
            </div>
          </div></div>
        </section>

        <section className="next g-cob"><div className="wrap sec">
          <h2>Discover where your next advantage could come from</h2>
          <p className="lede">Brand Advantage is in private beta. Tell us which brand you’d like to look at and we’ll be in touch about access.</p>
          <p className="acts"><a className="btn" href={ACCESS}>Request access</a></p>
        </div></section>
      </main>

      <Reveal />
      <Foot />
    </div>
  );
}
