"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLang } from "./LanguageContext";

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    num: "01",
    titleEn: "Discovery call", titleEs: "Llamada inicial",
    descEn: "We start with a free 30-minute conversation to understand your vision, priorities, and budget. No pressure \u2014 just two people talking about your dream event.",
    descEs: "Comenzamos con una conversaci\u00f3n gratuita de 30 minutos para entender tu visi\u00f3n, prioridades y presupuesto. Sin presi\u00f3n \u2014 solo dos personas hablando sobre el evento de tus sue\u00f1os.",
  },
  {
    num: "02",
    titleEn: "Custom proposal", titleEs: "Propuesta personalizada",
    descEn: "Within 48 hours, you receive a bespoke proposal tailored to your event \u2014 complete with venue suggestions, vendor recommendations, and transparent pricing.",
    descEs: "En 48 horas, recibir\u00e1s una propuesta a medida para tu evento \u2014 con sugerencias de lugar, recomendaciones de proveedores y precios transparentes.",
  },
  {
    num: "03",
    titleEn: "Design & planning", titleEs: "Dise\u00f1o y planificaci\u00f3n",
    descEn: "Once you're on board, we dive into every detail. Mood boards, timelines, vendor coordination, and logistics are all handled so you don't have to think about it.",
    descEs: "Una vez a bordo, nos sumergimos en cada detalle. Tableros de inspiraci\u00f3n, cronogramas, coordinaci\u00f3n de proveedores y log\u00edstica \u2014 todo resuelto para que no tengas que preocuparte.",
  },
  {
    num: "04",
    titleEn: "Day-of execution", titleEs: "Ejecuci\u00f3n del d\u00eda",
    descEn: "On your big day, we're there from sunrise to the last dance. Every team member briefed, every timeline tracked, every surprise managed before you notice it.",
    descEs: "En tu gran d\u00eda, estamos ah\u00ed desde el amanecer hasta el \u00faltimo baile. Cada miembro del equipo informado, cada cronograma supervisado, cada sorpresa resuelta antes de que la notes.",
  },
  {
    num: "05",
    titleEn: "Post-event wrap", titleEs: "Cierre post-evento",
    descEn: "After the celebration, we handle vendor sign-offs, gather your photos, and check in to make sure every memory was exactly what you imagined.",
    descEs: "Despu\u00e9s de la celebraci\u00f3n, nos encargamos de los cierres con proveedores, recopilamos tus fotos y verificamos que cada recuerdo sea exactamente lo que imaginaste.",
  },
];

export default function Process() {
  const { t } = useLang();
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef    = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Draw the vertical connector line
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
            end: "bottom 80%",
            scrub: 1,
          },
        }
      );

      // Each step card fades in with stagger
      const steps = sectionRef.current?.querySelectorAll<HTMLElement>(".process-step");
      steps?.forEach((step) => {
        const dot    = step.querySelector<HTMLElement>(".step-dot");
        const number = step.querySelector<HTMLElement>(".step-num");
        const card   = step.querySelector<HTMLElement>(".step-card-inner");

        // Dot spring pop
        gsap.fromTo(
          dot,
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.6,
            ease: "back.out(2.5)",
            scrollTrigger: {
              trigger: step,
              start: "top 80%",
            },
          }
        );

        // Number + card slide up from below
        gsap.fromTo(
          [number, card],
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power3.out",
            stagger: 0.08,
            scrollTrigger: {
              trigger: step,
              start: "top 80%",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="py-40 md:py-56 bg-[var(--bg-base)] border-b border-[rgba(184,169,201,0.06)]"
      aria-label="How we work"
    >
      <div className="container">
        {/* Header */}
        <div className="mb-20">
          <p className="section-label mb-3">{t("How it works", "C\u00f3mo funciona")}</p>
          <h2 className="section-heading text-[clamp(2rem,4vw,3.25rem)] max-w-xl">
            {t("From first call to", "Desde la primera llamada hasta la")}{" "}
            <em className="italic text-[var(--lav-300)]">{t("final farewell", "\u00faltima despedida")}</em>
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative max-w-2xl mx-auto md:mx-0">
          {/* Vertical connector line — positioned to hug the dots */}
          <div
            ref={lineRef}
            className="process-line hidden md:block"
            aria-hidden
          />

          {/* Steps */}
          <ol className="flex flex-col gap-6">
            {STEPS.map((step) => (
              <li
                key={step.num}
                className="process-step relative flex gap-8 md:gap-10 items-start"
              >
                {/* Dot on the line */}
                <div className="flex-shrink-0 relative z-10 hidden md:flex flex-col items-center">
                  <div
                    className="step-dot w-10 h-10 rounded-full border border-[var(--lav-400)] bg-[var(--bg-base)] flex items-center justify-center"
                    style={{ opacity: 0, scale: 0 }}
                  >
                    <div className="w-2.5 h-2.5 rounded-full bg-[var(--lav-400)]" />
                  </div>
                </div>

                {/* Step number — visible on mobile left */}
                <span
                  className="step-num font-accent text-[2.75rem] leading-none select-none flex-shrink-0 -mt-1"
                  style={{
                    WebkitTextStroke: "1px rgba(155,136,189,0.3)",
                    color: "transparent",
                    opacity: 0,
                  }}
                  aria-hidden
                >
                  {step.num}
                </span>

                {/* Card */}
                <div
                  className="step-card-inner flex-1 py-2"
                  style={{ opacity: 0 }}
                >
                  <h3 className="font-display text-xl text-[var(--text-primary)] mb-3 italic">
                    {t(step.titleEn, step.titleEs)}
                  </h3>
                  <p className="text-[var(--text-secondary)] text-[0.95rem] leading-loose">
                    {t(step.descEn, step.descEs)}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
