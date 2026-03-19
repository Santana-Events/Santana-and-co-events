"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLang } from "./LanguageContext";

gsap.registerPlugin(ScrollTrigger);

const FAQS = [
  {
    qEn: "How far in advance should I book?",
    qEs: "\u00bfCon cu\u00e1nta anticipaci\u00f3n debo reservar?",
    aEn: "For weddings and quincea\u00f1eras, we recommend 6\u201312 months. For smaller events like birthdays or showers, 2\u20133 months is usually enough. We do take last-minute bookings when our schedule allows.",
    aEs: "Para bodas y quincea\u00f1eras, recomendamos de 6 a 12 meses. Para eventos m\u00e1s peque\u00f1os como cumplea\u00f1os o baby showers, 2 a 3 meses suelen ser suficientes. Aceptamos reservas de \u00faltimo momento cuando nuestra agenda lo permite.",
  },
  {
    qEn: "What's your minimum budget?",
    qEs: "\u00bfCu\u00e1l es su presupuesto m\u00ednimo?",
    aEn: "We work with budgets starting from $1,500 for smaller gatherings, and can scale to any size. Your budget is a tool, not a barrier \u2014 we'll make the most of every dollar.",
    aEs: "Trabajamos con presupuestos desde $1,500 para reuniones peque\u00f1as, y podemos escalar a cualquier tama\u00f1o. Tu presupuesto es una herramienta, no una barrera \u2014 aprovecharemos cada d\u00f3lar al m\u00e1ximo.",
  },
  {
    qEn: "Do you handle vendor coordination?",
    qEs: "\u00bfManejan la coordinaci\u00f3n de proveedores?",
    aEn: "Absolutely. We have a trusted network of caterers, photographers, florists, DJs, and venues. We handle all vendor communication, contracts, and day-of coordination.",
    aEs: "Por supuesto. Tenemos una red confiable de caterers, fot\u00f3grafos, floristas, DJs y salones. Nos encargamos de toda la comunicaci\u00f3n con proveedores, contratos y coordinaci\u00f3n del d\u00eda.",
  },
  {
    qEn: "What areas do you serve?",
    qEs: "\u00bfQu\u00e9 \u00e1reas atienden?",
    aEn: "We primarily serve the local area and surrounding cities. For destination events, we love to travel \u2014 contact us to discuss your location.",
    aEs: "Principalmente servimos el \u00e1rea local y ciudades cercanas. Para eventos en destinos, nos encanta viajar \u2014 cont\u00e1ctanos para discutir tu ubicaci\u00f3n.",
  },
  {
    qEn: "What happens if something goes wrong on the day?",
    qEs: "\u00bfQu\u00e9 pasa si algo sale mal el d\u00eda del evento?",
    aEn: "We handle it \u2014 you'll likely never even know. With 12+ years of experience, we have contingency plans for everything. Your event will be perfect, no matter what happens behind the scenes.",
    aEs: "Nosotros lo resolvemos \u2014 probablemente ni te enterar\u00e1s. Con m\u00e1s de 12 a\u00f1os de experiencia, tenemos planes de contingencia para todo. Tu evento ser\u00e1 perfecto, sin importar lo que pase tras bambalinas.",
  },
  {
    qEn: "Are you available on weekends?",
    qEs: "\u00bfEst\u00e1n disponibles los fines de semana?",
    aEn: "Yes! Most events happen on weekends and we're fully available. We also do weekday events, holiday events, and pretty much any time you need us.",
    aEs: "\u00a1S\u00ed! La mayor\u00eda de los eventos son en fines de semana y estamos totalmente disponibles. Tambi\u00e9n hacemos eventos entre semana, en d\u00edas festivos y pr\u00e1cticamente cuando nos necesites.",
  },
];

