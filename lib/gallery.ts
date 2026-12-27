/**
 * Pages made from the photo feed (data/gallery.ts): one per type of work, one per described video.
 * Their URLs are built here.
 */
import {
  type FilterId,
  type GalleryPhoto,
  gallery,
  inFilter,
} from "@/data/gallery";
import { type ProjectType, projectTypes } from "@/data/project-types";
import info from "@/data/videos.json";

/** A job video with its own page. */
export type VideoPhoto = GalleryPhoto & { video: string; about: string };

export const hasPage = (p: GalleryPhoto): p is VideoPhoto =>
  p.kind === "work" && !!p.video && !!p.about;

/** Our own jobs, without the stock "design ideas". */
export const work = gallery.filter((p) => p.kind === "work");
export const videoPages = work.filter(hasPage);

export const videoSlug = (p: Pick<VideoPhoto, "video">) =>
  p.video.replace(/^.*\//, "").replace(/\.mp4$/, "");
export const videoHref = (p: Pick<VideoPhoto, "video">) =>
  `/projects/videos/${videoSlug(p)}`;
export const typeHref = (t: Pick<ProjectType, "slug">) => `/projects/${t.slug}`;

/** The page for a filter, or the feed on that filter when it has no page. */
export function filterHref(id: FilterId) {
  const type = projectTypes.find((t) => t.filter === id);
  return type ? typeHref(type) : `/projects#${id}`;
}

export const photosOfType = (t: ProjectType) =>
  work.filter((p) => inFilter(p, t.filter));

/** The type page a photo belongs to: its first tag that has one. */
export const typeOfPhoto = (p: GalleryPhoto) =>
  p.tags
    .map((tag) => projectTypes.find((t) => t.filter === tag))
    .find((t) => t !== undefined);

/** Length and first publish date, written by scripts/clip.mjs. Missing details fail the build. */
export function videoInfo(p: Pick<VideoPhoto, "video">) {
  const found = (
    info as Record<string, { seconds: number; published: string }>
  )[p.video];
  if (!found)
    throw new Error(
      `data/videos.json has no entry for ${p.video}; see scripts/clip.mjs`,
    );
  return found;
}
