"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLang } from "./LanguageContext";

gsap.registerPlugin(ScrollTrigger);

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1800&q=80";

export default function Hero() {
  const { t } = useLang();
  const sectionRef  = useRef<HTMLElement>(null);
  const contentRef  = useRef<HTMLDivElement>(null);
  const bgRef       = useRef<HTMLDivElement>(null);
  const line1Ref    = useRef<HTMLSpanElement>(null);
  const line2Ref    = useRef<HTMLSpanElement>(null);
  const line3Ref    = useRef<HTMLSpanElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef      = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (prefersReduced) return;

      // ── ENTRANCE ────────────────────────────────────────────────
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      // Background fades in + zooms out
      tl.fromTo(
        bgRef.current,
        { scale: 1.15, opacity: 0 },
        { scale: 1.05, opacity: 1, duration: 1.8, ease: "power3.out" },
        0
      );

      // Title lines wipe up from below
      tl.fromTo(
        [line1Ref.current, line2Ref.current, line3Ref.current],
        { y: "105%", opacity: 0 },
        { y: "0%", opacity: 1, duration: 1.1, stagger: 0.12 },
        0.3
      );

      // Subtitle blurs in
      tl.fromTo(
        subtitleRef.current,
        { opacity: 0, filter: "blur(8px)", y: 16 },
        { opacity: 1, filter: "blur(0px)", y: 0, duration: 0.9, ease: "power3.out" },
        "-=0.4"
      );

      // CTA scales in
      tl.fromTo(
        ctaRef.current,
        { opacity: 0, y: 20, scale: 0.94 },
        { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "back.out(2)" },
        "-=0.4"
      );

      // ── SCROLL: pin + parallax fade-out ────────────────────────
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "+=80%",
        pin: true,
        pinSpacing: true,
        scrub: 1,
        onUpdate: (self) => {
          const p = self.progress;
          gsap.set(contentRef.current, {
            opacity: 1 - p * 2,
            y: -p * 80,
          });
          gsap.set(bgRef.current, {
            scale: 1.05 - p * 0.05,
            opacity: 1 - p * 1.2,
          });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative h-screen w-full overflow-hidden"
      aria-label="Hero"
    >
      {/* ── FULL-BLEED BACKGROUND IMAGE ────────────────────────── */}
      <div
        ref={bgRef}
        className="absolute inset-0"
        style={{
          backgroundImage: `url('${HERO_IMAGE}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0,
        }}
      />

      {/* ── DARK OVERLAY — ensures text legibility ─────────────── */}
      <div className="absolute inset-0 bg-gradient-to-b from-[rgba(12,10,20,0.7)] via-[rgba(12,10,20,0.5)] to-[rgba(12,10,20,0.85)]" />

      {/* ── CONTENT ────────────────────────────────────────────── */}
      <div
        ref={contentRef}
        className="relative z-10 h-full flex flex-col justify-center container"
      >
        {/* Eyebrow */}
        <p className="section-label mb-6 opacity-70">
          {t("Boutique event planning", "Planificaci\u00f3n de eventos boutique")}
        </p>

        {/* Title */}
        <h1 className="font-display text-[clamp(3rem,7.5vw,7rem)] leading-[0.95] tracking-[-0.02em] mb-8 text-[var(--text-primary)]">
          <span className="hero-title-line">
            <span ref={line1Ref} className="block" style={{ opacity: 0 }}>
              {t("Where", "Donde")}
            </span>
          </span>
          <span className="hero-title-line">
            <span ref={line2Ref} className="block italic text-[var(--lav-300)]" style={{ opacity: 0 }}>
              {t("moments", "los momentos")}
            </span>
          </span>
          <span className="hero-title-line">
            <span ref={line3Ref} className="block" style={{ opacity: 0 }}>
              {t("become", "se vuelven")}{" "}
              <span className="italic text-[var(--rose-400)]">
                {t("memories.", "recuerdos.")}
              </span>
            </span>
          </span>
        </h1>

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          className="text-[var(--text-secondary)] text-lg leading-relaxed max-w-lg mb-10"
          style={{ opacity: 0 }}
        >
          {t(
            "Weddings, quinceañeras, birthdays & celebrations — crafted with heart and delivered with precision.",
            "Bodas, quinceañeras, cumpleaños y celebraciones — creadas con corazón y entregadas con precisión."
          )}
        </p>

        {/* CTAs */}
        <div ref={ctaRef} className="flex flex-wrap gap-4" style={{ opacity: 0 }}>
          <a href="#contact" className="btn-lav">
            {t("Start planning", "Comenzar a planear")}
          </a>
          <a href="#services" className="btn-outline">
            {t("Our services", "Nuestros servicios")}
          </a>
        </div>
      </div>

      {/* ── SCROLL INDICATOR ──────────────────────────────────── */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40 z-10">
        <span className="text-[0.65rem] tracking-[0.2em] uppercase text-[var(--text-muted)]">
          {t("Scroll", "Desliza")}
        </span>
        <div className="w-px h-10 bg-gradient-to-b from-[var(--lav-400)] to-transparent" />
      </div>
    </section>
  );
}
