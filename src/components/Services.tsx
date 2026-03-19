"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLang } from "./LanguageContext";

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
  {
    num: "01",
    titleEn: "Weddings", titleEs: "Bodas",
    subtitleEn: "Your forever, perfected", subtitleEs: "Tu para siempre, perfeccionado",
    descEn: "Full-service wedding planning from concept to farewell dance. Every detail considered, every moment preserved.",
    descEs: "Planificaci\u00f3n integral de bodas desde el concepto hasta el \u00faltimo baile. Cada detalle considerado, cada momento preservado.",
    image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1200&q=80",
  },
  {
    num: "02",
    titleEn: "Quincea\u00f1eras", titleEs: "Quincea\u00f1eras",
    subtitleEn: "A milestone worth celebrating", subtitleEs: "Un hito que vale la pena celebrar",
    descEn: "Honor this beautiful tradition with a celebration that captures the magic of becoming. Culture, elegance, and joy in every detail.",
    descEs: "Honra esta hermosa tradici\u00f3n con una celebraci\u00f3n que captura la magia de crecer. Cultura, elegancia y alegr\u00eda en cada detalle.",
    image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=1200&q=80",
  },
  {
    num: "03",
    titleEn: "Birthdays", titleEs: "Cumplea\u00f1os",
    subtitleEn: "Celebrate every chapter", subtitleEs: "Celebra cada cap\u00edtulo",
    descEn: "From first birthdays to fiftieth, every milestone deserves a party that reflects who you are.",
    descEs: "Desde el primer cumplea\u00f1os hasta el cincuenta, cada hito merece una fiesta que refleje qui\u00e9n eres.",
    image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=1200&q=80",
  },
  {
    num: "04",
    titleEn: "Corporate", titleEs: "Corporativos",
    subtitleEn: "Professional. Memorable.", subtitleEs: "Profesional. Memorable.",
    descEn: "Galas, product launches, team celebrations, and company milestones \u2014 executed with boardroom precision.",
    descEs: "Galas, lanzamientos de productos, celebraciones de equipo e hitos empresariales \u2014 ejecutados con precisi\u00f3n profesional.",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80",
  },
  {
    num: "05",
    titleEn: "Gatherings", titleEs: "Reuniones",
    subtitleEn: "Every reason to come together", subtitleEs: "Toda raz\u00f3n para reunirse",
    descEn: "Baby showers, graduations, anniversaries, and family reunions \u2014 no occasion is too small for something special.",
    descEs: "Baby showers, graduaciones, aniversarios y reuniones familiares \u2014 ninguna ocasi\u00f3n es demasiado peque\u00f1a para algo especial.",
    image: "https://images.unsplash.com/photo-1510076857177-7470076d4098?w=1200&q=80",
  },
];

export default function Services() {
  const { t } = useLang();
  const sectionRef  = useRef<HTMLElement>(null);
  const trackRef    = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      const track    = trackRef.current;
      const section  = sectionRef.current;
      if (!track || !section) return;

      const panels    = track.querySelectorAll<HTMLElement>(".service-panel");
      const totalPanels = panels.length;

      // Horizontal scroll distance
      const getScrollWidth = () =>
        track.scrollWidth - window.innerWidth;

      let scrollTween: gsap.core.Tween | null = null;

      const build = () => {
        if (scrollTween) scrollTween.kill();

        scrollTween = gsap.to(track, {
          x: () => -getScrollWidth(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            pin: true,
            scrub: 1,
            start: "top top",
            end: () => `+=${getScrollWidth()}`,
            fastScrollEnd: true,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              // Progress bar
              if (progressRef.current) {
                gsap.set(progressRef.current, {
                  scaleX: self.progress,
                });
              }

              // Per-panel effects
              if (!prefersReduced) {
                const panelIndex = self.progress * (totalPanels - 1);
                panels.forEach((panel, i) => {
                  const dist = Math.abs(i - panelIndex);
                  const img  = panel.querySelector<HTMLElement>(".service-img");
                  const overlay = panel.querySelector<HTMLElement>(".service-overlay");
                  const active = dist < 0.8;

                  if (img) {
                    gsap.set(img, {
                      filter: active
                        ? "grayscale(0%) brightness(1)"
                        : "grayscale(70%) brightness(0.6)",
                    });
                  }
                  if (overlay) {
                    gsap.set(overlay, { opacity: active ? 0.5 : 0.75 });
                  }
                });
              }
            },
          },
        });
      };

      build();
      ScrollTrigger.addEventListener("refreshInit", build);

      // Entrance for section header
      gsap.fromTo(
        section.querySelector(".services-header"),
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="bg-[var(--bg-void)] overflow-hidden relative"
      aria-label="Our services"
    >
      {/* Section header — above the scrolling track, centered in container */}
      <div
        className="services-header absolute top-0 left-0 right-0 z-20 pt-10 pointer-events-none"
        style={{ opacity: 0 }}
      >
        <div className="container">
          <p className="section-label mb-1 opacity-60">{t("What we offer", "Lo que ofrecemos")}</p>
        </div>
      </div>

      {/* Track — all panels side by side */}
      <div ref={trackRef} className="services-track h-screen">
        {SERVICES.map((svc, i) => (
          <div
            key={svc.num}
            className="service-panel relative w-screen h-screen flex-shrink-0 overflow-hidden"
          >
            {/* Full-bleed image */}
            <Image
              src={svc.image}
              alt={t(svc.titleEn, svc.titleEs)}
              fill
              sizes="100vw"
              className="service-img object-cover object-center transition-[filter] duration-700"
              style={{ filter: i === 0 ? "grayscale(0%)" : "grayscale(70%) brightness(0.6)" }}
              priority={i === 0}
            />

            {/* Dark overlay */}
            <div
              className="service-overlay absolute inset-0 bg-gradient-to-t from-[rgba(7,5,15,0.92)] via-[rgba(7,5,15,0.5)] to-[rgba(7,5,15,0.2)]"
              style={{ opacity: i === 0 ? 0.5 : 0.75 }}
            />

            {/* Content — anchored to bottom with container-like padding */}
            <div className="absolute inset-0 flex items-end">
              <div className="container pb-14 md:pb-20 flex items-end gap-10 md:gap-20 w-full">
                {/* Outline number */}
                <span
                  className="font-accent text-[clamp(5rem,14vw,12rem)] leading-none select-none hidden md:block flex-shrink-0"
                  style={{
                    WebkitTextStroke: "1px rgba(184,169,201,0.25)",
                    color: "transparent",
                  }}
                  aria-hidden
                >
                  {svc.num}
                </span>

                {/* Text block */}
                <div className="max-w-lg mb-2">
                  <p className="section-label mb-3 text-[var(--lav-400)]">
                    {t(svc.subtitleEn, svc.subtitleEs)}
                  </p>
                  <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-none text-[var(--text-primary)] mb-4">
                    {t(svc.titleEn, svc.titleEs)}
                  </h2>
                  <p className="text-[var(--text-secondary)] text-[1rem] leading-relaxed max-w-sm">
                    {t(svc.descEn, svc.descEs)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ── PROGRESS BAR ───────────────────────────────────────────── */}
      <div className="fixed bottom-0 left-0 right-0 h-[2px] z-30 pointer-events-none">
        <div
          ref={progressRef}
          className="h-full bg-gradient-to-r from-[var(--lav-500)] to-[var(--rose-400)] origin-left"
          style={{ transform: "scaleX(0)" }}
        />
      </div>
    </section>
  );
}
