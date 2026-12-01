'use client';
// /walkthrough/: a cinematic, scroll-driven walk through one home, room by room.
// Each scene is a real TUD 3D design; scrolling slowly moves the camera in and fades
// to the next room, with a two-line headline over the picture.
import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { PROJECTS } from '../data/site';
import { asset } from '../lib/asset';
import { Btn } from '../components/ui';
import { Link } from '@/lib/router';

const SCENES = [
  { id: 'I1', a: 'Come home', b: 'to calm.' },
  { id: 'N4', a: 'Every meal,', b: 'a gathering.' },
  { id: 'I4', a: 'A kitchen', b: 'that keeps up.' },
  { id: 'J7', a: 'Rest is', b: 'designed in.' },
  { id: 'E10', a: 'Room to grow,', b: 'room to dream.' },
].map((s) => ({ ...s, p: PROJECTS.find((x) => x.id === s.id) })).filter((s) => s.p);

const N = SCENES.length;

function Scene({ s, i, progress }) {
  // each scene owns an equal slice of the scroll; it fades in over the last part of the previous slice
  const start = i / N, end = (i + 1) / N, fade = 0.35 / N;
  const opacity = useTransform(progress, i === 0 ? [0, 1] : [start - fade, start], i === 0 ? [1, 1] : [0, 1]);
  const scale = useTransform(progress, [Math.max(0, start - fade), end], [1.14, 1]);
  const tOpacity = useTransform(progress, [start, start + fade * .8, end - fade * 1.1, end - fade * .2], i === 0 ? [1, 1, 1, 0] : [0, 1, 1, 0]);
  const tY = useTransform(progress, [start, start + fade, end - fade * .2], [24, 0, -18]);
  return <motion.figure className="wt-scene" style={{ opacity, zIndex: i }}>
    <motion.img src={asset(s.p.src)} alt={`${s.p.room} designed for a ${s.p.bhk} in ${s.p.area}`} width={s.p.w} height={s.p.h} style={{ scale }} loading={i < 2 ? 'eager' : 'lazy'} fetchPriority={i === 0 ? 'high' : undefined} />
    <motion.figcaption className="wt-text" style={{ opacity: i === N - 1 ? tOpacity : tOpacity, y: tY }}>
      <span className="wt-a">{s.a}</span><span className="wt-b">{s.b}</span>
      <small>3D design: {s.p.room.toLowerCase()}, {s.p.bhk}, {s.p.area}</small>
    </motion.figcaption>
  </motion.figure>;
}

function Stage() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return <section className="wt-stage" ref={ref} style={{ height: `${N * 110 + 40}vh` }} aria-label="Walk through a TUD home">
    <div className="wt-sticky">
      {SCENES.map((s, i) => <Scene key={s.id} s={s} i={i} progress={scrollYProgress} />)}
      <div className="wt-shade" aria-hidden="true" />
      <motion.i className="wt-bar" style={{ scaleX: bar }} aria-hidden="true" />
    </div>
  </section>;
}

// Reduced motion: the same rooms as a calm list of pictures.
function StillList() {
  return <section className="wt-still">{SCENES.map((s) => <figure key={s.id}>
    <img src={asset(s.p.src)} alt={`${s.p.room} designed for a ${s.p.bhk} in ${s.p.area}`} width={s.p.w} height={s.p.h} loading="lazy" />
    <figcaption><span className="wt-a">{s.a}</span> <span className="wt-b">{s.b}</span></figcaption>
  </figure>)}</section>;
}

export default function Walkthrough() {
  const still = useReducedMotion();
  const [a, b] = [SCENES[0], SCENES[3]];
  return <>
    <section className="wt-intro"><div className="wrap">
      <h1><span>Step inside</span><span className="wt-b">your next home.</span></h1>
      <p className="lede">Scroll to walk through rooms we designed for real client homes in Ahmedabad this year. Every picture is a 3D design, made before a single panel was cut.</p>
      <div className="wt-arches" aria-hidden="true">
        {[a, b].map((s) => s && <img key={s.id} src={asset(s.p.src)} alt="" width={s.p.w} height={s.p.h} />)}
      </div>
      <p className="wt-cue" aria-hidden="true">Scroll</p>
    </div></section>
    {still ? <StillList /> : <Stage />}
    <section className="wt-end"><div className="wrap">
      <h2><span>See it. Price it.</span><span className="wt-b">Then we build it.</span></h2>
      <p className="lede">Share your floor plan and get a 3D design of your own rooms within 72 hours, free. Then a written price, before you pay anything.</p>
      <div className="wt-ctas"><Btn href="#start">Get my free 3D design</Btn><Link className="btn btn-line" to="/#price">See the packages</Link></div>
    </div></section>
  </>;
}
