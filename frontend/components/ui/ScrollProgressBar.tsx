"use client";

import { useEffect, useRef } from "react";

/** Línea fina arriba de la página que indica cuánto se ha bajado. */
export function ScrollProgressBar() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      if (ref.current) ref.current.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div className="fixed inset-x-0 top-0 z-[70] h-[3px] pointer-events-none" aria-hidden="true">
      <div ref={ref} className="h-full w-full origin-left bg-white mix-blend-difference" style={{ transform: "scaleX(0)" }} />
    </div>
  );
}
