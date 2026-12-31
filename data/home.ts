/**
 * Home page. Words follow the v4 home design (Designs/V4/80-home-v4-desktop) and, where the
 * design doesn't show a slide, the copy deck (Home › carousel slides).
 * Codes must exist in lib/services.ts; the check at the bottom fails the build if one doesn't.
 * Photos: AlephPros jobs, or stock through ideaPhoto(), which labels them "Design idea". No renders.
 */
import { codeNames } from "@/lib/services";
import type { SystemCode } from "@/lib/systems";
import type { FilterId } from "./gallery";
import { ideaPhoto } from "./ideas";
import { cta } from "./shared";
import type { Cta, Fact, Photo, SectionHead, Seo, Statement } from "./types";

export const seo: Seo = {
  title: "Home Builder & Commercial Interiors in DFW | AlephPros",
  description:
    "New homes from the ground up, remodeling and commercial interiors across Dallas–Fort Worth, from one builder. Priced in writing, built to schedule.",
  path: "/",
};

export const hero = {
  headline:
    "Home builder and commercial interior contractor in Dallas–Fort Worth",
  lead: "New homes from the ground up, remodels, and offices, shops and restaurants built out inside. One contractor from the first site visit to the final walkthrough.",
  action: { label: "View projects", href: "/projects" } satisfies Cta,
};

export type HeroSlide = {
  /** Service code from lib/services.ts. */
  code: string;
  title: string;
  line: string;
  /** Word used in "Calculate your ___ project". Leave out for work priced on site. */
  ctaWord?: string;
  /** Button for work priced on site, instead of the calculator. */
  action?: Cta;
  /** Two facts shown under the carousel while this slide is on. */
  facts: [Fact, Fact];
  image?: Photo;
  /** Line drawing shown until there is a real photo (components/graphics/BuildDrawing). */
  drawing?: BuildDrawingName;
  /** Set by the page from image.project (lib/routes › caseStudyHref). */
  caseHref?: string;
};

export type BuildDrawingName = "house" | "commercial" | "remodel";

export const carousel = {
  label: "Services",
  hint: "Pauses on hover. Arrow keys work.",
  /** Shown instead of `hint` on touch screens (mobile layout). */
  hintTouch: "Swipe or tap a service. Pauses when you touch it.",
  /** Link under the button when the slide's photo has a case study. */
  caseStudy: "View the case study",
  previous: "Previous service",
  next: "Next service",
  /** Milliseconds each slide stays up. */
  duration: 6000,
};

/**
 * Order follows the business (owner, Dec 2026): residential ground-up, remodeling and
 * commercial interiors, then the lighting work we have photos of. Painting and flooring are in the ticker.
 */
export const heroSlides: HeroSlide[] = [
  {
    code: "A-201",
    title: "New homes",
    line: "New houses, rebuilds and guest houses, built from the slab up on your lot.",
    action: {
      label: cta.visit.label,
      href: "/contact?service=A-201#site-visit",
    },
    image: ideaPhoto("home-framing"),
    facts: [
      {
        label: "Your lot",
        text: "Setbacks, utilities and soil reviewed before a plan is drawn.",
      },
      {
        label: "One builder",
        text: "Foundation, framing, every trade and the final inspection.",
      },
    ],
  },
  {
    code: "A-101",
    title: "Remodeling",
    line: "Kitchens, baths and whole-home renovations, built while you keep living there.",
    ctaWord: "remodeling",
    image: ideaPhoto("kitchen-waterfall-island"),
    facts: [
      {
        label: "Occupied homes",
        text: "Phased room by room, with dust contained and the rest protected.",
      },
      {
        label: "One plan",
        text: "Framing, electrical, plumbing and finishes on a single schedule.",
      },
    ],
  },
  {
    code: "A-301",
    title: "Commercial interiors",
    line: "Offices, shops and restaurants built out inside: walls, kitchens, restrooms, tile and lighting.",
    action: {
      label: cta.visit.label,
      href: "/contact?service=A-301#site-visit",
    },
    image: ideaPhoto("commercial-office"),
    facts: [
      {
        label: "Inside work",
        text: "Leased suites and working spaces, in buildings that already stand.",
      },
      {
        label: "Around hours",
        text: "Phased so your business can keep running where the building allows it.",
      },
    ],
  },
  {
    code: "E-201",
    title: "Chandeliers",
    line: "Supplied, assembled and hung, on ceilings up to 23 ft.",
    ctaWord: "chandelier",
    facts: [
      {
        label: "Ceiling height",
        text: "Two-story foyers and vaulted rooms, up to 23 ft. Lifts and reinforced mounts.",
      },
      {
        label: "Fixtures",
        text: "Supplied from our store or yours, assembled and leveled on site.",
      },
    ],
    image: {
      src: "/images/projects/amber-cascade.jpg",
      alt: "Glass globe cascade chandelier in a two-story room, with scaffolding beside it",
      position: "50% 40%",
    },
  },
  {
    code: "E-102",
    title: "Permanent lighting",
    line: "Roofline lighting installed once, controlled from your phone, on every night of the year.",
    ctaWord: "lighting",
    facts: [
      {
        label: "Installed once",
        text: "Track mounted along the roofline, on every night of the year.",
      },
      {
        label: "Phone control",
        text: "Colors, schedules and scenes from an app.",
      },
    ],
    image: {
      src: "/images/projects/roofline.jpg",
      alt: "Brick home at dusk with permanent roofline lighting",
      position: "50% 0%",
    },
  },
];

