/**
 * Puts the AlephPros watermark on the company's own job photos.
 *
 *   node scripts/watermark.mjs
 *
 * Reads every photo in assets/photos/ (clean originals, never served) and writes the marked copy
 * to public/images/projects/ under the same name. Only photos of AlephPros jobs go through this:
 * stock photos (public/images/ideas/) are other people's work and must stay unmarked.
 */
import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const from = path.join(root, "assets/photos");
const to = path.join(root, "public/images/projects");
const fontfile = path.join(root, "assets/fonts/Mayak-Bold.ttf");
const MAX_SIDE = 1600;

/** Trims applied before marking, as [left, top, width, height] in the original's pixels. */
const CROPS = {
  // Drops the parked car's licence plate and a video app's mute button.
  "roofline.jpg": [0, 0, 1179, 634],
};

/** "ALEPHPROS" as white letters of the given pixel height and opacity. */
async function word(height, opacity) {
  const { data, info } = await sharp({
    text: {
      text: '<span foreground="white">ALEPHPROS</span>',
      font: "Mayak Bold",
      fontfile,
      rgba: true,
      dpi: 300,
    },
  })
    .resize({ height })
    .ensureAlpha()
    .png()
    .toBuffer({ resolveWithObject: true });
  const faded = await sharp(data)
    .linear([1, 1, 1, opacity], [0, 0, 0, 0])
    .png()
    .toBuffer();
  return { data: faded, width: info.width, height: info.height };
}

async function mark(file) {
  let img = sharp(path.join(from, file)).rotate();
  const crop = CROPS[file];
  if (crop) {
    const [left, top, width, height] = crop;
    img = img.extract({ left, top, width, height });
  }
  const { data, info } = await img
    .resize({
      width: MAX_SIDE,
      height: MAX_SIDE,
      fit: "inside",
      withoutEnlargement: true,
    })
    .toBuffer({ resolveWithObject: true });

  const short = Math.min(info.width, info.height);
  // Repeated across the whole photo, so cropping can't remove it.
  const small = await word(Math.round(short * 0.03), 0.2);
  const tile = await sharp({
    create: {
      width: Math.round(small.width * 1.7),
      height: Math.round(small.height * 9),
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite([{ input: small.data, gravity: "centre" }])
    .png()
    .toBuffer();
  const diagonal = Math.ceil(Math.hypot(info.width, info.height));
  const sheet = await sharp({
    create: {
      width: diagonal,
      height: diagonal,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite([{ input: tile, tile: true }])
    .png()
    .toBuffer();
  const slanted = await sharp(sheet)
    .rotate(-24, { background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer({ resolveWithObject: true });
  const pattern = await sharp(slanted.data)
    .extract({
      left: Math.floor((slanted.info.width - info.width) / 2),
      top: Math.floor((slanted.info.height - info.height) / 2),
      width: info.width,
      height: info.height,
    })
    .png()
    .toBuffer();
  // One clear mark in the corner.
  const big = await word(Math.round(short * 0.04), 0.85);
  const gap = Math.round(short * 0.035);

  await sharp(data)
    .composite([
      { input: pattern },
      {
        input: big.data,
        left: info.width - big.width - gap,
        top: info.height - big.height - gap,
      },
    ])
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(path.join(to, file));
  console.log(`${file}  ${info.width}×${info.height}`);
}

await mkdir(to, { recursive: true });
for (const f of (await readdir(from)).sort())
  if (/\.(jpe?g|png|webp)$/i.test(f)) await mark(f);
