// build.mjs: writes index.html and resume.html from src/content.mjs.
//   node scripts/build.mjs          rewrite both files
//   node scripts/build.mjs --check  exit 1 if either is out of date (copy-guard.mjs runs this)
// Zero dependencies. The PDF and the share card are made from these pages by scripts/make-assets.mjs.
// Design: editorial serif name over a grotesk, warm espresso with one dusty-lavender accent, hairlines, grain, and each project shown as
// a lit browser plate with a catalogue number. More projects slot in by adding entries to demos in src/content.mjs.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = path.resolve(import.meta.dirname, "..");
const c = await import(pathToFileURL(path.join(root, "src/content.mjs")).href);
const { SITE, identity, PDF, demos, pdfProjects, experience, education } = c;

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const TITLE = identity.name + ": AI systems and agentic infrastructure";
const [FIRST, ...REST] = identity.name.split(" ");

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
    '<meta name="theme-color" content="#1c130f">',
    '<link rel="icon" href="/favicon.svg" type="image/svg+xml">',
  ].join("\n") + (extra || "");

const FONTS = [
  '@font-face{font-family:"Instrument Serif";src:url(/fonts/instrument-serif-latin-400-normal.woff2) format("woff2");font-weight:400;font-style:normal;font-display:swap}',
  '@font-face{font-family:"Instrument Serif";src:url(/fonts/instrument-serif-latin-400-italic.woff2) format("woff2");font-weight:400;font-style:italic;font-display:swap}',
  '@font-face{font-family:Geist;src:url(/fonts/geist-latin-wght-normal.woff2) format("woff2");font-weight:100 900;font-display:swap}',
].join("\n");

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .55 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

