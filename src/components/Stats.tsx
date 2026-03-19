"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLang } from "./LanguageContext";

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  { value: 500, suffix: "+", labelEn: "Events planned", labelEs: "Eventos planificados" },
  { value: 12, suffix: "+", labelEn: "Years of experience", labelEs: "Años de experiencia" },
  { value: 98, suffix: "%", labelEn: "Happy families", labelEs: "Familias felices" },
  { value: 50, suffix: "+", labelEn: "Vendor partners", labelEs: "Proveedores asociados" },
];

export default function Stats() {
  const { t } = useLang();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Counter animation
      const counters = sectionRef.current?.querySelectorAll<HTMLElement>("[data-count]");
      counters?.forEach((el) => {
        const target = parseFloat(el.getAttribute("data-count") ?? "0");
        const counter = { val: 0 };
        gsap.to(counter, {
          val: target,
          duration: 2,
          ease: "power2.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
          onUpdate: () => {
            el.textContent = Math.round(counter.val).toString();
          },
        });
      });

      // Fade in each stat block
      const items = sectionRef.current?.querySelectorAll<HTMLElement>(".stat-item");
      if (items) {
        gsap.fromTo(
          items,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Key statistics"
      style={{ background: "var(--bg-mid)" }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "60px clamp(24px, 5vw, 80px)",
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "32px",
          textAlign: "center",
        }}
      >
        {STATS.map(({ value, suffix, labelEn, labelEs }) => (
          <div key={labelEn} className="stat-item" style={{ opacity: 0 }}>
            <p
              className="font-display"
              style={{
                fontSize: "clamp(2.2rem, 4vw, 3.2rem)",
                color: "var(--text-primary)",
                lineHeight: 1,
                marginBottom: "8px",
              }}
            >
              <span data-count={value}>0</span>
              <span style={{ color: "var(--lav-400)" }}>{suffix}</span>
            </p>
            <p
              style={{
                fontSize: "0.8rem",
                color: "var(--text-muted)",
                letterSpacing: "0.05em",
              }}
            >
              {t(labelEn, labelEs)}
            </p>
          </div>
        ))}
      </div>

      {/* Responsive: 2 columns on mobile */}
      <style>{`
        @media (max-width: 640px) {
          .stat-item { }
          section[aria-label="Key statistics"] > div {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 40px 24px !important;
            padding-top: 48px !important;
            padding-bottom: 48px !important;
          }
        }
      `}</style>
    </section>
  );
}
