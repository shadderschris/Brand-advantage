import Motion from './Motion';
import Pieces from './Pieces';
import { Foot, Head } from './Chrome';
import { ACCESS } from './links';

export const metadata = { title: 'Page not found | Brand Advantage', robots: { index: false, follow: false } };

const ROUTES = [['/', 'Brand Advantage'], [ACCESS, 'Request Access'], ['/app', 'Sign In'], ['https://www.moreandother.com', 'More & Other']];

export default function NotFound() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Head over />
      <main id="main" className="sm">
        <section className="hero anim g-cob">
          <div className="plane g-per" aria-hidden="true" />
          <Pieces from={1} to={0.6} colours={['var(--saf)', 'var(--bone)', 'var(--ink)', 'var(--ros)']} />
          <div className="wrap">
            <h1>We can’t find that page</h1>
            <p className="lead">It may have moved, or there’s a typo in the address. Try one of these instead.</p>
            <ul className="jump">{ROUTES.map(([href, label]) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
          </div>
        </section>
      </main>
      <Motion />
      <Foot />
    </>
  );
}
