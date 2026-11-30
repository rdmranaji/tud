'use client';
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from '@/lib/router';
import { AnimatePresence, animate, motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { asset } from '../lib/asset';
import { submitLead, preloadHumanCheck } from '../lib/track';
import { SITE, WA, BUILDS, PACKAGES, HOME_ROOMS, OFFICE_ROOMS, STEPS, GALLERY, FAQ, HERO_NOTES, PALETTE } from '../data/site';
import { Btn } from './ui';

/* ---------- Hero: the word that changes ---------- */
export function BuildWord() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % BUILDS.length), 2600);
    return () => clearInterval(t);
  }, []);
  return <span className="word"><AnimatePresence mode="wait" initial={false}>
    <motion.span key={BUILDS[i]} initial={{ y: '55%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: '-55%', opacity: 0 }} transition={{ duration: .38, ease: [.2, .7, .2, 1] }}>{BUILDS[i]}</motion.span>
  </AnimatePresence></span>;
}

/* ---------- Hero: sketch becomes the 3D design ---------- */
export function SketchReveal() {
  const [p, setP] = useState(58);
  const box = useRef(null), touched = useRef(false), dragging = useRef(false);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // One load moment: the design sweeps back to the sketch, then builds forward again.
    const c = animate(58, [58, 10, 64], { duration: 2.6, delay: .5, times: [0, .42, 1], ease: 'easeInOut', onUpdate: (v) => { if (!touched.current) setP(v); } });
    return () => c.stop();
  }, []);
  const at = (e) => { const r = box.current.getBoundingClientRect(); touched.current = true; setP(Math.min(97, Math.max(3, ((e.clientX - r.left) / r.width) * 100))); };
  return <figure className="reveal">
    <div className="reveal-box" ref={box} style={{ '--p': p + '%' }}
      onPointerDown={(e) => { dragging.current = true; e.currentTarget.setPointerCapture(e.pointerId); at(e); }}
      onPointerMove={(e) => dragging.current && at(e)}
      onPointerUp={() => { dragging.current = false; }} onPointerCancel={() => { dragging.current = false; }}>
      <img className="reveal-sketch" src={asset('/media/hero-sketch-v2.jpg')} alt="" width="1115" height="679" draggable="false" />
      <img className="reveal-render" src={asset('/media/hero-living.jpg')} alt="Living room 3D design with a teal corner sofa, a carved mural wall and a prayer unit" width="1115" height="679" draggable="false" />
      {HERO_NOTES.map((n, i) => <span className="pin" key={n.label} style={{ left: n.x + '%', top: n.y + '%', '--i': i }}><i /><em>{n.label}</em></span>)}
      <span className="reveal-tag t-render">3D design</span>
      <span className="reveal-tag t-sketch">Sketch</span>
      <span className="reveal-line" aria-hidden="true"><i /></span>
      <input className="reveal-range" type="range" min="3" max="97" value={Math.round(p)} aria-label="Slide between the sketch and the 3D design" onChange={(e) => { touched.current = true; setP(Number(e.target.value)); }} />
    </div>
    <figcaption>Drag the line. This is what you receive, free, within 72 hours of sharing your floor plan.</figcaption>
  </figure>;
}

/* ---------- Hero composition: slider, an arched detail and a turning badge ---------- */
export function HeroArt() {
  return <div className="hero-art">
    <SketchReveal />
    <img className="hero-arch" src={asset('/media/concept-wardrobe.jpg')} alt="Fluted wardrobe with an arched niche and brass handles" width="528" height="789" />
    <a className="badge" href="#start" aria-label="Get a free 3D design in 72 hours">
      <svg viewBox="0 0 140 140" aria-hidden="true">
        <defs><path id="badge-ring" d="M70 70m-52 0a52 52 0 1 1 104 0a52 52 0 1 1 -104 0" /></defs>
        <text><textPath href="#badge-ring" startOffset="0">Free 3D design ◆ ready in 72 hours ◆ </textPath></text>
      </svg>
      <b>72<small>hrs</small></b>
    </a>
  </div>;
}

