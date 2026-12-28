import { type NextRequest, NextResponse } from "next/server";
import { signedIn, startPickup } from "@/lib/uploads";

/** Asks Claude to sort what's waiting. Called when an upload finishes, or by hand on /admin. */
export async function POST(req: NextRequest) {
  if (!signedIn(req))
    return NextResponse.json({ error: "Sign in first." }, { status: 401 });
  const error = await startPickup();
  return error
    ? NextResponse.json({ error }, { status: 502 })
    : NextResponse.json({ ok: true });
}
