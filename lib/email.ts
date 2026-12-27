/**
 * Sends the site's form emails through Resend (https://resend.com) with its REST API, so no extra
 * package is needed. Server only: never import this from a client component.
 *
 * Environment (Vercel › Project › Settings › Environment Variables):
 *   RESEND_API_KEY   required; "Full access", so newsletter subscribers can be saved as contacts
 *   LEADS_TO         optional; comma-separated inboxes for leads (default: data/emails.ts)
 */
import { senders } from "@/data/emails";
import { site } from "@/lib/site";

const API = "https://api.resend.com";

type Email = {
  from: string;
  to: string[];
  replyTo?: string;
  subject: string;
  text: string;
  html: string;
};

/** Where leads go. */
export function leadInboxes(): string[] {
  const list = (process.env.LEADS_TO ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  return list.length ? list : [senders.leadsTo];
}

async function post(path: string, body: unknown): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error(`[email] ${path}: RESEND_API_KEY is not set`);
    return false;
  }
  try {
    const res = await fetch(`${API}${path}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(10_000),
    });
    if (res.ok) return true;
    const detail = (await res.text()).slice(0, 300);
    console.error(`[email] ${path}: Resend ${res.status} ${detail}`);
  } catch (err) {
    console.error(`[email] ${path}: ${String(err)}`);
  }
  return false;
}

/** True when Resend accepted the email. Failures are logged, never thrown. */
export const sendEmail = ({ replyTo, ...email }: Email) =>
  post("/emails", { ...email, ...(replyTo ? { reply_to: replyTo } : {}) });

/** Adds a newsletter subscriber to Resend › Audience › Contacts. */
export const saveSubscriber = (email: string) =>
  post("/contacts", { email, unsubscribed: false });

export const isEmail = (s: string) =>
  /^[^\s@,<>]+@[^\s@,<>]+\.[^\s@,<>]+$/.test(s);

const ESCAPES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};
const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => ESCAPES[c]);

/** Label/value rows as plain text and as an HTML table. */
export function rowsBody(title: string, rows: [string, string][]) {
  return {
    text: [title, "", ...rows.map(([k, v]) => `${k}: ${v}`)].join("\n"),
    html: `<div style="font-family:Arial,sans-serif;font-size:15px;color:#000;max-width:600px">
<h2 style="font-size:20px">${escapeHtml(title)}</h2>
<table cellpadding="8" style="border-collapse:collapse;width:100%">${rows
      .map(
        ([k, v]) =>
          `<tr style="border-top:1px solid #ccc;vertical-align:top"><td style="width:150px"><b>${escapeHtml(k)}</b></td><td style="white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
      )
      .join("")}</table></div>`,
  };
}

/** Paragraphs as plain text and as HTML. */
export function letterBody(paragraphs: string[]) {
  return {
    text: paragraphs.join("\n\n"),
    html: `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#000;max-width:600px">${paragraphs
      .map(
        (p) =>
          `<p style="white-space:pre-wrap">${escapeHtml(p)
            .replace(/https:\/\/[^\s<]+/g, (u) => `<a href="${u}">${u}</a>`)
            .replaceAll(
              site.phone.display,
              `<a href="${site.phone.href}">${site.phone.display}</a>`,
            )}</p>`,
      )
      .join("")}</div>`,
  };
}
