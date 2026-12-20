import React, { useMemo, useRef, useState } from 'react';
import PageTransition from '../components/PageTransition';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

const MERN_PROJECTS = [
  {
    service_type: 'MERN + Gen-AI',
    client_name: 'Zarvice AI',
    desc: 'Developed a full-stack AI assistant using React, Node.js, Express, MongoDB, LangChain, and AI Agents. Integrated Gemini and Mistral LLMs with persistent conversation history and secure email-based authentication.',
    things_did: 'React, Node.js, Express, MongoDB, LangChain, Gemini, Mistral',
    github: 'https://github.com/vijaydobal23-bca',
  },
  {
    service_type: 'Full-Stack MERN',
    client_name: 'Instagram Clone',
    desc: 'Built a full-stack social media platform using the MERN stack. Implemented JWT-based authentication, stories, posts, comments, and likes with ImageKit for cloud image storage.',
    things_did: 'MongoDB, Express.js, React.js, Node.js, JWT Auth, ImageKit',
    github: 'https://github.com/vijaydobal23-bca',
  },
  {
    service_type: 'AI + Full-Stack',
    client_name: 'Moodify AI Music App',
    desc: 'Developed an AI-powered music player that recommends songs based on detected facial emotions. Built artist dashboards and integrated emotion recognition to personalize playback.',
    things_did: 'MERN Stack, Emotion Recognition AI, Audio Player, Artist Dashboard',
    github: 'https://github.com/vijaydobal23-bca',
  },
  {
    service_type: 'Gen-AI Architecture',
    client_name: 'RAG & Agent Workflows',
    desc: 'Engineered Retrieval-Augmented Generation pipelines and stateful AI agent flows using LangChain, LangGraph, Pinecone vector databases, and structured prompt engineering.',
    things_did: 'LangChain, LangGraph, Pinecone, RAG, Prompt Engineering',
    github: 'https://github.com/vijaydobal23-bca',
  },
];

const FILTERS = ['All', 'MERN', 'Gen-AI'];

