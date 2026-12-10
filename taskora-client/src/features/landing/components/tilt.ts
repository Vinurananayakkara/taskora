import type { PointerEvent } from 'react';

/** Pointer position inside an element, from -0.5 to 0.5. Returns null for touch or reduced motion. */
function pointer(e: PointerEvent<HTMLElement>) {
  if (e.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return null;
  const r = e.currentTarget.getBoundingClientRect();
  return { x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 };
}

export const sceneTilt = {
  onPointerMove(e: PointerEvent<HTMLElement>) {
    const p = pointer(e);
    if (!p) return;
    e.currentTarget.style.setProperty('--px', String(p.x));
    e.currentTarget.style.setProperty('--py', String(p.y));
  },
  onPointerLeave(e: PointerEvent<HTMLElement>) {
    e.currentTarget.style.setProperty('--px', '0');
    e.currentTarget.style.setProperty('--py', '0');
  },
};

// Uses the CSS `rotate` property so it does not clash with Framer Motion's `transform`.
export const cardTilt = {
  onPointerMove(e: PointerEvent<HTMLElement>) {
    const p = pointer(e);
    if (p) e.currentTarget.style.rotate = `${-p.y} ${p.x} 0 ${Math.hypot(p.x, p.y) * 16}deg`;
  },
  onPointerLeave(e: PointerEvent<HTMLElement>) {
    e.currentTarget.style.rotate = '';
  },
};
