/**
 * Projects: the index (/projects) and each project (/projects/[slug]).
 * The projects themselves are in lib/projects.ts (only `publish: true` entries are shown).
 * Source: copy deck, Home › "Completed projects".
 */
import { cta } from "./shared";
import type { Seo } from "./types";

export const seo: Seo = {
  title: "Remodel, Tile & Lighting Projects in DFW | AlephPros",
  description:
    "Photos and videos of AlephPros tile, bathroom, kitchen, outdoor kitchen, wood floor and chandelier work across Dallas–Fort Worth, plus design ideas for your project.",
  path: "/projects",
};

export const index = {
  title: "Projects",
  lead: "Pick a type of work and scroll through the photos. See something you like? Text us the picture.",
  caseStudies: "Completed projects",
  cardLink: "View project",
};

export const detail = {
  challenge: "The challenge",
  approach: "How we built it",
  scope: "Scope",
  specs: "Measured",
  duration: "Time on site",
  occupied: "Owners lived in the home during the work",
  product: "Fixture from the lighting store",
  budget: "Budget",
  action: cta.quoteLike,
  related: "More projects like this",
};

export const reviews = {
  id: "reviews",
  title: "From homeowners",
  // TODO: shown before each homeowner has approved their review; confirm before launch.
  note: "First name, project type and city, shared with permission.",
};

export const draft = {
  banner:
    "Draft: this project isn't published yet. You only see it while developing (pnpm dev).",
  photoToCome: "Photos to come",
  facts: {
    city: "City",
    completed: "Completed",
    duration: "Time on site",
    property: "Property",
    occupied: "Occupied during work",
    yes: "Yes",
  },
  servicesUsed: "Services on this job",
  fixture: "Fixture from the lighting store",
};
