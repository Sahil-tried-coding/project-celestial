'use client'; // needed for Next.js App Router; harmless in plain React

import { useRef, useEffect } from 'react';
import './SpotlightText.css';

export default function SpotlightText({
  children = 'We are a team of creators, blending technology and design to deliver digital solutions that drive growth.',
  radius = 120,   // spotlight size (px)
  ease = 0.14,    // follow smoothness (0-1, lower = floatier)
  className = '',
}) {
  const root = useRef(null);
  const lit = useRef(null);

  useEffect(() => {
    const el = root.current, l = lit.current;
    let tx = 0, ty = 0, x = 0, y = 0, r = 0, tr = 0, raf = 0, first = true;

    const tick = () => {
      x += (tx - x) * ease; y += (ty - y) * ease; r += (tr - r) * 0.12;
      el.style.setProperty('--x', x + 'px');
      el.style.setProperty('--y', y + 'px');
      el.style.setProperty('--r', Math.max(r, 0.01) + 'px');
      raf = Math.abs(tx - x) + Math.abs(ty - y) + Math.abs(tr - r) > 0.1 ? requestAnimationFrame(tick) : 0;
    };
    const go = () => { if (!raf) raf = requestAnimationFrame(tick); };

    const move = (e) => {
      const b = l.getBoundingClientRect();
      tx = e.clientX - b.left; ty = e.clientY - b.top; tr = radius;
      if (first) { x = tx; y = ty; first = false; }
      go();
    };
    const leave = () => { tr = 0; first = true; go(); };

    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
      cancelAnimationFrame(raf);
    };
  }, [radius, ease]);

  return (
    <p ref={root} className={`spot ${className}`}>
      <span className="spot__base">{children}</span>
      <span ref={lit} className="spot__lit" aria-hidden="true">{children}</span>
    </p>
  );
}

/* usage:
   import SpotlightText from './SpotlightText';
   <SpotlightText />
   <SpotlightText radius={160}>Your own text here.</SpotlightText>
*/
