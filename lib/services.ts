/**
 * Services, filed under the five building systems (lib/systems.ts).
 * Code scheme: system letter + service family number. A family is X-n01; its sub-services are X-n02, X-n03…
 * One code means one thing everywhere: pages, projects, pricing, testimonials and admin.
 * Copy follows the AlephPros premium copy deck. Claims not yet confirmed are left out.
 */
import type { EstimatorKind } from "./pricing";
import { type SystemCode, systems } from "./systems";

export type Item = { title: string; body: string };

export type SubService = {
  slug: string;
  code: string;
  name: string;
  /** One line for indexes. */
  short: string;
  lead: string;
  includes: string[];
  estimator?: EstimatorKind;
  /** Common questions, shown on the page. Facts only: permits, licensing rules, how it works. */
  faqs?: Item[];
  /** Optional extra block rendered by the sub-service template. */
  extra?: "teens";
};

export type Service = {
  slug: string;
  code: string;
  system: SystemCode;
  name: string;
  /** One line for indexes and the menu. */
  short: string;
  /** Page subhead. */
  lead: string;
  /** Online quote wizard, when this service is priced online. */
  estimator?: EstimatorKind;
  /** How the price is set: in the quote wizard, or after a site visit. */
  priced: "online" | "on site";
  /** The four capabilities shown on the page. */
  offerings: Item[];
  lists?: { heading: string; items: string[] }[];
  subs?: SubService[];
  /** Common questions, shown on the page. Facts only: permits, licensing rules, how it works. */
  faqs?: Item[];
  /** Options for the request form on this page. */
  form?: { label: string; options: string[] }[];
  /** Related service codes. */
  related?: string[];
  storeLink?: boolean;
  /** Optional extra sections rendered by the service template. */
  extra?: "restaurant";
};

