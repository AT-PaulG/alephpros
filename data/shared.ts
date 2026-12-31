/**
 * Content shared by every page: header links, the CTA vocabulary and the footer.
 * Source: AlephPros premium copy deck, "Shared components", and the v4 home design.
 */
import { serviceAreas, site } from "@/lib/site";
import type { Cta } from "./types";

/**
 * The only button labels the site uses (copy deck, "CTA vocabulary").
 * Never: Get started, Learn more, Submit, Explore, Contact us today.
 */
export const cta = {
  calculate: { label: "Calculate your project", href: "/estimate" },
  visit: { label: "Request a site visit", href: "/contact#site-visit" },
  quoteLike: "Get a quote like this",
  send: "Send message",
  subscribe: "Subscribe",
  addToQuote: "Add to quote",
  /** "Calculate your chandelier project" etc. */
  calculateFor: (word: string) => `Calculate your ${word} project`,
} as const;

export const results = {
  quote: "Your quote is ready",
  visit: "Visit requested. We'll call to confirm.",
  message: "Message sent. We'll reply within one business day.",
  added: "Added to your quote",
} as const;

/** Phone wording used everywhere the number appears (components/ui/PhoneLinks). */
export const phoneCopy = {
  call: "Call",
  text: "Text",
  textUs: "Text us",
  note: "Texting is the best way to reach us.",
} as const;

/** Subscribe form in the footer (components/site/SubscribeForm). */
export const subscribe = {
  title: "Project news and building tips",
  lead: "An occasional email from AlephPros. Unsubscribe any time.",
  label: "Email address",
  done: "You're subscribed. Check your inbox for a confirmation.",
  invalid: "Enter an email like name@example.com.",
  failed: `That didn't go through. Try again, or text ${site.phone.display}.`,
} as const;

/** Inline links in the desktop header (v4 design). The full menu is the left Drawer. */
/** Label on the mobile menu button (desktop shows the icon only). */
export const menuLabel = "Menu";

export const headerLinks: Cta[] = [
  { label: "New homes", href: "/services/new-home-construction" },
  { label: "Remodeling", href: "/services/remodeling-renovation" },
  { label: "Commercial interiors", href: "/services/commercial-interiors" },
  { label: "Services", href: "/building-systems" },
  { label: "Projects", href: "/projects" },
];

export const footer = {
  blurb:
    "New homes, remodeling and commercial interiors across Dallas–Fort Worth.",
  contact: [
    { label: `Call ${site.phone.display}`, href: site.phone.href },
    { label: `Text ${site.phone.display}`, href: site.phone.sms },
    { label: "WhatsApp", href: site.whatsapp },
  ],
  columns: [
    {
      title: "Construction",
      links: [
        {
          label: "New home construction",
          href: "/services/new-home-construction",
        },
        {
          label: "Remodeling & renovation",
          href: "/services/remodeling-renovation",
        },
        {
          label: "Commercial interiors",
          href: "/services/commercial-interiors",
        },
        {
          label: "Tenant finish-out",
          href: "/services/commercial-interiors/tenant-finish-out",
        },
        {
          label: "Restaurant kitchens",
          href: "/services/restaurant-kitchens",
        },
        { label: "Outdoor kitchens", href: "/projects/outdoor-kitchens" },
        {
          label: "Patios & patio covers",
          href: "/projects/patios-patio-covers",
        },
      ],
    },
    {
      title: "Interiors & finishes",
      links: [
        { label: "Painting", href: "/services/painting" },
        { label: "Tile, flooring & finishes", href: "/services/tile-flooring" },
        { label: "Staircases & stair walls", href: "/projects/staircases" },
        {
          label: "Fireplaces & feature walls",
          href: "/projects/fireplaces-feature-walls",
        },
        {
          label: "Cabinets & built-ins",
          href: "/projects/cabinets-built-ins",
        },
      ],
    },
    {
      title: "Electrical & lighting",
      links: [
        {
          label: "Architectural lighting",
          href: "/services/architectural-lighting",
        },
        {
          label: "Chandeliers & fixtures",
          href: "/services/chandelier-installation",
        },
        {
          label: "Electrical & smart systems",
          href: "/services/power-smart-systems",
        },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "Plumbing & water systems", href: "/services/plumbing" },
        { label: "Property management", href: "/services/property-management" },
        { label: "Lighting store", href: "/lighting-store" },
        { label: "Contact", href: "/contact" },
      ],
    },
  ] satisfies { title: string; links: Cta[] }[],
  serviceAreas: { title: "Service areas", cities: serviceAreas },
  legal: [
    { label: "Facebook", href: site.social.facebook },
    { label: "Instagram", href: site.social.instagram },
    { label: "Privacy", href: "/legal/privacy" },
    { label: "Terms", href: "/legal/terms" },
  ] satisfies Cta[],
  rights: "© 2026 AlephPros. All rights reserved.",
  /** Mobile footer: one short link list instead of the columns. */
  mobileLinks: [
    { label: "New homes", href: "/services/new-home-construction" },
    { label: "Remodeling", href: "/services/remodeling-renovation" },
    { label: "Commercial interiors", href: "/services/commercial-interiors" },
    { label: "Restaurant kitchens", href: "/services/restaurant-kitchens" },
    { label: "Projects", href: "/projects" },
    { label: "Building systems", href: "/building-systems" },
    { label: "How we build", href: "/how-we-build" },
    { label: "Store", href: "/lighting-store" },
    { label: "Contact", href: "/contact" },
    { label: "Privacy", href: "/legal/privacy" },
    { label: "Facebook", href: site.social.facebook },
    { label: "Instagram", href: site.social.instagram },
  ] satisfies Cta[],
  /** Short hours line for the mobile contact cell. */
  hoursShort: "Mon–Sat",
} as const;

/** Closing yellow band used at the end of every page (components/home/ClosingBand). */
export const band = (title: string, action: Cta = cta.calculate) => ({
  title,
  action,
});

/** Closing band heading on inner pages (copy deck, "Closing CTA band"). */
export const closingTitle = "Start with a number.";
