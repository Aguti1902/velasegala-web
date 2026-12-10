import { Reveal } from "@/components/ui/Reveal";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { ParallaxImage } from "@/components/ui/ParallaxImage";
import { WHY_CHOOSE_US } from "@/lib/constants";

export function WhyChooseUs() {
  return (
    <section className="relative section-padding bg-neutral-950 text-white overflow-hidden">
      <ParallaxImage src="/images/dentadura-clinica-dental-viladecans.jpg" className="opacity-45" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/75 to-black/50" aria-hidden="true" />
      <div className="container-custom relative z-10">
        <div className="max-w-3xl mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-[1.1]">
            <SplitReveal text="¿Por Qué Elegirnos?" />
          </h2>
          <Reveal delay={150}>
            <p className="text-lg text-gray-300 max-w-xl">
              <strong className="text-white">Clínica dental de referencia en Viladecans</strong> con más de 25 años
              cuidando de la salud bucodental de familias en la zona.
            </p>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-2 gap-x-12 lg:gap-x-20 border-t border-white/20">
          {WHY_CHOOSE_US.map((item, index) => (
            <Reveal key={index} delay={(index % 2) * 120}>
              <div className="group grid grid-cols-[auto_1fr] gap-6 py-9 border-b border-white/20 h-full transition-colors duration-500 hover:border-white">
                <span className="text-3xl md:text-4xl font-bold leading-none text-white/25 tabular-nums transition-all duration-500 group-hover:text-white group-hover:-translate-y-1">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-xl md:text-2xl font-bold mb-3">{item.title}</h3>
                  <p className="text-gray-300 leading-relaxed">{item.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
