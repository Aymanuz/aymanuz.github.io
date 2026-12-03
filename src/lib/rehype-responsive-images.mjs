// Turns <img src="/work/..."> in case-study Markdown into responsive WebP images
// using the manifest written by scripts/build-images.mjs.
import { readFileSync, existsSync } from "node:fs";
import { visit } from "unist-util-visit";

const MANIFEST = "src/data/images.json";

export default function rehypeResponsiveImages() {
  return (tree) => {
    if (!existsSync(MANIFEST)) return;
    const manifest = JSON.parse(readFileSync(MANIFEST, "utf8"));

    visit(tree, "element", (node) => {
      if (node.tagName !== "img" && node.tagName !== "video") return;
      const p = node.properties;

      // The old Hugo markup sizes media with max-w-[Npx] w-[90vw] classes.
      // Turn that into a --img-max variable the case-study CSS uses, and drop the classes.
      const classes = [].concat(p.className ?? []);
      const maxW = Number(classes.join(" ").match(/max-w-\[(\d+)px\]/)?.[1] ?? 1344);
      p.className = classes.filter((c) => !/^(max-w-|w-)\[/.test(c));
      p.style = `${p.style ? p.style + ";" : ""}--img-max:${maxW}px`;

      if (node.tagName === "video") {
        // Autoplay makes the browser fetch every video in full on page load (MBs before the cover shows).
        // Instead: fetch nothing up front; Base.astro starts each one as it nears the viewport.
        for (const k of ["autoPlay", "autoplay"]) {
          if (k in p) {
            delete p[k];
            p.dataAutoplay = "";
          }
        }
        p.preload = "none";
        delete p.autobuffer;
        delete p.autoBuffer;
        return;
      }
      const entry = manifest[p.src];
      if (!entry) return;
      const shown = Math.min(maxW, entry.width);

      p.srcSet = entry.variants.map((v) => `${v.src} ${v.w}w`).join(", ");
      p.sizes = `(min-width: ${Math.round(shown / 0.9)}px) ${shown}px, 90vw`;
      // Fallback for old browsers: a mid-size variant, never the original.
      p.src = (entry.variants.find((v) => v.w >= 1280) ?? entry.variants.at(-1)).src;
      p.width = entry.width;
      p.height = entry.height;
      p.loading ??= "lazy";
      p.decoding = "async";
    });
  };
}
