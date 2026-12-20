import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

const MILESTONES = [
  'Requirement gathering and analysis',
  'System Design and Architecture',
  'Development and Coding',
  'Testing and Optimization',
  'Deployment and Continuous Integration',
];

export default function HorizontalScrollSection() {
  const container = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 640px)', () => {
      const path = container.current?.querySelector('.ani-curve');
      const curve = container.current?.querySelector('.curve');
      const arrow = container.current?.querySelector('.motion-image');
      if (!path || !curve || !arrow) return;

      const pathLength = path.getTotalLength();
      gsap.set(path, {
        strokeDasharray: `${pathLength} ${pathLength}`,
        strokeDashoffset: pathLength,
      });

      const circles = gsap.utils.toArray('.chart circle.milestone-dot');
      const texts = gsap.utils.toArray('.chart text');

      let activeMilestone = -1;
      const updateMilestones = (p) => {
        let target = -1;
        if (p >= 96) target = 5;
        else if (p >= 80) target = 4;
        else if (p >= 66) target = 3;
        else if (p >= 52) target = 2;
        else if (p >= 38) target = 1;
        else if (p >= 22) target = 0;

        if (target === activeMilestone) return;
        activeMilestone = target;

        if (target === -1) {
          gsap.to(circles, { attr: { r: 13 }, duration: 0.25, overwrite: 'auto' });
          gsap.to(texts, { opacity: 0.45, duration: 0.25, overwrite: 'auto' });
          gsap.to('.crown', { opacity: 0, scale: 0.8, duration: 0.25, overwrite: 'auto' });
        } else if (target === 5) {
          gsap.to(circles, { attr: { r: 13 }, duration: 0.25, overwrite: 'auto' });
          gsap.to(texts, { opacity: 1, duration: 0.25, overwrite: 'auto' });
          gsap.to('.crown', { opacity: 1, scale: 1.15, duration: 0.3, ease: 'back.out(2)', overwrite: 'auto' });
        } else {
          gsap.to(circles, { attr: { r: 13 }, duration: 0.25, overwrite: 'auto' });
          if (circles[target]) {
            gsap.to(circles[target], { attr: { r: 28 }, duration: 0.25, ease: 'back.out(1.7)', overwrite: 'auto' });
          }
          gsap.to(texts, { opacity: 0.45, duration: 0.25, overwrite: 'auto' });
          if (texts[target]) {
            gsap.to(texts[target], { opacity: 1, duration: 0.25, overwrite: 'auto' });
          }
          gsap.to('.crown', {
            opacity: target === 4 ? 1 : 0,
            scale: target === 4 ? 1.05 : 0.8,
            duration: 0.25,
            overwrite: 'auto',
          });
        }
      };

      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: container.current,
          start: 'top top',
          end: '+=1900',
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      scrollTl
        .to(
          arrow,
          {
            motionPath: {
              path: curve,
              align: curve,
              alignOrigin: [0.5, 0.5],
              autoRotate: true,
              start: 0,
              end: 1,
            },
            ease: 'none',
            duration: 0.9,
            onUpdate: function () {
              updateMilestones(Math.round(this.progress() * 100));
            },
          },
          0
        )
        .to(
          path,
          {
            strokeDashoffset: 0,
            ease: 'none',
            duration: 0.9,
          },
          0
        )
        .to(
          '.growth',
          {
            x: 180,
            ease: 'none',
            duration: 1,
          },
          0
        )
        .to(
          arrow,
          {
            y: '-=160',
            x: '+=40',
            opacity: 0,
            scale: 1.15,
            duration: 0.1,
            ease: 'power2.in',
          },
          0.9
        );

      const handleMouseMove = (e) => {
        const clampedX = gsap.utils.clamp(300, window.innerWidth - 300);
        gsap.to('.bg_movingdiv', {
          left: clampedX(e.clientX),
          yPercent: -20,
          xPercent: -50,
          duration: 0.6,
          ease: 'power2.out',
        });
      };

      const el = container.current;
      el?.addEventListener('mousemove', handleMouseMove, { passive: true });
      return () => {
        el?.removeEventListener('mousemove', handleMouseMove);
      };
    });

    mm.add('(max-width: 639px)', () => {
      gsap.from('.mobile-milestone', {
        x: -30,
        opacity: 0,
        stagger: 0.12,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: container.current,
          start: 'top 75%',
        },
      });
    });

    return () => mm.revert();
  }, { scope: container });

  return (
    <section
      ref={container}
      className="animate-scroll-parent relative bg-[#4C1D95] w-full"
    >
      <div className="relative w-full overflow-hidden">
        <div className="bg_movingdiv hidden sm:block absolute w-[90rem] h-[60rem] blur-[180px] bg-[#6D28D9] rounded-full top-0 left-1/2 pointer-events-none" />

        <div className="hidden sm:flex relative z-10 w-full h-screen flex-col items-center justify-start">
          <h1 className="growth absolute left-0 top-6 z-[5] text-[18vw] lg:text-[20rem] whitespace-nowrap pointer-events-none select-none text-white font-semibold opacity-10 leading-none">
            MERN STACK
          </h1>
          <h1 className="w-[75vw] py-12 mt-[5vw] text-[3.5vw] leading-none text-white font-neuehaas tracking-wider font-semibold z-10">
            How I build <br /> scalable web applications
          </h1>

          <div className="relative w-full flex justify-center items-center mt-auto mb-[4vw] z-10">
            <img
              className="motion-image w-[60px] h-[60px] sm:w-[95px] sm:h-[95px] absolute left-0 top-0 pointer-events-none drop-shadow-[0_0_24px_rgba(255,255,255,0.45)] z-20"
              src="/images/3d-arrow.webp"
              alt="arrow"
            />

            <svg className="chart w-[80vw] xl:w-[62vw] overflow-visible" viewBox="0 0 1724 789" fill="none">
              <path
                className="curve"
                d="M26 787C221.429 758.5 639.908 644.959 806.563 459.5C985.834 260 1000.45 169.5 1037 84"
                stroke="rgba(255,255,255,0.5)"
                strokeWidth="4"
                strokeDasharray="20 20"
              />
              <path
                className="ani-curve"
                d="M26 787C221.429 758.5 639.908 644.959 806.563 459.5C985.834 260 1000.45 169.5 1037 84"
                stroke="#ffffff"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <line x1="26" y1="786" x2="1700" y2="786" stroke="rgba(255,255,255,0.7)" strokeWidth="4" />

              <circle className="milestone-dot" cx="512" cy="647" r="13" fill="white" />
              <circle className="milestone-dot" cx="710" cy="541" r="13" fill="white" />
              <circle className="milestone-dot" cx="847" cy="415" r="13" fill="white" />
              <circle className="milestone-dot" cx="918" cy="322" r="13" fill="white" />
              <circle className="milestone-dot" cx="987" cy="203" r="13" fill="white" />

              <text x="571.422" y="663.315" fill="#fff" className="text-[1.7rem] opacity-50 font-neuehaas">
                {MILESTONES[0]}
              </text>
              <text x="754.739" y="554.401" fill="#fff" className="text-[1.7rem] opacity-50 font-neuehaas">
                {MILESTONES[1]}
              </text>
              <text x="890.739" y="437.401" fill="#fff" className="text-[1.7rem] opacity-50 font-neuehaas">
                {MILESTONES[2]}
              </text>
              <text x="962.630" y="340.000" fill="#fff" className="text-[1.7rem] opacity-50 font-neuehaas">
                {MILESTONES[3]}
              </text>
              <text x="1027.29" y="218.000" fill="#fff" className="text-[1.7rem] opacity-50 font-neuehaas">
                {MILESTONES[4]}
              </text>

              <path
                className="crown opacity-0"
                style={{ transformOrigin: '1100px 40px' }}
                d="M1103.14 16.1484C1104.84 15.082 1105.97 13.1473 1105.97 10.9688C1105.97 7.60195 1103.3 4.875 1100 4.875C1096.7 4.875 1094.03 7.60195 1094.03 10.9688C1094.03 13.1625 1095.16 15.082 1096.86 16.1484L1088.31 33.607C1086.95 36.3797 1083.43 37.1719 1081.05 35.2371L1067.75 24.375C1068.5 23.3543 1068.94 22.0898 1068.94 20.7188C1068.94 17.352 1066.27 14.625 1062.97 14.625C1059.67 14.625 1057 17.352 1057 20.7188C1057 24.0855 1059.67 26.8125 1062.97 26.8125C1063 26.8125 1063.05 26.8125 1063.08 26.8125L1069.9 65.1117C1070.72 69.743 1074.68 73.125 1079.31 73.125H1120.69C1125.31 73.125 1129.26 69.7582 1130.1 65.1117L1136.92 26.8125C1136.95 26.8125 1137 26.8125 1137.03 26.8125C1140.33 26.8125 1143 24.0855 1143 20.7188C1143 17.352 1140.33 14.625 1137.03 14.625C1133.73 14.625 1131.06 17.352 1131.06 20.7188C1131.06 22.0898 1131.5 23.3543 1132.25 24.375L1118.95 35.2371C1116.57 37.1719 1113.05 36.3797 1111.69 33.607L1103.14 16.1484Z"
                fill="white"
              />
            </svg>
          </div>
        </div>

        <div className="sm:hidden relative z-10 px-6 py-20 text-white">
          <p className="text-xs uppercase tracking-[0.25em] text-white/70 font-neuehaas mb-2">
            MERN Stack Process
          </p>
          <h2 className="text-3xl font-neuehaas font-bold leading-tight mb-10">
            How I build scalable web applications
          </h2>

          <div className="relative pl-7 border-l-2 border-white/30 space-y-6">
            {MILESTONES.map((step, i) => (
              <div key={step} className="mobile-milestone relative">
                <span className="absolute -left-[35px] top-1.5 w-3.5 h-3.5 rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.8)]" />
                <div className="rounded-xl bg-white/10 backdrop-blur-md border border-white/20 p-4">
                  <span className="text-[11px] font-mono text-white/60">0{i + 1}</span>
                  <p className="font-neuehaas text-base font-semibold text-white mt-0.5">{step}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