/* ---------- Material palette ---------- */
export function Palette() {
  return <div className="palette">{PALETTE.map((m, i) => <figure className="swatch rv" style={{ '--i': i }} key={m.key}>
    <div className={`swatch-chip m-${m.key}`} />
    <figcaption><b>{m.name}</b><span>{m.use}</span></figcaption>
  </figure>)}</div>;
}

/* ---------- Moving band of what we build ---------- */
export function Marquee() {
  const words = ['Homes', 'Offices', 'Showrooms', 'Cafes', 'Villas', 'Kitchens', 'Wardrobes'];
  const row = (k) => <div className="mq-row" key={k} aria-hidden={k ? 'true' : undefined}>{words.map((w) => <span key={w}>{w}<i /></span>)}</div>;
  return <div className="mq"><div className="mq-track">{row(0)}{row(1)}</div></div>;
}

/* ---------- Live floor plan: click a room, see what goes in it ---------- */
const HOME_PLAN = { master: [20, 20, 210, 170], kids: [230, 20, 180, 170], guest: [410, 20, 210, 170], foyer: [20, 190, 200, 100], kitchen: [20, 290, 200, 130], living: [220, 190, 240, 230], dining: [460, 190, 160, 230] };
const OFFICE_PLAN = { conference: [20, 20, 230, 160], cabins: [250, 20, 190, 160], pantry: [440, 20, 180, 160], reception: [20, 180, 180, 240], work: [200, 180, 420, 240] };

function Decor({ k, b }) {
  const [x, y, w, h] = b, cx = x + w / 2, cy = y + h / 2;
  const bed = <><rect x={cx - 42} y={y + 34} width="84" height="96" rx="4" /><path d={`M${cx - 42} ${y + 60}h84`} /></>;
  switch (k) {
    case 'master': case 'kids': case 'guest': return bed;
    case 'living': return <><path d={`M${x + 40} ${y + 60}h120v36h-84v70h-36z`} /><rect x={x + 96} y={y + 116} width="56" height="34" rx="3" /></>;
    case 'dining': return <><circle cx={cx} cy={cy + 10} r="34" /><circle cx={cx} cy={cy + 10} r="52" strokeDasharray="4 10" /></>;
    case 'kitchen': return <path d={`M${x + 22} ${y + 44}h${w - 44}v22h-${w - 76}v${h - 88}h-32z`} />;
    case 'foyer': return <rect x={x + w - 54} y={y + 20} width="30" height="60" rx="3" />;
    case 'conference': return <ellipse cx={cx} cy={cy + 8} rx="72" ry="30" />;
    case 'cabins': return <><path d={`M${cx} ${y}v${h}`} /><rect x={x + 22} y={y + 44} width="50" height="26" rx="3" /><rect x={cx + 22} y={y + 44} width="50" height="26" rx="3" /></>;
    case 'pantry': return <><path d={`M${x + 20} ${y + 48}h${w - 40}`} /><circle cx={cx} cy={cy + 34} r="18" /></>;
    case 'reception': return <path d={`M${x + 36} ${y + 70}a54 54 0 0 0 108 0`} />;
    case 'work': return <>{[0, 1, 2, 3].map((c) => [0, 1].map((r) => <rect key={`${c}${r}`} x={x + 44 + c * 92} y={y + 62 + r * 78} width="62" height="34" rx="3" />))}</>;
    default: return null;
  }
}

