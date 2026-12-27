import type { MetadataRoute } from "next";
import { registry } from "@/data/seo/registry";
import { abs } from "@/data/seo/site";
import { type VideoPhoto, videoInfo } from "@/lib/gallery";

/** Next.js writes these values into the XML as they are, so they have to be escaped here. */
const xml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function videoSitemap(p: VideoPhoto) {
  const { seconds, published } = videoInfo(p);
  return {
    title: xml(p.title),
    thumbnail_loc: abs(p.src),
    description: xml(p.about),
    content_loc: abs(p.video),
    duration: Math.max(1, Math.round(seconds)),
    publication_date: published,
    family_friendly: "yes" as const,
  };
}

/**
 * Built from data/seo/registry.ts: only indexable pages, each with the date its content last
 * changed. Noindex pages (drafts, placeholders, empty legal docs) are left out automatically.
 * No priority/changefreq: Google ignores them.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return registry()
    .filter((e) => e.seo.index)
    .map((e) => ({
      url: abs(e.seo.path),
      lastModified: e.lastModified,
      // Our own job photos and videos, so Google Images and Videos find them.
      ...(e.images && { images: e.images.map(abs) }),
      ...(e.video && { videos: [videoSitemap(e.video)] }),
    }));
}
