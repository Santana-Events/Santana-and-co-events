'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const barRef = useRef<HTMLDivElement>(null);
  const loaderRef = useRef<HTMLDivElement>(null);
  const logoTextRef = useRef<HTMLSpanElement>(null);
  const logoAccentRef = useRef<HTMLSpanElement>(null);
  const curtainTopRef = useRef<HTMLDivElement>(null);
  const curtainBottomRef = useRef<HTMLDivElement>(null);
  const [isDone, setIsDone] = useState(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const bar = barRef.current;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!bar) return;

    // Entrance: logo text clips in left-to-right (wipe reveal), then bar slides in.
    // clip-path:inset(0 100% 0 0) starts fully clipped from the right edge and
    // clears to inset(0 0% 0 0), revealing the text as a leftward wipe.
    if (!prefersReducedMotion && logoTextRef.current && logoAccentRef.current) {
      const tl = gsap.timeline();

      tl.from(logoTextRef.current, {
        clipPath: 'inset(0 100% 0 0)',
        opacity: 0,
        duration: 0.7,
        ease: 'expo.out',
        clearProps: 'clipPath',
      });
      tl.from(logoAccentRef.current, {
        clipPath: 'inset(0 100% 0 0)',
        opacity: 0,
        duration: 0.5,
        ease: 'expo.out',
        clearProps: 'clipPath',
      }, '-=0.3');
      tl.from('.loader-bar-wrap', {
        opacity: 0,
        scaleX: 0.6,
        duration: 0.4,
        ease: 'back.out(2)',
        clearProps: 'scaleX',
      }, '-=0.1');
    }

    let progress = 0;
    let dismissed = false;

    const interval = setInterval(() => {
      progress += Math.random() * 20 + 5;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        bar.style.width = '100%';

        if (!dismissed) {
          dismissed = true;
          setTimeout(() => {
            // Exit: theatrical curtain split.
            // 1. Logo + bar fade out simultaneously (0.3s) — content disappears
            //    before the curtains move so there's no clash of elements.
            // 2. Curtain panels split: top shoots to -100% (up), bottom to +100%
            //    (down), revealing the site beneath like a stage curtain opening.
            //    expo.inOut gives the first 50% a slow wind-up and the second 50%
            //    a fast snap — feels theatrical and weighted, not mechanical.
            // 3. onComplete fires after the curtains are gone.
            if (!prefersReducedMotion && loaderRef.current && curtainTopRef.current && curtainBottomRef.current) {
              const tl = gsap.timeline({
                onComplete: () => {
                  setIsDone(true);
                  // Small buffer before calling onComplete — lets React flush
                  // the is-done class (visibility:hidden) before the parent
                  // removes the loader from the DOM entirely.
                  setTimeout(() => onCompleteRef.current(), 80);
                },
              });

              // Phase 1: fade out inner content
              tl.to(['.loader-logo', '.loader-bar-wrap'], {
                opacity: 0,
                y: -6,
                duration: 0.3,
                ease: 'power2.in',
                stagger: 0.05,
              });

              // Phase 2: curtain split — the theatrical reveal
              // Both panels move simultaneously for a clean bilateral split.
              tl.to(curtainTopRef.current, {
                yPercent: -100,
                duration: 0.85,
                ease: 'expo.inOut',
              }, '-=0.05');
              tl.to(curtainBottomRef.current, {
                yPercent: 100,
                duration: 0.85,
                ease: 'expo.inOut',
              }, '<'); // '<' means start at the same time as the previous tween

            } else {
              // Reduced motion fallback: instant dismiss
              setIsDone(true);
              setTimeout(() => onCompleteRef.current(), 300);
            }
          }, 200);
        }
      } else {
        bar.style.width = progress + '%';
      }
    }, 80);

    // Safety net — force dismiss after 3 seconds even if something stalls
    const safetyTimeout = setTimeout(() => {
      if (!dismissed) {
        dismissed = true;
        clearInterval(interval);
        setIsDone(true);
        setTimeout(() => {
          onCompleteRef.current();
        }, 600);
      }
    }, 3000);

    return () => {
      clearInterval(interval);
      clearTimeout(safetyTimeout);
    };
  }, []);

  return (
    <div
      className={`page-loader${isDone ? ' is-done' : ''}`}
      id="pageLoader"
      ref={loaderRef}
      aria-hidden="true"
    >
      {/* Curtain panels: sit above everything at z-index:2.
          The loader-inner content is z-index:3 so it renders on top of the
          curtains during loading. When the curtains split, the site beneath
          is revealed. During loading both curtains fully tile the screen. */}
      <div className="loader-curtain loader-curtain--top" ref={curtainTopRef} />
      <div className="loader-curtain loader-curtain--bottom" ref={curtainBottomRef} />

      <div className="loader-inner">
        <div className="loader-logo">
          <span className="loader-logo-text" ref={logoTextRef}>Santana &amp; Co.</span>
          <span className="loader-logo-accent" ref={logoAccentRef}>Events</span>
        </div>
        <div className="loader-bar-wrap">
          <div className="loader-bar" ref={barRef} id="loaderBar" />
        </div>
      </div>
    </div>
  );
}
