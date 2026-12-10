"use client";

import { useState } from "react";
import Image from "next/image";

/**
 * Fondo de la portada: foto con zoom lento y, encima, el vídeo de la clínica.
 * Si el vídeo no carga, se queda la foto animada.
 */
export function HeroVideo({ poster, src }: { poster: string; src?: string }) {
  const [ready, setReady] = useState(false);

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
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster={poster}
        onCanPlay={() => setReady(true)}
      >
        <source src={src} />
      </video>
      )}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />
    </div>
  );
}
