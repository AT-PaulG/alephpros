import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/patterns/Section";
import { IdeaTag } from "@/components/ui/IdeaTag";
import { copy, filterForCode, gallery, inFilter } from "@/data/gallery";
import { filterHref } from "@/lib/gallery";

/** Sideways row of photos for one service, linked to its page or the full feed. Renders nothing without photos. */
export function PhotoStrip({ code }: { code: string }) {
  const filter = filterForCode(code);
  if (!filter) return null;
  const photos = gallery.filter((p) => inFilter(p, filter.id)).slice(0, 8);
  if (!photos.length) return null;
  const href = filterHref(filter.id);
  return (
    <Section id="photos" title={copy.strip} link={{ label: copy.seeAll, href }}>
      <ul className="-mx-6 flex snap-x scroll-px-6 gap-3 overflow-x-auto px-6 pb-3 lg:mx-0 lg:scroll-px-0 lg:px-0">
        {photos.map((p) => (
          <li key={p.src} className="w-[70%] shrink-0 snap-start sm:w-[300px]">
            <Link href={href} className="group block">
              <span className="relative block aspect-[4/5] overflow-hidden bg-concrete">
                <Image
                  src={p.src}
                  overrideSrc={p.src}
                  alt={p.alt}
                  fill
                  sizes="(min-width: 640px) 300px, 70vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <IdeaTag photo={{ ...p, idea: p.kind === "idea" }} />
              </span>
              <span className="mt-2 block font-semibold text-[14px] leading-snug">
                {p.title}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
