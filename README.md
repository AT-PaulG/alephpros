# AlephPros website

Marketing site for **AlephPros**, home builder, remodeler and commercial interior contractor in Dallas–Fort Worth
(McKinney, TX). Built with Next.js 16 (App Router, Cache Components), React 19, Tailwind CSS 4
and TypeScript.

## Getting started

Requirements: Node.js 20+ and pnpm (the version is pinned in `package.json` › `packageManager`;
`corepack enable` picks it up).

```bash
pnpm install
pnpm dev          # http://localhost:3000
```

| Script | What it does |
| --- | --- |
| `pnpm dev` | Development server (Turbopack) |
| `pnpm build` | Production build |
| `pnpm start` | Serve the production build |
| `pnpm lint` | Biome lint + format check |
| `pnpm format` | Biome format, writing changes |

> This Next.js version has breaking changes from older releases. Read `AGENTS.md` and the docs in
> `node_modules/next/dist/docs/` before changing framework code.

## Project structure

The full page tree, and how the slug pages work, is in **[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)**.

```
app/                 Routes. Each page.tsx is thin: metadata + sections, words from data/.
  api/quote/         Contact, quote and site-visit requests, emailed to the team (lib/email.ts)
  api/subscribe/     Footer newsletter sign-up
  admin/, api/uploads/  Private photo upload page (see "Uploading job photos")
components/
  layout/            Site shell: SiteHeader (server) → Navbar (client) → Drawer (left menu)
  patterns/          Page building blocks: PageHero, Section, IndexRows, FeatureGrid,
                     MediaCard, DetailLayout (shared project/product template), Breadcrumbs
  home/              Home page sections (HeroCarousel, Ticker, BuildingSystems, ClosingBand, …)
  estimators/        Quote calculators (painting, tile, lighting, chandelier, remodel)
  contact/ store/    Contact form, store catalog
  graphics/          Line drawings (SystemDrawing)
  ui/                Small shared pieces: Icon, ButtonLink, SheetCode, TextLink, PhotoPlate
  site/              Logo, Footer
data/                One TypeScript file per page with that page's words (SEO, headings, buttons).
                     shared.ts = header links, CTA vocabulary, footer. types.ts = shared shapes.
lib/                 Registries and logic: systems, services, projects, products, team,
                     testimonials, pricing/estimate, navigation (menu + search), routes (URLs).
styles/              Component CSS, one file per area, loaded from app/globals.css in
                     Tailwind's components layer (layout, navigation, home, forms).
proxy.ts             Real 404 status for unknown slugs (see docs/ARCHITECTURE.md)
public/images/       projects/ = AlephPros jobs, watermarked. ideas/ = free stock photos, always labelled
                     "Design idea" and never watermarked (sources in data/ideas.ts). No renders.
assets/photos/       Clean originals of our job photos (not served). `node scripts/watermark.mjs`
                     writes the watermarked copies.
public/videos/       Our job videos, silent, made with `node scripts/clip.mjs` (needs ffmpeg).
public/fonts/        Mayak logo font, 4 weights (licensed; keep this repo private).
docs/                ARCHITECTURE.md: page tree, slug pages, adding a page.
```

**Where content lives.** A page's own words are in `data/<page>.ts`. Anything listed in more than
one place (building systems, services and their codes, projects, products, people) lives once in
`lib/` and is read from there. Service codes (e.g. `E-201`) are checked at build time: an
unknown code in `data/home.ts` fails the build.

**Project photos.** `/projects` is a filterable photo feed from `data/gallery.ts`. To add a job photo,
put the original in `assets/photos/`, run `node scripts/watermark.mjs`, and add an entry to `work`
in that file. The type-of-work pages (`data/project-types.ts`) and the sitemap pick it up. For a video, run
`node scripts/clip.mjs` and add `about` (what the video shows) to give it its own page. Stock photos can come out as our own replace them.

**Phone number.** Never print it as plain text: use `components/ui/PhoneLinks.tsx`, or a link to
`site.phone.href` (call) or `site.phone.sms` (text).

**Design tokens.** Colours, type scale and the page column are in `app/globals.css`:
`--page-width` (80% of the screen on desktop), `--page-gutter` (mobile/tablet side gap) and
`--rail-offset` (frame rails outside the column). `data-theme="night"` on a section flips the
palette for black bands.

**Icons.** Lucide, used only through `components/ui/Icon.tsx` (`<Icon name="phone" />`). To change
icon library, edit that one file and keep the names.

## Uploading job photos (/admin)

`/admin` is a password page for sending many photos and videos at once. Files go straight from the
browser to a **private** Vercel Blob store and stay there until someone sorts them; nothing is
published by uploading. It isn't linked from the site or listed in the sitemap.

| In Vercel | |
| --- | --- |
| `ADMIN_PASSWORD` | At least 12 characters. Changing it signs everyone out and stops the pickup key |
| `PICKUP_TOKEN` | Starts the sorting when an upload finishes (below) |
| Storage › Blob, access **Private** | Connected to this project; Vercel adds its own variables |

A finished upload starts Claude's scheduled task "Job photo pickup on upload" (`startPickup` in
`lib/uploads.ts`); nothing runs on a timer. "Sort these now" on `/admin` starts it by hand. Two keys,
neither ever in a chat, a file or a URL:

- `PICKUP_TOKEN` in Vercel lets the site start that one task. It comes from the task's API trigger on
  claude.ai/code/routines.
- The pickup key lets Claude list, download and delete uploaded files. It comes from `/admin` ›
  "Automatic pickup" and is saved as a network secret in the Claude cloud environment (host
  `www.alephpros.com`, header `x-upload-key`). It works for a year.

What the task does:

1. `node scripts/fetch-uploads.mjs <folder outside the repo>`, then follow "Project photos" above.
2. Once a photo or video is live, delete its file:
   `curl -X DELETE "https://www.alephpros.com/api/uploads?path=inbox/<upload>/<file>"`.
3. Leave anything in doubt where it is, and ask.

## Form emails (Resend)

Both forms send through Resend (`lib/email.ts`); the words and sender addresses are in
`data/emails.ts`. Leads go to paul@alephpros.com, and the visitor gets an automatic thank-you.

| Variable | |
| --- | --- |
| `RESEND_API_KEY` | Required. A "Full access" key, so subscribers can be saved as Resend contacts |
| `LEADS_TO` | Optional. Comma-separated inboxes that replace the default |

alephpros.com must be verified in Resend. Without the key or the verification the forms tell the
visitor to call, and the request is written to the server log.

## Logo font (Mayak)

The brand name is always set in **Mayak** by ParaType, a licensed font. Four weights are
self-hosted in `public/fonts/` (Light, Regular, Medium, Bold, as woff2). The logo and footer
wordmark use `--logo-weight` (Bold); "AlephPros" inside text uses `--brand-weight` (Medium) and
is wrapped automatically by `components/ui/BrandText.tsx`. Both are set in `app/globals.css`.

The font files are committed so Vercel can serve them, so **this repository must stay private**:
a public repo would redistribute the font. Details in `public/fonts/README.md`.

## Content still to confirm

Search for `TODO` in `data/` and `lib/`. Notably: project write-ups (`publish: false` until owners
approve), testimonial approvals, licence numbers, FAQ and legal text, social URLs.
