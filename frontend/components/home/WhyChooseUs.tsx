import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { WHY_CHOOSE_US } from "@/lib/constants";

export function WhyChooseUs() {
  return (
    <section className="relative section-padding bg-neutral-950 text-white overflow-hidden">
      <Image
        src="/images/dentadura-clinica-dental-viladecans.jpg"
        alt=""
        fill
        sizes="100vw"
        quality={70}
        className="object-cover opacity-50"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/40" aria-hidden="true" />
      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal className="lg:sticky lg:top-[170px]">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-[1.05]">
                ¿Por Qué Elegirnos?
              </h2>
              <p className="text-lg text-gray-300 max-w-md">
                <strong className="text-white">Clínica dental de referencia en Viladecans</strong> con más de 25 años
                cuidando de la salud bucodental de familias en la zona.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7 border-t border-white/20">
            {WHY_CHOOSE_US.slice(0, 3).map((item, index) => (
              <Reveal key={index} delay={index * 120}>
                <div className="group grid grid-cols-[auto_1fr] gap-6 md:gap-10 py-10 border-b border-white/20 transition-colors duration-500 hover:border-white">
                  <span className="text-5xl md:text-7xl font-bold leading-none text-white/25 tabular-nums transition-colors duration-500 group-hover:text-white">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold mb-3">{item.title}</h3>
                    <p className="text-gray-300 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
