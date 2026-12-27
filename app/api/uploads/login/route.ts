import { type NextRequest, NextResponse } from "next/server";
import {
  COOKIE,
  makeKey,
  missingSetup,
  rightPassword,
  SESSION_SECONDS,
} from "@/lib/uploads";

/** Signs in to /admin for 30 days on this device. */
export async function POST(req: NextRequest) {
  const setup = missingSetup();
  if (setup) return NextResponse.json({ error: setup }, { status: 503 });
  const body = Object(await req.json().catch(() => null));
  if (!rightPassword(String(body.password ?? ""))) {
    // Slows down guessing.
    await new Promise((resolve) => setTimeout(resolve, 1500));
    return NextResponse.json(
      { error: "That password isn't right." },
      { status: 401 },
    );
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, makeKey("session"), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: SESSION_SECONDS,
  });
  return res;
}
