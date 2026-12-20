import React, { useRef } from 'react';
import PageTransition from '../components/PageTransition';
import data from '../data/data.json';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function About() {
  const containerRef = useRef(null);
  const cgpaRef = useRef(null);

  const aboutInfo = data.homepage.faqData[0][0];
  const eduInfo = data.homepage.faqData[0][1];
  const skills = data.homepage.faqData[2][1];
  const aiSkills = data.homepage.faqData[3][0];

  useGSAP(() => {
    const splitTitle = SplitText.create('.about-heading', { type: 'chars,words', tag: 'span' });
    const splitBio = SplitText.create('.about-bio-scrub', { type: 'words', tag: 'span' });
    const splitQuote = SplitText.create('.about-quote-scrub', { type: 'words', tag: 'span' });

    gsap.from(splitTitle.chars, {
      y: 50,
      opacity: 0,
      stagger: 0.035,
      duration: 0.8,
      ease: 'power3.out',
    });

    // Scroll-scrubbed word-by-word illumination on Bio
    gsap.fromTo(
      splitBio.words,
      { opacity: 0.22, y: 8 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.05,
        ease: 'none',
        scrollTrigger: {
          trigger: '.about-bio-scrub',
          start: 'top 85%',
          end: 'top 35%',
          scrub: 0.8,
        },
      }
    );

    gsap.from('.about-card', {
      opacity: 0,
      y: 45,
      stagger: 0.14,
      duration: 0.85,
      ease: 'power3.out',
      clearProps: 'transform',
      scrollTrigger: {
        trigger: '.about-cards-grid',
        start: 'top 82%',
      },
    });

    const counter = { val: 0 };
    gsap.to(counter, {
      val: 8.55,
      duration: 1.5,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.about-cards-grid',
        start: 'top 82%',
        once: true,
      },
      onUpdate: () => {
        if (cgpaRef.current) {
          cgpaRef.current.textContent = counter.val.toFixed(2);
        }
      },
    });

    gsap.to('.about-marquee-text', {
      xPercent: -22,
      ease: 'none',
      scrollTrigger: {
        trigger: '.about-marquee-text',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1,
      },
    });

    gsap.fromTo(
      splitQuote.words,
      { opacity: 0.2 },
      {
        opacity: 1,
        stagger: 0.06,
        ease: 'none',
        scrollTrigger: {
          trigger: '.about-quote-box',
          start: 'top 82%',
          end: 'top 40%',
          scrub: 0.8,
        },
      }
    );

    return () => {
      splitTitle.revert();
      splitBio.revert();
      splitQuote.revert();
    };
  }, { scope: containerRef });

  return (
    <PageTransition>
      <section ref={containerRef} className="min-h-screen pt-40 px-6 sm:px-16 lg:px-28 pb-24 bg-[#0a0a0a] text-white overflow-hidden">
        <div className="max-w-5xl mx-auto">
          <div className="perspective-1000">
            <h1 className="about-heading text-5xl sm:text-6xl md:text-8xl font-neuehaas mb-12 font-bold tracking-tighter">
              About Me
            </h1>
          </div>

          <div className="space-y-6 mb-16 text-xl sm:text-2xl md:text-3xl text-white leading-relaxed font-neuehaas">
            <p className="about-bio-scrub">{aboutInfo.description}</p>
          </div>

          <div className="about-cards-grid grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="about-card bg-[#4C1D95] p-8 rounded-3xl flex flex-col justify-between">
              <span className="text-xs font-mono uppercase tracking-widest text-white/80">BCA CGPA</span>
              <div className="mt-4 flex items-baseline gap-1">
                <span ref={cgpaRef} className="text-5xl font-bold font-neuehaas tabular-nums">0.00</span>
                <span className="text-lg text-white/70">/10</span>
              </div>
            </div>

            <div className="about-card bg-[#1a1a1a] p-8 rounded-3xl border border-white/5 md:col-span-2 hover:border-[#903ED6]/40 transition-colors">
              <h2 className="text-2xl font-bold mb-3 font-neuehaas">{eduInfo.heading}</h2>
              <p className="text-gray-400 leading-relaxed font-neuehaas">{eduInfo.description}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            <div className="about-card bg-[#1a1a1a] p-8 rounded-3xl border border-white/5 hover:border-[#903ED6]/40 transition-colors">
              <h2 className="text-2xl font-bold mb-4 font-neuehaas">{skills.heading}</h2>
              <p className="text-gray-400 leading-relaxed font-neuehaas">{skills.description}</p>
            </div>

            <div className="about-card bg-[#1a1a1a] p-8 rounded-3xl border border-white/5 hover:border-[#903ED6]/40 transition-colors">
              <h2 className="text-2xl font-bold mb-4 font-neuehaas">{aiSkills.heading}</h2>
              <p className="text-gray-400 leading-relaxed font-neuehaas">{aiSkills.description}</p>
            </div>
          </div>

          <div className="about-marquee-text whitespace-nowrap text-5xl sm:text-7xl font-grotesk font-bold text-white/[0.05] select-none pointer-events-none mb-8">
            FULL-STACK MERN • GENERATIVE AI • SYSTEM DESIGN •
          </div>

          <div className="about-quote-box rounded-3xl bg-[#4C1D95] p-8 sm:p-12">
            <p className="text-xs font-mono uppercase tracking-[0.25em] text-white/75 mb-3">
              // What Drives Me
            </p>
            <p className="about-quote-scrub text-2xl sm:text-4xl font-neuehaas font-semibold leading-snug text-white">
              Turning complex backend logic, vector retrieval, and LLM agents into fast, fluid full-stack web experiences people love to use.
            </p>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
