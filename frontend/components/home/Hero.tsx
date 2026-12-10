import Link from "next/link";
import { CLINIC_INFO } from "@/lib/constants";
import { Calendar, Award, Shield } from "lucide-react";
import { HeroVideo } from "@/components/home/HeroVideo";
import { CountUp } from "@/components/ui/CountUp";

export function Hero() {
  const years = new Date().getFullYear() - parseInt(CLINIC_INFO.founded);

  const stats = [
    { icon: <Calendar className="w-6 h-6" />, value: <CountUp end={years} suffix="+" />, label: "Años de Experiencia" },
    { icon: <Award className="w-6 h-6" />, value: <CountUp end={4.9} decimals={1} suffix="/5" />, label: "Valoración Pacientes" },
    { icon: <Shield className="w-6 h-6" />, value: <CountUp end={100} suffix="%" />, label: "Garantía Tratamientos" },
  ];

  return (
    <section className="relative isolate overflow-hidden text-white min-h-[100svh] lg:min-h-[calc(100svh-120px)] flex flex-col">
      {/* Fondo: vídeo de la clínica (con foto como respaldo) */}
      <HeroVideo
        src="/videos/VelaSegala_2024_Edit.mov"
        poster="/images/recepcion-clinica-viladecans.jpg"
      />

      <div className="container-custom relative z-10 flex-1 flex items-center pt-32 pb-10 lg:pt-14 lg:pb-10">
        <div className="max-w-4xl">
          <div
            className="hero-in inline-block border border-white/60 text-white px-4 py-1.5 rounded-full text-xs font-semibold tracking-[0.18em] mb-6 backdrop-blur-sm"
            style={{ animationDelay: "100ms" }}
          >
            CENTRO DE REFERENCIA INTERNACIONAL
          </div>
          <h1
            className="hero-in text-4xl md:text-5xl lg:text-6xl font-bold mb-5 leading-[1.08]"
            style={{ animationDelay: "250ms" }}
          >
            Clínica Dental de Referencia en{" "}
            <span className="underline decoration-4 underline-offset-8">Viladecans</span>
          </h1>

          <div className="hero-in" style={{ animationDelay: "450ms" }}>
            <p className="text-xl md:text-2xl font-semibold mb-4 leading-snug">
              La excelencia en odontología empieza por cuidar de ti.
            </p>
            <p className="text-base md:text-[17px] text-white/85 mb-2.5 leading-relaxed">
              En <strong>Clínica Vela Segalà, en Viladecans</strong>, entendemos la odontología como una combinación de
              conocimiento, precisión, tecnología y atención personalizada.
            </p>
            <p className="text-base md:text-[17px] text-white/85 mb-2.5 leading-relaxed">
              Con más de 25 años de trayectoria, los <strong>doctores Xavier Vela y Maribel Segalà</strong> lideran un equipo
              de profesionales especializados en ofrecer soluciones integrales para la salud y la estética de tu sonrisa.
            </p>
            <p className="text-base md:text-[17px] text-white/75 mb-2.5 leading-relaxed">
              Nuestra experiencia en <strong>implantología y rehabilitación oral</strong>, junto con nuestra apuesta por la
              innovación y la formación continuada, nos permite abordar cada caso desde una perspectiva global y personalizada.
            </p>
            <p className="text-base md:text-[17px] text-white mb-6 leading-relaxed font-medium">
              Porque cada sonrisa es única y merece la mejor atención.
            </p>
          </div>

          <div className="hero-in flex flex-col sm:flex-row gap-4" style={{ animationDelay: "650ms" }}>
            <Link
              href="/pedir-cita"
              className="inline-flex items-center justify-center px-8 py-3.5 text-[15px] font-semibold tracking-wide text-black bg-white rounded-full hover:-translate-y-0.5 hover:shadow-2xl transition-all duration-300"
            >
              Pedir Cita
            </Link>
            <Link
              href="/clinica-dental-viladecans"
              className="inline-flex items-center justify-center px-8 py-3.5 text-[15px] font-semibold tracking-wide text-white border border-white/70 rounded-full backdrop-blur-sm hover:bg-white hover:text-black hover:-translate-y-0.5 transition-all duration-300"
            >
              Conocer la Clínica
            </Link>
          </div>
        </div>
      </div>

      {/* Barra de cifras */}
      <div className="hero-in relative z-10 border-t border-white/20 bg-black/35 backdrop-blur-md" style={{ animationDelay: "850ms" }}>
        <div className="container-custom">
          <div className="grid grid-cols-3 divide-x divide-white/20">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col items-center text-center px-2 py-5 md:py-6">
                <div className="mb-1 text-white/70">{s.icon}</div>
                <div className="text-2xl md:text-4xl font-bold tabular-nums">{s.value}</div>
                <div className="text-xs md:text-sm text-white/80 font-medium">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Indicador de scroll */}
      <div className="hidden lg:flex absolute bottom-28 right-8 z-10 flex-col items-center gap-2 text-white/70" aria-hidden="true">
        <span className="text-[10px] tracking-[0.3em] [writing-mode:vertical-rl]">SCROLL</span>
        <span className="block w-px h-10 bg-white/60 animate-scroll-cue" />
      </div>
    </section>
  );
}
