import React from 'react';
import Hero from '../components/Hero';
import ScrollTextShowcase from '../components/ScrollTextShowcase';
import CardsSection from '../components/CardsSection';
import HorizontalScrollSection from '../components/HorizontalScrollSection';
import FaqSection from '../components/FaqSection';
import PageTransition from '../components/PageTransition';

export default function Home() {
  return (
    <PageTransition>
      <Hero />
      <ScrollTextShowcase
        id="about"
        bgClass="bg-gradient-to-b from-[#4C1D95] via-[#2E1065] to-[#4C1D95]"
        firstMessage="TURN RAW IDEAS INTO CODE AND"
        badgeText="SCALE UP"
        badgeRotateClass="-rotate-3"
        secondMessage="your product with solid MERN Architecture"
        description="From responsive React interfaces to resilient Node.js backends, Generative AI, and DevOps — I engineer full-stack web products built to perform."
        ariaLabel="Engineering philosophy and full-stack focus"
      />
      <CardsSection />
      <ScrollTextShowcase
        id="ai-stack"
        bgClass="bg-gradient-to-b from-[#4C1D95] via-[#240B4F] to-[#4C1D95]"
        firstMessage="FROM MONGODB SCHEMAS TO"
        badgeText="AI AGENTS"
        badgeRotateClass="rotate-2"
        secondMessage="shipping fast, secure full-stack web apps"
        description="Integrating LangChain, RAG pipelines, and intelligent automation with production-grade Node.js APIs and modern React frontends."
        ariaLabel="Generative AI and full-stack capabilities"
      />
      <HorizontalScrollSection />
      <FaqSection />
    </PageTransition>
  );
}