export const services: Service[] = [
  /* ---------------- A — Structural & building systems ---------------- */
  // Core focus (owner, Dec 2026): residential ground-up, remodeling and commercial interiors.
  // No commercial shell or ground-up work: don't add it back.
  {
    slug: "new-home-construction",
    code: "A-201",
    system: "A",
    name: "New home construction",
    short: "New houses, rebuilds and guest houses, from the slab up.",
    lead: "We build new homes across Dallas–Fort Worth from the slab up, with one builder responsible for the site, the structure, every trade and the final inspection.",
    priced: "on site",
    offerings: [
      {
        title: "Preconstruction",
        body: "Lot review, plans, engineering and a written budget before any ground is broken.",
      },
      {
        title: "Site & foundation",
        body: "Clearing, grading, utilities and a foundation engineered for North Texas clay.",
      },
      {
        title: "Structure & envelope",
        body: "Framing, roof, windows and exterior, inspected before the walls close.",
      },
      {
        title: "Systems & finishes",
        body: "Electrical, plumbing, HVAC, paint, tile and trim on the same schedule.",
      },
    ],
    subs: [
      {
        slug: "build-on-your-lot",
        code: "A-202",
        name: "Build on your lot",
        short: "You own the land; we build the house.",
        lead: "You own the land and we build the house: lot review, plans, permits, foundation, framing and finishes under one contract.",
        includes: [
          "Lot, setback and utility review",
          "Plan and engineering coordination",
          "Permits and inspections",
          "Clearing, grading and foundation",
          "Framing, roof and exterior",
          "Electrical, plumbing, HVAC and finishes",
        ],
        faqs: [
          {
            title: "Do I need finished plans first?",
            body: "No. Bring a survey and an idea of size, and we coordinate the plans and engineering. If you already have drawings, we price from those.",
          },
          {
            title: "What should I check before buying a lot?",
            body: "Zoning, setbacks, easements, deed restrictions, flood zone, and whether water, sewer and power reach the property line. We review these with you before you commit to a plan.",
          },
        ],
      },
      {
        slug: "teardown-rebuild",
        code: "A-203",
        name: "Teardown & rebuild",
        short: "An old house out, a new one in the same place.",
        lead: "When a house costs more to fix than to replace, we take it down and build a new one on the lot you already own.",
        includes: [
          "Remodel or rebuild comparison",
          "Demolition permit and utility disconnects",
          "Demolition and haul-off",
          "New foundation and framing",
          "Systems and finishes",
          "Final inspection and walkthrough",
        ],
        faqs: [
          {
            title: "Is it better to remodel or rebuild?",
            body: "It depends on the foundation, the structure and how much of the layout you want to change. We look at the house first and price both when both make sense.",
          },
        ],
      },
      {
        slug: "guest-houses",
        code: "A-204",
        name: "Guest houses & garage apartments",
        short: "A second building on the lot you have.",
        lead: "Detached guest houses, garage apartments and backyard offices, built to the same standard as the main house where zoning allows.",
        includes: [
          "Zoning and HOA check",
          "Plans and engineering",
          "Foundation and framing",
          "Utility connections",
          "Kitchen, bath and finishes",
          "Permits and inspections",
        ],
        faqs: [
          {
            title: "Can I build a second unit on my lot?",
            body: "Rules differ by city and by zoning district, and an HOA can add its own. We check both before drawing anything.",
          },
        ],
      },
    ],
    faqs: [
      {
        title: "Does a builder need a state license in Texas?",
        body: "Texas does not license general contractors or home builders at the state level. Cities such as Dallas, Frisco and McKinney require contractors to register before pulling permits, and electricians, plumbers and HVAC contractors hold state licenses.",
      },
      {
        title: "Who handles permits and inspections?",
        body: "We do. The city reviews the plans, then inspects the work at set stages, and the walls stay open until rough-in passes.",
      },
      {
        title: "How is a new home priced?",
        body: "After a site visit. We review the lot and the plans, then give you a written, itemized price. Changes are priced and approved before they are built.",
      },
      {
        title: "Do you build custom homes?",
        body: "Yes, from your plans or ones we coordinate with you. We also build straightforward new houses, rebuilds and guest houses, so a project doesn't have to be a luxury custom home to be a fit.",
      },
    ],
    form: [
      {
        label: "Do you own the lot?",
        options: ["Yes", "Under contract", "Still looking"],
      },
    ],
    related: ["A-101", "A-105", "A-301"],
  },
  {
    slug: "remodeling-renovation",
    code: "A-101",
    system: "A",
    name: "Remodeling & renovation",
    short: "Kitchens, baths, whole homes and structural work.",
    lead: "We remodel kitchens, baths and whole homes, sequencing every trade and permit so your home stays livable while the work gets done.",
    estimator: "remodel",
    priced: "online",
    offerings: [
      {
        title: "Interior renovation",
        body: "Kitchens, baths, living spaces and whole-home remodels, from layout to final trim.",
      },
      {
        title: "Structural work",
        body: "Wall removals, beams, framing and additions, engineered and inspected before anything closes up.",
      },
      {
        title: "Architectural finishes",
        body: "Millwork, built-ins, ceilings and detailing that give a room its character.",
      },
      {
        title: "Permitting & compliance",
        body: "Drawings, permits and inspections handled by us, on your schedule.",
      },
    ],
    subs: [
      {
        slug: "kitchen-remodeling",
        code: "A-102",
        name: "Kitchen remodeling",
        short: "Layout, cabinetry, counters, lighting and finishes.",
        lead: "From a cabinet and counter refresh to a new layout with new electrical, plumbing and lighting.",
        includes: [
          "Layout and design coordination",
          "Cabinetry and countertops",
          "Backsplash tile",
          "Under-cabinet and pendant lighting",
          "Plumbing fixtures",
          "Paint and trim",
        ],
        estimator: "remodel",
      },
      {
        slug: "bathroom-remodeling",
        code: "A-103",
        name: "Bathroom remodeling",
        short: "Showers, tile, vanities, plumbing and lighting.",
        lead: "Bathrooms rebuilt from the studs out: waterproofed showers, tile, vanities, fixtures and lighting.",
        includes: [
          "Demolition and haul-off",
          "Shower waterproofing",
          "Floor and wall tile",
          "Vanities and fixtures",
          "Lighting and ventilation",
          "Paint",
        ],
        estimator: "remodel",
      },
      {
        slug: "whole-home-renovation",
        code: "A-104",
        name: "Whole-home renovation",
        short: "Every room on one plan, phased while you live there.",
        lead: "Whole-home renovation on one plan and one schedule, phased room by room so the house stays livable.",
        includes: [
          "Wall removal and new layouts",
          "Drywall and texture",
          "Flooring throughout",
          "Lighting and electrical updates",
          "Paint and trim",
          "Final punch list",
        ],
      },
      {
        slug: "structural-work",
        code: "A-105",
        name: "Structural work & additions",
        short: "Framing, wall removal, beams and additions.",
        lead: "Framing, wall removal, beams and additions, engineered, permitted and inspected before anything closes up.",
        includes: [
          "Engineering coordination",
          "Wall removal and beams",
          "Framing",
          "Additions",
          "Insulation",
          "Permits and inspections",
        ],
      },
    ],
    form: [
      {
        label: "Project",
        options: [
          "Kitchen",
          "Bathroom",
          "Whole home",
          "Structural or addition",
          "Not sure yet",
        ],
      },
      {
        label: "Will you live in the home during the work?",
        options: ["Yes", "No", "Partly"],
      },
      {
        label: "Budget",
        options: ["Under $25K", "$25K–$100K", "$100K–$250K", "$250K+"],
      },
    ],
    related: ["A-201", "A-301", "I-101", "I-201"],
  },
  {
    slug: "commercial-interiors",
    code: "A-301",
    system: "A",
    name: "Commercial interiors",
    short: "Offices, shops and restaurants built out and updated inside.",
    lead: "We build out and update the inside of commercial space across Dallas–Fort Worth: walls, ceilings, kitchens, restrooms, tile, lighting and paint, run by one contractor on one schedule.",
    priced: "on site",
    offerings: [
      {
        title: "Layout & walls",
        body: "Framing, drywall, doors, glass and ceilings, planned around how the space will be used.",
      },
      {
        title: "Kitchens & restrooms",
        body: "Break rooms, café and restaurant kitchens, and restrooms, from rough-in to fixtures.",
      },
      {
        title: "Tile, floors & paint",
        body: "Floors, walls and millwork finished on surfaces we level and prepare first.",
      },
      {
        title: "Lighting & power",
        body: "Fixtures, outlets, circuits and controls placed for the people working there.",
      },
    ],
    subs: [
      {
        slug: "tenant-finish-out",
        code: "A-302",
        name: "Tenant finish-out",
        short: "Leased space turned into a working office, shop or café.",
        lead: "The inside of a leased suite built out for your business: walls, ceilings, power, plumbing, floors and finishes, inside a building that is already standing.",
        includes: [
          "Suite walk and landlord requirements",
          "Demolition of the old layout",
          "Walls, ceilings and doors",
          "Electrical and plumbing",
          "Flooring, tile, paint and millwork",
          "Punch list and handover",
        ],
        faqs: [
          {
            title: "What is a tenant finish-out?",
            body: "The interior work that turns leased space into a working office, shop or restaurant. It is also called a tenant improvement or an interior build-out.",
          },
          {
            title: "Can the landlord pay for part of it?",
            body: "Many leases include a tenant improvement allowance. Send us the work letter from your lease and we price the scope against it.",
          },
          {
            title: "When should I bring in the contractor?",
            body: "Before you sign the lease, if you can. A walk of the suite shows what the power, plumbing and HVAC can already carry, and what you would be paying to add.",
          },
        ],
      },
      {
        slug: "commercial-remodeling",
        code: "A-303",
        name: "Commercial remodeling",
        short: "Offices, shops and common areas updated in phases.",
        lead: "Offices, shops, restaurants and common areas remodeled inside, in phases, so business can carry on around the work.",
        includes: [
          "Phasing plan around your hours",
          "Demolition and dust control",
          "New layouts and partitions",
          "Ceilings and lighting",
          "Floors, tile and paint",
          "Millwork, counters and reception areas",
        ],
        faqs: [
          {
            title: "Can we stay open during the work?",
            body: "Often, yes. We phase the work area by area and schedule the loud or dusty parts outside your busy hours where the building allows it.",
          },
        ],
      },
      {
        slug: "kitchens-restrooms",
        code: "A-304",
        name: "Commercial kitchens & restrooms",
        short: "Break rooms, café kitchens and restrooms.",
        lead: "Break rooms, café and restaurant kitchens, and restrooms rebuilt with the plumbing, power, tile and fixtures planned together.",
        includes: [
          "Layout and fixture plan",
          "Plumbing and electrical rough-in",
          "Washable wall and ceiling finishes",
          "Floor and wall tile",
          "Counters, cabinets and partitions",
          "Fixtures and lighting",
        ],
        faqs: [
          {
            title: "Do restaurant kitchens have extra rules?",
            body: "Yes. The city's health and fire reviews can affect finishes, sinks, grease handling and exhaust. Share what you plan to cook early, because it changes the scope.",
          },
        ],
      },
      {
        slug: "tile-flooring",
        code: "A-305",
        name: "Commercial tile & flooring",
        short: "Lobbies, restrooms, shops and dining rooms.",
        lead: "Tile, stone and vinyl floors and walls for lobbies, restrooms, shops and dining rooms, laid on a level, prepared base.",
        includes: [
          "Old floor removal and haul-off",
          "Leveling and moisture checks",
          "Porcelain, ceramic and large-format tile",
          "Luxury vinyl plank and tile",
          "Wall tile and backsplashes",
          "Transitions, grout and sealing",
        ],
        faqs: [
          {
            title: "Can floors be replaced after hours?",
            body: "Often, yes, one area at a time. Tile needs time to set before people walk on it, so we plan each area around your opening hours.",
          },
        ],
      },
    ],
    lists: [
      {
        heading: "Spaces we work in",
        items: [
          "Offices",
          "Retail shops",
          "Restaurants and cafés",
          "Lobbies and common areas",
        ],
      },
      {
        heading: "Who we work with",
        items: [
          "Business owners",
          "Landlords and property managers",
          "Property investors",
        ],
      },
      {
        heading: "Ways to start",
        items: [
          "A lease and an empty suite",
          "A space that needs updating",
          "Finished drawings to price",
        ],
      },
    ],
    faqs: [
      {
        title: "Do you build commercial buildings from the ground up?",
        body: "No. Our commercial work is interiors: the space inside a building that already stands. Our ground-up work is residential.",
      },
      {
        title: "Does interior work need a permit?",
        body: "Some of it does. Moving walls or changing electrical and plumbing usually needs a city permit; paint and similar finish work usually doesn't. We tell you which applies before we price the job.",
      },
      {
        title: "Does my project need an accessibility review?",
        body: "In Texas, commercial projects with an estimated cost of $50,000 or more are generally registered with the state (TDLR) for an accessibility plan review and inspection.",
      },
      {
        title: "What do you need to price a project?",
        body: "The address, the size, what the space will be used for and your target opening date are enough for a first walk. Bring drawings if you have them.",
      },
    ],
    form: [
      {
        label: "Project",
        options: [
          "Tenant finish-out",
          "Interior remodel",
          "Kitchen or restroom",
          "Tile or flooring",
          "Not sure yet",
        ],
      },
    ],
    related: ["A-401", "A-201", "I-201", "E-301", "P-101"],
  },
  {
    slug: "restaurant-kitchens",
    code: "A-401",
    system: "A",
    name: "Restaurant kitchens & maintenance",
    short:
      "New kitchens, regular maintenance and code repairs for restaurants.",
    lead: "We build new restaurant kitchens, maintain them on a regular schedule and fix what an inspector finds, with one contractor keeping the calendar.",
    priced: "on site",
    extra: "restaurant",
    offerings: [
      {
        title: "New kitchen builds",
        body: "Layout, plumbing, power, washable walls, tile floors, sinks and hood, built inside a space that already stands.",
      },
      {
        title: "Regular maintenance",
        body: "Monthly or quarterly visits, with grease, hood, fire, backflow and pest services scheduled through licensed partners.",
      },
      {
        title: "Code repairs",
        body: "Broken tile, damaged walls, leaks, lighting, doors and sinks fixed from your inspection report.",
      },
    ],
    faqs: [
      {
        title: "How often does a grease trap need pumping?",
        body: "Dallas, Plano and Irving all say at least every 90 days. Dallas and Plano also require it sooner when the trap is 25% full of grease and solids.",
      },
      {
        title: "Who does the licensed work?",
        body: "Licensed partners do the grease pumping, fire suppression, backflow testing and pest control. We schedule them and keep the paperwork together.",
      },
      {
        title: "What records should a restaurant keep?",
        body: "Keep every grease trap manifest, hood report, fire tag and backflow test on site. Dallas and Plano ask for 3 years of grease trap records, and Irving asks for 5.",
      },
      {
        title: "We failed an inspection. Can you help?",
        body: "Yes. Send us the report and we'll price the repairs on it. The city decides when the kitchen passes, so we work from the inspector's list.",
      },
      {
        title: "Can you work while we're closed?",
        body: "Often, yes. Tell us your hours and we plan visits and repairs around them where the building allows it.",
      },
      {
        title: "Do you handle permits for a new kitchen?",
        body: "We find out what your city needs before we price the job. New and heavily remodeled kitchens usually need a plan review before work starts.",
      },
    ],
    related: ["A-304", "A-301", "I-201", "P-101", "G-101"],
  },

  /* ---------------- I — Surface systems ---------------- */
  {
    slug: "painting",
    code: "I-101",
    system: "I",
    name: "Painting",
    short: "Interior, exterior and cabinet painting.",
    lead: "Interior and exterior painting and cabinet refinishing, with every surface cleaned, repaired and primed before the first finish coat.",
    estimator: "painting",
    priced: "online",
    offerings: [
      {
        title: "Interior painting",
        body: "Walls, ceilings, trim and doors, with furniture moved and floors covered.",
      },
      {
        title: "Exterior painting",
        body: "Siding, trim, soffits and doors, power-washed and sealed first.",
      },
      {
        title: "Cabinet refinishing",
        body: "Doors removed, sanded, primed and sprayed to a smooth finish.",
      },
      {
        title: "Surface prep",
        body: "Patching, sanding, caulking and priming, listed as its own line in your quote.",
      },
    ],
    subs: [
      {
        slug: "interior",
        code: "I-102",
        name: "Interior painting",
        short: "Walls, ceilings, trim and doors.",
        lead: "Rooms painted with furniture moved and covered, walls patched and primed, and two finish coats.",
        includes: [
          "Furniture moved and covered",
          "Patch and sand",
          "Caulk trim gaps",
          "Prime stains and repairs",
          "Two finish coats",
          "Touch-up walkthrough",
        ],
        estimator: "painting",
      },
      {
        slug: "exterior",
        code: "I-103",
        name: "Exterior painting",
        short: "Siding, trim, soffits and doors.",
        lead: "Exteriors power-washed, scraped, sealed and primed, then finished in two coats.",
        includes: [
          "Power washing",
          "Scrape and sand loose paint",
          "Caulk and seal joints",
          "Spot-prime bare wood",
          "Two finish coats",
          "Landscaping protected",
        ],
        estimator: "painting",
      },
      {
        slug: "cabinets",
        code: "I-104",
        name: "Cabinet refinishing",
        short: "Kitchen and bath cabinets sprayed smooth.",
        lead: "Cabinet doors and drawers removed, sanded, primed and sprayed, then rehung and adjusted.",
        includes: [
          "Doors and drawers removed and labeled",
          "Degrease and scuff-sand",
          "Bonding primer",
          "Sprayed finish coats",
          "Hardware reinstalled or replaced",
          "Hinges adjusted",
        ],
        estimator: "painting",
      },
    ],
    form: [
      { label: "Painting", options: ["Interior", "Exterior", "Cabinets"] },
    ],
    related: ["I-201", "A-101"],
  },
  {
    slug: "tile-flooring",
    code: "I-201",
    system: "I",
    name: "Tile & flooring",
    short: "Tile, vinyl, hardwood and natural stone.",
    lead: "Tile, stone, vinyl and hardwood laid on a substrate we level and waterproof first, measured and priced by the square foot.",
    estimator: "tile",
    priced: "online",
    offerings: [
      {
        title: "Flooring",
        body: "Hardwood, laminate, luxury vinyl, tile and stone, measured and installed by the square foot.",
      },
      {
        title: "Tile & stone",
        body: "Showers, backsplashes, fireplaces and floors, with waterproofing in every wet area.",
      },
      {
        title: "Substrate prep",
        body: "Moisture readings, leveling and membranes before anything is laid.",
      },
      {
        title: "Whole-home refresh",
        body: "Floors, paint and trim on one schedule for move-ins, sales and rentals.",
      },
    ],
    subs: [
      {
        slug: "tile",
        code: "I-202",
        name: "Tile",
        short: "Floors, walls, showers and retiling.",
        lead: "Porcelain, ceramic, mosaic and large-format tile on floors and walls, including retiling.",
        includes: [
          "Old tile removal and haul-off",
          "Floor leveling",
          "Waterproofing for wet areas",
          "Porcelain, ceramic, mosaic and large-format",
          "Grout and sealing",
          "Trim and transitions",
        ],
        estimator: "tile",
      },
      {
        slug: "vinyl-flooring",
        code: "I-203",
        name: "Vinyl flooring",
        short: "Waterproof luxury vinyl plank and tile.",
        lead: "Luxury vinyl plank and tile on a leveled subfloor, with baseboards and transitions finished.",
        includes: [
          "Old floor removal",
          "Subfloor leveling",
          "Underlayment",
          "Click-lock or glue-down install",
          "Baseboard and quarter round",
          "Transitions",
        ],
        estimator: "tile",
      },
      {
        slug: "natural-stone",
        code: "I-204",
        name: "Natural stone",
        short: "Marble, travertine and stone floors and walls.",
        lead: "Marble and natural stone on a substrate checked for stiffness, set flat and sealed.",
        includes: [
          "Substrate stiffness check",
          "Large-format handling",
          "Lippage control",
          "Stone sealing",
          "Thresholds",
          "Care instructions",
        ],
        estimator: "tile",
      },
      {
        slug: "showers-backsplashes",
        code: "I-205",
        name: "Showers & backsplashes",
        short: "Waterproofed showers and kitchen backsplashes.",
        lead: "Showers built on a waterproofing membrane, and backsplashes laid out around outlets and edges.",
        includes: [
          "Waterproofing membrane",
          "Niches and benches",
          "Shower pan tile",
          "Backsplash layout",
          "Outlet extenders",
          "Silicone at changes of plane",
        ],
        estimator: "tile",
      },
    ],
    form: [
      {
        label: "Surface",
        options: [
          "Tile",
          "Vinyl",
          "Hardwood",
          "Natural stone",
          "Shower or backsplash",
        ],
      },
    ],
    related: ["I-101", "A-101"],
  },

  /* ---------------- E — Electrical & smart systems ---------------- */
  {
    slug: "architectural-lighting",
    code: "E-101",
    system: "E",
    name: "Architectural lighting",
    short: "Permanent outdoor, recessed and landscape lighting.",
    lead: "Lighting planned for each room and roofline, installed on new circuits where needed and set to dim the way you live.",
    estimator: "outdoor-lighting",
    priced: "online",
    offerings: [
      {
        title: "Permanent outdoor lighting",
        body: "Roofline lighting installed once and controlled from your phone.",
      },
      {
        title: "Recessed lighting",
        body: "Slim LED downlights laid out for each room, on dimmers.",
      },
      {
        title: "Landscape lighting",
        body: "Path, uplight and façade lighting, aimed at night.",
      },
      {
        title: "Lighting design",
        body: "A fixture, switching and dimming plan before anything is installed.",
      },
    ],
    subs: [
      {
        slug: "permanent-outdoor-lighting",
        code: "E-102",
        name: "Permanent outdoor lighting",
        short: "Roofline lighting controlled from your phone.",
        lead: "Roofline lighting measured and priced by the linear foot, installed once and on every night of the year.",
        includes: [
          "Roofline measurement",
          "Color-matched track",
          "Controller and app setup",
          "Outdoor outlet if needed",
          "Scene programming",
          "Warranty registration",
        ],
        estimator: "outdoor-lighting",
      },
      {
        slug: "recessed-lighting",
        code: "E-103",
        name: "Recessed lighting",
        short: "Slim LED downlights laid out for each room.",
        lead: "Canless LED downlights laid out room by room, on new circuits and dimmers where needed.",
        includes: [
          "Layout plan",
          "Canless LED fixtures",
          "New circuits where needed",
          "Dimmer switches",
          "Drywall patching",
          "Color temperature selection",
        ],
      },
      {
        slug: "landscape-lighting",
        code: "E-104",
        name: "Landscape lighting",
        short: "Path, uplight and façade lighting.",
        lead: "Low-voltage path, uplight and façade lighting, designed on a night walk and aimed after dark.",
        includes: [
          "Lighting design walk",
          "Low-voltage transformer",
          "Direct-burial wiring",
          "Uplights and path lights",
          "Timers or smart control",
          "Aiming at night",
        ],
      },
      {
        slug: "lighting-design",
        code: "E-105",
        name: "Lighting design",
        short: "A lighting plan before anything is installed.",
        lead: "A fixture, switching and dimming plan drawn before the first hole is cut, coordinated with your remodel.",
        includes: [
          "Site visit",
          "Fixture schedule",
          "Switching and dimming plan",
          "Remodel coordination",
          "Fixtures from our lighting store",
          "Installation",
        ],
      },
    ],
    form: [
      {
        label: "Lighting",
        options: [
          "Permanent outdoor",
          "Recessed",
          "Landscape",
          "Lighting design",
          "Not sure yet",
        ],
      },
    ],
    related: ["E-201", "E-301"],
    storeLink: true,
  },
  {
    slug: "chandelier-installation",
    code: "E-201",
    system: "E",
    name: "Chandelier installation",
    short: "Chandeliers supplied and hung, on ceilings up to 23 ft.",
    lead: "Chandeliers from our lighting store or yours, assembled on site, hung on a mount rated for their weight and leveled by hand.",
    estimator: "chandelier",
    priced: "online",
    offerings: [
      {
        title: "Assembly",
        body: "Tiers and crystals assembled on site by our crew.",
      },
      {
        title: "Mounting",
        body: "We check what the ceiling can carry and reinforce the mount into framing where needed.",
      },
      {
        title: "High ceilings",
        body: "Two-story foyers and vaulted rooms, up to 23 ft, from lifts or scaffolding.",
      },
      {
        title: "Wiring & dimming",
        body: "Wired to its circuit, on a dimmer, and tested before we leave.",
      },
    ],
    form: [
      {
        label: "Ceiling height",
        options: ["Up to 10 ft", "11–16 ft", "17–23 ft", "Over 23 ft"],
      },
    ],
    related: ["E-101", "E-301"],
    storeLink: true,
  },
  {
    slug: "power-smart-systems",
    code: "E-301",
    system: "E",
    name: "Power & smart systems",
    short: "Panels, rewiring, smart controls, backup power and EV charging.",
    lead: "Panel upgrades, rewiring, smart controls, backup power and EV charging, permitted and installed to code.",
    priced: "on site",
    offerings: [
      {
        title: "Power distribution",
        body: "Panel upgrades, dedicated circuits, rewiring and service changes, sized for how you live now.",
      },
      {
        title: "Smart & low-voltage",
        body: "Lighting control, networking, cameras and controlled access, set up to work together.",
      },
      {
        title: "Backup power",
        body: "Generators and battery backup, permitted and installed to code.",
      },
      {
        title: "EV charging",
        body: "Level 2 chargers on a dedicated circuit.",
      },
    ],
    form: [
      {
        label: "Project",
        options: [
          "Panel or rewiring",
          "Smart home",
          "Generator or battery",
          "EV charger",
          "Repair",
        ],
      },
    ],
    related: ["E-101", "E-201"],
  },

  /* ---------------- P — Plumbing & water systems ---------------- */
  {
    slug: "plumbing",
    code: "P-101",
    system: "P",
    name: "Plumbing",
    short: "Repiping, drains, water heaters and filtration.",
    lead: "We camera-inspect lines, pressure-test supply and check water quality before quoting a repair, so you pay for the fix you need.",
    priced: "on site",
    offerings: [
      {
        title: "Repiping",
        body: "Whole-home repipes and supply-line replacement, with minimal wall openings.",
      },
      {
        title: "Sewer & drainage",
        body: "Camera inspection, clearing, repair and replacement of drain and sewer lines.",
      },
      {
        title: "Water heaters & filtration",
        body: "Tank and tankless water heaters, softeners and whole-home filtration.",
      },
      {
        title: "Maintenance & diagnostics",
        body: "Scheduled inspections for owners who'd rather prevent a leak than repair one.",
      },
    ],
    form: [
      {
        label: "Issue",
        options: [
          "Leak",
          "Low water pressure",
          "Drain or sewer",
          "Water heater",
          "Water quality",
          "Remodel rough-in",
        ],
      },
    ],
    related: ["A-101", "E-301"],
  },

  /* ---------------- G — Property & operations ---------------- */
  {
    slug: "property-management",
    code: "G-101",
    system: "G",
    name: "Property management",
    short: "Maintenance, repairs, vendors and tenant requests.",
    lead: "One team for maintenance, repairs, vendor coordination and tenant requests, with a report each month on what was done and what's coming.",
    priced: "on site",
    offerings: [
      {
        title: "Maintenance coordination",
        body: "Scheduled maintenance so fewer problems become emergencies.",
      },
      {
        title: "Repairs & turns",
        body: "Units repaired and made ready between tenants.",
      },
      {
        title: "Vendor management",
        body: "One point of contact for every trade on the property.",
      },
      {
        title: "Monthly reports",
        body: "What was done this month and what's planned next.",
      },
    ],
    form: [
      {
        label: "Property",
        options: [
          "Single-family rentals",
          "Multifamily",
          "HOA community",
          "Mixed-use",
        ],
      },
    ],
  },
  {
    slug: "equipment-rentals",
    code: "G-201",
    system: "G",
    name: "Equipment rentals",
    short: "Construction and facilities equipment, delivered.",
    lead: "Construction and facilities equipment, delivered, maintained and picked up on your schedule.",
    priced: "on site",
    offerings: [
      {
        title: "Construction equipment",
        body: "Earthmoving, lifts and power equipment for active sites.",
      },
      {
        title: "Facilities equipment",
        body: "Equipment for maintenance in occupied properties.",
      },
      {
        title: "Delivery & pickup",
        body: "Dropped off, staged and collected when you're done.",
      },
      {
        title: "Safety checks",
        body: "Every rental checked before it is delivered.",
      },
    ],
    lists: [
      {
        heading: "Rental terms",
        items: ["Daily", "Weekly", "Monthly", "Long-term"],
      },
    ],
    form: [
      {
        label: "Needed",
        options: ["This week", "Within 30 days", "Planning ahead"],
      },
    ],
  },
  {
    slug: "corporate-rentals",
    code: "G-301",
    system: "G",
    name: "Corporate rentals",
    short: "Furnished homes in Frisco, Dallas and Prosper.",
    lead: "Furnished homes in Frisco, Downtown Dallas and Prosper for relocations, project teams and extended stays.",
    priced: "on site",
    offerings: [
      {
        title: "Fully furnished",
        body: "Move-in ready, with everything a stay needs.",
      },
      {
        title: "Near business centers",
        body: "Close to Frisco, Downtown Dallas and Prosper.",
      },
      { title: "Flexible leases", body: "Short and mid-term stays." },
      {
        title: "One team",
        body: "The home and the stay looked after by the people who maintain it.",
      },
    ],
    lists: [
      { heading: "Locations", items: ["Frisco", "Downtown Dallas", "Prosper"] },
    ],
  },
  {
    slug: "skilled-trade-training",
    code: "G-401",
    system: "G",
    name: "Skilled trade training",
    short: "Hands-on trade training on real jobsites.",
    lead: "Hands-on training in electrical, plumbing, carpentry and finishing work, taught on real jobsites by the people who do it.",
    priced: "on site",
    offerings: [
      {
        title: "Trade fundamentals",
        body: "Electrical, plumbing, carpentry, drywall, painting and tile.",
      },
      {
        title: "Apprenticeship readiness",
        body: "Jobsite habits, coordination and a path into the trades.",
      },
      {
        title: "Safety & certification",
        body: "Safety from day one and preparation for certification.",
      },
      {
        title: "Flexible schedules",
        body: "On site, online or a mix of both.",
      },
    ],
    subs: [
      {
        slug: "teens",
        code: "G-402",
        name: "Teen trades training",
        short: "A 3-week workshop program for ages 13–15.",
        lead: "A supervised 3-week introduction to the trades for ages 13 to 15, in small groups. No experience needed.",
        includes: [
          "15 training days, Monday to Friday",
          "Small, supervised groups",
          "Woodworking, electrical and plumbing basics",
          "Practical assessment",
          "Certificate of completion",
          "Parent or guardian waiver required",
        ],
        extra: "teens",
      },
    ],
  },
];

