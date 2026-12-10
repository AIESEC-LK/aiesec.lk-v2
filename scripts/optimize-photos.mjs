// Converts source photos into responsive WebP files under public/photos.
//
//   node scripts/optimize-photos.mjs <source-dir>
//
// Each <name>.jpg in the source dir becomes public/photos/<name>-{640,1280,2000}.webp.
// Widths larger than the source are skipped. Prints the source dimensions so they
// can be recorded in constants/photos.ts.
import { readdir, mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const WIDTHS = [640, 1280, 2000];
const src = process.argv[2];
if (!src) {
  console.error("usage: node scripts/optimize-photos.mjs <source-dir>");
  process.exit(1);
}

const out = path.resolve("public/photos");
await mkdir(out, { recursive: true });

for (const file of (await readdir(src)).filter((f) => /\.(jpe?g|png)$/i.test(f))) {
  const name = path.parse(file).name;
  const image = sharp(path.join(src, file)).rotate();
  const { width, height } = await image.metadata();
  for (const w of WIDTHS.filter((w) => w <= width)) {
    await image
      .clone()
      .resize({ width: w })
      .webp({ quality: w > 1280 ? 72 : 76, effort: 6 })
      .toFile(path.join(out, `${name}-${w}.webp`));
  }
  console.log(`${name}\t${width}x${height}`);
}
