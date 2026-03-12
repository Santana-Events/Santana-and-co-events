'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    num: '01',
    title: 'Free Consultation',
    desc: 'We start with a conversation — your vision, your family, your budget. No pressure, just genuine listening and creative brainstorming together.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M16 4C9.373 4 4 9.373 4 16s5.373 12 12 12 12-5.373 12-12S22.627 4 16 4zm0 2a10 10 0 110 20A10 10 0 0116 6zm0 4a2 2 0 100 4 2 2 0 000-4zm-1 7v6h2v-6h-2z" fill="currentColor" />
      </svg>
    ),
  },
  {
    num: '02',
    title: 'Custom Planning',
    desc: 'We design a detailed plan tailored to you — venue selection, vendors, timeline, theme, décor. Every detail thought through so you don\'t have to stress.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M6 4h20a2 2 0 012 2v20a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2zm0 2v20h20V6H6zm3 3h14v2H9V9zm0 5h14v2H9v-2zm0 5h9v2H9v-2z" fill="currentColor" />
      </svg>
    ),
  },
  {
    num: '03',
    title: 'Flawless Execution',
    desc: 'On the day, we handle everything — vendor coordination, setup, timeline management. You enjoy your event while we work behind the scenes.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M28 8l-12 12-5-5-1.5 1.5 6.5 6.5 13.5-13.5L28 8zM16 4C9.4 4 4 9.4 4 16s5.4 12 12 12 12-5.4 12-12c0-1.5-.3-3-.8-4.3l-1.6 1.6c.3.9.4 1.8.4 2.7 0 5.5-4.5 10-10 10S6 21.5 6 16 10.5 6 16 6c1.4 0 2.7.3 3.9.8l1.5-1.5C19.8 4.5 18 4 16 4z" fill="currentColor" />
      </svg>
    ),
  },
  {
    num: '04',
    title: 'Pure Celebration',
    desc: 'The moment you\'ve been waiting for — walk into your event and feel the magic. Your only job? Make memories and enjoy every second.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M16 2l3.09 6.26L26 9.27l-5 4.87 1.18 6.88L16 17.77l-6.18 3.25L11 14.14 6 9.27l6.91-1.01L16 2z" fill="currentColor" />
      </svg>
    ),
  },
];

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Header: eyebrow clips in, title uses blur-reveal
      gsap.from('.process .section-eyebrow', {
        opacity: 0,
        y: 16,
        duration: 0.6,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.process', start: 'top 78%', fastScrollEnd: true },
      });
      gsap.from('.process .section-title', {
        y: 40,
        opacity: 0,
        filter: 'blur(6px)',
        duration: 0.9,
        ease: 'expo.out',
        clearProps: 'filter',
        scrollTrigger: { trigger: '.process', start: 'top 78%', fastScrollEnd: true },
      });
      gsap.from('.process .section-subtitle', {
        y: 20,
        opacity: 0,
        duration: 0.7,
        delay: 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.process', start: 'top 78%', fastScrollEnd: true },
      });

      // Steps: envelope-style reveals — each card scales from 0.92→1 and slides
      // from alternating x-offsets (odd=left, even=right) creating a zig-zag reading path.
      const stepEls = document.querySelectorAll<HTMLElement>('.process-step');
      stepEls.forEach((step, i) => {
        const isOdd = i % 2 === 0;

        // Card envelope: scale + directional slide (the "unsealing" motion)
        gsap.from(step, {
          x: isOdd ? -40 : 40,
          y: 30,
          opacity: 0,
          scale: 0.92,
          duration: 0.75,
          ease: 'expo.out',
          clearProps: 'scale,x,y',
          scrollTrigger: {
            trigger: '.process-timeline',
            start: 'top 82%',
            fastScrollEnd: true,
          },
          delay: i * 0.12,
        });

        // Step number stamp: elastic overshoot — 0 → 1.15 → 1 (the satisfying "stamp" feel)
        const numEl = step.querySelector('.process-step-number');
        if (numEl) {
          gsap.from(numEl, {
            scale: 0,
            opacity: 0,
            duration: 0.7,
            ease: 'elastic.out(1, 0.6)',
            clearProps: 'scale',
            scrollTrigger: {
              trigger: '.process-timeline',
              start: 'top 82%',
              fastScrollEnd: true,
            },
            delay: i * 0.12 + 0.15, // staggered 0.15s after card slides in
          });
        }

        // Title: clips up from overflow hidden — like a letter sliding out of an envelope
        const titleEl = step.querySelector('.process-title');
        if (titleEl) {
          gsap.from(titleEl, {
            y: 20,
            opacity: 0,
            duration: 0.5,
            ease: 'power3.out',
            clearProps: 'all',
            scrollTrigger: {
              trigger: '.process-timeline',
              start: 'top 82%',
              fastScrollEnd: true,
            },
            delay: i * 0.12 + 0.3,
          });
        }

        // Description: fades + slides up after the title
        const descEl = step.querySelector('.process-desc');
        if (descEl) {
          gsap.from(descEl, {
            y: 14,
            opacity: 0,
            duration: 0.5,
            ease: 'power3.out',
            clearProps: 'all',
            scrollTrigger: {
              trigger: '.process-timeline',
              start: 'top 82%',
              fastScrollEnd: true,
            },
            delay: i * 0.12 + 0.42,
          });
        }

        // Icons: rotate in with personality — direction mirrors step entrance
        const iconEl = step.querySelector('.process-icon');
        if (iconEl) {
          gsap.from(iconEl, {
            rotation: isOdd ? -20 : 20,
            opacity: 0,
            scale: 0.7,
            duration: 0.5,
            ease: 'back.out(2)',
            clearProps: 'rotation,scale',
            scrollTrigger: {
              trigger: '.process-timeline',
              start: 'top 82%',
              fastScrollEnd: true,
            },
            delay: i * 0.12 + 0.35,
          });
        }
      });

      // Connector lines: gold stroke-draw from left → right via scaleX.
      // Fires after each step has animated in, like ink drawing between steps.
      const connectors = document.querySelectorAll<HTMLElement>('.process-connector');
      connectors.forEach((connector, i) => {
        gsap.from(connector, {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 0.9,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: '.process-timeline',
            start: 'top 80%',
            fastScrollEnd: true,
          },
          delay: i * 0.15 + 0.3, // fires after each step animates in
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="process" id="process" ref={sectionRef} aria-label="How it works">
      <div className="container">
        <div className="section-header section-header--centered">
          <div className="section-eyebrow">
            <span className="eyebrow-dot" />
            <span>How It Works</span>
          </div>
          <h2 className="section-title">
            From dream to<br /><em>reality</em>, together.
          </h2>
          <p className="section-subtitle">
            Four simple steps from your first call to the moment you walk into your perfect event.
          </p>
        </div>

        <div className="process-timeline">
          {steps.map((step, i) => (
            <div key={step.num} className="process-step" data-step={i + 1}>
              {/* process-card is the "envelope" wrapper — gold-top-edge like a sealed envelope */}
              <div className="process-card">
                <div className="process-step-number">
                  <span>{step.num}</span>
                </div>
                <div className="process-step-content">
                  <div className="process-icon">{step.icon}</div>
                  <h3 className="process-title">{step.title}</h3>
                  <p className="process-desc">{step.desc}</p>
                </div>
              </div>
              {i < steps.length - 1 && <div className="process-connector" aria-hidden="true" />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
