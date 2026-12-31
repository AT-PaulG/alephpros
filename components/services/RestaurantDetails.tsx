import Image from "next/image";
import { FeatureGrid, TickList } from "@/components/patterns/FeatureGrid";
import { Section } from "@/components/patterns/Section";
import { BrandText } from "@/components/ui/BrandText";
import { IdeaTag } from "@/components/ui/IdeaTag";
import { TextLink } from "@/components/ui/TextLink";
import { ideaPhoto } from "@/data/ideas";
import { newKitchen, plans, schedule, steps } from "@/data/restaurant-kitchens";

const photo = ideaPhoto("commercial-restaurant");

/** Extra sections on /services/restaurant-kitchens: schedule, plans, steps and new-kitchen list. */
export function RestaurantDetails() {
  const { columns } = schedule;
  return (
    <>
      <Section id="schedule" title={schedule.title} lead={schedule.lead}>
        {/* A table on desktop; on phones each row stacks, with the column name kept for clarity. */}
        <table className="block w-full border-ink border-t text-left lg:table">
          <thead className="sr-only lg:not-sr-only lg:table-header-group">
            <tr className="border-concrete border-b text-[13px] text-muted">
              <th scope="col" className="py-3 pr-8 font-normal lg:w-[42%]">
                {columns.task}
              </th>
              <th scope="col" className="py-3 pr-8 font-normal">
                {columns.often}
              </th>
              <th scope="col" className="py-3 font-normal lg:w-[18%]">
                {columns.who}
              </th>
            </tr>
          </thead>
          <tbody className="block lg:table-row-group">
            {schedule.rows.map((r) => (
              <tr
                key={r.task}
                className="block border-concrete border-b py-5 align-top lg:table-row lg:py-0"
              >
                <th
                  scope="row"
                  className="block font-normal lg:table-cell lg:py-5 lg:pr-8"
                >
                  <span className="block font-semibold text-[17px]">
                    {r.task}
                  </span>
                  <span className="mt-1 block text-[14px] text-muted">
                    {r.detail}
                  </span>
                </th>
                <td className="mt-3 block lg:mt-0 lg:table-cell lg:py-5 lg:pr-8">
                  <span className="block font-semibold text-[15px]">
                    {r.often}
                  </span>
                  <span className="mt-1 block text-[14px] text-muted">
                    {r.note}
                  </span>
                </td>
                <td className="mt-3 block text-[14px] lg:mt-0 lg:table-cell lg:py-5">
                  <span className="text-muted lg:hidden">{columns.who}: </span>
                  <BrandText>{r.who}</BrandText>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-6 max-w-[64ch] text-[14px] text-muted">
          {schedule.footnote}
        </p>
        <p className="mt-6 text-[14px]">{schedule.sourcesLabel}</p>
        <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-2">
          {schedule.sources.map((s) => (
            <li key={s.href}>
              <TextLink link={s} />
            </li>
          ))}
        </ul>
      </Section>

      <Section id="plans" title={plans.title} lead={plans.lead} tone="white">
        <ul className="grid gap-6 md:grid-cols-3">
          {plans.items.map((p) => (
            <li key={p.name} className="border-[3px] border-ink p-6">
              <h3 className="t-h3">{p.name}</h3>
              <p className="mt-2 text-[14px] text-muted">{p.fit}</p>
              <TickList items={p.includes} className="mt-6" />
            </li>
          ))}
        </ul>
      </Section>

      <Section id="how-it-works" title={steps.title}>
        <FeatureGrid items={steps.items} numbered cols={4} />
      </Section>

      <Section id="new-kitchen" title={newKitchen.title} tone="white">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="t-body-l text-muted">{newKitchen.lead}</p>
            <TickList items={newKitchen.items} className="mt-8" />
            <TextLink link={newKitchen.source} className="mt-8" />
          </div>
          <div className="relative aspect-[3/2] overflow-hidden bg-concrete lg:self-start">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
            <IdeaTag photo={photo} />
          </div>
        </div>
      </Section>
    </>
  );
}
