import './home.css';
import Hinge from './Hinge';
import Reveal from './Reveal';
import { CONTACT, Foot, Head } from './Chrome';

export const metadata = {
  title: 'Brand Advantage | More & Other',
  description: 'More & Other’s proprietary framework and technology for understanding what a brand is worth and how to grow it. In private beta.',
};

const YOUR_OTHER = CONTACT + '?topic=your-other';

const STEPS = [
  ['Define your market', 'Identify the brand, its competitors and the strategic questions you want to answer.'],
  ['Build your evidence base', 'Add advertising, website copy, customer reviews, search data and anything else you hold, by pasting it in or uploading it.'],
  ['Examine the competition', 'Explore where brands converge, where they differ and what customers appear to value.'],
  ['Identify opportunities', 'See where your brand could have an advantage, and which evidence from your market supports it.'],
  ['Decide what to do next', 'Write a brief for each opportunity worth pursuing.'],
];
const SCHOOLS = [
  ['Distinctiveness', 'How recognisable is your brand, and which assets could make it more memorable?'],
  ['Meaningful difference', 'What gives customers a compelling reason to choose you over the alternatives?'],
  ['Behavioural science', 'What influences customer decisions, and where could you make choosing your brand easier?'],
  ['Long and short', 'How effectively are you balancing immediate commercial performance with future brand demand?'],
];
const VALUES = [
  ['Choice', 'Whether customers pick you when there are cheaper or better known alternatives.'],
  ['Price', 'How much more they’ll pay for you, and what makes them feel it’s worth it.'],
  ['Permission', 'What else they’d trust you to sell them, given what you’re already known for.'],
];
const CHECKS = [
  ['Traceable evidence', 'Every finding can be traced back to its original sources.'],
  ['Intellectual rigour', 'Recommendations are open to challenge, with consideration given to alternative explanations and contradictory evidence.'],
  ['Strategic judgement', 'AI speeds up the investigation. A strategist questions the findings and decides what to recommend.'],
];

const H1 = 'How much of an advantage is your brand?';

export default function Home() {
  return (
    <div className="bm">
      {/* If an emailed sign-in link lands here, pass it on to the page that completes sign-in. */}
      <script dangerouslySetInnerHTML={{ __html: "if(/[?&](code|token_hash)=/.test(location.search))location.replace('/auth/callback'+location.search);" }} />
      <a className="skip" href="#main">Skip to content</a>
      <main id="main">
        <section className="hero g-cob">
          <div className="field" aria-hidden="true" />
          <Head />
          <div className="wrap hero-in">
            <h1 aria-label={H1}>{H1.split(' ').map((w, i) => <span key={i} aria-hidden="true"><span className="w" style={{ animationDelay: (i * 60) + 'ms' }}>{w}</span>{' '}</span>)}</h1>
            <div className="hero-b">
              <p className="lede">Brand Advantage is More &amp; Other’s proprietary framework and technology for understanding what a brand is worth and how to grow it.</p>
              <p className="l2">It shows where your brand stands, what sets it apart and what it could do next.</p>
              <p className="acts"><a className="btn" href={CONTACT}>Request access</a><a className="go" href="#how">See how it works <span aria-hidden="true">↓</span></a></p>
            </div>
          </div>
          <Hinge className="board" />
        </section>

        <section className="two g-ink"><div className="wrap sec" data-rv>
          <h2>Discover what you might be missing</h2>
          <div className="txt">
            <p className="lede">See how your brand compares with its competitors, where your communications are becoming indistinguishable and which strengths you could be making more of.</p>
            <p>Brand Advantage brings together evidence from across your market to identify opportunities that might otherwise go unnoticed.</p>
          </div>
        </div></section>

        <section className="find">
          <div className="say g-bone">
            <h2>From intelligence to opportunity</h2>
            <p>Every finding is supported by evidence, with an explanation of its commercial significance and a recommendation for what to explore next.</p>
            <p>Understand where the thinking comes from, challenge the conclusions and turn the promising opportunities into briefs.</p>
          </div>
          <article className="g-paper" aria-label="An example finding, using a fictional brand">
            <p className="ill">Example finding, with a fictional brand and data</p>
            <h3>Customers renew for the accountant, and the advertising leaves her out</h3>
            <blockquote><p>“Support is the reason we renewed. A real person who knows finance, not a ticket queue.”</p><cite>Customer review</cite></blockquote>
            <dl>
              <div><dt>The evidence</dt><dd>5 of 8 reviews credit the specialists. 1 of 15 adverts mentions them. No rival claims this ground.</dd></div>
              <div><dt>The move</dt><dd>Lead with the named specialist, and prove it with named customers.</dd></div>
              <div><dt>What would prove it wrong</dt><dd>Buyers who read “comes with an expert” as “needs an expert”.</dd></div>
            </dl>
          </article>
        </section>

        <section className="g-saf" id="how"><div className="wrap sec" data-rv>
          <h2>How it works</h2>
          <ol className="rows">{STEPS.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
        </div></section>

        <section>
          <div className="sch-h g-paper two"><div className="wrap">
            <h2>Built on decades of marketing science</h2>
            <p className="lede txt">There are different schools of thought about what makes brands successful. Brand Advantage draws on four of them to give a more complete picture of your competitive position.</p>
          </div></div>
          <ul className="sch">{SCHOOLS.map(([n, q], k) => <li key={n} className={['g-cob', 'g-ros', 'g-per', 'g-ink'][k]}><h3>{n}</h3><p>{q}</p></li>)}</ul>
        </section>

        <section className="g-paper"><div className="wrap sec" data-rv>
          <h2>What a stronger brand can change</h2>
          <ul className="cpp">{VALUES.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ul>
        </div></section>

        <section className="g-bone"><div className="wrap sec" data-rv>
          <h2>Intelligence you can interrogate</h2>
          <ul className="rows">{CHECKS.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ul>
        </div></section>

        <section className="yo g-per" id="your-other">
          <img src="/brand/other-side.jpg" width={2000} height={1100} loading="lazy" alt="A pink and blue building with a person waving from a high window, and the same building seen in reverse in cobalt and orange" />
          <div className="two"><div className="wrap sec">
            <div><p className="kick">Your Other by More &amp; Other</p><h2>Put this to work on your business</h2></div>
            <div className="txt">
              <p className="l1">The better we know your business, the more valuable our thinking can become.</p>
              <p>Your Other is an ongoing strategy and intelligence partnership. It combines senior strategists, Brand Advantage and specialist AI agents to develop commercial opportunities for your business, and you don’t always have to write the brief.</p>
              <p className="acts"><a className="btn" href={YOUR_OTHER}>Build Your Other</a></p>
            </div>
          </div></div>
        </section>

        <section className="next g-cob"><div className="wrap sec">
          <h2>Discover where your next advantage could come from</h2>
          <p className="lede">Brand Advantage is in private beta. Tell us about your brand and we’ll let you know when we can give you access.</p>
          <p className="acts"><a className="btn" href={CONTACT}>Request access</a></p>
        </div></section>
      </main>

      <Reveal />
      <Foot note="Examples use a fictional brand. Brand Advantage reads public signals and does not measure what buyers think." />
    </div>
  );
}
