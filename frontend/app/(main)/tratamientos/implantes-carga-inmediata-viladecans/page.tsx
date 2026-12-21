import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { FAQSchema } from "@/components/seo/FAQSchema";
import { ServiceSchema } from "@/components/seo/ServiceSchema";
import { CLINIC_INFO } from "@/lib/constants";
import { Zap, CheckCircle, Clock, Shield, Smile, Microscope, Users, ChevronRight, Phone, MapPin } from "lucide-react";

const PATH = "/tratamientos/implantes-carga-inmediata-viladecans";

const TREATMENT_FAQS = [
  {
    question: "¿Qué son los implantes de carga inmediata?",
    answer:
      "Son implantes dentales sobre los que se coloca una prótesis fija provisional el mismo día de la cirugía, en lugar de esperar varios meses sin diente. A menudo el implante se pone en la misma cita en la que se extrae el diente dañado (implante inmediato). Por eso también se conoce como \"dientes en el día\" o \"dientes fijos en un día\".",
  },
  {
    question: "¿De verdad puedo salir de la clínica con dientes fijos el mismo día?",
    answer:
      "En los casos adecuados, sí: colocamos el implante y una prótesis provisional fija en la misma cita, para que salgas de la clínica con dientes. La prótesis definitiva se coloca más adelante, cuando el implante se ha integrado con el hueso, un proceso que suele tardar entre 2 y 4 meses.",
  },
  {
    question: "¿Cualquier persona puede hacerse implantes de carga inmediata?",
    answer:
      "No siempre. Depende sobre todo de la cantidad y la calidad del hueso y del estado general de la boca. Lo valoramos en la primera visita con un escáner 3D. Si en tu caso no es lo más indicado, te proponemos un implante convencional o, cuando falta hueso, técnicas como el injerto de hueso o la elevación de seno.",
  },
  {
    question: "¿Duele la intervención?",
    answer:
      "No. La cirugía se realiza con anestesia local, por lo que no se siente dolor durante la colocación del implante. Después puede haber molestias leves durante 2 o 3 días, que se controlan con analgésicos habituales. Para pacientes con miedo o ansiedad ofrecemos sedación consciente.",
  },
  {
    question: "¿Se pueden reponer todos los dientes con implantes?",
    answer:
      "Sí. Para reponer todos los dientes de una arcada trabajamos con prótesis completas fijas sobre 4 a 6 implantes (tipo All-on-4 o All-on-6). En la visita de valoración estudiamos si en tu caso puede hacerse con carga inmediata.",
  },
  {
    question: "¿Qué marca de implantes utilizáis?",
    answer:
      "En nuestra clínica dental de Viladecans trabajamos con implantes de la marca Klockner, también en los tratamientos de carga inmediata.",
  },
  {
    question: "¿Cuánto cuesta y se puede financiar?",
    answer:
      "El precio depende del número de implantes, del tipo de prótesis y de si hace falta regenerar hueso. Tras el estudio te entregamos un presupuesto detallado y sin compromiso. Ofrecemos financiación sin intereses hasta en 12 meses y opciones a más largo plazo.",
  },
];

export const metadata: Metadata = {
  alternates: {
    canonical: PATH,
  },
  title: { absolute: "Implantes de Carga Inmediata en Viladecans | Dientes en un Día" },
  description:
    "Implantes de carga inmediata en Viladecans: dientes fijos el mismo día en los casos adecuados. Dr. Xavier Vela, más de 25 años de experiencia en implantes.",
  keywords: [
    "implantes carga inmediata viladecans",
    "implantes de carga inmediata viladecans",
    "dientes fijos en un día viladecans",
    "dientes fijos el mismo día viladecans",
    "implantes en un día viladecans",
    "implante inmediato viladecans",
    "dentadura fija sobre implantes viladecans",
  ],
  openGraph: {
    title: "Implantes de Carga Inmediata en Viladecans | Dientes en un Día",
    description:
      "Dientes fijos el mismo día con implantes de carga inmediata en Viladecans. Estudio con escáner 3D y cirugía guiada por ordenador.",
    images: ["/images/implantes-dentales-protesis-viladecans.jpg"],
  },
};

