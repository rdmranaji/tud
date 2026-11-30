// Tracking + lead submission helpers (browser only)
import C from '../data/content.json';

// Cloudflare Turnstile: invisible "are you human" check, run when a form is submitted.
// Off while site.turnstile_sitekey is empty. A small box appears only if Cloudflare is unsure.
let tsLoading;
const loadTurnstile = () => window.turnstile ? Promise.resolve() : (tsLoading ||= new Promise((res, rej) => {
  const s = document.createElement('script');
  s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'; s.async = true;
  s.onload = res; s.onerror = rej; document.head.appendChild(s);
}));
// The check starts when the visitor first clicks into a form, so it is usually finished before
// they press Submit. A token is single-use and valid for 5 minutes, so it is reused once, within 4.
let pending = null, pendingAt = 0;
export function humanToken() {
  const fresh = pending && Date.now() - pendingAt < 240000;
  const p = fresh ? pending : runHumanCheck();
  pending = null; // the next submission gets a new token
  return p;
}
export const preloadHumanCheck = () => {
  if (!C.site.turnstile_sitekey || typeof window === 'undefined') return;
  if (pending && Date.now() - pendingAt < 240000) return;
  pending = runHumanCheck(); pendingAt = Date.now();
};
async function runHumanCheck() {
  const sitekey = C.site.turnstile_sitekey;
  if (!sitekey || typeof window === 'undefined') return '';
  try {
    await loadTurnstile();
    return await new Promise((resolve) => {
      const box = document.createElement('div');
      box.style.cssText = 'position:fixed;right:16px;bottom:90px;z-index:9999';
      document.body.appendChild(box);
      let id, finished = false;
      const done = (t) => { if (finished) return; finished = true; resolve(t || ''); setTimeout(() => { try { window.turnstile.remove(id); } catch (e) {} box.remove(); }, 0); };
      id = window.turnstile.render(box, { sitekey, appearance: 'interaction-only', callback: done, 'error-callback': () => done(''), 'timeout-callback': () => done('') });
      setTimeout(() => done(''), 30000);
    });
  } catch (e) { return ''; } // script blocked: the server still saves the lead (flagged for review)
}

const KEYS =['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid'];

export function captureUtm() {
  if (typeof window === 'undefined') return {};
  let store = {};
  try { store = JSON.parse(sessionStorage.getItem('tud_utm') || '{}'); } catch (e) {}
  const qs = new URLSearchParams(location.search);
  KEYS.forEach((k) => { if (qs.get(k) && !store[k]) store[k] = qs.get(k); });
  if (!store.landing) store.landing = location.pathname;
  if (!store.referrer) store.referrer = document.referrer || 'direct';
  try { sessionStorage.setItem('tud_utm', JSON.stringify(store)); } catch (e) {}
  return store;
}

export function track(name, data = {}) {
  if (typeof window === 'undefined') return;
  try { window.fbq && window.fbq('track', name, data); } catch (e) {}
  try { window.gtag && window.gtag('event', name === 'Lead' ? 'generate_lead' : name, data); } catch (e) {}
  try { (window.dataLayer = window.dataLayer || []).push({ event: 'tud_' + name.toLowerCase(), ...data }); } catch (e) {}
}

export function pageView(path) {
  if (typeof window === 'undefined') return;
  try { window.fbq && window.fbq('track', 'PageView'); } catch (e) {}
  try { window.gtag && window.gtag('event', 'page_view', { page_path: path, page_location: location.href, page_title: document.title }); } catch (e) {}
}

export async function submitLead(data, cfg) {
  // elapsed_ms (time on site before submitting) and hp (hidden trap field) feed the server's spam check
  const cf_token = await humanToken();
  const payload = { ...captureUtm(), ...data, cf_token, hp: data.hp || '', elapsed_ms: Math.round(performance.now()), page: location.pathname, page_title: document.title, submitted_at: new Date().toISOString() };
  let ok = false;
  // 1. The lead database (Supabase Postgres), when site.supabase_url and site.supabase_anon_key are set.
  //    The anon key can only insert into public.leads (row-level security); it cannot read leads.
  const sb = C.site.supabase_url, key = C.site.supabase_anon_key;
  if (sb && key && !data.hp) {
    try {
      const row = { name: data.name, phone: data.phone, email: data.email || null, goal: data.goal || null, service: data.service || null, message: data.message || null,
        page: payload.page, source: payload.utm_source || payload.referrer || null, utm: Object.fromEntries(KEYS.concat('landing', 'referrer').filter((k) => payload[k]).map((k) => [k, payload[k]])), elapsed_ms: payload.elapsed_ms };
      const r = await fetch(sb.replace(/\/$/, '') + '/rest/v1/leads', { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: key, Authorization: 'Bearer ' + key, Prefer: 'return=minimal' }, body: JSON.stringify(row) });
      ok = r.ok;
    } catch (e) { ok = false; }
  }
  // 2. The PHP lead API on the live server (MySQL + email). Not available on the GitHub Pages copy.
  if (cfg.formEndpoint && !/github\.io$/.test(location.hostname)) {
    try {
      const r = await fetch(cfg.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      ok = ok || r.ok;
    } catch (e) {}
  }
  if (!ok) { // nothing could save it: keep a copy in this browser and fall back to WhatsApp
    try { const q = JSON.parse(localStorage.getItem('tud_unsent') || '[]'); q.push(payload); localStorage.setItem('tud_unsent', JSON.stringify(q.slice(-5))); } catch (e) {}
  }
  if (!ok && !cfg.noFallback) {
    const t = `Hi TUD Spaces, I am ${data.name}. I want a free 3D design for: ${data.service || 'my space'}${data.goal ? ' (' + data.goal + ')' : ''}${data.message ? '. ' + data.message : ''}`;
    window.open(`https://wa.me/${cfg.wa}?text=${encodeURIComponent(t)}`, '_blank');
  }
  try { sessionStorage.setItem('tud_last_lead', JSON.stringify({ name: data.name, service: data.service, page: location.pathname, fired: false })); } catch (e) {}
  return ok;
}
