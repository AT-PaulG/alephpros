/**
 * Words and addresses for the emails the site sends (lib/email.ts). Every address must be on the
 * domain verified in Resend, except `leadsTo`.
 */
import { site } from "@/lib/site";

export const senders = {
  /** Default inbox for leads (an alias of hello@). Override with LEADS_TO. */
  leadsTo: "paul@alephpros.com",
  /** Sender of the lead notifications. */
  leads: "AlephPros website <leads@alephpros.com>",
  /** Sender of the automatic replies to visitors. */
  hello: "AlephPros <hello@alephpros.com>",
};

const signature = `AlephPros\n${site.phone.display}\n${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postal}\n${site.url}`;

/** Automatic thank-you after the contact form. */
export const thankYou = {
  subject: "We got your request | AlephPros",
  paragraphs: (firstName: string, visit: boolean) => [
    firstName ? `Hi ${firstName},` : "Hi,",
    visit
      ? "Thank you for requesting a site visit. We'll call to confirm the day and time."
      : "Thank you for contacting AlephPros. We'll reply within one business day.",
    `If it can't wait, text or call ${site.phone.display}, or reply to this email.`,
    signature,
  ],
};

/** Automatic confirmation after the footer's subscribe form. */
export const welcome = {
  subject: "You're subscribed | AlephPros",
  paragraphs: [
    "Hi,",
    "Thank you for subscribing. We'll send occasional project news and building tips from AlephPros.",
    "Didn't sign up, or changed your mind? Reply with \"unsubscribe\" and we'll remove you.",
    signature,
  ],
};
