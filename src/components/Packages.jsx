'use client';
// Home page price section: the three packages side by side, what is in every room,
// what every package includes, and how it works from first message to handover.
import { useState } from 'react';
import { PACKAGES, HOME_ROOMS, TERMS } from '../data/site';
import { EMI, WARRANTY } from '../data/pages';
import { useLead } from './LeadModal';
import { Link } from '@/lib/router';

// Short summary per package, written from the room-by-room list below (content.json home_rooms).
const SUMMARY = {
  essential: ['Modular kitchen with Faber hood and hob and 6 Hettich accessories*', 'Two bedrooms with soft-close wardrobes, queen beds and bedside tables', 'TV unit, shoe rack and a 4-seater dining set'],
  premium: ['Everything in Essential, planned for a 3 BHK', 'Kids room with wardrobe, study table and bed', 'Prayer unit, dressing unit and a living-dining partition', 'Full kitchen kit: pull-outs, plate rack and waste bin'],
  luxe: ['Everything in Premium, with luxury finishes', 'Wall panelling, wallpaper and cement wall textures', 'Sofa, carpet, centre table, curtains and blinds', 'King bed with storage, mattresses and bed settings'],
};

const EVERY = [
  ['Free 3D design first', 'You see every room before you pay anything.'],
  ['A written price', 'Item by item, agreed before you book.'],
  [`${WARRANTY.woodwork}-year woodwork warranty*`, `And ${WARRANTY.hettich} years on Hettich accessories.`],
  ['45 working days*', 'From design sign-off to handover.'],
  ['Pay as the work moves', '50% to book, 30% mid-way, the last 20% at handover.'],
  ...(EMI.on ? [['No-cost EMI*', `${EMI.months[0]} to ${EMI.months[EMI.months.length - 1]} months through partner lenders.`]] : []),
];

const HOW = [
  ['Share your floor plan', 'On WhatsApp or the form. A photo of the builder\'s plan is enough.'],
  ['Get your free 3D design', 'Within 72 hours. Change it until it feels right.'],
  ['Approve a written price', 'Pick finishes at the Experience Center, then book with 50%.'],
  ['We make and fit it', 'Factory-made modules, one site team, photo updates, handover.'],
];

const roomsFor = (k) => HOME_ROOMS.filter((r) => r[k] && r[k].length);

export function PackageGuide() {
  const { open } = useLead();
  const [tier, setTier] = useState('premium');
  return <div className="pk">
    <div className="pk-cards">
      {PACKAGES.map((p) => {
        const rooms = roomsFor(p.key);
        return <article key={p.key} className={`pk-card rv ${p.key === 'premium' ? 'pk-pop' : ''}`}>
          {p.key === 'premium' && <span className="pk-tag">Our pick for a 3 BHK</span>}
          <h3>{p.name}</h3>
          <p className="pk-for">For a {p.home}</p>
          <p className="pk-price"><small>Starting at</small><b>₹{p.price} Lac*</b></p>
          <p className="pk-line">{p.line}</p>
          <ul className="pk-sum">{SUMMARY[p.key].map((t) => <li key={t}>{t}</li>)}</ul>
          <p className="pk-rooms"><b>{rooms.length} rooms covered:</b> {rooms.map((r) => r.name).join(', ')}</p>
          <button type="button" className={`btn ${p.key === 'premium' ? 'btn-gold' : 'btn-line'}`} onClick={() => open({ intent: '3d', service: `${p.name} package, ${p.home}` })}>Get the price for my home</button>
          <a className="pk-more" href="#whats-in" onClick={() => setTier(p.key)}>See all {rooms.reduce((n, r) => n + r[p.key].length, 0)} items, room by room</a>
        </article>;
      })}
    </div>

    <div className="pk-every rv">
      <h3>Included in every package</h3>
      <ul>{EVERY.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}</ul>
    </div>

    <div className="pk-table rv" id="whats-in" data-tier={tier}>
      <div className="pk-table-head">
        <h3>What we build in each room</h3>
        <div className="chips pk-pick" role="group" aria-label="Package">{PACKAGES.map((p) => <button key={p.key} className={tier === p.key ? 'on' : ''} aria-pressed={tier === p.key} onClick={() => setTier(p.key)}>{p.name}</button>)}</div>
      </div>
      <table>
        <thead><tr><th scope="col">Room</th>{PACKAGES.map((p) => <th key={p.key} scope="col" className={`c-${p.key}`}>{p.name}<small>{p.home}, from ₹{p.price} Lac*</small></th>)}</tr></thead>
        <tbody>{HOME_ROOMS.map((r) => <tr key={r.key}>
          <th scope="row">{r.name}</th>
          {PACKAGES.map((p) => <td key={p.key} className={`c-${p.key}`}>{r[p.key].length ? <ul>{r[p.key].map((t) => <li key={t}>{t}</li>)}</ul> : <span className="pk-none">Not in this package (2 BHK)</span>}</td>)}
        </tr>)}</tbody>
      </table>
      <p className="note">{TERMS} Office fit-outs are priced on your floor plan: <Link to="/services/office-interiors/">see office interiors</Link>.</p>
    </div>

    <div className="pk-how rv">
      <h3>How it works</h3>
      <ol>{HOW.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}</ol>
      <button type="button" className="btn btn-gold" onClick={() => open({ intent: '3d', service: 'Home price section' })}>Start with my free 3D design</button>
    </div>
  </div>;
}
