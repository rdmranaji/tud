'use client';
// One small form in front of every "free 3D design" and WhatsApp button on the site.
// The visitor gives name, mobile and email once; the lead is saved, then they continue
// to WhatsApp (with their message ready) or to the thank-you page with the next step.
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useNavigate, useLocation } from '@/lib/router';
import { submitLead, preloadHumanCheck, track } from '../lib/track';
import { SITE, WA } from '../data/site';

const Ctx = createContext({ open: () => {} });
export const useLead = () => useContext(Ctx);

const DONE = 'tud_lead_done';
const isDone = () => { try { return !!sessionStorage.getItem(DONE); } catch (e) { return false; } };

export function LeadProvider({ children }) {
  const [req, setReq] = useState(null); // { intent: '3d' | 'whatsapp', msg, service }
  const open = useCallback((r) => setReq({ intent: '3d', ...r }), []);
  const { pathname } = useLocation();

  // Catch clicks on any WhatsApp link or "#start" (free 3D design) link anywhere on the site.
  useEffect(() => {
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const a = e.target.closest && e.target.closest('a[href]');
      if (!a || a.hasAttribute('data-noform') || a.closest('.lm')) return;
      const href = a.getAttribute('href') || '';
      const wa = /wa\.me\/|api\.whatsapp\.com/.test(href);
      const start = /#start$/.test(href);
      if (!wa && !start) return;
      if (isDone()) return; // details already given in this visit: let the link work as normal
      e.preventDefault();
      let msg = '';
      if (wa) { try { msg = new URL(href).searchParams.get('text') || ''; } catch (err) {} }
      setReq({ intent: wa ? 'whatsapp' : '3d', msg, service: a.getAttribute('data-service') || '' });
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  useEffect(() => { setReq(null); }, [pathname]);

  return <Ctx.Provider value={{ open }}>
    {children}
    <AnimatePresence>{req && <LeadModal req={req} close={() => setReq(null)} />}</AnimatePresence>
  </Ctx.Provider>;
}

const COPY = {
  '3d': { h: 'Get your free 3D design', p: 'Tell us where to send it. A designer will ask for your floor plan, and your 3D design follows within 72 hours of getting it.', b: 'Get my free 3D design' },
  whatsapp: { h: 'Chat with us on WhatsApp', p: 'Leave your details so a designer can reply even if the chat drops. WhatsApp opens next with your message ready.', b: 'Continue to WhatsApp' },
};

function LeadModal({ req, close }) {
  const nav = useNavigate();
  const [f, setF] = useState({ name: '', phone: '', email: '', hp: '' });
  const [err, setErr] = useState({}), [busy, setBusy] = useState(false);
  const first = useRef(null), box = useRef(null);
  const c = COPY[req.intent] || COPY['3d'];
  const set = (k) => (e) => { setF({ ...f, [k]: e.target.value }); if (err[k]) setErr({ ...err, [k]: '' }); };

  useEffect(() => {
    const prev = document.activeElement;
    first.current && first.current.focus();
    document.documentElement.style.overflow = 'hidden';
    const key = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'Tab' && box.current) { // keep focus inside the form
        const els = box.current.querySelectorAll('input:not(.hp),button,a[href]');
        const a = els[0], z = els[els.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    };
    window.addEventListener('keydown', key);
    track('LeadFormOpen', { intent: req.intent });
    return () => { window.removeEventListener('keydown', key); document.documentElement.style.overflow = ''; prev && prev.focus && prev.focus(); };
  }, []);

  const send = async (e) => {
    e.preventDefault();
    let phone = f.phone.replace(/\D/g, ''); if (phone.length === 12 && phone.startsWith('91')) phone = phone.slice(2);
    const er = {};
    if (!f.name.trim()) er.name = 'Please enter your name.';
    if (phone.length !== 10) er.phone = 'Please enter a 10-digit mobile number.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) er.email = 'Please enter an email address, like name@gmail.com.';
    setErr(er); if (Object.keys(er).length) return;
    setBusy(true);
    const wa = req.intent === 'whatsapp';
    await submitLead({
      name: f.name.trim(), phone, email: f.email.trim(), hp: f.hp,
      goal: wa ? 'WhatsApp chat' : 'Free 3D design',
      service: req.service || document.title.split('|')[0].trim(),
      message: req.msg || '',
    }, { formEndpoint: SITE.form_endpoint, wa: SITE.wa, noFallback: true });
    try { sessionStorage.setItem(DONE, '1'); } catch (err2) {}
    if (wa) {
      const text = (req.msg || 'Hi TUD Spaces, I would like to talk about interiors for my space.') + ` (${f.name.trim()})`;
      window.location.href = WA(text);
      setTimeout(close, 600);
    } else nav('/thank-you/');
  };

  return <motion.div className="lm" role="dialog" aria-modal="true" aria-labelledby="lm-h" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(e) => { if (e.target === e.currentTarget) close(); }}>
    <motion.form ref={box} className="lm-box" onSubmit={send} onFocus={preloadHumanCheck} noValidate initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 16, opacity: 0 }} transition={{ type: 'spring', stiffness: 380, damping: 32 }}>
      <button type="button" className="lm-x" onClick={close} aria-label="Close">×</button>
      <h2 id="lm-h">{c.h}</h2>
      <p className="lm-p">{c.p}</p>
      <div className="field"><label htmlFor="lm-name">Your name</label><input ref={first} id="lm-name" value={f.name} onChange={set('name')} autoComplete="name" aria-invalid={!!err.name} aria-describedby={err.name ? 'lm-e1' : undefined} />{err.name && <span className="lm-err" id="lm-e1">{err.name}</span>}</div>
      <div className="field"><label htmlFor="lm-phone">Mobile (WhatsApp)</label><input id="lm-phone" value={f.phone} onChange={set('phone')} type="tel" inputMode="numeric" autoComplete="tel" placeholder="10-digit number" aria-invalid={!!err.phone} aria-describedby={err.phone ? 'lm-e2' : undefined} />{err.phone && <span className="lm-err" id="lm-e2">{err.phone}</span>}</div>
      <div className="field"><label htmlFor="lm-email">Email</label><input id="lm-email" value={f.email} onChange={set('email')} type="email" inputMode="email" autoComplete="email" aria-invalid={!!err.email} aria-describedby={err.email ? 'lm-e3' : undefined} />{err.email && <span className="lm-err" id="lm-e3">{err.email}</span>}</div>
      <input className="hp" tabIndex="-1" autoComplete="off" aria-hidden="true" value={f.hp} onChange={set('hp')} name="website" />
      <button className={`btn ${req.intent === 'whatsapp' ? 'btn-wa' : 'btn-gold'}`} type="submit" disabled={busy}>{busy ? 'Saving your details' : c.b}</button>
      <p className="lm-note">We use your details only to reply about your space. No spam, no sharing.</p>
    </motion.form>
  </motion.div>;
}