export function PlanExplorer({ initial = 'home' }) {
  const [mode, setMode] = useState(initial);
  const [room, setRoom] = useState(initial === 'office' ? 'work' : 'living');
  const [tier, setTier] = useState('premium');
  const [draw, setDraw] = useState(false);
  const fig = useRef(null);
  useEffect(() => { // the plan draws itself the first time it scrolls into view
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setDraw(true); io.disconnect(); } }, { threshold: .35 });
    io.observe(fig.current); return () => io.disconnect();
  }, []);
  const isHome = mode === 'home';
  const plan = isHome ? HOME_PLAN : OFFICE_PLAN, rooms = isHome ? HOME_ROOMS : OFFICE_ROOMS;
  const cur = rooms.find((r) => r.key === room) || rooms[0];
  const pkg = PACKAGES.find((x) => x.key === tier);
  const items = isHome ? cur[tier] : cur.items;
  const swap = (m) => { setMode(m); setRoom(m === 'home' ? 'living' : 'work'); };
  const msg = isHome ? `Hi TUD Spaces, I want a quote for my home with the ${pkg.name} finish. I was looking at the ${cur.name.toLowerCase()}.` : `Hi TUD Spaces, I want a quote for an office fit-out. I was looking at the ${cur.name.toLowerCase()}.`;
  return <div className="plan-grid">
    <div className="plan-side">
      <div className="seg-toggle" role="tablist" aria-label="Type of space">
        {[['home', 'Homes'], ['office', 'Offices']].map(([k, l]) => <button key={k} role="tab" aria-selected={mode === k} className={mode === k ? 'on' : ''} onClick={() => swap(k)}>{l}{mode === k && <motion.i layoutId="seg-pill" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}</button>)}
      </div>
      <figure className="plan-fig" ref={fig}>
        <svg key={mode} className={`plan ${draw ? 'draw' : ''}`} viewBox="0 0 640 440" role="group" aria-label={isHome ? 'Floor plan of a three bedroom home' : 'Floor plan of an office'}>
          <rect className="plan-outer" x="20" y="20" width="600" height="400" pathLength="1" />
          {rooms.map((r, i) => { const b = plan[r.key]; const on = r.key === cur.key; return (
            <g key={r.key} className={`room ${on ? 'on' : ''}`} style={{ '--d': `${.12 * i + .2}s` }} role="button" tabIndex="0" aria-pressed={on} aria-label={r.name}
              onClick={() => setRoom(r.key)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setRoom(r.key); } }}>
              <rect className="room-fill" x={b[0]} y={b[1]} width={b[2]} height={b[3]} />
              <rect className="wall" x={b[0]} y={b[1]} width={b[2]} height={b[3]} pathLength="1" />
              <g className="decor"><Decor k={r.key} b={b} /></g>
              <text x={b[0] + 14} y={b[1] + 26}>{r.name}</text>
            </g>); })}
        </svg>
        <figcaption>{isHome ? 'A sample 3 BHK. Tap any room.' : 'A sample office floor. Tap any zone.'}</figcaption>
      </figure>
    </div>
    <div className="plan-panel">
      {isHome && <div className="chips" role="group" aria-label="Package">{PACKAGES.map((x) => <button key={x.key} className={tier === x.key ? 'on' : ''} aria-pressed={tier === x.key} onClick={() => setTier(x.key)}>{x.name}</button>)}</div>}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={mode + cur.key + (isHome ? tier : '')} className="plan-detail" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: .22 }}>
          <h3>{cur.name}</h3>
          {items.length ? <ul>{items.map((t) => <li key={t}>{t}</li>)}</ul> : <p className="plan-empty">The Essential package is planned for a 2 BHK, so it has no separate kids room. Choose Premium or Luxe to see one.</p>}
          {isHome
            ? <p className="plan-price"><span>{pkg.name}, {pkg.home}, starting at</span><b>₹{pkg.price} Lac*</b></p>
            : <p className="plan-price"><span>Offices are quoted on your floor plan and brand</span><b>Free 3D design first</b></p>}
        </motion.div>
      </AnimatePresence>
      <Btn kind="wa" href={WA(msg)}>Get my quote on WhatsApp</Btn>
    </div>
  </div>;
}

/* ---------- Payment schedule ---------- */
export function PayBar() {
  return <div className="pay-bar rv" role="img" aria-label="Payment schedule: 50 percent at booking, 30 percent at mid-execution, 20 percent at handover">
    <div className="seg seg-1"><b>50%</b><span>Booking</span></div>
    <div className="seg seg-2"><b>30%</b><span>Mid-execution</span></div>
    <div className="seg seg-3"><b>20%</b><span>Handover</span></div>
  </div>;
}

/* ---------- Process: a line that fills as you scroll ---------- */
export function Process() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.55'] });
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  return <div className="steps-wrap" ref={ref}>
    <div className="steps-rail" aria-hidden="true"><motion.i style={{ scaleX: fill, scaleY: fill }} /></div>
    <ol className="steps">{STEPS.map((s) => <li key={s.name}><b>{s.name}</b><span>{s.text}</span></li>)}</ol>
  </div>;
}

