import { SITE, WA, FACTS, OFFERINGS, CITIES } from '../data/site';
import { Btn, Counter } from '../components/ui';
import { BuildWord, HeroArt, Marquee, PlanExplorer, Palette, PayBar, Process, FilmStrip, Faq, LeadForm } from '../components/Interactive';

export default function Home() {
  return <>
    <section className="hero"><div className="wrap">
      <div className="hero-copy">
        <h1>We build the <BuildWord /> designers dream.</h1>
        <p className="lede">Turnkey interiors for homes and businesses in Ahmedabad, Navi Mumbai and Surat. You sign one agreement, pay by milestone, and deal with one team from the first drawing to the handover.</p>
        <p className="hero-price">Full-home packages from <b>₹6.49 Lac*</b></p>
        <div className="cta-row">
          <Btn href="#start">Get my free 3D design</Btn>
          <Btn kind="wa" href={WA('Hi TUD Spaces, I want to discuss interiors for my space.')}>Chat on WhatsApp</Btn>
        </div>
      </div>
      <HeroArt />
    </div></section>

    <section className="facts" aria-label="TUD Spaces in numbers"><div className="wrap">
      {FACTS.map((f) => <div className="fact" key={f.label}><Counter value={f.value} /><span>{f.label}</span></div>)}
    </div></section>

    <Marquee />

    <section className="band" id="offerings"><div className="wrap">
      <div className="head rv"><h2>What we build</h2><p className="lede">Design, 3D, civil work, furniture and installation under one agreement, for the place you live and the place you work.</p></div>
      <div className="offer-list">{OFFERINGS.map((o, i) => <article className={`offer rv ${o.lux ? 'offer-lux' : ''}`} style={{ '--i': i }} key={o.name}><h3>{o.name}</h3><p>{o.text}</p></article>)}</div>
    </div></section>

    <section className="band band-deep" id="plan"><div className="wrap">
      <div className="head rv"><h2>Walk through the plan before you pay for it</h2><p className="lede">Pick a home or an office, then tap a room. You see exactly what we build there and what each package starts at.</p></div>
      <PlanExplorer />
    </div></section>

    <section className="band" id="gallery">
      <div className="wrap"><div className="head rv"><h2>Designs from our 3D studio</h2><p className="lede">These are design concepts, the same kind you receive for your own floor plan before any work begins.</p></div></div>
      <FilmStrip />
    </section>

    <section className="band band-deep" id="palette"><div className="wrap">
      <div className="head rv"><h2>A palette you can touch</h2><p className="lede">Our designs lean on a few honest materials, chosen to age well in an Indian home or office. See and feel every one of them at the Experience Center.</p></div>
      <Palette />
    </div></section>

    <section className="band" id="payments"><div className="wrap pay">
      <div className="pay-copy rv">
        <h2>You hold the last 20% until handover</h2>
        <p className="lede">Payments follow the work. Half books the project, 30% is due at mid-execution, and the final 20% stays with you until we hand over the finished space.</p>
        <p className="note">Every payment goes to {SITE.legal} and is recorded against your agreement.</p>
      </div>
      <PayBar />
    </div></section>

    <section className="band band-deep" id="how"><div className="wrap">
      <div className="head rv"><h2>How we work</h2><p className="lede">Five stages, in this order, on every project.</p></div>
      <Process />
    </div></section>

    <section className="band" id="cities"><div className="wrap">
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

    <section className="band band-deep" id="faq"><div className="wrap">
      <div className="head rv"><h2>Questions people ask first</h2></div>
      <Faq />
    </div></section>

    <section className="band" id="start"><div className="wrap start">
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
