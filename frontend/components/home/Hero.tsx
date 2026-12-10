import Link from "next/link";
import { CLINIC_INFO } from "@/lib/constants";
import { Calendar, Award, Shield } from "lucide-react";
import VideoPlayer from "@/components/ui/VideoPlayer";

export function Hero() {
  return (
    <section className="relative bg-gradient-to-b from-white to-gray-50 overflow-hidden">
      <div className="container-custom section-padding">
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-12 items-center">
          {/* Texto y Botones */}
          <div className="order-1 w-full">
            <div className="inline-block bg-black text-white px-4 py-2 rounded-lg text-sm font-bold mb-4">
              CENTRO DE REFERENCIA INTERNACIONAL
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black mb-6 leading-tight">
              Clínica Dental de Referencia en{" "}
              <span className="underline decoration-4">Viladecans</span>
            </h1>
            <p className="text-xl md:text-2xl font-semibold text-black mb-4 leading-snug">
              La excelencia en odontología empieza por cuidar de ti.
            </p>
            <p className="text-base text-slate-700 mb-4 leading-relaxed">
              En <strong>Clínica Vela Segalà, en Viladecans</strong>, entendemos la odontología como una combinación de
              conocimiento, precisión, tecnología y atención personalizada.
            </p>
            <p className="text-base text-slate-700 mb-4 leading-relaxed">
              Con más de 25 años de trayectoria, los <strong>doctores Xavier Vela y Maribel Segalà</strong> lideran un equipo
              de profesionales especializados en ofrecer soluciones integrales para la salud y la estética de tu sonrisa.
            </p>
            <p className="text-base text-slate-600 mb-4 leading-relaxed">
              Nuestra experiencia en <strong>implantología y rehabilitación oral</strong>, junto con nuestra apuesta por la
              innovación y la formación continuada, nos permite abordar cada caso desde una perspectiva global y personalizada.
            </p>
            <p className="text-base text-slate-700 mb-8 leading-relaxed font-medium">
              Porque cada sonrisa es única y merece la mejor atención.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/pedir-cita" className="btn-primary text-center">
                Pedir Cita
              </Link>
              <Link
                href="/clinica-dental-viladecans"
                className="btn-secondary text-center"
              >
                Conocer la Clínica
              </Link>
            </div>

            {/* Estadísticas - Solo Desktop */}
            <div className="hidden lg:grid grid-cols-3 gap-4 mt-12 pt-8 border-t border-gray-200">
              <div className="flex flex-col items-center text-center p-4 bg-gray-50 rounded-xl hover:shadow-md transition-shadow">
                <Calendar className="w-8 h-8 mb-2" />
                <div className="text-3xl font-bold text-black mb-1">
                  {new Date().getFullYear() - parseInt(CLINIC_INFO.founded)}+
                </div>
                <div className="text-sm text-slate-700 font-medium">Años de Experiencia</div>
              </div>
              <div className="flex flex-col items-center text-center p-4 bg-gray-50 rounded-xl hover:shadow-md transition-shadow">
                <Award className="w-8 h-8 mb-2" />
                <div className="text-3xl font-bold text-black mb-1">
                  4.9/5
                </div>
                <div className="text-sm text-slate-700 font-medium">
                  Valoración Pacientes
                </div>
              </div>
              <div className="flex flex-col items-center text-center p-4 bg-gray-50 rounded-xl hover:shadow-md transition-shadow">
                <Shield className="w-8 h-8 mb-2" />
                <div className="text-3xl font-bold text-black mb-1">
                  100%
                </div>
                <div className="text-sm text-slate-700 font-medium">
                  Garantía Tratamientos
                </div>
              </div>
            </div>
          </div>

          {/* Video */}
          <div className="relative order-2 w-full">
            <div className="aspect-[4/3] rounded-3xl shadow-2xl overflow-hidden relative">
              <VideoPlayer
                src="/videos/VelaSegala_2024_Edit.mov"
                poster="/images/recepcion-clinica-viladecans.jpg"
                autoPlay={true}
                loop={true}
                muted={true}
                className="w-full h-full"
              />
            </div>
          </div>

          {/* Estadísticas - Solo Móvil */}
          <div className="order-3 lg:hidden w-full">
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-gray-200">
              <div className="flex flex-col items-center text-center p-4 bg-gray-50 rounded-xl hover:shadow-md transition-shadow">
                <Calendar className="w-8 h-8 mb-2" />
                <div className="text-3xl font-bold text-black mb-1">
                  {new Date().getFullYear() - parseInt(CLINIC_INFO.founded)}+
                </div>
                <div className="text-sm text-slate-700 font-medium">Años de Experiencia</div>
              </div>
              <div className="flex flex-col items-center text-center p-4 bg-gray-50 rounded-xl hover:shadow-md transition-shadow">
                <Award className="w-8 h-8 mb-2" />
                <div className="text-3xl font-bold text-black mb-1">
                  4.9/5
                </div>
                <div className="text-sm text-slate-700 font-medium">
                  Valoración Pacientes
                </div>
              </div>
              <div className="flex flex-col items-center text-center p-4 bg-gray-50 rounded-xl hover:shadow-md transition-shadow">
                <Shield className="w-8 h-8 mb-2" />
                <div className="text-3xl font-bold text-black mb-1">
                  100%
                </div>
                <div className="text-sm text-slate-700 font-medium">
                  Garantía Tratamientos
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

