import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { MAIN_TREATMENTS } from "@/lib/constants";
import { ToothIcon } from "@/components/icons/ToothIcon";
import { SurgicalMaskIcon } from "@/components/icons/SurgicalMaskIcon";
import { 
  ArrowRight, 
  CheckCircle, 
  Smile, 
  Sparkles, 
  Sun,
  Baby,
  Activity,
  Zap,
  Package,
  Moon,
  Droplets,
  AlertTriangle
} from "lucide-react";

export const metadata: Metadata = {
  alternates: {
    canonical: '/tratamientos',
  },
  title: { absolute: "Tratamientos Dentales en Viladecans | Clínica Vela-Segalà" },
  description:
    "Todos los tratamientos dentales en Viladecans. Implantes dentales, ortodoncia invisible, estética dental, blanqueamiento, periodoncia, endodoncia y más.",
  keywords: [
    "tratamientos dentales viladecans",
    "dentista viladecans",
    "clínica dental viladecans",
    "implantes dentales viladecans",
    "ortodoncia viladecans",
    "estética dental viladecans",
  ],
  openGraph: {
    title: "Tratamientos Dentales en Viladecans | Clínica Vela-Segalà",
    description:
      "Todos los tratamientos dentales que necesitas. Especialistas con +25 años de experiencia.",
    images: ["/images/cabina-dentista-viladecans.jpg"],
  },
};

// Mapeo de iconos para cada tratamiento
const treatmentIcons: Record<string, React.ReactNode> = {
  "implantes-dentales-viladecans": <ToothIcon className="w-12 h-12" />,
  "ortodoncia-invisible-viladecans": <Smile className="w-12 h-12" />,
  "estetica-dental-viladecans": <Sparkles className="w-12 h-12" />,
  "blanqueamiento-dental-viladecans": <Sun className="w-12 h-12" />,
  "odontopediatria-viladecans": <Baby className="w-12 h-12" />,
  "periodoncia-viladecans": <Activity className="w-12 h-12" />,
  "endodoncia-viladecans": <Zap className="w-12 h-12" />,
  "protesis-dentales-viladecans": <Package className="w-12 h-12" />,
  "cirugia-oral-viladecans": <SurgicalMaskIcon className="w-12 h-12" />,
  "bruxismo-viladecans": <Moon className="w-12 h-12" />,
  "limpieza-dental-viladecans": <Droplets className="w-12 h-12" />,
  "urgencias-dentales-viladecans": <AlertTriangle className="w-12 h-12" />,
};

// Foto de marca de cada tratamiento
const treatmentImages: Record<string, string> = {
  "implantes-dentales-viladecans": "/images/implante-dental-modelo-viladecans.jpg",
  "ortodoncia-invisible-viladecans": "/images/ortodoncia-invisalign-viladecans.jpg",
  "estetica-dental-viladecans": "/images/diseno-sonrisa-digital-viladecans.jpg",
  "blanqueamiento-dental-viladecans": "/images/guia-color-blanqueamiento-viladecans.jpg",
  "odontopediatria-viladecans": "/images/odontopediatria-viladecans.jpg",
  "periodoncia-viladecans": "/images/modelo-3d-encias-implante-viladecans.jpg",
  "endodoncia-viladecans": "/images/endodoncia-viladecans.jpg",
  "protesis-dentales-viladecans": "/images/dentadura-clinica-dental-viladecans.jpg",
  "cirugia-oral-viladecans": "/images/cirugia-oral-preparacion-viladecans.jpg",
  "bruxismo-viladecans": "/images/bruxismo-viladecans.jpg",
  "limpieza-dental-viladecans": "/images/fotos-2023/0Q1A7793.jpg",
  "urgencias-dentales-viladecans": "/images/fotos-2026/DSC04759.jpg",
};

