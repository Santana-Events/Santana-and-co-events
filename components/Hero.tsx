'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// registerPlugin is idempotent but calling it at module scope in every
// component causes the registration guard to run on every import. GSAP
// tracks registered plugins globally — this call is a no-op if ScrollTrigger
// was already registered by another component, but it still executes JS.
// The SmoothScrollProvider registers ScrollTrigger first; these calls serve
// as a safety net in case a component is ever rendered standalone.
gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Activate scroll indicator CSS animation (paused by default in CSS)
    const indicator = scrollIndicatorRef.current;
    if (indicator && !prefersReducedMotion) {
      indicator.classList.add('is-visible');

      // Hide indicator once user has scrolled — clean up its animation entirely
      const indicatorObserver = new IntersectionObserver(
        ([entry]) => {
          indicator.classList.toggle('is-visible', entry.isIntersecting);
        },
        { threshold: 0.1 }
      );
      indicatorObserver.observe(indicator);
    }

    if (prefersReducedMotion) return;

    let crossfadeCleanup: (() => void) | undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.2 });

      // Eyebrow: horizontal lines grow from center outward, text fades in after.
      // The lines use scaleX so we set transform-origin to center via GSAP.
      tl.from('.eyebrow-line', {
        scaleX: 0,
        transformOrigin: 'center center',
        duration: 0.7,
        ease: 'power3.out',
        stagger: 0.1,
      });
      tl.from('.eyebrow-text', {
        opacity: 0,
        letterSpacing: '0.4em',
        duration: 0.6,
        ease: 'power3.out',
      }, '-=0.3');

      // Title lines — editorial weight + blur + letter-spacing reveal.
      // Each line enters thin (weight 300), spread (letterSpacing 0.15em), and blurred,
      // then collapses to its final weight/tracking as it settles into place.
      // The y offset (40%) is smaller than the old wipe (105%) because the blur and
      // letter-spacing collapse already provide strong motion cues — a full wipe would
      // be redundant. clearProps frees filter/letterSpacing from the GPU after entry.
      tl.from('.hero-title-line', {
        fontWeight: 300,
        letterSpacing: '0.15em',
        opacity: 0,
        y: '40%',
        filter: 'blur(6px)',
        duration: 1.2,
        ease: 'expo.out',
        stagger: 0.15,
        clearProps: 'filter,letterSpacing,fontWeight',
      }, '-=0.4');

      // Subtitle: blur-in effect — starts blurred and offset, clears as it settles.
      // filter:blur is GPU-composited on modern browsers, safe to animate.
      tl.from('.hero-subtitle', {
        y: 20,
        opacity: 0,
        filter: 'blur(8px)',
        duration: 1,
        ease: 'power3.out',
        clearProps: 'filter',
      }, '-=0.5');

      // CTA buttons: scale from 0.85 with spring overshoot — more satisfying than y-slide.
      tl.from('.hero-actions .btn', {
        scale: 0.82,
        opacity: 0,
        duration: 0.7,
        ease: 'back.out(2.2)', // spring overshoot
        stagger: 0.12,
        clearProps: 'scale',
      }, '-=0.5');

      // Stats: slide up with blur clearing — layered motion (opacity faster than blur).
      tl.from('.hero-stat, .hero-stat-divider', {
        y: 28,
        opacity: 0,
        filter: 'blur(4px)',
        duration: 0.7,
        ease: 'power3.out',
        stagger: 0.07,
        clearProps: 'filter',
      }, '-=0.35');

      // Hero parallax — scrub:true ties movement directly to scroll position.
      // scrub:1 adds a small lerp lag for feel while keeping work minimal.
      gsap.to('.hero-img--1', {
        yPercent: 25,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
          fastScrollEnd: true,
        },
      });

      // Silhouette curtain reveal — left and right noir panels part laterally
      // as the user scrolls, progressively unveiling the full hero image behind them.
      // scrub:1.5 gives a slightly laggy, heavy-curtain organic feel.
      // GPU-composited xPercent (transform) keeps this scrub at 60fps.
      // The panels start covering ~52% each (with 4% center overlap) and translate
      // fully offscreen — left goes -100%, right goes +100%.
      // Pin the hero while the silhouette curtains open.
      // The hero stays fixed for 60vh of scroll distance — enough for a
      // satisfying reveal without feeling sluggish. Once the curtains are
      // fully parted, the pin releases and normal scrolling resumes.
      const silhouetteTl = gsap.timeline({
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: '+=60%', // 60% of viewport height of extra scroll
          pin: true,
          scrub: 0.5,
          pinSpacing: true,
        },
      });

      silhouetteTl.to('.hero-silhouette--left', {
        xPercent: -105,
        ease: 'power2.inOut',
      }, 0);

      silhouetteTl.to('.hero-silhouette--right', {
        xPercent: 105,
        ease: 'power2.inOut',
      }, 0);

      // Hero background: blur-to-sharp on load — starts blurred, sharpens as title reveals.
      // filter:blur on background images is GPU-composited; clearing it after is free.
      gsap.from('.hero-bg', {
        filter: 'blur(16px)',
        scale: 1.06,
        duration: 1.6,
        delay: 0.1,
        ease: 'power3.out',
        clearProps: 'filter,scale',
      });

      // Hero image crossfade — CSS opacity transitions remain compositor-only.
      // No GSAP tweens per frame — the interval just flips inline style.
      let heroImgIndex = 0;
      const heroImgs = document.querySelectorAll<HTMLElement>('.hero-img');
      if (heroImgs.length > 1) {
        const crossfadeInterval = setInterval(() => {
          heroImgIndex = (heroImgIndex + 1) % heroImgs.length;
          heroImgs.forEach((img, i) => {
            img.style.opacity = i === heroImgIndex ? '1' : '0';
          });
        }, 5000);

        crossfadeCleanup = () => clearInterval(crossfadeInterval);
      }

      // Animated stat counters — count up with slight overshoot then settle.
      // We overshoot by ~8% then ease back, creating a satisfying "bounce to target" feel.
      const statNumbers = document.querySelectorAll<HTMLElement>('.stat-number');
      statNumbers.forEach(stat => {
        const target = parseInt(stat.dataset.count || '0');
        const overshoot = Math.round(target * 1.08);
        // Phase 1: count up past the target with expo easing
        const counter = { val: 0 };
        gsap.to(counter, {
          val: overshoot,
          duration: 1.8,
          delay: 1.4,
          ease: 'expo.out',
          onUpdate() {
            stat.textContent = Math.round(counter.val).toLocaleString();
          },
          onComplete() {
            // Phase 2: snap back to true value with elastic spring
            gsap.to(counter, {
              val: target,
              duration: 0.4,
              ease: 'elastic.out(1.2, 0.5)',
              onUpdate() {
                stat.textContent = Math.round(counter.val).toLocaleString();
              },
            });
          },
        });
      });
    }, heroRef);

    return () => {
      ctx.revert();
      crossfadeCleanup?.();
    };
  }, []);

  return (
    <section className="hero" id="hero" ref={heroRef} aria-label="Hero">
      <div className="hero-bg">
        <div
          className="hero-img hero-img--1"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1519741497674-611481863552?w=1600&q=80')" }}
        />
        <div
          className="hero-img hero-img--2"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=1600&q=80')" }}
        />
        <div className="hero-gradient" />

        {/*
          Silhouette curtain panels — sit above the hero images and gradient,
          covering the full hero with a narrow gap at centre revealing the photo.
          GSAP ScrollTrigger scrubs them apart left/right as the user scrolls.
          aria-hidden so screen readers never encounter decorative elements.
        */}
        <div className="hero-silhouette hero-silhouette--left" aria-hidden="true" />
        <div className="hero-silhouette hero-silhouette--right" aria-hidden="true" />
      </div>

      <div className="hero-content">
        <div className="hero-eyebrow">
          <span className="eyebrow-line" />
          <span className="eyebrow-text">Event Planning with Heart</span>
          <span className="eyebrow-line" />
        </div>

        <h1 className="hero-title">
          <span className="hero-title-line hero-title-line--1">Every</span>
          <span className="hero-title-line hero-title-line--italic">Moment</span>
          <span className="hero-title-line hero-title-line--3">Deserves</span>
          <span className="hero-title-line hero-title-line--italic hero-title-line--accent">Magic.</span>
        </h1>

        <p className="hero-subtitle">
          From intimate birthdays to grand quinceañeras — we craft celebrations
          <br className="br-desktop" />
          that honor your family, respect your budget, and fill your heart with joy.
        </p>

        <div className="hero-actions">
          <a href="#contact" className="btn btn--primary">
            <span className="btn-text">Start Planning</span>
            <span className="btn-arrow" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M4 10h12M10 4l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </a>
          <a href="#gallery" className="btn btn--ghost">
            <span className="btn-text">See Our Work</span>
          </a>
        </div>

        <div className="hero-stats">
          <div className="hero-stat">
            <div className="hero-stat-top">
              <span className="stat-number" data-count="500">0</span>
              <span className="stat-plus">+</span>
            </div>
            <span className="stat-label">Events Planned</span>
          </div>
          <div className="hero-stat-divider" aria-hidden="true" />
          <div className="hero-stat">
            <div className="hero-stat-top">
              <span className="stat-number" data-count="12">0</span>
            </div>
            <span className="stat-label">Years of Joy</span>
          </div>
          <div className="hero-stat-divider" aria-hidden="true" />
          <div className="hero-stat">
            <div className="hero-stat-top">
              <span className="stat-number" data-count="98">0</span>
              <span className="stat-plus">%</span>
            </div>
            <span className="stat-label">Happy Families</span>
          </div>
        </div>
      </div>

      <div className="hero-scroll-indicator" ref={scrollIndicatorRef} aria-label="Scroll down">
        <div className="scroll-line" />
        <span className="scroll-text">Scroll</span>
      </div>
    </section>
  );
}
