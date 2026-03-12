'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    id: 'weddings',
    num: '01',
    title: 'Weddings',
    desc: 'Your love story deserves a flawless setting. From intimate ceremonies to grand celebrations — every detail, perfectly orchestrated.',
    img: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&q=80',
  },
  {
    id: 'quinceanera',
    num: '02',
    title: 'Quinceañeras',
    desc: 'A princess deserves her moment. We craft quinceañeras that honor tradition and create memories that last a lifetime.',
    img: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=1200&q=80',
  },
  {
    id: 'birthdays',
    num: '03',
    title: 'Birthdays',
    desc: 'From 1st birthdays to 100th — every milestone deserves a party that feels as special as the person being celebrated.',
    img: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=1200&q=80',
  },
  {
    id: 'family',
    num: '04',
    title: 'Family Gatherings',
    desc: 'Reunions, holidays, and celebrations of togetherness. We handle every detail so you can focus on the people you love.',
    img: 'https://images.unsplash.com/photo-1529543544282-ea669407fca3?w=1200&q=80',
  },
  {
    id: 'corporate',
    num: '05',
    title: 'Corporate Events',
    desc: 'Professional, polished, and memorable. Company milestones and team celebrations that inspire and connect.',
    img: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80',
  },
  {
    id: 'special',
    num: '06',
    title: 'Special Occasions',
    desc: 'Baby showers, anniversaries, graduations — if it deserves a celebration, we make it shine. No occasion too big or small.',
    img: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1200&q=80',
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      // Section header: eyebrow + title animate in on scroll entry
      gsap.from('.services .section-eyebrow', {
        opacity: 0,
        x: -20,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.services', start: 'top 75%', fastScrollEnd: true },
      });
      gsap.from('.services .section-title', {
        y: 50,
        opacity: 0,
        filter: 'blur(6px)',
        duration: 0.9,
        ease: 'expo.out',
        clearProps: 'filter',
        scrollTrigger: { trigger: '.services', start: 'top 75%', fastScrollEnd: true },
      });
      gsap.from('.services .section-subtitle', {
        y: 24,
        opacity: 0,
        duration: 0.7,
        delay: 0.15,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.services', start: 'top 75%', fastScrollEnd: true },
      });

      if (prefersReducedMotion) return;

      // ─── PINNED HORIZONTAL SCROLL ───────────────────────────────────────────
      // The .services-track slides left while .services section stays pinned.
      // `end` is calculated dynamically so it adapts to any window width and
      // track width (including after resize via invalidateOnRefresh).
      const track = document.querySelector<HTMLElement>('.services-track');
      if (!track) return;

      const getScrollDistance = () => track.scrollWidth - window.innerWidth;

      // Store the main horizontal tween so individual panel triggers can
      // reference it via `containerAnimation`.
      const horizontalTween = gsap.to(track, {
        x: () => -getScrollDistance(),
        ease: 'none', // linear scrub = 1:1 scroll ratio
        scrollTrigger: {
          trigger: '.services',
          pin: true,
          scrub: 1,
          // end accounts for the full travel distance of the track
          end: () => '+=' + getScrollDistance(),
          invalidateOnRefresh: true, // recalc on resize
        },
      });

      // ─── PER-PANEL GRAYSCALE → COLOR ────────────────────────────────────────
      // Each panel image starts desaturated and reveals its color as it
      // passes through the center of the viewport (left 70% → left 30%).
      // containerAnimation wires the trigger to the horizontal scroll tween
      // so "scroll position" is interpreted in the horizontal direction.
      const panels = gsap.utils.toArray<HTMLElement>('.service-panel');

      panels.forEach((panel) => {
        const img = panel.querySelector<HTMLElement>('.service-panel-img');
        if (!img) return;

        gsap.fromTo(
          img,
          { filter: 'grayscale(100%)' },
          {
            filter: 'grayscale(0%)',
            ease: 'none',
            scrollTrigger: {
              trigger: panel,
              containerAnimation: horizontalTween,
              start: 'left 65%',
              end: 'left 25%',
              scrub: true,
            },
          }
        );

        // Subtle content reveal: description slides up as the panel enters focus
        const content = panel.querySelector<HTMLElement>('.service-panel-content');
        if (content) {
          gsap.fromTo(
            content,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: panel,
                containerAnimation: horizontalTween,
                start: 'left 55%',
                end: 'left 35%',
                scrub: false,
                toggleActions: 'play none none reverse',
              },
            }
          );
        }
      });

      // ─── PROGRESS INDICATOR ─────────────────────────────────────────────────
      // Small "x of 6" counter updates as each panel comes into view
      const counter = document.querySelector<HTMLElement>('.services-panel-counter');
      if (counter) {
        panels.forEach((panel, i) => {
          ScrollTrigger.create({
            trigger: panel,
            containerAnimation: horizontalTween,
            start: 'left 50%',
            end: 'right 50%',
            onEnter: () => {
              counter.textContent = `${String(i + 1).padStart(2, '0')} / ${String(panels.length).padStart(2, '0')}`;
            },
            onEnterBack: () => {
              counter.textContent = `${String(i + 1).padStart(2, '0')} / ${String(panels.length).padStart(2, '0')}`;
            },
          });
        });
      }
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section className="services" id="services" ref={sectionRef} aria-label="Services">
      {/* Watermark stays as decorative element above the track */}
      <div className="services-bg-text" aria-hidden="true">Celebrate</div>

      {/* Section header: inside .services but above the track.
          As the section pins and the track scrolls, the header
          is naturally above the pinned viewport area. */}
      <div className="services-header">
        <div className="container">
          <div className="section-header">
            <div className="section-eyebrow">
              <span className="eyebrow-dot" />
              <span>What We Create</span>
            </div>
            <h2 className="section-title">
              Every occasion,<br /><em>elevated.</em>
            </h2>
            <p className="section-subtitle">
              No matter the event, no matter the budget — we make it extraordinary.
            </p>
          </div>
        </div>
      </div>

      {/* The horizontal track — GSAP will translate this left on scroll */}
      <div className="services-track-wrap">
        {/* Scroll hint + panel counter */}
        <div className="services-track-meta" aria-hidden="true">
          <span className="services-scroll-hint">
            <svg width="20" height="14" viewBox="0 0 20 14" fill="none" aria-hidden="true">
              <path d="M1 7h18M13 1l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Scroll to explore
          </span>
          <span className="services-panel-counter" aria-live="polite">01 / 06</span>
        </div>

        <div className="services-track">
          {/* Left padding panel so first card isn't flush to viewport edge */}
          <div className="services-track-pad" aria-hidden="true" />

          {services.map((service) => (
            <article
              key={service.id}
              className="service-panel"
              data-service={service.id}
              aria-label={service.title}
            >
              {/* Full-bleed background image — starts grayscale, gains color via GSAP */}
              <div
                className="service-panel-img"
                style={{ backgroundImage: `url('${service.img}')` }}
                role="img"
                aria-label={`${service.title} event photo`}
              />

              {/* Gradient overlay for text legibility */}
              <div className="service-panel-overlay" aria-hidden="true" />

              {/* Large watermark number — purely decorative */}
              <div className="service-panel-number" aria-hidden="true">
                {service.num}
              </div>

              {/* Text content anchored to the bottom of the panel */}
              <div className="service-panel-content">
                <h3 className="service-panel-title">{service.title}</h3>
                <p className="service-panel-desc">{service.desc}</p>
                <span className="service-panel-link" aria-hidden="true">
                  Learn More
                  <svg width="16" height="12" viewBox="0 0 16 12" fill="none" style={{ display: 'inline-block', marginLeft: '8px', verticalAlign: 'middle' }}>
                    <path d="M1 6h14M9 1l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
              </div>
            </article>
          ))}

          {/* Right padding so last card doesn't sit flush to viewport edge */}
          <div className="services-track-pad" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
