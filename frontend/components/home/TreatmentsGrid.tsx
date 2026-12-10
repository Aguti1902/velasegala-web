"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { MAIN_TREATMENTS } from "@/lib/constants";

// Foto de marca para cada tratamiento
const treatmentImages: { [key: string]: string } = {
  "implantes-dentales-viladecans": "/images/implante-dental-modelo-viladecans.jpg",
  "ortodoncia-invisible-viladecans": "/images/ortodoncia-invisalign-viladecans.jpg",
  "estetica-dental-viladecans": "/images/diseno-sonrisa-digital-viladecans.jpg",
  "blanqueamiento-dental-viladecans": "/images/guia-color-blanqueamiento-viladecans.jpg",
  "odontopediatria-viladecans": "/images/odontopediatria-viladecans.jpg",
  "periodoncia-viladecans": "/images/modelo-3d-encias-implante-viladecans.jpg",
};

/**
 * Galería de tratamientos. En ordenador la sección se queda fija y las fotos
 * avanzan en horizontal con el scroll; en móvil se desliza con el dedo.
 */
export function TreatmentsGrid() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const mqDesktop = window.matchMedia("(min-width: 1024px)");
    const mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const decide = () => setPinned(mqDesktop.matches && !mqReduce.matches);
    decide();
    mqDesktop.addEventListener("change", decide);
    return () => mqDesktop.removeEventListener("change", decide);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    if (!pinned) {
      track.style.transform = "";
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = section.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const p = Math.min(Math.max(-rect.top / (total || 1), 0), 1);
      const max = track.scrollWidth - window.innerWidth;
      track.style.transform = `translate3d(${-p * Math.max(max, 0)}px,0,0)`;
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [pinned]);

  const items = MAIN_TREATMENTS.slice(0, 6);

  return (
    <section
      ref={sectionRef}
      className={`relative bg-neutral-950 text-white ${pinned ? "h-[340vh]" : "py-20"}`}
    >
      <div
        className={
          pinned
            ? "sticky top-[120px] h-[calc(100vh-120px)] flex flex-col justify-center overflow-hidden"
            : ""
        }
      >
        <div className="container-custom mb-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2 className="text-3xl md:text-4xl font-bold leading-[1.1] max-w-xl">
              Tratamientos Dentales en Viladecans
            </h2>
            <p className="text-base md:text-lg text-white/70 max-w-md">
              <strong className="text-white">Especialistas en cada área</strong> de la odontología con tecnología avanzada. Tratamientos personalizados para toda la familia.
            </p>
          </div>
          {pinned && (
            <div className="mt-8 h-px w-full bg-white/15">
              <div ref={barRef} className="h-px w-full origin-left bg-white" style={{ transform: "scaleX(0)" }} />
            </div>
          )}
        </div>

        <div
          ref={trackRef}
          className={`flex gap-5 lg:gap-7 px-4 sm:px-6 lg:px-[max(2rem,calc((100vw-1280px)/2+2rem))] will-change-transform ${
            pinned ? "w-max" : "overflow-x-auto snap-x snap-mandatory pb-4 [scrollbar-width:none]"
          }`}
        >
          {items.map((treatment, i) => (
            <Link
              key={treatment.slug}
              href={`/tratamientos/${treatment.slug}`}
              className="group relative shrink-0 snap-center w-[80vw] sm:w-[420px] lg:w-[32vw] lg:max-w-[520px] h-[60vh] min-h-[400px] lg:min-h-0 lg:h-[min(50vh,500px)] overflow-hidden rounded-3xl bg-neutral-900"
            >
              <Image
                src={treatmentImages[treatment.slug]}
                alt={`${treatment.name} en Viladecans - Clínica Vela-Segalà`}
                fill
                sizes="(min-width: 1024px) 32vw, 80vw"
                quality={70}
                className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              <span className="absolute left-7 top-6 text-sm font-semibold tracking-[0.2em] text-white/70">
                {String(i + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
              </span>
              <span className="absolute right-6 top-5 flex h-12 w-12 items-center justify-center rounded-full border border-white/40 backdrop-blur-sm transition-all duration-500 group-hover:bg-white group-hover:text-black group-hover:rotate-45">
                <ArrowUpRight className="h-5 w-5" />
              </span>
              <div className="absolute inset-x-0 bottom-0 p-7">
                <h3 className="text-xl md:text-2xl font-bold mb-3 transition-transform duration-500 group-hover:-translate-y-1">
                  {treatment.name}
                </h3>
                <p className="text-sm text-white/75 leading-relaxed line-clamp-3">{treatment.excerpt}</p>
              </div>
            </Link>
          ))}

          {/* Última tarjeta: ver todos */}
          <Link
            href="/tratamientos"
            className="group relative shrink-0 snap-center w-[80vw] sm:w-[420px] lg:w-[26vw] lg:max-w-[420px] h-[60vh] min-h-[400px] lg:min-h-0 lg:h-[min(50vh,500px)] rounded-3xl border border-white/20 flex flex-col items-center justify-center gap-6 text-center p-8 hover:bg-white hover:text-black transition-colors duration-500"
          >
            <span className="flex h-20 w-20 items-center justify-center rounded-full border border-current transition-transform duration-500 group-hover:rotate-45">
              <ArrowUpRight className="h-8 w-8" />
            </span>
            <span className="text-xl md:text-2xl font-bold leading-tight">Ver Todos los Tratamientos</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