export const getService = (slug: string) =>
  services.find((s) => s.slug === slug);
export const getServiceByCode = (code: string) =>
  services.find((s) => s.code === code);

export const getSub = (slug: string, sub: string) => {
  const s = getService(slug);
  const ss = s?.subs?.find((x) => x.slug === sub);
  return s && ss ? { service: s, sub: ss } : undefined;
};

/** Every code (services and sub-services) with its name, for validating references in other files. */
export const codeNames: Record<string, string> = Object.fromEntries(
  services.flatMap((s) => [
    [s.code, s.name],
    ...(s.subs ?? []).map((x) => [x.code, x.name]),
  ]),
);

/** Systems with their services, in menu order. */
export const bySystem = () =>
  systems.map((sys) => ({
    ...sys,
    services: services.filter((s) => s.system === sys.code),
  }));

/** Teen trades training (G-402) program details. Dates and prices to confirm each season. */
export const teensProgram = {
  ages: "13–15",
  length: "3 weeks, 15 training days",
  cohorts: ["June 12", "June 19", "June 26"],
  weeks: [
    {
      title: "Woodwork & safety foundations",
      days: [
        "Orientation & safety",
        "Intro to woodworking",
        "Cuts & joinery",
        "Build day: wall shelf",
        "Finishing & painting",
      ],
    },
    {
      title: "Electrical & plumbing basics",
      days: [
        "Electrical safety & circuits",
        "Outlets, switches & fixtures",
        "Plumbing fundamentals",
        "Faucet & leak repairs",
        "Toilets & basic pipe work",
      ],
    },
    {
      title: "Maintenance & certification",
      days: [
        "HVAC & weatherproofing",
        "Exterior maintenance",
        "Drywall & interior repairs",
        "Practical assessment",
        "Certification day",
      ],
    },
  ],
  pricing: [
    {
      name: "Standard program",
      price: 450,
      includes:
        "Training, materials, guided instruction, practical exercises and certificate of completion.",
    },
    {
      name: "Program + DeWalt tool kit",
      price: 750,
      includes:
        "Everything in the standard program plus a DeWalt starter tool kit to keep.",
    },
  ],
};
