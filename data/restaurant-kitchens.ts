/**
 * Restaurant kitchens (/services/restaurant-kitchens): the maintenance schedule, plans, new-kitchen
 * checklist and sources. The page's lead, offerings and questions are in lib/services.ts (A-401).
 *
 * Owner, Dec 30, 2026: AlephPros offers all of it, and licensed partners do the grease pumping, fire
 * suppression, backflow testing and pest control. Always say so. Never claim those licenses, and
 * never promise that a kitchen will pass an inspection.
 * Intervals were checked against the sources below on Dec 30, 2026. Name a city only once its own
 * rule has been read.
 */
import type { Cta } from "./types";

export const schedule = {
  title: "Restaurant maintenance schedule",
  lead: "Most required work falls every 3, 6 or 12 months. A monthly visit catches small problems and keeps those dates from being missed.",
  columns: { task: "Service", often: "How often", who: "Done by" },
  rows: [
    {
      task: "Kitchen walk-through",
      detail:
        "Walls, floors, grout, ceilings, lights, door closers, drains, faucets and leaks",
      often: "Every month",
      note: "Good practice, not a city rule",
      who: "AlephPros",
    },
    {
      task: "Pest control",
      detail: "Treatment, plus sealing the gaps where pests get in",
      often: "Every month",
      note: "Our suggestion; it depends on the kitchen",
      who: "Licensed partner",
    },
    {
      task: "Grease trap pump-out",
      detail: "Full pump-out, with the waste manifest kept for your records",
      often: "At least every 90 days",
      note: "Dallas and Plano require it sooner at 25% full",
      who: "City-permitted partner",
    },
    {
      task: "Hood and duct inspection",
      detail: "Hood, filters, ducts and fan, cleaned when grease is found",
      often: "Every 6 months for most kitchens",
      note: "Every 3 months for high-volume, charbroil or wok cooking; every month for wood or charcoal",
      who: "Qualified hood partner",
    },
    {
      task: "Hood fire suppression service",
      detail: "The system that puts out a fire under the hood",
      often: "Every 6 months",
      note: "And any time it goes off",
      who: "Licensed partner",
    },
    {
      task: "Fire extinguishers",
      detail: "Including the Class K extinguisher for cooking oil",
      often: "Every year",
      note: "And recharged after any use",
      who: "Licensed partner",
    },
    {
      task: "Backflow test",
      detail: "The valves that keep dirty water out of the drinking water",
      often: "Every year",
      note: "For devices that protect against a health hazard",
      who: "Licensed partner",
    },
  ],
  footnote:
    "These are common minimums. Your city, fire marshal or health inspector can ask for more, and has the final word.",
  sourcesLabel: "Where these come from",
  sources: [
    {
      label: "Dallas grease trap rules",
      href: "https://dallascityhall.com/departments/codecompliance/DCH%20documents/pdf/GreaseTrap_brochure.pdf",
    },
    {
      label: "Plano grease trap rules",
      href: "https://content.civicplus.com/api/assets/tx-plano/22830d72-4f39-4515-905c-e4c033225fb1?cache=1800",
    },
    {
      label: "Irving grease trap rules",
      href: "https://irvingtx.gov/corecode/storage/uber_resource/uploaded_pdfs/LWGENERATOR%20Frequently%20Asked%20Questions_1776881426.pdf",
    },
    {
      label: "Dallas Fire-Rescue checklist",
      href: "https://dallas.gov/departments/fire-rescue/Fire%20Code%20Information%20Sheets/Group%20B%20Occupancies.pdf",
    },
    {
      label: "Hood inspection schedule (Flower Mound)",
      href: "https://www.flowermound.gov/DocumentCenter/View/37642",
    },
    {
      label: "Dallas backflow program",
      href: "https://dallas.gov/departments/auditor/DCH%20Documents/Final%20Report%20Audit%20of%20Backflow%20Prevention%20Program.pdf",
    },
  ] satisfies Cta[],
};

export const plans = {
  title: "Maintenance plans",
  lead: "Priced after a site visit, because every kitchen is different.",
  items: [
    {
      name: "Quarterly check",
      fit: "Cafés and small kitchens",
      includes: [
        "A visit every 3 months",
        "One calendar with every service date",
        "Reminders before each one is due",
        "A records folder to show inspectors",
        "A written repair list",
      ],
    },
    {
      name: "Monthly care",
      fit: "Full-service restaurants",
      includes: [
        "Everything in Quarterly check",
        "A visit every month",
        "Small repairs during the visit",
        "Grease, hood, fire, backflow and pest services scheduled for you",
      ],
    },
    {
      name: "Full care",
      fit: "Busy kitchens and multiple locations",
      includes: [
        "Everything in Monthly care",
        "Priority scheduling for repairs",
        "A walk-through before a planned inspection",
        "A yearly repair plan and budget",
      ],
    },
  ],
};

export const steps = {
  title: "How it works",
  items: [
    {
      title: "Walk the kitchen",
      body: "We look at the space with you and collect your last service dates.",
    },
    {
      title: "Get a written list",
      body: "What needs fixing, what is due and what it costs.",
    },
    {
      title: "Set the calendar",
      body: "Every service gets a date, planned around your hours.",
    },
    {
      title: "Keep the records",
      body: "Each visit adds its report or manifest to your folder.",
    },
  ],
};

export const newKitchen = {
  title: "What a new kitchen needs",
  lead: "Dallas asks for these in a new or remodeled food business. Other cities have their own lists, so we check yours before we price the work.",
  items: [
    "Plans reviewed by the city before work starts",
    "Smooth, light-colored walls that wash clean",
    "Sealed, nonabsorbent floors sloped to floor drains",
    "A hand sink within 25 feet of food prep and dishwashing",
    "A separate utility sink",
    "A three-compartment sink or a commercial dishwasher",
    "A vented hood over cooking equipment",
    "A grease trap sized for the kitchen",
  ],
  source: {
    label: "Dallas guidelines for food businesses",
    href: "https://dallascityhall.com/departments/codecompliance/consumer-health/DCH%20Documents/pdf/Consumer%20Health/Guidelines%20for%20Fixed%20Food%20Establishments.pdf",
  } satisfies Cta,
};

/** Hint in the contact form's message box when the request is about a restaurant kitchen. */
export const messageHint =
  "Type of cooking, what you need, and when the hood and grease trap were last serviced.";
