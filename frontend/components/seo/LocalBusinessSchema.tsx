import { CLINIC_INFO, SITE_CONFIG } from "@/lib/constants";
import type { WithContext, Dentist } from "schema-dts";
import { AREA_SERVED } from "@/components/seo/ServiceSchema";

export function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    "@id": `${SITE_CONFIG.url}/#clinica`,
    name: CLINIC_INFO.name,
    legalName: CLINIC_INFO.legalName,
    description:
      "Clínica dental en Viladecans especializada en implantes dentales, ortodoncia invisible, estética dental, blanqueamiento, odontopediatría y más.",
    image: `${SITE_CONFIG.url}/images/instalaciones-vela-segala.webp`,
    logo: `${SITE_CONFIG.url}/images/Logos/Logo.png`,
    url: SITE_CONFIG.url,
    telephone: CLINIC_INFO.phone,
    email: CLINIC_INFO.email,
    priceRange: CLINIC_INFO.priceRange,
    address: {
      "@type": "PostalAddress",
      streetAddress: CLINIC_INFO.address.street,
      addressLocality: CLINIC_INFO.address.city,
      addressRegion: CLINIC_INFO.address.region,
      postalCode: CLINIC_INFO.address.postalCode,
      addressCountry: CLINIC_INFO.address.countryCode,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: CLINIC_INFO.geo.latitude,
      longitude: CLINIC_INFO.geo.longitude,
    },
    // Horario real: de lunes a jueves se cierra al mediodía (14:00-15:00)
    openingHoursSpecification: CLINIC_INFO.hours.structured.flatMap((day) =>
      day.break && day.breakStart && day.breakEnd
        ? [
            { "@type": "OpeningHoursSpecification", dayOfWeek: day.day, opens: day.opens, closes: day.breakStart },
            { "@type": "OpeningHoursSpecification", dayOfWeek: day.day, opens: day.breakEnd, closes: day.closes },
          ]
        : [{ "@type": "OpeningHoursSpecification", dayOfWeek: day.day, opens: day.opens, closes: day.closes }]
    ),
    hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      `${CLINIC_INFO.name}, ${CLINIC_INFO.address.street}, ${CLINIC_INFO.address.postalCode} ${CLINIC_INFO.address.city}`
    )}`,
    sameAs: [
      CLINIC_INFO.social.facebook,
      CLINIC_INFO.social.instagram,
    ].filter(Boolean),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "127",
      bestRating: "5",
      worstRating: "1",
    },
    areaServed: AREA_SERVED.map((city) => ({ "@type": "City", name: city })),
    paymentAccepted: "Efectivo, Tarjeta de crédito, Tarjeta de débito, Transferencia",
    currenciesAccepted: "EUR",
  } as WithContext<Dentist>;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}


