// copy-guard.mjs: CI and the build fail if the owner-approved copy is rewritten or banned content comes back.
// Sync jobs may update links. They may not rewrite prose, add descriptions, feature lists, version pins or counts, or bring back
// removed projects. See COPY-RULES.md.
//   node scripts/copy-guard.mjs               run the checks
//   node scripts/copy-guard.mjs --print-hash  print the hash of the frozen copy (only Cayleb updates FROZEN_SHA256)
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = path.resolve(import.meta.dirname, "..");
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");
const exists = (f) => fs.existsSync(path.join(root, f));
const fail = [];
const c = await import(pathToFileURL(path.join(root, "src/content.mjs")).href);

// 1. The frozen copy (name, tagline, experience, education, demo names and labels) must match the approved hash.
const FROZEN_SHA256 = "f207525d4a2001c94d73b9bfa78f3fa34e4b80eef0f687409daa13dae61f76a8";
const frozen = JSON.stringify([c.identity, c.experience, c.education, c.demos.map((d) => [d.name, d.label]), c.pdfProjects.map((p) => [p.name, p.line])]);
const hash = crypto.createHash("sha256").update(frozen).digest("hex");
if (process.argv.includes("--print-hash")) { console.log(hash); process.exit(0); }
if (hash !== FROZEN_SHA256) fail.push("src/content.mjs: the frozen copy changed (sha256 " + hash + "). Only Cayleb changes this text.");

// 2. Names and topics that must never appear on a public page. Written with character classes so they are not plain text here.
const banned = /\b(Op[e]n-?B[e]ll|Op[e]n-?K[a]l|K[a]lshi|S[o]phos|d[o]tz|Asm[o]deus|Industry A[I] Suite|prediction[ -]market|trading (bot|terminal|research))\b/i;
const publicFiles = ["README.md", "AGENTS.md", "COPY-RULES.md", "index.html", "resume.html", "fleet-demo/index.html", "src/content.mjs", "scripts/build.mjs"];
for (const f of publicFiles) {
  if (!exists(f)) continue;
  const hit = read(f).match(banned);
  if (hit) fail.push(f + ': "' + hit[0] + '" must not appear (removed by the owner).');
}
for (const g of ["projects", "demos", "app", "lab", "site", "assets/video", "assets/projects"]) {
  if (exists(g)) fail.push(g + "/ was removed by the owner and must not come back.");
}

// 3. The page is a name, one or two sentences, demos, and contact. Nothing else.
const idx = read("index.html");
const sentences = (c.identity.role.match(/[.!?](\s|$)/g) || []).length;
if (sentences < 1 || sentences > 2) fail.push("identity.role must be one or two sentences (found " + sentences + ").");
if ((idx.match(/<p[ >]/g) || []).length !== 1 + c.demos.length) fail.push("index.html: only the tagline and one short label per demo are allowed as text (no paragraphs).");
if (/<(ul|ol)\b/.test(idx.replace(/<footer[^>]*>[\s\S]*<\/footer>/, ""))) fail.push("index.html: no lists outside the contact footer.");
for (const d of c.demos) {
  if (d.label.length > 48) fail.push("demos: the label for " + d.name + " must be 48 characters or fewer.");
  if (d.kind === "card") {
    if (!/^https:\/\/github\.com\/cayleb-james\d*\//.test(d.repo || "")) fail.push("demos: " + d.name + " must link to one of Cayleb's repositories.");
  } else {
    if (!/^https:\/\/cayleb-james\d*\.github\.io\//.test(d.demo || "")) fail.push("demos: " + d.name + " must point at a public demo on this domain.");
    if (d.local && !exists("fleet-demo/index.html")) fail.push("demos: " + d.name + " is hosted from this repository but fleet-demo/index.html is missing.");
  }
}
if (JSON.stringify(c.demos.map((d) => d.name)) !== JSON.stringify(["Ergon", "Fleet", "OpenRow"])) fail.push("demos must be exactly Ergon, Fleet and OpenRow, in that order (Cayleb decides which projects are featured).");
if (JSON.stringify(c.pdfProjects.map((p) => p.name)) !== JSON.stringify(["Ergon", "Fleet", "OpenRow"])) fail.push("pdfProjects must be exactly Ergon, Fleet and OpenRow.");
if (exists("fleet-demo/index.html")) {
  const demo = read("fleet-demo/index.html");
  if (Buffer.byteLength(demo) > 60 * 1024) fail.push("fleet-demo/index.html is over its 60 KB budget.");
  for (const u of demo.match(/(?:src|href)="https?:\/\/[^"]+"/g) || []) {
    if (!/^(?:src|href)="https:\/\/github\.com\/cayleb-james\d*\/fleet[/"]/.test(u)) fail.push("fleet-demo/index.html: unexpected external resource " + u);
  }
  if (/\b(?:fetch|XMLHttpRequest|WebSocket|localStorage|sendBeacon)\b/.test(demo)) fail.push("fleet-demo/index.html: the demo must be self-contained (no network or storage calls).");
}

// 3b. Fast and self-contained: the page plus its three font files stays under 100 KB (the demo iframe is excluded), and no third-party hosts load.
const fontFiles = [...idx.matchAll(/\/fonts\/[\w.-]+\.woff2/g)].map((m) => m[0]);
const weight = Buffer.byteLength(idx) + [...new Set(fontFiles)].reduce((n, f) => n + (exists(f.slice(1)) ? fs.statSync(path.join(root, f.slice(1))).size : 1e9), 0);
if (weight > 100 * 1024) fail.push("index.html plus fonts weigh " + weight + " bytes; the budget is 102400.");
if (!fontFiles.length) fail.push("index.html: self-hosted fonts are missing.");
for (const u of idx.match(/(?:src|href)="https?:\/\/[^"]+"/g) || []) {
  if (!/^(?:src|href)="https:\/\/(?:cayleb-james\d*\.github\.io|github\.com\/cayleb-james\d*)[/"]/.test(u)) fail.push("index.html: unexpected external resource " + u);
}

// 4. No version pins or counts in public prose; releases are linked, not quoted.
for (const f of ["README.md", "index.html", "resume.html", "src/content.mjs"]) {
  const s = read(f);
  const v = s.match(/\bv\d+\.\d+\.\d+\b/);
  if (v) fail.push(f + ': version pin "' + v[0] + '" is not allowed.');
  const t = s.match(/\b\d[\d,]*\+?\s+(verified\s+)?(tests|checks|commits|contributions)\b/i);
  if (t) fail.push(f + ': count "' + t[0] + '" is not allowed (it cannot be verified from the page).');
}

// 5. Share tags, and an indexable résumé page.
for (const f of ["index.html", "resume.html"]) {
  const s = read(f);
  for (const tag of ['rel="canonical"', 'property="og:title"', 'property="og:image"', 'name="twitter:card"'])
    if (!s.includes(tag)) fail.push(f + ": missing " + tag + ".");
  if (/noindex/.test(s)) fail.push(f + " must be indexable (no noindex).");
}

// 6. index.html and resume.html are generated from src/content.mjs and must be current. Rebuild the PDF with scripts/make-assets.mjs.
const { outOfDate } = await import(pathToFileURL(path.join(root, "scripts/build.mjs")).href);
for (const f of outOfDate()) fail.push(f + " is out of date. Run: node scripts/build.mjs (then node scripts/make-assets.mjs).");

if (fail.length) {
  console.error("copy-guard FAILED. Read COPY-RULES.md before changing site copy.\n- " + fail.join("\n- "));
  process.exit(1);
}
console.log("copy-guard ok");
