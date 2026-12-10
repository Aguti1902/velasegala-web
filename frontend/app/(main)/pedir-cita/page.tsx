import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { MultiStepContactForm } from "@/components/forms/MultiStepContactForm";
import { CLINIC_INFO } from "@/lib/constants";
import { Clock, CheckCircle, Phone, MapPin, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  alternates: {
    canonical: '/pedir-cita',
  },
  title: { absolute: "Pedir Cita | Clínica Dental Vela-Segalà Viladecans" },
  description:
    `Pide tu cita en nuestra clínica dental de Viladecans. Diagnóstico completo y plan de tratamiento personalizado. Llámanos al ${CLINIC_INFO.phoneDisplay} o rellena el formulario online.`,
  keywords: [
    "pedir cita dentista viladecans",
    "cita dentista viladecans",
    "cita online dentista viladecans",
    "reservar cita dental viladecans",
    "dentista viladecans cita previa",
  ],
  openGraph: {
    title: "Pedir Cita | Clínica Dental Vela-Segalà",
    description:
      `Pide tu cita en nuestra clínica dental de Viladecans. Diagnóstico completo y plan de tratamiento personalizado. Llámanos al ${CLINIC_INFO.phoneDisplay}.`,
    images: ["/images/instalaciones-vela-segala.webp"],
  },
};

