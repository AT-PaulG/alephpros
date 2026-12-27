import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

export const root = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);
const fontfile = path.join(root, "assets/fonts/Mayak-Bold.ttf");

/** "ALEPHPROS" as white letters of the given pixel height and opacity, as a transparent PNG. */
export async function word(height, opacity) {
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
