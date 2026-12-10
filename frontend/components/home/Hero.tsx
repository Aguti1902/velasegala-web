import Link from "next/link";
import { CLINIC_INFO } from "@/lib/constants";
import { Calendar, Award, Shield } from "lucide-react";
import { HeroVideo } from "@/components/home/HeroVideo";
import { CountUp } from "@/components/ui/CountUp";
import { ScrollProgressVar } from "@/components/ui/ScrollProgressVar";

export function Hero() {
  const years = new Date().getFullYear() - parseInt(CLINIC_INFO.founded);

  const stats = [
    { icon: <Calendar className="w-6 h-6" />, value: <CountUp end={years} suffix="+" />, label: "Años de Experiencia" },
    { icon: <Award className="w-6 h-6" />, value: <CountUp end={4.9} decimals={1} suffix="/5" />, label: "Valoración Pacientes" },
    { icon: <Shield className="w-6 h-6" />, value: <CountUp end={100} suffix="%" />, label: "Garantía Tratamientos" },
  ];

  return (
    <section id="hero-section" className="relative isolate overflow-hidden text-white min-h-[100svh] lg:min-h-[calc(100svh-120px)] flex flex-col">
      <ScrollProgressVar />
      {/* Fondo: vídeo de la clínica (la foto se ve mientras carga) */}
      <HeroVideo
        src="/videos/vela-segala-clinica.mp4"
        srcMobile="/videos/vela-segala-clinica-movil.mp4"
        poster="/images/video-clinica-poster.jpg"
      />

      <div className="container-custom relative z-10 flex-1 flex items-center pt-32 pb-10 lg:pt-14 lg:pb-10 hero-parallax">
        <div className="max-w-5xl">
          <div
            className="hero-in inline-block border border-white/60 text-white px-4 py-1.5 rounded-full text-xs font-semibold tracking-[0.18em] mb-6 backdrop-blur-sm"
            style={{ animationDelay: "100ms" }}
          >
            CENTRO DE REFERENCIA INTERNACIONAL
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-5 leading-[1.08] tracking-tight">
            {["Clínica", "Dental", "de", "Referencia", "en"].map((w, i) => (
              <span key={w} className="mask-word">
                <span style={{ animationDelay: `${200 + i * 90}ms` }}>{w}&nbsp;</span>
              </span>
            ))}
            <span className="mask-word">
              <span className="underline decoration-[3px] underline-offset-[10px]" style={{ animationDelay: "650ms" }}>
                Viladecans
              </span>
            </span>
          </h1>

          <p
            className="hero-in text-lg md:text-2xl font-medium mb-8 leading-snug text-white/95 max-w-2xl"
            style={{ animationDelay: "900ms" }}
          >
            La excelencia en odontología empieza por cuidar de ti.
          </p>

          <div className="hero-in flex flex-col sm:flex-row gap-4" style={{ animationDelay: "1050ms" }}>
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
      <div className="hero-in relative z-10 border-t border-white/20 bg-black/35 backdrop-blur-md" style={{ animationDelay: "1250ms" }}>
        <div className="container-custom">
          <div className="grid grid-cols-3 divide-x divide-white/20">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col items-center text-center px-2 py-5 md:py-6">
                <div className="mb-1 text-white/70">{s.icon}</div>
                <div className="text-2xl md:text-3xl font-bold tabular-nums">{s.value}</div>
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
