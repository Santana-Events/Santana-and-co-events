"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLang } from "./LanguageContext";

gsap.registerPlugin(ScrollTrigger);

const EVENT_TYPES: Record<string, { labelEn: string; labelEs: string; base: number }> = {
  birthday: { labelEn: "Birthday Party", labelEs: "Fiesta de cumplea\u00f1os", base: 1500 },
  quinceanera: { labelEn: "Quincea\u00f1era", labelEs: "Quincea\u00f1era", base: 4000 },
  wedding: { labelEn: "Wedding", labelEs: "Boda", base: 5000 },
  corporate: { labelEn: "Corporate Event", labelEs: "Evento corporativo", base: 3000 },
  family: { labelEn: "Family Gathering", labelEs: "Reuni\u00f3n familiar", base: 2000 },
  baby: { labelEn: "Baby Shower", labelEs: "Baby Shower", base: 1200 },
  graduation: { labelEn: "Graduation", labelEs: "Graduaci\u00f3n", base: 1000 },
  anniversary: { labelEn: "Anniversary", labelEs: "Aniversario", base: 1800 },
};

const ADDONS = [
  { id: "catering", labelEn: "Catering", labelEs: "Catering", cost: 800 },
  { id: "decor", labelEn: "D\u00e9cor & Florals", labelEs: "Decoraci\u00f3n y flores", cost: 400 },
  { id: "photography", labelEn: "Photography", labelEs: "Fotograf\u00eda", cost: 600 },
  { id: "entertainment", labelEn: "Entertainment / DJ", labelEs: "Entretenimiento / DJ", cost: 500 },
];

