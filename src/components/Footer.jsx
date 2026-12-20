import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Link } from 'react-router-dom';

export default function Footer() {
  const container = useRef(null);

  useGSAP(() => {
    gsap.to('.circle-svg', {
      rotate: 360,
      transformOrigin: '50% 50%',
      duration: 5,
      ease: 'none',
      repeat: -1,
    });

    const marquee = gsap.to('.follow__parts', {
      xPercent: -100,
      repeat: -1,
      duration: 20,
      ease: 'linear',
    });

    let currentScroll = window.scrollY;
    let resetTimer;
    const onScroll = () => {
      const goingDown = window.scrollY >= currentScroll;
      currentScroll = window.scrollY;

      gsap.to(marquee, { timeScale: goingDown ? 1.6 : -1.6, duration: 0.25, overwrite: true });
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        gsap.to(marquee, { timeScale: goingDown ? 1 : -1, duration: 0.45 });
      }, 150);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      clearTimeout(resetTimer);
      window.removeEventListener('scroll', onScroll);
    };
  }, { scope: container });

  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section
      ref={container}
      className="relative w-full h-screen"
      style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}
    >
      <footer className="fixed bottom-0 bg-[#050505] left-0 text-white footer w-screen h-screen flex flex-col justify-between">
        <div className="w-full h-[38%] sm:h-[33%] flex sm:flex-row flex-col sm:px-12 px-6">
          <div className="logo sm:w-1/2 w-full h-full py-8 flex justify-start items-center">
            <h2 className="sm:text-5xl text-3xl font-glacial tracking-wider">
              VIJAY<span className="text-purple-400">.</span>
            </h2>
          </div>
          <hr className="opacity-30 sm:hidden" />
          <div className="links sm:w-1/2 w-full h-full flex">
            <div className="w-1/2 sm:w-[33%] h-full flex flex-col justify-start sm:justify-center py-6 sm:items-end sm:text-xl text-base font-neuehaas font-semibold tracking-wider gap-1">
              <h1 className="mb-3 opacity-50">Navigate</h1>
              <Link to="/" className="on-hover-animation relative">Home</Link>
              <Link to="/about" className="on-hover-animation relative">About Me</Link>
              <Link to="/#our-expertise" className="on-hover-animation relative">Skills</Link>
            </div>
            <div className="w-1/2 sm:w-[33%] h-full flex flex-col justify-start sm:justify-center py-6 sm:items-end sm:text-xl text-base font-neuehaas font-semibold tracking-wider gap-1">
              <h1 className="mb-3 opacity-50">Work</h1>
              <Link to="/projects" className="on-hover-animation relative">Projects</Link>
              <Link to="/contact" className="on-hover-animation relative">Contact</Link>
            </div>
            <div className="w-[33%] h-full hidden sm:flex flex-col justify-start sm:justify-center py-6 sm:items-end sm:text-xl text-base font-neuehaas font-semibold tracking-wider gap-1">
              <h1 className="mb-3 opacity-50">Socials</h1>
              <a href="https://github.com/vijaydobal23-bca" target="_blank" rel="noreferrer" className="on-hover-animation relative">GitHub</a>
              <a href="https://linkedin.com/in/vijay-singh-dobal" target="_blank" rel="noreferrer" className="on-hover-animation relative">LinkedIn</a>
              <a href="https://leetcode.com/u/YBAdWOdeg4/" target="_blank" rel="noreferrer" className="on-hover-animation relative">LeetCode</a>
            </div>
          </div>
        </div>

        <hr className="w-[94%] mx-auto opacity-30" />

        <div className="w-full h-[42%] sm:h-[48%] flex items-center overflow-hidden">
          <div className="follow w-full overflow-hidden flex flex-nowrap sm:gap-16 gap-8">
            {[1, 2, 3].map((item) => (
              <div key={item} className="follow__parts w-fit whitespace-nowrap flex items-center sm:gap-16 gap-8 py-5 shrink-0">
                <h1 className="text-white sm:text-[220px] text-[120px] leading-none font-neuehaas font-bold tracking-wide">
                  LET&apos;S MAKE YOUR VISION INTO REALITY
                </h1>
                <span className="bg-white sm:w-[11rem] sm:h-[11rem] w-[7rem] h-[7rem] flex items-center justify-center rounded-full sm:p-4 p-2 shrink-0">
                  <svg className="circle-svg sm:w-[8.5rem] w-[5.5rem]" viewBox="0 0 120 120" fill="none">
                    <circle cx="60" cy="60" r="50" stroke="#050505" strokeWidth="2" strokeDasharray="8 8" />
                    <path d="M60 18L68 52L102 60L68 68L60 102L52 68L18 60L52 52L60 18Z" fill="#5B21B6" />
                    <circle cx="60" cy="60" r="8" fill="#050505" />
                  </svg>
                </span>
              </div>
            ))}
          </div>
        </div>

        <hr className="w-[94%] mx-auto opacity-30" />

        <div className="w-full h-[18%] sm:h-[19%] bg-[#050505] flex sm:flex-row flex-col sm:items-center justify-center gap-4 sm:justify-between sm:px-12 px-6">
          <h1 className="font-neuehaas tracking-wider opacity-50 font-bold text-sm sm:text-base">
            Copyright © {new Date().getFullYear()} Vijay Singh Dobal. All rights reserved.
          </h1>
          <a
            onClick={scrollToTop}
            href="#hero"
            data-cursor="TOP"
            className="font-neuehaas text-lg sm:text-2xl tracking-wide font-bold hover:text-purple-400 transition-colors"
          >
            Back to top ↑
          </a>
        </div>
      </footer>
    </section>
  );
}
