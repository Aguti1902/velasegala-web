import Image from "next/image";
import { Award, GraduationCap, Users } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SplitReveal } from "@/components/ui/SplitReveal";

const tagClass =
  "flex items-center gap-2 text-sm text-neutral-800 border border-neutral-300 px-4 py-2 rounded-full";

export function DoctorsSection() {
  return (
    <section className="relative z-10 -mt-10 rounded-t-[2.5rem] bg-[#f5f2ec] pt-16 md:pt-28 pb-12 md:pb-20">
      <div className="container-custom">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Retrato */}
          <div className="lg:col-span-5">
            <Reveal direction="clip" className="lg:sticky lg:top-[150px]">
              <div className="relative aspect-square overflow-hidden rounded-3xl bg-black">
                <Image
                  src="/images/equipo-dentistas-vela-segala-viladecans.jpg"
                  alt="Dr. Xavier Vela y Dra. Maribel Segalà - Dentistas en Viladecans"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover transition-transform duration-[2000ms] ease-out hover:scale-105"
                />
              </div>
            </Reveal>
          </div>

          {/* Texto */}
          <div className="lg:col-span-7">
            <Reveal>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black mb-6 leading-[1.1]">
                <SplitReveal text="Doctores de Referencia Internacional" />
              </h2>
              <p className="text-lg text-neutral-700 max-w-2xl leading-relaxed">
                Los <strong>doctores Xavier Vela y Maribel Segalà</strong> dirigen nuestra clínica con más de 25 años
                de experiencia. Pioneros en técnica BOPT y fundadores del <strong>BORG Center Barcelona</strong>.
              </p>
            </Reveal>

            <div className="mt-12 border-t border-neutral-300">
              {/* Dr. Xavier Vela */}
              <Reveal delay={100}>
                <div className="group py-10 border-b border-neutral-300">
                  <div className="flex items-start gap-6 mb-6">
                    <div className="w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden flex-shrink-0 relative transition-transform duration-500 group-hover:scale-110">
                      <Image
                        src="/images/xavi1.png"
                        alt="Dr. Xavier Vela - Dentista Viladecans"
                        width={96}
                        height={96}
                        className="object-cover w-full h-full"
                      />
                    </div>
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold text-black mb-2">Dr. Xavier Vela</h3>
                      <p className="text-neutral-700 font-medium mb-1">Co-director de Vela-Segalà Viladecans</p>
                      <p className="text-sm text-neutral-600">Co-fundador de BORG Center Barcelona</p>
                    </div>
                  </div>
                  <p className="text-neutral-700 leading-relaxed mb-5">
                    <strong>Especialista en rehabilitaciones estéticas y prótesis sobre implantes</strong>. Pionero en la técnica BOPT
                    en España y ponente internacional en congresos de odontología.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <div className={tagClass}>
                      <Award className="w-4 h-4" />
                      Implantología Avanzada
                    </div>
                    <div className={tagClass}>
                      <GraduationCap className="w-4 h-4" />
                      Estética Dental
                    </div>
                  </div>
                </div>
              </Reveal>

              {/* Dra. Maribel Segalà */}
              <Reveal delay={200}>
                <div className="group py-10 border-b border-neutral-300">
                  <div className="flex items-start gap-6 mb-6">
                    <div className="w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden flex-shrink-0 relative transition-transform duration-500 group-hover:scale-110">
                      <Image
                        src="/images/maribel1.png"
                        alt="Dra. Maribel Segalà - Dentista Viladecans"
                        width={96}
                        height={96}
                        className="object-cover w-full h-full"
                      />
                    </div>
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold text-black mb-2">Dra. Maribel Segalà</h3>
                      <p className="text-neutral-700 font-medium mb-1">Co-directora de Vela-Segalà Viladecans</p>
                      <p className="text-sm text-neutral-600">Co-fundadora de BORG Center Barcelona</p>
                    </div>
                  </div>
                  <p className="text-neutral-700 leading-relaxed mb-5">
                    <strong>Especialista en prostodoncia, estética dental y medicina estética facial</strong>. Autora de artículos científicos
                    en colaboración con universidades internacionales.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <div className={tagClass}>
                      <Award className="w-4 h-4" />
                      Prostodoncia
                    </div>
                    <div className={tagClass}>
                      <GraduationCap className="w-4 h-4" />
                      Estética Dental
                    </div>
                    <div className={tagClass}>
                      <Users className="w-4 h-4" />
                      Medicina Estética Facial
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
