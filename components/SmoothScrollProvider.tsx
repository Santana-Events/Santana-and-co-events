'use client';

import { useEffect } from 'react';

interface SmoothScrollProviderProps {
  children: React.ReactNode;
}

// Performance decision: ScrollSmoother with normalizeScroll:true intercepts
// every native scroll event and re-dispatches it through JS, fighting the
// browser's compositor thread. This is the primary source of scroll jank.
//
// Replacement strategy:
// - Native scroll — the browser compositor handles it at 120fps on supported
//   hardware with zero JS involvement
// - scroll-behavior: smooth for anchor navigation (CSS, zero JS cost)
// - GSAP ScrollTrigger still works perfectly against the native scroll position
// - Magnetic buttons and anchor-click handling preserved
// - Reduced-motion respected
export default function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let timer: ReturnType<typeof setTimeout>;

    const init = async () => {
      try {
        const gsapModule = await import('gsap');
        const gsap = gsapModule.default;
        const { ScrollTrigger } = await import('gsap/ScrollTrigger');

        gsap.registerPlugin(ScrollTrigger);

        // Smooth anchor scrolling — native scrollIntoView is compositor-driven
        const handleAnchorClick = (e: MouseEvent) => {
          const target = e.target as HTMLElement;
          const anchor = target.closest('a[href^="#"]') as HTMLAnchorElement | null;
          if (!anchor) return;

          const href = anchor.getAttribute('href');
          if (!href || href === '#') return;

          const targetEl = document.querySelector(href);
          if (!targetEl) return;

          e.preventDefault();
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        };

        document.addEventListener('click', handleAnchorClick);

        // Magnetic button effect (desktop only)
        const initMagneticButtons = () => {
          if (!window.matchMedia('(hover: hover)').matches) return;
          if (prefersReducedMotion) return;

          const magneticEls = document.querySelectorAll<HTMLElement>('.btn--primary, .btn--gold, .nav-link--cta');
          magneticEls.forEach(el => {
            const onMove = (e: MouseEvent) => {
              const rect = el.getBoundingClientRect();
              const x = e.clientX - rect.left - rect.width / 2;
              const y = e.clientY - rect.top - rect.height / 2;
              gsap.to(el, { x: x * 0.3, y: y * 0.3, duration: 0.3, ease: 'power2.out' });
            };
            const onLeave = () => {
              gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: 'back.out(3)' });
            };
            el.addEventListener('mousemove', onMove);
            el.addEventListener('mouseleave', onLeave);
          });
        };

        // Delay magnetic buttons to avoid blocking initial render/paint
        timer = setTimeout(initMagneticButtons, 800);

        // Refresh ScrollTrigger on resize — debounced to avoid thrashing
        let resizeTimer: ReturnType<typeof setTimeout>;
        const handleResize = () => {
          clearTimeout(resizeTimer);
          resizeTimer = setTimeout(() => ScrollTrigger.refresh(), 250);
        };
        window.addEventListener('resize', handleResize);

        return () => {
          document.removeEventListener('click', handleAnchorClick);
          window.removeEventListener('resize', handleResize);
        };
      } catch (err) {
        console.warn('SmoothScrollProvider: failed to initialize GSAP', err);
      }
    };

    init();

    return () => {
      clearTimeout(timer);
    };
  }, []);

  // Render children directly — no wrapper divs needed without ScrollSmoother.
  // The #smooth-wrapper / #smooth-content pattern required position:fixed on the
  // wrapper which forces the browser to composite the entire page on every scroll
  // frame, destroying scroll performance. With native scroll, the browser's
  // compositor handles everything off the main thread.
  return <>{children}</>;
}
