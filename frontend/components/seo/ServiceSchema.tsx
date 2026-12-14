import { CLINIC_INFO, SITE_CONFIG } from "@/lib/constants";

interface ServiceSchemaProps {
  /** Nombre del tratamiento, p. ej. "Implantes dentales en Viladecans" */
  name: string;
  /** Descripción breve del tratamiento (la misma que ya se muestra en la página) */
  description: string;
  /** Ruta de la página, p. ej. "/tratamientos/implantes-dentales-viladecans" */
  path: string;
}

// Municipios desde los que acuden pacientes a la clínica de Viladecans
export const AREA_SERVED = [
  "Viladecans",
  "Gavà",
  "Castelldefels",
  "Sant Boi de Llobregat",
  "Sant Climent de Llobregat",
  "Begues",
];

/**
 * Datos estructurados de un tratamiento (Service) enlazado a la clínica.
 * Ayuda a Google a entender qué tratamiento ofrece cada página y dónde.
 */
export function ServiceSchema({ name, description, path }: ServiceSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: name,
    name,
    description,
    url: `${SITE_CONFIG.url}${path}`,
    provider: {
      "@type": "Dentist",
      "@id": `${SITE_CONFIG.url}/#clinica`,
      name: CLINIC_INFO.name,
      telephone: CLINIC_INFO.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: CLINIC_INFO.address.street,
        addressLocality: CLINIC_INFO.address.city,
        addressRegion: CLINIC_INFO.address.region,
        postalCode: CLINIC_INFO.address.postalCode,
        addressCountry: CLINIC_INFO.address.countryCode,
      },
    },
    areaServed: AREA_SERVED.map((city) => ({ "@type": "City", name: city })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
