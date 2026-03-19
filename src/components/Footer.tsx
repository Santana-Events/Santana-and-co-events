"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLang } from "./LanguageContext";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const { t } = useLang();
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".footer-fade",
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.06,
          ease: "power3.out",
          scrollTrigger: { trigger: footerRef.current, start: "top 90%" },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const scrollTo = (id: string) => {
    const el = document.querySelector(`#${id}`);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      ref={footerRef}
      style={{ background: "var(--bg-void)" }}
      aria-label="Site footer"
    >
      {/* Gradient line */}
      <div style={{ height: "1px", background: "linear-gradient(to right, transparent, var(--lav-500), transparent)", opacity: 0.3 }} />

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "80px clamp(24px, 5vw, 80px) 40px" }}>


        {/* Links grid */}
        <div className="footer-fade" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "40px", marginBottom: "48px", opacity: 0 }}>

          {/* Brand */}
          <div>
            <p className="font-display" style={{ fontSize: "1.1rem", color: "var(--text-primary)", marginBottom: "12px" }}>
              Santana &amp; Co.
            </p>
            <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", lineHeight: 1.6 }}>
              {t("Event planning with heart.", "Planificaci\u00f3n de eventos con coraz\u00f3n.")}
            </p>
          </div>

          {/* Services */}
          <div>
            <p style={{ fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--lav-400)", marginBottom: "16px" }}>
              {t("Services", "Servicios")}
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {[
                { en: "Weddings", es: "Bodas" },
                { en: "Quincea\u00f1eras", es: "Quincea\u00f1eras" },
                { en: "Birthdays", es: "Cumplea\u00f1os" },
                { en: "Corporate", es: "Corporativos" },
                { en: "Gatherings", es: "Reuniones" },
              ].map((s) => (
                <button key={s.en} onClick={() => scrollTo("services")} style={{ textAlign: "left", fontSize: "0.85rem", color: "var(--text-muted)", background: "none", border: "none", cursor: "pointer", padding: 0 }}>
                  {t(s.en, s.es)}
                </button>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <p style={{ fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--lav-400)", marginBottom: "16px" }}>
              {t("Company", "Empresa")}
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {[
                { labelEn: "About", labelEs: "Nosotros", id: "about" },
                { labelEn: "Gallery", labelEs: "Galer\u00eda", id: "gallery" },
                { labelEn: "Process", labelEs: "Proceso", id: "process" },
                { labelEn: "Testimonials", labelEs: "Testimonios", id: "testimonials" },
              ].map(({ labelEn, labelEs, id }) => (
                <button key={id} onClick={() => scrollTo(id)} style={{ textAlign: "left", fontSize: "0.85rem", color: "var(--text-muted)", background: "none", border: "none", cursor: "pointer", padding: 0 }}>
                  {t(labelEn, labelEs)}
                </button>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p style={{ fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--lav-400)", marginBottom: "16px" }}>
              {t("Contact", "Contacto")}
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "0.85rem", color: "var(--text-muted)" }}>
              <a href="tel:+15551234567" style={{ color: "inherit" }}>(555) 123-4567</a>
              <a href="mailto:hello@santanacoevents.com" style={{ color: "inherit" }}>hello@santanacoevents.com</a>
              <span style={{ color: "var(--text-faint)" }}>{t("Mon \u2013 Sat, 9am \u2013 7pm", "Lun \u2013 S\u00e1b, 9am \u2013 7pm")}</span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ height: "1px", background: "rgba(184,169,201,0.06)", marginBottom: "24px" }} />

        <div className="footer-fade" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "12px", opacity: 0 }}>
          <p style={{ fontSize: "0.75rem", color: "var(--text-faint)" }}>
            &copy; {new Date().getFullYear()} Santana &amp; Co. Events. {t("All rights reserved.", "Todos los derechos reservados.")}
          </p>
          <div style={{ display: "flex", gap: "24px", fontSize: "0.75rem", color: "var(--text-faint)" }}>
            <a href="#" style={{ color: "inherit" }}>{t("Privacy Policy", "Pol\u00edtica de privacidad")}</a>
            <a href="#" style={{ color: "inherit" }}>{t("Terms of Service", "T\u00e9rminos de servicio")}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
