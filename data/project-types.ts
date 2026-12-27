/**
 * Type-of-work pages (/projects/<slug>): the words around our own photos and videos of one filter.
 * The photos come from data/gallery.ts by filter, so new ones show up by themselves.
 *
 * Give a type a page once it has at least six photos or videos of our own. Until then its filter on
 * /projects and its service page are enough: kitchens, outdoor lighting and commercial interiors
 * don't have one yet. Describe only what the photos show.
 */
import type { FilterId } from "./gallery";

export type ProjectType = {
  slug: string;
  filter: FilterId;
  /** Page heading. */
  name: string;
  /** Short name in the menu. */
  menu: string;
  /** One line for lists. */
  short: string;
  title: string;
  description: string;
  lead: string;
  body: string[];
  /** Related services (lib/services.ts); the first is the one a quote opens. */
  services: string[];
};

export const copy = {
  videos: "Videos",
  all: "Photos and videos",
  related: "Services for this work",
  ideas: "See design ideas",
  quote: "Get a quote like this",
  text: "Text us about this",
  added: "Added",
  more: "More videos",
  message: (name: string) => `Hi AlephPros, I have a question about ${name}`,
};

export const projectTypes: ProjectType[] = [
  {
    slug: "staircases",
    filter: "staircase",
    name: "Staircases and stair walls",
    menu: "Staircases",
    short: "Curved stairs, glass rails, new treads and trim walls.",
    title: "Staircase Remodeling & Stair Walls in DFW | AlephPros",
    description:
      "Staircase remodels by AlephPros in Dallas–Fort Worth: curved stairs, glass rails, wood and marble-look treads, and paneled stair walls, in photos and videos.",
    lead: "Curved staircases, glass rails, new treads and two-story trim walls we've worked on across Dallas–Fort Worth.",
    body: [
      "The staircase is usually the first thing you see from the front door, and the wall beside it is often the tallest in the house. These jobs cover both: wood and black marble-look treads, iron and glass railings, and walls finished in panels, grids, slats or geometric trim with gold accents.",
      "Several photos were taken partway through, with the glass still taped or the trim not yet painted, so you can see how the work goes together before the finish goes on.",
    ],
    services: ["A-101", "I-201", "I-102"],
  },
  {
    slug: "fireplaces-feature-walls",
    filter: "fireplace",
    name: "Fireplaces and feature walls",
    menu: "Fireplaces",
    short: "Tile, stacked stone and trim walls, many two stories tall.",
    title: "Fireplace Remodels & Feature Walls in DFW | AlephPros",
    description:
      "Fireplace remodels and feature walls by AlephPros in Dallas–Fort Worth: marble-look tile, stacked stone, wood and gold-trim walls, in photos and videos.",
    lead: "Tile, stacked stone, wood and painted trim walls built around a fireplace or a TV, in homes across Dallas–Fort Worth.",
    body: [
      "Most of these walls run from floor to ceiling, and many are two stories tall. You'll see large marble-look tile in white and black, light and dark stacked stone, textured bronze tile, wood planks with hidden lighting, and painted walls with raised gold trim.",
      "The in-progress photos show the scaffolding, the levels and the clips that keep large tile flat while it sets. Compare a few finishes here, then send us the photo that's closest to what you want.",
    ],
    services: ["A-101", "I-202", "I-204"],
  },
  {
    slug: "patios-patio-covers",
    filter: "patio",
    name: "Patios and patio covers",
    menu: "Patios",
    short: "Stone-pattern patios, pool decks, pergolas and covers.",
    title: "Patios, Pool Decks & Patio Covers in DFW | AlephPros",
    description:
      "Patios and patio covers by AlephPros in Dallas–Fort Worth: stone-pattern patios, pool decks, star medallions, pergolas and gable covers, in photos and video.",
    lead: "Stone-pattern patios, pool decks, pergolas and gable patio covers around Dallas–Fort Worth homes.",
    body: [
      "The patios here come in gray, tan, cream and mixed stone patterns, some with a contrasting border or a star or compass medallion set into the floor. They sit under covered porches, around pools, beside the house and at front entries.",
      "The covers include a large gable roof with a wood plank ceiling and cedar pergolas. One photo shows a pergola standing over the steel before the slab was poured, and a short video shows a gable cover going up.",
    ],
    services: ["A-101", "A-105"],
  },
  {
    slug: "outdoor-kitchens",
    filter: "outdoor-kitchen",
    name: "Outdoor kitchens",
    menu: "Outdoor kitchens",
    short: "Stone and brick grill islands, bars and full kitchens.",
    title: "Outdoor Kitchens & Grill Islands in DFW | AlephPros",
    description:
      "Outdoor kitchens by AlephPros in Dallas–Fort Worth: stone and brick grill islands, raised bars, smokers, vent hoods and covered patios, in photos and video.",
    lead: "Stone, brick and cedar outdoor kitchens in Dallas–Fort Worth, from a single built-in grill to a full L-shaped kitchen with a bar.",
    body: [
      "Start with how you cook. Some of these are simple grill stations with a counter and a pair of steel doors. Others add a fridge, a sink, drawers, a side burner, a ceramic smoker or a vent hood, with a raised bar for seating.",
      "The finishes match the house or the patio: limestone, sandstone, dark stone, white or red brick, and cedar. Several sit under a covered patio or a timber pavilion, and one is built next to a stone fireplace.",
    ],
    services: ["A-101", "P-101", "E-301"],
  },
  {
    slug: "cabinets-built-ins",
    filter: "cabinets",
    name: "Cabinets and built-ins",
    menu: "Cabinets & built-ins",
    short: "Media walls, bookcases, desks and storage, made to fit.",
    title: "Custom Cabinets & Built-Ins in DFW | AlephPros",
    description:
      "Custom cabinets and built-ins by AlephPros in Dallas–Fort Worth: media walls, bookcases, study shelves, desks and storage, from the shop to the house.",
    lead: "Media walls, bookcases, desks, entry storage and kitchen cabinets made to fit the room, in Prosper, Dallas and around DFW.",
    body: [
      "These pieces are built for one wall in one house. There's a media wall in Prosper, a full study in Dallas, bookcases on both sides of a stone fireplace, a desk with floating shelves, a corner TV cabinet and cubbies for the entry by the garage.",
      "Many are shown before paint or stain, which is a good time to look closely: you can see the joints, the drawer slides and the way each cabinet meets the wall. The shop video shows where the boxes are cut and put together.",
    ],
    services: ["A-102", "I-104", "A-101"],
  },
  {
    slug: "wood-floors",
    filter: "wood-floor",
    name: "Wood floors",
    menu: "Wood floors",
    short: "New planks, sanding, staining and finish coats.",
    title: "Wood Floor Installation & Refinishing in DFW | AlephPros",
    description:
      "Wood floors by AlephPros in Dallas–Fort Worth: new planks, sanding, staining and finish coats on oak floors and stairs, in step-by-step photos and videos.",
    lead: "New plank floors and refinished oak in Dallas–Fort Worth homes, including the steps in between.",
    body: [
      "A wood floor job is mostly preparation. These photos and videos follow it in order: laying new boards and weaving them into the old ones, sanding the open floor and then the edges, buffing, staining, and spreading the finish coat.",
      "The finished floors range from light natural wood to deep brown, with a patterned parquet library floor and stair treads stained to match the room below.",
    ],
    services: ["I-201"],
  },
  {
    slug: "tile-work",
    filter: "tile",
    name: "Tile work",
    menu: "Tile work",
    short: "Large-format floors, showers, fireplaces and stairs.",
    title: "Tile Work Photos & Videos in DFW | AlephPros",
    description:
      "See AlephPros tile work in Dallas–Fort Worth: large marble-look floors, bathroom walls, fireplaces and stairs, with videos of tile being cut, set and leveled.",
    lead: "Floors, bathroom walls, fireplaces and even staircases in tile, finished and in progress, across Dallas–Fort Worth.",
    body: [
      "Large tile shows every mistake, so the in-progress photos matter as much as the finished ones. Look for the red, yellow and green clips along the joints: they hold neighboring tiles level until the mortar sets, then they're knocked off.",
      "Most of the tile here is marble-look, in white, gray and black, with veins that carry from one piece to the next. There's also stone-look, wood-look and textured bronze tile.",
    ],
    services: ["I-202", "I-205", "I-204", "A-305"],
  },
  {
    slug: "bathroom-remodels",
    filter: "bathroom",
    name: "Bathroom remodels",
    menu: "Bathrooms",
    short: "Showers, tubs, vanities and tile, from demolition on.",
    title: "Bathroom Remodel Photos & Videos in DFW | AlephPros",
    description:
      "Bathroom remodels by AlephPros in Dallas–Fort Worth, in photos and videos: walk-in showers, freestanding tubs, double vanities and floor-to-ceiling tile.",
    lead: "Walk-in showers, freestanding tubs, vanities and floor-to-ceiling tile in bathrooms we've remodeled around Dallas–Fort Worth.",
    body: [
      "One primary bathroom is shown from start to finish: the old tile off and the studs open, new tile held level while it sets, and the finished room with the lights on.",
      "The others range from a small bathroom tiled to the ceiling to a stone-look bathroom with a glass walk-in shower, lit niches and black fixtures. The videos are the best way to see how the tile, glass and lighting work together.",
    ],
    services: ["A-103", "I-205", "P-101"],
  },
  {
    slug: "chandeliers",
    filter: "chandelier",
    name: "Chandeliers and crystal lights",
    menu: "Chandeliers",
    short: "Two-story foyers, ring lights, crystal and sconces.",
    title: "Chandelier Installation Photos & Videos in DFW | AlephPros",
    description:
      "Chandeliers hung by AlephPros in Dallas–Fort Worth: ring lights, crystal tiers and glass cascades in two-story rooms, with videos from the scaffolding.",
    lead: "Crystal tiers, ring lights, glass cascades and wall sconces we've hung in Dallas–Fort Worth, many of them in two-story rooms.",
    body: [
      "A tall room means scaffolding, and a crystal fixture means hanging the pieces one at a time once the frame is up. The photos and videos here show both, along with the finished lights, including a six-ring chandelier in Wylie and a rewired crystal ring in Anna.",
      "If you already have a fixture, send us a photo of it and of the room. If you're still choosing, the lighting store has fixtures we supply and install.",
    ],
    services: ["E-201", "E-105"],
  },
];

export const getProjectType = (slug: string) =>
  projectTypes.find((t) => t.slug === slug);
