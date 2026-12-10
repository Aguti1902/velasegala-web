"use client";

import { useEffect, useRef, useState } from "react";

/** Titular cuyas palabras suben una a una desde detrás de una máscara al entrar en pantalla. */
export function SplitReveal({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const words = text.split(" ");
  return (
    <span ref={ref} className={`split-reveal ${visible ? "is-visible" : ""} ${className}`}>
      {words.map((w, i) => (
        <span key={i} className="mask-w">
          <span style={{ transitionDelay: `${i * 70}ms` }}>
            {w}
            {i < words.length - 1 ? " " : ""}
          </span>
        </span>
      ))}
    </span>
  );
}
