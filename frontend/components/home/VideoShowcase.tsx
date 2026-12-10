"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

/**
 * Bloque de vídeo bajo la portada. Empieza como una tarjeta y crece hasta
 * ocupar todo el ancho al hacer scroll. Si el vídeo no está disponible,
 * se muestra la foto.
 */
export function VideoShowcase({ src, poster }: { src: string; poster: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    const box = boxRef.current;
    if (!wrap || !box) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = wrap.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 cuando asoma por abajo, 1 cuando su centro llega al centro de la pantalla
      const p = Math.min(Math.max((vh - rect.top) / (vh / 2 + rect.height / 2), 0), 1);
      const eased = 1 - Math.pow(1 - p, 3);
      box.style.transform = `scale(${0.8 + eased * 0.2})`;
      box.style.borderRadius = `${(1 - eased) * 40}px`;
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
  }, []);

  return (
    <section className="bg-neutral-950 overflow-hidden" aria-label="Vídeo de la clínica">
      <div ref={wrapRef}>
        <div
          ref={boxRef}
          className="relative w-full aspect-[4/3] md:aspect-video max-h-[calc(100svh-120px)] overflow-hidden will-change-transform"
        >
          <Image src={poster} alt="Clínica Dental Vela-Segalà en Viladecans" fill sizes="100vw" quality={75} className="object-cover" />
          <video
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={poster}
            onCanPlay={() => setReady(true)}
          >
            <source src={src} />
          </video>
        </div>
      </div>
    </section>
  );
}
