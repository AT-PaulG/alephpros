"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FeedVideo } from "@/components/projects/FeedVideo";
import { Icon } from "@/components/ui/Icon";
import {
  copy,
  type FilterId,
  filters,
  type GalleryPhoto,
  gallery,
  inFilter,
} from "@/data/gallery";
import { hasPage, videoHref } from "@/lib/gallery";
import { estimateHref } from "@/lib/routes";
import { site } from "@/lib/site";

type Selected = FilterId | "all";

/**
 * Photo feed with filters.
 * Desktop: filters stay in view on the left while one column of large photos scrolls on the right.
 * Phones: the filters become a row of pills that sticks under the header.
 * AlephPros jobs always come first; stock photos follow under their own heading.
 * The choice is kept in the URL (#tile), so a filtered feed can be linked to and shared.
 */
export function ProjectGallery() {
  const [selected, setSelected] = useState<Selected>("all");
  const topRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const read = () => {
      const id = window.location.hash.slice(1);
      const match = filters.find((f) => f.id === id);
      if (match) {
        setSelected(match.id);
        topRef.current?.scrollIntoView();
      }
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  // Keep the chosen pill in view on phones.
  useEffect(() => {
    const rail = railRef.current;
    const pill = rail?.querySelector<HTMLElement>(`[data-id="${selected}"]`);
    if (rail && pill && rail.scrollWidth > rail.clientWidth)
      rail.scrollTo({ left: pill.offsetLeft - 24, behavior: "smooth" });
  }, [selected]);

  const matches = (p: GalleryPhoto, id: Selected) =>
    id === "all" || inFilter(p, id);

  const choose = (id: Selected) => {
    setSelected(id);
    window.history.replaceState(
      null,
      "",
      id === "all" ? window.location.pathname : `#${id}`,
    );
    // Start the new feed at its first photo if the visitor had scrolled down.
    const top = topRef.current;
    if (top && top.getBoundingClientRect().top < 0) top.scrollIntoView();
  };

  const shown = gallery.filter((p) => matches(p, selected));
  const work = shown.filter((p) => p.kind === "work");
  const ideas = shown.filter((p) => p.kind === "idea");
  const rows: { id: Selected; label: string; parent?: FilterId }[] = [
    { id: "all", label: copy.all },
    ...filters,
  ];

  const card = (p: GalleryPhoto, eager = false) => (
    <li key={p.src}>
      <PhotoCard
        photo={p}
        service={filters.find((f) => f.id === p.tags[0])?.service}
        eager={eager}
      />
    </li>
  );

  return (
    <section aria-label={copy.title} className="pb-16 lg:pb-24">
      <div
        ref={topRef}
        className="container-page scroll-mt-14 lg:grid lg:scroll-mt-24 lg:grid-cols-[240px_minmax(0,680px)] lg:gap-16"
      >
        <nav
          aria-label={copy.filters}
          className="-mx-6 sticky top-14 z-30 border-concrete border-y bg-vellum lg:top-24 lg:mx-0 lg:self-start lg:border-0"
        >
          <p className="t-caption mb-2 hidden text-muted lg:block">
            {copy.filters}
          </p>
          <ul
            ref={railRef}
            className="relative flex gap-2 overflow-x-auto px-6 py-3 [scrollbar-width:none] lg:block lg:overflow-visible lg:border-concrete lg:border-t lg:p-0"
          >
            {rows.map((f) => {
              const on = f.id === selected;
              return (
                <li
                  key={f.id}
                  className="shrink-0 lg:border-concrete lg:border-b"
                >
                  <button
                    type="button"
                    data-id={f.id}
                    aria-pressed={on}
                    onClick={() => choose(f.id)}
                    className={`flex h-11 items-center justify-between gap-3 whitespace-nowrap rounded-full border-[1.5px] px-4 font-semibold text-[14px] lg:w-full lg:rounded-none lg:border-0 lg:border-l-[3px] lg:text-left ${f.parent ? "lg:pl-8 lg:font-normal" : "lg:pl-3"} ${
                      on
                        ? "border-black bg-black text-white lg:border-yellow lg:bg-plaster lg:font-bold lg:text-ink"
                        : "border-concrete text-ink hover:border-graphite lg:border-transparent lg:hover:bg-plaster"
                    }`}
                  >
                    {f.label}
                    <span className="hidden font-normal text-[12px] text-muted tabular-nums lg:inline">
                      {gallery.filter((p) => matches(p, f.id)).length}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="pt-8 lg:pt-0">
          <p className="sr-only" aria-live="polite">
            {copy.photos(shown.length)}
          </p>
          {work.length > 0 && (
            <ul className="grid gap-8 lg:gap-12">
              {work.map((p, i) => card(p, i === 0))}
            </ul>
          )}
          {ideas.length > 0 && (
            <>
              <div
                className={`mb-8 border-ink border-t-2 pt-6 ${work.length ? "mt-12" : ""}`}
              >
                <h2 className="t-h2">{copy.ideasTitle}</h2>
                <p className="t-small mt-2 text-muted">{copy.ideasNote}</p>
              </div>
              <ul className="grid gap-8 lg:gap-12">
                {ideas.map((p) => card(p))}
              </ul>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

function PhotoCard({
  photo,
  service,
  eager,
}: {
  photo: GalleryPhoto;
  service?: string;
  eager: boolean;
}) {
  const work = photo.kind === "work";
  return (
    <article className="-mx-6 border-concrete border-y bg-plaster sm:mx-0 sm:border">
      {photo.video ? (
        <FeedVideo photo={photo} />
      ) : (
        <Image
          src={photo.src}
          overrideSrc={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          sizes="(min-width: 1024px) 680px, 100vw"
          preload={eager}
          draggable={false}
          className="block max-h-[85svh] w-full object-cover"
          style={{ objectPosition: photo.position ?? "50% 50%" }}
        />
      )}
      <div className="p-5">
        <p className="t-caption">
          <span
            className={`inline-block rounded-xs px-2 py-1 ${work ? "bg-yellow text-on-yellow" : "border border-concrete text-muted"}`}
          >
            {work ? copy.work : copy.idea}
          </span>
        </p>
        <h3 className="t-h3 mt-3">
          {hasPage(photo) ? (
            <Link href={videoHref(photo)} className="hover:underline">
              {photo.title}
            </Link>
          ) : (
            photo.title
          )}
        </h3>
        {photo.by && (
          <p className="mt-1 text-[12px] text-muted">
            {copy.photoBy}{" "}
            <a
              href={photo.source}
              target="_blank"
              rel="noreferrer"
              className="hover:underline"
            >
              {photo.by} / Unsplash
            </a>
          </p>
        )}
        <div className="mt-3 flex flex-wrap gap-x-6 font-semibold text-[14px]">
          <a
            href={`${site.phone.sms}?&body=${encodeURIComponent(copy.message(photo.title))}`}
            className="inline-flex min-h-11 items-center gap-2 underline underline-offset-4"
          >
            <Icon name="text" />
            {copy.text}
          </a>
          <Link
            href={estimateHref(service)}
            className="inline-flex min-h-11 items-center gap-2 underline underline-offset-4"
          >
            <Icon name="quote" />
            {copy.quote}
          </Link>
        </div>
      </div>
    </article>
  );
}
