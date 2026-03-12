'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    text: "Santana & Co. turned my daughter's quinceañera into something out of a fairy tale. They listened to everything we wanted, stayed within our budget, and delivered more than we could have ever imagined. Our family still talks about it!",
    name: 'Maria Santos',
    event: "Sofia's Quinceañera",
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
  },
  {
    text: "Planning a wedding felt overwhelming until we found Santana & Co.. They were calm, organized, and creative — and they made our wedding day absolutely perfect. Not a single detail was missed. We're forever grateful.",
    name: 'David & Ana Torres',
    event: 'Torres Wedding',
    avatar: 'https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?w=100&q=80',
  },
  {
    text: 'We hired Santana & Co. for our family reunion — 120 people across three generations. They coordinated everything beautifully and created an atmosphere that brought our whole family together. Worth every penny and more!',
    name: 'Carlos Hernandez',
    event: 'Hernandez Family Reunion',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
  },
  {
    text: "My mother's 70th birthday was more magical than I ever expected. The Santana & Co. team understood exactly what I wanted and added their own beautiful touches. My mom cried happy tears walking into that room. That says everything.",
    name: 'Jennifer Lopez',
    event: "Mom's 70th Birthday",
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
  },
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const dotsRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const isAnimatingRef = useRef(false);
  const autoplayRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const total = testimonials.length;

  const goTo = useCallback((index: number) => {
    if (isAnimatingRef.current || index === current) return;
    isAnimatingRef.current = true;

    const newIndex = (index + total) % total;

    // Crossfade the current card's content out before sliding the track
    const currentCard = trackRef.current?.children[current] as HTMLElement | null;
    const nextCard = trackRef.current?.children[newIndex] as HTMLElement | null;

    const tl = gsap.timeline({
      onComplete: () => {
        isAnimatingRef.current = false;
        setCurrent(newIndex);
      },
    });

    // Fade out current card content (quote + text)
    if (currentCard) {
      tl.to(currentCard.querySelectorAll('.testimonial-quote-mark, .testimonial-text, .testimonial-footer'), {
        opacity: 0,
        y: -12,
        duration: 0.25,
        ease: 'power2.in',
        stagger: 0.04,
      });
    }

    // Slide the track
    if (trackRef.current) {
      tl.to(trackRef.current, {
        x: `-${newIndex * 100}%`,
        duration: 0.65,
        ease: 'expo.out',
      }, '-=0.1');
    }

    // Fade in next card content — quote mark, text, footer cascade up
    if (nextCard) {
      tl.from(nextCard.querySelectorAll('.testimonial-quote-mark, .testimonial-text, .testimonial-footer'), {
        opacity: 0,
        y: 16,
        duration: 0.4,
        ease: 'power3.out',
        stagger: 0.06,
        clearProps: 'opacity,y',
      }, '-=0.35');

      // Quote mark pulse: subtle scale pop after it fades in — feels like a stamp
      const quoteMark = nextCard.querySelector('.testimonial-quote-mark');
      if (quoteMark) {
        tl.from(quoteMark, {
          scale: 1.1,
          duration: 0.4,
          ease: 'power2.out',
          clearProps: 'scale',
        }, '-=0.3');
      }
    }
  }, [current, total]);

  const startAutoplay = useCallback(() => {
    autoplayRef.current = setInterval(() => {
      goTo((current + 1) % total);
    }, 5000);
  }, [current, goTo, total]);

  const resetAutoplay = useCallback(() => {
    if (autoplayRef.current) clearInterval(autoplayRef.current);
    startAutoplay();
  }, [startAutoplay]);

  useEffect(() => {
    startAutoplay();
    return () => { if (autoplayRef.current) clearInterval(autoplayRef.current); };
  }, [startAutoplay]);

  // Keyboard navigation when testimonials is in viewport
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        if (e.key === 'ArrowLeft') { goTo(current - 1); resetAutoplay(); }
        if (e.key === 'ArrowRight') { goTo(current + 1); resetAutoplay(); }
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [current, goTo, resetAutoplay]);

  // Touch/swipe support
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let touchStartX = 0;

    const onTouchStart = (e: TouchEvent) => { touchStartX = e.touches[0].clientX; };
    const onTouchEnd = (e: TouchEvent) => {
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) {
        goTo(diff > 0 ? current + 1 : current - 1);
        resetAutoplay();
      }
    };

    track.addEventListener('touchstart', onTouchStart, { passive: true });
    track.addEventListener('touchend', onTouchEnd);
    return () => {
      track.removeEventListener('touchstart', onTouchStart);
      track.removeEventListener('touchend', onTouchEnd);
    };
  }, [current, goTo, resetAutoplay]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Header: eyebrow x-slides in, title blurs in
      gsap.from('.testimonials .section-eyebrow', {
        opacity: 0,
        y: 16,
        duration: 0.6,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.testimonials', start: 'top 78%', fastScrollEnd: true },
      });
      gsap.from('.testimonials .section-title', {
        y: 44,
        opacity: 0,
        filter: 'blur(8px)',
        duration: 1.0,
        ease: 'expo.out',
        clearProps: 'filter',
        scrollTrigger: { trigger: '.testimonials', start: 'top 78%', fastScrollEnd: true },
      });

      // Carousel enters with a gentle scale-up (feels like it's being presented)
      gsap.from('.testimonials-carousel', {
        y: 50,
        opacity: 0,
        scale: 0.97,
        duration: 1.1,
        ease: 'expo.out',
        clearProps: 'scale',
        scrollTrigger: { trigger: '.testimonials-carousel', start: 'top 87%', fastScrollEnd: true },
      });

      // Quote mark: floats in with scale + rotation — feels like it's being stamped
      gsap.from('.testimonial-quote-mark', {
        scale: 0.5,
        opacity: 0,
        rotation: -15,
        duration: 0.8,
        ease: 'back.out(2)',
        clearProps: 'rotation,scale',
        scrollTrigger: { trigger: '.testimonials-carousel', start: 'top 87%', fastScrollEnd: true },
        delay: 0.3,
      });

      // CSS watermark parallax handles the bg text — zero JS per scroll tick.
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="testimonials" id="testimonials" ref={sectionRef} aria-label="Client testimonials">
      <div className="testimonials-bg-text" aria-hidden="true">Love</div>

      <div className="container">
        <div className="section-header section-header--centered">
          <div className="section-eyebrow">
            <span className="eyebrow-dot" />
            <span>Stories of Joy</span>
          </div>
          <h2 className="section-title">
            Words from<br /><em>families we&apos;ve loved.</em>
          </h2>
        </div>

        <div
          className="testimonials-carousel"
          role="region"
          aria-label="Testimonials"
          onMouseEnter={() => { if (autoplayRef.current) clearInterval(autoplayRef.current); }}
          onMouseLeave={() => startAutoplay()}
        >
          <div className="testimonials-track" ref={trackRef} id="testimonialsTrack">
            {testimonials.map((t, i) => (
              <article key={i} className="testimonial-card" aria-label={`Testimonial from ${t.name}`}>
                <div className="testimonial-quote-mark" aria-hidden="true">&ldquo;</div>
                <blockquote className="testimonial-text">{t.text}</blockquote>
                <footer className="testimonial-footer">
                  <div
                    className="testimonial-avatar"
                    style={{ backgroundImage: `url('${t.avatar}')` }}
                    role="img"
                    aria-label={`${t.name} photo`}
                  />
                  <div className="testimonial-info">
                    <cite className="testimonial-name">{t.name}</cite>
                    <span className="testimonial-event">{t.event}</span>
                  </div>
                  <div className="testimonial-stars" aria-label="5 out of 5 stars" role="img">
                    <span aria-hidden="true">★★★★★</span>
                  </div>
                </footer>
              </article>
            ))}
          </div>

          <div className="carousel-controls">
            <button
              className="carousel-btn carousel-btn--prev"
              aria-label="Previous testimonial"
              onClick={() => { goTo(current - 1); resetAutoplay(); }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <div className="carousel-dots" ref={dotsRef} id="carouselDots" role="tablist" aria-label="Testimonial navigation">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  className={`carousel-dot${i === current ? ' is-active' : ''}`}
                  role="tab"
                  aria-label={`Go to testimonial ${i + 1}`}
                  aria-selected={i === current}
                  onClick={() => { goTo(i); resetAutoplay(); }}
                />
              ))}
            </div>

            <button
              className="carousel-btn carousel-btn--next"
              aria-label="Next testimonial"
              onClick={() => { goTo(current + 1); resetAutoplay(); }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