export default function Estimator() {
  const { t } = useLang();
  const sectionRef = useRef<HTMLElement>(null);
  const amountRef = useRef<HTMLSpanElement>(null);
  const [eventType, setEventType] = useState("birthday");
  const [guests, setGuests] = useState(75);
  const [addons, setAddons] = useState<Record<string, boolean>>({
    catering: false,
    decor: true,
    photography: false,
    entertainment: false,
  });

  const calculate = useCallback(() => {
    const base = EVENT_TYPES[eventType]?.base ?? 1500;
    const guestMultiplier = 1 + (guests - 10) * 0.008;
    const addonTotal = ADDONS.reduce((sum, a) => addons[a.id] ? sum + a.cost : sum, 0);
    return Math.round((base * guestMultiplier + addonTotal) / 100) * 100;
  }, [eventType, guests, addons]);

  // Animate number change
  useEffect(() => {
    const el = amountRef.current;
    if (!el) return;
    const target = calculate();
    const current = parseInt(el.textContent?.replace(/,/g, "") || "0");
    gsap.to({ val: current }, {
      val: target,
      duration: 0.5,
      ease: "power2.out",
      onUpdate: function () {
        if (el) el.textContent = Math.round(this.targets()[0].val).toLocaleString();
      },
    });
  }, [calculate]);

  // Entrance animation
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".estimator-fade",
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.8, stagger: 0.08, ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="estimator"
      className="bg-[var(--bg-base)]"
      aria-label="Budget estimator"
    >
      <div style={{ background: "var(--bg-mid)", padding: "clamp(80px, 10vw, 120px) 0" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 clamp(24px, 5vw, 80px)" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "60px" }} className="md:!grid-cols-2 md:!gap-[80px]">

            {/* Left — display */}
            <div className="estimator-fade" style={{ opacity: 0 }}>
              <p className="section-label" style={{ marginBottom: "16px" }}>{t("Budget Estimator", "Estimador de presupuesto")}</p>
              <h2
                className="font-display section-heading"
                style={{ fontSize: "clamp(2rem, 3.5vw, 2.8rem)", marginBottom: "16px" }}
              >
                {t("What\u2019s your", "\u00bfCu\u00e1l es tu visi\u00f3n de")}{" "}
                <span className="italic" style={{ color: "var(--lav-300)" }}>{t("celebration", "celebraci\u00f3n")}</span>{t(" vision?", "?")}
              </h2>
              <p style={{ color: "var(--text-muted)", fontSize: "0.95rem", lineHeight: 1.6, marginBottom: "40px" }}>
                {t("Get an instant estimate. No commitment \u2014 just a starting point for our conversation.", "Obt\u00e9n un estimado instant\u00e1neo. Sin compromiso \u2014 solo un punto de partida para nuestra conversaci\u00f3n.")}
              </p>

              {/* Price display */}
              <div style={{ marginBottom: "12px" }}>
                <p style={{ fontSize: "0.75rem", color: "var(--text-faint)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "8px" }}>
                  {t("Estimated starting from", "Estimado a partir de")}
                </p>
                <p className="font-display" style={{ fontSize: "clamp(3rem, 5vw, 4rem)", color: "var(--text-primary)", lineHeight: 1 }}>
                  <span style={{ color: "var(--lav-400)", marginRight: "4px" }}>$</span>
                  <span ref={amountRef}>{calculate().toLocaleString()}</span>
                </p>
                <p style={{ fontSize: "0.8rem", color: "var(--text-faint)", marginTop: "8px" }}>
                  {t("Final quote customized to your exact vision", "Cotizaci\u00f3n final personalizada a tu visi\u00f3n exacta")}
                </p>
              </div>
            </div>

            {/* Right — controls */}
            <div className="estimator-fade" style={{ opacity: 0, display: "flex", flexDirection: "column", gap: "28px" }}>

              {/* Event type */}
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <label style={{ fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--lav-400)" }}>
                  {t("Event Type", "Tipo de evento")}
                </label>
                <select
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className="field-line"
                  style={{ background: "transparent", cursor: "pointer" }}
                >
                  {Object.entries(EVENT_TYPES).map(([key, { labelEn, labelEs }]) => (
                    <option key={key} value={key} style={{ background: "var(--bg-surface)" }}>{t(labelEn, labelEs)}</option>
                  ))}
                </select>
              </div>

              {/* Guest slider */}
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <label style={{ fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--lav-400)" }}>
                  {t("Number of Guests", "N\u00famero de invitados")}
                </label>
                <input
                  type="range"
                  min={10}
                  max={500}
                  step={5}
                  value={guests}
                  onChange={(e) => setGuests(parseInt(e.target.value))}
                  style={{
                    width: "100%",
                    height: "4px",
                    appearance: "none",
                    background: `linear-gradient(to right, var(--lav-400) ${((guests - 10) / 490) * 100}%, rgba(184,169,201,0.15) ${((guests - 10) / 490) * 100}%)`,
                    borderRadius: "2px",
                    outline: "none",
                    cursor: "pointer",
                  }}
                />
                <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)" }}>
                  <span style={{ fontWeight: 600, color: "var(--text-primary)" }}>{guests}</span> {t("guests", "invitados")}
                </p>
              </div>

              {/* Addons */}
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <label style={{ fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--lav-400)" }}>
                  {t("Add-ons", "Extras")}
                </label>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                  {ADDONS.map(({ id, labelEn, labelEs, cost }) => (
                    <label
                      key={id}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        padding: "10px 14px",
                        borderRadius: "10px",
                        cursor: "pointer",
                        fontSize: "0.85rem",
                        color: addons[id] ? "var(--text-primary)" : "var(--text-muted)",
                        background: addons[id] ? "rgba(155,136,189,0.1)" : "rgba(255,255,255,0.02)",
                        border: addons[id] ? "1px solid rgba(155,136,189,0.25)" : "1px solid rgba(184,169,201,0.08)",
                        transition: "all 0.2s ease",
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={addons[id]}
                        onChange={(e) => setAddons((prev) => ({ ...prev, [id]: e.target.checked }))}
                        style={{ display: "none" }}
                      />
                      <div style={{
                        width: "18px",
                        height: "18px",
                        borderRadius: "4px",
                        border: addons[id] ? "none" : "1.5px solid rgba(184,169,201,0.25)",
                        background: addons[id] ? "var(--lav-500)" : "transparent",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        transition: "all 0.2s ease",
                      }}>
                        {addons[id] && (
                          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                            <path d="M2.5 6l2.5 2.5 4.5-5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        )}
                      </div>
                      <span>{t(labelEn, labelEs)}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <button
                onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
                className="btn-lav"
                style={{ alignSelf: "flex-start", marginTop: "4px" }}
              >
                {t("Get my full quote", "Obtener mi cotizaci\u00f3n completa")}
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 768px) {
          .md\\:!grid-cols-2 { grid-template-columns: 1fr 1fr !important; }
          .md\\:!gap-\\[80px\\] { gap: 80px !important; }
        }
        input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: var(--lav-400);
          border: 3px solid var(--bg-mid);
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(126,103,176,0.4);
        }
        input[type="range"]::-moz-range-thumb {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: var(--lav-400);
          border: 3px solid var(--bg-mid);
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(126,103,176,0.4);
        }
      `}</style>
    </section>
  );
}
