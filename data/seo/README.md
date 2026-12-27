# AlephPros SEO data

Same strategy as mrdn.digital: this folder is the single source of truth for everything search
engines and share cards read. Pages only call it; nothing here edits HTML directly.

| File | What it holds |
| --- | --- |
| `site.ts` | Defaults, the production host (`lib/site.ts › url`), the business facts used in structured data (address, phone, hours, the service-area cities), the share card |
| `builders.ts` | `createPageSeo()` → Next.js metadata + JSON-LD for one page; `createNoIndexSeo()`; schema helpers (business, website, service, breadcrumbs) |
| `pages.ts` | SEO for each static route. Words come from that page's `data/<page>.ts › seo` |
| `templates.ts` | One factory per dynamic route: system, service, sub-service, project, product, discipline, city, legal |
| `registry.ts` | Every URL with its SEO and last-modified date. `app/sitemap.ts` lists the indexable ones |

What each page gets: title, description (clipped at 160), canonical URL, robots, Open Graph and
X cards with the share image, and JSON-LD rendered by `components/seo/JsonLd`.

| Page | Structured data |
| --- | --- |
| Home, Contact | `GeneralContractor` (address, phone, hours, area served, licence) + `WebSite` |
| Building system, service, sub-service | `Service` provided by the business, area served = the service-area cities |
| City page | `Service` for that city's featured service, area served = that city |
| Store fixture | `Product` with an `Offer` (fixed price) or `AggregateOffer` (from price) |
| Case study (published only) | `CreativeWork` made by the business, about its main service |
| Projects and its type-of-work pages | An `ImageObject` per job photo, credited to AlephPros. Never for stock photos |
| Video page | `VideoObject` with the real publish date and length (`data/videos.json`) |
| Every page | `WebPage` (or `CollectionPage` / `AboutPage` / `ContactPage` / `ItemPage`) + `BreadcrumbList` matching the on-page breadcrumb |

## Rules

1. **SEO must match the visible page.** Don't add services, claims, places, reviews or ratings
   the page doesn't show. No review stars: reviews aren't approved yet, and Google doesn't show
   stars for reviews a business publishes about itself.
2. **No content, no index.** Draft projects
   are noindex (and 404 in production); legal pages are noindex until their text exists. The
   registry and sitemap follow automatically.
3. **Case studies don't name places.** City pages say only what's confirmed (crews work across
   DFW, Prosper to Wylie) and lead with a different featured service each
   (`data/service-areas.ts › featured`); their "recent work" is chosen by service, not by city.
4. **Real dates only.** Bump `CONTENT` (or a page's own date) in `registry.ts` when content
   changes; projects use the month they were completed.

## Photos and videos in Google

- **Photos.** `next/image` gets `overrideSrc` so the page, the sitemap and the structured data all
  name the same file. Without it Google sees the resized `/_next/image` address instead.
- **Videos.** Google lists a video only from a page that is about that one video, so a video gets a page
  when its entry in `data/gallery.ts` has `about`. The page, the video sitemap and `VideoObject` follow.
  `published` in `data/videos.json` is when the video first went on this site; never invent one.
- Bump `PHOTOS` in `registry.ts` when photos or videos are added.

## Photos and case studies

Any photo on the home page (`data/home.ts`: carousel slides, completed-project cards,
building-system cards, the 23 ft band) can name its case study with `image.project: "<slug>"`.
Once that project is published in `lib/projects.ts`, the photo's space links to it.

## After launch

- Google Search Console: verify the domain, put the code in `GOOGLE_SITE_VERIFICATION`
  (Vercel › Environment Variables), submit `/sitemap.xml`.
- Google Business Profile: same name, address and phone as `lib/site.ts`.
- Check structured data with the Rich Results Test and validator.schema.org.
