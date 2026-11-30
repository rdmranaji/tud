'use client';
import { useEffect } from 'react';
import { SITE, WA } from '../data/site';
import { Btn } from '../components/ui';
import { track } from '../lib/track';

export function ThankYou() {
  useEffect(() => {
    // Fire the lead conversion once per lead
    try {
      const l = JSON.parse(sessionStorage.getItem('tud_last_lead') || 'null');
      if (l && !l.fired) { track('Lead', { content_name: l.service }); if (window.gtag && window.TUD_ADS) window.gtag('event', 'conversion', { send_to: window.TUD_ADS }); sessionStorage.setItem('tud_last_lead', JSON.stringify({ ...l, fired: true })); }
    } catch (e) {}
  }, []);
  return <section className="band plain"><div className="wrap narrow">
    <h1>Thank you. Your 3D design request is with us.</h1>
    <p className="lede">A designer will message you on WhatsApp during working hours ({SITE.hours}). To speed things up, send us your floor plan or society name now.</p>
    <div className="cta-row"><Btn kind="wa" href={WA('Hi TUD Spaces, I just requested a free 3D design. Here are my floor plan details.')}>Send my floor plan on WhatsApp</Btn><Btn kind="line" to="/">Back to the home page</Btn></div>
    <p className="note">Or call {SITE.phone}</p>
  </div></section>;
}

export function NotFound() {
  return <section className="band plain"><div className="wrap narrow">
    <h1>This page has moved.</h1>
    <p className="lede">The link you followed no longer exists. Everything about our homes, offices and packages is on the home page.</p>
    <div className="cta-row"><Btn to="/">Go to the home page</Btn></div>
  </div></section>;
}
