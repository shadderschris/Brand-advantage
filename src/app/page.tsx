import Motion from './Motion';
import Pieces from './Pieces';
import { Foot, Head, Lines } from './Chrome';
import { ACCESS, ASSESSMENT, CONTACT } from './links';
import { boardAt } from '../lib/hinge';

export const metadata = {
  title: 'Brand Advantage | More & Other',
  description: 'More & Other’s proprietary strategic framework and technology, showing why customers choose your brand, where it has pricing power and what it could offer next. In private beta.',
};

const YOUR_OTHER = CONTACT + '?topic=your-other';

const VALUES = [
  ['Choice', 'Why customers pick you when there are cheaper or better known alternatives.'],
  ['Price', 'How much more they’ll pay for you, and what makes it feel worth it.'],
  ['Permission', 'What else they’d happily buy from you, given what you’re already known for.'],
];
const STEPS = [
  ['Define your market', 'Set out the decision you’re facing and the competitors you’re up against.'],
  ['Build your evidence base', 'Add advertising, website copy, customer reviews and search data for your brand and theirs.'],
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

const DIM = ['#34314F', '#2B2842', '#3C3959', '#312E4A'], LIT = ['var(--saf)', 'var(--bone)', 'var(--per)', 'var(--ros)'];

/** A row of identical marks, one of which has become something else. */
function Same() {
  const k = 1 / (Math.pow(3, 0.25) / 2), square = boardAt(1), open = boardAt(0).map((Q) => Q.map((p) => [p[0] / 1000, p[1] / 1000]));
  const a = Math.min(...open.flat().map((p) => p[0])), b = Math.max(...open.flat().map((p) => p[1])), q = Math.min(k, 1.34 / (b - Math.min(...open.flat().map((p) => p[1]))));
  const wide = (Math.max(...open.flat().map((p) => p[0])) - a) * q;
  let x = 0;
  return (
    <svg className="same" viewBox="0 0 4.75 1.34" aria-hidden="true">
      {[0, 1, 2, 3, 4, 5].map((n) => {
        const at = x, odd = n === 1; x += (odd ? wide : 1) + 0.2;
        return (
          <g key={n} className={odd ? 'odd' : undefined} transform={`translate(${at.toFixed(4)} 0)`}>
            {(odd ? open.map((Q) => Q.map((c) => [(c[0] - a) * q, 1.34 + (c[1] - b) * q])) : square.map((Q) => Q.map((p) => [(p[0] / 1000) * k + 0.5, (p[1] / 1000) * k + 0.84]))).map((Q, i) => (
              <polygon key={i} points={Q.map((c) => c[0].toFixed(4) + ',' + c[1].toFixed(4)).join(' ')} style={{ fill: (odd ? LIT : DIM)[i], ['--dim' as string]: DIM[i] }} />
            ))}
          </g>
        );
      })}
    </svg>
  );
}

/** How many out of how many, one mark each. */
const Tally = ({ n, of }: { n: number; of: number }) => (
  <svg className="tally" viewBox={`0 0 ${of * 1.3 - 0.3} 1`} style={{ ['--n' as string]: of }} aria-hidden="true">
    {Array.from({ length: of }, (_, i) => <rect key={i} x={i * 1.3} width="1" height="1" className={i < n ? 'on' : undefined} />)}
  </svg>
);

export default function Home() {
  return (
    <>
      {/* If an emailed sign-in link lands here, pass it on to the page that completes sign-in. */}
      <script dangerouslySetInnerHTML={{ __html: "if(/[?&](code|token_hash)=/.test(location.search))location.replace('/auth/callback'+location.search);" }} />
      <a className="skip" href="#main">Skip to content</a>
      <Head over />
      <main id="main" className="sm">
        <section className="hero home anim g-cob">
          <div className="plane g-saf" aria-hidden="true" />
          <Pieces from={1} to={0.15} colours={['var(--per)', 'var(--bone)', 'var(--ink)', 'var(--ros)']} />
          <div className="wrap">
            <h1><Lines of={['How much of', 'an advantage', 'is your brand?']} /></h1>
            <p className="sub">Brand Advantage by More&nbsp;&amp;&nbsp;Other</p>
            <p className="lead">Our proprietary strategic framework and specialist AI investigate why customers choose your brand, where it has pricing power and what else it could offer.</p>
            <div className="acts"><a className="btn" href={ACCESS}>Request access</a><a className="go" href="/app">Sign in</a></div>
          </div>
        </section>

        <section className="sec tell g-ink"><div className="wrap">
          <h2><Lines of={['Find out where you’ve started', 'to sound like everyone else']} /></h2>
          <div className="c2">
            <div><p>Brand Advantage reads your advertising, website and customer reviews alongside your competitors’, and shows which of your strengths you could make more of.</p></div>
            <div><Same /></div>
          </div>
        </div></section>

        <section className="sec worth g-bone">
          <div className="wrap">
            <h2><Lines of={['A strong brand makes a business', 'worth more than what it sells']} /></h2>
            <div className="acts"><a className="go" href={ASSESSMENT}>Take the free Brand Value Assessment</a></div>
            <ul className="rise">{VALUES.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ul>
          </div>
        </section>

        <section className="sec split walk g-paper" id="how"><div className="wrap">
          <div className="stick">
            <h2><Lines of={['Five steps from', 'your question', 'to a decision']} /></h2>
            <Pieces to={1} box="-0.5 -0.6 1 0.92" colours={['var(--saf)', 'var(--cob)', 'var(--per)', 'var(--ros)']} />
          </div>
          <ol className="steps">{STEPS.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
        </div></section>

        <section className="sec g-ros" id="example">
          <div className="wrap split-g">
            <h2><Lines of={['Intelligence you', 'can interrogate']} /></h2>
            <div className="t">
              <p>Every finding traces back to its sources and says what would prove it wrong, so you can challenge it before you act on it. AI speeds up the investigation, and a strategist decides what to recommend.</p>
              <p className="note">Illustrative example, using a fictional software company</p>
            </div>
          </div>
          <div className="wrap proof">
            <figure><figcaption>What customers say</figcaption><blockquote>“Support is the reason we renewed. A real person who knows finance, not a ticket queue.”</blockquote></figure>
            <div>
              <p className="sub">What we found</p>
              <h3><Lines of={['Customers renew for the accountant,', 'and the advertising leaves her out']} /></h3>
              <Tally n={5} of={8} /><p>5 of 8 reviews credit the specialists.</p>
              <Tally n={1} of={15} /><p>1 of 15 adverts mentions them.</p>
            </div>
            <div>
              <p className="sub">What we’d do</p>
              <h3><Lines of={['Lead with the named specialist, and', 'prove it with named customers']} /></h3>
              <h4>The commercial opportunity</h4><p>A reason to choose the company that none of its competitors is advertising.</p>
              <h4>What would prove it wrong</h4><p>Buyers who read “comes with an expert” as “needs an expert”.</p>
            </div>
          </div>
        </section>

        <section className="sec g-saf">
          <div className="wrap split-g">
            <h2><Lines of={['Built on decades of', 'marketing science']} /></h2>
            <div className="t"><p className="lead">The experts disagree about what makes brands grow, so Brand Advantage reads your market through four schools of thought.</p></div>
          </div>
          <ul className="wrap asks">{SCHOOLS.map(([n, q]) => <li key={n}><p>{q}</p><h3>{n}</h3></li>)}</ul>
        </section>

        <picture className="photo">
          <source media="(max-width:860px)" srcSet="/brand/eclipse-phone.jpg" width={1440} height={960} />
          <img src="/brand/eclipse.jpg" width={2880} height={1382} alt="Seven views of one moon during a lunar eclipse, turning from white to deep orange." loading="lazy" />
        </picture>

        <section className="sec split g-per" id="your-other"><div className="wrap">
          <div><h2><Lines of={['Meet the other side', 'of your business']} /></h2><p className="sub">Your Other by More&nbsp;&amp;&nbsp;Other</p></div>
          <div className="t">
            <h3><Lines of={['The better we know your business,', 'the more ambitious we can', 'be on your behalf']} /></h3>
            <div className="b"><p>Your Other has a standing brief to find your next source of growth. We use Brand Advantage throughout, bringing you opportunities you haven’t had time to look for.</p></div>
            <div className="acts"><a className="btn" href={YOUR_OTHER}>Build Your Other</a></div>
          </div>
        </div></section>

        <section className="sec end g-cob"><div className="wrap">
          <h2><Lines of={['Discover where your next', 'advantage could come from']} /></h2>
          <div><a className="btn" href={ACCESS}>Request access</a><p className="small">Brand Advantage is in private beta.</p></div>
        </div></section>
      </main>
      <Motion />
      <Foot />
    </>
  );
}
