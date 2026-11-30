'use client';
import { SITE, WA, FACTS, OFFERINGS, CITIES } from '../data/site';
import { Btn, Counter } from '../components/ui';
import { SketchReveal, PlanExplorer, Palette, PayBar, Process, Faq, LeadForm } from '../components/Interactive';
import { RoomShow, WorkWall } from '../components/Work';
import { PackageGuide } from '../components/Packages';
import { OfferBand, TrustStrip, BuiltProof } from '../components/Trust';

export default function Home() {
  return <>
    <section className="hero"><div className="wrap">
      <div className="hero-copy">
        <h1 className="h1-steps"><span>See it.</span><span>Price it.</span><span>Then we build it.</span></h1>
        <p className="lede">Turnkey interiors for homes and offices in Ahmedabad, Navi Mumbai and Surat. You see your rooms in 3D and get a written price before you pay a booking amount. Then one team builds it, from civil work to handover.</p>
        <div className="cta-row">
          <Btn href="#start">Get my free 3D design</Btn>
          <Btn kind="wa" href={WA('Hi TUD Spaces, I want to discuss interiors for my space.')}>Chat on WhatsApp</Btn>
        </div>
        <p className="note">Free 3D design within 72 hours of sharing your floor plan.</p>
      </div>
      <RoomShow />
    </div></section>

    <section className="facts" aria-label="TUD Spaces in numbers"><div className="wrap">
      {FACTS.map((f) => <div className="fact" key={f.label}><Counter value={f.value} /><span>{f.label}</span></div>)}
    </div></section>

    <OfferBand compact />

    <section className="band" id="work"><div className="wrap">
      <div className="head rv"><h2>Homes we designed this year</h2><p className="lede">Every picture here was made for a real client flat in Ahmedabad in 2026, from a 1 BHK in Motera to 3 BHKs in Navrangpura and Gota. Filter by home size or room, and tap any picture to see it large.</p></div>
      <WorkWall />
      <div className="work-foot"><p className="note">These are the 3D designs our clients approved before we started work. You get the same for your floor plan, free.</p><Btn kind="line" to="/design-your-home/">Pick these looks for my home</Btn></div>
    </div></section>

    <BuiltProof />

    <section className="band band-deep" id="see"><div className="wrap see">
      <div className="see-copy rv">
        <h2>See it first</h2>
        <p className="lede">Share your floor plan on WhatsApp. Within 72 hours a designer sends a 3D design made for your rooms, not a stock picture. Change it until it feels like home.</p>
      </div>
      <SketchReveal />
    </div></section>

    <section className="band" id="price"><div className="wrap">
      <div className="head rv"><h2>Three packages. Every item listed.</h2><p className="lede">Each package is a complete home: kitchen, wardrobes, beds, TV unit and more, made in a factory and fitted by one team. Compare what you get, then get the exact price for your floor plan.</p></div>
      <PackageGuide />
      <div className="dh-cta rv"><p>Want to choose the look of every room too?</p><Btn to="/design-your-home/">Design your home, room by room</Btn></div>
    </div></section>

    <section className="band band-deep" id="payments"><div className="wrap pay">
      <div className="pay-copy rv">
        <h2>You hold the last 20% until handover</h2>
        <p className="lede">Payments follow the work. Half books the project, 30% is due at mid-execution, and the final 20% stays with you until we hand over the finished space.</p>
        <p className="note">Every payment goes to {SITE.legal} and is recorded against your agreement.</p>
      </div>
      <PayBar />
    </div></section>

    <section className="band" id="offerings"><div className="wrap">
      <div className="head rv"><h2>What we build</h2><p className="lede">Design, 3D, civil work, furniture and installation under one agreement, for the place you live and the place you work.</p></div>
      <div className="offer-list">{OFFERINGS.map((o, i) => <article className={`offer rv ${o.lux ? 'offer-lux' : ''}`} style={{ '--i': i }} key={o.name}><h3>{o.name}</h3><p>{o.text}</p></article>)}</div>
    </div></section>

    <section className="band band-deep" id="how"><div className="wrap">
      <div className="head rv"><h2>How we work</h2><p className="lede">Five stages, in this order, on every project.</p></div>
      <Process />
    </div></section>

    <section className="band" id="palette"><div className="wrap">
      <div className="head rv"><h2>A palette you can touch</h2><p className="lede">Our designs lean on a few honest materials, chosen to age well in an Indian home or office. See and feel every one of them at the Experience Center.</p></div>
      <Palette />
    </div></section>

    <section className="band band-deep" id="cities"><div className="wrap">
      <div className="head rv"><h2>See the materials before you decide</h2></div>
      <div className="places">
        <div className="centre rv">
          <h3>Experience Center, Ahmedabad</h3>
          <address>330 Emporis, beside Decathlon, Tapovan Circle,<br />Motera, Ahmedabad 380005</address>
          <p>Open {SITE.hours}. Touch the laminates, open the drawers, and sit with a designer.</p>
          <Btn href={WA('Hi TUD Spaces, I want to book a visit to the Motera Experience Center.')}>Book my visit</Btn>
          <p className="note">Or call {SITE.phone}</p>
        </div>
        <div className="cities">{CITIES.map((c) => <div className="city rv" key={c.name}><h3>{c.name}</h3><span>{c.text}</span></div>)}</div>
      </div>
    </div></section>

    <section className="partner" id="partner"><div className="wrap">
      <div className="rv">
        <h2>Interior designer or contractor? Build with TUD.</h2>
        <p>Tudpreneurs run TUD Spaces projects in their own city. We bring the brand, the leads, the systems and the billing. You bring the craft on site.</p>
      </div>
      <Btn kind="line" href={WA('Hi TUD Spaces, I want to know about becoming a Tudpreneur.')}>Ask about partnering</Btn>
    </div></section>

    <section className="band" id="faq"><div className="wrap">
      <div className="head rv"><h2>Questions people ask first</h2></div>
      <Faq />
    </div></section>

    <section className="band band-deep" id="start"><div className="wrap start">
      <div className="start-copy rv">
        <h2>See your space in 3D before you spend a rupee</h2>
        <p className="lede">Tell us four things. A designer replies on WhatsApp and your free 3D design follows within 72 hours.</p>
        <ul>
          <li>No booking amount for the design</li>
          <li>Made for your floor plan, not a stock image</li>
          <li>A written quotation if you want one</li>
        </ul>
      </div>
      <LeadForm />
    </div></section>
  </>;
}
