/**
 * Company facts only: who AlephPros is and how to reach it. Every value here is verified;
 * anything still to confirm is marked TODO and kept off the pages.
 * Services live in services.ts, the process in howWeBuild.ts, proof in projects.ts and testimonials.ts.
 */
export type License = { label: string; holder: string; number: string };

export const site = {
  name: "AlephPros",
  url: "https://www.alephpros.com",
  /** One line used in meta tags, the footer and search results. */
  description:
    "Home builder, remodeler and commercial interior contractor in Dallas–Fort Worth. Planned before it's built, priced in writing, built to schedule.",
  /** Boilerplate for About, press and the Google profile. */
  boilerplate:
    "AlephPros is a general contractor and builder based in McKinney, Texas, serving the Dallas–Fort Worth area. We build new homes from the ground up, remodel existing ones and build out commercial interiors, with electrical, plumbing, lighting and finishes run by one project team from first site visit to final walkthrough.",
  /** Internal positioning line; not shown as a headline. */
  positioning:
    "AlephPros plans, builds and maintains the homes and commercial properties of North Texas, one building system at a time.",
  /** Supplied by the owner (Nov 2026). */
  vision:
    "Our goal is to become one of the biggest construction firms in the region. We are starting with home remodeling and will grow as our experience does.",
  phone: {
    display: "(469) 610-9328",
    href: "tel:+14696109328",
    /** Opens a new text message to the same number. */
    sms: "sms:+14696109328",
  },
  whatsapp: "https://wa.me/14696109328",
  address: {
    street: "7300 State Hwy 121, Ste 300",
    city: "McKinney",
    region: "TX",
    postal: "75070",
  },
  hours: [
    { days: "Mon–Fri", time: "8:00 am – 6:00 pm" },
    { days: "Sat", time: "8:00 am – 5:00 pm" },
  ],
  // TODO: paste the exact profile URLs.
  social: {
    facebook: "https://www.facebook.com/",
    instagram: "https://www.instagram.com/",
  },
  /**
   * Licenses shown in the footer and in structured data. Add only numbers checked against the
   * state's records (tdlr.texas.gov for electrical and HVAC, tsbpe.texas.gov for plumbing).
   * TODO: 326805 was listed here as a Master Electrician license, but TDLR has it as a
   * Journeyman Electrician license that expired 10/13/2026 (checked Dec 27, 2026). Add the
   * current license once the owner supplies it. Texas has no state general contractor license,
   * so never claim one.
   */
  licenses: [] as License[],
  /**
   * Insurance and licensing, worded to match what the owner said (Dec 27, 2026). Keep the limits:
   * "up to", "depending on project size" and "most of the cities". Texas requires the license
   * number in advertising for electrical (16 TAC 73.51), HVAC (16 TAC 75.71) and plumbing
   * (22 TAC 367.10) work, so add each number to `licenses` above; the footer then lists them.
   */
  credentials: {
    title: "Licensed and insured",
    items: [
      {
        title: "Insurance",
        body: "We carry up to $5 million in insurance, depending on the size of the project.",
      },
      {
        title: "City licensing",
        body: "Our team is licensed in most of the cities we work in. Ask us about yours.",
      },
      {
        title: "Licensed trades",
        body: "A master electrician, a master plumber and a licensed HVAC contractor are available for your project.",
      },
    ],
  },
} as const;

/** Cities with a service-area page. */
export const serviceAreas = [
  "Addison",
  "Allen",
  "Aubrey",
  "Carrollton",
  "Celina",
  "Dallas",
  "Frisco",
  "Garland",
  "Irving",
  "Little Elm",
  "McKinney",
  "Murphy",
  "Parker",
  "Plano",
  "Prosper",
  "Richardson",
  "Wylie",
] as const;

export type ServiceAreaCity = (typeof serviceAreas)[number];
