// build.mjs: writes index.html and resume.html from src/content.mjs.
//   node scripts/build.mjs          rewrite both files
//   node scripts/build.mjs --check  exit 1 if either is out of date (copy-guard.mjs runs this)
// Zero dependencies. The PDF and the share card are made from these pages by scripts/make-assets.mjs.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = path.resolve(import.meta.dirname, "..");
const c = await import(pathToFileURL(path.join(root, "src/content.mjs")).href);
const { SITE, identity, PDF, demos, pdfProjects, experience, education } = c;

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const TITLE = identity.name + ": Ergon, an AI work agent";

const head = (title, url, extra) =>
  [
    '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    "<title>" + esc(title) + "</title>",
    '<meta name="description" content="' + esc(identity.name + ". " + identity.role) + '">',
    '<link rel="canonical" href="' + url + '">',
    '<meta property="og:type" content="website">',
    '<meta property="og:site_name" content="' + esc(identity.name) + '">',
    '<meta property="og:title" content="' + esc(title) + '">',
    '<meta property="og:description" content="' + esc(identity.role) + '">',
    '<meta property="og:url" content="' + url + '">',
    '<meta property="og:image" content="' + SITE + '/assets/og/card.png">',
    '<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">',
    '<meta name="twitter:card" content="summary_large_image">',
    '<meta name="color-scheme" content="dark">',
    '<meta name="theme-color" content="#0a0a0b">',
    '<link rel="icon" href="/favicon.svg" type="image/svg+xml">',
  ].join("\n") + (extra || "");

const SITE_CSS = [
  ":root{color-scheme:dark;--bg:#0a0a0b;--fg:#f2f2f3;--mut:#8d9099;--line:#212227}",
  "html{scroll-behavior:smooth;background:var(--bg)}",
  "*{box-sizing:border-box}",
  'body{margin:0;background:var(--bg);color:var(--fg);font:400 17px/1.6 system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased}',
  "a{color:inherit;text-decoration-color:var(--mut);text-underline-offset:4px}a:hover{text-decoration-color:var(--fg)}",
  "header,footer{max-width:1240px;margin:0 auto;padding:0 24px}",
  "header{min-height:84vh;display:flex;flex-direction:column;justify-content:center}",
  "h1{margin:0;font-weight:600;font-size:clamp(40px,8vw,96px);line-height:1;letter-spacing:-.035em}",
  ".lede{margin:32px 0 0;max-width:30ch;color:var(--mut);font-size:clamp(20px,2.6vw,30px);line-height:1.35;letter-spacing:-.01em}",
  ".cue{margin-top:56px;color:var(--mut);font-size:14px;text-decoration:none}",
  ".demo{max-width:1240px;margin:0 auto;padding:14vh 24px 0}",
  ".demo h2{margin:0;font-weight:600;font-size:clamp(30px,4.4vw,52px);letter-spacing:-.025em;line-height:1.05}",
  ".label{margin:10px 0 28px;color:var(--mut)}",
  ".frame{aspect-ratio:16/10;min-height:420px;overflow:hidden;border:1px solid var(--line);border-radius:18px;background:#111216;box-shadow:0 40px 120px -40px #000}",
  ".frame iframe{display:block;width:100%;height:100%;border:0}",
  ".full{display:inline-block;margin-top:16px;color:var(--mut);font-size:14px}",
  "footer{padding-top:22vh;padding-bottom:12vh}",
  "footer ul{margin:0;padding:0;list-style:none;display:flex;flex-wrap:wrap;gap:12px 36px;font-size:clamp(18px,2vw,22px)}",
  "@media (max-width:700px){.frame{aspect-ratio:auto;height:78vh;min-height:0}}",
  "@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}",
  "@keyframes rise{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}",
  "@supports (animation-timeline:view()){.demo{animation:rise linear both;animation-timeline:view();animation-range:entry 0% entry 35%}}",
].join("\n");