export default function ImplantesCargaInmediataPage() {
  return (
    <>
      <FAQSchema faqs={TREATMENT_FAQS} />
      <ServiceSchema
        name="Implantes de Carga Inmediata en Viladecans"
        description={String(metadata.description ?? "")}
        path={PATH}
      />

      {/* Hero */}
      <section className="section-padding page-hero">
        <div className="container-custom">
          <Breadcrumbs
            items={[
              { name: "Tratamientos", href: "/tratamientos" },
              {
                name: "Implantes Dentales Viladecans",
                href: "/tratamientos/implantes-dentales-viladecans",
              },
              { name: "Carga Inmediata", href: PATH },
            ]}
          />

          <div className="mt-8 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block border border-neutral-900 text-neutral-900 px-4 py-1.5 rounded-full text-xs font-semibold tracking-[0.16em] uppercase mb-5">
                DIENTES FIJOS EN UN DÍA
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-black mb-6">
                Implantes de Carga Inmediata en Viladecans
              </h1>
              <p className="text-xl text-slate-700 mb-4 leading-relaxed">
                Con los <strong>implantes de carga inmediata</strong> puedes salir de la clínica con{" "}
                <strong>dientes fijos el mismo día</strong> de la intervención, sin pasar semanas con un hueco
                o con una prótesis de quita y pon.
              </p>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                En Clínica Dental Vela-Segalà, el <strong>Dr. Xavier Vela</strong> y su equipo llevan más de
                25 años dedicados a la implantología en Viladecans. Estudiamos tu caso con escáner 3D y te
                decimos con claridad si la carga inmediata es una buena opción para ti.
              </p>

              <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 shadow-lg mb-6 border border-gray-200">
                <div className="mb-4">
                  <div className="flex items-center gap-2 text-sm text-slate-600 mb-1">
                    <Clock className="w-4 h-4" />
                    Dientes provisionales fijos
                  </div>
                  <div className="text-3xl font-bold text-black">El mismo día</div>
                  <div className="text-xs text-slate-500">En los casos adecuados, tras el estudio previo</div>
                </div>
                <div className="space-y-2 text-sm text-slate-700">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 flex-shrink-0" />
                    Diagnóstico 3D y presupuesto sin compromiso
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 flex-shrink-0" />
                    Cirugía guiada por ordenador
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 flex-shrink-0" />
                    Implantes Klockner
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 flex-shrink-0" />
                    Sedación consciente disponible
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
                <a href={`tel:${CLINIC_INFO.phone}`} className="btn-secondary text-center">
                  Llamar: {CLINIC_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="aspect-[4/3] bg-gradient-to-br from-gray-100 to-gray-50 rounded-3xl overflow-hidden shadow-xl relative">
              <Image
                src="/images/implantes-dentales-protesis-viladecans.jpg"
                alt="Implantes de carga inmediata en Viladecans: prótesis fija sobre implantes - Clínica Vela-Segalà"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Qué es y para quién */}
      <section className="section-padding bg-white">
        <div className="container-custom max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
            ¿Qué son los Implantes de Carga Inmediata?
          </h2>
          <p className="text-lg text-slate-700 mb-4 leading-relaxed">
            En un tratamiento convencional de{" "}
            <Link href="/tratamientos/implantes-dentales-viladecans" className="underline font-semibold text-black">
              implantes dentales
            </Link>{" "}
            se coloca el implante y se espera a que se una al hueso antes de poner el diente. Con la{" "}
            <strong>carga inmediata</strong>, el implante recibe una prótesis fija provisional el mismo día
            de la cirugía.
          </p>
          <p className="text-lg text-slate-700 mb-8 leading-relaxed">
            Cuando además hay que extraer un diente dañado, a menudo se puede colocar el implante en esa
            misma cita (<strong>implante inmediato o postextracción</strong>). Así se reúnen en una sola
            visita pasos que antes requerían varias intervenciones.
          </p>

          <div className="space-y-6">
            <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                <Smile className="w-6 h-6" />
                Un diente o varios dientes
              </h3>
              <p className="text-slate-700 leading-relaxed">
                Si has perdido una pieza o hay que extraerla, valoramos colocar el implante y un diente
                provisional fijo en la misma cita, para que no tengas que estar con el hueco a la vista.
              </p>
            </div>

            <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                <CheckCircle className="w-6 h-6" />
                Dentadura fija sobre implantes
              </h3>
              <p className="text-slate-700 leading-relaxed">
                Para reponer todos los dientes de una arcada trabajamos con{" "}
                <Link href="/tratamientos/protesis-dentales-viladecans" className="underline font-semibold text-black">
                  prótesis completas fijas
                </Link>{" "}
                sobre 4 a 6 implantes (tipo All-on-4 o All-on-6). Es la alternativa fija a la dentadura
                postiza: no se mueve al comer ni al hablar y no necesita adhesivos.
              </p>
            </div>

            <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                <Shield className="w-6 h-6" />
                ¿Y si tengo poco hueso?
              </h3>
              <p className="text-slate-700 leading-relaxed">
                La carga inmediata no está indicada en todos los casos: depende del hueso disponible. Lo
                comprobamos con el escáner 3D. Cuando falta hueso, recurrimos a técnicas de{" "}
                <Link href="/tratamientos/cirugia-oral-viladecans" className="underline font-semibold text-black">
                  cirugía oral
                </Link>{" "}
                como el injerto de hueso o la elevación de seno para poder colocar los implantes.
              </p>
            </div>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-black mt-14 mb-6">
            Cómo es el Tratamiento Paso a Paso
          </h2>
          <ol className="space-y-4 text-lg text-slate-700">
            {[
              {
                title: "Estudio con escáner 3D",
                text: "El Dr. Vela dirige el diagnóstico. Con el escáner 3D (CBCT) vemos la forma y el volumen del hueso y valoramos si la carga inmediata es adecuada en tu caso.",
              },
              {
                title: "Planificación digital",
                text: "Planificamos por ordenador la posición de cada implante y de los dientes provisionales antes de la intervención.",
              },
              {
                title: "Cirugía y dientes provisionales",
                text: "Con anestesia local (y sedación consciente si lo prefieres) colocamos los implantes y, en los casos adecuados, la prótesis provisional fija en la misma cita.",
              },
              {
                title: "Integración del implante",
                text: "Durante los 2-4 meses siguientes el implante se une al hueso. En ese tiempo llevas tus dientes provisionales y te indicamos los cuidados a seguir.",
              },
              {
                title: "Prótesis definitiva y revisiones",
                text: "Cuando el implante está integrado colocamos la prótesis definitiva, hecha a medida. Después, las revisiones periódicas ayudan a que el resultado dure.",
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
            Ventajas de los Dientes Fijos en un Día
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: <Zap className="w-10 h-10" />,
                title: "Menos Esperas",
                description:
                  "Sales de la clínica con dientes fijos provisionales el mismo día, sin pasar meses con un hueco o con una prótesis removible.",
              },
              {
                icon: <CheckCircle className="w-10 h-10" />,
                title: "Menos Intervenciones",
                description:
                  "Extracción, implante y prótesis provisional pueden hacerse en una sola cita, en lugar de en varias cirugías separadas.",
              },
              {
                icon: <Shield className="w-10 h-10" />,
                title: "Ayuda a Conservar el Hueso",
                description:
                  "Colocar el implante en el momento de la extracción reduce la reabsorción del hueso que se produce cuando falta un diente.",
              },
              {
                icon: <Microscope className="w-10 h-10" />,
                title: "Cirugía Planificada en 3D",
                description:
                  "Escáner 3D, planificación digital y cirugía guiada por ordenador para colocar cada implante en la posición prevista.",
              },
              {
                icon: <Smile className="w-10 h-10" />,
                title: "Sin Miedo",
                description:
                  "Anestesia local y, si lo necesitas, sedación consciente por vía intravenosa a cargo de anestesistas.",
              },
              {
                icon: <Users className="w-10 h-10" />,
                title: "Más de 25 Años de Experiencia",
                description:
                  "El Dr. Xavier Vela y su equipo están especializados en implantología y rehabilitación oral.",
              },
            ].map((benefit, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-shadow">
                <div className="mb-4 p-3 bg-gray-50 rounded-xl inline-block">{benefit.icon}</div>
                <h3 className="font-bold text-lg text-black mb-3">{benefit.title}</h3>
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
            Preguntas Frecuentes sobre Implantes de Carga Inmediata
          </h2>
          <p className="text-center text-slate-600 mb-8">
            Resolvemos las dudas más habituales sobre los dientes fijos en un día en Viladecans.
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
          <Zap className="w-16 h-16 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            ¿Quieres Saber si Puedes Tener Dientes Fijos en un Día?
          </h2>
          <p className="text-xl mb-4 text-gray-200 max-w-2xl mx-auto">
            Pide tu <strong>primera visita</strong> en nuestra clínica dental de Viladecans: estudiamos tu
            caso con escáner 3D y te entregamos un presupuesto detallado y sin compromiso.
          </p>
          <p className="text-base mb-8 text-gray-300 max-w-2xl mx-auto">
            <strong>Especialistas en implantes de carga inmediata en Viladecans</strong> con más de 25 años
            de experiencia. Financiación sin intereses disponible.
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
            {CLINIC_INFO.address.street}, {CLINIC_INFO.address.city} • Financiación sin intereses • Diagnóstico 3D
          </p>
        </div>
      </section>
    </>
  );
}
