"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

/** Imagen de fondo que se mueve más despacio que la página (efecto de profundidad). */
export function ParallaxImage({
  src,
  alt = "",
  className = "",
  strength = 0.14,
}: {
  src: string;
  alt?: string;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    const host = el?.parentElement;
    if (!el || !host) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = host.getBoundingClientRect();
      if (r.bottom < -200 || r.top > window.innerHeight + 200) return;
      const offset = r.top + r.height / 2 - window.innerHeight / 2;
      el.style.transform = `translate3d(0, ${(-offset * strength).toFixed(1)}px, 0) scale(1.05)`;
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
  }, [strength]);

  return (
    <div ref={ref} className="absolute -inset-y-[18%] inset-x-0 will-change-transform" aria-hidden={alt ? undefined : true}>
      <Image src={src} alt={alt} fill sizes="100vw" quality={70} className={`object-cover ${className}`} />
    </div>
  );
}
