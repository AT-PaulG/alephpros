/**
 * Photo feed on /projects, and the filters beside it.
 *
 * Two kinds of photo, never mixed up:
 * - work: an AlephPros job. The clean original goes in assets/photos/; run
 *   `node scripts/watermark.mjs` to write the marked copy to public/images/projects/.
 * - idea: a free-to-use stock photo in public/images/ideas/, always labelled "Design idea" and
 *   never watermarked, because AlephPros didn't build it or take it. They live in
 *   data/ideas.ts.
 *
 * To add a job photo, add an entry to `work` with every filter it belongs to.
 */
import { type Idea, ideas } from "./ideas";
import type { Photo } from "./types";

export type FilterId =
  | "remodel"
  | "bathroom"
  | "kitchen"
  | "tile"
  | "wood-to-tile"
  | "carpet-to-tile"
  | "electrical"
  | "chandelier"
  | "outdoor-lighting"
  | "commercial";

export type Filter = {
  id: FilterId;
  label: string;
  /** Service the "Get a quote" link opens (lib/services.ts). */
  service: string;
  /** Shown indented under this filter, which also includes its photos. */
  parent?: FilterId;
};

export const filters: Filter[] = [
  { id: "remodel", label: "Remodel", service: "A-101" },
  {
    id: "bathroom",
    label: "Bathroom remodel",
    service: "A-103",
    parent: "remodel",
  },
  {
    id: "kitchen",
    label: "Kitchen remodel",
    service: "A-102",
    parent: "remodel",
  },
  { id: "tile", label: "Tile work", service: "I-202" },
  {
    id: "wood-to-tile",
    label: "Wood floor to tile",
    service: "I-202",
    parent: "tile",
  },
  {
    id: "carpet-to-tile",
    label: "Carpet to tile",
    service: "I-202",
    parent: "tile",
  },
  { id: "electrical", label: "Electrical work", service: "E-301" },
  {
    id: "chandelier",
    label: "Chandeliers",
    service: "E-201",
    parent: "electrical",
  },
  {
    id: "outdoor-lighting",
    label: "Outdoor lighting",
    service: "E-102",
    parent: "electrical",
  },
  { id: "commercial", label: "Commercial interiors", service: "A-301" },
];

export type GalleryPhoto = Photo & {
  kind: "work" | "idea";
  title: string;
  /** Pixel size of the file, so the feed keeps its place while photos load. */
  width: number;
  height: number;
  /** The most specific filters it belongs to; parents are added automatically. */
  tags: FilterId[];
  /** Stock photos only: photographer and source page. */
  by?: string;
  source?: string;
};

export const copy = {
  title: "Project photos",
  filters: "Type of work",
  all: "All photos",
  work: "AlephPros project",
  idea: "Design idea",
  ideasTitle: "Design ideas",
  ideasNote:
    "Stock photos to help you choose a style. These are not AlephPros projects.",
  photoBy: "Photo:",
  strip: "Photos and ideas",
  seeAll: "See all photos",
  text: "Text us about this",
  quote: "Get a quote",
  photos: (n: number) => `${n} ${n === 1 ? "photo" : "photos"}`,
  /** Opening line of the text message a visitor sends from a photo. */
  message: (title: string) =>
    `Hi AlephPros, I'd like something like this: ${title}`,
};

const P = "/images/projects";

const work: GalleryPhoto[] = [
  {
    kind: "work",
    src: `${P}/roofline.jpg`,
    width: 1179,
    height: 634,
    title: "Permanent roofline lighting",
    alt: "Two-story brick home at dusk with warm white roofline lighting",
    tags: ["outdoor-lighting"],
  },
  {
    kind: "work",
    src: `${P}/tubes-foyer.jpg`,
    width: 1200,
    height: 1600,
    title: "Glass pendant cascade, two-story foyer",
    alt: "Cascade of glass tube pendants in a two-story foyer",
    tags: ["chandelier"],
  },
  {
    kind: "work",
    src: `${P}/crystal-tiered.jpg`,
    width: 1200,
    height: 1600,
    title: "Tiered crystal chandelier",
    alt: "Tiered crystal chandelier in a vaulted room, scaffolding beside it",
    tags: ["chandelier"],
  },
  {
    kind: "work",
    src: `${P}/amber-cascade.jpg`,
    width: 900,
    height: 1600,
    title: "Amber glass globe cascade",
    alt: "Glass globe cascade chandelier in a two-story room, with scaffolding beside it",
    tags: ["chandelier"],
  },
  {
    kind: "work",
    src: `${P}/flushmount.jpg`,
    width: 1600,
    height: 900,
    title: "Gold flush mount",
    alt: "Gold flush-mount fixture with glass bulbs, seen from below",
    tags: ["chandelier"],
  },
];

/** Stock photos, one filter after another, so "All photos" mixes the types of work. */
const stock: GalleryPhoto[] = (() => {
  const list: Idea[] = Object.values(ideas).filter((p) => p.tags.length);
  const groups = filters.map((f) => list.filter((p) => p.tags[0] === f.id));
  const longest = Math.max(...groups.map((g) => g.length));
  return Array.from({ length: longest }, (_, i) =>
    groups.flatMap((g) => g.slice(i, i + 1)),
  )
    .flat()
    .map((p) => ({ ...p, kind: "idea" as const }));
})();

export const gallery: GalleryPhoto[] = [...work, ...stock];

/** Filter that matches a service code ("I-205" → tile), for the photo strip on service pages. */
export function filterForCode(code: string): Filter | undefined {
  if (code === "E-103") return filters.find((f) => f.id === "electrical");
  return (
    filters.find((f) => f.service === code) ??
    filters.find((f) => f.service.slice(0, 3) === code.slice(0, 3))
  );
}

/** True when the photo belongs to the filter or to one of its sub-filters. */
export const inFilter = (p: GalleryPhoto, id: FilterId) =>
  p.tags.some(
    (t) => t === id || filters.find((f) => f.id === t)?.parent === id,
  );
