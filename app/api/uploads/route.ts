import { type NextRequest, NextResponse } from "next/server";
import { BATCH, UPLOAD_PATH } from "@/data/admin";
import {
  canRead,
  collectLink,
  deleteFile,
  deleteUpload,
  isPickup,
  listUploads,
  makeKey,
  missingSetup,
  saveDetails,
  signedIn,
} from "@/lib/uploads";

const refuse = () =>
  NextResponse.json({ error: "Sign in first." }, { status: 401 });

function failed(what: string, err: unknown) {
  console.error(`[uploads] ${what}: ${String(err)}`);
  return NextResponse.json(
    { error: "The photo storage didn't answer. Try again." },
    { status: 502 },
  );
}

/**
 * What's waiting in the inbox. For the pickup or a collect link (?key=) each file also carries a
 * download address; signed in on /admin, the answer carries the collect link and pickup key.
 */
export async function GET(req: NextRequest) {
  const setup = missingSetup();
  if (setup) return NextResponse.json({ error: setup }, { status: 503 });
  if (!canRead(req)) return refuse();
  const headers = { "Cache-Control": "private, no-store" };
  try {
    const uploads = await listUploads();
    if (signedIn(req))
      return NextResponse.json(
        { uploads, link: collectLink(), pickupKey: makeKey("pickup") },
        { headers },
      );
    const key = req.nextUrl.searchParams.get("key");
    return NextResponse.json(
      {
        uploads: uploads.map((u) => ({
          ...u,
          files: u.files.map((f) => ({
            ...f,
            url: `${req.nextUrl.origin}/api/uploads/file?${new URLSearchParams(key ? { path: f.path, key } : { path: f.path })}`,
          })),
        })),
      },
      { headers },
    );
  } catch (err) {
    return failed("list", err);
  }
}

/** Saves the notes for one upload, before its files are sent. */
export async function POST(req: NextRequest) {
  if (!signedIn(req)) return refuse();
  const body = Object(await req.json().catch(() => null));
  const batch = String(body.batch ?? "");
  if (!BATCH.test(batch))
    return NextResponse.json({ error: "Unknown upload." }, { status: 422 });
  const text = (v: unknown, max: number) =>
    String(v ?? "")
      .trim()
      .slice(0, max);
  try {
    await saveDetails(batch, {
      job: text(body.job, 1000),
      city: text(body.city, 80),
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    return failed("save notes", err);
  }
}

/** Deletes one file (?path=), or signed in, one upload and all its files (?batch=). */
export async function DELETE(req: NextRequest) {
  const path = req.nextUrl.searchParams.get("path");
  if (path !== null) {
    if (!signedIn(req) && !isPickup(req)) return refuse();
    if (!UPLOAD_PATH.test(path))
      return NextResponse.json({ error: "Unknown file." }, { status: 422 });
    try {
      await deleteFile(path);
      return NextResponse.json({ ok: true });
    } catch (err) {
      return failed("delete file", err);
    }
  }
  if (!signedIn(req)) return refuse();
  const batch = req.nextUrl.searchParams.get("batch") ?? "";
  if (!BATCH.test(batch))
    return NextResponse.json({ error: "Unknown upload." }, { status: 422 });
  try {
    await deleteUpload(batch);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return failed("delete", err);
  }
}
