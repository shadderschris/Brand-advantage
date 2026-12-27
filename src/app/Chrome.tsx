export const CONTACT = 'https://www.moreandother.com/contact/';
export const STUDIO = 'https://www.moreandother.com/';

/* The square: the four pieces closed. One piece takes the ground's own accent. */
export function Mark() {
  return (
    <svg viewBox="-0.329 -0.329 0.658 0.658" aria-hidden="true">
      <polygon points="0.1442,-0.1615 -0.0473,-0.3290 -0.3289,-0.3292 -0.3290,-0.0002" fill="#F2B233" />
      <polygon points="-0.3290,-0.0002 -0.3292,0.3289 0.0473,0.3290 0.1442,-0.1615" style={{ fill: 'var(--q2)' }} />
      <polygon points="-0.0473,-0.3290 0.3290,0.0002 0.3292,-0.3289" fill="#E8613A" />
      <polygon points="0.3290,0.0002 0.1442,-0.1615 0.0473,0.3290 0.3289,0.3292" fill="#F0A7A1" />
    </svg>
  );
}

export function Head({ login }: { login?: boolean }) {
  return (
    <header className="hd"><div className="wrap">
      <a className="wm" href={STUDIO} aria-label="More &amp; Other"><Mark />More &amp; Other</a>
      <a className="wm-p" href="/">Brand Advantage</a>
      <nav aria-label="Main">
        {login ? <a href="/">Back to Brand Advantage</a> : <>
          <a className="opt" href="/#how">How it works</a>
          <a className="opt" href="/#your-other">Your Other</a>
          <a href="/app">Sign in</a>
          <a className="btn" href={CONTACT}>Request access</a>
        </>}
      </nav>
    </div></header>
  );
}

export function Foot({ note }: { note?: string }) {
  return (
    <footer className="ft g-ink"><div className="wrap">
      <p className="sign">Strategy for the intelligence age</p>
      <div className="cols">
        <div><a className="wm" href={STUDIO}><Mark />More &amp; Other</a><p>Independent hybrid strategy studio</p></div>
        <nav aria-label="Footer"><a href="/">Brand Advantage</a><a href="/app">Sign in</a><a href={CONTACT}>Request access</a><a href={STUDIO}>moreandother.com</a></nav>
      </div>
      <div className="leg"><p>{note}</p><p>© More &amp; Other Studio Ltd 2026</p></div>
    </div></footer>
  );
}
