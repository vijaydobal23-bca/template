import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function ScrollTextShowcase({
  id = "about",
  bgClass = "bg-gradient-to-b from-[#4C1D95] via-[#2E1065] to-[#4C1D95]",
  firstMessage = "TURN RAW IDEAS INTO CODE AND",
  badgeText = "SCALE UP",
  badgeRotateClass = "-rotate-3",
  secondMessage = "your product with solid MERN Architecture",
  description = "From responsive React interfaces to resilient Node.js backends, Generative AI, and DevOps — I engineer full-stack web products built to perform.",
  ariaLabel = "Engineering philosophy and full-stack focus",
}) {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      const firstMsgSplit = SplitText.create(".first-message", {
        type: "words",
      });

      const secMsgSplit = SplitText.create(".second-message", {
        type: "words",
      });

      const paragraphSplit = SplitText.create("p", {
        type: "words, lines",
        linesClass: "paragraph-line",
      });

      gsap.fromTo(
        firstMsgSplit.words,
        { color: "rgba(250, 234, 222, 0.15)" },
        {
          color: "rgba(250, 234, 222, 1)",
          ease: "power1.in",
          stagger: 0.4,
          scrollTrigger: {
            trigger: ".first-message",
            start: "top 80%",
            end: "bottom 45%",
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        secMsgSplit.words,
        { color: "rgba(250, 234, 222, 0.15)" },
        {
          color: "rgba(250, 234, 222, 1)",
          ease: "power1.in",
          stagger: 0.25,
          scrollTrigger: {
            trigger: ".second-message",
            start: "top 75%",
            end: "bottom 45%",
            scrub: 1,
          },
        }
      );

      const revealTl = gsap.timeline({
        scrollTrigger: {
          trigger: ".msg-text-scroll",
          start: "top 75%",
          end: "top 40%",
          scrub: 0.8,
        },
      });

      revealTl.fromTo(
        ".msg-text-scroll",
        { clipPath: "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)" },
        {
          duration: 1,
          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          ease: "circ.inOut",
        }
      );

      const paragraphTl = gsap.timeline({
        scrollTrigger: {
          trigger: "p",
          start: "top 85%",
        },
      });

      paragraphTl.from(paragraphSplit.words, {
        yPercent: 300,
        rotate: 3,
        ease: "power1.inOut",
        duration: 1,
        stagger: 0.01,
      });

      ScrollTrigger.refresh();

      return () => {
        firstMsgSplit.revert();
        secMsgSplit.revert();
        paragraphSplit.revert();
      };
    },
    { scope: containerRef }
  );

  return (
    <section
      id={id}
      ref={containerRef}
      className={`message-content min-h-screen w-full ${bgClass} text-[#faeade] overflow-hidden relative flex items-center justify-center`}
      aria-label={ariaLabel}
    >
      <div className="container mx-auto flex items-center justify-center py-24 md:py-32 px-4 relative">
        <div className="w-full h-full">
          <div className="msg-wrapper font-antonio flex flex-col items-center justify-center text-center gap-4 md:gap-7 text-5xl sm:text-7xl md:text-8xl lg:text-[7vw] font-bold uppercase tracking-[-0.02em] leading-[1.2]">
            <h2 className="first-message max-w-5xl text-[#faeade]/15">
              {firstMessage}
            </h2>

            <div
              className={`msg-text-scroll ${badgeRotateClass} border-[4px] border-[#2E1065] shadow-lg my-1`}
              style={{ clipPath: "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)" }}
            >
              <div className="bg-[#FF8C42] md:pb-4 pb-2 pt-1 px-6 md:px-8">
                <span className="block text-[#2E1065] leading-none">
                  {badgeText}
                </span>
              </div>
            </div>

            <h2 className="second-message max-w-5xl text-[#faeade]/15">
              {secondMessage}
            </h2>
          </div>

          <div className="flex items-center justify-center md:mt-20 mt-10">
            <div className="max-w-lg px-6 flex items-center justify-center overflow-hidden">
              <p className="text-center text-sm sm:text-base md:text-lg text-[#faeade]/80 leading-relaxed">
                {description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
