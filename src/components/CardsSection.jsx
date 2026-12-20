import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import data from '../data/data.json';

gsap.registerPlugin(ScrollTrigger);

export default function CardsSection() {
  const container = useRef(null);
  const cardsData = data.homepage.cardsData;

  useGSAP(() => {
    const cards = gsap.utils.toArray('.pinwheel-card');
    const inners = gsap.utils.toArray('.pinwheel-inner');
    const wheel = container.current?.querySelector('.pinwheel-stage');
    const hub = container.current?.querySelector('.pinwheel-hub');

    const total = cards.length;
    const isSmall = window.innerWidth < 640;
    const radius = isSmall
      ? Math.min(window.innerWidth * 0.3, 145)
      : Math.min(window.innerHeight * 0.265, window.innerWidth * 0.2, 235);

    // Start all cards stacked neatly at the center behind the hub
    cards.forEach((card, i) => {
      gsap.set(card, {
        x: 0,
        y: 0,
        rotateZ: 0,
        scale: 0.72,
        opacity: 0,
        zIndex: 10 + i,
      });
    });
    gsap.set(inners, { rotateY: 0 });
    if (hub) gsap.set(hub, { scale: 0.8, opacity: 0.5 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container.current,
        start: 'top top',
        end: isSmall ? '+=1800' : '+=2400',
        scrub: 1,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });

    if (hub) {
      tl.to(
        hub,
        {
          scale: 1,
          opacity: 1,
          duration: 0.14,
          ease: 'back.out(1.7)',
        },
        0
      );
    }

    // Animate each card ONE BY ONE in CLOCKWISE order around the 360deg pinwheel
    cards.forEach((card, i) => {
      const targetDeg = i * (360 / total); // 0, 45, 90, 135, 180, 225, 270, 315
      const targetRad = ((targetDeg - 90) * Math.PI) / 180; // -90deg is 12 o'clock

      const startAt = 0.06 + i * 0.095;
      const dur = 0.22;
      const proxy = { p: 0 };

      tl.to(
        proxy,
        {
          p: 1,
          duration: dur,
          ease: 'power2.out',
          onUpdate: () => {
            const p = proxy.p;
            // Sweep clockwise by -40deg -> targetDeg while expanding radially outward
            const sweepRad = targetRad - (1 - p) * 0.75;
            const currentR = radius * p;
            const x = Math.cos(sweepRad) * currentR;
            const y = Math.sin(sweepRad) * currentR;
            const rot = targetDeg - (1 - p) * 35;

            gsap.set(card, {
              x,
              y,
              rotateZ: rot,
              scale: 0.72 + 0.28 * p,
              opacity: Math.min(1, p * 2.5),
            });
          },
        },
        startAt
      ).to(
        inners[i],
        {
          rotateY: 180,
          duration: dur * 0.6,
          ease: 'power2.inOut',
        },
        startAt + dur * 0.35
      );
    });

    // Final cohesive clockwise rotation once the full pinwheel is assembled
    if (wheel) {
      tl.to(
        wheel,
        {
          rotate: 18,
          duration: 0.22,
          ease: 'none',
        },
        0.84
      );
    }
  }, { scope: container });

  const handleCardEnter = (e) => {
    const card = e.currentTarget;
    const tilt = card.querySelector('.pinwheel-tilt');
    gsap.set(card, { zIndex: 50 });
    if (tilt) {
      gsap.to(tilt, { scale: 1.1, duration: 0.28, ease: 'back.out(1.7)' });
    }
  };

  const handleCardLeave = (e, index) => {
    const card = e.currentTarget;
    const tilt = card.querySelector('.pinwheel-tilt');
    gsap.set(card, { zIndex: 10 + index });
    if (tilt) {
      gsap.to(tilt, { scale: 1, duration: 0.35, ease: 'power2.out' });
    }
  };

  return (
    <div ref={container} id="our-expertise" className="cards-wrapper w-full bg-[#4C1D95]">
      <div className="min-h-screen w-full flex flex-col items-center justify-center relative overflow-hidden py-10 px-4">
        {/* Top subtle label */}
        <div className="absolute top-20 sm:top-10 left-6 sm:left-12 z-30">
          <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-purple-200/75">
            // Tech Wheel
          </p>
        </div>

        {/* Circular Pinwheel Stage */}
        <div className="cards-section pinwheel-stage relative flex items-center justify-center w-[95vw] max-w-[920px] h-[84vh] max-h-[840px]">
          {/* Subtle orbital guide ring */}
          <div className="pointer-events-none absolute w-[64%] aspect-square rounded-full border border-dashed border-white/15" />

          {/* Center Hub (just like the reference image) */}
          <div className="pinwheel-hub relative z-30 w-[26vw] h-[26vw] max-w-[175px] max-h-[175px] min-w-[105px] min-h-[105px] rounded-full bg-white text-[#2E1065] shadow-[0_20px_60px_rgba(0,0,0,0.4)] flex flex-col items-center justify-center text-center p-3 border-4 border-[#4C1D95]">
            <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.2em] text-[#6D28D9] font-bold">
              &lt;/&gt;
            </span>
            <h2 className="font-bebasneue text-2xl sm:text-4xl leading-[0.88] tracking-wide mt-0.5">
              MERN<br />STACK
            </h2>
            <span className="text-[8px] sm:text-[9px] font-mono uppercase tracking-widest text-[#4C1D95]/70 mt-1">
              8 Core Skills
            </span>
          </div>

          {/* 8 Radial Cards */}
          {cardsData.map((cD, index) => (
            <div
              key={cD.title}
              className="pinwheel-card absolute cursor-pointer perspective-1000"
              onMouseEnter={handleCardEnter}
              onMouseLeave={(e) => handleCardLeave(e, index)}
              data-cursor="STACK"
            >
              <div className="pinwheel-tilt card w-[25vw] sm:w-[15vw] lg:w-[190px] xl:w-[205px] min-w-[96px] aspect-card relative preserve-3d">
                <div className="pinwheel-inner relative w-full h-full preserve-3d">
                  {/* Card Back */}
                  <div
                    className="bg backface-hidden absolute inset-0 rounded-2xl bg-[#2E1065] bg-cover bg-center shadow-[0_18px_45px_rgba(0,0,0,0.45)] border-2 border-white/85"
                    style={{ backgroundImage: "url('/images/cardback-mern.jpg')" }}
                  />

                  {/* Card Front */}
                  <div className="backface-hidden rotate-y-180 absolute inset-0 rounded-2xl bg-white p-2.5 sm:p-4 flex flex-col justify-between items-center text-center shadow-[0_18px_45px_rgba(0,0,0,0.35)] border-2 border-white">
                    <div className="w-full flex items-center justify-between text-[9px] sm:text-[10px] font-mono font-bold text-[#4C1D95]">
                      <span>0{index + 1}</span>
                      <span>●</span>
                    </div>

                    <div className="w-full h-[50%] flex items-center justify-center p-1.5 sm:p-3 rounded-xl bg-purple-50/70">
                      <img
                        src={cD.img}
                        alt={cD.title}
                        className="w-full h-full object-contain"
                      />
                    </div>

                    <div className="w-full">
                      <h3 className="font-neuehaas text-[11px] sm:text-sm lg:text-base font-bold text-[#1E0942] leading-tight truncate">
                        {cD.title}
                      </h3>
                      <p className="hidden sm:block font-neuehaas text-[10px] lg:text-[11px] text-gray-500 leading-tight mt-0.5 line-clamp-2">
                        {cD.desc}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
