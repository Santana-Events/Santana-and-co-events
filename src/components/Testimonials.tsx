"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLang } from "./LanguageContext";

gsap.registerPlugin(ScrollTrigger);

const TESTIMONIALS = [
  {
    quote:
      "Santana & Co. turned our wedding into something we still talk about every single day. Not just a party — a memory we'll carry forever.",
    author: "Maria & James Whittaker",
    event:  "Wedding — June 2024",
  },
  {
    quote:
      "Our daughter's quinceañera was the most beautiful night of our lives. Every detail was exactly what we dreamed of, and the team handled everything.",
    author: "Rosa Martinez",
    event:  "Quinceañera — September 2024",
  },
  {
    quote:
      "From the initial call to the last goodbye, the Santana team was professional, creative, and genuinely cared about making our event perfect.",
    author: "David Chen",
    event:  "Corporate Gala — November 2024",
  },
  {
    quote:
      "We had no idea where to start for our 25th anniversary party. Santana & Co. took our scattered ideas and built something extraordinary.",
    author: "Elena & Roberto Torres",
    event:  "Anniversary — February 2025",
  },
];

export default function Testimonials() {
  const { t } = useLang();
  const sectionRef  = useRef<HTMLElement>(null);
  const slidesRef   = useRef<HTMLDivElement>(null);
  const autoplayRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [current, setCurrent]   = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goTo = useCallback(
    (next: number) => {
      if (isAnimating) return;
      const slides = slidesRef.current?.querySelectorAll<HTMLElement>(".testimonial-slide");
      if (!slides) return;

      setIsAnimating(true);
      const currentSlide = slides[current];
      const nextSlide    = slides[next];

      // Outgoing
      gsap.to(currentSlide, {
        opacity: 0,
        y: -24,
        filter: "blur(6px)",
        duration: 0.4,
        ease: "power2.in",
        onComplete: () => {
          gsap.set(currentSlide, { display: "none" });
          gsap.set(nextSlide, { display: "block", opacity: 0, y: 24, filter: "blur(6px)" });

          // Incoming
          gsap.to(nextSlide, {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 0.65,
            ease: "power3.out",
            onComplete: () => {
              setCurrent(next);
              setIsAnimating(false);
            },
          });
        },
      });
    },
    [current, isAnimating]
  );

  const advance = useCallback(() => {
    goTo((current + 1) % TESTIMONIALS.length);
  }, [current, goTo]);

  // Autoplay
  useEffect(() => {
    autoplayRef.current = setInterval(advance, 5500);
    return () => {
      if (autoplayRef.current) clearInterval(autoplayRef.current);
    };
  }, [advance]);

  // Initial setup — hide all but first
  useEffect(() => {
    const slides = slidesRef.current?.querySelectorAll<HTMLElement>(".testimonial-slide");
    slides?.forEach((slide, i) => {
      gsap.set(slide, { display: i === 0 ? "block" : "none" });
    });
  }, []);

  // Entrance animation
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const innerEl = sectionRef.current?.querySelector<HTMLElement>(".testimonials-inner");
      if (innerEl) {
        gsap.fromTo(
          innerEl,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 72%",
            },
          }
        );
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="bg-[var(--bg-base)] overflow-hidden"
      aria-label="Testimonials"
    >
      {/* Full-width bar background */}
      <div style={{ background: "var(--bg-mid)", padding: "clamp(80px, 10vw, 120px) clamp(24px, 5vw, 80px)" }}>
          <div
            className="testimonials-inner text-center"
            style={{ opacity: 0, maxWidth: "640px", margin: "0 auto", width: "100%" }}
          >
            <p className="section-label" style={{ marginBottom: "48px" }}>{t("What our clients say", "Lo que dicen nuestros clientes")}</p>

            {/* Fixed height prevents layout shift between quotes */}
            <div ref={slidesRef} style={{ position: "relative", height: "320px" }}>
          {TESTIMONIALS.map((item, i) => (
            <div
              key={i}
              className="testimonial-slide text-center"
              style={{ position: "absolute", inset: 0 }}
              aria-hidden={i !== current}
            >
              <blockquote
                className="font-display italic text-[var(--text-primary)] leading-[1.5] mx-auto mb-10"
                style={{ fontSize: "clamp(1.4rem, 3vw, 2.2rem)", maxWidth: "640px" }}
              >
                &ldquo;{item.quote}&rdquo;
              </blockquote>

              <div className="flex flex-col items-center gap-2">
                <div style={{ width: "32px", height: "1px", background: "var(--lav-400)", opacity: 0.5, marginBottom: "8px" }} />
                <cite className="not-italic font-display text-[var(--lav-300)]" style={{ fontSize: "1rem" }}>
                  {item.author}
                </cite>
                <p className="text-[var(--text-muted)]" style={{ fontSize: "0.85rem" }}>
                  {item.event}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center mt-12" style={{ gap: "20px" }}>
          <button
            onClick={() => { if (autoplayRef.current) clearInterval(autoplayRef.current); goTo((current - 1 + TESTIMONIALS.length) % TESTIMONIALS.length); }}
            className="text-[var(--text-muted)] hover:text-[var(--lav-300)] transition-colors"
            style={{ width: "36px", height: "36px", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "50%", border: "1px solid rgba(184,169,201,0.15)" }}
            aria-label="Previous testimonial"
          >
            &#8592;
          </button>

          <div className="flex items-center" style={{ gap: "8px" }} role="tablist" aria-label="Testimonial navigation">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={i === current}
                aria-label={`Testimonial ${i + 1}`}
                onClick={() => { if (autoplayRef.current) clearInterval(autoplayRef.current); goTo(i); }}
                style={{
                  width: i === current ? "24px" : "6px",
                  height: "6px",
                  borderRadius: "100px",
                  background: i === current ? "var(--lav-400)" : "rgba(184,169,201,0.25)",
                  transition: "all 0.3s ease",
                  border: "none",
                  cursor: "pointer",
                }}
              />
            ))}
          </div>

          <button
            onClick={() => { if (autoplayRef.current) clearInterval(autoplayRef.current); advance(); }}
            className="text-[var(--text-muted)] hover:text-[var(--lav-300)] transition-colors"
            style={{ width: "36px", height: "36px", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "50%", border: "1px solid rgba(184,169,201,0.15)" }}
            aria-label="Next testimonial"
          >
            &#8594;
          </button>
        </div>
      </div>
      </div>{/* end bg bar */}
    </section>
  );
}
