'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { asset } from '../lib/asset';
import { PROJECTS, HERO_ROOMS } from '../data/site';

const cap = (p) => `${p.room}, ${p.bhk}, ${p.area}`;

/* ---------- Hero: real rooms from this year's client homes, one after another ---------- */
export function RoomShow() {
  const [i, setI] = useState(0);
  const paused = useRef(false);
  const moved = useRef(false); // the first room shows at once (it is the page's main image); later rooms fade in
  useEffect(() => { if (i) moved.current = true; }, [i]);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => { if (!paused.current) setI((v) => (v + 1) % HERO_ROOMS.length); }, 4800);
    return () => clearInterval(t);
  }, []);
  const p = HERO_ROOMS[i];
  return <figure className="show" onMouseEnter={() => { paused.current = true; }} onMouseLeave={() => { paused.current = false; }}>
    <div className="show-frame">
      <AnimatePresence initial={false}>
        <motion.img key={p.id} src={asset(p.src)} alt={`${p.room} designed for a ${p.bhk} in ${p.area}`} width={p.w} height={p.h}
          initial={moved.current || i ? { opacity: 0, scale: 1.04 } : false} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
          transition={{ opacity: { duration: .9 }, scale: { duration: 5.6, ease: 'linear' } }} fetchpriority={i === 0 ? 'high' : undefined} />
      </AnimatePresence>
      <a className="tag" href="#price">
        <span className="tag-hole" aria-hidden="true" />
        <small>Full home from</small>
        <b>₹6.49 Lac*</b>
        <span>See what is included</span>
      </a>
    </div>
    <figcaption>
      <span className="show-cap">{cap(p)}</span>
      <span className="show-dots" role="tablist" aria-label="Choose a room">
        {HERO_ROOMS.map((r, k) => <button key={r.id} role="tab" aria-selected={k === i} aria-label={cap(r)} onClick={() => setI(k)} />)}
      </span>
    </figcaption>
  </figure>;
}

/* ---------- Work wall: filter by home size and room, open any picture large ---------- */
const SIZES = ['All homes', '1 BHK', '2 BHK', '3 BHK'];
const KINDS = [['all', 'Every room'], ['living', 'Living'], ['bedroom', 'Bedrooms'], ['kitchen', 'Kitchen and dining']];

const PAGE = 6;

export function WorkWall() {
  const [size, setSize] = useState('All homes');
  const [kind, setKind] = useState('all');
  const [open, setOpen] = useState(-1);
  const [shown, setShown] = useState(PAGE);
  useEffect(() => setShown(PAGE), [size, kind]);
  const list = useMemo(() => PROJECTS.filter((p) => (size === 'All homes' || p.bhk === size) && (kind === 'all' || p.kind === kind)), [size, kind]);
  const step = (d) => setOpen((v) => (v + d + list.length) % list.length);

  useEffect(() => {
    if (open < 0) return;
    const key = (e) => { if (e.key === 'Escape') setOpen(-1); if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); };
    window.addEventListener('keydown', key);
    document.documentElement.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', key); document.documentElement.style.overflow = ''; };
  }, [open, list.length]);

  const homes = new Set(list.map((p) => p.bhk + p.area)).size;
  const cur = open >= 0 ? list[open] : null;

  return <div className="work">
    <div className="work-bar">
      <div className="chips" role="group" aria-label="Home size">
        {SIZES.map((s) => <button key={s} className={size === s ? 'on' : ''} aria-pressed={size === s} onClick={() => setSize(s)}>{s}</button>)}
      </div>
      <div className="chips chips-quiet" role="group" aria-label="Room">
        {KINDS.map(([k, l]) => <button key={k} className={kind === k ? 'on' : ''} aria-pressed={kind === k} onClick={() => setKind(k)}>{l}</button>)}
      </div>
      <p className="work-count" aria-live="polite">{list.length} {list.length === 1 ? 'room' : 'rooms'} from {homes} {homes === 1 ? 'home' : 'homes'}</p>
    </div>

    {list.length ? <ul className="work-grid">
      {list.slice(0, shown).map((p, k) => <li key={p.id}>
        <button onClick={() => setOpen(k)} aria-label={`Open ${cap(p)}`}>
          <img src={asset(p.src)} alt={`${p.room} designed for a ${p.bhk} in ${p.area}`} width={p.w} height={p.h} loading="lazy" />
          <span className="work-cap"><b>{p.room}</b>{p.bhk}, {p.area}</span>
        </button>
      </li>)}
    </ul> : <p className="work-empty">No rooms match both filters yet. <button onClick={() => { setSize('All homes'); setKind('all'); }}>Show every room</button></p>}
    {list.length > shown && <div className="work-more"><button className="btn btn-line" onClick={() => setShown((n) => n + PAGE)}>Show {Math.min(PAGE, list.length - shown)} more rooms</button><span>{shown} of {list.length}</span></div>}

    <AnimatePresence>{cur && <motion.div className="lb" role="dialog" aria-modal="true" aria-label={cap(cur)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={(e) => { if (e.target === e.currentTarget) setOpen(-1); }}>
      <button className="lb-x" onClick={() => setOpen(-1)} aria-label="Close">×</button>
      <button className="lb-nav lb-prev" onClick={() => step(-1)} aria-label="Previous room">‹</button>
      <figure>
        <img src={asset(cur.src)} alt={`${cur.room} designed for a ${cur.bhk} in ${cur.area}`} width={cur.w} height={cur.h} />
        <figcaption><b>{cur.room}</b> {cur.bhk}, {cur.area}<span>{open + 1} of {list.length}</span></figcaption>
      </figure>
      <button className="lb-nav lb-next" onClick={() => step(1)} aria-label="Next room">›</button>
    </motion.div>}</AnimatePresence>
  </div>;
}
