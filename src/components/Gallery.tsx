"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLang } from "./LanguageContext";

gsap.registerPlugin(ScrollTrigger);

const IMAGES = [
  { src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80",  label: "Whittaker Wedding",       aspect: "tall" },
  { src: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800&q=80",  label: "Sofia's Quinceañera",      aspect: "wide" },
  { src: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=80",  label: "Summer Birthday Bash",    aspect: "wide" },
  { src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",  label: "Apex Annual Gala",        aspect: "tall" },
  { src: "https://images.unsplash.com/photo-1510076857177-7470076d4098?w=800&q=80",  label: "Rivera Baby Shower",      aspect: "wide" },
  { src: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&q=80",  label: "Torres Anniversary",      aspect: "tall" },
  { src: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=800&q=80",  label: "Martinez Graduation",     aspect: "wide" },
  { src: "https://images.unsplash.com/photo-1481833761820-0509d3217039?w=800&q=80",  label: "Holiday Corporate Party", aspect: "tall" },
];

export default function Gallery() {
  const { t } = useLang();
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef    = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const items = gridRef.current?.querySelectorAll<HTMLElement>(".gallery-item");
      if (!items) return;

      // Set initial state
      gsap.set(items, {
        opacity: 0,
        scale: 0.92,
        filter: "grayscale(60%) blur(4px)",
      });

      // Staggered scroll reveal
      ScrollTrigger.batch(items, {
        start: "top 88%",
        onEnter: (batch) => {
          gsap.to(batch, {
            opacity: 1,
            scale: 1,
            filter: "grayscale(0%) blur(0px)",
            duration: 0.9,
            stagger: 0.08,
            ease: "power3.out",
          });
        },
      });

      // Hover depth effect — hovered item brightens, siblings dim
      items.forEach((item) => {
        const img     = item.querySelector<HTMLElement>("img");
        const overlay = item.querySelector<HTMLElement>(".gallery-hover");

        const onEnter = () => {
          gsap.to(item, { scale: 1.03, duration: 0.4, ease: "power2.out" });
          if (img) gsap.to(img, { scale: 1.06, duration: 0.6, ease: "power2.out" });
          if (overlay) gsap.to(overlay, { opacity: 1, duration: 0.3 });
          // Dim siblings
          items.forEach((sibling) => {
            if (sibling !== item) {
              gsap.to(sibling, { opacity: 0.65, duration: 0.3, ease: "power2.out" });
            }
          });
        };

        const onLeave = () => {
          gsap.to(item, { scale: 1, duration: 0.5, ease: "power2.out" });
          if (img) gsap.to(img, { scale: 1, duration: 0.6, ease: "power2.out" });
          if (overlay) gsap.to(overlay, { opacity: 0, duration: 0.3 });
          gsap.to(Array.from(items), { opacity: 1, duration: 0.4, ease: "power2.out" });
        };

        item.addEventListener("mouseenter", onEnter);
        item.addEventListener("mouseleave", onLeave);

        // Cleanup stored on element
        (item as HTMLElement & { _cleanup?: () => void })._cleanup = () => {
          item.removeEventListener("mouseenter", onEnter);
          item.removeEventListener("mouseleave", onLeave);
        };
      });
    }, sectionRef);

    // Capture grid ref value for cleanup closure
    const gridEl = gridRef.current;
    return () => {
      const items = gridEl?.querySelectorAll<HTMLElement>(".gallery-item");
      items?.forEach((item) => {
        (item as HTMLElement & { _cleanup?: () => void })._cleanup?.();
      });
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="relative bg-[var(--bg-mid)]"
      aria-label="Event gallery"
    >
      {/* Gradient fade from previous section into this one */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "160px", background: "linear-gradient(to bottom, var(--bg-base), var(--bg-mid))", pointerEvents: "none" }} />
      <div style={{ padding: "clamp(120px, 12vw, 180px) 0 clamp(80px, 10vw, 120px)" }}>
      <div className="container">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-4">
          <div>
            <p className="section-label mb-3">{t("Gallery", "Galer\u00eda")}</p>
            <h2 className="section-heading text-[clamp(2rem,4vw,3.25rem)]">
              {t("A glimpse of what's", "Una muestra de lo que es")}{" "}
              <em className="italic text-[var(--lav-300)]">{t("possible", "posible")}</em>
            </h2>
          </div>
          <p className="text-[var(--text-muted)] text-sm max-w-xs text-right hidden md:block">
            {t("Every photo tells a story we helped write.", "Cada foto cuenta una historia que ayudamos a escribir.")}
          </p>
        </div>

        {/* Masonry Grid */}
        <div ref={gridRef} className="masonry-grid">
            {IMAGES.map(({ src, label, aspect }, idx) => (
            <div
              key={idx}
              className="gallery-item masonry-item relative cursor-pointer group"
              style={{ isolation: "isolate", transformOrigin: "center" }}
              role="img"
              aria-label={label}
            >
              <div
                className={[
                  "relative overflow-hidden rounded-sm",
                  aspect === "tall" ? "h-[420px]" : "h-[260px]",
                ].join(" ")}
              >
                <Image
                  src={src}
                  alt={label}
                  fill
                  sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
                  className="object-cover object-center transition-transform duration-700"
                />

                {/* Hover overlay */}
                <div className="gallery-hover absolute inset-0 bg-gradient-to-t from-[rgba(12,10,20,0.88)] via-[rgba(12,10,20,0.3)] to-transparent opacity-0 flex items-end p-5">
                  <p className="text-[var(--text-primary)] font-display text-lg italic">
                    {label}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>{/* end masonry-grid */}
      </div>{/* end container */}
      </div>{/* end bg bar */}
    </section>
  );
}
