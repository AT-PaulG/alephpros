import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ClosingBand } from "@/components/home/ClosingBand";
import { Breadcrumbs, home } from "@/components/patterns/Breadcrumbs";
import { PageSkeleton } from "@/components/patterns/PageSkeleton";
import { Section } from "@/components/patterns/Section";
import { FeedVideo } from "@/components/projects/FeedVideo";
import { VideoCards } from "@/components/projects/VideoCards";
import { JsonLd } from "@/components/seo/JsonLd";
import { BrandText } from "@/components/ui/BrandText";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { TextLink } from "@/components/ui/TextLink";
import { copy as feed, filters } from "@/data/gallery";
import { copy } from "@/data/project-types";
import { index, seo } from "@/data/projects";
import { videoSeo } from "@/data/seo/templates";
import { band, closingTitle } from "@/data/shared";
import {
  typeHref,
  typeOfPhoto,
  videoHref,
  videoInfo,
  videoPages,
  videoSlug,
} from "@/lib/gallery";
import { codeLink, estimateHref } from "@/lib/routes";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

const find = (slug: string) => videoPages.find((p) => videoSlug(p) === slug);

export function generateStaticParams() {
  return videoPages.map((p) => ({ slug: videoSlug(p) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = find((await params).slug);
  return p ? videoSeo(p).metadata : {};
}

/**
 * /projects/videos/[slug]: one job video. Google lists a video only from a page that is about that
 * video, so the video leads the page and everything else is short.
 * `params` is read inside <Suspense> (Cache Components), as on the other slug pages.
 */
export default function VideoPage({ params }: Props) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <VideoPageBody params={params} />
    </Suspense>
  );
}

const day = new Intl.DateTimeFormat("en-US", {
  dateStyle: "long",
  timeZone: "America/Chicago",
});

async function VideoPageBody({ params }: Props) {
  const p = find((await params).slug);
  if (!p) notFound();
  const type = typeOfPhoto(p);
  const service = filters.find((f) => f.id === p.tags[0])?.service;
  const link = service ? codeLink(service) : undefined;
  const quote = { label: copy.quote, href: estimateHref(service) };
  const { published } = videoInfo(p);
  const others = videoPages.filter((x) => x !== p);
  const more = [
    ...others.filter((x) => type && typeOfPhoto(x) === type),
    ...others.filter((x) => !type || typeOfPhoto(x) !== type),
  ].slice(0, 4);

  return (
    <>
      <JsonLd data={videoSeo(p).jsonLd} />
      <section
        className="container-page pt-8 pb-12 lg:pt-12 lg:pb-20"
        aria-labelledby="page-title"
      >
        <Breadcrumbs
          trail={[
            home,
            { label: index.title, href: seo.path },
            ...(type ? [{ label: type.name, href: typeHref(type) }] : []),
            { label: p.title, href: videoHref(p) },
          ]}
        />
        <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          <div className="-mx-6 sm:mx-0">
            <FeedVideo photo={p} main />
          </div>
          <div className="lg:pt-6">
            <p className="t-caption">
              <span className="inline-block rounded-xs bg-yellow px-2 py-1 text-on-yellow">
                {feed.work}
              </span>
            </p>
            <h1
              id="page-title"
              className="mt-4 font-bold text-[32px] leading-[1.08] tracking-[-0.02em] lg:text-[44px]"
            >
              <BrandText>{p.title}</BrandText>
            </h1>
            <p className="t-body-l mt-5 max-w-[56ch] text-muted">{p.about}</p>
            <p className="t-small mt-4 text-muted">
              {copy.added}{" "}
              <time dateTime={published}>
                {day.format(new Date(published))}
              </time>
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink link={quote} variant="primary" />
              <ButtonLink
                link={{
                  label: feed.text,
                  href: `${site.phone.sms}?&body=${encodeURIComponent(feed.message(p.title))}`,
                }}
                variant="secondary"
              />
            </div>
            <ul className="mt-8 grid gap-3">
              {type && (
                <li>
                  <TextLink
                    link={{ label: type.name, href: typeHref(type) }}
                    tone="ink"
                  />
                </li>
              )}
              {link && (
                <li>
                  <TextLink
                    link={{ label: link.label, href: link.href }}
                    tone="ink"
                  />
                </li>
              )}
            </ul>
          </div>
        </div>
      </section>

      <Section title={copy.more} tone="white">
        <VideoCards videos={more} />
      </Section>
      <ClosingBand copy={band(closingTitle, quote)} />
    </>
  );
}
