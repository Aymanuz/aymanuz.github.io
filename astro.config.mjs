import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import rehypeRaw from "rehype-raw";
import rehypeResponsiveImages from "./src/lib/rehype-responsive-images.mjs";

export default defineConfig({
  site: "https://amohey.com",
  // The dev toolbar sits where the floating nav dock is.
  devToolbar: { enabled: false },
  // Old Hugo pages that Google still lists.
  redirects: { "/contact": "/about/" },
  integrations: [react(), mdx(), sitemap()],
  // rehype-raw turns the inline HTML in case studies into real nodes so the image plugin can see it.
  markdown: { rehypePlugins: [rehypeRaw, rehypeResponsiveImages] },
  vite: { plugins: [tailwindcss()] },
});
