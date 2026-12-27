import './home.css';
import './not-found.css';
import { CONTACT, Foot, Head } from './Chrome';
import { boardAt } from '../lib/hinge';

export const metadata = { title: 'Page not found | Brand Advantage', robots: { index: false, follow: false } };

const COLOURS = ['#F2B233', '#EFE6D6', '', '#F0A7A1'];
const pts = (Q: number[][]) => Q.map((p) => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');

/* The square with its orange piece missing: a dashed line marks where it should be. */
function MissingPiece() {
  const st = boardAt(1);
  return (
    <svg className="nf-board" viewBox="-500 -500 1000 1000" aria-hidden="true">
      {st.map((Q, i) => i === 2
        ? <polygon key={i} className="nf-gap" points={pts(Q)} />
        : <polygon key={i} points={pts(Q)} fill={COLOURS[i]} />)}
    </svg>
  );
}

const ROUTES = [
  ['/#how', 'Brand Advantage', 'Five steps, from defining your market to deciding what to do next'],
  ['/app', 'Sign in', 'For teams already using the private beta'],
  ['https://www.moreandother.com', 'More & Other', 'The independent hybrid strategy studio behind Brand Advantage'],
];

export default function NotFound() {
  return (
    <div className="bm">
      <a className="skip" href="#main">Skip to content</a>
      <main id="main">
        <section className="nf g-cob">
          <Head />
          <div className="wrap">
            <div>
              <p className="kick">Page not found</p>
              <h1>We can&rsquo;t find that page</h1>
              <p className="lede">It may have moved, or there&rsquo;s a typo in the address. Try one of these instead.</p>
              <p className="acts"><a className="btn" href="/">Back to Brand Advantage</a><a className="go" href={CONTACT}>Request access <span aria-hidden="true">↗︎</span></a></p>
            </div>
            <MissingPiece />
          </div>
        </section>
        <section className="g-paper"><div className="wrap sec">
          <h2>Other places to start</h2>
          <ul className="rows">{ROUTES.map(([href, label, line]) => (
            <li key={href}><h3><a href={href}>{label}</a></h3><p>{line}</p></li>
          ))}</ul>
        </div></section>
      </main>
      <Foot />
    </div>
  );
}
