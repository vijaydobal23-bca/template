import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function PageTransition({ children }) {
  const containerRef = useRef(null);

  useGSAP(() => {
    gsap.fromTo(
      containerRef.current,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 0.75,
        ease: 'power2.out',
        clearProps: 'all',
        onComplete: () => {
          ScrollTrigger.refresh();
        },
      }
    );
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="page-transition-container w-full min-h-screen">
      {children}
    </div>
  );
}
