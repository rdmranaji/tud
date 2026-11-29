import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';
import { SITE, MENU, WA, TERMS } from '../data/site';
import { WaSvg, Btn, Mark } from './ui';
import { pageView, captureUtm } from '../lib/track';
import { metaFor } from '../routes';

function useEffectsOnRoute(pathname) {
  const first = useRef(true);
  useEffect(() => {
    document.documentElement.classList.add('js');
    const m = metaFor(pathname);
    if (m) { document.title = m.title; const d = document.querySelector('meta[name="description"]'); d && d.setAttribute('content', m.desc); }
    if (!location.hash) window.scrollTo(0, 0);
    captureUtm();
    if (first.current) first.current = false; else pageView(pathname);
    // reveal-on-scroll: sets data-in (an attribute, so React re-renders cannot hide content again)
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.setAttribute('data-in', ''); io.unobserve(e.target); } }), { rootMargin: '0px 0px -60px 0px' });
    const scan = () => document.querySelectorAll('.rv:not([data-in])').forEach((el) => io.observe(el));
    const t = setTimeout(scan, 30);
    const mo = new MutationObserver(scan); mo.observe(document.getElementById('main'), { childList: true, subtree: true });
    return () => { clearTimeout(t); io.disconnect(); mo.disconnect(); };
  }, [pathname]);
}

const WA_HELLO = WA('Hi TUD Spaces, I want to discuss interiors for my space.');

function Header() {
  const [solid, setSolid] = useState(false), [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const home = pathname === '/';
  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });
  useEffect(() => { const f = () => setSolid(window.scrollY > 20); f(); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f); }, []);
  useEffect(() => { setOpen(false); }, [pathname]);
  const to = (hash) => (home ? `#${hash}` : `/#${hash}`);
  return <>
    <header className={`hdr ${solid || open ? 'solid' : ''}`}>
      <div className="wrap">
        <Link className="logo" to="/" aria-label="TUD Spaces home"><Mark /><span>TUD SPACES</span></Link>
        <nav className="nav" aria-label="Main">{MENU.map((m) => m.to ? <Link key={m.to} to={m.to}>{m.name}</Link> : <a key={m.hash} href={to(m.hash)}>{m.name}</a>)}</nav>
        <div className="hdr-right">
          <a className="hdr-phone" href={`tel:${SITE.phone_raw}`}><Phone size={16} aria-hidden="true" />{SITE.phone}</a>
          <Btn href={to('start')} className="btn-sm">Get my free 3D design</Btn>
          <button className="menu-btn" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </div>
      </div>
      <motion.i className="hdr-bar" style={{ scaleX: bar }} aria-hidden="true" />
    </header>
    <AnimatePresence>{open && <motion.nav className="mnav" aria-label="Mobile" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: .2 }}>
      {MENU.map((m) => m.to ? <Link key={m.to} to={m.to} onClick={() => setOpen(false)}>{m.name}</Link> : <a key={m.hash} href={to(m.hash)} onClick={() => setOpen(false)}>{m.name}</a>)}
      <Btn href={to('start')} onClick={() => setOpen(false)}>Get my free 3D design</Btn>
    </motion.nav>}</AnimatePresence>
  </>;
}

function Footer() {
  return <footer className="ftr"><div className="wrap">
    <div className="ftr-top">
      <div>
        <div className="ftr-brand">{SITE.legal}</div>
        <p>Turnkey interiors for homes and businesses. One agreement, milestone payments, one accountable team.</p>
      </div>
      <div><h4>Visit</h4><p>{SITE.address}</p><p>{SITE.hours}</p></div>
      <div><h4>Talk to us</h4><ul>
        <li><a href={`tel:${SITE.phone_raw}`}>{SITE.phone}</a></li>
        <li><a href={WA_HELLO}>WhatsApp</a></li>
        <li><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
      </ul></div>
      <div><h4>Explore</h4><ul>{MENU.slice(0, 4).map((m) => <li key={m.name}>{m.to ? <Link to={m.to}>{m.name}</Link> : <a href={`/#${m.hash}`}>{m.name}</a>}</li>)}</ul></div>
    </div>
    <div className="ftr-legal"><span>{TERMS}</span><span>© 2026 {SITE.legal} All rights reserved.</span></div>
  </div></footer>;
}

export default function Layout({ children }) {
  const { pathname } = useLocation();
  useEffectsOnRoute(pathname);
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <Header />
    <main id="main">{children}</main>
    <Footer />
    <a className="wa-float" href={WA_HELLO} aria-label="Chat with TUD Spaces on WhatsApp"><WaSvg /></a>
    <nav className="dock" aria-label="Quick contact">
      <a className="d1" href={`tel:${SITE.phone_raw}`}>Call</a>
      <a className="d2" href={WA_HELLO}>WhatsApp</a>
      <a className="d3" href={pathname === '/' ? '#start' : '/#start'}>Free 3D design</a>
    </nav>
  </>;
}
