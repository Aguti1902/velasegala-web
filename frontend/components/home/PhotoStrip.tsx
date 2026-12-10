import Image from "next/image";

type Photo = { src: string; alt: string };

const ROW_1: Photo[] = [
  { src: "/images/fotos-2023/0Q1A7597.jpg", alt: "Fachada de la Clínica Dental Vela-Segalà en Viladecans" },
  { src: "/images/fotos-2023/0Q1A7704.jpg", alt: "Recepción de la clínica dental en Viladecans" },
  { src: "/images/fotos-2026/DSC05343.jpg", alt: "Higienista mostrando el resultado a una paciente" },
  { src: "/images/fotos-2023/0Q1A7761.jpg", alt: "Quirófano de la clínica dental en Viladecans" },
  { src: "/images/fotos-2023/0Q1A7552.jpg", alt: "Microscopio dental de última generación" },
  { src: "/images/fotos-2023/0Q1A7873.jpg", alt: "Equipo planificando un caso con diseño digital de sonrisa" },
  { src: "/images/fotos-2023/0Q1A7673.jpg", alt: "Sala de espera de la clínica dental" },
];

const ROW_2: Photo[] = [
  { src: "/images/fotos-2023/0Q1A7603.jpg", alt: "BORG Center Barcelona" },
  { src: "/images/fotos-2026/DSC05225.jpg", alt: "Escáner intraoral 3D" },
  { src: "/images/fotos-2023/0Q1A7929.jpg", alt: "Paciente en el TAC 3D de la clínica" },
  { src: "/images/fotos-2023/0Q1A7650.jpg", alt: "Auditorio de formación Vela-Segalà" },
  { src: "/images/fotos-2026/DSC04759.jpg", alt: "Doctor atendiendo a una paciente en el gabinete" },
  { src: "/images/fotos-2023/0Q1A7622.jpg", alt: "Sala de formación del BORG Center" },
  { src: "/images/fotos-2023/0Q1A7763.jpg", alt: "Lámpara quirúrgica del gabinete dental" },
];

function Row({ photos, reverse }: { photos: Photo[]; reverse?: boolean }) {
  const set = (hidden: boolean) => (
    <div
      className="flex shrink-0 gap-4 pr-4 animate-marquee-slow"
      style={reverse ? { animationDirection: "reverse" } : undefined}
      aria-hidden={hidden || undefined}
    >
      {photos.map((p) => (
        <div key={p.src} className="relative h-44 w-64 md:h-64 md:w-96 shrink-0 overflow-hidden rounded-2xl bg-neutral-200">
          <Image
            src={p.src}
            alt={hidden ? "" : p.alt}
            fill
            sizes="(min-width: 768px) 384px, 256px"
            quality={70}
            className="object-cover transition-transform duration-700 hover:scale-105"
          />
        </div>
      ))}
    </div>
  );
  return (
    <div className="flex w-max">
      {set(false)}
      {set(true)}
    </div>
  );
}

/** Dos filas de fotos de la clínica que se desplazan en sentidos opuestos. */
export function PhotoStrip({ className = "" }: { className?: string }) {
  return (
    <section className={`overflow-hidden py-10 md:py-14 ${className}`} aria-label="Fotos de la clínica">
      <div className="space-y-4">
        <Row photos={ROW_1} />
        <Row photos={ROW_2} reverse />
      </div>
    </section>
  );
}