export default function TratamientosPage() {
  return (
    <>
      {/* Hero */}
      <section className="section-padding page-hero">
        <div className="container-custom">
          <Breadcrumbs
            items={[
              { name: "Tratamientos", href: "/tratamientos" },
            ]}
          />

          <div className="mt-8 max-w-4xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black mb-6">
              Tratamientos Dentales en Viladecans
            </h1>
            <p className="text-xl text-slate-700 mb-4 leading-relaxed">
              En la <strong>Clínica Dental Vela-Segalà en Viladecans</strong> ofrecemos todos los tratamientos 
              dentales que necesitas con tecnología de última generación y más de 25 años de experiencia.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              Desde implantes dentales y ortodoncia invisible hasta estética dental y tratamientos preventivos. 
              <strong> Diagnóstico completo</strong> y plan de tratamiento personalizado.
            </p>
          </div>
        </div>
      </section>

      {/* Grid de Tratamientos */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MAIN_TREATMENTS.map((treatment) => (
              <Link
                key={treatment.slug}
                href={`/tratamientos/${treatment.slug}`}
                className="group relative flex flex-col justify-end overflow-hidden rounded-3xl bg-neutral-950 text-white min-h-[460px] p-7"
              >
                <Image
                  src={treatmentImages[treatment.slug] || "/images/cabina-dentista-viladecans.jpg"}
                  alt={`${treatment.name} en Viladecans - Clínica Vela-Segalà`}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  quality={70}
                  className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/10" />

                {/* Icono */}
                <div className="absolute left-6 top-6 p-3 rounded-2xl border border-white/40 transition-all duration-500 group-hover:bg-white group-hover:text-black [&_svg]:w-7 [&_svg]:h-7">
                  {treatmentIcons[treatment.slug] || <ToothIcon className="w-12 h-12" />}
                </div>

                <div className="relative">
                  {/* Título */}
                  <h2 className="text-2xl font-bold mb-3 transition-transform duration-500 group-hover:-translate-y-1">
                    {treatment.name}
                  </h2>

                  {/* Descripción */}
                  <p className="text-white/75 text-sm mb-4 leading-relaxed line-clamp-3">
                    {treatment.excerpt}
                  </p>

                  {/* Keywords principales */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {treatment.keywords.slice(0, 2).map((keyword, idx) => (
                      <span
                        key={idx}
                        className="text-xs px-3 py-1 border border-white/25 text-white/80 rounded-full"
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>

                  {/* CTA */}
                  <div className="flex items-center gap-2 font-semibold group-hover:gap-4 transition-all">
                    Más información
                    <ArrowRight className="w-5 h-5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <p className="text-center text-slate-600 mt-10">
            También realizamos{" "}
            <Link href="/tratamientos/carillas-dentales-viladecans" className="underline font-semibold text-black">carillas dentales de porcelana y composite</Link>{" "}
            e{" "}
            <Link href="/tratamientos/implantes-carga-inmediata-viladecans" className="underline font-semibold text-black">implantes de carga inmediata</Link>.
          </p>
        </div>
      </section>

      {/* Por qué elegirnos */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
              ¿Por Qué Elegir Nuestra Clínica en Viladecans?
            </h2>
            <p className="text-lg text-slate-600">
              Somos tu clínica dental de confianza en Viladecans con la mejor tecnología y equipo profesional
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "+25 Años de Experiencia",
                description: "Doctores Xavier Vela y Maribel Segalà con experiencia internacional y formación continua",
              },
              {
                title: "Tecnología Avanzada",
                description: "Escáner 3D, TAC dental, microscopio, cirugía piezoeléctrica y diseño digital de sonrisa",
              },
              {
                title: "Diagnóstico Completo",
                description: "Diagnóstico completo y plan de tratamiento personalizado sin compromiso",
              },
              {
                title: "Financiación sin Intereses",
                description: "Hasta 12 meses sin intereses para todos los tratamientos dentales",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="flex items-center gap-2 mb-3">
                  <CheckCircle className="w-6 h-6 text-black flex-shrink-0" />
                  <h3 className="font-bold text-lg text-black">{item.title}</h3>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="section-padding cta-photo text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            ¿Necesitas un Tratamiento Dental?
          </h2>
          <p className="text-xl mb-4 text-gray-200 max-w-2xl mx-auto">
            Pide tu <strong>cita</strong> en nuestra clínica dental de Viladecans. 
            Te haremos un diagnóstico completo y te explicaremos el mejor tratamiento para tu caso.
          </p>
          <p className="text-base mb-8 text-gray-300 max-w-2xl mx-auto">
            Más de 25 años cuidando de la salud bucodental de las familias de Viladecans. 
            Financiación sin intereses disponible.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/pedir-cita"
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-black bg-white rounded-2xl hover:shadow-2xl hover:scale-105 transition-all"
            >
              Pedir Cita Ahora
            </Link>
            <Link
              href="/contacto"
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white bg-transparent border-2 border-white rounded-2xl hover:bg-white hover:text-black transition-all"
            >
              Contactar
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

