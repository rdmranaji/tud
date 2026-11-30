import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X, Phone, ChevronDown } from 'lucide-react';
import { SITE, WA, TERMS } from '../data/site';
import { NAV, FOOT, ANNOUNCE, OFFER } from '../data/pages';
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

// In the single-file preview there is no server, so '/#price'-style links go through the router instead.
const NavLink = ({ to, children, ...p }) => (to.startsWith('/#') && !import.meta.env.VITE_PREVIEW ? <a href={import.meta.env.BASE_URL.replace(/\/$/, '') + to} {...p}>{children}</a> : <Link to={to.startsWith('/#') ? '/' : to} {...p}>{children}</Link>);
const startHref = (pathname) => (pathname === '/design-your-home/' ? '#send' : pathname === '/thank-you/' ? import.meta.env.BASE_URL + '#start' : '#start');

function Announce({ pathname }) {
  const a = OFFER.on ? ANNOUNCE : { text: 'Free 3D design of your home within 72 hours. Pay the last 20% only at handover.', cta: 'Get mine', to: '#start' };
  if (!a.text) return null;
  return <div className="ann"><div className="wrap"><span>{a.text}</span>{a.to.startsWith('#') ? <a href={startHref(pathname)}>{a.cta}</a> : <NavLink to={a.to}>{a.cta}</NavLink>}</div></div>;
}

const WA_HELLO = WA('Hi TUD Spaces, I want to discuss interiors for my space.');

function Header() {
  const [solid, setSolid] = useState(false), [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });
  useEffect(() => { const f = () => setSolid(window.scrollY > 20); f(); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f); }, []);
  useEffect(() => { setOpen(false); }, [pathname]);
  return <>
    <header className={`hdr ${solid || open ? 'solid' : ''}`}>
      <div className="wrap">
        <Link className="logo" to="/" aria-label="TUD Spaces home"><Mark /><span>TUD SPACES</span></Link>
        <nav className="nav" aria-label="Main">{NAV.map((m) => m.to
          ? <NavLink key={m.name} to={m.to}>{m.name}</NavLink>
          : <div className="nav-g" key={m.name}><button className="nav-b" aria-haspopup="true">{m.name}<ChevronDown size={14} aria-hidden="true" /></button>
            <div className={`mega ${m.items.length > 4 ? 'mega-wide' : ''}`}>{m.items.map(([l, to, d]) => <NavLink key={to} to={to}><b>{l}</b>{d && <span>{d}</span>}</NavLink>)}</div></div>)}</nav>
        <div className="hdr-right">
          <a className="hdr-phone" href={`tel:${SITE.phone_raw}`}><Phone size={16} aria-hidden="true" />{SITE.phone}</a>
          <Btn href={startHref(pathname)} className="btn-sm">Get my free 3D design</Btn>
          <button className="menu-btn" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </div>
      </div>
      <motion.i className="hdr-bar" style={{ scaleX: bar }} aria-hidden="true" />
    </header>
    <AnimatePresence>{open && <motion.nav className="mnav" aria-label="Mobile" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: .2 }}>
      {NAV.map((m) => m.to ? <NavLink key={m.name} to={m.to} onClick={() => setOpen(false)}>{m.name}</NavLink>
        : <div className="mnav-g" key={m.name}><p>{m.name}</p>{m.items.map(([l, to]) => <NavLink key={to} to={to} onClick={() => setOpen(false)}>{l}</NavLink>)}</div>)}
      <Btn href={startHref(pathname)} onClick={() => setOpen(false)}>Get my free 3D design</Btn>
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
      {Object.entries(FOOT).map(([h, ls]) => <div key={h}><h4>{h}</h4><ul>{ls.map(([l, to]) => <li key={to}><NavLink to={to}>{l}</NavLink></li>)}</ul></div>)}
    </div>
    <div className="ftr-legal"><span>{TERMS}</span><span>© 2026 {SITE.legal} All rights reserved.</span></div>
  </div></footer>;
}

export default function Layout({ children }) {
  const { pathname } = useLocation();
  useEffectsOnRoute(pathname);
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <Announce pathname={pathname} />
    <Header />
    <main id="main">{children}</main>
    <Footer />
    <a className="wa-float" href={WA_HELLO} aria-label="Chat with TUD Spaces on WhatsApp"><WaSvg /></a>
    <nav className="dock" aria-label="Quick contact">
      <a className="d1" href={`tel:${SITE.phone_raw}`}>Call</a>
      <a className="d2" href={WA_HELLO}>WhatsApp</a>
      <a className="d3" href={startHref(pathname)}>Free 3D design</a>
    </nav>
  </>;
}