export default function Projects() {
  const containerRef = useRef(null);
  const [filter, setFilter] = useState('All');

  const projects = useMemo(() => {
    if (filter === 'All') return MERN_PROJECTS;
    return MERN_PROJECTS.filter((p) =>
      `${p.service_type} ${p.things_did}`.toLowerCase().includes(filter.toLowerCase())
    );
  }, [filter]);

  // Header & scroll-triggered manifesto text animations (run once on mount)
  useGSAP(() => {
    const splitTitle = SplitText.create('.projects-heading', { type: 'chars,words', tag: 'span' });
    const splitSub = SplitText.create('.projects-sub', { type: 'words', tag: 'span' });
    const splitManifesto = SplitText.create('.projects-manifesto', { type: 'words', tag: 'span' });

    gsap.from(splitTitle.chars, {
      y: 50,
      opacity: 0,
      stagger: 0.03,
      duration: 0.8,
      ease: 'power3.out',
    });

    gsap.from(splitSub.words, {
      y: 50,
      opacity: 0,
      stagger: 0.035,
      duration: 0.75,
      delay: 0.15,
      ease: 'power3.out',
    });

    gsap.to('.projects-scroll-banner', {
      xPercent: -25,
      ease: 'none',
      scrollTrigger: {
        trigger: '.projects-scroll-banner',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1,
      },
    });

    gsap.fromTo(
      splitManifesto.words,
      { opacity: 0.18, color: '#9ca3af' },
      {
        opacity: 1,
        color: '#ffffff',
        stagger: 0.06,
        ease: 'none',
        scrollTrigger: {
          trigger: '.projects-manifesto-wrap',
          start: 'top 80%',
          end: 'top 35%',
          scrub: 0.8,
        },
      }
    );

    return () => {
      splitTitle.revert();
      splitSub.revert();
      splitManifesto.revert();
    };
  }, { scope: containerRef });

  // Card entrance & scroll-triggered title animations when filter changes
  useGSAP(() => {
    const cards = gsap.utils.toArray('.project-card');
    cards.forEach((card, i) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 50, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.75,
          delay: i * 0.06,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: card,
            start: 'top 88%',
            once: true,
          },
        }
      );
    });
  }, { scope: containerRef, dependencies: [filter] });

  const handleSpotlight = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const glow = card.querySelector('.card-glow');
    if (glow) {
      glow.style.opacity = '1';
      glow.style.background = `radial-gradient(360px circle at ${x}px ${y}px, rgba(144,62,214,0.25), transparent 60%)`;
    }
  };

  const hideSpotlight = (e) => {
    const glow = e.currentTarget.querySelector('.card-glow');
    if (glow) glow.style.opacity = '0';
  };

  return (
    <PageTransition>
      <section ref={containerRef} className="min-h-screen pt-40 px-6 sm:px-16 lg:px-28 pb-24 bg-[#0a0a0a] text-white overflow-hidden">
        <div className="perspective-1000">
          <h1 className="projects-heading text-5xl sm:text-6xl md:text-8xl font-neuehaas mb-6 text-center font-bold tracking-tighter">
            Selected Works
          </h1>
        </div>
        <p className="projects-sub text-center text-gray-300 font-neuehaas text-base sm:text-xl max-w-2xl mx-auto mb-10">
          Full-stack MERN applications and Generative AI systems built from database schema to animated UI.
        </p>

        {/* Scroll-scrubbed kinetic marquee text */}
        <div className="projects-scroll-banner whitespace-nowrap text-5xl sm:text-7xl font-grotesk font-bold text-white/[0.05] select-none pointer-events-none mb-10">
          MONGODB • EXPRESS • REACT • NODE • LANGCHAIN • AI AGENTS • MONGODB • EXPRESS • REACT •
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-14">
          {FILTERS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              data-cursor="FILTER"
              className={`px-6 py-2 rounded-full text-xs font-mono uppercase tracking-widest border transition-all ${
                filter === item
                  ? 'bg-[#5B21B6] border-[#6D28D9] text-white shadow-[0_0_25px_rgba(91,33,182,0.5)]'
                  : 'bg-[#1a1a1a] border-white/10 text-gray-300 hover:border-white/30'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
          {projects.map((project, index) => (
            <div
              key={project.client_name}
              onMouseMove={handleSpotlight}
              onMouseLeave={hideSpotlight}
              data-cursor="VIEW"
              className="project-card relative overflow-hidden bg-[#1a1a1a] p-8 rounded-3xl hover:bg-[#222222] transition-all duration-300 border border-white/5 hover:border-[#903ED6]/50 flex flex-col justify-between group"
            >
              <div className="card-glow pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300" />

              <div className="relative z-10">
                <div className="flex justify-between items-start mb-6 gap-3">
                  <div>
                    <span className="text-xs font-mono text-purple-400">0{index + 1}</span>
                    <h2 className="text-3xl font-neuehaas font-bold mt-1">{project.client_name}</h2>
                  </div>
                  <span className="text-xs font-mono uppercase tracking-widest bg-[#903ED6]/20 text-purple-200 border border-[#903ED6]/40 px-3 py-1 rounded-full shrink-0">
                    {project.service_type}
                  </span>
                </div>
                <p className="text-gray-400 mb-6 leading-relaxed font-neuehaas">{project.desc}</p>
              </div>

              <div className="relative z-10 border-t border-white/10 pt-4 mt-auto flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <h3 className="text-xs text-gray-500 mb-2 uppercase tracking-wider font-mono">Tech Stack</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {project.things_did.split(',').map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-mono bg-white/5 border border-white/10 px-2.5 py-1 rounded-full text-gray-200"
                      >
                        {tech.trim()}
                      </span>
                    ))}
                  </div>
                </div>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="on-hover-animation relative text-sm font-neuehaas font-semibold text-purple-300 whitespace-nowrap shrink-0"
                >
                  GitHub ↗
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Scroll-triggered word-by-word illumination manifesto */}
        <div className="projects-manifesto-wrap mt-24 rounded-3xl bg-[#4C1D95] p-8 sm:p-14">
          <p className="text-xs font-mono uppercase tracking-[0.25em] text-white/75 mb-4">
            // Engineering Philosophy
          </p>
          <p className="projects-manifesto text-2xl sm:text-4xl md:text-5xl font-neuehaas font-semibold leading-tight">
            Every project combines clean MongoDB schemas, modular Express &amp; Node.js APIs, responsive React interfaces, and practical Generative AI workflows built for scale.
          </p>
        </div>
      </section>
    </PageTransition>
  );
}