export default function PedirCitaPage() {
  const benefits = [
    { title: "Revisión Completa", text: "Examen exhaustivo de tu salud bucodental" },
    { title: "Diagnóstico Digital", text: "Tecnología 3D para un diagnóstico preciso" },
    { title: "Plan Personalizado", text: "Tratamiento adaptado a tus necesidades" },
    { title: "Sin Compromiso", text: "Decide con toda la información" },
  ];
  const steps = [
    { title: "Revisamos tu solicitud", text: "En menos de 2 horas laborables" },
    { title: "Te llamamos", text: "Para confirmar fecha y hora" },
    { title: "¡Listo!", text: "Tu cita está confirmada" },
  ];
  const includes = [
    "Revisión completa bucodental",
    "Diagnóstico con tecnología 3D",
    "Plan de tratamiento personalizado",
    "Presupuesto sin compromiso",
  ];

  return (
    <>
      {/* Cabecera + formulario */}
      <section className="relative overflow-hidden bg-neutral-950 text-white">
        <Image
          src="/images/fotos-2023/0Q1A7761.jpg"
          alt=""
          fill
          sizes="100vw"
          quality={60}
          className="object-cover opacity-25"
          aria-hidden="true"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/60" aria-hidden="true" />

        <div className="container-custom relative py-12 md:py-20">
          <div className="grid lg:grid-cols-[1fr_minmax(0,560px)] gap-x-14 gap-y-10 items-start">
            {/* Presentación */}
            <div className="page-hero !bg-none !bg-transparent !overflow-visible lg:col-start-1 lg:row-start-1">
              <Breadcrumbs items={[{ name: "Pedir Cita", href: "/pedir-cita" }]} />

              <h1 className="mt-8 text-5xl md:text-6xl lg:text-7xl font-bold text-black mb-6 leading-[1.02]">
                Pide tu Cita
              </h1>
              <p className="text-xl text-slate-700 leading-relaxed max-w-xl">
                Agenda tu visita en nuestra <strong>clínica dental en Viladecans</strong>.
                Diagnóstico completo, plan de tratamiento personalizado y sin compromiso.
              </p>
            </div>

            {/* Formulario */}
            <div className="lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:sticky lg:top-[110px]">
              <div className="bg-white text-neutral-900 rounded-[2rem] shadow-[0_40px_100px_-30px_rgba(0,0,0,0.9)] p-6 md:p-9">
                <h2 className="text-2xl md:text-3xl font-bold text-black mb-2">
                  Reserva tu Cita Online
                </h2>
                <p className="text-slate-600 mb-7">
                  Rellena el formulario y nos pondremos en contacto contigo en menos de 24 horas para confirmar tu cita.
                </p>
                <MultiStepContactForm />
              </div>
            </div>

            {/* Qué incluye + llamar */}
            <div className="page-hero !bg-none !bg-transparent !overflow-visible lg:col-start-1 lg:row-start-2">
              <h2 className="text-2xl md:text-3xl font-bold text-black mb-6">
                ¿Qué Incluye tu Visita?
              </h2>
              <div className="grid sm:grid-cols-2 gap-3 mb-8">
                {benefits.map((b, i) => (
                  <div key={b.title} className="rounded-2xl p-5">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-xs font-semibold tabular-nums text-white/40">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="text-base font-bold text-black">{b.title}</h3>
                    </div>
                    <p className="text-sm text-slate-600">{b.text}</p>
                  </div>
                ))}
              </div>

              {/* Llamar */}
              <div className="rounded-2xl p-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
                  <div>
                    <h3 className="text-lg font-bold text-black mb-1 flex items-center gap-2">
                      <Phone className="w-5 h-5" />
                      ¿Prefieres Llamar?
                    </h3>
                    <p className="text-sm text-slate-600">Llámanos y te atenderemos enseguida</p>
                  </div>
                  <a
                    href={`tel:${CLINIC_INFO.phone}`}
                    className="inline-flex items-center justify-center gap-2 bg-white px-7 py-3 rounded-full font-bold text-lg hover:-translate-y-0.5 hover:shadow-2xl transition-all duration-300"
                    style={{ color: "#0a0a0a" }}
                  >
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                </div>
                <div className="mt-5 pt-5 border-t">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="w-4 h-4" />
                    <span className="font-bold text-sm text-black">Horario de Atención</span>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-2 text-sm text-slate-600">
                    <p><span className="font-medium text-black">Lunes a Jueves:</span><br />9:00 - 14:00 y 15:00 - 20:00</p>
                    <p><span className="font-medium text-black">Viernes:</span><br />9:00 - 15:00</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Qué ocurre después */}
      <section className="section-padding bg-[#f5f2ec]">
        <div className="container-custom">
          <div className="grid lg:grid-cols-[1fr_380px] gap-12 lg:gap-16 max-w-6xl mx-auto">
            <div>
              <Reveal>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black mb-10 leading-[1.1]">
                  ¿Qué Ocurre Después?
                </h2>
              </Reveal>
              <div className="border-t border-neutral-300">
                {steps.map((step, i) => (
                  <Reveal key={step.title} delay={i * 120}>
                    <div className="group grid grid-cols-[auto_1fr] gap-6 md:gap-10 py-8 border-b border-neutral-300 transition-colors duration-500 hover:border-black">
                      <span className="text-4xl md:text-6xl font-bold leading-none text-neutral-300 tabular-nums transition-colors duration-500 group-hover:text-black">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <p className="text-xl md:text-2xl font-bold text-black mb-1">{step.title}</p>
                        <p className="text-slate-600">{step.text}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <Reveal delay={200}>
              <div className="bg-neutral-950 text-white rounded-[2rem] p-8 lg:sticky lg:top-[120px]">
                <h3 className="text-xl font-bold mb-5">Primera Visita Incluye</h3>
                <div className="space-y-4">
                  {includes.map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                      <p className="text-gray-200">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Dónde estamos */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-6xl mx-auto">
            <Reveal direction="clip">
              <div className="relative aspect-[16/10] md:aspect-[21/9] rounded-3xl overflow-hidden">
                <Image
                  src="/images/fachada-clinica-vela-segala-viladecans.jpg"
                  alt="Instalaciones Clínica Dental Vela-Segalà Viladecans"
                  fill
                  sizes="(min-width: 1280px) 1152px, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-10 text-white flex flex-col md:flex-row md:items-end md:justify-between gap-6">
                  <div>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3 leading-[1.1]">
                      Te Esperamos en Viladecans
                    </h2>
                    <p className="text-base md:text-lg text-white/85 flex items-start gap-2">
                      <MapPin className="w-5 h-5 mt-1 shrink-0" />
                      <span>
                        <strong>{CLINIC_INFO.address.street}</strong><br />
                        {CLINIC_INFO.address.postalCode} {CLINIC_INFO.address.city}, {CLINIC_INFO.address.region}
                      </span>
                    </p>
                  </div>
                  <a
                    href="https://maps.app.goo.gl/UHo15sKZYEH34pe76"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-3 self-start md:self-auto bg-white text-black pl-7 pr-2 py-2 rounded-full font-semibold hover:-translate-y-0.5 hover:shadow-2xl transition-all duration-300"
                  >
                    Ver en Google Maps
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-white transition-transform duration-500 group-hover:rotate-45">
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Por qué elegirnos */}
      <section className="section-padding bg-neutral-950 text-white">
        <div className="container-custom">
          <div className="max-w-5xl mx-auto text-center">
            <Reveal>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-[1.1]">
                ¿Por Qué Elegirnos?
              </h2>
            </Reveal>
            <div className="grid md:grid-cols-3 mt-12 md:divide-x divide-white/15">
              {[
                { n: "+25", l: "Años de Experiencia" },
                { n: "100%", l: "Pacientes Satisfechos" },
                { n: "24h", l: "Respuesta Garantizada" },
              ].map((x, i) => (
                <Reveal key={x.l} delay={i * 120}>
                  <div className="px-4 py-6">
                    <div className="text-6xl md:text-7xl font-bold mb-3 tabular-nums">{x.n}</div>
                    <p className="text-gray-300 font-medium">{x.l}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
