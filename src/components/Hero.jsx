import React, { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { SplitText } from 'gsap/SplitText';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import gsap from 'gsap';

gsap.registerPlugin(SplitText, ScrollTrigger);

const TAGLINES = [
  'MERN STACK ENGINEER | GEN-AI | DevOps | System Design',
  'MONGODB | EXPRESS.JS | REACT.JS | NODE.JS',
  'LANGCHAIN | LANGGRAPH | RAG | AI AGENTS',
];

const SCRAMBLE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789|/&*';

const ORBIT_BADGES = [
  { char: 'M', label: 'MongoDB', pos: 'top-[22%] left-[8%]', depth: 32 },
  { char: 'E', label: 'Express', pos: 'top-[28%] right-[9%]', depth: 40 },
  { char: 'R', label: 'React', pos: 'bottom-[22%] left-[10%]', depth: 44 },
  { char: 'N', label: 'Node.js', pos: 'bottom-[20%] right-[8%]', depth: 30 },
];

export default function Hero() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const glowRef = useRef(null);
  const [tagline, setTagline] = useState(TAGLINES[0]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    const mouse = { x: w / 2, y: h / 2, active: false };
    const count = w < 768 ? 30 : 62;
    const maxDist = w < 768 ? 100 : 140;
    const colors = ['#ffffff', '#f3e8ff', '#e9d5ff', '#d8b4fe'];

    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 1.8 + 0.8,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    const onMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };
    const onLeave = () => {
      mouse.active = false;
    };

    window.addEventListener('resize', onResize);
    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        if (mouse.active) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 160 && dist > 1) {
            const force = (160 - dist) / 160;
            p.x -= (dx / dist) * force * 0.9;
            p.y -= (dy / dist) * force * 0.9;
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.55;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < maxDist) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = p.color;
            ctx.globalAlpha = (1 - dist / maxDist) * 0.16;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  useEffect(() => {
    let idx = 0;
    let scrambleId;
    const cycleId = setInterval(() => {
      idx = (idx + 1) % TAGLINES.length;
      const target = TAGLINES[idx];
      let iter = 0;
      clearInterval(scrambleId);
      scrambleId = setInterval(() => {
        setTagline(
          target
            .split('')
            .map((ch, i) => {
              if (ch === ' ' || ch === '|') return ch;
              if (i < iter) return target[i];
              return SCRAMBLE[Math.floor(Math.random() * SCRAMBLE.length)];
            })
            .join('')
        );
        iter += 0.9;
        if (iter >= target.length) {
          clearInterval(scrambleId);
          setTagline(target);
        }
      }, 24);
    }, 3600);

    return () => {
      clearInterval(cycleId);
      clearInterval(scrambleId);
    };
  }, []);

  useGSAP(() => {
    const splitHeading = SplitText.create('.hero-heading', { type: 'chars,words', mask: 'chars', tag: 'span' });
    const splitPara2 = SplitText.create('.para2', { type: 'chars,words', mask: 'chars', tag: 'span' });

    const textTl = gsap.timeline({ defaults: { ease: 'power4.out' } });
    textTl
      .from(splitHeading.chars, {
        yPercent: 120,
        opacity: 0,
        stagger: 0.03,
        duration: 0.9,
      })
      .from(
        '.para1',
        {
          yPercent: 120,
          opacity: 0,
          duration: 0.8,
        },
        '-=0.5'
      )
      .from(
        splitPara2.chars,
        {
          yPercent: 120,
          opacity: 0,
          stagger: 0.025,
          duration: 0.8,
        },
        '-=0.55'
      )
      .from(
        '.hero-scroll-btn',
        {
          y: 50,
          opacity: 0,
          duration: 0.7,
        },
        '-=0.5'
      )
      .from(
        '.hero-orbit-badge',
        {
          y: 50,
          scale: 0.6,
          opacity: 0,
          stagger: 0.08,
          duration: 0.75,
          ease: 'back.out(1.7)',
        },
        '-=0.6'
      );

    gsap.utils.toArray('.hero-orbit-badge').forEach((badge, i) => {
      gsap.to(badge, {
        y: i % 2 === 0 ? -16 : 16,
        rotate: i % 2 === 0 ? 6 : -6,
        duration: 2.8 + i * 0.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    });

    gsap.to('.hero-inner', {
      y: -110,
      scale: 0.9,
      opacity: 0.15,
      ease: 'none',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
      },
    });

    const onMouseMove = (e) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;

      if (glowRef.current) {
        gsap.to(glowRef.current, {
          x: e.clientX,
          y: e.clientY,
          duration: 0.5,
          ease: 'power2.out',
        });
      }

      gsap.utils.toArray('.hero-parallax').forEach((el) => {
        const depth = Number(el.getAttribute('data-depth') || 25);
        gsap.to(el, {
          x: nx * depth,
          y: ny * depth,
          duration: 0.65,
          ease: 'power2.out',
        });
      });
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      splitHeading.revert();
      splitPara2.revert();
    };
  }, { scope: sectionRef });

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="hero h-screen relative flex flex-col items-center justify-center bg-[#4C1D95] text-white overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#6D28D9]/40 via-[#4C1D95] to-[#230B4D] pointer-events-none" />
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-[1]" />

      <div
        ref={glowRef}
        className="hidden md:block pointer-events-none fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full z-[2]"
        style={{
          background: 'radial-gradient(circle, rgba(255,255,255,0.18) 0%, rgba(216,180,254,0.08) 40%, transparent 70%)',
        }}
      />

      {ORBIT_BADGES.map((b) => (
        <div
          key={b.char}
          data-depth={b.depth}
          className={`hero-orbit-badge hero-parallax hidden md:flex absolute ${b.pos} z-10 flex-col items-center gap-1 select-none`}
        >
          <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/25 flex items-center justify-center font-grotesk font-bold text-xl text-white shadow-[0_8px_30px_rgba(0,0,0,0.2)]">
            {b.char}
          </div>
          <span className="text-[10px] tracking-[0.2em] uppercase text-white/70 font-neuehaas">
            {b.label}
          </span>
        </div>
      ))}

      <div className="hero-inner relative z-10 flex flex-col items-center justify-center px-4 perspective-1000">
        <h1 className="hero-heading text-[11vw] sm:text-[7.5vw] text-center w-[95%] md:w-[75%] mx-auto leading-none font-neuehaas tracking-wide font-semibold drop-shadow-[0_10px_30px_rgba(30,5,60,0.3)]">
          Hi, I&apos;m VIJAY SINGH
        </h1>
        <p className="para1 text-[3vw] sm:text-[1.4vw] md:text-[1.25vw] text-center mt-6 font-neuehaas tracking-[0.2em] text-white bg-[#1E0942]/55 border border-white/15 backdrop-blur-md px-5 py-2 rounded-full min-h-[1.8em]">
          {tagline}
        </p>
        <p className="para2 text-[3.4vw] sm:text-[1.8vw] text-center mt-4 font-neuehaas tracking-[0.25em] text-purple-100 overflow-hidden">
          BORN TO BE A DEVELOPER
        </p>
      </div>

      <button
        type="button"
        data-cursor="SCROLL"
        onClick={() => document.getElementById('our-expertise')?.scrollIntoView({ behavior: 'smooth' })}
        className="hero-scroll-btn absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/75 hover:text-white transition-colors"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase font-neuehaas">Scroll</span>
        <div className="w-5 h-8 rounded-full border border-white/50 flex justify-center pt-1.5">
          <div className="w-1 h-2 rounded-full bg-white animate-bounce" />
        </div>
      </button>
    </section>
  );
}