/** Yellow ticker under the hero: service codes and names, linked to their pages. */
export const ticker: { code: string; label: string }[] = [
  { code: "A-201", label: "New homes" },
  { code: "A-302", label: "Tenant finish-out" },
  { code: "A-401", label: "Restaurant kitchens" },
  { code: "A-305", label: "Commercial tile" },
  { code: "A-102", label: "Kitchen remodeling" },
  { code: "A-103", label: "Bathroom remodeling" },
  { code: "I-102", label: "Interior painting" },
  { code: "E-102", label: "Permanent lighting" },
  { code: "E-201", label: "Chandeliers" },
  { code: "P-101", label: "Plumbing" },
];

export const statement: Statement & { link: Cta } = {
  dark: "Homes from the ground up. Businesses from the inside.",
  light:
    "We plan before we build: one schedule across every trade, one written price, and one project manager who answers for the whole job.",
  link: { label: "How we build", href: "/how-we-build" },
};

/** The three lines of work. Names and links come from lib/services.ts by code. */
export const whatWeBuild: SectionHead & {
  items: { code: string; eyebrow: string; body: string; image: Photo }[];
} = {
  title: "What we build",
  lead: "Residential construction and remodeling, and commercial interiors.",
  items: [
    {
      code: "A-201",
      eyebrow: "Residential",
      body: "New houses on your lot, teardowns and rebuilds, and guest houses, from the slab to the final inspection.",
      image: ideaPhoto("remodel-framing"),
    },
    {
      code: "A-101",
      eyebrow: "Residential",
      body: "Kitchens, baths, whole homes and additions, phased so you can keep living there.",
      image: ideaPhoto("bath-green-vanity"),
    },
    {
      code: "A-301",
      eyebrow: "Commercial",
      body: "Offices, shops and restaurants built out and updated inside: kitchens, restrooms, tile, lighting and paint.",
      image: ideaPhoto("commercial-restaurant"),
    },
  ],
};

export type HomeProject = {
  code: string;
  title: string;
  /** Desktop caption. */
  line: string;
  /** Mobile caption under the small portrait cards. */
  short?: string;
  href: string;
  image: Photo;
  /** Full-width card (desktop: first and large; mobile: last, across both columns). */
  wide?: boolean;
  /** Only in the mobile layout, which shows three cards instead of two. */
  mobileOnly?: boolean;
};

export const completedProjects: SectionHead & {
  link: Cta;
  items: HomeProject[];
} = {
  title: "Completed projects",
  link: { label: "View more projects", href: "/projects" },
  // TODO: point each card at its project page once the entry in lib/projects.ts is published.
  items: [
    {
      code: "E-102",
      title: "Permanent roofline lighting",
      line: "Two-story brick home, warm white, installed at dusk.",
      href: "/projects",
      image: {
        src: "/images/projects/roofline.jpg",
        alt: "Two-story brick home with warm white roofline lighting at dusk",
        position: "50% 0%",
      },
      wide: true,
    },
    {
      code: "E-201",
      title: "Tiered crystal chandelier",
      line: "Vaulted room, hung from scaffolding.",
      short: "E-201, vaulted room",
      href: "/projects",
      image: {
        src: "/images/projects/crystal-tiered.jpg",
        alt: "Tiered crystal chandelier in a vaulted room, scaffolding beside it",
        position: "50% 40%",
      },
    },
    {
      code: "E-201",
      title: "Aurora pendant",
      line: "Two-story foyer, glass pendants hung to set heights.",
      short: "E-201, two-story foyer",
      href: "/projects",
      image: {
        src: "/images/projects/tubes-foyer.jpg",
        alt: "Cascade of glass tube pendants in a two-story foyer",
        position: "50% 35%",
      },
      mobileOnly: true,
    },
  ],
};

