// The header, menu and footer from moreandother.com, in one place.
// The public pages and the workspace both render from here, so they always match each other and the studio site.
const S = 'https://www.moreandother.com';
const PIECES = [
  ['0.1442,-0.1615 -0.0473,-0.3290 -0.3289,-0.3292 -0.3290,-0.0002', 'var(--saf)'],
  ['-0.3290,-0.0002 -0.3292,0.3289 0.0473,0.3290 0.1442,-0.1615', 'var(--q2)'],
  ['-0.0473,-0.3290 0.3290,0.0002 0.3292,-0.3289', 'var(--per)'],
  ['0.3290,0.0002 0.1442,-0.1615 0.0473,0.3290 0.3289,0.3292', 'var(--ros)'],
];
const mark = '<span class="mk"><svg class="glyph" viewBox="-0.369 -0.369 0.738 0.738" aria-hidden="true">' + PIECES.map(([p, f]) => `<polygon points="${p}" style="fill:${f}"/>`).join('') + '</svg></span>';
const nb = (t) => t.replace(/ (\S+)$/, '&nbsp;$1');

const NAV = [['/what-we-do/', 'What We Do'], ['/how-we-work/', 'How We Work'], ['/your-other/', 'Your Other'], ['/thinking/', 'Other Matters'], ['/our-story/', 'Our Story']];
const FOOT = [...NAV, ['/strategy-on-demand/', 'Strategy on Demand'], ['/find-your-advantage/', 'Find Your Advantage'], ['/find-your-advantage/brand-value-assessment/', 'Brand Value Assessment'], ['/find-your-advantage/opportunity-snapshot/', 'Opportunity Snapshot'], ['/contact/', 'Get in Touch']];
const LEGAL = [['/privacy/', 'Privacy policy'], ['/cookies/', 'Cookie policy'], ['/terms/', 'Terms of use'], ['/accessibility/', 'Accessibility']];

/** In the workspace, links open in a new tab so nobody loses their place in an investigation. */
const maker = (tab) => (path, label, cls) => `<a${cls ? ` class="${cls}"` : ''} href="${S}${path}"${tab ? ' target="_blank" rel="noopener"' : ''}>${nb(label)}</a>`;

/** The main button asks for access to the platform. People in the workspace already have it, so they don't see one. */
export function headerHTML(ground = '', tab = false) {
  const a = maker(tab), access = tab ? '' : '<a class="btn" href="/request-access">Request&nbsp;Access</a>';
  const wm = `<a class="wm" href="${S}/"${tab ? ' target="_blank" rel="noopener"' : ''} aria-label="More &amp; Other, home">${mark}More &amp;&nbsp;Other</a>`;
  return `<header class="hd ${ground}" id="hd"><div class="wrap">${wm}<nav class="nav" aria-label="Main">${NAV.map(([p, l]) => a(p, l)).join('')}${a('/find-your-advantage/', 'Find Your Advantage', 'ba')}${access}</nav><button class="mbtn" id="mbtn" type="button" aria-expanded="false" aria-controls="mnav">Menu</button></div></header>`
    + `<div class="mnav" id="mnav" hidden role="dialog" aria-modal="true" aria-label="Menu"><div class="wrap"><div class="top">${wm}<button class="mbtn" id="mclose" type="button" style="display:inline-flex">Close</button></div><ul>${NAV.map(([p, l]) => `<li>${a(p, l)}</li>`).join('')}</ul><div class="mba">${a('/find-your-advantage/', 'Find Your Advantage', 'mba-h')}</div>${access}<p class="mpf"><a href="/">Brand Advantage platform, in beta</a><a href="/app">Sign in</a></p></div></div>`;
}

export function footerHTML(note = '', tab = false) {
  const a = maker(tab);
  return `<footer class="ft"><div class="wrap"><p class="w-sign"><span>Strategy for the</span> <span>intelligence age</span></p><div class="top"><div><a class="wm" href="${S}/" aria-label="More &amp; Other, home">${mark}More &amp;&nbsp;Other</a><p class="line">Independent strategy&nbsp;studio</p><p class="line pf"><a href="/">Brand Advantage platform, in&nbsp;beta</a></p></div><nav aria-label="Footer">${FOOT.map(([p, l]) => a(p, l)).join('')}</nav></div>`
    + (note ? `<p class="ft-n">${note}</p>` : '')
    + `<div class="leg">${LEGAL.map(([p, l]) => a(p, l)).join('')}<span class="co">&copy; More &amp; Other Studio Ltd&nbsp;2026</span></div></div></footer>`;
}

/** The header takes the page's colour until the page moves, then turns white. If the row runs out of room it drops
    Find Your Advantage, then switches to the menu. The menu traps focus while it is open. Returns a clean-up. */
export function wireChrome() {
  const $ = (i) => document.getElementById(i), hd = $('hd'), mb = $('mbtn'), mn = $('mnav'), mc = $('mclose');
  if (!hd || !mb || !mn || !mc) return () => {};
  const row = hd.querySelector('.wrap'), over = () => row.scrollWidth > row.clientWidth + 1;
  const fit = () => { hd.classList.remove('tight', 'tighter'); if (over()) hd.classList.add('tight'); if (over()) hd.classList.add('tighter'); };
  const stick = () => hd.classList.toggle('stuck', window.scrollY > 24);
  const menu = (open) => { mn.hidden = !open; document.body.classList.toggle('locked', open); mb.setAttribute('aria-expanded', String(open)); (open ? mn.querySelector('ul a') : mb).focus(); };
  const show = () => menu(true), hide = () => menu(false);
  const key = (e) => {
    if (mn.hidden) return;
    if (e.key === 'Escape') return hide();
    if (e.key !== 'Tab') return;
    const f = mn.querySelectorAll('a,button'), first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  };
  const size = () => { fit(); if (!mn.hidden && getComputedStyle(mb).display === 'none') hide(); };
  stick(); fit(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  mb.addEventListener('click', show); mc.addEventListener('click', hide);
  window.addEventListener('scroll', stick, { passive: true }); window.addEventListener('resize', size); document.addEventListener('keydown', key);
  return () => { mb.removeEventListener('click', show); mc.removeEventListener('click', hide); window.removeEventListener('scroll', stick); window.removeEventListener('resize', size); document.removeEventListener('keydown', key); document.body.classList.remove('locked'); };
}
