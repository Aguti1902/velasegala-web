import Link from "next/link";
import { MAIN_TREATMENTS } from "@/lib/constants";
import { Drill, Smile, Sparkles, Droplet, Baby, Heart, Activity, Boxes, AlertCircle, ChevronRight, Scissors, ShieldAlert, SparklesIcon } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { ToothIcon } from "@/components/icons/ToothIcon";

// Mapa de iconos por tratamiento
const treatmentIcons: { [key: string]: React.ReactNode } = {
  "implantes-dentales-viladecans": <ToothIcon className="w-12 h-12" />,
  "ortodoncia-invisible-viladecans": <Smile className="w-12 h-12" />,
  "estetica-dental-viladecans": <Sparkles className="w-12 h-12" />,
  "blanqueamiento-dental-viladecans": <Droplet className="w-12 h-12" />,
  "odontopediatria-viladecans": <Baby className="w-12 h-12" />,
  "periodoncia-viladecans": <Heart className="w-12 h-12" />,
  "endodoncia-viladecans": <Activity className="w-12 h-12" />,
  "protesis-dentales-viladecans": <Boxes className="w-12 h-12" />,
  "cirugia-oral-viladecans": <Scissors className="w-12 h-12" />,
  "bruxismo-viladecans": <ShieldAlert className="w-12 h-12" />,
  "limpieza-dental-viladecans": <SparklesIcon className="w-12 h-12" />,
  "urgencias-dentales-viladecans": <AlertCircle className="w-12 h-12" />,
};

export function TreatmentsGrid() {
  return (
    <section className="section-padding bg-gradient-to-b from-stone-50 to-white">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
            Tratamientos Dentales en Viladecans
          </h2>
          <p className="text-lg text-slate-700 max-w-2xl mx-auto">
            <strong>Especialistas en cada área</strong> de la odontología con tecnología avanzada. Tratamientos personalizados para toda la familia.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MAIN_TREATMENTS.slice(0, 6).map((treatment, i) => (
            <Reveal key={treatment.slug} delay={(i % 3) * 120} direction="zoom" className="h-full">
              <Link
                href={`/tratamientos/${treatment.slug}`}
                className="group relative flex h-full flex-col overflow-hidden bg-white rounded-2xl p-8 border border-stone-200 hover:border-black hover:bg-neutral-950 hover:-translate-y-2 hover:shadow-2xl transition-all duration-500"
              >
                <span className="absolute right-6 top-5 text-5xl font-bold text-stone-100 group-hover:text-white/10 transition-colors duration-500 select-none">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="relative mb-5 p-3 bg-stone-100 rounded-xl inline-block self-start group-hover:bg-white group-hover:text-black group-hover:rotate-6 group-hover:scale-110 transition-all duration-500">
                  {treatmentIcons[treatment.slug]}
                </div>
                <h3 className="relative text-xl font-bold text-black group-hover:text-white mb-3 transition-colors duration-500">
                  {treatment.name}
                </h3>
                <p className="relative text-slate-600 group-hover:text-gray-300 text-sm leading-relaxed line-clamp-3 transition-colors duration-500">{treatment.excerpt}</p>
                <ChevronRight className="relative mt-auto pt-0 w-6 h-6 self-end text-stone-300 group-hover:text-white group-hover:translate-x-1 transition-all duration-500" />
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/tratamientos" className="btn-primary">
            Ver Todos los Tratamientos
          </Link>
        </div>
      </div>
    </section>
  );
}

