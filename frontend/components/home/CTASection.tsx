import Link from "next/link";
import Image from "next/image";
import { CLINIC_INFO } from "@/lib/constants";
import { CreditCard, Clock, Phone } from "lucide-react";

export function CTASection() {
  return (
    <section className="relative section-padding bg-neutral-950 text-white overflow-hidden">
      <Image
        src="/images/cabina-dentista-viladecans.jpg"
        alt=""
        fill
        sizes="100vw"
        quality={70}
        className="object-cover opacity-40"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80" aria-hidden="true" />
      <div className="container-custom relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Pide tu Cita en Viladecans
          </h2>
          <p className="text-xl mb-8 text-gray-200">
            Diagnóstico completo y presupuesto sin compromiso. Te atendemos en 24-48h.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/pedir-cita"
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-black bg-white rounded-full hover:shadow-2xl hover:-translate-y-0.5 transition-all duration-300 shadow-xl"
            >
              Pedir Cita
            </Link>
            <a
              href={`tel:${CLINIC_INFO.phone}`}
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white bg-transparent border border-white/70 rounded-full hover:bg-white hover:text-black transition-all duration-200"
            >
              Llamar: {CLINIC_INFO.phoneDisplay}
            </a>
          </div>

          {/* Beneficios */}
          <div className="flex flex-wrap justify-center gap-6 mt-8 pt-8 border-t border-white/20">
            <div className="flex items-center gap-2 text-sm">
              <Phone className="w-5 h-5" />
              <span>+25 Años de Experiencia</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <CreditCard className="w-5 h-5" />
              <span>Financiación Sin Intereses</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Clock className="w-5 h-5" />
              <span>Cita en 24-48h</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

