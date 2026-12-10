"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Añade animaciones de entrada a las páginas interiores (clínica, tratamientos, contacto…)
 * sin tocar su contenido: cada bloque aparece suavemente al entrar en pantalla.
 * La home tiene sus propias animaciones y no se toca aquí.
 */
export function AutoReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname === "/" || pathname?.startsWith("/admin")) return;
    if (typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const main = document.querySelector("main");
    if (!main) return;

    const targets: HTMLElement[] = [];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px -4% 0px" }
    );

    // Se repite varias veces por si parte del contenido tarda en montarse
    const scan = () => {
      const vh = window.innerHeight;
      const picked = new Set<HTMLElement>();
      // 1) Elementos de rejillas (tarjetas, columnas): entran escalonados
      main.querySelectorAll<HTMLElement>("section .grid > *").forEach((el) => picked.add(el));
      // 2) Bloques directos de cada sección que no contienen ya elementos elegidos
      main.querySelectorAll<HTMLElement>("section .container-custom > *").forEach((el) => {
        if (el.classList.contains("grid")) return;
        if (Array.from(picked).some((p) => el.contains(p))) return;
        picked.add(el);
      });
      picked.forEach((el) => {
        if (el.dataset.auto) return;
        if (el.offsetParent === null) return; // oculto en este tamaño de pantalla: no se toca
        if (el.closest(".reveal") || el.querySelector(".reveal")) return;
        if (Array.from(picked).some((p) => p !== el && p.contains(el))) return; // evita anidar
        if (el.getBoundingClientRect().top < vh * 0.9) return; // lo que ya se ve no se oculta
        const siblings = el.parentElement ? Array.from(el.parentElement.children) : [];
        const idx = Math.max(siblings.indexOf(el), 0);
        el.classList.add("reveal");
        el.dataset.dir = "up";
        el.dataset.auto = "1";
        el.style.transitionDelay = `${(idx % 4) * 90}ms`;
        targets.push(el);
        io.observe(el);
      });
    };
    scan();
    const timers = [400, 1200, 2500].map((ms) => window.setTimeout(scan, ms));
    // Salvaguarda: al cambiar el tamaño de la ventana se muestra todo, para que nada quede oculto
    const showAll = () => targets.forEach((t) => t.classList.add("is-visible"));
    window.addEventListener("resize", showAll);

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      window.removeEventListener("resize", showAll);
      io.disconnect();
      targets.forEach((t) => {
        t.classList.remove("reveal", "is-visible");
        delete t.dataset.dir;
        delete t.dataset.auto;
        t.style.transitionDelay = "";
      });
    };
  }, [pathname]);

  return null;
}
