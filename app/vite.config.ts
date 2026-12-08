import fs from "node:fs";
import path from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// The site is served from the repo root (GitHub Pages). Every page is a small HTML file in `app/` that loads the one bundle:
//   index.html, work/index.html, apps/index.html, resume/index.html and projects/<name>.html.
// After Vite builds `dist/`:
// 1. Sync each built page to the same path at the repo root, and `dist/assets/index-*` -> `../assets/` (removing stale `../assets/index-*`),
//    so `cd app && npm run build` deterministically updates the repo root in one command.
// 2. Stage the rest of the root static site (`demos/`, `site/`, `fonts/`, `assets/`, the PDF, the redirect pages, etc.) into `dist/`,
//    so `node app/scripts/render-check.mjs` opens `dist/` as the complete site.
const PAGES = ["index.html", "work/index.html", "apps/index.html", "resume/index.html", "projects/openro.html", "projects/openbell.html", "projects/fleet.html", "projects/ergon.html"];

const stageAndPublishSite = (): Plugin => ({
  name: "stage-and-publish-site",
  apply: "build",
  closeBundle() {
    const root = path.resolve(import.meta.dirname, "..");
    const dist = path.resolve(import.meta.dirname, "dist");
    const rootAssets = path.join(root, "assets");
    const distAssets = path.join(dist, "assets");

    fs.mkdirSync(rootAssets, { recursive: true });
    for (const f of fs.readdirSync(rootAssets)) {
      if (/^index-[^/]+\.(js|css|map)$/.test(f)) {
        fs.rmSync(path.join(rootAssets, f), { force: true });
      }
    }
    for (const page of PAGES) {
      fs.mkdirSync(path.dirname(path.join(root, page)), { recursive: true });
      fs.copyFileSync(path.join(dist, page), path.join(root, page));
    }
    if (fs.existsSync(distAssets)) {
      for (const f of fs.readdirSync(distAssets)) {
        if (/^index-[^/]+$/.test(f)) {
          fs.copyFileSync(path.join(distAssets, f), path.join(rootAssets, f));
        }
      }
    }

    for (const name of fs.readdirSync(root)) {
      if (/^(app|\.git|node_modules)$/.test(name)) continue;
      fs.cpSync(path.join(root, name), path.join(dist, name), {
        recursive: true,
        // The built pages and the hashed bundle already sit in dist; the root copies of them are the same files.
        filter: (src) => {
          const rel = path.relative(root, src).replace(/\\/g, "/");
          return !PAGES.includes(rel) && !/^assets\/index-[^/]+$/.test(rel);
        },
      });
    }
  },
});

export default defineConfig({
  plugins: [react(), tailwindcss(), stageAndPublishSite()],
  build: { rollupOptions: { output: { entryFileNames: "assets/index-[hash].js", chunkFileNames: "assets/index-[hash].js", assetFileNames: "assets/index-[hash][extname]" }, input: Object.fromEntries(PAGES.map((p) => [p.replace(/\.html$/, "").replace(/\//g, "-"), path.resolve(import.meta.dirname, p)])) } },
  resolve: { alias: { "@": path.resolve(import.meta.dirname, "src") } },
  server: { fs: { allow: [path.resolve(import.meta.dirname, "..")] } },
});
