import Link from "next/link";
import type { ReactNode } from "react";
import { BrandText } from "@/components/ui/BrandText";
import { footer, phoneCopy } from "@/data/shared";
import { cityHref } from "@/lib/routes";
import { site } from "@/lib/site";
import { Logo } from "./Logo";
import { SubscribeForm } from "./SubscribeForm";

/**
 * Title-block footer, like the corner of a construction drawing, then the link columns and the
 * name fitted to the full width in yellow. Words and links come from data/shared.ts.
 * Mobile: blurb, office and contact in the title block, then one short link list.
 */
export function Footer() {
  const legalLine = [
    footer.rights,
    ...site.licenses.map((l) => `${l.label} license ${l.number}.`),
  ].join(" ");
  return (
    <footer data-theme="night" className="bg-black text-ink">
      <div className="container-page pt-14 lg:pt-16">
        {/* Title block */}
        <div className="grid grid-cols-2 border-[3px] border-ink lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <Cell className="col-span-2 lg:col-span-1">
            <span className="hidden lg:block">
              <Logo href={null} />
            </span>
            <p className="t-small text-ink lg:mt-4 lg:max-w-[40ch]">
              {footer.blurb}
            </p>
          </Cell>
          <Cell
            label="Office"
            className="border-concrete border-t lg:border-t-0 lg:border-l"
          >
            {site.address.street}
            <br />
            {site.address.city}, {site.address.region} {site.address.postal}
          </Cell>
          <Cell
            label="Hours"
            className="hidden border-concrete lg:block lg:border-l"
          >
            {site.hours.map((h) => (
              <span key={h.days} className="block">
                {h.days} {h.time}
              </span>
            ))}
          </Cell>
          <Cell
            label="Contact"
            className="border-concrete border-t border-l lg:border-t-0"
          >
            {footer.contact.map((c) => (
              <a key={c.label} href={c.href} className="block hover:underline">
                {c.label}
              </a>
            ))}
            <span className="mt-2 block text-muted">{phoneCopy.note}</span>
            <span className="block lg:hidden">{footer.hoursShort}</span>
          </Cell>
        </div>

        <SubscribeForm />

        {/* Link columns (desktop) */}
        <nav
          aria-label="Footer"
          className="mt-10 hidden grid-cols-5 gap-8 lg:grid"
        >
          {footer.columns.map((col) => (
            <div key={col.title}>
              <p className="t-caption text-muted">{col.title}</p>
              <ul className="mt-3 space-y-1.5">
                {col.links.map((l) => (
                  <li key={l.href + l.label}>
                    <Link
                      href={l.href}
                      className="t-small text-ink hover:underline"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <p className="t-caption text-muted">{footer.serviceAreas.title}</p>
            <CityLinks className="mt-3 gap-x-4 gap-y-1.5" />
          </div>
        </nav>

        {/* Short link list (mobile) */}
        <nav aria-label="Footer" className="mt-8 lg:hidden">
          <ul className="flex flex-wrap gap-x-7 gap-y-3">
            {footer.mobileLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="t-small text-ink hover:underline"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="t-caption mt-8 text-muted">
            {footer.serviceAreas.title}
          </p>
          <CityLinks className="mt-3 gap-x-5 gap-y-3" />
        </nav>

        <div className="t-small mt-8 hidden flex-wrap items-center gap-x-7 gap-y-2 text-muted lg:flex">
          <span>
            <BrandText>{legalLine}</BrandText>
          </span>
          <span className="flex-1" />
          {footer.legal.map((l) => (
            <Link key={l.label} href={l.href} className="hover:text-ink">
              {l.label}
            </Link>
          ))}
        </div>
      </div>

      {/* The name at the end, fitted edge to edge. Sized from Mayak Bold's real letter widths
          (font size 180 = 1000 units of ink, cap height 126); lengthAdjust="spacing" only widens
          the gaps, so the letters keep their drawn shape at any --logo-weight. */}
      <div className="container-page pt-10 pb-4 lg:pb-6" aria-hidden="true">
        <svg
          viewBox="0 0 1000 128"
          className="block w-full overflow-visible"
          role="presentation"
        >
          <text
            x="-6"
            y="127"
            textLength="1012"
            lengthAdjust="spacing"
            className="font-logo"
            style={{
              fontSize: 180,
              fontWeight: "var(--logo-weight)",
              fill: "var(--aleph-yellow)",
            }}
          >
            ALEPHPROS
          </text>
        </svg>
      </div>
      <p className="container-page t-caption pb-8 font-normal text-muted lg:hidden">
        <BrandText>{legalLine}</BrandText>
      </p>
    </footer>
  );
}

/** Links to every city page, so visitors and search engines can reach them from any page. */
function CityLinks({ className }: { className: string }) {
  return (
    <ul className={`flex flex-wrap ${className}`}>
      {footer.serviceAreas.cities.map((c) => (
        <li key={c}>
          <Link href={cityHref(c)} className="t-small text-ink hover:underline">
            {c}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function Cell({
  label,
  className = "",
  children,
}: {
  label?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`t-small p-5 lg:p-6 ${className}`}>
      {label && <p className="t-caption mb-2 text-muted">{label}</p>}
      <div className="text-ink">{children}</div>
    </div>
  );
}
