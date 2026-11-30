'use client';
import { useMemo, useState } from 'react';
import { Link } from '@/lib/router';
import { asset } from '../lib/asset';
import { SITE, WA, PACKAGES, PROJECTS, HOME_ROOMS, STEPS, FAQ, CITIES } from '../data/site';
import { SERVICES, CITY_PAGES, cityFaq, COMMITMENTS, PARTNER, GUIDES, OFFICE_ZONES, PRICE_LINE, OFFER, EMI, WARRANTY, OFFICE_PHOTOS } from '../data/pages';
import { OfferBand, TrustStrip, EmiCalc, BuiltProof } from '../components/Trust';
import { Btn } from '../components/ui';
import { PageHead, StartBand, Gallery, QA } from '../components/Page';
import { WorkWall } from '../components/Work';
import { PayBar, Process, PlanExplorer, Palette } from '../components/Interactive';
import { NotFound } from './Pages';

const pk = (k) => PACKAGES.find((p) => p.key === k);

function PackageCards({ active }) {
  return <div className="pk-cards">{PACKAGES.map((p) => <article key={p.key} className={`pk-card rv ${active === p.key ? 'on' : ''}`}>
    <h3>{p.name}</h3><p className="pk-home">{p.home}</p><p className="pk-price">from <b>₹{p.price} Lac*</b></p><p>{p.line}</p>
  </article>)}</div>;
}

/* ---------- Services hub ---------- */
export function ServicesHub() {
  return <>
    <PageHead crumbs={[['Services']]} title="What we design and build" lead="Homes, offices, showrooms and cafes. Design, 3D, civil work, furniture and installation under one agreement." />
    <section className="band"><div className="wrap">
      <div className="svc-grid">{SERVICES.map((s) => { const img = s.images[0]; return <Link key={s.slug} to={`/services/${s.slug}/`} className="svc-card rv">
        {img ? <img src={asset(img.src)} alt="" width={img.w} height={img.h} loading="lazy" /> : <span className="svc-ph" aria-hidden="true" />}
        <b>{s.name}</b><span>{s.lead}</span>
      </Link>; })}</div>
    </div></section>
    <StartBand />
  </>;
}

