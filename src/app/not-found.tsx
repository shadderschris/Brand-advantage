import './home.css';
import './not-found.css';
import { boardAt, PIECE_COLOURS } from '../lib/hinge';

export const metadata = { title: 'Page not found | Brand Advantage', robots: { index: false, follow: false } };

const CONTACT = 'https://www.moreandother.com/contact/';
const pts = (Q: number[][]) => Q.map((p) => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');

/* The closed board with its persimmon piece missing: a dashed line marks where it should be. */
function MissingPiece() {
  const st = boardAt(1);
  return (
    <svg className="nf-board" viewBox="-500 -500 1000 1000" aria-hidden="true">
      {st.map((Q, i) => i === 2
        ? <polygon key={i} className="nf-gap" points={pts(Q)} />
        : <polygon key={i} points={pts(Q)} fill={PIECE_COLOURS[i]} stroke="#1D2CC4" strokeWidth={12} strokeLinejoin="round" />)}
    </svg>
  );
}

const ROUTES = [
  ['/#how', 'Brand Advantage', 'Five steps, from defining your market to deciding what to do next', 'See how it works'],
  ['/app', 'Sign in', 'For teams already using the private beta', 'Go to sign in'],
  ['https://www.moreandother.com', 'More & Other', 'The strategy studio behind Brand Advantage', 'Visit moreandother.com'],
];

export default function NotFound() {
  return (
    <div className="bm">
      <a className="skip" href="#main">Skip to content</a>
      <header className="bm-top mo-on-cobalt">
        <a className="logo" href="/" aria-label="Brand Advantage by More & Other, home"><img src="/brand/wordmark-on-cobalt.svg" alt="More &amp; Other" /></a>
        <nav aria-label="Main">
          <a className="plain" href="/app">Sign in</a>
          <a className="mo-btn" href={CONTACT}>Request access</a>
        </nav>
      </header>

      <div className="bm-hero nf-hero mo-on-cobalt">
        <div>
          <p className="nf-k">Page not found</p>
          <h1>We can&rsquo;t find that page</h1>
          <p className="lede">It may have moved, or there&rsquo;s a typo in the address. Try one of these instead.</p>
          <div className="row">
            <a className="mo-btn" href="/">Back to Brand Advantage <span aria-hidden="true">&rarr;</span></a>
            <a className="mo-btn mo-line" href={CONTACT}>Request access</a>
          </div>
        </div>
        <MissingPiece />
      </div>

      <main id="main" className="bm-sheets">
        <div className="mo-sheet"><section className="s-paper">
          <div className="in">
            <h2>Other places to start</h2>
            <ul className="nf-routes">{ROUTES.map(([href, label, line, more]) => (
              <li key={href}><a href={href}><span className="nf-ty">{label}</span><span className="nf-h">{line}</span><span className="nf-more">{more} &rarr;</span></a></li>
            ))}</ul>
          </div>
        </section></div>
      </main>

      <footer className="bm-foot">
        <div className="cols">
          <a href="https://www.moreandother.com" aria-label="More & Other"><img src="/brand/wordmark-on-cobalt.svg" alt="More &amp; Other" /></a>
          <nav aria-label="Footer"><a href="/app">Sign in</a><a href={CONTACT}>Request access</a><a href="https://www.moreandother.com">moreandother.com</a></nav>
        </div>
        <div className="legal"><p className="copy">© 2026 More &amp; Other Studio Ltd</p></div>
      </footer>
    </div>
  );
}
