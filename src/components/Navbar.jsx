import React, { useState, useRef, useEffect } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import MagneticButton from './MagneticButton';

export default function Navbar() {
  const container = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const tlRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useGSAP(() => {
    gsap.set('.nav-sec', { y: 35, opacity: 0, display: 'none' });

    tlRef.current = gsap
      .timeline({ paused: true })
      .to('.lines', { gap: 0, duration: 0.35, ease: 'power2.inOut' }, 0)
      .to('.line:nth-child(2)', { opacity: 0, duration: 0.25 }, 0)
      .to('.line:nth-child(1)', { width: '100%', y: 2, rotate: 45, duration: 0.35, ease: 'back.out(1.7)' }, 0)
      .to('.line:nth-child(3)', { width: '100%', y: -2, rotate: -45, duration: 0.35, ease: 'back.out(1.7)' }, 0)
      .to('.home-section', { height: 'auto', duration: 0.4, ease: 'power3.inOut' }, 0)
      .set('.nav-sec', { display: 'block' }, 0.04)
      .to('.nav-sec', { y: 0, opacity: 1, stagger: 0.08, duration: 0.38, ease: 'power3.out' }, 0.06);
  }, { scope: container });

  useEffect(() => {
    if (!tlRef.current) return;
    if (isOpen) {
      tlRef.current.play();
    } else {
      tlRef.current.reverse();
    }
  }, [isOpen]);

  const handleSkillsClick = (e) => {
    e.preventDefault();
    setIsOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById('our-expertise')?.scrollIntoView({ behavior: 'smooth' });
      }, 250);
    } else {
      document.getElementById('our-expertise')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav ref={container} className="w-full fixed top-0 left-0 z-40 py-6 sm:py-10 flex justify-between px-4 sm:px-16 lg:px-28 items-start">
      <div className="first-wrapper flex gap-4 items-start sm:mx-0 mx-auto text-white">
        <MagneticButton strength={0.28}>
          <Link
            to="/"
            data-cursor="HOME"
            className="logo sm:flex hidden blur-css hover-css cursor-pointer w-20 h-14 rounded-xl items-center justify-center font-grotesk font-bold tracking-wider text-lg"
          >
            VS<span className="text-purple-400">.</span>
          </Link>
        </MagneticButton>

        <div className="home-section w-fit overflow-hidden h-14 rounded-xl bg-[#1a1a1a7a] backdrop-blur-[20px] border border-white/10 transition-all">
          <div className="p-3 text-xl w-[calc(100vw-2rem)] max-w-[350px] sm:w-[350px] flex flex-col">
            <div
              className="w-full h-8 flex justify-between items-center cursor-pointer select-none"
              onClick={() => setIsOpen(!isOpen)}
              data-cursor={isOpen ? 'CLOSE' : 'MENU'}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') setIsOpen((prev) => !prev);
              }}
            >
              <div className="flex items-center gap-2">
                <h1 className="font-neuehaas font-semibold text-base sm:text-xl">Vijay Singh Dobal</h1>
                <div className="rect w-[6px] h-[6px] rotate-45 bg-purple-400 animate-pulse" />
              </div>
              <div className="lines cursor-pointer flex flex-col gap-[4px] w-5">
                <div className="line h-[2px] w-1/2 ml-auto bg-white rounded-full" />
                <div className="line h-[2px] w-full bg-white rounded-full" />
                <div className="line h-[2px] w-1/2 mr-auto bg-white rounded-full" />
              </div>
            </div>

            <div className="nav-sec text-3xl py-8">
              <ul className="leading-[2.8rem] font-neuehaas">
                <li>
                  <Link to="/" onClick={() => setIsOpen(false)} className="on-hover-animation relative inline">
                    Home
                  </Link>
                </li>
                <li>
                  <a href="#our-expertise" onClick={handleSkillsClick} className="on-hover-animation relative inline">
                    Skills
                  </a>
                </li>
                <li>
                  <Link to="/about" onClick={() => setIsOpen(false)} className="on-hover-animation relative inline">
                    About Me
                  </Link>
                </li>
                <li>
                  <Link to="/projects" onClick={() => setIsOpen(false)} className="on-hover-animation relative inline">
                    Projects
                  </Link>
                </li>
              </ul>
            </div>

            <div className="nav-sec socials bg-[#4343437a] px-4 py-4 rounded-xl">
              <ul className="leading-10 font-neuehaas text-lg">
                <li>
                  <a
                    href="https://github.com/vijaydobal23-bca"
                    className="on-hover-animation relative inline-block"
                    target="_blank"
                    rel="noreferrer"
                  >
                    My GitHub ↗
                  </a>
                </li>
                <li>
                  <a
                    href="https://linkedin.com/in/vijay-singh-dobal"
                    className="on-hover-animation relative inline-block"
                    target="_blank"
                    rel="noreferrer"
                  >
                    My LinkedIn ↗
                  </a>
                </li>
                <li>
                  <a
                    href="https://leetcode.com/u/YBAdWOdeg4/"
                    className="on-hover-animation relative inline-block"
                    target="_blank"
                    rel="noreferrer"
                  >
                    My LeetCode ↗
                  </a>
                </li>
              </ul>
            </div>

            <div className="info nav-sec flex justify-between items-center py-4 px-4 mt-4 bg-[#4343437a] rounded-xl font-neuehaas text-lg">
              <Link to="/contact" onClick={() => setIsOpen(false)} className="on-hover-animation relative">
                Contact Me →
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="second-wrapper sm:flex hidden gap-4 items-start text-white">
        <MagneticButton strength={0.28}>
          <Link
            to="/contact"
            onClick={() => setIsOpen(false)}
            data-cursor="CHAT"
            className="contact-us blur-css hover-css cursor-pointer h-14 flex gap-3 items-center font-neuehaas tracking-widest px-6 border border-white/10"
          >
            <span>Contact</span>
          </Link>
        </MagneticButton>
      </div>
    </nav>
  );
}
