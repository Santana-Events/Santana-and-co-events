'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// 6 curated items — best variety of event types and image composition
const galleryItems = [
  {
    img: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=1400&q=80',
    label: 'Wedding',
    name: 'The Martinez Family',
  },
  {
    img: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=1400&q=80',
    label: 'Quinceañera',
    name: 'Sofia Rodriguez',
  },
  {
    img: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1400&q=80',
    label: 'Corporate',
    name: 'Luna Corp Gala',
  },
  {
    img: 'https://images.unsplash.com/photo-1529543544282-ea669407fca3?w=1400&q=80',
    label: 'Family Gathering',
    name: 'The Hernandez Reunion',
  },
  {
    img: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=1400&q=80',
    label: 'Wedding',
    name: 'The Torres Wedding',
  },
  {
    img: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=1400&q=80',
    label: 'Birthday',
    name: "Carlos's 50th",
  },
];

export default function Gallery() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      // Header animations — always run regardless of reduced motion
      gsap.from('.gallery .section-eyebrow', {
        opacity: 0,
        x: -16,
        duration: 0.6,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.gallery', start: 'top 78%', fastScrollEnd: true },
      });
      gsap.from('.gallery .section-title', {
        y: 44,
        opacity: 0,
        filter: 'blur(8px)',
        duration: 1.0,
        ease: 'expo.out',
        clearProps: 'filter',
        scrollTrigger: { trigger: '.gallery', start: 'top 78%', fastScrollEnd: true },
      });

      if (prefersReducedMotion) {
        // Fallback: just show the CTA without scroll-driven stack
        gsap.from('.gallery-cta', {
          opacity: 0,
          duration: 0.5,
          scrollTrigger: { trigger: '.gallery-cta', start: 'top 90%' },
        });
        return;
      }

      // ─── STACKED CARD DECK ───────────────────────────────────────────────────
      // All cards are absolutely stacked. The section pins for
      // (totalCards - 1) × 80vh of scroll distance. As each scroll
      // segment elapses, the front card dismisses (scale down, rotate,
      // fade up) to reveal the card beneath. The last card stays put.
      //
      // Stacking order: card[0] is on TOP (highest z-index in JSX),
      // card[5] is on BOTTOM. We dismiss from index 0 upward.

      const cards = gsap.utils.toArray<HTMLElement>('.gallery-stack-card');
      const totalCards = cards.length;
      // Each card gets 80% of a viewport height of scroll budget
      const segmentHeight = window.innerHeight * 0.8;
      const totalPinHeight = (totalCards - 1) * segmentHeight;

      // Pin the gallery section for the full stack reveal duration
      ScrollTrigger.create({
        trigger: '.gallery',
        pin: true,
        start: 'top top',
        end: () => `+=${totalPinHeight}`,
        // scrub: true is NOT set here — we want the pin to hold while
        // the individual card tweens (below) handle the scrubbing
        scrub: 1,
        anticipatePin: 1,
      });

      // Each card (except the last) gets a dismiss animation tied to
      // its own window within the pinned scroll range
      cards.forEach((card, i) => {
        if (i === totalCards - 1) return; // last card stays

        // Slight variation in dismiss direction for organic feel:
        // even cards drift left, odd cards drift right
        const xDrift = i % 2 === 0 ? -30 : 30;
        const rotateDeg = i % 2 === 0 ? -4 : 4;

        gsap.to(card, {
          scale: 0.82,
          opacity: 0,
          rotation: rotateDeg,
          x: xDrift,
          y: -80,
          ease: 'power2.inOut',
          scrollTrigger: {
            trigger: '.gallery',
            start: () => `top+=${i * segmentHeight} top`,
            end: () => `top+=${(i + 1) * segmentHeight} top`,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        // Update the active indicator dot as each card dismisses
        const dots = document.querySelectorAll<HTMLElement>('.gallery-dot');
        if (dots.length) {
          ScrollTrigger.create({
            trigger: '.gallery',
            start: () => `top+=${i * segmentHeight + segmentHeight * 0.5} top`,
            end: () => `top+=${(i + 1) * segmentHeight} top`,
            invalidateOnRefresh: true,
            onEnter: () => {
              dots.forEach((d, di) => d.classList.toggle('is-active', di === i + 1));
            },
            onLeaveBack: () => {
              dots.forEach((d, di) => d.classList.toggle('is-active', di === i));
            },
          });
        }
      });

      // CTA fades in after the pin releases
      gsap.from('.gallery-cta', {
        scale: 0.9,
        opacity: 0,
        duration: 0.7,
        ease: 'back.out(2)',
        clearProps: 'scale',
        scrollTrigger: {
          trigger: '.gallery-cta',
          start: 'top 90%',
          fastScrollEnd: true,
        },
      });
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section className="gallery" id="gallery" ref={sectionRef} aria-label="Event Gallery">
      {/* Section header: inside .container so it centers and pads properly.
          GSAP will pin the whole section, so this header stays at top of
          the pinned viewport throughout the stack reveal. */}
      <div className="gallery-header-wrap">
        <div className="container">
          <div className="section-header section-header--centered">
            <div className="section-eyebrow">
              <span className="eyebrow-dot" />
              <span>Moments We&apos;ve Made</span>
            </div>
            <h2 className="section-title">
              A glimpse into<br /><em>unforgettable</em> events.
            </h2>
          </div>
        </div>
      </div>

      {/* Card stack — all cards absolutely positioned on top of each other.
          z-index runs high→low so card[0] is on top visually. */}
      <div className="gallery-stack-wrap">
        <div className="gallery-stack" role="list" aria-label="Gallery of events">
          {galleryItems.map((item, i) => (
            <div
              key={i}
              className="gallery-stack-card"
              style={{ zIndex: galleryItems.length - i }}
              role="listitem"
            >
              <div
                className="gallery-stack-img"
                style={{ backgroundImage: `url('${item.img}')` }}
                role="img"
                aria-label={`${item.label} — ${item.name}`}
              />
              <div className="gallery-stack-overlay">
                <span className="gallery-stack-label">{item.label}</span>
                <span className="gallery-stack-name">{item.name}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Progress dots — show which card is currently on top */}
        <div className="gallery-dots" aria-hidden="true">
          {galleryItems.map((_, i) => (
            <span
              key={i}
              className={`gallery-dot${i === 0 ? ' is-active' : ''}`}
            />
          ))}
        </div>
      </div>

      <div className="gallery-cta">
        <a href="#contact" className="btn btn--primary">Plan Your Event</a>
      </div>
    </section>
  );
}