const SITE_CSS = [
  ":root{color-scheme:dark;--bg:#1c130f;--ink:#f3e5d4;--mut:rgba(243,229,212,.6);--hair:rgba(214,182,150,.13);--hair2:rgba(214,182,150,.26);--acc:#bcaae9;--serif:'Instrument Serif','Iowan Old Style','Palatino Linotype',Georgia,serif;--sans:Geist,system-ui,-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;--pad:clamp(20px,4vw,56px);--ease:cubic-bezier(.2,.7,.2,1)}",
  "*{box-sizing:border-box}",
  "html{scroll-behavior:smooth;background:var(--bg);scroll-padding-top:24px}",
  "body{margin:0;color:var(--ink);font:400 16px/1.55 var(--sans);letter-spacing:-.011em;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility;overflow-x:hidden}",
  "body::before{content:'';position:fixed;inset:0;z-index:-2;background:radial-gradient(70rem 46rem at 84% 2%,rgba(184,116,72,.42),transparent 62%),radial-gradient(48rem 38rem at 4% 46%,rgba(140,88,58,.34),transparent 62%),radial-gradient(40rem 30rem at 90% 108%,rgba(188,170,233,.09),transparent 60%)}",
  "body::after{content:'';position:fixed;inset:0;z-index:-1;pointer-events:none;opacity:.075;mix-blend-mode:overlay;background-image:" + GRAIN + "}",
  "a{color:inherit;text-decoration:none}",
  "a:focus-visible{outline:1px solid var(--acc);outline-offset:6px;border-radius:4px}",
  "::selection{background:rgba(188,170,233,.35)}",
  ".wrap{max-width:1320px;margin:0 auto;padding:0 var(--pad)}",
  /* hero */
  ".hero{position:relative;min-height:100svh;display:flex;flex-direction:column;padding-top:28px;padding-bottom:clamp(40px,7vh,72px)}",
  ".hero::before{content:'';position:absolute;inset:0 var(--pad);background:repeating-linear-gradient(90deg,var(--hair) 0 1px,transparent 1px calc(100% / 6));background-position:-1px 0;-webkit-mask-image:linear-gradient(180deg,transparent,#000 30%,#000 70%,transparent);mask-image:linear-gradient(180deg,transparent,#000 30%,#000 70%,transparent);opacity:.7;pointer-events:none}",
  ".mark{position:relative;display:block;width:28px;height:28px;color:var(--acc)}",
  ".hero-main{position:relative;margin-top:auto;padding-top:14vh}",
  "h1{margin:0;font:400 clamp(58px,13.4vw,196px)/.88 var(--serif);letter-spacing:-.035em}",
  "h1 span{display:block}",
  "h1 em{display:block;white-space:nowrap;font-style:italic;color:var(--acc);letter-spacing:-.04em;margin-left:-.02em}",
  ".lede{margin:clamp(28px,4vw,48px) 0 0;max-width:34ch;color:var(--mut);font-size:clamp(19px,2.2vw,28px);line-height:1.32;letter-spacing:-.02em}",
  ".cue{display:inline-flex;align-items:center;gap:14px;margin-top:clamp(36px,6vh,64px);color:var(--mut);font-size:12px;letter-spacing:.16em;text-transform:uppercase}",
  ".cue i{display:block;width:56px;height:1px;background:linear-gradient(90deg,var(--acc),transparent);transform-origin:left;animation:cue 2.6s var(--ease) infinite}",
  /* projects */
  ".project{position:relative;padding-top:clamp(88px,15vw,208px)}",
  ".p-head{display:grid;grid-template-columns:minmax(64px,1fr) minmax(0,5fr) minmax(0,4fr);column-gap:24px;align-items:end;padding-top:22px;border-top:1px solid var(--hair2)}",
  ".idx{align-self:start;color:var(--acc);font-size:12px;letter-spacing:.18em;font-variant-numeric:tabular-nums}",
  "h2{margin:0;font:400 clamp(48px,8vw,116px)/.9 var(--serif);letter-spacing:-.03em}",
  ".p-meta{display:flex;flex-wrap:wrap;align-items:center;justify-content:flex-end;gap:10px 18px;padding-bottom:.9em}",
  ".label{margin:0;color:var(--mut);font-size:15px}",
  ".live{display:inline-flex;align-items:center;gap:8px;padding:5px 11px 5px 9px;border:1px solid var(--hair2);border-radius:99px;font-size:11px;letter-spacing:.14em;text-transform:uppercase;background:rgba(243,229,212,.03)}",
  ".live i{width:6px;height:6px;border-radius:50%;background:#bcaae9;box-shadow:0 0 0 0 rgba(188,170,233,.6);animation:pulse 2.4s ease-out infinite}",
  ".open{display:inline-flex;gap:8px;font-size:15px;border-bottom:1px solid var(--hair2);padding-bottom:2px;transition:border-color .3s,color .3s}",
  ".open span{display:inline-block;transition:transform .35s var(--ease)}",
  ".open:hover{border-color:var(--acc);color:var(--acc)}.open:hover span{transform:translate(2px,-2px)}",
  /* small card */
  ".project.small{padding-top:clamp(64px,9vw,120px)}",
  ".mini{display:grid;grid-template-columns:minmax(64px,1fr) minmax(0,5fr) minmax(0,4fr);column-gap:24px;align-items:center;padding:clamp(22px,3vw,36px);border:1px solid var(--hair2);border-radius:22px;background:linear-gradient(180deg,rgba(243,229,212,.045),rgba(243,229,212,.012));transition:border-color .4s,box-shadow .6s var(--ease),transform .5s var(--ease)}",
  ".mini:hover{border-color:rgba(188,170,233,.6);box-shadow:0 0 120px -30px rgba(188,170,233,.3);transform:translateY(-2px)}",
  ".mini h2{font-size:clamp(38px,5vw,64px)}",
  ".mini .p-meta{padding-bottom:0}",
  ".mini:hover .open{border-color:var(--acc);color:var(--acc)}.mini:hover .open span span,.mini:hover .open>span{transform:translate(2px,-2px)}",
  /* plate */
  ".device{position:relative;margin:clamp(32px,5vw,64px) 0 0;padding:1px;border-radius:22px;background:linear-gradient(180deg,rgba(243,229,212,.3),rgba(243,229,212,.05) 38%,rgba(243,229,212,.12));box-shadow:0 70px 140px -40px rgba(0,0,0,.95),0 0 160px -30px rgba(188,170,233,.28);transition:box-shadow .6s var(--ease),transform .6s var(--ease)}",
  ".device:hover{box-shadow:0 70px 140px -40px rgba(0,0,0,.95),0 0 200px -20px rgba(188,170,233,.4)}",
  ".frame{overflow:hidden;border-radius:21px;background:#261b15}",
  ".chrome{position:relative;display:flex;align-items:center;height:42px;padding:0 16px;border-bottom:1px solid var(--hair);background:linear-gradient(180deg,#30231b,#241912)}",
  ".dots{display:flex;gap:7px}.dots i{width:10px;height:10px;border-radius:50%;background:rgba(243,229,212,.14)}",
  ".url{position:absolute;left:50%;transform:translateX(-50%);max-width:56%;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;padding:5px 16px;border-radius:99px;background:rgba(243,229,212,.05);color:var(--mut);font-size:12px;letter-spacing:0}",
  ".screen{width:100%;aspect-ratio:16/10;max-height:80svh;min-height:520px;background:#efe7dc}",
  ".screen iframe{display:block;width:100%;height:100%;border:0}",
  /* contact */
  "footer.wrap{padding-top:clamp(120px,20vw,280px);padding-bottom:36px}",
  ".contact{border-top:1px solid var(--hair2);padding-top:22px}",
  ".kicker{display:block;color:var(--acc);font-size:12px;letter-spacing:.18em;text-transform:uppercase}",
  ".mail{display:inline-block;margin-top:clamp(20px,3vw,36px);font:400 clamp(30px,6.4vw,92px)/1.02 var(--serif);letter-spacing:-.03em;background:linear-gradient(var(--acc),var(--acc)) 0 100%/0 1px no-repeat;padding-bottom:.08em;transition:background-size .7s var(--ease),color .3s;word-break:break-word}",
  ".mail:hover{background-size:100% 1px;color:#fff}",
  ".links{display:flex;flex-wrap:wrap;gap:12px;margin:clamp(28px,4vw,52px) 0 0;padding:0;list-style:none}",
  ".links a{display:inline-flex;gap:10px;padding:13px 22px;border:1px solid var(--hair2);border-radius:99px;font-size:15px;background:rgba(243,229,212,.03);transition:border-color .3s,background .3s,transform .4s var(--ease)}",
  ".links a:hover{border-color:var(--acc);background:rgba(188,170,233,.08);transform:translateY(-2px)}",
  ".legal{display:flex;justify-content:space-between;gap:16px;margin-top:clamp(72px,12vw,160px);padding-top:20px;border-top:1px solid var(--hair);color:var(--mut);font-size:13px}",
  ".legal a:hover{color:var(--ink)}",
  /* motion */
  "@keyframes rise{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:none}}",
  "@keyframes cue{0%{transform:scaleX(0)}55%{transform:scaleX(1)}100%{transform:scaleX(1);opacity:0}}",
  "@keyframes pulse{70%{box-shadow:0 0 0 7px rgba(188,170,233,0)}100%{box-shadow:0 0 0 0 rgba(188,170,233,0)}}",
  ".mark,h1 span,h1 em,.lede,.cue{animation:rise 1.1s var(--ease) both}",
  "h1 span{animation-delay:.08s}h1 em{animation-delay:.18s}.lede{animation-delay:.32s}.cue{animation-delay:.5s}",
  ".js .reveal{opacity:0;transform:translateY(34px) scale(.985);transition:opacity 1s var(--ease),transform 1.1s var(--ease)}",
  ".js .reveal.in{opacity:1;transform:none}",
  ".js .reveal.d1{transition-delay:.12s}",
  "@media (max-width:760px){",
  ".p-head,.mini{grid-template-columns:1fr;row-gap:14px}.p-meta{justify-content:flex-start;padding-bottom:0}",
  ".hero::before{background:repeating-linear-gradient(90deg,var(--hair) 0 1px,transparent 1px calc(100% / 3))}",
  "body::before{opacity:.62}.device{border-radius:18px}.frame{border-radius:17px}.chrome{height:36px;padding:0 12px}.url{font-size:11px;padding:4px 12px;max-width:62%}",
  ".screen{aspect-ratio:auto;height:76svh;min-height:480px}",
  "h1{font-size:min(18.4vw,84px)}.legal{font-size:12px}",
  "}",
  "@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}*,*::before,*::after{animation:none!important;transition:none!important}.js .reveal{opacity:1;transform:none}}",
].join("\n");

