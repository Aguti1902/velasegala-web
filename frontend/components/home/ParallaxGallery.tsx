"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

const COLUMNS: { src: string; alt: string }[][] = [
  [
    { src: "/images/fotos-2026/DSC05352.jpg", alt: "Paciente sonriendo en la Clínica Vela-Segalà de Viladecans" },
    { src: "/images/fotos-2023/0Q1A7552.jpg", alt: "Microscopio dental de la clínica" },
  ],
  [
    { src: "/images/fotos-2026/DSC04928.jpg", alt: "Doctor preparándose para una intervención" },
    { src: "/images/fotos-2026/DSC05206.jpg", alt: "Escaneado intraoral 3D a una paciente" },
  ],
  [
    { src: "/images/fotos-2026/DSC06089.jpg", alt: "Alineador de ortodoncia invisible" },
    { src: "/images/fotos-2026/DSC05332.jpg", alt: "Higienista atendiendo a una paciente" },
  ],
];

const SPEEDS = [-70, 90, -40];

/** Mosaico de fotos en tres columnas que se mueven a distinta velocidad con el scroll. */
export function ParallaxGallery() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cols = Array.from(el.querySelectorAll<HTMLElement>("[data-col]"));
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (r.bottom < 0 || r.top > vh) return;
      const p = (vh - r.top) / (vh + r.height) - 0.5; // -0.5 … 0.5
      cols.forEach((c, i) => {
        c.style.transform = `translate3d(0, ${(p * 2 * SPEEDS[i]).toFixed(1)}px, 0)`;
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={ref} className="bg-neutral-950 overflow-hidden py-16 md:py-24" aria-label="La clínica en imágenes">
      <div className="container-custom">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {COLUMNS.map((col, ci) => (
            <div
              key={ci}
              data-col
              className={`space-y-4 md:space-y-6 will-change-transform ${ci === 1 ? "pt-16 md:pt-28" : ""} ${ci === 2 ? "hidden md:block" : ""}`}
            >
              {col.map((p) => (
                <div key={p.src} className="group relative aspect-[3/4] overflow-hidden rounded-3xl bg-neutral-900">
                  <Image
                    src={p.src}
                    alt={p.alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 50vw"
                    quality={72}
                    className="object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-110"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
