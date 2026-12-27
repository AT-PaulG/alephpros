import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/patterns/Section";
import { IdeaTag } from "@/components/ui/IdeaTag";
import { filters } from "@/data/gallery";
import type { browseWork } from "@/data/home";
import { filterHref } from "@/lib/gallery";

/** Photo tiles, one per type of work; each opens its page, or /projects on that filter. */
export function BrowseWork({ copy }: { copy: typeof browseWork }) {
  return (
    <Section id="find-your-project" title={copy.title} lead={copy.lead}>
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {copy.items.map((it) => (
          <li key={it.filter}>
            <Link
              href={filterHref(it.filter)}
              className="group relative block aspect-[4/5] overflow-hidden bg-concrete"
            >
              <Image
                src={it.image.src}
                alt=""
                fill
                sizes="(min-width: 1024px) 20vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                style={{ objectPosition: it.image.position ?? "50% 50%" }}
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0)_55%,rgba(0,0,0,0.8)_100%)]"
              />
              <IdeaTag photo={it.image} />
              <span className="absolute inset-x-4 bottom-4 font-bold text-[16px] text-white leading-tight lg:text-[19px]">
                {filters.find((f) => f.id === it.filter)?.label}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
