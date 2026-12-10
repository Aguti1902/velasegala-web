"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { CLINIC_INFO, MAIN_NAV, MAIN_TREATMENTS } from "@/lib/constants";
import { Phone, Mail, Clock, ChevronDown, ArrowUpRight } from "lucide-react";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [treatmentsMenuOpen, setTreatmentsMenuOpen] = useState(false);
  const [mobileTreatmentsOpen, setMobileTreatmentsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(href);
  };

  const openTreatments = () => {
    if (closeTimeout.current) {
      clearTimeout(closeTimeout.current);
      closeTimeout.current = null;
    }
    setTreatmentsMenuOpen(true);
  };

  const closeTreatmentsSoon = () => {
    closeTimeout.current = setTimeout(() => setTreatmentsMenuOpen(false), 250);
  };

  // Sombra y fondo más sólido al empezar a bajar
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Al cambiar de página se cierran los menús
  useEffect(() => {
    setMobileMenuOpen(false);
    setTreatmentsMenuOpen(false);
    setMobileTreatmentsOpen(false);
  }, [pathname]);

  // Con el menú móvil abierto, la página de detrás no se desplaza
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const navLink = (active: boolean) =>
    `nav-link relative py-2 text-[15px] font-medium tracking-wide transition-colors duration-300 ${
      active ? "text-white is-active" : "text-white/70 hover:text-white"
    }`;

  return (
    <header
      className={`fixed top-0 z-[60] w-full text-white transition-all duration-500 ${
        scrolled || mobileMenuOpen
          ? "bg-neutral-950/90 backdrop-blur-xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.6)]"
          : "bg-neutral-950"
      }`}
    >
      {/* Barra superior con datos de contacto */}
      <div
        className={`overflow-hidden border-b border-white/10 transition-all duration-500 ease-out ${
          scrolled ? "max-h-0 opacity-0 border-transparent" : "max-h-9 opacity-100"
        }`}
      >
        <div className="container-custom">
          <div className="flex h-9 items-center justify-between text-xs text-white/60">
            <div className="hidden items-center gap-6 md:flex">
              <a
                href={`tel:${CLINIC_INFO.phone}`}
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>{CLINIC_INFO.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${CLINIC_INFO.email}`}
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>{CLINIC_INFO.email}</span>
              </a>
            </div>
            <div className="ml-auto flex items-center gap-2 text-[11px] md:text-xs leading-tight">
              <Clock className="hidden sm:block w-3.5 h-3.5 shrink-0" />
              <span>{CLINIC_INFO.hours.display}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Navegación principal */}
      <nav className="container-custom">
        <div className="flex h-[84px] items-center justify-between gap-6">
          {/* Logo */}
          <Link href="/" className="flex items-center shrink-0 transition-opacity duration-300 hover:opacity-80">
            <Image
              src="/images/Logos/Logo blanco.png"
              alt="Clínica Dental Viladecans - Vela-Segalà"
              width={297}
              height={36}
              className="h-8 md:h-9 w-auto"
              priority
            />
          </Link>

          {/* Navegación de escritorio */}
          <div className="hidden lg:flex items-center gap-9">
            {MAIN_NAV.map((item) =>
              item.name === "Tratamientos" ? (
                <div
                  key={item.name}
                  className="relative"
                  onMouseEnter={openTreatments}
                  onMouseLeave={closeTreatmentsSoon}
                >
                  <button
                    onClick={() => setTreatmentsMenuOpen(!treatmentsMenuOpen)}
                    aria-expanded={treatmentsMenuOpen}
                    className={`${navLink(isActive(item.href))} flex items-center gap-1`}
                  >
                    {item.name}
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-300 ${treatmentsMenuOpen ? "rotate-180" : ""}`}
                    />
                  </button>

                  {treatmentsMenuOpen && (
                    <div className="absolute left-1/2 top-full -translate-x-1/2 pt-5 w-[720px]">
                      <div className="animate-slide-up grid grid-cols-[1fr_250px] gap-3 rounded-3xl border border-white/10 bg-neutral-950/95 p-3 shadow-2xl backdrop-blur-xl">
                        <div className="grid grid-cols-2 gap-1 p-2">
                          {MAIN_TREATMENTS.slice(0, 8).map((treatment, i) => (
                            <Link
                              key={treatment.slug}
                              href={`/tratamientos/${treatment.slug}`}
                              className="group flex items-center gap-3 rounded-2xl px-3 py-3 text-sm text-white/80 transition-colors duration-300 hover:bg-white/10 hover:text-white"
                            >
                              <span className="text-[11px] font-semibold tabular-nums text-white/35 transition-colors group-hover:text-white/70">
                                {String(i + 1).padStart(2, "0")}
                              </span>
                              <span className="flex-1">{treatment.name}</span>
                              <ArrowUpRight className="h-4 w-4 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                            </Link>
                          ))}
                        </div>
                        <Link
                          href="/tratamientos"
                          className="group relative flex min-h-[240px] flex-col justify-end overflow-hidden rounded-2xl p-5"
                        >
                          <Image
                            src="/images/implante-dental-modelo-viladecans.jpg"
                            alt=""
                            fill
                            sizes="250px"
                            className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                          <span className="relative flex items-center justify-between gap-2 text-sm font-semibold">
                            Ver todos los tratamientos
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-black transition-transform duration-500 group-hover:rotate-45">
                              <ArrowUpRight className="h-4 w-4" />
                            </span>
                          </span>
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link key={item.name} href={item.href} className={navLink(isActive(item.href))}>
                  {item.name}
                </Link>
              )
            )}
          </div>

          {/* Botón de cita */}
          <div className="hidden lg:block shrink-0">
            <Link
              href="/pedir-cita"
              className="group inline-flex items-center gap-3 rounded-full bg-white py-1.5 pl-6 pr-1.5 text-[15px] font-semibold text-black transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-8px_rgba(255,255,255,0.35)]"
            >
              Pedir Cita
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-black text-white transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
          </div>

          {/* Botón del menú móvil */}
          <button
            className="lg:hidden relative h-11 w-11 rounded-full border border-white/25"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            <span
              className={`absolute left-1/2 top-1/2 h-0.5 w-5 -translate-x-1/2 bg-white transition-all duration-300 ${
                mobileMenuOpen ? "rotate-45" : "-translate-y-[5px]"
              }`}
            />
            <span
              className={`absolute left-1/2 top-1/2 h-0.5 w-5 -translate-x-1/2 bg-white transition-all duration-300 ${
                mobileMenuOpen ? "-rotate-45" : "translate-y-[4px]"
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Menú móvil a pantalla completa */}
      {mobileMenuOpen && (
        <div
          className={`lg:hidden absolute inset-x-0 top-full overflow-y-auto bg-neutral-950 ${
            scrolled ? "h-[calc(100dvh-84px)]" : "h-[calc(100dvh-120px)]"
          }`}
        >
          <div className="container-custom flex min-h-full flex-col pt-4 pb-10">
            <div className="flex-1">
              {MAIN_NAV.map((item, i) =>
                item.name === "Tratamientos" ? (
                  <div
                    key={item.name}
                    className="hero-in border-b border-white/10"
                    style={{ animationDelay: `${i * 60}ms`, animationDuration: "0.6s" }}
                  >
                    <button
                      onClick={() => setMobileTreatmentsOpen(!mobileTreatmentsOpen)}
                      aria-expanded={mobileTreatmentsOpen}
                      className="flex w-full items-center justify-between py-5 font-heading text-3xl font-bold"
                    >
                      <span>{item.name}</span>
                      <ChevronDown
                        className={`h-6 w-6 transition-transform duration-300 ${mobileTreatmentsOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                    {mobileTreatmentsOpen && (
                      <div className="grid grid-cols-1 gap-1 pb-5">
                        {MAIN_TREATMENTS.slice(0, 8).map((treatment) => (
                          <Link
                            key={treatment.slug}
                            href={`/tratamientos/${treatment.slug}`}
                            className="flex items-center justify-between rounded-xl px-3 py-2.5 text-base text-white/75 hover:bg-white/10 hover:text-white transition-colors"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {treatment.name}
                            <ArrowUpRight className="h-4 w-4 opacity-50" />
                          </Link>
                        ))}
                        <Link
                          href="/tratamientos"
                          className="px-3 py-2.5 text-base font-semibold text-white"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          Ver todos los tratamientos →
                        </Link>
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`hero-in flex items-center justify-between border-b border-white/10 py-5 font-heading text-3xl font-bold ${
                      isActive(item.href) ? "text-white" : "text-white/80"
                    }`}
                    style={{ animationDelay: `${i * 60}ms`, animationDuration: "0.6s" }}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                    {isActive(item.href) && <span className="h-2.5 w-2.5 rounded-full bg-white" />}
                  </Link>
                )
              )}
            </div>

            <div
              className="hero-in mt-8 space-y-5"
              style={{ animationDelay: "360ms", animationDuration: "0.6s" }}
            >
              <Link
                href="/pedir-cita"
                className="flex items-center justify-between rounded-full bg-white py-2 pl-7 pr-2 text-lg font-semibold text-black"
                onClick={() => setMobileMenuOpen(false)}
              >
                Pedir Cita
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-black text-white">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </Link>
              <div className="flex flex-col gap-3 text-sm text-white/70">
                <a href={`tel:${CLINIC_INFO.phone}`} className="flex items-center gap-3">
                  <Phone className="h-4 w-4" />
                  {CLINIC_INFO.phoneDisplay}
                </a>
                <a href={`mailto:${CLINIC_INFO.email}`} className="flex items-center gap-3">
                  <Mail className="h-4 w-4" />
                  {CLINIC_INFO.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