/* ---------- One service ---------- */
export function ServicePage({ slug }) {
  const s = SERVICES.find((x) => x.slug === slug);
  const [tier, setTier] = useState(s?.pkg || 'premium');
  if (!s) return <NotFound />;
  const rooms = (s.rooms || []).map((k) => HOME_ROOMS.find((r) => r.key === k));
  const zones = s.zones || (s.office ? OFFICE_ZONES : null);
  return <>
    <PageHead crumbs={[['Services', '/services/'], [s.short]]} title={s.name} lead={s.lead} image={s.images[0]}>
      <ul className="ph-points">{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
      <div className="cta-row"><Btn href="#start">Get my free 3D design</Btn><Btn kind="wa" href={WA(`Hi TUD Spaces, I want to know more about ${s.name.toLowerCase()}.`)}>Ask on WhatsApp</Btn></div>
    </PageHead>

    {rooms.length > 0 && <section className="band band-deep"><div className="wrap">
      <div className="head rv"><h2>What's included, by package</h2><p className="lede">Starting prices are for the whole home in that package. Pick a package to see what goes into each room.</p></div>
      <div className="chips" role="group" aria-label="Package">{PACKAGES.map((p) => <button key={p.key} className={tier === p.key ? 'on' : ''} aria-pressed={tier === p.key} onClick={() => setTier(p.key)}>{p.name}, {p.home}, from ₹{p.price} Lac*</button>)}</div>
      <div className="inc-grid">{rooms.map((r) => <div key={r.key} className="inc rv"><h3>{r.name}</h3>
        {r[tier].length ? <ul>{r[tier].map((x) => <li key={x}>{x}</li>)}</ul> : <p className="note">Not part of the {pk(tier).name} package. Ask us to add it.</p>}
      </div>)}</div>
    </div></section>}

    {zones && <section className="band band-deep"><div className="wrap">
      <div className="head rv"><h2>What we build</h2><p className="lede">Quoted on your floor plan, team size and brand. You see it in 3D first.</p></div>
      <div className="inc-grid">{zones.map((z) => <div key={z.name} className="inc rv"><h3>{z.name}</h3><ul>{z.items.map((x) => <li key={x}>{x}</li>)}</ul></div>)}</div>
    </div></section>}

    {s.slug === 'office-interiors' && <section className="band"><div className="wrap">
      <div className="head rv"><h2>Walk through an office floor</h2><p className="lede">Tap a zone to see what we build there. Your own office is planned on your floor plan and team size.</p></div>
      <PlanExplorer initial="office" />
      {OFFICE_PHOTOS.length > 0 && <><div className="head rv office-photos"><h2>Offices we have built</h2></div><Gallery items={OFFICE_PHOTOS} big={false} /></>}
    </div></section>}

    {s.images.length > 1 && <section className="band"><div className="wrap">
      <div className="head rv"><h2>Designed this year</h2><p className="lede">3D designs our clients approved before work began in 2026.</p></div>
      <Gallery items={s.images} big={false} />
      <div className="work-foot"><p className="note">You get the same for your floor plan, free, within 72 hours.</p><Btn kind="line" to="/design-gallery/">See all designs</Btn></div>
    </div></section>}

    <BuiltProof />
    <OfferBand compact />
    <section className="band band-deep"><div className="wrap">
      <div className="head rv"><h2>How it works</h2></div>
      <Process />
    </div></section>
    <StartBand />
  </>;
}

/* ---------- City ---------- */
function SoonCity({ c }) {
  const live = CITY_PAGES.filter((x) => x.status === 'live');
  const near = live.filter((x) => x.state === c.state);
  return <>
    <PageHead crumbs={[['Cities', '/cities/'], [c.city]]} title={`Interior designers in ${c.city}`} lead={c.lead}>
      <p className={`city-status s-${c.status}`}>{c.status === 'next' ? 'Coming next' : 'Coming soon'}</p>
      <div className="cta-row"><Btn href="#start">Get a 3D design online</Btn><Btn kind="wa" href={WA(`Hi TUD Spaces, I am in ${c.city}. Please tell me when you start interiors here.`)}>Tell me when you start</Btn></div>
    </PageHead>
    <section className="band band-deep"><div className="wrap">
      <div className="head rv"><h2>What you can do today</h2></div>
      <div className="promise-grid">
        <div className="promise rv"><b>Online</b><h3>A 3D design of your home</h3><p>Send your floor plan on WhatsApp. Our design team works online, so a 3D design is possible wherever you are.</p></div>
        <div className="promise rv"><b>Register</b><h3>First to hear when we open</h3><p>Tell us your society and possession date. We contact {c.city} homeowners first when a site team starts there.</p></div>
        <div className="promise rv"><b>Partner</b><h3>Open TUD in {c.city}</h3><p>Interior designers and contractors can run TUD Spaces projects in their own city. <Link to="/partner-with-us/">See how partnering works</Link>.</p></div>
      </div>
      {near.length > 0 && <p className="note soon-near">Nearest TUD city with a site team: {near.map((x, i) => <span key={x.slug}>{i ? ' and ' : ''}<Link to={`/${x.slug}/`}>{x.city}</Link></span>)}.</p>}
    </div></section>
    <section className="band"><div className="wrap">
      <div className="head rv"><h2>Our prices in the cities we build in</h2><p className="lede">For reference. Prices for {c.city} are set when we open there.</p></div>
      <PackageCards />
    </div></section>
    <StartBand title={`Start with a 3D design, even from ${c.city}`} />
  </>;
}

export function Cities() {
  const states = [...new Set(CITY_PAGES.map((c) => c.state))];
  return <>
    <PageHead crumbs={[['Cities']]} title="Cities we work in" lead="Site teams in Ahmedabad, Surat and Navi Mumbai today. Gandhinagar, Vadodara and Bhavnagar are next, and more Gujarat cities and metros will follow." />
    <section className="band"><div className="wrap">
      {states.map((st) => <div key={st} className="city-state rv"><h2>{st}</h2>
        <ul className="city-chips">{CITY_PAGES.filter((c) => c.state === st).map((c) => <li key={c.slug}><Link to={`/${c.slug}/`} className={`s-${c.status}`}><b>{c.city}</b><span>{c.status === 'live' ? 'Site team here' : c.status === 'next' ? 'Coming next' : 'Coming soon'}</span></Link></li>)}</ul>
      </div>)}
    </div></section>
    <StartBand />
  </>;
}

export function CityPage({ slug }) {
  const c = CITY_PAGES.find((x) => x.slug === slug);
  if (c.status !== 'live') return <SoonCity c={c} />;
  const work = c.showWork ? PROJECTS.slice(0, 9) : [];
  return <>
    <PageHead crumbs={[['Cities', '/cities/'], [c.city]]} title={`Interior designers in ${c.city}`} lead={c.lead} image={PROJECTS.find((p) => p.id === (c.showWork ? 'I1' : 'D5'))}>
      <p className="ph-price">{PRICE_LINE}</p>
      <div className="cta-row"><Btn href="#start">Get my free 3D design</Btn><Btn kind="wa" href={WA(`Hi TUD Spaces, I want interiors for my home in ${c.city}.`)}>Chat on WhatsApp</Btn></div>
    </PageHead>
    <section className="band band-deep"><div className="wrap">
      <div className="head rv"><h2>Packages in {c.city}</h2><p className="lede">The same packages, prices and payment schedule in every city we work in.</p></div>
      <PackageCards />
      <p className="note pk-note">*Starting prices. Your final price depends on your floor plan and finishes and is fixed in a written quotation. <Link to="/price-calculator/">Work out your price</Link></p>
      <TrustStrip />
    </div></section>
    <OfferBand compact />
    {work.length > 0 && <section className="band"><div className="wrap">
      <div className="head rv"><h2>Homes we designed in {c.city} this year</h2></div>
      <Gallery items={work} />
      <div className="work-foot"><p className="note">3D designs approved by our clients in 2026.</p><Btn kind="line" to="/projects/">See every project</Btn></div>
    </div></section>}
    <section className={`band ${work.length ? 'band-deep' : ''}`}><div className="wrap city-grid">
      <div className="rv"><h2>Where we work in {c.city}</h2><ul className="area-list">{c.areas.map((a) => <li key={a}>{a}</li>)}</ul></div>
      {c.centre && <div className="centre rv"><h3>{c.centre.name}</h3><address>{c.centre.address}</address><p>Open {c.centre.hours}.</p>
        <div className="cta-row"><Btn href={WA(`Hi TUD Spaces, I want to visit the ${c.centre.name}.`)}>Book my visit</Btn>{c.centre.map && <Btn kind="line" href={c.centre.map} target="_blank" rel="noopener">Directions</Btn>}</div></div>}
    </div></section>
    <BuiltProof />
    <section className="band band-deep"><div className="wrap narrow-faq">
      <div className="head rv"><h2>Questions from {c.city}</h2></div>
      <QA items={cityFaq(c.city)} />
    </div></section>
    <StartBand />
  </>;
}

/* ---------- Designs gallery ---------- */
export function Designs() {
  return <>
    <PageHead crumbs={[['Design gallery']]} title="Design gallery" lead="Every picture here was designed for a real client home in Ahmedabad in 2026. Filter by home size or room, and tap any picture to see it large." />
    <section className="band"><div className="wrap">
      <WorkWall />
      <div className="work-foot"><p className="note">Like a look? Pick it room by room and send it to us.</p><Btn to="/design-your-home/">Design your home</Btn></div>
    </div></section>
    <section className="band band-deep"><div className="wrap">
      <div className="head rv"><h2>Ideas by room</h2></div>
      <div className="room-links">{SERVICES.filter((s) => s.images.length > 1).map((s) => <Link key={s.slug} to={`/services/${s.slug}/`} className="rv"><img src={asset(s.images[1].src)} alt="" width={s.images[1].w} height={s.images[1].h} loading="lazy" /><b>{s.short}</b></Link>)}</div>
    </div></section>
    <StartBand />
  </>;
}

/* ---------- Projects ---------- */
export function Projects() {
  const homes = useMemo(() => {
    const m = new Map();
    PROJECTS.forEach((p) => { if (!m.has(p.home)) m.set(p.home, []); m.get(p.home).push(p); });
    return [...m.values()].sort((a, b) => b.length - a.length);
  }, []);
  return <>
    <PageHead crumbs={[['Projects']]} title="Our 2026 projects" lead={`${homes.length} client homes we designed in Ahmedabad this year, from a 1 BHK in Motera to 3 BHKs in Navrangpura and Gota. These are the 3D designs each family approved before we started work.`} />
    <section className="band"><div className="wrap proj-list">
      {homes.map((h) => <article className="proj rv" key={h[0].home}>
        <header><h2>{h[0].bhk} in {h[0].area}</h2><p>{h.length} {h.length === 1 ? 'room' : 'rooms'}: {[...new Set(h.map((x) => x.room))].join(', ')}</p></header>
        <Gallery items={h} big={false} />
      </article>)}
    </div></section>
    <StartBand title="Want the same for your home?" />
  </>;
}

/* ---------- Price calculator ---------- */
const BHKS = ['1 BHK', '2 BHK', '3 BHK', '4 BHK or villa'];
const KITCHENS = ['Straight', 'L-shaped', 'U-shaped', 'Parallel', 'With island'];
const FINISHES = ['Laminate', 'Acrylic', 'PU or lacquer', 'Not sure yet'];
export function Calculator() {
  const [tab, setTab] = useState('home');
  const [bhk, setBhk] = useState('3 BHK'), [tier, setTier] = useState('premium');
  const [kl, setKl] = useState('L-shaped'), [kf, setKf] = useState('Laminate'), [kft, setKft] = useState(10);
  const [wt, setWt] = useState('Hinged'), [wh, setWh] = useState('Ceiling height'), [ww, setWw] = useState(6), [wf, setWf] = useState('Laminate'), [wn, setWn] = useState(2);
  const P = PACKAGES.find((p) => p.key === tier);
  const priced = P.home === bhk;
  const rooms = HOME_ROOMS.filter((r) => r[tier].length);
  let msg, result;
  if (tab === 'home') {
    msg = `Hi TUD Spaces, I used your price calculator: ${bhk}, ${P.name} package. Please send my quote.`;
    result = priced
      ? <><span>{P.name}, {P.home}, starting at</span><b>₹{P.price} Lac*</b><em>{rooms.length} rooms included, listed below</em></>
      : <><span>{P.name} is priced for a {P.home}</span><b>Quoted on your plan</b><em>A {bhk} is priced on your floor plan. Send it and we reply with your number.</em></>;
  } else if (tab === 'kitchen') {
    msg = `Hi TUD Spaces, I want a price for a modular kitchen: ${kl}, about ${kft} running feet, ${kf} finish.`;
    result = <><span>{kl} kitchen, about {kft} running ft, {kf}</span><b>Price on WhatsApp</b><em>Kitchen prices depend on length, finish and accessories. Send this and we reply with your number.</em></>;
  } else {
    msg = `Hi TUD Spaces, I want a price for ${wn} wardrobe${wn > 1 ? 's' : ''}: ${wt}, ${wh}, about ${ww} ft wide each, ${wf} finish.`;
    result = <><span>{wn} × {wt.toLowerCase()} wardrobe, {ww} ft wide, {wh.toLowerCase()}</span><b>Price on WhatsApp</b><em>Send this and we reply with your number, with the finish options.</em></>;
  }
  const Pick = ({ label, opts, v, set }) => <div className="calc-q"><p>{label}</p><div className="chips">{opts.map((o) => <button key={o} className={v === o ? 'on' : ''} aria-pressed={v === o} onClick={() => set(o)}>{o}</button>)}</div></div>;
  const Num = ({ label, v, set, min, max, unit }) => <div className="calc-q"><p>{label}</p><div className="calc-num"><input type="range" min={min} max={max} value={v} onChange={(e) => set(Number(e.target.value))} aria-label={label} /><b>{v} {unit}</b></div></div>;
  return <>
    <PageHead crumbs={[['Price calculator']]} title="Interior price calculator" lead="Work out where your home starts, or send your kitchen and wardrobe sizes for a price. Only TUD's published prices are shown; anything else is quoted on your plan." />
    <section className="band"><div className="wrap">
      <div className="seg-toggle calc-tabs" role="tablist" aria-label="Calculator">
        {[['home', 'Full home'], ['kitchen', 'Kitchen'], ['wardrobe', 'Wardrobe']].map(([k, l]) => <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>{l}</button>)}
      </div>
      <div className="calc">
        <div className="calc-form">
          {tab === 'home' && <><Pick label="Home size" opts={BHKS} v={bhk} set={setBhk} />
            <div className="calc-q"><p>Package</p><div className="chips">{PACKAGES.map((p) => <button key={p.key} className={tier === p.key ? 'on' : ''} aria-pressed={tier === p.key} onClick={() => setTier(p.key)}>{p.name}</button>)}</div><p className="note">{P.line}</p></div></>}
          {tab === 'kitchen' && <><Pick label="Kitchen layout" opts={KITCHENS} v={kl} set={setKl} /><Num label="Counter length" v={kft} set={setKft} min={6} max={30} unit="running ft" /><Pick label="Shutter finish" opts={FINISHES} v={kf} set={setKf} /></>}
          {tab === 'wardrobe' && <><Pick label="Door type" opts={['Hinged', 'Sliding']} v={wt} set={setWt} /><Pick label="Height" opts={['7 ft', 'Ceiling height']} v={wh} set={setWh} /><Num label="Width of each wardrobe" v={ww} set={setWw} min={3} max={12} unit="ft" /><Num label="How many" v={wn} set={setWn} min={1} max={5} unit="" /><Pick label="Shutter finish" opts={FINISHES} v={wf} set={setWf} /></>}
        </div>
        <aside className="calc-out">
          <p className="calc-res">{result}</p>
          <Btn kind="wa" href={WA(msg)}>Send this on WhatsApp</Btn>
          <Btn kind="line" href="#start">Get a free 3D design too</Btn>
          <p className="note">*Starting prices; your final price is fixed in a written quotation.</p>
        </aside>
      </div>
      {tab === 'home' && EMI.on && <EmiCalc amount={priced ? Number(P.price) * 1e5 : undefined} />}
      {tab === 'home' && <div className="inc-grid calc-inc">{rooms.map((r) => <div key={r.key} className="inc"><h3>{r.name}</h3><ul>{r[tier].map((x) => <li key={x}>{x}</li>)}</ul></div>)}</div>}
    </div></section>
    <OfferBand compact />
    <section className="band band-deep"><div className="wrap">
      <div className="head rv"><h2>Or price it room by room</h2><p className="lede">Tap any room on the plan to see what each package includes there.</p></div>
      <PlanExplorer />
    </div></section>
    <StartBand />
  </>;
}

/* ---------- How it works ---------- */
export function HowItWorks() {
  return <>
    <PageHead crumbs={[['How we work']]} title="How we work, and what we promise" lead="Five stages in the same order on every project, with your money released as the work is done." />
    <section className="band"><div className="wrap">
      <div className="promise-grid">{COMMITMENTS.filter((c) => EMI.on || c.k !== '0% EMI').map((c) => <div className="promise rv" key={c.t}><b>{c.k}</b><h3>{c.t}</h3><p>{c.d}</p></div>)}</div>
    </div></section>
    <section className="band band-deep"><div className="wrap">
      <div className="head rv"><h2>The five stages</h2></div>
      <Process />
    </div></section>
    <section className="band"><div className="wrap pay">
      <div className="pay-copy rv"><h2>You hold the last 20% until handover</h2><p className="lede">Half books the project, 30% is due at mid-execution, and the final 20% stays with you until we hand over the finished space.</p><p className="note">Every payment goes to {SITE.legal} and is recorded against your agreement. Never pay an individual.</p></div>
      <PayBar />
    </div></section>
    <section className="band band-deep"><div className="wrap pay">
      <div className="pay-copy rv"><h2>Written warranty</h2><p className="lede">{WARRANTY.woodwork} years on factory-made woodwork and {WARRANTY.hettich} years on Hettich accessories, stated in your agreement.</p><p className="note">*{WARRANTY.note}</p></div>
      {EMI.on ? <EmiCalc /> : <TrustStrip />}
    </div></section>
    <BuiltProof />
    <section className="band band-deep"><div className="wrap">
      <div className="head rv"><h2>Materials you can touch first</h2></div>
      <Palette />
    </div></section>
    <section className="band"><div className="wrap narrow-faq"><div className="head rv"><h2>Questions people ask first</h2></div><QA items={FAQ} /></div></section>
    <StartBand />
  </>;
}

/* ---------- Experience Center and contact ---------- */
export function Contact() {
  return <>
    <PageHead crumbs={[['Experience Center']]} title="Visit the Experience Center" lead="Touch the laminates, open the drawers and sit with a designer at Motera. Or reach us on WhatsApp, phone or email." />
    <section className="band"><div className="wrap city-grid">
      <div className="centre rv"><h3>Experience Center, Ahmedabad</h3><address>{SITE.address}</address><p>Open {SITE.hours}.</p>
        <div className="cta-row"><Btn href={WA('Hi TUD Spaces, I want to book a visit to the Motera Experience Center.')}>Book my visit</Btn><Btn kind="line" href="https://maps.google.com/?q=330+Emporis+Tapovan+Circle+Motera+Ahmedabad" target="_blank" rel="noopener">Directions</Btn></div></div>
      <div className="contact-list rv">
        <h3>Talk to us</h3>
        <p><span>WhatsApp and phone</span><a href={`tel:${SITE.phone_raw}`}>{SITE.phone}</a></p>
        <p><span>Email</span><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
        <h3>Cities</h3>
        {CITIES.map((c) => <p key={c.name}><span>{c.name}</span>{c.text}</p>)}
      </div>
    </div></section>
    <StartBand title="Prefer to start online?" />
  </>;
}

/* ---------- Partner programme ---------- */
export function Partner() {
  return <>
    <PageHead crumbs={[['Partner with us']]} title="Build TUD Spaces in your city" lead={PARTNER.lead}>
      <div className="cta-row"><Btn kind="wa" href={WA('Hi TUD Spaces, I want to know about becoming a TUD partner.')}>Ask about partnering</Btn></div>
    </PageHead>
    <section className="band band-deep"><div className="wrap">
      <div className="head rv"><h2>Three ways to partner</h2></div>
      <div className="promise-grid">{PARTNER.tiers.map((t) => <div className="promise rv" key={t.name}><b>{t.name}</b><h3>{t.who}</h3><p>{t.text}</p></div>)}</div>
    </div></section>
    <section className="band"><div className="wrap pay">
      <div className="pay-copy rv"><h2>What TUD gives you</h2><ul className="ph-points">{PARTNER.gives.map((g) => <li key={g}>{g}</li>)}</ul><p className="note">Investment, profit share and territory are explained in a one-to-one call.</p></div>
      <div className="rv"><Btn kind="wa" href={WA('Hi TUD Spaces, I am an interior designer or contractor and want to partner with TUD.')}>Book a partner call</Btn></div>
    </div></section>
  </>;
}

/* ---------- Guide ---------- */
export function Guide() {
  const g = GUIDES[0];
  return <>
    <PageHead crumbs={[['Guides'], ['Interior cost in Ahmedabad']]} title={g.h1} lead={`Updated ${g.date}.`} />
    <section className="band"><div className="wrap guide">
      <p className="guide-answer">{g.answer}</p>
      <h2>TUD Spaces prices, 2026</h2>
      <table className="guide-table"><thead><tr><th>Package</th><th>Home</th><th>Starting price*</th><th>What it is</th></tr></thead>
        <tbody>{PACKAGES.map((p) => <tr key={p.key}><td>{p.name}</td><td>{p.home}</td><td>₹{p.price} Lac</td><td>{p.line}</td></tr>)}</tbody></table>
      <h2>What each package includes, room by room</h2>
      <table className="guide-table"><thead><tr><th>Room</th>{PACKAGES.map((p) => <th key={p.key}>{p.name}</th>)}</tr></thead>
        <tbody>{HOME_ROOMS.map((r) => <tr key={r.key}><td>{r.name}</td>{PACKAGES.map((p) => <td key={p.key}>{r[p.key].length ? r[p.key].join('; ') : 'Not included'}</td>)}</tr>)}</tbody></table>
      <h2>What changes the price</h2>
      <ul><li>The size and layout of your flat, from your floor plan.</li><li>The finishes you choose: laminate, acrylic or lacquer shutters, wallpaper, panelling.</li><li>Extra rooms or units beyond the package.</li><li>Civil changes such as moving walls or plumbing.</li></ul>
      <h2>How you pay</h2>
      <p>50% at booking, 30% at mid-execution and 20% at handover, all to {SITE.legal}. Home packages carry an assured delivery of 45 working days*.</p>
      <p className="note">*Starting prices, delivery timelines and warranties depend on floor plan, scope and material selection, and are subject to the terms in your quotation and agreement.</p>
      <div className="cta-row"><Btn to="/price-calculator/">Work out your price</Btn><Btn kind="line" href="#start">Get a free 3D design</Btn></div>
    </div></section>
    <StartBand />
  </>;
}

/* ---------- FAQ ---------- */
export function FaqPage() {
  const all = [...FAQ, ...cityFaq('Ahmedabad').slice(1, 2), ['Do you have an Experience Center?', `Yes, at ${SITE.address}. Open ${SITE.hours}.`], ['Can I choose the look of each room online?', 'Yes. On the Design your home page you pick a package and a look for each room from homes we designed this year, then send it to us.']];
  return <>
    <PageHead crumbs={[['FAQ']]} title="Questions and answers" lead="Prices, payments, timelines and what happens on site." />
    <section className="band"><div className="wrap narrow-faq"><QA items={all} /></div></section>
    <StartBand />
  </>;
}

/* ---------- Offers ---------- */
export function Offers() {
  return <>
    <PageHead crumbs={[['Offers']]} title={OFFER.on ? OFFER.title : 'Offers'} lead={OFFER.on ? 'A real price, a written warranty and a free 3D design, with something extra for December bookings.' : 'There is no special offer running right now. Our package prices, free 3D design and 20% at handover apply every month.'} />
    {OFFER.on && <OfferBand />}
    <section className="band band-deep"><div className="wrap">
      <div className="head rv"><h2>What every TUD home gets, offer or not</h2></div>
      <TrustStrip />
      <PackageCards />
    </div></section>
    {EMI.on && <section className="band"><div className="wrap pay"><div className="pay-copy rv"><h2>Spread the cost</h2><p className="lede">Pay a 20% down payment and the rest in monthly instalments, with no interest.</p></div><EmiCalc /></div></section>}
    <StartBand title="Claim the offer with a free 3D design" />
  </>;
}
