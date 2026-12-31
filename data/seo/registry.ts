/**
 * Every URL on the site with its SEO, its index flag and a last-modified date.
 * app/sitemap.ts lists only the indexable ones. When you change a page's content, update its
 * date here (or the project's `completed` month): the sitemap only claims real changes.
 */
import { docs } from "@/data/legal";
import { projectTypes } from "@/data/project-types";
import {
  photosOfType,
  type VideoPhoto,
  videoInfo,
  videoPages,
  work,
} from "@/lib/gallery";
import { disciplines } from "@/lib/howWeBuild";
import { products } from "@/lib/products";
import { projects } from "@/lib/projects";
import { services } from "@/lib/services";
import { serviceAreas } from "@/lib/site";
import { systems } from "@/lib/systems";
import type { PageSeo } from "./builders";
import {
  buildingSystemsSeo,
  contactSeoPage,
  estimateSeoPage,
  homeSeo,
  howWeBuildSeo,
  lightingStoreSeo,
  projectsSeoPage,
} from "./pages";
import {
  citySeo,
  disciplineSeo,
  legalSeo,
  productSeo,
  projectSeo,
  projectTypeSeo,
  serviceSeo,
  subSeo,
  systemSeo,
  videoSeo,
} from "./templates";

/** Date the current content was last reviewed (YYYY-MM-DD). Bump per page when it changes. */
const CONTENT = "2026-11-19";
/** Builder repositioning: home, system A and its services, city pages, contact. */
const BUILDER = "2026-12-27";

/** Restaurant kitchens page added, and linked from commercial interiors. */
const RESTAURANT = "2026-12-31";

/** Job photos and videos on /projects and its type-of-work pages. Bump when any are added. */
const PHOTOS = "2026-12-31";

export type RegistryEntry = {
  seo: PageSeo;
  lastModified: string;
  /** Our own photos on the page, for the image sitemap. */
  images?: string[];
  /** The video the page is about, for the video sitemap. */
  video?: VideoPhoto;
};

export function registry(): RegistryEntry[] {
  const at = (seo: PageSeo, lastModified = CONTENT): RegistryEntry => ({
    seo,
    lastModified,
  });
  return [
    at(homeSeo, BUILDER),
    at(buildingSystemsSeo, BUILDER),
    ...systems.map((s) => at(systemSeo(s), s.code === "A" ? BUILDER : CONTENT)),
    ...services.map((s) =>
      at(
        serviceSeo(s),
        s.code === "A-401" || s.code === "A-301"
          ? RESTAURANT
          : s.system === "A"
            ? BUILDER
            : CONTENT,
      ),
    ),
    ...services.flatMap((s) =>
      (s.subs ?? []).map((x) =>
        at(
          subSeo(s, x),
          s.system === "A" && s.code !== "A-101" ? BUILDER : CONTENT,
        ),
      ),
    ),
    { ...at(projectsSeoPage, PHOTOS), images: work.map((p) => p.src) },
    ...projectTypes.map((t) => ({
      ...at(projectTypeSeo(t), PHOTOS),
      images: photosOfType(t).map((p) => p.src),
    })),
    ...videoPages.map((p) => ({
      ...at(videoSeo(p), videoInfo(p).published),
      images: [p.src],
      video: p,
    })),
    // A project's own date is the month it was finished.
    ...projects.map((p) => at(projectSeo(p), `${p.completed}-01`)),
    at(howWeBuildSeo),
    ...disciplines.map((d) => at(disciplineSeo(d))),
    at(lightingStoreSeo),
    ...products.map((p) => at(productSeo(p))),
    at(estimateSeoPage),
    at(contactSeoPage, BUILDER),
    ...serviceAreas.map((c) => at(citySeo(c), BUILDER)),
    ...docs
      .map((d) => legalSeo(d.slug))
      .filter((s) => s !== undefined)
      .map((s) => at(s)),
  ];
}