function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);
  const answerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!answerRef.current) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (open) {
      const el = answerRef.current;
      el.style.display = "block";
      if (!prefersReduced) {
        gsap.fromTo(el, { height: 0, opacity: 0 }, { height: "auto", opacity: 1, duration: 0.4, ease: "power3.out" });
      } else {
        el.style.height = "auto";
        el.style.opacity = "1";
      }
    } else {
      const el = answerRef.current;
      if (!prefersReduced) {
        gsap.to(el, { height: 0, opacity: 0, duration: 0.3, ease: "power2.in", onComplete: () => { el.style.display = "none"; } });
      } else {
        el.style.display = "none";
      }
    }
  }, [open]);

  return (
    <div
      className="faq-item"
      style={{
        borderBottom: "1px solid rgba(184,169,201,0.08)",
        opacity: 0,
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "24px 0",
          background: "none",
          border: "none",
          cursor: "pointer",
          textAlign: "left",
          gap: "16px",
        }}
      >
        <span
          className="font-display"
          style={{
            fontSize: "clamp(1.05rem, 1.5vw, 1.2rem)",
            color: "var(--text-primary)",
          }}
        >
          {q}
        </span>
        <span
          style={{
            fontSize: "1.4rem",
            color: "var(--lav-400)",
            lineHeight: 1,
            flexShrink: 0,
            transition: "transform 0.3s ease",
            transform: open ? "rotate(45deg)" : "rotate(0deg)",
          }}
        >
          +
        </span>
      </button>
      <div
        ref={answerRef}
        style={{
          display: "none",
          overflow: "hidden",
          height: 0,
          opacity: 0,
        }}
      >
        <p
          style={{
            fontSize: "0.95rem",
            color: "var(--text-secondary)",
            lineHeight: 1.7,
            paddingBottom: "24px",
            maxWidth: "600px",
          }}
        >
          {a}
        </p>
      </div>
    </div>
  );
}

export default function FAQ() {
  const { t } = useLang();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Header fade
      const header = sectionRef.current?.querySelector<HTMLElement>(".faq-header");
      if (header) {
        gsap.fromTo(header, { opacity: 0, y: 30 }, {
          opacity: 1, y: 0, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
        });
      }

      // Stagger FAQ items
      const items = sectionRef.current?.querySelectorAll<HTMLElement>(".faq-item");
      if (items) {
        gsap.fromTo(items, { opacity: 0, y: 16 }, {
          opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="faq"
      className="bg-[var(--bg-base)]"
      aria-label="Frequently asked questions"
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 clamp(24px, 5vw, 80px)" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "0",
            maxWidth: "100%",
          }}
          className="md:!grid-cols-[1fr_1.5fr] md:!gap-[80px]"
        >
          {/* Left — header */}
          <div className="faq-header" style={{ opacity: 0, paddingTop: "8px" }}>
            <p className="section-label" style={{ marginBottom: "16px" }}>{t("FAQ", "Preguntas frecuentes")}</p>
            <h2
              className="font-display section-heading"
              style={{ fontSize: "clamp(2rem, 3.5vw, 2.8rem)", marginBottom: "16px" }}
            >
              {t("Everything you need", "Todo lo que necesitas")}{" "}
              <span className="italic" style={{ color: "var(--lav-300)" }}>{t("to know.", "saber.")}</span>
            </h2>
            <p style={{ color: "var(--text-muted)", fontSize: "0.95rem", lineHeight: 1.6, marginBottom: "24px" }}>
              {t("Can\u2019t find your answer? Reach out \u2014 we love to talk events.", "\u00bfNo encuentras tu respuesta? Escr\u00edbenos \u2014 nos encanta hablar de eventos.")}
            </p>
            <button
              onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
              className="btn-lav"
            >
              {t("Ask us", "Preg\u00fantanos")}
            </button>
          </div>

          {/* Right — accordion */}
          <div style={{ borderTop: "1px solid rgba(184,169,201,0.08)" }}>
            {FAQS.map((faq, i) => (
              <FAQItem key={i} q={t(faq.qEn, faq.qEs)} a={t(faq.aEn, faq.aEs)} index={i} />
            ))}
          </div>
        </div>
      </div>

      {/* Responsive grid override */}
      <style>{`
        @media (min-width: 768px) {
          .md\\:!grid-cols-\\[1fr_1\\.5fr\\] {
            grid-template-columns: 1fr 1.5fr !important;
          }
          .md\\:!gap-\\[80px\\] {
            gap: 80px !important;
          }
        }
      `}</style>
    </section>
  );
}
