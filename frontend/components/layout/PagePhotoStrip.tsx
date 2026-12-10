"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Muestra la franja de fotos al final de las páginas de clínica, tratamientos y contacto. */
export function PagePhotoStrip({ children }: { children: ReactNode }) {
  const pathname = usePathname() || "";
  const show =
    pathname.startsWith("/tratamientos") ||
    pathname.startsWith("/clinica-dental-viladecans") ||
    pathname.startsWith("/contacto");
  return show ? <>{children}</> : null;
}
