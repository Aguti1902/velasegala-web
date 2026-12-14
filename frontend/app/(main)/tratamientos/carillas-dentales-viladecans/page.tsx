import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { FAQSchema } from "@/components/seo/FAQSchema";
import { ServiceSchema } from "@/components/seo/ServiceSchema";
import { CLINIC_INFO } from "@/lib/constants";
import { Sparkles, CheckCircle, Clock, Shield, Award, Users, Smile, ChevronRight, Phone, MapPin } from "lucide-react";

const TREATMENT_FAQS = [
  {
    question: "¿Qué son las carillas dentales?",
    answer:
      "Las carillas dentales son láminas muy finas de porcelana o de composite que se adhieren a la cara visible de los dientes para mejorar su forma, color, tamaño y alineación. Permiten transformar la sonrisa de forma mínimamente invasiva. En nuestra clínica de Viladecans estudiamos tu caso y te explicamos qué tipo de carilla encaja mejor contigo.",
  },
  {
    question: "¿Qué diferencia hay entre las carillas de porcelana y las de composite?",
    answer:
      "Las carillas de porcelana se fabrican a medida en el laboratorio, son más resistentes y mantienen mejor el color; con los cuidados adecuados pueden durar entre 10 y 20 años. Las carillas de composite se modelan directamente sobre el diente en una sola sesión, no requieren tallado y son una alternativa más económica, con una duración aproximada de 5 a 7 años.",
  },
  {
    question: "¿Hay que tallar o limar los dientes para poner carillas?",
    answer:
      "Depende del caso. Las carillas de porcelana requieren un tallado mínimo del esmalte (0,5-0,7 mm) o incluso ninguno. Las carillas de composite no requieren tallado. Siempre aplicamos técnicas conservadoras para preservar al máximo tu diente natural.",
  },
  {
    question: "¿Duele ponerse carillas dentales?",
    answer:
      "No, la colocación de carillas es prácticamente indolora. Cuando hace falta preparar mínimamente el diente se puede hacer con anestesia local. Después de la colocación no hay dolor ni molestias.",
  },
  {
    question: "¿Puedo ver el resultado antes de ponerme las carillas?",
    answer:
      "Sí. Trabajamos con diseño de sonrisa digital (DSD) y escáner intraoral 3D, de modo que puedes ver cómo quedará tu sonrisa antes de empezar el tratamiento. Elegimos contigo el color, la forma y el tamaño de las carillas.",
  },
  {
    question: "¿Cuánto tiempo se tarda en tener las carillas puestas?",
    answer:
      "Las carillas de composite se realizan en una sola sesión. En las carillas de porcelana el proceso completo suele llevar de 2 a 4 semanas, porque incluye el estudio, el diseño digital, la fabricación a medida y la colocación.",
  },
  {
    question: "¿Se pueden financiar las carillas dentales?",
    answer:
      "Sí, ofrecemos financiación sin intereses hasta en 12 meses para tratamientos de estética dental, y opciones a más largo plazo. Te entregamos un presupuesto detallado y sin compromiso antes de empezar.",
  },
];

export const metadata: Metadata = {
  alternates: {
    canonical: '/tratamientos/carillas-dentales-viladecans',
  },
  title: { absolute: "Carillas Dentales en Viladecans | Porcelana y Composite" },
  description:
    "Carillas dentales en Viladecans: de porcelana y de composite, con diseño de sonrisa digital para ver el resultado antes de empezar. Más de 25 años de experiencia.",
  keywords: [
    "carillas dentales viladecans",
    "carillas viladecans",
    "carillas de porcelana viladecans",
    "carillas de composite viladecans",
    "carillas cerámica viladecans",
    "diseño de sonrisa viladecans",
  ],
  openGraph: {
    title: "Carillas Dentales en Viladecans | Porcelana y Composite",
    description:
      "Carillas de porcelana y de composite en Viladecans, con diseño de sonrisa digital. Especialistas con más de 25 años de experiencia.",
    images: ["/images/estetica-dental-viladecans.jpg"],
  },
};

