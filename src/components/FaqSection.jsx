import React, { useState, useRef, useEffect } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import data from '../data/data.json';

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function FaqSection() {
  const sectionRef = useRef(null);
  const faqData = data.homepage.faqData;
  const [openIndex, setOpenIndex] = useState(null);
  const faqRefs = useRef([]);
  const togglerRefs = useRef([]);

  useGSAP(() => {
    const splitTitle = SplitText.create('.faq-title', { type: 'chars,words' });
    const splitSub = SplitText.create('.faq-scrub-text', { type: 'words' });

    gsap.from(splitTitle.chars, {
      y: 70,
      rotateX: -75,
      opacity: 0,
      stagger: 0.03,
      duration: 0.85,
      ease: 'expo.out',
      transformOrigin: '50% 100%',
      scrollTrigger: {
        trigger: '.faq-header',
        start: 'top 82%',
      },
    });

    gsap.fromTo(
      splitSub.words,
      { opacity: 0.22, y: 10 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.08,
        ease: 'none',
        scrollTrigger: {
          trigger: '.faq-header',
          start: 'top 85%',
          end: 'top 42%',
          scrub: 0.8,
        },
      }
    );

    gsap.to('.faq-watermark', {
      xPercent: -20,
      ease: 'none',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1,
      },
    });

    gsap.from('.faq-item-reveal', {
      y: 35,
      opacity: 0,
      stagger: 0.08,
      duration: 0.75,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.faq-container',
        start: 'top 82%',
      },
    });

    return () => {
      splitTitle.revert();
      splitSub.revert();
    };
  }, { scope: sectionRef });

  useEffect(() => {
    faqRefs.current.forEach((faq, i) => {
      if (!faq) return;
      const isOpen = openIndex === i;

      gsap.to(faq, {
        height: isOpen ? 'auto' : 80,
        borderColor: isOpen ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.12)',
        backgroundColor: isOpen ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.03)',
        duration: 0.35,
        ease: 'power2.inOut',
      });

      if (togglerRefs.current[i]) {
        gsap.to(togglerRefs.current[i], {
          rotate: isOpen ? 90 : 0,
          opacity: isOpen ? 0 : 1,
          transformOrigin: 'center',
          duration: 0.3,
          ease: 'power2.inOut',
        });
      }
    });
  }, [openIndex]);

  const toggleFaq = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section ref={sectionRef} className="relative bg-[#4C1D95] text-white faq px-6 sm:px-10 py-16 sm:py-24 z-20 overflow-hidden">
      <div className="faq-watermark pointer-events-none select-none whitespace-nowrap text-[14vw] font-grotesk font-bold text-white/[0.06] leading-none mb-2">
        MONGODB • EXPRESS • REACT • NODE • GEN-AI •
      </div>

      <div className="container mx-auto relative z-10">
        <div className="faq-header flex sm:flex-row flex-col gap-8 justify-between px-2 sm:px-4 py-10 perspective-1000">
          <h1 className="faq-title flex flex-col">
            <span className="sm:text-5xl text-[10vw] leading-none font-bold text-white font-neuehaas">More</span>
            <span className="italic sm:text-5xl text-[10vw] leading-none text-white font-neuehaas">About Me</span>
          </h1>
          <p className="faq-scrub-text sm:text-2xl text-[5vw] text-white font-medium font-neuehaas max-w-md" id="faq">
            Learn more about my education, projects, and skills as a developer.
          </p>
        </div>

        <div className="faq-container flex sm:flex-row flex-col gap-4 sm:gap-[0.8vw] flex-wrap">
          {faqData.map((column, colIdx) => (
            <div key={colIdx} className="space-y-4 sm:space-y-[0.8vw] flex-shrink-0 sm:w-[49.3%] w-full">
              {column.map((f, i) => {
                const globalIndex = colIdx * 100 + i;
                const isOpen = openIndex === globalIndex;
                return (
                  <div
                    key={globalIndex}
                    ref={(el) => {
                      faqRefs.current[globalIndex] = el;
                    }}
                    onClick={() => toggleFaq(globalIndex)}
                    data-cursor={isOpen ? 'CLOSE' : 'READ'}
                    className="faq-item-reveal question w-full rounded-xl px-6 sm:px-8 pb-7 flex flex-col gap-3 overflow-hidden cursor-pointer border border-white/15 backdrop-blur-sm transition-shadow hover:shadow-[0_12px_35px_rgba(0,0,0,0.18)]"
                    style={{ height: '80px' }}
                  >
                    <div className="h-20 flex-shrink-0 flex justify-between items-center gap-4">
                      <h5 className="text-lg sm:text-xl font-bold font-neuehaas tracking-wider leading-none text-white">
                        {f.heading}
                      </h5>
                      <svg className="toggler shrink-0" width="14" height="14" viewBox="0 0 12 12" fill="none">
                        <path d="M11.5 6c0 .5523-.4477 1-1 1H1.5c-.5523 0-1-.4477-1-1s.4477-1 1-1h9c.5523 0 1 .4477 1 1z" fill="#F4F8FC" />
                        <path
                          ref={(el) => {
                            togglerRefs.current[globalIndex] = el;
                          }}
                          d="M6 11.5c-.5523 0-1-.4477-1-1V1.5c0-.5523.4477-1 1-1s1 .4477 1 1v9c0 .5523-.4477 1-1 1z"
                          fill="#F4F8FC"
                        />
                      </svg>
                    </div>
                    <p className="text-white/85 text-base sm:text-lg font-neuehaas leading-relaxed">
                      {f.description}
                    </p>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
