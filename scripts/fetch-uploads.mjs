/**
 * Downloads what was uploaded on /admin, for sorting.
 *
 *   node scripts/fetch-uploads.mjs <folder outside the repo> ["<link from the /admin page>"]
 *
 * Without a link the request needs the x-upload-key header, which the cloud environment adds (see
 * "Uploading job photos" in the README).
 *
 * Writes <folder>/<upload>/<file> and prints each upload's notes. Files already there at full size
 * are skipped, so it can be run again. Behind a proxy, set NODE_USE_ENV_PROXY=1.
 */
import { createWriteStream } from "node:fs";
import { mkdir, stat } from "node:fs/promises";
import path from "node:path";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";

const [folder, link = "https://www.alephpros.com/api/uploads"] =
  process.argv.slice(2);
if (!folder || folder.startsWith("http"))
  throw new Error("Usage: fetch-uploads.mjs <folder> [link]");

async function open(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
  return res;
}

const { uploads } = await (await open(link)).json();
for (const { batch, details, files } of uploads) {
  console.log(`\n${batch}  ${JSON.stringify(details)}`);
  const dir = path.join(folder, path.basename(batch));
  await mkdir(dir, { recursive: true });
  for (const f of files) {
    const to = path.join(dir, path.basename(f.path));
    const had = await stat(to).catch(() => null);
    if (had?.size !== f.size)
      await pipeline(
        Readable.fromWeb((await open(f.url)).body),
        createWriteStream(to),
      );
    console.log(`  ${to}  ${f.size}`);
  }
}
