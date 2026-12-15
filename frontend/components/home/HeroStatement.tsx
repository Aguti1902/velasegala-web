"use client";

import { useEffect, useRef } from "react";

type Seg = { t: string; b?: boolean };

const PARAGRAPHS: Seg[][] = [
  [
    { t: "En " },
    { t: "Clínica Vela Segalà, en Viladecans", b: true },
    { t: ", entendemos la odontología como una combinación de conocimiento, precisión, tecnología y atención personalizada." },
  ],
  [
    { t: "Con más de 25 años de trayectoria, los " },
    { t: "doctores Xavier Vela y Maribel Segalà", b: true },
    { t: " lideran un equipo de profesionales especializados en ofrecer soluciones integrales para la salud y la estética de tu sonrisa." },
  ],
  [
    { t: "Nuestra experiencia en " },
    { t: "implantología y rehabilitación oral", b: true },
    { t: ", junto con nuestra apuesta por la innovación y la formación continuada, nos permite abordar cada caso desde una perspectiva global y personalizada." },
  ],
  [{ t: "Porque cada sonrisa es única y merece la mejor atención.", b: true }],
];

/**
 * Texto grande que se "enciende" palabra a palabra al hacer scroll (efecto tipo Apple).
 */
export function HeroStatement() {
  const wrapRef = useRef<HTMLElement>(null);
  const words = useRef<HTMLSpanElement[]>([]);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const els = words.current.filter(Boolean);
    const n = els.length;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((el) => (el.style.opacity = "1"));
      wrap.style.height = "auto";
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = wrap.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const p = Math.min(Math.max(-rect.top / (total || 1), 0), 1);
      els.forEach((el, i) => {
        const start = (i / n) * 0.9;
        const o = Math.min(Math.max((p - start) / 0.06, 0), 1);
        el.style.opacity = String(0.16 + o * 0.84);
      });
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

  let idx = 0;
  return (
    <section ref={wrapRef} className="relative bg-neutral-950 text-white h-[200vh] overflow-clip">
      <div className="sticky top-[120px] h-[calc(100svh-120px)] lg:top-[120px] flex items-center">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto space-y-[clamp(0.75rem,2.6vh,2rem)]">
            {PARAGRAPHS.map((para, pi) => (
              <p
                key={pi}
                className={
                  pi === PARAGRAPHS.length - 1
                    ? "text-[clamp(1.15rem,min(4.2vh,2.8vw+0.7rem),2.25rem)] font-semibold leading-tight tracking-tight pt-1"
                    : "text-[clamp(1rem,min(3.5vh,2.4vw+0.6rem),1.875rem)] font-medium leading-snug tracking-tight"
                }
              >
                {para.map((seg, si) =>
                  seg.t.split(/(\s+)/).map((tok, ti) => {
                    if (/^\s+$/.test(tok) || tok === "") return tok;
                    const i = idx++;
                    return (
                      <span
                        key={`${si}-${ti}`}
                        ref={(el) => {
                          if (el) words.current[i] = el;
                        }}
                        className={`stmt-word ${seg.b ? "font-bold" : ""}`}
                      >
                        {tok}
                      </span>
                    );
                  })
                )}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
