/**
 * The private photo upload page (/admin): who may use it, and the files in its inbox.
 * Server only: never import this from a client component.
 *
 * Files go to a private Vercel Blob store, so nothing uploaded is public until someone sorts it and
 * adds it to the site. Each upload is a folder: inbox/<batch>/<nnn>-<file name>, plus details.json
 * with the job notes.
 *
 * Environment (Vercel › Project):
 *   ADMIN_PASSWORD   required; at least 12 characters. Changing it signs everyone out and stops
 *                    every link made before.
 *   Blob variables   added by Vercel when a private Blob store is connected to the project
 */
import {
  createHash,
  createHmac,
  scryptSync,
  timingSafeEqual,
} from "node:crypto";
import { del, get, list, put } from "@vercel/blob";
import type { NextRequest } from "next/server";
import { BATCH, INBOX, PICKUP_HEADER, type UploadDetails } from "@/data/admin";
import { site } from "@/lib/site";

export const COOKIE = "ap_admin";
const DAY = 24 * 60 * 60;
export const SESSION_SECONDS = 30 * DAY;
const LINK_SECONDS = 7 * DAY;
const PICKUP_SECONDS = 365 * DAY;
const MIN_PASSWORD = 12;

/** What still has to be set in Vercel before the page works, or null when it's ready. */
export function missingSetup(): string | null {
  if ((process.env.ADMIN_PASSWORD ?? "").length < MIN_PASSWORD)
    return `ADMIN_PASSWORD isn't set in Vercel, or is shorter than ${MIN_PASSWORD} characters.`;
  if (!process.env.BLOB_STORE_ID && !process.env.BLOB_READ_WRITE_TOKEN)
    return "This deployment has no photo storage. In Vercel › Storage, connect a private Blob store to the alephpros project, then redeploy.";
  return null;
}

// ---------------------------------------------------------------- Access

/**
 * session: the signed-in page. link: read-only, for collecting the files by hand. pickup: collects
 * files on a schedule and deletes each one once it's published; sent as a header, never in a URL.
 */
type Scope = "session" | "link" | "pickup";

const SECONDS: Record<Scope, number> = {
  session: SESSION_SECONDS,
  link: LINK_SECONDS,
  pickup: PICKUP_SECONDS,
};

let cached: { password: string; key: Buffer } | undefined;

/** Signing key, slow to derive so a leaked link can't be used to guess the password. */
function signingKey(): Buffer {
  const password = process.env.ADMIN_PASSWORD ?? "";
  if (cached?.password !== password)
    cached = { password, key: scryptSync(password, "alephpros-uploads", 32) };
  return cached.key;
}

const sign = (scope: Scope, expires: string) =>
  createHmac("sha256", signingKey())
    .update(`${scope}.${expires}`)
    .digest("base64url");

const same = (a: string, b: string) =>
  timingSafeEqual(
    createHash("sha256").update(a).digest(),
    createHash("sha256").update(b).digest(),
  );

export function makeKey(scope: Scope): string {
  const expires = String(Math.floor(Date.now() / 1000) + SECONDS[scope]);
  return `${expires}.${sign(scope, expires)}`;
}

function validKey(scope: Scope, key: string | null | undefined): boolean {
  if (!key || missingSetup()) return false;
  const [expires, signature] = key.split(".");
  if (!/^\d+$/.test(expires) || !signature) return false;
  return (
    Number(expires) * 1000 > Date.now() && same(signature, sign(scope, expires))
  );
}

export const rightPassword = (given: string) =>
  !missingSetup() && same(given, process.env.ADMIN_PASSWORD ?? "");

export const signedIn = (req: NextRequest) =>
  validKey("session", req.cookies.get(COOKIE)?.value);

/** The scheduled pickup, which may read files and delete them one at a time. */
export const isPickup = (req: NextRequest) =>
  validKey("pickup", req.headers.get(PICKUP_HEADER));

/** Reading is allowed when signed in, for the pickup, or with a link that hasn't expired. */
export const canRead = (req: NextRequest) =>
  signedIn(req) ||
  isPickup(req) ||
  validKey("link", req.nextUrl.searchParams.get("key"));

/** Read-only address of the upload list, good for a week. */
export const collectLink = () =>
  `${site.url}/api/uploads?key=${encodeURIComponent(makeKey("link"))}`;

// ---------------------------------------------------------------- Files

const detailsPath = (batch: string) => `${INBOX}${batch}/details.json`;

async function readDetails(batch: string): Promise<UploadDetails | null> {
  const file = await get(detailsPath(batch), {
    access: "private",
    useCache: false,
  });
  return file?.stream ? await new Response(file.stream).json() : null;
}

export async function saveDetails(batch: string, details: UploadDetails) {
  await put(detailsPath(batch), JSON.stringify(details), {
    access: "private",
    contentType: "application/json",
    allowOverwrite: true,
  });
}

async function listAll(prefix: string) {
  const found: { pathname: string; size: number; uploadedAt: Date }[] = [];
  let cursor: string | undefined;
  do {
    const page = await list({ prefix, cursor, limit: 1000 });
    found.push(...page.blobs);
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);
  return found;
}

/** Every upload waiting in the inbox, newest first. */
export async function listUploads() {
  const batches = new Map<
    string,
    { files: { path: string; size: number }[]; noted: boolean }
  >();
  for (const blob of await listAll(INBOX)) {
    const [batch, name] = blob.pathname.slice(INBOX.length).split("/");
    if (!BATCH.test(batch) || !name) continue;
    const entry = batches.get(batch) ?? { files: [], noted: false };
    if (name === "details.json") entry.noted = true;
    else entry.files.push({ path: blob.pathname, size: blob.size });
    batches.set(batch, entry);
  }
  const uploads = await Promise.all(
    [...batches]
      .filter(([, entry]) => entry.files.length)
      .map(async ([batch, entry]) => ({
        batch,
        details: entry.noted ? await readDetails(batch) : null,
        files: entry.files,
      })),
  );
  return uploads.sort((a, b) => b.batch.localeCompare(a.batch));
}

export async function deleteUpload(batch: string) {
  const files = await listAll(`${INBOX}${batch}/`);
  if (files.length) await del(files.map((f) => f.pathname));
}

/** Deletes one file, and the upload's notes when it was the last one. */
export async function deleteFile(path: string) {
  await del(path);
  const folder = path.slice(0, path.lastIndexOf("/") + 1);
  const left = await listAll(folder);
  if (left.length === 1 && left[0].pathname === `${folder}details.json`)
    await del(left[0].pathname);
}