const MARK =
  '<svg class="mark" viewBox="0 0 28 28" fill="none" aria-hidden="true"><circle cx="14" cy="14" r="11.5" stroke="currentColor" stroke-width="1"/><circle cx="14" cy="14" r="4.2" stroke="currentColor" stroke-width="1"/><circle cx="22.2" cy="7.2" r="1.7" fill="currentColor"/></svg>';

const SCRIPT =
  "(function(){var e=document.querySelectorAll('.reveal');if(!('IntersectionObserver' in window)){e.forEach(function(n){n.classList.add('in')});return}var o=new IntersectionObserver(function(l){l.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');o.unobserve(x.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});e.forEach(function(n){o.observe(n)})})();";

export function indexPage() {
  const first = demos[0] ? demos[0].name : "";
  const sections = demos
    .map((d, i) => {
      const num = String(i + 1).padStart(2, "0");
      const id = esc(d.name.toLowerCase());
      if (d.kind === "card") {
        return (
          '<section class="project small" id="' + id + '">\n<div class="wrap">\n' +
          '<a class="mini reveal" href="' + esc(d.repo) + '">\n<span class="idx">' + num + "</span>\n<h2>" + esc(d.name) + "</h2>\n" +
          '<div class="p-meta"><p class="label">' + esc(d.label) + '</p><span class="open">Repository <span>↗</span></span></div>\n</a>\n</div>\n</section>'
        );
      }
      const host = d.demo.replace(/^https?:\/\//, "").replace(/\/$/, "");
      const src = d.local ? d.demo.replace(SITE, "") : d.demo;
      return (
        '<section class="project" id="' + id + '">\n<div class="wrap">\n' +
        '<div class="p-head reveal">\n<span class="idx">' + num + "</span>\n<h2>" + esc(d.name) + "</h2>\n" +
        '<div class="p-meta"><p class="label">' + esc(d.label) + '</p><span class="live"><i></i>Live</span>' +
        '<a class="open" href="' + esc(d.demo) + '">Open <span>↗</span></a></div>\n</div>\n' +
        '<figure class="device reveal d1" style="margin-inline:0">\n<div class="frame">\n' +
        '<div class="chrome"><span class="dots"><i></i><i></i><i></i></span><span class="url">' + esc(host) + "</span></div>\n" +
        '<div class="screen"><iframe src="' + esc(src) + '" title="' + esc(d.name) + ' demo" loading="lazy" allow="clipboard-write"></iframe></div>\n' +
        "</div>\n</figure>\n</div>\n</section>"
      );
    })
    .join("\n");
  return [
    "<!doctype html>",
    '<html lang="en">',
    "<head>",
    head(TITLE, SITE + "/", '\n<link rel="preload" href="/fonts/instrument-serif-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>\n<link rel="preload" href="/fonts/geist-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>'),
    "<script>document.documentElement.className='js'<\/script>",
    "<style>" + FONTS + "\n" + SITE_CSS + "</style>",
    "</head>",
    '<body id="top">',
    '<header class="hero wrap">',
    MARK,
    '<div class="hero-main">',
    '<h1><span>' + esc(FIRST) + "</span><em>" + esc(REST.join(" ")) + "</em></h1>",
    '<p class="lede">' + esc(identity.role) + "</p>",
    first ? '<a class="cue" href="#' + esc(first.toLowerCase()) + '"><span>Scroll</span><i></i></a>' : "",
    "</div>",
    "</header>",
    "<main>",
    sections,
    "</main>",
    '<footer class="wrap" id="contact">',
    '<div class="contact reveal">',
    '<span class="kicker">Contact</span>',
    '<a class="mail" href="mailto:' + esc(identity.email) + '">' + esc(identity.email) + "</a>",
    "<ul class=\"links\">",
    '<li><a href="' + esc(identity.github.href) + '">GitHub <span>↗</span></a></li>',
    '<li><a href="' + esc(PDF.href) + '">Résumé (PDF) <span>↗</span></a></li>',
    "</ul>",
    "</div>",
    '<div class="legal"><span>© ' + new Date().getFullYear() + " " + esc(identity.name) + '</span><a href="#top">Back to top ↑</a></div>',
    "</footer>",
    "<script>" + SCRIPT + "<\/script>",
    "</body>",
    "</html>",
    "",
  ].join("\n");
}

const RESUME_CSS = [
  FONTS,
  ":root{color-scheme:light dark;--acc:#6a55b0}",
  "body{margin:0;font:400 15px/1.5 Geist,system-ui,-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;letter-spacing:-.01em}",
  "main{max-width:760px;margin:0 auto;padding:32px 20px 48px}",
  "h1{font:400 40px/1 'Instrument Serif','Iowan Old Style',Georgia,serif;letter-spacing:-.025em;margin:0 0 6px}",
  "h2{font-size:13px;font-weight:600;letter-spacing:0;margin:22px 0 6px;padding-bottom:4px;border-bottom:1px solid var(--acc);color:var(--acc)}",
  "p{margin:3px 0}ul{margin:4px 0;padding-left:18px}li{margin:3px 0}.date{opacity:.7}",
  "nav{display:flex;gap:16px;margin:0 0 14px;font-size:14px}",
  "@media (prefers-color-scheme:dark){:root{--acc:#bcaae9}}",
  "@media print{:root{color-scheme:light;--acc:#5f4aa6}body{font-size:12px;line-height:1.5}main{max-width:none;padding:0}h1{font-size:38px}h2{font-size:11.5px;margin-top:18px}nav{display:none}a{color:inherit;text-decoration:none}}",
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
    "<section><h2>Projects</h2><ul>" + pdfProjects.map((p) => "<li>" + link(p.href, p.name) + " · " + esc(p.href.replace("https://", "")) + (p.line ? ". " + esc(p.line) : "") + "</li>").join("") + "</ul></section>",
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
