'use client';
import { useEffect, useState } from 'react';
import { Link } from '@/lib/router';
import { AnimatePresence, motion } from 'framer-motion';
import { asset } from '../lib/asset';
import { LeadForm } from './Interactive';

/* Page heading used by every inner page: breadcrumb, H1, lead, optional picture in an arch. */
export function PageHead({ crumbs = [], title, lead, image, children }) {
  return <section className={`ph ${image ? 'ph-img' : ''}`}><div className="wrap">
    <div className="ph-copy">
      <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link>{crumbs.map(([l, to]) => <span key={l}>{to ? <Link to={to}>{l}</Link> : l}</span>)}</nav>
      <h1>{title}</h1>
      {lead && <p className="lede">{lead}</p>}
      {children}
    </div>
    {image && <figure className="ph-arch"><img src={asset(image.src)} alt={`${image.room} designed for a ${image.bhk} in ${image.area}`} width={image.w} height={image.h} fetchpriority="high" /></figure>}
  </div></section>;
}

/* The free 3D design form, at the foot of every page (header and dock link to #start). */
export function StartBand({ title = 'See your space in 3D before you spend a rupee', text = 'Tell us four things. A designer replies on WhatsApp and your free 3D design follows within 72 hours.' }) {
  return <section className="band band-deep" id="start"><div className="wrap start">
    <div className="start-copy rv">
      <h2>{title}</h2>
      <p className="lede">{text}</p>
      <ul><li>No booking amount for the design</li><li>Made for your floor plan, not a stock image</li><li>A written quotation if you want one</li></ul>
    </div>
    <LeadForm />
  </div></section>;
}

/* Grid of designs that opens any picture large. */
export function Gallery({ items, big = true }) {
  const [open, setOpen] = useState(-1);
  const step = (d) => setOpen((v) => (v + d + items.length) % items.length);
  useEffect(() => {
    if (open < 0) return;
    const key = (e) => { if (e.key === 'Escape') setOpen(-1); if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); };
    window.addEventListener('keydown', key); document.documentElement.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', key); document.documentElement.style.overflow = ''; };
  }, [open, items.length]);
  const cur = open >= 0 ? items[open] : null;
  return <>
    <ul className={`work-grid ${big ? '' : 'work-grid-even'}`}>{items.map((p, k) => <li key={p.id} className={big && k % 7 === 0 ? 'big' : ''}>
      <button onClick={() => setOpen(k)} aria-label={`Open ${p.room}, ${p.bhk}, ${p.area}`}>
        <img src={asset(p.src)} alt={`${p.room} designed for a ${p.bhk} in ${p.area}`} width={p.w} height={p.h} loading="lazy" />
        <span className="work-cap"><b>{p.room}</b>{p.bhk}, {p.area}</span>
      </button>
    </li>)}</ul>
    <AnimatePresence>{cur && <motion.div className="lb" role="dialog" aria-modal="true" aria-label={cur.room} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={(e) => { if (e.target === e.currentTarget) setOpen(-1); }}>
      <button className="lb-x" onClick={() => setOpen(-1)} aria-label="Close">×</button>
      {items.length > 1 && <button className="lb-nav lb-prev" onClick={() => step(-1)} aria-label="Previous picture">‹</button>}
      <figure><img src={asset(cur.src)} alt={`${cur.room} designed for a ${cur.bhk} in ${cur.area}`} width={cur.w} height={cur.h} />
        <figcaption><b>{cur.room}</b> {cur.bhk}, {cur.area}<span>{open + 1} of {items.length}</span></figcaption></figure>
      {items.length > 1 && <button className="lb-nav lb-next" onClick={() => step(1)} aria-label="Next picture">›</button>}
    </motion.div>}</AnimatePresence>
  </>;
}

/* Simple accordion for page FAQs. */
export function QA({ items }) {
  const [open, setOpen] = useState(0);
  return <div className="faq">{items.map(([q, a], i) => <div className={`faq-item ${open === i ? 'open' : ''}`} key={q}>
    <button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}><span>{q}</span><i aria-hidden="true" /></button>
    {open === i && <div className="faq-a"><p>{a}</p></div>}
  </div>)}</div>;
}
