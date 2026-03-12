'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/*
  SectionDivider — SVG ribbon bow with scroll-scrubbed untie animation.

  As the user scrolls past each divider, the bow comes to life:
  1. Gradient lines extend outward (scaleX: 0 → 1)
  2. Bow loops bloom open (scale: 0.5 → 1, slight rotation)
  3. Tails draw in via strokeDashoffset
  4. Knot pulses with a gold glow

  The entire sequence is scrubbed to scroll — no trigger-and-forget.
  scrub: 0.8 gives a slightly laggy, organic feel.
*/

export default function SectionDivider() {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Master timeline scrubbed to scroll position
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top 92%',
          end: 'bottom 40%',
          scrub: 0.8,
          fastScrollEnd: true,
        },
      });

      // Phase 1: Gradient lines extend from center outward
      tl.fromTo(
        el.querySelectorAll('.divider-line'),
        { scaleX: 0 },
        { scaleX: 1, duration: 0.3, ease: 'none', stagger: 0.05 },
        0
      );

      // Phase 2: Bow loops bloom — scale up with slight rotation
      tl.fromTo(
        el.querySelectorAll('.bow-loop'),
        { scale: 0.3, opacity: 0, transformOrigin: '120px 44px' },
        {
          scale: 1,
          opacity: 1,
          transformOrigin: '120px 44px',
          duration: 0.4,
          ease: 'power2.out',
          stagger: 0.08,
        },
        0.05
      );

      // Phase 3: Knot scales in with a pulse
      tl.fromTo(
        el.querySelector('.bow-knot'),
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 0.85, duration: 0.25, ease: 'back.out(2)' },
        0.15
      );

      // Halo ring fades in after knot
      tl.fromTo(
        el.querySelector('.bow-halo'),
        { scale: 0.5, opacity: 0 },
        { scale: 1, opacity: 0.3, duration: 0.2, ease: 'power2.out' },
        0.25
      );

      // Phase 4: Tails draw from knot outward via strokeDashoffset
      tl.fromTo(
        el.querySelectorAll('.bow-tail'),
        { strokeDashoffset: 90 },
        {
          strokeDashoffset: 0,
          duration: 0.35,
          ease: 'power2.out',
          stagger: 0.06,
        },
        0.2
      );

      // Phase 5: Inner crease lines fade in last — the finishing detail
      tl.fromTo(
        el.querySelectorAll('.bow-crease'),
        { opacity: 0 },
        { opacity: 0.35, duration: 0.15, stagger: 0.05 },
        0.4
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div className="section-divider section-divider--bow" ref={wrapRef} aria-hidden="true">
      {/* Left gradient line — separately targeted for scaleX animation */}
      <div className="divider-line divider-line--left" />

      <svg
        className="bow-svg"
        viewBox="0 0 240 90"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* LEFT LOOP */}
        <path
          className="bow-loop bow-loop--left"
          d="
            M 120 44
            C 105 10, 48 8, 36 32
            C 30 52, 72 60, 120 44
            Z
          "
          stroke="var(--gold-400)"
          strokeWidth="1.4"
          strokeLinejoin="round"
          fill="rgba(201, 168, 76, 0.07)"
        />

        {/* RIGHT LOOP */}
        <path
          className="bow-loop bow-loop--right"
          d="
            M 120 44
            C 135 10, 192 8, 204 32
            C 210 52, 168 60, 120 44
            Z
          "
          stroke="var(--gold-400)"
          strokeWidth="1.4"
          strokeLinejoin="round"
          fill="rgba(201, 168, 76, 0.07)"
        />

        {/* Halo ring */}
        <circle
          className="bow-halo"
          cx="120"
          cy="44"
          r="9"
          stroke="var(--gold-400)"
          strokeWidth="0.8"
          fill="none"
        />
        {/* Solid knot */}
        <circle
          className="bow-knot"
          cx="120"
          cy="44"
          r="5.5"
          fill="var(--gold-500)"
        />

        {/* LEFT TAIL */}
        <path
          className="bow-tail bow-tail--left"
          d="M 117 48 C 100 65, 82 74, 58 82"
          stroke="var(--gold-400)"
          strokeWidth="1.4"
          strokeLinecap="round"
          fill="none"
          strokeDasharray="90"
          strokeDashoffset="0"
        />

        {/* RIGHT TAIL */}
        <path
          className="bow-tail bow-tail--right"
          d="M 123 48 C 140 65, 158 74, 182 82"
          stroke="var(--gold-400)"
          strokeWidth="1.4"
          strokeLinecap="round"
          fill="none"
          strokeDasharray="90"
          strokeDashoffset="0"
        />

        {/* Inner crease lines */}
        <path
          className="bow-crease"
          d="M 120 44 C 98 22, 58 18, 48 34"
          stroke="var(--gold-300)"
          strokeWidth="0.7"
          strokeLinecap="round"
          fill="none"
          opacity="0"
        />
        <path
          className="bow-crease"
          d="M 120 44 C 142 22, 182 18, 192 34"
          stroke="var(--gold-300)"
          strokeWidth="0.7"
          strokeLinecap="round"
          fill="none"
          opacity="0"
        />
      </svg>

      {/* Right gradient line */}
      <div className="divider-line divider-line--right" />
    </div>
  );
}
