'use client';
import { useState } from 'react';
import { Link } from '@/lib/router';
import { asset } from '@/lib/asset';
import { WA, PROJECTS } from '@/data/site';
import { BOARDS, FINISHES, HARDWARE, COUNTERS, BRANDS, KITCHEN_LAYOUTS, MODULES } from '@/data/catalogue';
import { Btn } from '@/components/ui';
import { PageHead, StartBand, Gallery } from '@/components/Page';
import { Palette } from '@/components/Interactive';

const pick = (...ids) => ids.map((id) => PROJECTS.find((p) => p.id === id)).filter(Boolean);

function Brands() {
  return <section className="band"><div className="wrap">
    <div className="head rv"><h2>Brands</h2><p className="lede">Two brands come in every TUD package. Others can be specified on request; the exact brand and its price are written into your quotation.</p></div>
    <div className="brand-inc">{BRANDS.included.map(([b, t]) => <div key={b} className="brand-card rv"><b>{b}</b><span>{t}</span><em>In every package</em></div>)}</div>
    <div className="brand-groups">{BRANDS.onRequest.map(([g, list]) => <div key={g} className="rv"><h3>{g}</h3><ul>{list.map((b) => <li key={b}>{b}</li>)}</ul></div>)}</div>
    <p className="note">*The 15-year warranty applies to Hettich accessories. Brand names are trademarks of their owners and are listed to describe the materials we can specify.</p>
  </div></section>;
}

/* ---------- Materials and finishes ---------- */
export function Materials() {
  const [tab, setTab] = useState('boards');
  const tabs = [['boards', 'Boards'], ['finishes', 'Finishes'], ['hardware', 'Hardware'], ['counters', 'Countertops']];
  return <>
    <PageHead crumbs={[['Materials and finishes']]} title="Materials and finishes" lead="What your furniture is made of, in plain words: the board inside, the finish you see, the hardware you touch every day, and where each one works best. Your quotation names the exact material for every unit." image={pick('F9')[0]} />
    <section className="band band-deep"><div className="wrap">
      <div className="seg-toggle calc-tabs" role="tablist" aria-label="Material type">{tabs.map(([k, l]) => <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>{l}</button>)}</div>
      {tab === 'boards' && <table className="guide-table mat-table"><thead><tr><th>Board</th><th>Standard</th><th>Best used for</th><th>Why</th></tr></thead><tbody>{BOARDS.map((b) => <tr key={b.name}><td><b>{b.name}</b></td><td>{b.std}</td><td>{b.where}</td><td>{b.why}</td></tr>)}</tbody></table>}
      {tab === 'finishes' && <div className="inc-grid">{FINISHES.map((f) => <div key={f.name} className="inc"><h3>{f.name}</h3><p className="mat-look">{f.look}</p><p>{f.care}</p><p className="mat-tier">{f.tier}</p></div>)}</div>}
      {tab === 'hardware' && <div className="inc-grid">{HARDWARE.map((h) => <div key={h.name} className="inc"><h3>{h.name}</h3><p>{h.what}</p><p className="mat-tier">{h.where}</p></div>)}</div>}
      {tab === 'counters' && <div className="inc-grid">{COUNTERS.map((c) => <div key={c.name} className="inc"><h3>{c.name}</h3><p>{c.what}</p></div>)}</div>}
    </div></section>
    <section className="band"><div className="wrap">
      <div className="head rv"><h2>The TUD palette</h2><p className="lede">The materials our designs lean on. Touch every one at the Experience Center.</p></div>
      <Palette />
    </div></section>
    <Brands />
    <section className="band band-deep"><div className="wrap work-foot">
      <p className="lede">Not sure which board or finish suits your home and budget? A designer will explain it against your own floor plan.</p>
      <div className="cta-row"><Btn kind="wa" href={WA('Hi TUD Spaces, I have a question about materials and finishes.')}>Ask a designer</Btn><Btn kind="line" to="/experience-center/">See them in person</Btn></div>
    </div></section>
    <StartBand />
  </>;
}

/* ---------- Modular furniture ---------- */
export function Modular() {
  const [lay, setLay] = useState('l');
  const L = KITCHEN_LAYOUTS.find((x) => x.key === lay);
  return <>
    <PageHead crumbs={[['Modular furniture']]} title="Modular furniture" lead="Kitchens, wardrobes, TV units and storage, made as modules in a factory and fitted on site. Faster to install, more precise, and easier to service than furniture built entirely on site." image={pick('I4')[0]} />
    <section className="band band-deep"><div className="wrap">
      <div className="head rv"><h2>Pick your kitchen layout</h2><p className="lede">Your floor plan decides the layout. Tap one to see the shape and where it works best.</p></div>
      <div className="layout-pick">
        <div className="chips" role="group" aria-label="Kitchen layout">{KITCHEN_LAYOUTS.map((k) => <button key={k.key} className={lay === k.key ? 'on' : ''} aria-pressed={lay === k.key} onClick={() => setLay(k.key)}>{k.name}</button>)}</div>
        <div className="layout-show">
          <svg viewBox="0 0 200 180" role="img" aria-label={`${L.name} kitchen layout`}><rect x="10" y="20" width="180" height="140" className="lay-room" /><path d={L.path} className="lay-unit" /></svg>
          <div><h3>{L.name} kitchen</h3><p>{L.fit}</p><Btn kind="wa" href={WA(`Hi TUD Spaces, I want a ${L.name.toLowerCase()} modular kitchen. Please send me a price.`)}>Price this kitchen</Btn></div>
        </div>
      </div>
    </div></section>
    <section className="band"><div className="wrap">
      <div className="head rv"><h2>Every module we make</h2></div>
      <div className="inc-grid">{MODULES.map((m) => <div key={m.group} className="inc rv"><h3>{m.group}</h3><ul>{m.items.map((x) => <li key={x}>{x}</li>)}</ul></div>)}</div>
      <p className="note mod-links">Inside every module: <Link to="/materials/">boards, finishes and hardware</Link>.</p>
    </div></section>
    <section className="band band-deep"><div className="wrap">
      <div className="head rv"><h2>Modular work we designed this year</h2></div>
      <Gallery items={pick('I4', 'H4', 'C2', 'F9', 'F3', 'K6')} big={false} />
      <div className="work-foot"><p className="note">See your own modules in 3D before anything is made.</p><Btn to="/design-your-home/">Design your home</Btn></div>
    </div></section>
    <Brands />
    <StartBand />
  </>;
}
