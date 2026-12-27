import { NextResponse } from "next/server";
import { senders, welcome } from "@/data/emails";
import {
  isEmail,
  leadInboxes,
  letterBody,
  rowsBody,
  saveSubscriber,
  sendEmail,
} from "@/lib/email";

/**
 * The footer's subscribe form: saves the address as a Resend contact, tells the team and confirms
 * to the subscriber. Succeeds when the address was saved or the team was told.
 */
export async function POST(req: Request) {
  const body = Object(await req.json().catch(() => null));
  if (body.hp_extra) return NextResponse.json({ ok: true });
  const email = String(body.email ?? "").trim();
  if (!isEmail(email) || email.length > 254) {
    return NextResponse.json(
      { error: "Enter an email like name@example.com." },
      { status: 422 },
    );
  }

  const [saved, told] = await Promise.all([
    saveSubscriber(email),
    sendEmail({
      from: senders.leads,
      to: leadInboxes(),
      replyTo: email,
      subject: "New subscriber",
      ...rowsBody("New subscriber from the website", [["Email", email]]),
    }),
  ]);
  if (!saved && !told) {
    return NextResponse.json(
      { error: "That didn't go through. Please try again later." },
      { status: 502 },
    );
  }
  await sendEmail({
    from: senders.hello,
    to: [email],
    replyTo: leadInboxes()[0],
    subject: welcome.subject,
    ...letterBody(welcome.paragraphs),
  });
  return NextResponse.json({ ok: true });
}
