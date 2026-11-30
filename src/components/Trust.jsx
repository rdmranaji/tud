'use client';
import { useEffect, useRef, useState } from 'react';
import { Link } from '@/lib/router';
import { asset } from '../lib/asset';
import { SITE, WA, PACKAGES } from '../data/site';
import { OFFER, EMI, WARRANTY, BUILT } from '../data/pages';
import { Btn } from './ui';

const inr = (n) => '₹' + Math.round(n).toLocaleString('en-IN');

/* Days left in the offer. Computed after load so the prerendered HTML stays the same for every visitor. */
function DaysLeft() {
  const [d, setD] = useState(null);
  useEffect(() => { setD(Math.max(0, Math.ceil((new Date(OFFER.ends + 'T23:59:59+05:30') - Date.now()) / 864e5))); }, []);
  if (d === null) return <span className="days">Ends 31 December</span>;
  return <span className="days"><b>{d}</b> {d === 1 ? 'day' : 'days'} left</span>;
}

/* Year-end offer band: used on the home page, service pages and the calculator. */
export function OfferBand({ compact = false }) {
  if (!OFFER.on) return null;
  return <section className={`offer-band ${compact ? 'compact' : ''}`}><div className="wrap">
    <div className="offer-head">
      <DaysLeft />
      <h2>{OFFER.title}</h2>
      {!compact && <p>{OFFER.terms}</p>}
    </div>
    <ul className="offer-list">{OFFER.points.map((p) => <li key={p.t}><b>{p.t}</b>{!compact && <span>{p.d}</span>}</li>)}</ul>
    <div className="offer-cta"><Btn href="#start">Claim the offer</Btn>{compact && <Btn kind="line" to="/offers/">Offer details</Btn>}</div>
  </div></section>;
}

/* Three promises in one strip: warranty, EMI, pay at handover. */
export function TrustStrip() {
  const items = [
    [`${WARRANTY.woodwork} years`, 'warranty on factory-made woodwork*'],
    [`${WARRANTY.hettich} years`, 'on Hettich accessories*'],
    EMI.on && ['0% EMI', `up to ${Math.max(...EMI.months)} months*`],
    ['20%', 'paid only at handover'],
  ].filter(Boolean);
  return <div className="trust-strip">{items.map(([k, t]) => <div key={t}><b>{k}</b><span>{t}</span></div>)}</div>;
}

/* No-cost EMI estimator. Amount defaults to the package starting price. */
export function EmiCalc({ amount: start }) {
  const [amt, setAmt] = useState(start || Number(PACKAGES[1].price) * 1e5);
  const [m, setM] = useState(EMI.months[EMI.months.length - 1]);
  useEffect(() => { if (start) setAmt(start); }, [start]);
  if (!EMI.on) return null;
  const down = amt * 0.2, monthly = (amt - down) / m;
  return <div className="emi">
    <h3>Pay monthly with 0% EMI*</h3>
    <div className="calc-q"><p>Project value</p><div className="calc-num"><input type="range" min={300000} max={3000000} step={50000} value={amt} onChange={(e) => setAmt(Number(e.target.value))} aria-label="Project value" /><b>{inr(amt)}</b></div></div>
    <div className="calc-q"><p>Months</p><div className="chips">{EMI.months.map((x) => <button key={x} className={m === x ? 'on' : ''} aria-pressed={m === x} onClick={() => setM(x)}>{x} months</button>)}</div></div>
    <p className="emi-out"><span>About</span><b>{inr(monthly)}</b><span>a month, after a 20% down payment of {inr(down)}</span></p>
    <p className="note">*{EMI.note}</p>
    <Btn kind="wa" href={WA(`Hi TUD Spaces, I want to pay for my interiors with EMI. Project value about ${inr(amt)}, ${m} months.`)}>Ask about EMI</Btn>
  </div>;
}

/* 3D design next to the finished room, with a slider. */
function BuiltSlider({ item }) {
  const [p, setP] = useState(50);
  return <figure className="built-fig">
    <div className="built-box" style={{ '--p': p + '%' }}>
      <img src={asset(item.render)} alt={`3D design of the ${item.room.toLowerCase()}`} width={item.w} height={item.h} loading="lazy" />
      <img className="built-photo" src={asset(item.src)} alt={`Finished ${item.room.toLowerCase()} in a ${item.bhk} in ${item.area}`} width={item.w} height={item.h} loading="lazy" />
      <span className="built-tag t-l">3D design</span><span className="built-tag t-r">Built</span>
      <input type="range" min="0" max="100" value={p} onChange={(e) => setP(Number(e.target.value))} aria-label="Slide between the 3D design and the finished room" />
    </div>
    <figcaption>{item.room}, {item.bhk}, {item.area}</figcaption>
  </figure>;
}

/* Proof that TUD builds what it designs. Shows photos when BUILT has them; otherwise invites a visit to a finished home. */
export function BuiltProof() {
  if (BUILT.length) return <section className="band" id="built"><div className="wrap">
    <div className="head rv"><h2>Designed in 3D. Built by TUD.</h2><p className="lede">Slide to compare the 3D design each client approved with the room we handed over.</p></div>
    <div className="built-grid">{BUILT.map((b) => b.render ? <BuiltSlider key={b.src} item={b} /> : <figure key={b.src} className="built-fig"><img src={asset(b.src)} alt={`Finished ${b.room.toLowerCase()} in a ${b.bhk} in ${b.area}`} width={b.w} height={b.h} loading="lazy" /><figcaption>{b.room}, {b.bhk}, {b.area}</figcaption></figure>)}</div>
  </div></section>;
  return <section className="band" id="built"><div className="wrap built-visit">
    <div className="rv">
      <h2>See a finished TUD home before you decide</h2>
      <p className="lede">Pictures can be designed. A finished home cannot. Ask us and we take you to a home we have handed over, or show you the modules and finishes at the Experience Center.</p>
      <ul className="ph-points"><li>Visit a handed-over TUD home, with the owner's permission</li><li>Touch every finish at the Motera Experience Center</li><li>Photo updates from your own site at every milestone</li></ul>
      <div className="cta-row"><Btn href={WA('Hi TUD Spaces, I want to see a finished TUD home before I decide.')}>Book a site visit</Btn><Btn kind="line" to="/experience-center/">Experience Center</Btn></div>
    </div>
    <TrustStrip />
  </div></section>;
}

export { inr };
