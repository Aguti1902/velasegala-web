"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

/**
 * Fondo de la portada: foto con zoom lento y, encima, el vídeo de la clínica.
 * Si el vídeo no carga, se queda la foto animada.
 */
export function HeroVideo({ poster, src, srcMobile }: { poster: string; src?: string; srcMobile?: string }) {
  const [ready, setReady] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Si el vídeo ya estaba listo antes de que la página terminara de arrancar, lo mostramos igualmente
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (v.readyState >= 3) setReady(true);
    v.play().catch(() => {});
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden bg-neutral-950 hero-bg" aria-hidden="true">
      <Image
        src={poster}
        alt=""
        fill
        priority
        sizes="100vw"
        quality={75}
        className="object-cover animate-kenburns"
      />
      {src && (
      <video
        ref={videoRef}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster={poster}
        onCanPlay={() => setReady(true)}
        onPlaying={() => setReady(true)}
      >
        {srcMobile && <source src={srcMobile} media="(max-width: 767px)" type="video/mp4" />}
        <source src={src} type="video/mp4" />
      </video>
      )}
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />
    </div>
  );
}
