"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLang } from "./LanguageContext";

gsap.registerPlugin(ScrollTrigger);

const EVENT_TYPES = [
  { en: "Wedding", es: "Boda" },
  { en: "Quincea\u00f1era", es: "Quincea\u00f1era" },
  { en: "Birthday", es: "Cumplea\u00f1os" },
  { en: "Corporate Event", es: "Evento corporativo" },
  { en: "Baby Shower", es: "Baby Shower" },
  { en: "Anniversary", es: "Aniversario" },
  { en: "Graduation", es: "Graduaci\u00f3n" },
  { en: "Other", es: "Otro" },
];

export default function Contact() {
  const { t } = useLang();
  const sectionRef = useRef<HTMLElement>(null);
  const panelRef   = useRef<HTMLDivElement>(null);
  const formRef    = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Header reveal
      const headerEl = sectionRef.current?.querySelector<HTMLElement>(".contact-header");
      if (headerEl) {
        gsap.fromTo(
          headerEl,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 75%",
            },
          }
        );
      }

      // Panel reveal — elegant scale + fade up
      if (panelRef.current) {
        gsap.fromTo(
          panelRef.current,
          { opacity: 0, y: 50, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1.0,
            ease: "power3.out",
            scrollTrigger: {
              trigger: panelRef.current,
              start: "top 82%",
            },
          }
        );
      }

      // Form fields stagger in after panel
      if (formRef.current) {
        const fields = formRef.current.querySelectorAll<HTMLElement>("label, input, select, textarea, button");
        gsap.fromTo(
          fields,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.04,
            ease: "power2.out",
            scrollTrigger: {
              trigger: formRef.current,
              start: "top 85%",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");

    const data = new FormData(e.currentTarget);
    const body: Record<string, string> = {};
    data.forEach((v, k) => (body[k] = v.toString()));

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (res.ok) {
        setStatus("sent");
        // Success animation
        if (formRef.current) {
          gsap.fromTo(
            formRef.current.querySelector(".success-msg"),
            { opacity: 0, y: 20, scale: 0.95 },
            { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: "back.out(1.5)" }
          );
        }
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="py-40 md:py-56 bg-[var(--bg-base)]"
      aria-label="Contact us"
    >
      <div className="container">
        {/* ── HEADER ──────────────────────────────────────────────────── */}
        <div className="contact-header" style={{ opacity: 0, textAlign: "center", marginBottom: "56px", maxWidth: "580px", marginLeft: "auto", marginRight: "auto" }}>
          <p className="section-label mb-4">{t("Get in touch", "Cont\u00e1ctanos")}</p>
          <h2 className="section-heading text-[clamp(2.25rem,4.5vw,3.75rem)] mb-4">
            {t("Let\u2019s plan something", "Planifiquemos algo")}{" "}
            <em className="italic text-[var(--lav-300)]">{t("beautiful", "hermoso")}</em>
          </h2>
          <p className="text-[var(--text-muted)] text-[0.95rem] leading-relaxed">
            {t(
              "Tell us about your event and we\u2019ll reach out within 24 hours with ideas and a personalised proposal.",
              "Cu\u00e9ntanos sobre tu evento y te contactaremos en 24 horas con ideas y una propuesta personalizada."
            )}
          </p>
        </div>

        {/* ── FORM PANEL ──────────────────────────────────────────────── */}
        <div
          ref={panelRef}
          style={{ opacity: 0, maxWidth: "672px", marginLeft: "auto", marginRight: "auto" }}
        >
          {status === "sent" ? (
            <div className="success-msg text-center py-12 flex flex-col items-center gap-5" style={{ opacity: 0 }}>
              {/* Checkmark circle */}
              <div className="w-16 h-16 rounded-full border border-[var(--lav-400)] flex items-center justify-center">
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden>
                  <path d="M6 14l6 6 10-12" stroke="var(--lav-400)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3 className="font-display text-2xl italic text-[var(--text-primary)]">
                {t("We\u2019ll be in touch soon", "Te contactaremos pronto")}
              </h3>
              <p className="text-[var(--text-secondary)] text-sm max-w-xs leading-relaxed">
                {t(
                  "Thank you for reaching out. Our team will personally review your request and respond within 24 hours.",
                  "Gracias por escribirnos. Nuestro equipo revisar\u00e1 personalmente tu solicitud y responder\u00e1 en 24 horas."
                )}
              </p>
            </div>
          ) : (
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="flex flex-col gap-7"
              noValidate
            >
              {/* Name row */}
              <div className="grid grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label htmlFor="firstName" className="section-label text-[0.65rem]">
                    {t("First name", "Nombre")}
                  </label>
                  <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    required
                    placeholder="Maria"
                    className="field-line"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="lastName" className="section-label text-[0.65rem]">
                    {t("Last name", "Apellido")}
                  </label>
                  <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    required
                    placeholder="Torres"
                    className="field-line"
                  />
                </div>
              </div>

              {/* Email + Phone */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="section-label text-[0.65rem]">
                    {t("Email", "Correo electr\u00f3nico")}
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="hello@example.com"
                    className="field-line"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="phone" className="section-label text-[0.65rem]">
                    {t("Phone", "Tel\u00e9fono")}
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    className="field-line"
                  />
                </div>
              </div>

              {/* Event type */}
              <div className="flex flex-col gap-2">
                <label htmlFor="eventType" className="section-label text-[0.65rem]">
                  {t("Type of event", "Tipo de evento")}
                </label>
                <select
                  id="eventType"
                  name="eventType"
                  required
                  className="field-line bg-transparent cursor-pointer"
                  defaultValue=""
                >
                  <option value="" disabled className="bg-[var(--bg-surface)]">
                    {t("Select an event", "Selecciona un evento")}
                  </option>
                  {EVENT_TYPES.map((evt) => (
                    <option key={evt.en} value={evt.en} className="bg-[var(--bg-surface)]">
                      {t(evt.en, evt.es)}
                    </option>
                  ))}
                </select>
              </div>

              {/* Date + Guest count */}
              <div className="grid grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label htmlFor="eventDate" className="section-label text-[0.65rem]">
                    {t("Approximate date", "Fecha aproximada")}
                  </label>
                  <input
                    id="eventDate"
                    name="eventDate"
                    type="text"
                    placeholder={t("Summer 2025", "Verano 2025")}
                    className="field-line"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="guestCount" className="section-label text-[0.65rem]">
                    {t("Guest count", "N\u00famero de invitados")}
                  </label>
                  <input
                    id="guestCount"
                    name="guestCount"
                    type="text"
                    placeholder={t("e.g. 80\u2013120", "ej. 80\u2013120")}
                    className="field-line"
                  />
                </div>
              </div>

              {/* Message */}
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="section-label text-[0.65rem]">
                  {t("Tell us about your vision", "Cu\u00e9ntanos sobre tu visi\u00f3n")}
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder={t("Describe the vibe, theme, or anything specific you'd like...", "Describe el ambiente, tema o cualquier cosa espec\u00edfica que te gustar\u00eda...")}
                  className="field-line resize-none"
                />
              </div>

              {/* Error */}
              {status === "error" && (
                <p className="text-[var(--rose-400)] text-sm text-center">
                  {t("Something went wrong. Please try again or email us directly.", "Algo sali\u00f3 mal. Por favor intenta de nuevo o escr\u00edbenos directamente.")}
                </p>
              )}

              {/* Submit */}
              <div className="flex justify-center pt-2">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="btn-lav disabled:opacity-50 disabled:cursor-not-allowed min-w-[200px] justify-center"
                >
                  {status === "sending" ? t("Sending...", "Enviando...") : t("Send enquiry", "Enviar consulta")}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
