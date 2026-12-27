import Image from "next/image";
import { ClosingBand } from "@/components/home/ClosingBand";
import { home } from "@/components/patterns/Breadcrumbs";
import { IndexRows } from "@/components/patterns/IndexRows";
import { PageHero } from "@/components/patterns/PageHero";
import { Section } from "@/components/patterns/Section";
import { FeedVideo } from "@/components/projects/FeedVideo";
import { VideoCards } from "@/components/projects/VideoCards";
import { JsonLd } from "@/components/seo/JsonLd";
import { TextLink } from "@/components/ui/TextLink";
import type { GalleryPhoto } from "@/data/gallery";
import { copy, type ProjectType } from "@/data/project-types";
import { index, seo } from "@/data/projects";
import { projectTypeSeo } from "@/data/seo/templates";
import { band, closingTitle } from "@/data/shared";
import { hasPage, photosOfType, typeHref } from "@/lib/gallery";
import { codeLink, estimateHref } from "@/lib/routes";
import { site } from "@/lib/site";

/** /projects/<type of work>: every photo and video of ours for one filter, with a few words on the work. */
export function ProjectTypePage({ type }: { type: ProjectType }) {
  const photos = photosOfType(type);
  const videos = photos.filter(hasPage);
  const services = type.services.map(codeLink).filter((s) => s !== undefined);
  const quote = { label: copy.quote, href: estimateHref(type.services[0]) };
  return (
    <>
      <JsonLd data={projectTypeSeo(type).jsonLd} />
      <PageHero
        trail={[
          home,
          { label: index.title, href: seo.path },
          { label: type.name, href: typeHref(type) },
        ]}
        title={type.name}
        lead={type.lead}
        actions={[
          quote,
          {
            label: copy.text,
            href: `${site.phone.sms}?&body=${encodeURIComponent(copy.message(type.name.toLowerCase()))}`,
          },
        ]}
        aside={
          <div className="grid gap-4 border-ink border-t pt-5">
            {type.body.map((t) => (
              <p key={t} className="text-[15px] leading-relaxed">
                {t}
              </p>
            ))}
          </div>
        }
      />

      {videos.length > 0 && (
        <Section id="videos" title={copy.videos} tone="white">
          <VideoCards videos={videos} />
        </Section>
      )}

      <Section
        id="photos"
        title={videos.length ? copy.all : undefined}
        link={{ label: copy.ideas, href: `/projects#${type.filter}` }}
      >
        <ul className="columns-2 gap-4 lg:columns-3 lg:gap-6">
          {photos
            .filter((p) => !hasPage(p))
            .map((p) => (
              <li key={p.src} className="mb-8 break-inside-avoid">
                <Tile photo={p} />
              </li>
            ))}
        </ul>
      </Section>

      <Section title={copy.related}>
        <IndexRows
          rows={services.map((s) => ({
            href: s.href,
            code: s.code,
            title: s.label,
          }))}
        />
        <TextLink
          link={{ label: `All ${index.title.toLowerCase()}`, href: seo.path }}
          className="mt-8"
        />
      </Section>

      <ClosingBand copy={band(closingTitle, quote)} />
    </>
  );
}

function Tile({ photo }: { photo: GalleryPhoto }) {
  return (
    <figure>
      {photo.video ? (
        <FeedVideo photo={photo} />
      ) : (
        <Image
          src={photo.src}
          // The real file stays in `src`, so image search indexes the same address as the sitemap.
          overrideSrc={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          sizes="(min-width: 1024px) 26vw, 50vw"
          className="block h-auto w-full"
        />
      )}
      <figcaption className="mt-2 font-semibold text-[14px] leading-snug">
        {photo.title}
      </figcaption>
    </figure>
  );
}