export default function CarillasDentalesPage() {
  return (
    <>
      <FAQSchema faqs={TREATMENT_FAQS} />
      <ServiceSchema
        name="Carillas Dentales en Viladecans"
        description={String(metadata.description ?? "")}
        path="/tratamientos/carillas-dentales-viladecans"
      />

      {/* Hero */}
      <section className="section-padding page-hero">
        <div className="container-custom">
          <Breadcrumbs
            items={[
              { name: "Tratamientos", href: "/tratamientos" },
              {
                name: "Carillas Dentales Viladecans",
                href: "/tratamientos/carillas-dentales-viladecans",
              },
            ]}
          />

          <div className="mt-8 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block border border-neutral-900 text-neutral-900 px-4 py-1.5 rounded-full text-xs font-semibold tracking-[0.16em] uppercase mb-5">
                CARILLAS DE PORCELANA Y COMPOSITE
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-black mb-6">
                Carillas Dentales en Viladecans
              </h1>
              <p className="text-xl text-slate-700 mb-4 leading-relaxed">
                Mejora el color, la forma y la alineación de tus dientes con <strong>carillas dentales en
                Viladecans</strong>. Los doctores Xavier Vela y Maribel Segalà son <strong>especialistas en
                rehabilitaciones estéticas</strong> con más de 25 años de experiencia.
              </p>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Trabajamos con <strong>carillas de porcelana</strong> y <strong>carillas de composite</strong>,
                y con <strong>diseño de sonrisa digital (DSD)</strong> para que veas el resultado antes de
                empezar. Técnicas mínimamente invasivas y resultados naturales.
              </p>

              <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 shadow-lg mb-6 border border-gray-200">
                <div className="mb-4">
                  <div className="flex items-center gap-2 text-sm text-slate-600 mb-1">
                    <Clock className="w-4 h-4" />
                    Duración del tratamiento
                  </div>
                  <div className="text-3xl font-bold text-black">
                    De 1 sesión a 2-4 semanas
                  </div>
                  <div className="text-xs text-slate-500">Según el tipo de carilla (composite o porcelana)</div>
                </div>
                <div className="space-y-2 text-sm text-slate-700">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 flex-shrink-0" />
                    Diseño digital y presupuesto sin compromiso
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 flex-shrink-0" />
                    Carillas de porcelana y de composite
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 flex-shrink-0" />
                    Tallado mínimo o sin tallado
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 flex-shrink-0" />
                    Financiación sin intereses hasta 12 meses
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/pedir-cita" className="btn-primary text-center">
                  Pedir Cita
                </Link>
                <a
                  href={`tel:${CLINIC_INFO.phone}`}
                  className="btn-secondary text-center"
                >
                  Llamar: {CLINIC_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="aspect-[4/3] bg-gradient-to-br from-gray-100 to-gray-50 rounded-3xl overflow-hidden shadow-xl relative">
              <Image
                src="/images/estetica-dental-viladecans.jpg"
                alt="Guía de color para carillas dentales en Viladecans - Clínica Vela-Segalà"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Tipos de carillas */}
      <section className="section-padding bg-white">
        <div className="container-custom max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
            Tipos de Carillas Dentales en Viladecans
          </h2>
          <p className="text-lg text-slate-700 mb-8 leading-relaxed">
            Las carillas son el tratamiento estrella de la{" "}
            <Link href="/tratamientos/estetica-dental-viladecans" className="underline font-semibold text-black">
              estética dental
            </Link>
            . En nuestra <strong>clínica dental de Viladecans</strong> valoramos tu caso y te recomendamos
            el tipo de carilla más adecuado para ti.
          </p>

          <div className="space-y-6">
            <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                <Sparkles className="w-6 h-6" />
                Carillas de Porcelana
              </h3>
              <p className="text-slate-700 leading-relaxed mb-3">
                Las <strong>carillas de porcelana</strong> (o carillas de cerámica) son láminas ultrafinas
                (0,3-0,7 mm) que se adhieren a la cara visible del diente para corregir imperfecciones
                estéticas. Permiten cambiar el color, la forma, el tamaño y la alineación de los dientes de
                forma mínimamente invasiva.
              </p>
              <p className="text-slate-700 leading-relaxed">
                Utilizamos porcelana feldespática de máxima calidad, que imita la translucidez y el brillo
                del esmalte natural. Con el mantenimiento adecuado duran entre 10 y 20 años.
              </p>
            </div>

            <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                <CheckCircle className="w-6 h-6" />
                Carillas de Composite
              </h3>
              <p className="text-slate-700 leading-relaxed mb-3">
                Las <strong>carillas de composite</strong> son una alternativa más económica y rápida. Se
                realizan directamente en boca, en una sola sesión, con resinas compuestas estéticas de alta
                calidad.
              </p>
              <p className="text-slate-700 leading-relaxed">
                Son ideales para correcciones estéticas menores: cerrar diastemas, alargar dientes
                desgastados, cambiar la forma o mejorar el color. No requieren tallado dental y duran de
                5 a 7 años.
              </p>
            </div>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-black mt-14 mb-6">
            ¿Qué se Puede Corregir con Carillas?
          </h2>
          <ul className="space-y-3 text-lg text-slate-700">
            {[
              "Dientes oscurecidos o con manchas que no mejoran con un blanqueamiento",
              "Separaciones entre dientes (diastemas)",
              "Dientes desgastados, cortos o con pequeñas fracturas",
              "Dientes con forma o tamaño irregular",
              "Pequeñas alteraciones de la alineación",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 flex-shrink-0 mt-1" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="text-lg text-slate-700 mt-6 leading-relaxed">
            Si solo quieres aclarar el tono de tus dientes, quizá te baste con un{" "}
            <Link href="/tratamientos/blanqueamiento-dental-viladecans" className="underline font-semibold text-black">
              blanqueamiento dental profesional
            </Link>
            . Y si los dientes están muy apiñados o mal posicionados, lo indicado suele ser corregirlos
            antes con{" "}
            <Link href="/tratamientos/ortodoncia-invisible-viladecans" className="underline font-semibold text-black">
              ortodoncia invisible
            </Link>
            . En la visita de valoración te explicamos la mejor opción en tu caso.
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-black mt-14 mb-6">
            Cómo es el Tratamiento Paso a Paso
          </h2>
          <ol className="space-y-4 text-lg text-slate-700">
            {[
              {
                title: "Estudio y diseño de sonrisa digital",
                text: "Analizamos tu sonrisa con fotografía digital y escáner intraoral 3D. Con el diseño de sonrisa digital (DSD) ves el resultado previsto antes de empezar.",
              },
              {
                title: "Elección de color, forma y material",
                text: "Elegimos contigo el color, la forma y el tamaño de las carillas, y si son de porcelana o de composite.",
              },
              {
                title: "Preparación mínima del diente",
                text: "Las carillas de porcelana requieren un tallado mínimo (0,5-0,7 mm) o incluso nulo. Las de composite no requieren tallado.",
              },
              {
                title: "Colocación y ajuste",
                text: "Las carillas de composite se terminan en una sesión. Las de porcelana se fabrican a medida y se cementan cuando están listas.",
              },
              {
                title: "Revisiones",
                text: "Con una buena higiene y revisiones periódicas en la clínica, las carillas se mantienen en buen estado durante años.",
              },
            ].map((step, index) => (
              <li key={step.title} className="flex items-start gap-4">
                <span className="flex-shrink-0 w-9 h-9 rounded-full bg-black text-white flex items-center justify-center font-bold text-base">
                  {index + 1}
                </span>
                <span>
                  <strong className="text-black">{step.title}.</strong> {step.text}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Ventajas */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-8 text-center">
            Ventajas de las Carillas Dentales en Vela-Segalà
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: <Smile className="w-10 h-10" />,
                title: "Sonrisa Natural y Armónica",
                description:
                  "Diseñamos tus carillas teniendo en cuenta las proporciones de tu rostro y tus facciones. Resultados naturales, sin aspecto artificial.",
              },
              {
                icon: <Shield className="w-10 h-10" />,
                title: "Mínimamente Invasivo",
                description:
                  "Tallado mínimo (0,5-0,7 mm) o nulo. Preservamos al máximo tu estructura dental natural con técnicas conservadoras.",
              },
              {
                icon: <Clock className="w-10 h-10" />,
                title: "Resultados Rápidos",
                description:
                  "Las carillas de composite se realizan en una sola sesión, y las de porcelana en 2-4 semanas.",
              },
              {
                icon: <Award className="w-10 h-10" />,
                title: "Materiales de Calidad",
                description:
                  "Porcelana feldespática de máxima calidad y composites estéticos de última generación. Materiales biocompatibles y duraderos.",
              },
              {
                icon: <Users className="w-10 h-10" />,
                title: "Especialistas con +25 Años",
                description:
                  "Los doctores Vela y Segalà son especialistas en rehabilitaciones estéticas complejas con formación internacional.",
              },
              {
                icon: <Sparkles className="w-10 h-10" />,
                title: "Lo Ves Antes de Empezar",
                description:
                  "Diseño de sonrisa digital (DSD), escáner intraoral 3D y planificación virtual para ver el resultado final antes del tratamiento.",
              },
            ].map((benefit, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-shadow">
                <div className="mb-4 p-3 bg-gray-50 rounded-xl inline-block">
                  {benefit.icon}
                </div>
                <h3 className="font-bold text-lg text-black mb-3">
                  {benefit.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-slate-600 mt-10 max-w-3xl mx-auto">
            Estamos en {CLINIC_INFO.address.street}, en Viladecans, a pocos minutos de Gavà,
            Castelldefels y Sant Boi de Llobregat.
          </p>
        </div>
      </section>

      {/* FAQs */}
      <section className="section-padding bg-white">
        <div className="container-custom max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-4 text-center">
            Preguntas Frecuentes sobre Carillas Dentales
          </h2>
          <p className="text-center text-slate-600 mb-8">
            Resolvemos las dudas más habituales sobre carillas dentales en Viladecans.
          </p>
          <div className="space-y-4">
            {TREATMENT_FAQS.map((faq, index) => (
              <details
                key={index}
                className="bg-gray-50 rounded-xl p-6 group cursor-pointer shadow-md hover:shadow-lg transition-shadow"
              >
                <summary className="font-bold text-lg text-black list-none flex items-center justify-between">
                  {faq.question}
                  <ChevronRight className="w-5 h-5 group-open:rotate-90 transition-transform" />
                </summary>
                <p className="mt-4 text-slate-600 leading-relaxed">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="section-padding cta-photo text-white">
        <div className="container-custom text-center">
          <Sparkles className="w-16 h-16 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            ¿Quieres Saber si las Carillas son para Ti?
          </h2>
          <p className="text-xl mb-4 text-gray-200 max-w-2xl mx-auto">
            Pide tu <strong>primera visita</strong> en nuestra clínica dental de Viladecans y te 
            haremos un diseño de sonrisa digital para que veas el resultado antes de empezar.
          </p>
          <p className="text-base mb-8 text-gray-300 max-w-2xl mx-auto">
            <strong>Especialistas en carillas dentales en Viladecans</strong> con más de 25 años de experiencia. 
            Financiación sin intereses disponible.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/pedir-cita"
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-black bg-white rounded-2xl hover:shadow-2xl hover:scale-105 transition-all"
            >
              Pedir Cita Ahora
            </Link>
            <a
              href={`tel:${CLINIC_INFO.phone}`}
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white bg-transparent border-2 border-white rounded-2xl hover:bg-white hover:text-black transition-all"
            >
              <Phone className="w-5 h-5 mr-2" />
              {CLINIC_INFO.phoneDisplay}
            </a>
          </div>
          <p className="mt-6 text-sm text-gray-400">
            <MapPin className="w-4 h-4 inline mr-1" />
            {CLINIC_INFO.address.street}, {CLINIC_INFO.address.city} • Financiación sin intereses • Diseño digital 3D
          </p>
        </div>
      </section>
    </>
  );
}

