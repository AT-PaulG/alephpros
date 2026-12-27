import { get } from "@vercel/blob";
import { type NextRequest, NextResponse } from "next/server";
import { UPLOAD_PATH } from "@/data/admin";
import { canRead } from "@/lib/uploads";

/** Long enough to stream a big phone video. */
export const maxDuration = 300;

/** Downloads one uploaded file. Honours Range, so an interrupted download can continue. */
export async function GET(req: NextRequest) {
  if (!canRead(req))
    return NextResponse.json({ error: "Sign in first." }, { status: 401 });
  const path = req.nextUrl.searchParams.get("path") ?? "";
  if (!UPLOAD_PATH.test(path))
    return NextResponse.json({ error: "Unknown file." }, { status: 404 });

  const range = req.headers.get("range");
  try {
    const file = await get(path, {
      access: "private",
      headers: range ? { Range: range } : undefined,
    });
    if (!file?.stream)
      return NextResponse.json({ error: "Unknown file." }, { status: 404 });
    const headers = new Headers({
      "Content-Type": file.blob.contentType,
      "Content-Disposition": `attachment; filename="${path.split("/").pop()}"`,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    });
    for (const name of ["content-length", "content-range", "accept-ranges"]) {
      const value = file.headers.get(name);
      if (value) headers.set(name, value);
    }
    return new Response(file.stream, {
      status: headers.has("content-range") ? 206 : 200,
      headers,
    });
  } catch (err) {
    console.error(`[uploads] download: ${String(err)}`);
    return NextResponse.json(
      { error: "The photo storage didn't answer. Try again." },
      { status: 502 },
    );
  }
}
