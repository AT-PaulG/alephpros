import { issueSignedToken } from "@vercel/blob";
import { handleUploadPresigned } from "@vercel/blob/client";
import { type NextRequest, NextResponse } from "next/server";
import { ALLOWED_TYPES, MAX_FILE_BYTES, UPLOAD_PATH } from "@/data/admin";
import { signedIn } from "@/lib/uploads";

/**
 * Lets the signed-in browser send one file straight to the Blob store (Vercel functions can't take
 * files over 4.5 MB). The permission is for that one path, type and size, for two hours.
 */
export async function POST(req: NextRequest) {
  if (!signedIn(req))
    return NextResponse.json({ error: "Sign in first." }, { status: 401 });
  try {
    const answer = await handleUploadPresigned({
      body: await req.json(),
      request: req,
      // The helper insists on a key, but only uses it for completion callbacks, which we don't ask for.
      webhookPublicKey: process.env.BLOB_WEBHOOK_PUBLIC_KEY || "not-used",
      getSignedToken: async (pathname) => {
        if (!UPLOAD_PATH.test(pathname)) throw new Error("Unexpected path");
        const limits = {
          allowedContentTypes: ALLOWED_TYPES,
          maximumSizeInBytes: MAX_FILE_BYTES,
          validUntil: Date.now() + 2 * 60 * 60 * 1000,
        };
        return {
          token: await issueSignedToken({
            pathname,
            operations: ["put"],
            ...limits,
          }),
          // A retry replaces the same file instead of failing or adding a copy.
          urlOptions: { ...limits, allowOverwrite: true },
        };
      },
    });
    return NextResponse.json(answer);
  } catch (err) {
    console.error(`[uploads] permission: ${String(err)}`);
    return NextResponse.json(
      { error: "This file can't be uploaded." },
      { status: 400 },
    );
  }
}
