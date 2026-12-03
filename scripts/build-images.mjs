// Generates responsive WebP versions of the case-study images.
// Sources: media/work/<slug>/*.{png,jpg,jpeg}  (kept out of public/, so the full-size originals never ship)
// Output:  public/work/<slug>/<name>-<width>.webp + src/data/images.json (read by the rehype plugin)
// Runs before `dev` and `build`; unchanged images are skipped.
import { readdir, stat, mkdir, writeFile } from "node:fs/promises";
import { join, parse } from "node:path";
import sharp from "sharp";

const SRC = "media/work";
const OUT = "public/work";
// Images display up to 1300px wide; 2600 covers that on 2x screens.
const WIDTHS = [640, 960, 1280, 1600, 2000, 2600];
// WebP can't exceed 16383px on either side.
const WEBP_MAX = 16383;

const manifest = {};
let made = 0;

for (const slug of await readdir(SRC)) {
  const dir = join(SRC, slug);
  if (!(await stat(dir)).isDirectory()) continue;
  await mkdir(join(OUT, slug), { recursive: true });

  for (const file of await readdir(dir)) {
    if (!/\.(png|jpe?g)$/i.test(file)) continue;
    const input = join(dir, file);
    const srcMtime = (await stat(input)).mtimeMs;
    const { width, height } = await sharp(input).metadata();

    const maxW = Math.min(width, Math.floor((WEBP_MAX * width) / height));
    const widths = [...new Set([...WIDTHS.filter((w) => w < maxW), Math.min(maxW, WIDTHS.at(-1))])];

    const variants = [];
    for (const w of widths) {
      const name = `${parse(file).name}-${w}.webp`;
      const output = join(OUT, slug, name);
      const fresh = await stat(output).then((s) => s.mtimeMs >= srcMtime).catch(() => false);
      if (!fresh) {
        await sharp(input, { limitInputPixels: false })
          .resize({ width: w, withoutEnlargement: true })
          .webp({ quality: 86, effort: 5 })
          .toFile(output);
        made++;
      }
      variants.push({ src: `/work/${slug}/${name}`, w });
    }
    manifest[`/work/${slug}/${file}`] = { width, height, variants };
  }
}

await mkdir("src/data", { recursive: true });
await writeFile("src/data/images.json", JSON.stringify(manifest, null, 2));
console.log(`[images] ${Object.keys(manifest).length} images, ${made} variants generated`);
