'use client';
import { useMemo, useState } from 'react';
import { useNavigate } from '@/lib/router';
import { AnimatePresence, motion } from 'framer-motion';
import { asset } from '../lib/asset';
import { submitLead, preloadHumanCheck } from '../lib/track';
import { SITE, PACKAGES, HOME_ROOMS, ROOM_LOOKS, TERMS } from '../data/site';

const AREAS = ['Ahmedabad', 'Navi Mumbai', 'Surat', 'Another city'];

/* Design your home: pick a package, choose a real TUD design for each room, see what is included and the starting price,
   then send the whole home to TUD. Finish-by-finish prices are added here once the owner publishes them. */
export default function DesignHome() {
  const nav = useNavigate();
  const [pkg, setPkg] = useState('premium');
  const [room, setRoom] = useState(HOME_ROOMS[1].key);
  const [pick, setPick] = useState({});
  const [f, setF] = useState({ name: '', phone: '', email: '', city: AREAS[0], hp: '' });
  const [err, setErr] = useState(''), [busy, setBusy] = useState(false);

  const P = PACKAGES.find((p) => p.key === pkg);
  const rooms = HOME_ROOMS.filter((r) => (r[pkg] || []).length);
  const R = rooms.find((r) => r.key === room) || rooms[0];
  const looks = ROOM_LOOKS[R.key] || [];
  const look = looks.find((l) => l.id === pick[R.key]) || looks[0];
  const chosen = rooms.filter((r) => pick[r.key]).length;
  const idx = rooms.indexOf(R);

  const choose = (id) => setPick({ ...pick, [R.key]: id });
  const goRoom = (d) => {
    const n = rooms[idx + d];
    if (n) { setRoom(n.key); if (window.innerWidth < 820) document.querySelector('.dh')?.scrollIntoView({ behavior: 'smooth' }); }
    else document.getElementById('send')?.scrollIntoView({ behavior: 'smooth' });
  };

  const summary = useMemo(() => rooms.map((r) => {
    const l = (ROOM_LOOKS[r.key] || []).find((x) => x.id === pick[r.key]);
    return `${r.name}: ${l ? `look ${l.id} (${l.room}, ${l.bhk}, ${l.area})` : 'designer to suggest'}`;
  }).join('; '), [rooms, pick]);

  const send = async (e) => {
    e.preventDefault();
    let phone = f.phone.replace(/\D/g, ''); if (phone.length === 12 && phone.startsWith('91')) phone = phone.slice(2);
    if (!f.name.trim()) return setErr('Please enter your name.');
    if (phone.length !== 10) return setErr('Please enter a 10-digit mobile number.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test((f.email || '').trim())) return setErr('Please enter an email address, like name@gmail.com.');
    setErr(''); setBusy(true);
    await submitLead({ name: f.name.trim(), phone, email: f.email.trim(), service: `${P.home} home in ${f.city}`, goal: `Designed my home: ${P.name} package`, budget: `From ₹${P.price} Lac`, message: summary, hp: f.hp }, { formEndpoint: SITE.form_endpoint, wa: SITE.wa });
    nav('/thank-you/');
  };

  return <>
    <section className="dh-head"><div className="wrap">
      <h1>Design your home</h1>
      <p className="lede">Choose a package, then pick a look for every room from homes we designed this year. You see what is included and where the price starts. Send it to us and a designer turns it into a 3D design for your own floor plan, free.</p>
      <div className="dh-pkgs" role="radiogroup" aria-label="Package">
        {PACKAGES.map((p) => <button key={p.key} role="radio" aria-checked={pkg === p.key} className={pkg === p.key ? 'on' : ''} onClick={() => setPkg(p.key)}>
          <b>{p.name}</b><span>{p.home}, from ₹{p.price} Lac*</span>
        </button>)}
      </div>
    </div></section>

    <section className="dh"><div className="wrap dh-grid">
      <nav className="dh-rooms" aria-label="Rooms">
        {rooms.map((r, k) => <button key={r.key} className={`${r.key === R.key ? 'on' : ''} ${pick[r.key] ? 'done' : ''}`} aria-current={r.key === R.key ? 'step' : undefined} onClick={() => setRoom(r.key)}>
          <i aria-hidden="true">{pick[r.key] ? '✓' : k + 1}</i>{r.name}
        </button>)}
      </nav>

      <div className="dh-stage">
        <div className="dh-view">
          <AnimatePresence mode="wait" initial={false}>
            <motion.img key={look.id} src={asset(look.src)} alt={`${look.room} designed for a ${look.bhk} in ${look.area}`} width={look.w} height={look.h}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .3 }} />
          </AnimatePresence>
          <span className="dh-view-cap">{look.room}, designed for a {look.bhk} in {look.area}</span>
        </div>
        {looks.length > 1 && <div className="dh-looks" role="radiogroup" aria-label={`Looks for the ${R.name.toLowerCase()}`}>
          {looks.map((l) => <button key={l.id} role="radio" aria-checked={look.id === l.id} className={look.id === l.id ? 'on' : ''} onClick={() => choose(l.id)} aria-label={`${l.room}, ${l.bhk}, ${l.area}`}>
            <img src={asset(l.src)} alt="" width={l.w} height={l.h} loading="lazy" />
          </button>)}
        </div>}
      </div>

      <aside className="dh-panel">
        <h2>{R.name}</h2>
        <p className="dh-sub">Included in {P.name}</p>
        <ul className="dh-inc">{R[pkg].map((x) => <li key={x}>{x}</li>)}</ul>
        <button className="btn btn-gold dh-keep" onClick={() => { choose(look.id); goRoom(1); }}>
          {pick[R.key] === look.id ? 'Chosen' : 'Choose this look'}{idx < rooms.length - 1 ? `, next: ${rooms[idx + 1].name.toLowerCase()}` : ''}
        </button>
        <p className="note">Finishes, colours and sizes are set with your designer. The final price is in your written quotation.</p>
      </aside>
    </div></section>

    <section className="dh-sum" id="send"><div className="wrap dh-sum-grid">
      <div>
        <h2>Your home so far</h2>
        <p className="dh-price"><span>{P.name}, {P.home}</span><b>from ₹{P.price} Lac*</b></p>
        <p className="note">{chosen} of {rooms.length} rooms chosen. Rooms you skip, a designer suggests for you.</p>
        <ul className="dh-thumbs">{rooms.map((r) => {
          const l = (ROOM_LOOKS[r.key] || []).find((x) => x.id === pick[r.key]);
          return <li key={r.key}><button onClick={() => { setRoom(r.key); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
            {l ? <img src={asset(l.src)} alt="" width={l.w} height={l.h} loading="lazy" /> : <span className="dh-empty">Not chosen</span>}
            <em>{r.name}</em>
          </button></li>;
        })}</ul>
        <p className="note">{TERMS}</p>
      </div>
      <form className="form" onSubmit={send} onFocus={preloadHumanCheck} noValidate>
        <h3>Get the 3D design for your floor plan</h3>
        <div className="field"><label htmlFor="dh-name">Your name</label><input id="dh-name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} autoComplete="name" /></div>
        <div className="field"><label htmlFor="dh-phone">WhatsApp number</label><input id="dh-phone" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} type="tel" inputMode="numeric" autoComplete="tel" placeholder="10-digit mobile number" /></div>
        <div className="field"><label htmlFor="dh-email">Email</label><input id="dh-email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} type="email" inputMode="email" autoComplete="email" /></div>
        <div className="field"><label htmlFor="dh-city">City</label><select id="dh-city" value={f.city} onChange={(e) => setF({ ...f, city: e.target.value })}>{AREAS.map((s) => <option key={s}>{s}</option>)}</select></div>
        <input className="hp" tabIndex="-1" autoComplete="off" aria-hidden="true" value={f.hp} onChange={(e) => setF({ ...f, hp: e.target.value })} name="website" />
        {err && <p className="err" role="alert">{err}</p>}
        <button className="btn btn-gold" type="submit" disabled={busy}>{busy ? 'Sending your home' : 'Send my home to TUD'}</button>
        <p className="note">A designer replies on WhatsApp. Your free 3D design follows within 72 hours of getting your floor plan.</p>
      </form>
    </div></section>
  </>;
}