/** Photo tiles that open the project feed on one filter (data/gallery.ts). */
export const browseWork: SectionHead & {
  items: { filter: FilterId; image: Photo }[];
} = {
  title: "Find your project",
  lead: "Pick a type of work to see photos and ideas.",
  items: [
    {
      filter: "bathroom",
      image: {
        src: "/images/projects/stone-walk-in-shower.jpg",
        alt: "Bathroom with stone-look walls and a glass walk-in shower",
        position: "50% 0%",
      },
    },
    {
      filter: "kitchen",
      image: {
        src: "/images/projects/kitchen-dark-cabinets.jpg",
        alt: "Kitchen with dark cabinets and marble backsplash",
        position: "50% 0%",
      },
    },
    {
      filter: "tile",
      image: {
        src: "/images/projects/double-vanity-marble-floor.jpg",
        alt: "Bathroom with marble-look floor tile",
      },
    },
    { filter: "wood-to-tile", image: ideaPhoto("tile-entry-marble") },
    { filter: "carpet-to-tile", image: ideaPhoto("tile-living-room") },
    {
      filter: "chandelier",
      image: {
        src: "/images/projects/amber-cascade.jpg",
        alt: "Glass globe cascade chandelier in a two-story room",
        position: "50% 40%",
      },
    },
    { filter: "electrical", image: ideaPhoto("electric-testing") },
    { filter: "commercial", image: ideaPhoto("commercial-cafe") },
  ],
};

export type HomeSystem = {
  code: SystemCode;
  /** Short list of what the system covers (desktop card). */
  line: string;
  /** Longer list for the bigger mobile card. Falls back to `line`. */
  detail?: string;
  /** "Featured: …" line on the mobile card, when the system has a featured job. */
  featured?: string;
  /** Project photo; without one the card shows the system's line drawing. */
  image?: Photo;
  /** Set by the page from image.project (lib/routes › caseStudyHref). */
  caseHref?: string;
};

export const buildingSystems: SectionHead & {
  caseStudy: string;
  leadShort: string;
  linkLabel: string;
  note: string;
  items: HomeSystem[];
} = {
  title: "Building systems",
  lead: "Every service belongs to a system, coded like a construction drawing set.",
  leadShort:
    "Every service belongs to a system, coded like a construction drawing set.",
  // "Explore" is on the copy deck's never-use list; the design uses it, so it stays here to change in one place.
  linkLabel: "Explore",
  note: "Photos marked “Design idea” are stock photos, shown until we add our own.",
  caseStudy: "View the case study",
  items: [
    {
      code: "A",
      line: "New homes, remodels, commercial interiors",
      image: ideaPhoto("remodel-open-plan"),
    },
    {
      code: "I",
      line: "Painting, tile, flooring, finishes",
      image: {
        src: "/images/projects/fireplace-tile-wall.jpg",
        alt: "Porcelain tile fireplace wall with hidden lighting",
      },
    },
    {
      code: "E",
      line: "Lighting, chandeliers, panels, smart homes",
      detail:
        "Architectural lighting, chandeliers, panels, EV charging, smart homes.",
      featured: "Featured: gold flush mount install",
      image: {
        src: "/images/projects/flushmount.jpg",
        alt: "Gold flush-mount fixture with glass bulbs, seen from below",
      },
    },
    {
      code: "P",
      line: "Repiping, heaters, drains, filtration",
      image: ideaPhoto("tile-marble-shower"),
    },
    {
      code: "G",
      line: "Management, rentals, trade training",
      image: ideaPhoto("outdoor-porch"),
    },
  ],
};

export const measurement = {
  value: "23",
  unit: "ft",
  line: "Ceilings we hang chandeliers under, with lifts, scaffolding and reinforced mounts.",
  lineShort: "Ceilings we hang chandeliers under.",
  caseStudy: "View the case study",
  image: {
    src: "/images/projects/tubes-foyer.jpg",
    alt: "",
    position: "50% 35%",
  } as Photo,
};

export const process: SectionHead & {
  leadShort: string;
  link: Cta;
  steps: { title: string; body: string }[];
} = {
  title: "How a project runs",
  lead: "Our delivery framework: plan, assemble, coordinate, execute, monitor, optimize, deliver.",
  leadShort: "Our delivery framework, in seven steps.",
  link: { label: "How we build", href: "/how-we-build" },
  steps: [
    { title: "Plan", body: "Scope, budget and schedule from your quote" },
    { title: "Assemble", body: "The right team and prequalified trades" },
    { title: "Coordinate", body: "One master schedule, materials ordered" },
    { title: "Execute", body: "Crew on site, daily progress updates" },
    { title: "Monitor", body: "Quality and safety checks" },
    { title: "Optimize", body: "Changes priced and approved first" },
    { title: "Deliver", body: "Walkthrough, warranty, handover" },
  ],
};

export const testimonial = {
  eyebrow: "From a homeowner",
  /** Name of the review in lib/testimonials.ts. TODO: shown before approval; confirm before launch. */
  name: "Martha W.",
  link: { label: "Read more reviews", href: "/projects#reviews" } satisfies Cta,
};

export const closing = {
  title: "Tell us what you're building.",
  action: cta.calculate,
};

// Every code on the page must be a real service code.
for (const code of [
  ...heroSlides.map((s) => s.code),
  ...ticker.map((t) => t.code),
  ...whatWeBuild.items.map((b) => b.code),
  ...completedProjects.items.map((p) => p.code),
]) {
  if (!codeNames[code])
    throw new Error(`data/home.ts uses unknown service code ${code}`);
}
