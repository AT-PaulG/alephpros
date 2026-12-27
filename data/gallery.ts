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
 * Job videos go through `node scripts/clip.mjs` first, which also makes the still.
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
  | "wood-floor"
  | "electrical"
  | "chandelier"
  | "outdoor-lighting"
  | "cabinets"
  | "outdoor-kitchen"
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
  { id: "cabinets", label: "Cabinets and built-ins", service: "A-102" },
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
  { id: "wood-floor", label: "Wood flooring", service: "I-201" },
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
  { id: "outdoor-kitchen", label: "Outdoor kitchens", service: "A-101" },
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
  /** Job video (scripts/clip.mjs); `src` is then its still. */
  video?: string;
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
  photos: (n: number) =>
    `${n} ${n === 1 ? "photo or video" : "photos and videos"}`,
  /** Opening line of the text message a visitor sends from a photo. */
  message: (title: string) =>
    `Hi AlephPros, I'd like something like this: ${title}`,
};

const P = "/images/projects";

/** In feed order: the strongest and most varied first. City only where AlephPros has already posted it. */
const work: GalleryPhoto[] = [
  {
    kind: "work",
    src: `${P}/kitchen-dark-cabinets.jpg`,
    video: "/videos/kitchen-dark-cabinets.mp4",
    width: 720,
    height: 1280,
    title: "Kitchen with dark cabinets and marble backsplash",
    alt: "Kitchen with dark wood cabinets, a black stone island, marble backsplash and wood floor",
    tags: ["kitchen"],
  },
  {
    kind: "work",
    src: `${P}/black-gold-accent-wall.jpg`,
    video: "/videos/black-gold-accent-wall.mp4",
    width: 720,
    height: 1280,
    title: "Black and gold accent wall with fireplace, Dallas–Fort Worth",
    alt: "Two-story black accent wall with gold trim, a TV and an electric fireplace between built-in shelves",
    tags: ["remodel"],
  },
  {
    kind: "work",
    src: `${P}/kitchen-gray-shaker.jpg`,
    width: 1013,
    height: 1350,
    title:
      "Gray shaker kitchen with hexagon tile backsplash, Dallas–Fort Worth",
    alt: "Gray shaker kitchen with white counters, hexagon tile backsplash and stainless appliances",
    tags: ["kitchen", "cabinets"],
  },
  {
    kind: "work",
    src: `${P}/curved-staircase-wood-floor.jpg`,
    width: 1080,
    height: 1350,
    title: "Curved staircase and wood floors",
    alt: "Curved staircase with metal balusters above wide light wood floor planks",
    tags: ["wood-floor"],
  },
  {
    kind: "work",
    src: `${P}/ring-chandelier-wylie.jpg`,
    width: 1080,
    height: 1350,
    title: "Six-ring crystal chandelier, Wylie",
    alt: "Six lit crystal rings hanging in a tall foyer with dark patterned wall panels",
    tags: ["chandelier"],
  },
  {
    kind: "work",
    src: `${P}/primary-bath-tiled.jpg`,
    width: 1024,
    height: 896,
    title: "Primary bathroom, new wall and floor tile",
    alt: "Primary bathroom with large marble-look tile on the walls and floor, lights on",
    tags: ["bathroom", "tile"],
  },
  {
    kind: "work",
    src: `${P}/outdoor-kitchen-brick-smoker.jpg`,
    video: "/videos/outdoor-kitchen-brick-smoker.mp4",
    width: 720,
    height: 960,
    title: "Brick outdoor kitchen with ceramic smoker, Dallas–Fort Worth",
    alt: "Dark brick outdoor kitchen with a gas grill, a green ceramic smoker and a stone counter",
    tags: ["outdoor-kitchen"],
  },
  {
    kind: "work",
    src: `${P}/oak-floor-applying-finish.jpg`,
    video: "/videos/oak-floor-applying-finish.mp4",
    width: 720,
    height: 1280,
    title: "Applying the finish to a wood floor",
    alt: "Crew member spreading finish across a brown oak floor with a long applicator",
    tags: ["wood-floor"],
  },
  {
    kind: "work",
    src: `${P}/bathroom-led-mirror.jpg`,
    video: "/videos/bathroom-led-mirror.mp4",
    width: 720,
    height: 1280,
    title: "Marble-look bathroom with lighted mirror, Dallas–Fort Worth",
    alt: "Bathroom with marble-look tile walls and floor, a lighted mirror, white vanity and glass shower",
    tags: ["bathroom", "tile"],
  },
  {
    kind: "work",
    src: `${P}/oak-floor-finished.jpg`,
    video: "/videos/oak-floor-finished.mp4",
    width: 720,
    height: 1280,
    title: "Wood floors, sanded and refinished",
    alt: "Shiny refinished wood floor running through a house",
    tags: ["wood-floor"],
  },
  {
    kind: "work",
    src: `${P}/outdoor-kitchen-white-limestone.jpg`,
    width: 1080,
    height: 810,
    title:
      "White stone outdoor kitchen under a covered patio, Dallas–Fort Worth",
    alt: "L-shaped white stone outdoor kitchen with a raised bar, fridge, grill and drawers under a wood-lined patio roof",
    tags: ["outdoor-kitchen"],
  },
  {
    kind: "work",
    src: `${P}/dark-oak-floor-open-kitchen.jpg`,
    width: 1024,
    height: 768,
    title: "Dark wood floors, living room to kitchen",
    alt: "Glossy dark wood floor running from a living room to a white kitchen",
    tags: ["wood-floor"],
  },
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
    src: `${P}/built-in-wall-shelves.jpg`,
    video: "/videos/built-in-wall-shelves.mp4",
    width: 720,
    height: 406,
    title: "Custom built-in wall with shelves and cabinets, Dallas–Fort Worth",
    alt: "Full wall of unfinished wood built-ins with open cubby shelves and lower cabinets",
    tags: ["cabinets"],
  },
  {
    kind: "work",
    src: `${P}/stone-walk-in-shower.jpg`,
    video: "/videos/stone-walk-in-shower.mp4",
    width: 576,
    height: 1024,
    title: "Stone-look bathroom with walk-in shower",
    alt: "Bathroom with beige stone-look walls, glass walk-in shower, lit niches and black fixtures",
    tags: ["bathroom", "tile"],
  },
  {
    kind: "work",
    src: `${P}/parquet-library-floor.jpg`,
    width: 1125,
    height: 1235,
    title: "Patterned parquet floor",
    alt: "Patterned wood parquet floor in a room with dark panelled walls",
    tags: ["wood-floor"],
  },
  {
    kind: "work",
    src: `${P}/outdoor-kitchen-stone-fireplace.jpg`,
    width: 720,
    height: 960,
    title: "Outdoor kitchen and stone fireplace, Dallas–Fort Worth",
    alt: "Gray stone outdoor kitchen with a grill beside a tall stone fireplace under a timber patio cover",
    tags: ["outdoor-kitchen"],
  },
  {
    kind: "work",
    src: `${P}/media-wall-prosper.jpg`,
    video: "/videos/media-wall-prosper.mp4",
    width: 478,
    height: 850,
    title: "Custom media wall with shelves, Prosper",
    alt: "Living room media wall with a wood back panel, side shelves and a long row of lower cabinets",
    tags: ["cabinets"],
  },
  {
    kind: "work",
    src: `${P}/fireplace-tile-wall.jpg`,
    video: "/videos/fireplace-tile-wall.mp4",
    width: 720,
    height: 900,
    title: "Porcelain tile fireplace wall",
    alt: "Two-story fireplace wall in white porcelain tile with an electric fireplace, TV and hidden lighting",
    tags: ["tile", "remodel"],
  },
  {
    kind: "work",
    src: `${P}/curved-stairs-wood-floor.jpg`,
    video: "/videos/curved-stairs-wood-floor.mp4",
    width: 570,
    height: 1010,
    title: "Curved stairs with wood treads",
    alt: "Curved stairs with stained wood treads and white risers above a matching wood floor",
    tags: ["wood-floor"],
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
    src: `${P}/outdoor-kitchen-sandstone-bar.jpg`,
    width: 960,
    height: 720,
    title: "Sandstone outdoor kitchen with raised bar, Dallas–Fort Worth",
    alt: "L-shaped sandstone outdoor kitchen with a raised bar, fridge and grill against a red brick wall",
    tags: ["outdoor-kitchen"],
  },
  {
    kind: "work",
    src: `${P}/glass-pendants-scaffold.jpg`,
    width: 1080,
    height: 1350,
    title: "Hanging a glass pendant cascade from scaffolding",
    alt: "Installer on scaffolding setting glass pendants one by one in a two-story foyer",
    tags: ["chandelier"],
  },
  {
    kind: "work",
    src: `${P}/pine-floor-laying.jpg`,
    width: 1206,
    height: 1192,
    title: "Laying a new plank floor",
    alt: "New unfinished plank floor going down in a large room with tools laid out",
    tags: ["wood-floor"],
  },
  {
    kind: "work",
    src: `${P}/outdoor-kitchen-vent-hood.jpg`,
    width: 968,
    height: 1350,
    title: "Outdoor kitchen with vent hood, Dallas–Fort Worth",
    alt: "White outdoor kitchen with a stainless vent hood, grill, fridge and stacked stone wall",
    tags: ["outdoor-kitchen"],
  },
  {
    kind: "work",
    src: `${P}/staircase-tile-celina.jpg`,
    video: "/videos/staircase-tile-celina.mp4",
    width: 480,
    height: 854,
    title: "Staircase and tile floor, Celina",
    alt: "Curved staircase with black treads and white risers above a polished marble-look tile floor",
    tags: ["tile", "remodel"],
  },
  {
    kind: "work",
    src: `${P}/outdoor-kitchen-sandstone-build.jpg`,
    width: 960,
    height: 720,
    title: "Sandstone outdoor kitchen during construction, Dallas–Fort Worth",
    alt: "Sandstone outdoor kitchen base partly built on a covered patio",
    tags: ["outdoor-kitchen"],
  },
  {
    kind: "work",
    src: `${P}/pine-floor-stain-start.jpg`,
    width: 1200,
    height: 1191,
    title: "New planks meeting the dark stained floor",
    alt: "Unfinished planks woven into dark stained boards in a room with glass doors",
    tags: ["wood-floor"],
  },
  {
    kind: "work",
    src: `${P}/study-built-ins-dallas.jpg`,
    video: "/videos/study-built-ins-dallas.mp4",
    width: 478,
    height: 850,
    title: "Study with floor-to-ceiling built-ins, Dallas",
    alt: "Home study with full-height wood bookshelves over cabinets and dark blue walls",
    tags: ["cabinets"],
  },
  {
    kind: "work",
    src: `${P}/double-vanity-marble-floor.jpg`,
    width: 1024,
    height: 1280,
    title: "Double vanity and marble-look floor",
    alt: "Bathroom with a long double vanity, white cabinets and polished marble-look floor tile",
    tags: ["bathroom", "tile"],
  },
  {
    kind: "work",
    src: `${P}/staircase-wall-panelling.jpg`,
    video: "/videos/staircase-wall-panelling.mp4",
    width: 720,
    height: 900,
    title: "Curved staircase with dark wall paneling",
    alt: "Curved staircase with dark gray paneled walls and gold wall lights",
    tags: ["remodel"],
  },
  {
    kind: "work",
    src: `${P}/pine-floor-finished.jpg`,
    width: 1206,
    height: 1191,
    title: "Plank floor, stained and finished",
    alt: "Large room with a red-brown stained and finished plank floor and a stone fireplace",
    tags: ["wood-floor"],
  },
  {
    kind: "work",
    src: `${P}/outdoor-kitchen-limestone-bar.jpg`,
    width: 960,
    height: 720,
    title: "Limestone outdoor kitchen with bar seating, Dallas–Fort Worth",
    alt: "Limestone outdoor kitchen with a long counter, four bar stools and a grill",
    tags: ["outdoor-kitchen"],
  },
  {
    kind: "work",
    src: `${P}/kitchen-gray-cabinets-install.jpg`,
    width: 1080,
    height: 798,
    title: "Gray kitchen cabinets being installed, Dallas–Fort Worth",
    alt: "Gray shaker kitchen cabinets installed before counters and appliances",
    tags: ["kitchen", "cabinets"],
  },
  {
    kind: "work",
    src: `${P}/grand-crystal-chandelier.jpg`,
    video: "/videos/grand-crystal-chandelier.mp4",
    width: 720,
    height: 1280,
    title: "Two-tier crystal chandelier in a grand hall",
    alt: "Large two-tier crystal chandelier with dozens of lamps, seen from below and up close",
    tags: ["chandelier"],
  },
  {
    kind: "work",
    src: `${P}/oak-floor-bedroom.jpg`,
    width: 1600,
    height: 1200,
    title: "Refinished oak floor",
    alt: "Glossy medium brown oak floor in an empty room with three windows",
    tags: ["wood-floor"],
  },
  {
    kind: "work",
    src: `${P}/bath-wall-tile.jpg`,
    video: "/videos/bath-wall-tile.mp4",
    width: 720,
    height: 1280,
    title: "Setting large bathroom wall tile",
    alt: "Marble-look wall tile held level with red and yellow clips while it sets",
    tags: ["bathroom", "tile"],
  },
  {
    kind: "work",
    src: `${P}/outdoor-kitchen-pergola.jpg`,
    width: 960,
    height: 720,
    title: "Outdoor kitchen with grill, drawers and fridge, Dallas–Fort Worth",
    alt: "Rough stone outdoor kitchen with a grill, drawers, a fridge and a raised back counter",
    tags: ["outdoor-kitchen"],
  },
  {
    kind: "work",
    src: `${P}/built-in-desk-shelves.jpg`,
    video: "/videos/built-in-desk-shelves.mp4",
    width: 720,
    height: 1280,
    title: "Built-in desk with floating shelves, Dallas–Fort Worth",
    alt: "Wood built-in desk with a cabinet and two floating shelves above",
    tags: ["cabinets"],
  },
  {
    kind: "work",
    src: `${P}/oak-floor-buffing.jpg`,
    width: 1206,
    height: 1190,
    title: "Buffing new wood floors",
    alt: "Two crew members buffing and vacuuming a light wood floor",
    tags: ["wood-floor"],
  },
  {
    kind: "work",
    src: `${P}/crystal-ring-anna.jpg`,
    width: 1080,
    height: 1350,
    title: "Crystal ring chandelier, Anna",
    alt: "Round smoky crystal chandelier over a dining table beside tall windows",
    tags: ["chandelier"],
  },
  {
    kind: "work",
    src: `${P}/fireplace-bookcases.jpg`,
    video: "/videos/fireplace-bookcases.mp4",
    width: 720,
    height: 404,
    title: "Matching bookcases beside a stone fireplace, Dallas–Fort Worth",
    alt: "Two built-in bookcases with lower cabinets on either side of a covered stone fireplace",
    tags: ["cabinets"],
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
    src: `${P}/oak-floor-finish-coat.jpg`,
    width: 1022,
    height: 1190,
    title: "Rolling on the finish coat",
    alt: "Two crew members spreading finish over a light wood floor beside a large window",
    tags: ["wood-floor"],
  },
  {
    kind: "work",
    src: `${P}/outdoor-kitchen-timber-pavilion.jpg`,
    width: 1080,
    height: 810,
    title: "Outdoor kitchen under a timber pavilion, Dallas–Fort Worth",
    alt: "Stone outdoor kitchen with a grill and stepped counter under a timber pavilion at sunset",
    tags: ["outdoor-kitchen"],
  },
  {
    kind: "work",
    src: `${P}/oak-floor-sanding.jpg`,
    video: "/videos/oak-floor-sanding.mp4",
    width: 720,
    height: 1280,
    title: "Sanding a dark wood floor",
    alt: "Crew member sanding the edge of a dark wood floor beside white baseboards",
    tags: ["wood-floor"],
  },
  {
    kind: "work",
    src: `${P}/wood-cubby-storage.jpg`,
    width: 1022,
    height: 1350,
    title: "Entry cubby storage by the garage, Dallas–Fort Worth",
    alt: "Tall wood unit with open cubbies, upper doors and drawers beside a garage door",
    tags: ["cabinets"],
  },
  {
    kind: "work",
    src: `${P}/oak-floor-great-room.jpg`,
    width: 985,
    height: 926,
    title: "Natural wood floor, first coat",
    alt: "Light natural wood floor in a room with a white fireplace, finish still being applied",
    tags: ["wood-floor"],
  },
  {
    kind: "work",
    src: `${P}/marble-tile-bath.jpg`,
    width: 1024,
    height: 1280,
    title: "Floor-to-ceiling tile in a small bathroom",
    alt: "Small bathroom with marble-look tile from floor to ceiling and a white vanity",
    tags: ["bathroom", "tile"],
  },
  {
    kind: "work",
    src: `${P}/outdoor-kitchen-white-brick.jpg`,
    width: 720,
    height: 960,
    title: "White brick outdoor kitchen, Dallas–Fort Worth",
    alt: "White painted brick outdoor kitchen with a grill, drawers and a red ceramic smoker",
    tags: ["outdoor-kitchen"],
  },
  {
    kind: "work",
    src: `${P}/corner-media-cabinet.jpg`,
    width: 1280,
    height: 720,
    title: "Custom corner media cabinet, Dallas–Fort Worth",
    alt: "Wood corner cabinet with solid and open-front doors on a wood floor",
    tags: ["cabinets"],
  },
  {
    kind: "work",
    src: `${P}/oak-floor-kitchen-finish.jpg`,
    video: "/videos/oak-floor-kitchen-finish.mp4",
    width: 720,
    height: 1280,
    title: "Finish coat on a kitchen floor",
    alt: "Shiny brown oak floor in a kitchen with the cabinets covered for protection",
    tags: ["wood-floor"],
  },
  {
    kind: "work",
    src: `${P}/freestanding-tub-marble-tile.jpg`,
    video: "/videos/freestanding-tub-marble-tile.mp4",
    width: 720,
    height: 1280,
    title: "Freestanding tub and tiled shower wall",
    alt: "Freestanding white tub with a chrome floor faucet beside a marble-look tiled half wall",
    tags: ["bathroom", "tile"],
  },
  {
    kind: "work",
    src: `${P}/ring-chandelier-install.jpg`,
    video: "/videos/ring-chandelier-install.mp4",
    width: 720,
    height: 1280,
    title: "Installing a ring light in a two-story room",
    alt: "Two installers on scaffolding hanging lit ring lights in a two-story living room",
    tags: ["chandelier"],
  },
  {
    kind: "work",
    src: `${P}/outdoor-kitchen-dark-stone.jpg`,
    width: 640,
    height: 842,
    title: "Dark stone outdoor kitchen with sink, Dallas–Fort Worth",
    alt: "Long dark stone outdoor kitchen with a grill, fridge and sink on a covered patio",
    tags: ["outdoor-kitchen"],
  },
  {
    kind: "work",
    src: `${P}/floor-drum-sander.jpg`,
    width: 1206,
    height: 1203,
    title: "Sanding a new wood floor",
    alt: "Red drum sander on a light unfinished wood floor",
    tags: ["wood-floor"],
  },
  {
    kind: "work",
    src: `${P}/cabinet-shop.jpg`,
    video: "/videos/cabinet-shop.mp4",
    width: 480,
    height: 848,
    title: "Building custom cabinets in the shop, Dallas–Fort Worth",
    alt: "Woodworker at a table saw building cabinet parts in a workshop",
    tags: ["cabinets"],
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
    src: `${P}/tall-bookcase.jpg`,
    width: 500,
    height: 1040,
    title: "Tall built-in bookcase, Dallas–Fort Worth",
    alt: "Tall wood bookcase with six open shelves",
    tags: ["cabinets"],
  },
  {
    kind: "work",
    src: `${P}/oak-floor-living-room.jpg`,
    width: 1600,
    height: 1200,
    title: "Oak floors in a living room",
    alt: "Warm brown oak floor in a living room with a brick fireplace and white built-ins",
    tags: ["wood-floor"],
  },
  {
    kind: "work",
    src: `${P}/primary-bath-demolition.jpg`,
    width: 1024,
    height: 896,
    title: "Primary bathroom during demolition",
    alt: "Primary bathroom with the old wall tile removed and studs showing behind the tub",
    tags: ["bathroom"],
  },
  {
    kind: "work",
    src: `${P}/built-in-grill-stone.jpg`,
    width: 960,
    height: 720,
    title: "Built-in stone grill station, Dallas–Fort Worth",
    alt: "Stone grill station with steel doors and a stone counter beside a red brick house",
    tags: ["outdoor-kitchen"],
  },
  {
    kind: "work",
    src: `${P}/primary-bath-tiling.jpg`,
    width: 1024,
    height: 1280,
    title: "Primary bathroom, tile being set",
    alt: "Bathroom walls and floor with new large tile held level by clips",
    tags: ["bathroom", "tile"],
  },
  {
    kind: "work",
    src: `${P}/cedar-grill-island.jpg`,
    width: 960,
    height: 607,
    title: "Cedar grill island, Dallas–Fort Worth",
    alt: "Cedar-clad grill island with a gas grill, side burner, steel doors and stone counter",
    tags: ["outdoor-kitchen"],
  },
  {
    kind: "work",
    src: `${P}/tile-cutting.jpg`,
    video: "/videos/tile-cutting.mp4",
    width: 720,
    height: 1280,
    title: "Cutting large tile to fit",
    alt: "Crew member cutting a large white tile with a hand grinder",
    tags: ["tile"],
  },
  {
    kind: "work",
    src: `${P}/built-in-grill-brick.jpg`,
    width: 1013,
    height: 1350,
    title: "Built-in grill with matching brick, Dallas–Fort Worth",
    alt: "Brick grill station with a dark granite counter in a brick patio corner",
    tags: ["outdoor-kitchen"],
  },
  {
    kind: "work",
    src: `${P}/drawer-cabinet-build.jpg`,
    video: "/videos/drawer-cabinet-build.mp4",
    width: 478,
    height: 850,
    title: "Drawer cabinet being built, Dallas–Fort Worth",
    alt: "Wood cabinet frame with metal drawer slides fitted before the drawers go in",
    tags: ["cabinets"],
  },
  {
    kind: "work",
    src: `${P}/glass-pendants-close.jpg`,
    width: 1080,
    height: 1350,
    title: "Glass pendants set to height",
    alt: "Gold and bubble-glass pendants at different heights beside a curved staircase",
    tags: ["chandelier"],
  },
  {
    kind: "work",
    src: `${P}/gray-cabinets-workshop.jpg`,
    width: 1080,
    height: 761,
    title: "Gray cabinets ready to install, Dallas–Fort Worth",
    alt: "Row of light gray shaker base cabinets with black handles in a workshop",
    tags: ["cabinets"],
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
  {
    kind: "work",
    src: `${P}/built-in-grill-white-brick.jpg`,
    width: 960,
    height: 707,
    title: "White brick built-in grill, Dallas–Fort Worth",
    alt: "Built-in grill between white brick columns with a gray stone counter",
    tags: ["outdoor-kitchen"],
  },
  {
    kind: "work",
    src: `${P}/crystal-ring-anna-below.jpg`,
    width: 1080,
    height: 1350,
    title: "Crystal ring chandelier after rewiring, Anna",
    alt: "Round crystal chandelier hung from a high ceiling, ladder below",
    tags: ["chandelier"],
  },
  {
    kind: "work",
    src: `${P}/ring-chandelier-wylie-close.jpg`,
    width: 1024,
    height: 1280,
    title: "Crystal rings up close, Wylie",
    alt: "Crystal rings lit gold in a dark foyer",
    tags: ["chandelier"],
  },
  {
    kind: "work",
    src: `${P}/stone-side-station.jpg`,
    width: 960,
    height: 720,
    title: "Stone corner station for the patio, Dallas–Fort Worth",
    alt: "Angled stone patio station with a stone counter, side burner and steel doors",
    tags: ["outdoor-kitchen"],
  },
  {
    kind: "work",
    src: `${P}/built-in-low-cabinets.jpg`,
    video: "/videos/built-in-low-cabinets.mp4",
    width: 720,
    height: 406,
    title: "Custom low storage cabinets, Dallas–Fort Worth",
    alt: "Long low wood cabinet with doors and drawers along a wall",
    tags: ["cabinets"],
  },
  {
    kind: "work",
    src: `${P}/crystal-rings-bench.jpg`,
    width: 1024,
    height: 1280,
    title: "Testing rewired crystal rings before hanging",
    alt: "Crystal rings laid out and lit on a workbench",
    tags: ["chandelier", "electrical"],
  },
  {
    kind: "work",
    src: `${P}/maple-base-cabinet.jpg`,
    video: "/videos/maple-base-cabinet.mp4",
    width: 720,
    height: 1280,
    title: "Custom wood base cabinet, Dallas–Fort Worth",
    alt: "Freestanding wood base cabinet with a drawer and two doors near a kitchen",
    tags: ["cabinets"],
  },
  {
    kind: "work",
    src: `${P}/ring-chandelier-scaffold.jpg`,
    width: 1024,
    height: 748,
    title: "Final test of the ring chandelier, Wylie",
    alt: "Lit ring chandelier seen from below through the scaffolding",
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
  // I-201 covers all flooring; its page leads with tile.
  if (code === "I-201") return filters.find((f) => f.id === "tile");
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
