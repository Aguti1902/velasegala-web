import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { WHY_CHOOSE_US } from "@/lib/constants";
import { Award, Microscope, Gift, CreditCard, Heart, DollarSign } from "lucide-react";

const whyChooseUsIcons = [
  <Award className="w-10 h-10" key="1" />,
  <Microscope className="w-10 h-10" key="2" />,
  <Gift className="w-10 h-10" key="3" />,
  <CreditCard className="w-10 h-10" key="4" />,
  <Heart className="w-10 h-10" key="5" />,
  <DollarSign className="w-10 h-10" key="6" />,
];

export function WhyChooseUs() {
  return (
    <section className="relative section-padding bg-neutral-950 text-white overflow-hidden">
      <Image
        src="/images/dentadura-clinica-dental-viladecans.jpg"
        alt=""
        fill
        sizes="100vw"
        quality={70}
        className="object-cover opacity-60"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/45 to-black/75" aria-hidden="true" />
      <div className="container-custom relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            ¿Por Qué Elegirnos?
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            <strong>Clínica dental de referencia en Viladecans</strong> con más de 25 años 
            cuidando de la salud bucodental de familias en la zona.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {WHY_CHOOSE_US.slice(0, 3).map((item, index) => (
            <Reveal key={index} delay={index * 140} direction="zoom" className="h-full">
            <div
              className="h-full hover:-translate-y-2 bg-white/[0.06] backdrop-blur-sm border border-white/15 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300"
            >
              <div className="mb-4 p-3 bg-white text-black rounded-xl inline-block">
                {whyChooseUsIcons[index]}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                {item.title}
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed line-clamp-4">{item.description}</p>
            </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

