import React, { useRef, useState } from 'react';
import PageTransition from '../components/PageTransition';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import MagneticButton from '../components/MagneticButton';

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function Contact() {
  const containerRef = useRef(null);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');
  const [copied, setCopied] = useState(false);

  useGSAP(() => {
    const splitTitle = SplitText.create('.contact-heading', { type: 'chars,words', tag: 'span' });
    const splitSub = SplitText.create('.contact-sub-scrub', { type: 'words', tag: 'span' });

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.from(splitTitle.chars, {
      y: 50,
      opacity: 0,
      stagger: 0.035,
      duration: 0.75,
    })
      .from(
        splitSub.words,
        {
          y: 50,
          opacity: 0,
          stagger: 0.04,
          duration: 0.75,
        },
        '-=0.45'
      )
      .from(
        '.contact-element',
        {
          y: 50,
          opacity: 0,
          stagger: 0.1,
          duration: 0.8,
          clearProps: 'transform',
        },
        '-=0.5'
      );

    gsap.from('.contact-scroll-banner', {
      y: 50,
      opacity: 0,
      duration: 0.85,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.contact-scroll-banner',
        start: 'top 90%',
      },
    });

    gsap.to('.contact-scroll-banner', {
      xPercent: -24,
      ease: 'none',
      scrollTrigger: {
        trigger: '.contact-scroll-banner',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1,
      },
    });

    return () => {
      splitTitle.revert();
      splitSub.revert();
    };
  }, { scope: containerRef });

  const handleCopy = () => {
    navigator.clipboard?.writeText('vijaydobal23@gmail.com').catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setStatus('sending');
    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    setTimeout(() => {
      setStatus('sent');
      window.location.href = `mailto:vijaydobal23@gmail.com?subject=${subject}&body=${body}`;
    }, 500);
  };

  return (
    <PageTransition>
      <section ref={containerRef} className="min-h-screen pt-40 px-6 sm:px-16 lg:px-28 pb-24 bg-[#0a0a0a] text-white overflow-hidden">
        <div className="contact-grid flex flex-col md:flex-row gap-14 items-start">
          <div className="w-full md:w-1/2">
            <div>
              <h1 className="contact-heading text-5xl sm:text-6xl md:text-8xl font-neuehaas mb-6 font-bold tracking-tighter">
                Let&apos;s Talk.
              </h1>
            </div>
            <p className="contact-sub-scrub text-xl text-gray-300 mb-12 font-neuehaas">
              Have a project in mind or looking for a MERN Stack &amp; Gen-AI developer? Feel free to reach out.
            </p>

            <div className="space-y-6 text-lg font-neuehaas">
              <div className="contact-element flex items-center justify-between gap-4 bg-[#1a1a1a] p-5 rounded-2xl border border-white/5">
                <div>
                  <h3 className="text-gray-500 uppercase text-xs font-semibold tracking-widest mb-1">Email</h3>
                  <a href="mailto:vijaydobal23@gmail.com" className="hover:text-purple-400 transition-colors break-all">
                    vijaydobal23@gmail.com
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  data-cursor="COPY"
                  className="text-xs font-mono uppercase tracking-widest px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:border-[#6D28D9] hover:text-purple-300 transition-colors shrink-0"
                >
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              </div>
              <div className="contact-element bg-[#1a1a1a] p-5 rounded-2xl border border-white/5">
                <h3 className="text-gray-500 uppercase text-xs font-semibold tracking-widest mb-1">Phone</h3>
                <a href="tel:+917668561890" className="hover:text-purple-400 transition-colors">+91 7668561890</a>
              </div>
              <div className="contact-element bg-[#1a1a1a] p-5 rounded-2xl border border-white/5">
                <h3 className="text-gray-500 uppercase text-xs font-semibold tracking-widest mb-3">Socials</h3>
                <div className="flex flex-wrap gap-5">
                  <a href="https://linkedin.com/in/vijay-singh-dobal" target="_blank" rel="noreferrer" className="on-hover-animation relative hover:text-purple-300 transition-colors">LinkedIn ↗</a>
                  <a href="https://github.com/vijaydobal23-bca" target="_blank" rel="noreferrer" className="on-hover-animation relative hover:text-purple-300 transition-colors">GitHub ↗</a>
                  <a href="https://leetcode.com/u/YBAdWOdeg4/" target="_blank" rel="noreferrer" className="on-hover-animation relative hover:text-purple-300 transition-colors">LeetCode ↗</a>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full md:w-1/2 contact-element">
            <form onSubmit={handleSubmit} className="bg-[#1a1a1a] p-8 md:p-12 rounded-3xl border border-white/5 space-y-6">
              <div className="contact-element">
                <label htmlFor="contact-name" className="block text-sm uppercase tracking-widest text-gray-500 mb-2">Name</label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-transparent border-b border-white/20 pb-2 text-white focus:outline-none focus:border-[#6D28D9] transition-colors"
                  placeholder="John Doe"
                />
              </div>
              <div className="contact-element">
                <label htmlFor="contact-email" className="block text-sm uppercase tracking-widest text-gray-500 mb-2">Email</label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full bg-transparent border-b border-white/20 pb-2 text-white focus:outline-none focus:border-[#6D28D9] transition-colors"
                  placeholder="john@example.com"
                />
              </div>
              <div className="contact-element">
                <label htmlFor="contact-message" className="block text-sm uppercase tracking-widest text-gray-500 mb-2">Message</label>
                <textarea
                  id="contact-message"
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full bg-transparent border-b border-white/20 pb-2 text-white focus:outline-none focus:border-[#6D28D9] transition-colors resize-none h-24"
                  placeholder="Tell me about your project..."
                />
              </div>
              <div className="contact-element">
                <MagneticButton className="w-full" strength={0.12}>
                  <button
                    type="submit"
                    data-cursor="SEND"
                    disabled={status === 'sending'}
                    className="w-full bg-white text-black font-semibold py-4 rounded-xl hover:bg-[#4C1D95] hover:text-white transition-colors uppercase tracking-widest disabled:opacity-60"
                  >
                    {status === 'sending' ? 'Opening Mail...' : status === 'sent' ? 'Ready to Send ✓' : 'Send Message'}
                  </button>
                </MagneticButton>
              </div>
            </form>
          </div>
        </div>

        <div className="contact-scroll-banner whitespace-nowrap text-5xl sm:text-7xl font-grotesk font-bold text-white/[0.05] select-none pointer-events-none mt-20">
          AVAILABLE FOR INTERNSHIPS • FULL-STACK MERN • GEN-AI ROLES •
        </div>
      </section>
    </PageTransition>
  );
}
