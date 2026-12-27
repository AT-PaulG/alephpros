/**
 * Prepares one of the company's own job videos for the /projects feed.
 *
 *   node scripts/clip.mjs <video file> <name> [--from 0] [--to 20] [--poster 5] [--crop 720x900]
 *
 * Writes public/videos/<name>.mp4 (small, silent, wordmark in the corner) and a still at
 * assets/photos/<name>.jpg. Then run `node scripts/watermark.mjs` for the still, and add an entry
 * with `video` to `work` in data/gallery.ts; add `about` too and the video gets its own page. Needs
 * ffmpeg and ffprobe.
 *
 * Also records the video's length and publish date in data/videos.json, which Google is given.
 * Re-cutting a video keeps its first date. Commit that file with the video.
 *
 * The sound is removed on purpose: music licensed inside Instagram or Facebook isn't licensed here.
 * --crop keeps that size from the top left. --poster is a time in the original video.
 */
import { execFileSync } from "node:child_process";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { parseArgs } from "node:util";
import { root, word } from "./wordmark.mjs";

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    from: { type: "string", default: "0" },
    to: { type: "string" },
    poster: { type: "string" },
    crop: { type: "string" },
  },
});
const [input, name] = positionals;
if (!input || !name) throw new Error("Usage: clip.mjs <video file> <name>");

const crop = values.crop ? `crop=${values.crop.replace("x", ":")}:0:0,` : "";
const ffmpeg = (...args) =>
  execFileSync("ffmpeg", ["-v", "error", "-y", ...args], { stdio: "inherit" });

await mkdir(path.join(root, "public/videos"), { recursive: true });
const tmp = await mkdtemp(path.join(tmpdir(), "clip-"));
const logo = path.join(tmp, "word.png");
await writeFile(logo, (await word(24, 0.85)).data);

ffmpeg(
  ...["-ss", values.from],
  ...(values.to ? ["-to", values.to] : []),
  ...["-i", input, "-i", logo],
  "-filter_complex",
  `[0:v]${crop}scale='min(720,iw)':-2,fps=30[v];[v][1:v]overlay=W-w-24:H-h-24,format=yuv420p`,
  ...["-an", "-map_metadata", "-1", "-c:v", "libx264", "-crf", "27"],
  ...["-preset", "slow", "-movflags", "+faststart"],
  path.join(root, "public/videos", `${name}.mp4`),
);
ffmpeg(
  ...["-ss", values.poster ?? values.from, "-i", input, "-frames:v", "1"],
  ...["-vf", `${crop}scale='min(720,iw)':-2`, "-q:v", "2"],
  path.join(root, "assets/photos", `${name}.jpg`),
);
await rm(tmp, { recursive: true });

const infoFile = path.join(root, "data/videos.json");
const info = JSON.parse(await readFile(infoFile, "utf8"));
const key = `/videos/${name}.mp4`;
const seconds = execFileSync("ffprobe", [
  ...["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0"],
  path.join(root, "public", key),
]);
info[key] = {
  seconds: Math.round(Number(seconds) * 10) / 10,
  published: info[key]?.published ?? new Date().toISOString(),
};
const sorted = Object.fromEntries(
  Object.entries(info).sort(([a], [b]) => (a < b ? -1 : 1)),
);
await writeFile(infoFile, `${JSON.stringify(sorted, null, 2)}\n`);
