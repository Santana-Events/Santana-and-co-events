'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const section = sectionRef.current;
    const badge = badgeRef.current;
    let sectionObserver: IntersectionObserver | null = null;
    let badgeObserver: IntersectionObserver | null = null;

    if (!prefersReducedMotion) {
      // Section-level observer gates floater + value-pill CSS animations.
      // When the about section leaves the viewport, all infinite CSS animations
      // pause automatically, freeing the compositor from painting them during scroll.
      if (section) {
        sectionObserver = new IntersectionObserver(
          ([entry]) => {
            section.classList.toggle('is-visible', entry.isIntersecting);
          },
          { threshold: 0.05 }
        );
        sectionObserver.observe(section);
      }

      // Badge has its own ref since it needs the .is-visible on the element itself
      if (badge) {
        badgeObserver = new IntersectionObserver(
          ([entry]) => {
            badge.classList.toggle('is-visible', entry.isIntersecting);
          },
          { threshold: 0.1 }
        );
        badgeObserver.observe(badge);
      }
    }

    if (prefersReducedMotion) return () => { sectionObserver?.disconnect(); badgeObserver?.disconnect(); };

    const ctx = gsap.context(() => {
      // Image reveal — diagonal clip-path wipe from top-left corner.
      // Diagonal wipes feel more editorial than straight bottom-up reveals.
      gsap.from('.about-img-frame', {
        clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)',
        duration: 1.3,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: '.about',
          start: 'top 72%',
          fastScrollEnd: true,
        },
        clearProps: 'clipPath',
      });

      // Inside the image, scale down slightly so it "breathes in" during reveal
      gsap.from('.about-img', {
        scale: 1.12,
        duration: 1.5,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about',
          start: 'top 72%',
          fastScrollEnd: true,
        },
        clearProps: 'scale',
      });

      // Accent border: grows out from the top-left corner with staggered delay
      gsap.from('.about-img-accent', {
        opacity: 0,
        scale: 0.88,
        duration: 1.1,
        delay: 0.35,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: '.about',
          start: 'top 72%',
          fastScrollEnd: true,
        },
      });

      // Floater: cascades in from right with a spring settle
      gsap.from('.about-floater', {
        x: 40,
        y: -16,
        opacity: 0,
        scale: 0.9,
        duration: 1,
        delay: 0.55,
        ease: 'back.out(1.8)',
        scrollTrigger: {
          trigger: '.about',
          start: 'top 70%',
          fastScrollEnd: true,
        },
        clearProps: 'scale',
      });

      // Badge: satisfying pop with overshoot — scale past 1 then settle
      gsap.from('.about-badge', {
        scale: 0,
        opacity: 0,
        duration: 0.8,
        delay: 0.85,
        ease: 'elastic.out(1.1, 0.5)',
        scrollTrigger: {
          trigger: '.about',
          start: 'top 70%',
          fastScrollEnd: true,
        },
        clearProps: 'scale',
      });

      // Content: alternating x-offset creates depth vs uniform y-slide.
      // Eyebrow and title come from right (+x), body paragraphs from left (-x),
      // values and CTA from right again — creates a weaving rhythm.
      const contentItems = [
        { el: '.about .section-eyebrow', x: 30, y: 0 },
        { el: '.about-title', x: 0, y: 32 },
        { el: '.about-body p:first-child', x: -20, y: 0 },
        { el: '.about-body p:last-child', x: -20, y: 0 },
        { el: '.about-values', x: 0, y: 24 },
        { el: '.about .btn', x: 0, y: 20 },
      ];

      contentItems.forEach(({ el, x, y }, i) => {
        gsap.from(el, {
          x,
          y,
          opacity: 0,
          filter: 'blur(4px)',
          duration: 0.85,
          delay: i * 0.08,
          ease: 'power3.out',
          clearProps: 'filter',
          scrollTrigger: {
            trigger: '.about-content',
            start: 'top 80%',
            fastScrollEnd: true,
          },
        });
      });

      // Value pills: scale-in with randomised slight rotation for organic feel
      const pills = document.querySelectorAll<HTMLElement>('.value-pill');
      pills.forEach((pill, i) => {
        const rotations = [3, -2, 2, -3]; // subtle angles, not chaotic
        gsap.from(pill, {
          scale: 0.7,
          opacity: 0,
          rotation: rotations[i % rotations.length],
          duration: 0.6,
          delay: 0.55 + i * 0.07,
          ease: 'back.out(2.4)',
          clearProps: 'rotation,scale',
          scrollTrigger: {
            trigger: '.about-values',
            start: 'top 85%',
            fastScrollEnd: true,
          },
        });
      });
    }, sectionRef);

    return () => {
      ctx.revert();
      sectionObserver?.disconnect();
      badgeObserver?.disconnect();
    };
  }, []);

  return (
    <section className="about" id="about" ref={sectionRef} aria-label="About Santana & Co. Events">
      <div className="container">
        <div className="about-grid">

          <div className="about-visual">
            <div className="about-img-frame">
              <div
                className="about-img"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=800&q=80')" }}
              />
              <div className="about-img-accent" />
            </div>
            <div className="about-badge" ref={badgeRef}>
              <div className="badge-inner">
                <span className="badge-icon">♥</span>
                <span className="badge-text">Planned with<br />Pure Love</span>
              </div>
            </div>
            <div className="about-floater">
              <div
                className="floater-img"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=400&q=80')" }}
              />
            </div>
          </div>

          <div className="about-content">
            <div className="section-eyebrow">
              <span className="eyebrow-dot" />
              <span>The Heart Behind Every Event</span>
            </div>

            <h2 className="section-title about-title">
              We are Santana &amp; Co.<br />
              <em>We make families feel</em><br />
              like royalty.
            </h2>

            <div className="about-body">
              <p>
                Every family has a story worth celebrating. We founded Santana &amp; Co. Events because we believe
                that extraordinary events shouldn&apos;t be reserved for those with unlimited budgets —
                every family deserves a celebration that takes their breath away.
              </p>
              <p>
                With over a decade of experience and 500+ events planned, our team brings your vision to life
                with meticulous attention to detail, creative ingenuity, and a genuine love for bringing
                people together. From a quinceañera for 300 guests to an intimate anniversary dinner —
                we treat every event as if it were our own family&apos;s.
              </p>
            </div>

            <div className="about-values">
              <div className="value-pill">
                <span className="value-icon">◈</span>
                <span>Budget-Conscious</span>
              </div>
              <div className="value-pill">
                <span className="value-icon">◈</span>
                <span>Family-Focused</span>
              </div>
              <div className="value-pill">
                <span className="value-icon">◈</span>
                <span>Detail-Obsessed</span>
              </div>
              <div className="value-pill">
                <span className="value-icon">◈</span>
                <span>Heart-Led</span>
              </div>
            </div>

            <a href="#contact" className="btn btn--primary">
              <span className="btn-text">Let&apos;s Chat</span>
              <span className="btn-arrow" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M4 10h12M10 4l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
