/**
 * Service-area pages (/service-areas/[city]). The city list is in lib/site.ts (serviceAreas).
 * {city} and {service} are replaced per page.
 *
 * Each city leads with a different featured service so the pages don't read as copies of
 * one template (Google treats near-identical city pages as doorway pages). The copy only says
 * what the owner has confirmed: AlephPros has done lighting and remodeling work across DFW,
 * Prosper to Wylie. It never claims a specific job in a city; case studies don't name a city,
 * and the "recent work" on these pages is labelled by service, not by place.
 */
import type { ServiceAreaCity } from "@/lib/site";
import { cta } from "./shared";

export const slugFor = (city: string) =>
  city.toLowerCase().replace(/\s+/g, "-");

/** Featured service per city: a service or sub-service code from lib/services.ts. */
export const featured: Record<ServiceAreaCity, string> = {
  Addison: "A-304", // Commercial kitchens & restrooms
  Allen: "A-103", // Bathroom remodeling
  Aubrey: "A-204", // Guest houses & garage apartments
  Carrollton: "E-102", // Permanent outdoor lighting
  Celina: "A-202", // Build on your lot
  Dallas: "A-302", // Tenant finish-out
  Frisco: "A-301", // Commercial interiors
  Garland: "A-102", // Kitchen remodeling
  Irving: "A-305", // Commercial tile & flooring
  "Little Elm": "A-105", // Structural work & additions
  McKinney: "A-101", // Remodeling & renovation (home office city)
  Murphy: "A-104", // Whole-home renovation
  Parker: "A-203", // Teardown & rebuild
  Plano: "A-303", // Commercial remodeling
  Prosper: "A-201", // New home construction
  Richardson: "I-102", // Interior painting
  Wylie: "I-205", // Showers & backsplashes
};

export const template = {
  title: "Home builder & commercial interiors in {city}, TX",
  /** Meta description: leads with the featured service so each city's snippet differs. */
  description:
    "{service} in {city}, TX, plus new homes, remodels and commercial interiors, from one contractor. Priced in writing, built to schedule.",
  lead: "We build new homes, remodel existing ones and build out commercial interiors in {city} and across Dallas–Fort Worth with one team, one schedule and one written price.",
  /** Confirmed by the owner (Nov 2026): jobs across DFW, Prosper to Wylie. */
  worked:
    "AlephPros serves {city} and the rest of Dallas–Fort Worth, from Celina down to Dallas. Besides building, our crews handle lighting and chandeliers, whole-home remodels, kitchens, baths, paint and tile.",
  featuredEyebrow: "Featured in {city}",
  recentWork: "Recent {service} work",
  buildTitle: "What we build in {city}",
  systemsTitle: "Every trade on one team",
  systemsLead:
    "Every service belongs to one of five building systems. All of them are available in {city}.",
  nearby: "Nearby cities",
  action: cta.calculate,
};

export const fill = (
  text: string,
  city: string,
  extra: Record<string, string> = {},
) =>
  Object.entries({ city, ...extra }).reduce(
    (t, [k, v]) => t.replaceAll(`{${k}}`, v),
    text,
  );
