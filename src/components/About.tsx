"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLang } from "./LanguageContext";

gsap.registerPlugin(ScrollTrigger);

const ABOUT_IMAGE =
  "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=900&q=80";

export default function About() {
  const { t } = useLang();
  const sectionRef   = useRef<HTMLElement>(null);
  const pullQuoteRef = useRef<HTMLParagraphElement>(null);
  const imageRef     = useRef<HTMLDivElement>(null);
  const textRef      = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Pull quote wipe from left
      gsap.fromTo(
        pullQuoteRef.current,
        { clipPath: "inset(0 100% 0 0)", opacity: 0 },
        {
          clipPath: "inset(0 0% 0 0)",
          opacity: 1,
          duration: 1.2,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: pullQuoteRef.current,
            start: "top 80%",
          },
        }
      );

      // Image: diagonal clip reveal from bottom-left
      gsap.fromTo(
        imageRef.current,
        {
          clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
          scale: 1.08,
        },
        {
          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          scale: 1,
          duration: 1.3,
          ease: "power4.inOut",
          scrollTrigger: {
            trigger: imageRef.current,
            start: "top 75%",
          },
        }
      );

      // Image subtle parallax
      const imgEl = imageRef.current?.querySelector<HTMLElement>("img");
      if (imgEl) {
        gsap.to(imgEl, {
          y: -40,
          ease: "none",
          scrollTrigger: {
            trigger: imageRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.5,
          },
        });
      }

      // Text stagger from right
      gsap.fromTo(
        textRef.current?.children ?? [],
        { x: 40, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: textRef.current,
            start: "top 75%",
          },
        }
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="py-32 md:py-48 bg-[var(--bg-base)]"
      aria-label="About Santana & Co."
    >
      <div className="container">
        {/* ── PULL QUOTE ─────────────────────────────────────────────── */}
        <p
          ref={pullQuoteRef}
          className="font-display text-[clamp(1.75rem,4vw,3.25rem)] italic text-[var(--text-secondary)] leading-[1.2] max-w-[90%] mb-24 md:mb-32"
          style={{ opacity: 0 }}
        >
          &ldquo;{t(
            "Every celebration deserves to feel like a dream —",
            "Cada celebración merece sentirse como un sueño —"
          )}
          <em className="not-italic text-[var(--lav-300)]">
            {" "}{t("crafted for you, remembered forever.", "creada para ti, recordada por siempre.")}
          </em>
          &rdquo;
        </p>

        {/* ── 2-COLUMN EDITORIAL ─────────────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-start">
        {/* Image */}
        <div
          ref={imageRef}
          className="relative h-[480px] md:h-[620px] overflow-hidden rounded-sm"
          style={{ clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)" }}
        >
          <Image
            src={ABOUT_IMAGE}
            alt="Santana & Co. team planning a beautiful event"
            fill
            sizes="50vw"
            className="object-cover object-center"
          />
          {/* Lavender tint overlay */}
          <div className="absolute inset-0 bg-[rgba(155,136,189,0.08)]" />
        </div>

        {/* Text */}
        <div ref={textRef} className="flex flex-col gap-6 pt-4">
          <p className="section-label">{t("Our story", "Nuestra historia")}</p>

          <h2 className="section-heading text-[clamp(2rem,3.5vw,2.75rem)]">
            {t("We are", "Somos")}{" "}
            <span className="italic text-[var(--lav-300)]">Santana &amp; Co.</span>
          </h2>

          <p className="text-[var(--text-secondary)] text-[1.05rem] leading-loose">
            {t(
              "We believe that celebrations aren\u2019t just events \u2014 they\u2019re chapters in your family\u2019s story. With every detail we arrange, we\u2019re honoring the love, culture, and joy that make your occasion uniquely yours.",
              "Creemos que las celebraciones no son solo eventos \u2014 son cap\u00edtulos en la historia de tu familia. Con cada detalle que organizamos, honramos el amor, la cultura y la alegr\u00eda que hacen tu ocasi\u00f3n \u00fanicamente tuya."
            )}
          </p>

          <p className="text-[var(--text-secondary)] text-[1.05rem] leading-loose">
            {t(
              "From intimate backyard birthdays to grand quincea\u00f1era galas, we bring the same heart and precision to every table we set. No event is too small to deserve something beautiful.",
              "Desde cumplea\u00f1os \u00edntimos en el jard\u00edn hasta grandes galas de quincea\u00f1era, llevamos el mismo coraz\u00f3n y precisi\u00f3n a cada mesa que preparamos. Ning\u00fan evento es demasiado peque\u00f1o para merecer algo hermoso."
            )}
          </p>

        </div>
        </div>{/* end grid */}
      </div>{/* end container */}
    </section>
  );
}
