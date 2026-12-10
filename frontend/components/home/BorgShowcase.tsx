import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SplitReveal } from "@/components/ui/SplitReveal";

export function BorgShowcase() {
  return (
    <section className="bg-[#f5f2ec] pb-16 md:pb-28">
      <div className="container-custom">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-neutral-950 text-white p-7 md:p-14 lg:p-20">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <Reveal>
                <div className="inline-block border border-white/50 px-4 py-1.5 rounded-full text-xs font-semibold tracking-[0.18em] mb-6">
                  CENTRO DE FORMACIÓN INTERNACIONAL
                </div>
              </Reveal>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-[1.1]">
                <SplitReveal text="BORG Center Barcelona: Centro de Referencia Internacional" />
              </h2>
              <Reveal delay={150}>
                <p className="text-gray-300 text-lg leading-relaxed mb-4">
                  Somos <strong className="text-white">co-fundadores de BORG Center Barcelona</strong>, el centro de formación de referencia
                  internacional en implantología oral y técnicas BOPT. Desde 2005, dentistas de todo el mundo acuden
                  a nuestras instalaciones en Viladecans para aprender las <strong className="text-white">técnicas más innovadoras en
                  odontología</strong>.
                </p>
                <p className="text-gray-400 leading-relaxed mb-8">
                  BORG es un espacio de investigación y divulgación donde colaboramos con las universidades y
                  profesionales más brillantes del sector odontológico. Nuestros cursos combinan teoría avanzada
                  con práctica clínica en pacientes reales, siempre supervisados por nuestros doctores.
                </p>
                <Link
                  href="https://borgbcn.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 bg-white text-black pl-7 pr-2 py-2 rounded-full font-semibold hover:-translate-y-0.5 hover:shadow-2xl transition-all duration-300"
                >
                  Más sobre BORG Center
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-white transition-transform duration-500 group-hover:rotate-45">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </Link>
              </Reveal>
            </div>

            <div className="grid grid-cols-2 gap-4 md:gap-5">
              <Reveal direction="clip" className="col-span-2">
                <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
                  <Image
                    src="/images/fotos-2023/0Q1A7650.jpg"
                    alt="Auditorio de formación del BORG Center en Viladecans"
                    fill
                    sizes="(min-width: 1024px) 45vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>
              <Reveal direction="clip" delay={150}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                  <Image
                    src="/images/fotos-2023/0Q1A7603.jpg"
                    alt="Fachada del BORG Center Barcelona"
                    fill
                    sizes="(min-width: 1024px) 22vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>
              <Reveal direction="clip" delay={300}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                  <Image
                    src="/images/fotos-2023/0Q1A7622.jpg"
                    alt="Sala de prácticas del BORG Center"
                    fill
                    sizes="(min-width: 1024px) 22vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>
            </div>
          </div>

          {/* BQDC */}
          <Reveal>
            <div className="mt-12 lg:mt-16 pt-10 border-t border-white/15 grid md:grid-cols-[auto_1fr] gap-8 items-center">
              <div className="relative h-28 w-44 overflow-hidden rounded-2xl shrink-0">
                <Image
                  src="/images/fotos-2023/0Q1A7611.jpg"
                  alt="Placa BQDC en la entrada de la clínica"
                  fill
                  sizes="176px"
                  className="object-cover"
                />
              </div>
              <div>
                <h3 className="text-xl md:text-2xl font-bold mb-3">Socios Fundadores de BQDC</h3>
                <p className="text-gray-300 leading-relaxed max-w-3xl">
                  Somos <strong className="text-white">socios fundadores de BQDC</strong> (Barcelona Quality Dental Centers), y el
                  <strong className="text-white"> Dr. Xavier Vela es su presidente</strong>. Una asociación
                  que agrupa a las clínicas dentales de referencia en Barcelona que comparten valores de
                  <strong className="text-white"> ética profesional, procesos de calidad certificados y compromiso con la formación
                  continuada</strong>.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
