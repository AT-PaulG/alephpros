import { NextResponse } from "next/server";
import { senders, thankYou } from "@/data/emails";
import {
  isEmail,
  leadInboxes,
  letterBody,
  rowsBody,
  sendEmail,
} from "@/lib/email";
import { codeLink } from "@/lib/routes";
import { systems } from "@/lib/systems";

/** Fields the form sends, in the order they appear in the email. */
const FIELDS = [
  ["name", "Name"],
  ["phone", "Phone"],
  ["email", "Email"],
  ["address", "Property address"],
  ["city", "City"],
  ["service", "Service"],
  ["day", "Preferred day"],
  ["window", "Time window"],
  ["estimate", "Online estimate"],
  ["estimateDetails", "Estimate details"],
  ["product", "Product"],
  ["message", "Message"],
] as const;

const serviceName = (code: string) => {
  const name =
    codeLink(code)?.label ?? systems.find((s) => s.code === code)?.name;
  return name ? `${name} (${code})` : code;
};

/**
 * Receives contact, quote and site-visit requests from components/contact/ContactForm: emails the
 * lead to the team, then sends the visitor a thank-you. Answers with an error unless the team
 * email was accepted, so the visitor is told to call instead of the lead disappearing.
 */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = Object(await req.json());
  } catch {
    return NextResponse.json(
      { error: "The form data couldn't be read." },
      { status: 400 },
    );
  }
  // Hidden field; only bots fill it.
  if (body.hp_extra) return NextResponse.json({ ok: true });

  const lead = Object.fromEntries(
    FIELDS.map(([k]) => [
      k,
      String(body[k] ?? "")
        .trim()
        .slice(0, 2000),
    ]),
  ) as Record<(typeof FIELDS)[number][0], string>;

  if (!lead.name || !lead.phone) {
    return NextResponse.json(
      { error: "Name and a phone number are required." },
      { status: 422 },
    );
  }
  if (lead.email && !isEmail(lead.email)) {
    return NextResponse.json(
      { error: "Enter an email like name@example.com." },
      { status: 422 },
    );
  }

  const kind = lead.day
    ? "Site visit request"
    : lead.estimate || lead.product
      ? "Quote request"
      : "Message";
  const rows = FIELDS.filter(([k]) => lead[k]).map(
    ([k, label]): [string, string] => [
      label,
      k === "service" ? serviceName(lead[k]) : lead[k],
    ],
  );
  const subject = [kind, lead.name, lead.city]
    .filter(Boolean)
    .join(" · ")
    .replace(/\s+/g, " ")
    .slice(0, 150);

  const sent = await sendEmail({
    from: senders.leads,
    to: leadInboxes(),
    replyTo: lead.email || undefined,
    subject,
    ...rowsBody(`${kind} from the website`, rows),
  });
  if (!sent) {
    // Keep the lead in the server log so it can still be recovered.
    console.error("[quote request] not emailed", lead);
    return NextResponse.json(
      { error: "The request didn't go through." },
      { status: 502 },
    );
  }

  if (lead.email) {
    // Greet by name only when it looks like one, so the form can't be used to send links.
    const first = lead.name.split(/\s+/)[0];
    await sendEmail({
      from: senders.hello,
      to: [lead.email],
      replyTo: leadInboxes()[0],
      subject: thankYou.subject,
      ...letterBody(
        thankYou.paragraphs(
          /^[\p{L}'’-]{1,30}$/u.test(first) ? first : "",
          Boolean(lead.day),
        ),
      ),
    });
  }
  return NextResponse.json({ ok: true });
}
