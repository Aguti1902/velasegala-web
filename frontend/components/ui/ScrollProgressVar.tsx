"use client";

import { useEffect } from "react";

/** Guarda en su elemento padre cuánto se ha desplazado (--p de 0 a 1) para animar con CSS. */
export function ScrollProgressVar() {
  useEffect(() => {
    const host = document.getElementById("hero-section");
    if (!host) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const h = host.offsetHeight || 1;
      const p = Math.min(Math.max(window.scrollY / (h * 0.9), 0), 1);
      host.style.setProperty("--p", p.toFixed(3));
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
  return null;
}