/* ---------- Designs: a film strip that travels with the page ---------- */
export function FilmStrip() {
  const ref = useRef(null), still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const x = useTransform(scrollYProgress, [0, 1], ['3%', '-42%']);
  return <div className="film" ref={ref}>
    <motion.div className="film-track" style={still ? undefined : { x }}>
      {GALLERY.map((g) => <figure key={g.src} className={g.w < g.h ? 'arch' : ''} style={{ '--ar': g.w / g.h }}>
        <img src={asset(g.src)} alt={g.alt} width={g.w} height={g.h} loading="lazy" />
        <figcaption>{g.cap}</figcaption>
      </figure>)}
    </motion.div>
  </div>;
}

/* ---------- FAQ ---------- */
export function Faq() {
  const [open, setOpen] = useState(0);
  return <div className="faq">{FAQ.map(([q, a], i) => <div className={`faq-item ${open === i ? 'open' : ''}`} key={q}>
    <button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}><span>{q}</span><i aria-hidden="true" /></button>
    <AnimatePresence initial={false}>{open === i && <motion.div className="faq-a" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: .25 }}><p>{a}</p></motion.div>}</AnimatePresence>
  </div>)}</div>;
}

/* ---------- Lead form ---------- */
const SPACES = ['2 BHK home', '3 BHK home', '4 BHK home or villa', 'Office', 'Showroom or cafe'];
const AREAS = ['Ahmedabad', 'Navi Mumbai', 'Surat', 'Another city'];
export function LeadForm() {
  const nav = useNavigate();
  const [f, setF] = useState({ name: '', phone: '', email: '', space: SPACES[1], city: AREAS[0], hp: '' });
  const [err, setErr] = useState(''), [busy, setBusy] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const send = async (e) => {
    e.preventDefault();
    let phone = f.phone.replace(/\D/g, ''); if (phone.length === 12 && phone.startsWith('91')) phone = phone.slice(2);
    if (!f.name.trim()) return setErr('Please enter your name.');
    if (phone.length !== 10) return setErr('Please enter a 10-digit mobile number.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test((f.email || '').trim())) return setErr('Please enter an email address, like name@gmail.com.');
    setErr(''); setBusy(true);
    await submitLead({ name: f.name.trim(), phone, email: f.email.trim(), service: `${f.space} in ${f.city}`, goal: 'Free 3D design', hp: f.hp }, { formEndpoint: SITE.form_endpoint, wa: SITE.wa });
    nav('/thank-you/');
  };
  return <form className="form" onSubmit={send} onFocus={preloadHumanCheck} noValidate>
    <div className="field"><label htmlFor="lead-name">Your name</label><input id="lead-name" value={f.name} onChange={set('name')} autoComplete="name" /></div>
    <div className="field"><label htmlFor="lead-phone">WhatsApp number</label><input id="lead-phone" value={f.phone} onChange={set('phone')} type="tel" inputMode="numeric" autoComplete="tel" placeholder="10-digit mobile number" /></div>
        <div className="field"><label htmlFor="lead-email">Email</label><input id="lead-email" value={f.email} onChange={set('email')} type="email" inputMode="email" autoComplete="email" /></div>
    <div className="field-row">
      <div className="field"><label htmlFor="lead-space">Your space</label><select id="lead-space" value={f.space} onChange={set('space')}>{SPACES.map((s) => <option key={s}>{s}</option>)}</select></div>
      <div className="field"><label htmlFor="lead-city">City</label><select id="lead-city" value={f.city} onChange={set('city')}>{AREAS.map((s) => <option key={s}>{s}</option>)}</select></div>
    </div>
    <input className="hp" tabIndex="-1" autoComplete="off" aria-hidden="true" value={f.hp} onChange={set('hp')} name="website" />
    {err && <p className="err" role="alert">{err}</p>}
    <button className="btn btn-gold" type="submit" disabled={busy}>{busy ? 'Sending your details' : 'Get my free 3D design'}</button>
    <p className="note">We use your number only to reply about your space.</p>
  </form>;
}
