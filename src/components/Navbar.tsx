"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLang } from "./LanguageContext";

gsap.registerPlugin(ScrollTrigger);

const links = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lang, toggle: toggleLang } = useLang();

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      start: "80px top",
      onEnter: () => setVisible(true),
      onLeaveBack: () => setVisible(false),
    });

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReduced && navRef.current) {
      gsap.fromTo(
        navRef.current,
        { y: -20, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.6, ease: "power3.out",
          scrollTrigger: { start: "80px top", toggleActions: "play none none reverse" },
        }
      );
    }

    return () => { trigger.kill(); };
  }, []);

  // Animate dropdown open/close
  useEffect(() => {
    if (!dropdownRef.current) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = dropdownRef.current;

    if (mobileOpen) {
      el.style.display = "flex";
      if (!prefersReduced) {
        gsap.fromTo(el,
          { opacity: 0, y: -8, scale: 0.96 },
          { opacity: 1, y: 0, scale: 1, duration: 0.35, ease: "power3.out" }
        );
        // Stagger links
        const items = el.querySelectorAll<HTMLElement>(".mobile-link");
        gsap.fromTo(items,
          { opacity: 0, x: -12 },
          { opacity: 1, x: 0, duration: 0.3, stagger: 0.04, ease: "power2.out", delay: 0.1 }
        );
      } else {
        el.style.opacity = "1";
      }
    } else {
      if (!prefersReduced) {
        gsap.to(el, { opacity: 0, y: -8, scale: 0.96, duration: 0.25, ease: "power2.in", onComplete: () => { el.style.display = "none"; } });
      } else {
        el.style.display = "none";
      }
    }
  }, [mobileOpen]);

  const handleNav = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  const glassGradient = visible
    ? "linear-gradient(135deg, rgba(184,169,201,0.12) 0%, rgba(15,11,21,0.6) 50%, rgba(184,169,201,0.08) 100%)"
    : "linear-gradient(135deg, rgba(184,169,201,0.06) 0%, rgba(15,11,21,0.3) 50%, rgba(184,169,201,0.04) 100%)";

  return (
    <nav
      ref={navRef}
      aria-label="Main navigation"
      style={{
        opacity: 0,
        position: "fixed",
        top: "16px",
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 50,
      }}
    >
      {/* ── PILL BAR ─────────────────────────────────────────── */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          borderRadius: "100px",
          backdropFilter: "blur(40px) saturate(180%)",
          WebkitBackdropFilter: "blur(40px) saturate(180%)",
          background: glassGradient,
          border: "1px solid rgba(255,255,255,0.08)",
          boxShadow: visible ? "0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.06)" : "none",
          transition: "all 0.5s ease",
          position: "relative",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", padding: "6px 6px 6px 20px", gap: "2px" }}>
          {/* Logo */}
          <button
            onClick={() => { window.scrollTo({ top: 0, behavior: "smooth" }); setMobileOpen(false); }}
            style={{ padding: "6px 12px 6px 0", fontSize: "0.84rem", fontWeight: 600, color: "var(--text-primary)", whiteSpace: "nowrap", background: "none", border: "none", cursor: "pointer" }}
            aria-label="Scroll to top"
          >
            Santana &amp; Co.
          </button>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="mobile-hamburger"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            style={{
              display: "none",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              width: "36px",
              height: "36px",
              background: "rgba(255,255,255,0.06)",
              border: "none",
              borderRadius: "50%",
              cursor: "pointer",
              padding: 0,
              transition: "background 0.2s ease",
              position: "relative",
            }}
          >
            <span style={{
              display: "block", width: "16px", height: "1.5px", background: "var(--text-primary)", borderRadius: "2px",
              position: "absolute",
              transition: "all 0.3s ease",
              transform: mobileOpen ? "rotate(45deg)" : "translateY(-4px)",
            }} />
            <span style={{
              display: "block", width: "16px", height: "1.5px", background: "var(--text-primary)", borderRadius: "2px",
              position: "absolute",
              transition: "all 0.3s ease",
              opacity: mobileOpen ? 0 : 1,
            }} />
            <span style={{
              display: "block", width: "16px", height: "1.5px", background: "var(--text-primary)", borderRadius: "2px",
              position: "absolute",
              transition: "all 0.3s ease",
              transform: mobileOpen ? "rotate(-45deg)" : "translateY(4px)",
            }} />
          </button>

          {/* Language toggle */}
          <button
            onClick={toggleLang}
            aria-label={lang === "en" ? "Switch to Spanish" : "Cambiar a inglés"}
            className="lang-toggle"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "4px",
              padding: "4px 10px",
              fontSize: "0.7rem",
              fontWeight: 600,
              letterSpacing: "0.04em",
              color: "rgba(255,255,255,0.7)",
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "100px",
              cursor: "pointer",
              transition: "all 0.2s ease",
              textTransform: "uppercase",
              marginLeft: "4px",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.12)"; e.currentTarget.style.color = "#fff"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.06)"; e.currentTarget.style.color = "rgba(255,255,255,0.7)"; }}
          >
            <span style={{ fontSize: "0.8rem" }}>{lang === "en" ? "🌐" : "🌐"}</span>
            {lang === "en" ? "ES" : "EN"}
          </button>

          {/* Desktop divider */}
          <div className="hidden md:block" style={{ width: "1px", height: "16px", background: "rgba(255,255,255,0.1)", margin: "0 8px" }} />

          {/* Desktop links */}
          <div className="hidden md:flex items-center" style={{ gap: "2px" }}>
            {links.slice(0, 4).map(({ label, href }) => (
              <button
                key={href}
                onClick={() => handleNav(href)}
                style={{ padding: "6px 14px", fontSize: "0.8rem", color: "rgba(255,255,255,0.85)", fontWeight: 500, background: "none", border: "none", cursor: "pointer", borderRadius: "100px", transition: "all 0.2s ease", whiteSpace: "nowrap" }}
                onMouseEnter={(e) => { e.currentTarget.style.color = "#fff"; e.currentTarget.style.background = "rgba(255,255,255,0.1)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.85)"; e.currentTarget.style.background = "none"; }}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Desktop CTA */}
          <button
            onClick={() => handleNav("#contact")}
            className="hidden md:inline-flex"
            style={{
              padding: "8px 20px", marginLeft: "6px", fontSize: "0.8rem", fontWeight: 500, color: "white",
              background: "linear-gradient(135deg, var(--lav-500), var(--lav-400))",
              border: "none", borderRadius: "100px", cursor: "pointer", whiteSpace: "nowrap",
              transition: "all 0.2s ease", boxShadow: "0 2px 12px rgba(126,103,176,0.3)",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.boxShadow = "0 4px 20px rgba(126,103,176,0.5)"; e.currentTarget.style.transform = "scale(1.03)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.boxShadow = "0 2px 12px rgba(126,103,176,0.3)"; e.currentTarget.style.transform = "scale(1)"; }}
          >
            Let&apos;s Talk
          </button>
        </div>
      </div>

      {/* ── MOBILE DROPDOWN ──────────────────────────────────── */}
      <div
        ref={dropdownRef}
        className="md:hidden"
        style={{
          display: "none",
          opacity: 0,
          flexDirection: "column",
          gap: "4px",
          marginTop: "8px",
          padding: "16px",
          borderRadius: "20px",
          backdropFilter: "blur(40px) saturate(180%)",
          WebkitBackdropFilter: "blur(40px) saturate(180%)",
          background: "linear-gradient(135deg, rgba(184,169,201,0.12) 0%, rgba(15,11,21,0.7) 50%, rgba(184,169,201,0.08) 100%)",
          border: "1px solid rgba(255,255,255,0.08)",
          boxShadow: "0 16px 48px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06)",
        }}
      >
        {links.map(({ label, href }) => (
          <button
            key={href}
            onClick={() => handleNav(href)}
            className="mobile-link"
            style={{
              padding: "12px 16px",
              fontSize: "0.9rem",
              fontWeight: 500,
              color: "rgba(255,255,255,0.85)",
              background: "none",
              border: "none",
              borderRadius: "12px",
              cursor: "pointer",
              textAlign: "left",
              transition: "all 0.2s ease",
              opacity: 0,
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.06)"; e.currentTarget.style.color = "#fff"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "none"; e.currentTarget.style.color = "rgba(255,255,255,0.85)"; }}
          >
            {label}
          </button>
        ))}

        {/* Mobile language toggle */}
        <button
          onClick={toggleLang}
          className="mobile-link"
          style={{
            padding: "12px 16px",
            fontSize: "0.9rem",
            fontWeight: 500,
            color: "rgba(255,255,255,0.85)",
            background: "none",
            border: "none",
            borderRadius: "12px",
            cursor: "pointer",
            textAlign: "left",
            transition: "all 0.2s ease",
            opacity: 0,
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          🌐 {lang === "en" ? "Español" : "English"}
        </button>

        {/* Mobile CTA */}
        <button
          onClick={() => handleNav("#contact")}
          style={{
            marginTop: "8px",
            padding: "12px 20px",
            fontSize: "0.85rem",
            fontWeight: 500,
            color: "white",
            background: "linear-gradient(135deg, var(--lav-500), var(--lav-400))",
            border: "none",
            borderRadius: "100px",
            cursor: "pointer",
            textAlign: "center",
            boxShadow: "0 2px 12px rgba(126,103,176,0.3)",
          }}
        >
          Let&apos;s Talk
        </button>
      </div>
    </nav>
  );
}
