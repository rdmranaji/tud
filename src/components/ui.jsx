'use client';
import { useEffect, useRef, useState } from 'react';
import { Link } from '@/lib/router';
import { asset } from '../lib/asset';

export const WaSvg = () => (
  <svg viewBox="0 0 32 32" aria-hidden="true" fill="currentColor"><path d="M16 3a13 13 0 00-11.1 19.7L3 29l6.5-1.8A13 13 0 1016 3zm0 23.6a10.6 10.6 0 01-5.4-1.5l-.4-.2-3.9 1 1-3.8-.2-.4A10.6 10.6 0 1116 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.7 8.7 0 01-4.3-3.7c-.3-.6.3-.5 1-1.7a.6.6 0 000-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 00-.9.4 3.6 3.6 0 00-1.1 2.7 6.3 6.3 0 001.3 3.3 14.4 14.4 0 005.5 4.9c2 .9 2.8.9 3.8.8a3.3 3.3 0 002.2-1.5 2.7 2.7 0 00.2-1.5c-.1-.2-.3-.3-.6-.4z"/></svg>
);

export function Btn({ to, href, kind = 'gold', children, className = '', ...p }) {
  const cls = `btn btn-${kind} ${className}`;
  if (to) return <Link className={cls} to={to} {...p}>{children}</Link>;
  return <a className={cls} href={href} {...p}>{children}</a>;
}

export const Mark = ({ size = 40 }) => <img className="mark" src={asset('/assets/tud-mark.png')} alt="" width={Math.round(size * 146 / 160)} height={size} />;

// Animated number: counts up once when it scrolls into view. Prerendered HTML holds the final value.
export function Counter({ value }) {
  const ref = useRef(null);
  const m = String(value).match(/^(\d+)(.*)$/);
  const [shown, setShown] = useState(value);
  useEffect(() => {
    if (!m || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const end = Number(m[1]); let raf;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; io.disconnect();
      const t0 = performance.now(), dur = 1100;
      const tick = (t) => { const k = Math.min(1, (t - t0) / dur); setShown(Math.round(end * (1 - Math.pow(1 - k, 3))) + m[2]); if (k < 1) raf = requestAnimationFrame(tick); };
      raf = requestAnimationFrame(tick);
    }, { threshold: .6 });
    io.observe(ref.current);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value]);
  return <b ref={ref}>{shown}</b>;
}
