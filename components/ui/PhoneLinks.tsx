import { Icon } from "@/components/ui/Icon";
import { phoneCopy } from "@/data/shared";

type Phone = { display: string; href: string; sms: string };

/**
 * The phone number as two links: one dials it, one opens a text message to it.
 * Use this (or a tel:/sms: link) wherever the number is shown; never print it as plain text.
 */
export function PhoneLinks({
  phone,
  note,
  className = "",
}: {
  phone: Phone;
  /** Adds the line saying that texting is best. */
  note?: boolean;
  className?: string;
}) {
  return (
    <div className={className}>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-1 font-bold text-ink">
        <a
          href={phone.sms}
          className="inline-flex min-h-11 items-center gap-2 underline underline-offset-4"
        >
          <Icon name="text" />
          {phoneCopy.text} {phone.display}
        </a>
        <a
          href={phone.href}
          className="inline-flex min-h-11 items-center gap-2 underline underline-offset-4"
        >
          <Icon name="phone" />
          {phoneCopy.call} {phone.display}
        </a>
      </div>
      {note && <p className="t-small">{phoneCopy.note}</p>}
    </div>
  );
}
