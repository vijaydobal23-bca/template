import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [label, setLabel] = useState('');
  const [isActive, setIsActive] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const xDot = gsap.quickTo(dot, 'x', { duration: 0.1, ease: 'power3.out' });
    const yDot = gsap.quickTo(dot, 'y', { duration: 0.1, ease: 'power3.out' });
    const xRing = gsap.quickTo(ring, 'x', { duration: 0.35, ease: 'power3.out' });
    const yRing = gsap.quickTo(ring, 'y', { duration: 0.35, ease: 'power3.out' });

    const onMove = (e) => {
      setIsVisible(true);
      xDot(e.clientX);
      yDot(e.clientY);
      xRing(e.clientX);
      yRing(e.clientY);

      const target = e.target;
      if (!(target instanceof Element)) return;
      const interactive = target.closest('[data-cursor], a, button, input, textarea, [role="button"]');
      if (interactive) {
        setLabel(interactive.getAttribute('data-cursor') || '');
        setIsActive(true);
      } else {
        setLabel('');
        setIsActive(false);
      }
    };

    const onLeave = () => setIsVisible(false);
    const onEnter = () => setIsVisible(true);
    const onDown = () => gsap.to(ring, { scale: 0.82, duration: 0.15, ease: 'power2.out' });
    const onUp = () => gsap.to(ring, { scale: 1, duration: 0.25, ease: 'back.out(2)' });

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] hidden md:block">
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center transition-[width,height,background-color,border-color,opacity] duration-300 ease-out ${
          isVisible ? 'opacity-100' : 'opacity-0'
        } ${
          label
            ? 'w-20 h-20 bg-white border border-white text-[#4C1D95] shadow-[0_0_30px_rgba(76,29,149,0.5)]'
            : isActive
              ? 'w-14 h-14 bg-[#4C1D95]/35 border border-white backdrop-blur-[2px]'
              : 'w-9 h-9 border border-white/50 bg-transparent'
        }`}
      >
        {label && (
          <span className="font-neuehaas text-[10px] font-bold tracking-[0.2em] uppercase">
            {label}
          </span>
        )}
      </div>
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-white transition-opacity duration-200 ${
          isVisible && !label ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