export function indexPage() {
  const first = demos[0] ? demos[0].name : "";
  const sections = demos
    .map((d) =>
      '<section class="demo" id="' + esc(d.name.toLowerCase()) + '">\n<h2>' + esc(d.name) + '</h2>\n<p class="label">' + esc(d.label) + "</p>\n" +
      '<div class="frame"><iframe src="' + esc(d.demo) + '" title="' + esc(d.name) + ' demo" loading="lazy" allow="clipboard-write"></iframe></div>\n' +
      '<a class="full" href="' + esc(d.demo) + '">Open full screen ↗</a>\n</section>',
    )
    .join("\n");
  return [
    "<!doctype html>",
    '<html lang="en">',
    "<head>",
    head(TITLE, SITE + "/"),
    "<style>" + SITE_CSS + "</style>",
    "</head>",
    "<body>",
    "<header>",
    "<h1>" + esc(identity.name) + "</h1>",
    '<p class="lede">' + esc(identity.role) + "</p>",
    first ? '<a class="cue" href="#' + esc(first.toLowerCase()) + '">Scroll ↓</a>' : "",
    "</header>",
    "<main>",
    sections,
    "</main>",
    "<footer>",
    "<ul>",
    '<li><a href="mailto:' + esc(identity.email) + '">' + esc(identity.email) + "</a></li>",
    '<li><a href="' + esc(identity.github.href) + '">GitHub</a></li>',
    '<li><a href="' + esc(PDF.href) + '">Résumé (PDF)</a></li>',
    "</ul>",
    "</footer>",
    "</body>",
    "</html>",
    "",
  ].join("\n");
}

const RESUME_CSS = [
  ":root{color-scheme:light dark}",
  'body{margin:0;font:15px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif}',
  "main{max-width:760px;margin:0 auto;padding:32px 20px 48px}",
  "h1{font-size:28px;margin:0 0 2px}h2{font-size:16px;margin:20px 0 6px;padding-bottom:3px;border-bottom:1px solid #8884}",
  "p{margin:3px 0}ul{margin:4px 0;padding-left:20px}li{margin:2px 0}.date{opacity:.75}",
  "nav{display:flex;gap:16px;margin:0 0 14px;font-size:14px}",
  "@media print{:root{color-scheme:light}body{font-size:11.5px;line-height:1.4}main{max-width:none;padding:0}h1{font-size:22px}h2{font-size:12.5px;margin-top:12px}nav{display:none}a{color:inherit;text-decoration:none}}",
].join("\n");

export function resumePage() {
  const link = (h, t) => '<a href="' + esc(h) + '">' + esc(t) + "</a>";
  return [
    "<!doctype html>",
    '<html lang="en">',
    "<head>",
    head(identity.name + ": résumé", SITE + "/resume.html"),
    "<style>" + RESUME_CSS + "</style>",
    "</head>",
    "<body>",
    "<main>",
    '<nav><a href="/">Home</a><a href="' + esc(PDF.href) + '" download>Download PDF</a></nav>',
    "<header>",
    "<h1>" + esc(identity.name) + "</h1>",
    "<p>" + esc(identity.role) + "</p>",
    "<p>" + [esc(identity.location), link("mailto:" + identity.email, identity.email), link(identity.github.href, identity.github.label), link(SITE + "/", "cayleb-james2008.github.io")].join(" · ") + "</p>",
    "</header>",
    "<section><h2>Projects</h2><ul>" + pdfProjects.map((p) => "<li>" + link(p.href, p.name) + " · " + esc(p.href.replace("https://", "")) + "</li>").join("") + "</ul></section>",
    "<section><h2>Experience</h2><ul>" +
      experience.map((e) => "<li><strong>" + esc(e.org) + '</strong> <span class="date">' + esc(e.date) + "</span>. " + esc(e.line) + "</li>").join("") +
      "</ul></section>",
    "<section><h2>Education</h2><p><strong>" + esc(education.school) + '</strong> <span class="date">' + esc(education.date) + "</span></p><p>" + esc(education.detail) + "</p></section>",
    "</main>",
    "</body>",
    "</html>",
    "",
  ].join("\n");
}

const files = { "index.html": indexPage, "resume.html": resumePage };
export function outOfDate() {
  return Object.keys(files).filter((f) => !fs.existsSync(path.join(root, f)) || fs.readFileSync(path.join(root, f), "utf8") !== files[f]());
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (process.argv.includes("--check")) {
    const bad = outOfDate();
    if (bad.length) { console.error("build: out of date: " + bad.join(", ") + ". Run: node scripts/build.mjs"); process.exit(1); }
    console.log("build ok");
  } else {
    for (const f of Object.keys(files)) fs.writeFileSync(path.join(root, f), files[f]());
    console.log("build: wrote " + Object.keys(files).join(", "));
  }
}
