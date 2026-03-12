'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      // Scale the bar from left as you scroll — same as before, compositor-only.
      gsap.to(bar, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          start: 0,
          end: 'max',
          scrub: 0.3,
        },
      });

      if (!prefersReducedMotion) {
        // Gradient color-shift as you scroll: gold (0%) -> rose (50%) -> plum (100%).
        // We change the --progress-gradient CSS custom property so only the CSS
        // repaints the gradient, not a layout property.
        // Because background-image can't be tweened natively by GSAP, we update
        // a progress variable and recompute the gradient inline in onUpdate.
        const progress = { val: 0 };
        ScrollTrigger.create({
          start: 0,
          end: 'max',
          onUpdate: (self) => {
            const p = self.progress; // 0 → 1
            // Interpolate the gradient stop position to create a colour "wash"
            // effect: at p=0, fully gold; at p=0.5, gold→rose; at p=1, gold→rose→plum
            const roseStop = Math.round(30 + p * 40); // 30% → 70%
            const plumStop = Math.round(60 + p * 40); // 60% → 100%

            // At low scroll: mostly gold. Mid: gold+rose. End: gold+rose+plum.
            bar.style.backgroundImage = `linear-gradient(
              90deg,
              var(--gold-400) 0%,
              var(--rose-500) ${roseStop}%,
              var(--plum-400) ${plumStop}%
            )`;
          },
        });
        void progress; // suppress unused variable
      }
    });

    return () => ctx.revert();
  }, []);

  return <div ref={barRef} className="scroll-progress" aria-hidden="true" />;
}
