// Clinic facts shared by the structured data (JSON-LD) on each page and by llms.txt.
// Keep them in line with what the pages show: address, hours, fees and contact details.
import doctorPhoto from "@/assets/dr-khushali-800.webp";

import { absoluteUrl, siteUrl } from "./site";

export const CLINIC = {
  name: "Dr. Khushali's Spine Clinic",
  alternateName: "Vishvas Clinic",
  doctor: "Dr. Khushali H. Patel",
  telephone: "+91-96628-77200",
  whatsapp: "https://wa.me/919662877200",
  instagram: "https://www.instagram.com/vishvas_clinic_rajkot/",
  map: "https://maps.app.goo.gl/ZttyqMB9EEZNJdxz7",
  // Taken from the clinic's Google Maps listing (the map link above).
  geo: { latitude: 22.2588846, longitude: 70.8190275 },
  address: {
    streetAddress: "Vishvas Clinic, Ramnagar 6, near Akshar Day School, Kothariya Chowkdi",
    addressLocality: "Rajkot",
    addressRegion: "Gujarat",
    postalCode: "360002",
    addressCountry: "IN",
  },
  priceRange: "₹300–₹500",
} as const;

const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export const OPENING_HOURS = [
  { "@type": "OpeningHoursSpecification", dayOfWeek: WEEKDAYS, opens: "10:00", closes: "13:00" },
  { "@type": "OpeningHoursSpecification", dayOfWeek: WEEKDAYS, opens: "16:00", closes: "21:00" },
  { "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: "10:00", closes: "13:00" },
];

/** Stable id so other pages can point to the same clinic entity. */
export const CLINIC_ID = siteUrl("/#clinic");

/** The doctor's photo as an absolute URL, for structured data. */
export const CLINIC_IMAGE = absoluteUrl(doctorPhoto);

export type FaqItem = { q: string; a: string };

/** FAQPage structured data built from the questions shown on the page. */
export function faqJsonLd(items: readonly FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((it) => ({
      "@type": "Question",
      name: it.q,
      acceptedAnswer: { "@type": "Answer", text: it.a },
    })),
  };
}

/** Clinic (Physician) structured data for the home page. */
export function clinicJsonLd({ description }: { description: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Physician",
    "@id": CLINIC_ID,
    name: CLINIC.name,
    alternateName: CLINIC.alternateName,
    description,
    medicalSpecialty: "Chiropractic",
    url: siteUrl("/"),
    telephone: CLINIC.telephone,
    image: CLINIC_IMAGE,
    logo: siteUrl("/apple-touch-icon.png"),
    priceRange: CLINIC.priceRange,
    address: { "@type": "PostalAddress", ...CLINIC.address },
    geo: { "@type": "GeoCoordinates", ...CLINIC.geo },
    hasMap: CLINIC.map,
    areaServed: { "@type": "City", name: "Rajkot" },
    sameAs: [CLINIC.instagram],
    availableService: {
      "@type": "MedicalTherapy",
      name: "Bone Setting (non-surgical chiropractic care)",
    },
    employee: { "@type": "Person", name: CLINIC.doctor, jobTitle: "Chiropractor" },
    openingHoursSpecification: OPENING_HOURS,
  };
}

/** WebSite structured data, which helps search engines show the site name. */
export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: CLINIC.name,
    alternateName: CLINIC.alternateName,
    url: siteUrl("/"),
    inLanguage: "gu",
  };
}

/** Short clinic entry for other pages (for example as a page's publisher). */
export function clinicSummaryJsonLd() {
  return {
    "@type": "Physician",
    "@id": CLINIC_ID,
    name: CLINIC.name,
    url: siteUrl("/"),
    telephone: CLINIC.telephone,
    image: CLINIC_IMAGE,
    priceRange: CLINIC.priceRange,
    address: { "@type": "PostalAddress", ...CLINIC.address },
  };
}
