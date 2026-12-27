import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/patterns/Section";
import { IdeaTag } from "@/components/ui/IdeaTag";
import { SheetCode } from "@/components/ui/SheetCode";
import type { whatWeBuild } from "@/data/home";
import { serviceHref, subHref } from "@/lib/routes";
import { getServiceByCode } from "@/lib/services";

/**
 * The three lines of work (new homes, remodeling, commercial interiors), each with links to its services.
 * Words come from data/home.ts; names and links come from lib/services.ts.
 */
export function WhatWeBuild({ copy }: { copy: typeof whatWeBuild }) {
  return (
    <Section
      id="what-we-build"
      title={copy.title}
      lead={copy.lead}
      tone="white"
    >
      <ul className="grid gap-10 lg:grid-cols-3 lg:gap-8">
        {copy.items.map((b) => {
          const s = getServiceByCode(b.code);
          if (!s) return null;
          return (
            <li key={b.code} className="border-ink border-t-2 pt-6">
              <div className="relative mb-6 aspect-[4/3] overflow-hidden bg-concrete">
                <Image
                  src={b.image.src}
                  alt={b.image.alt}
                  fill
                  sizes="(min-width: 1024px) 26vw, 100vw"
                  className="object-cover"
                  style={{ objectPosition: b.image.position ?? "50% 50%" }}
                />
                <IdeaTag photo={b.image} />
              </div>
              <div className="flex items-center gap-3">
                <SheetCode code={s.code} tone="solid" className="h-6 px-2" />
                <span className="t-caption text-muted">{b.eyebrow}</span>
              </div>
              <h3 className="t-h2 mt-4">
                <Link href={serviceHref(s)} className="hover:underline">
                  {s.name}
                </Link>
              </h3>
              <p className="mt-3 text-[15px] text-muted leading-relaxed">
                {b.body}
              </p>
              <ul className="mt-5 border-concrete border-t">
                {s.subs?.map((x) => (
                  <li key={x.code} className="border-concrete border-b">
                    <Link
                      href={subHref(s, x)}
                      className="block py-3 font-semibold text-[14px] hover:underline"
                    >
                      {x.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
