// make-assets.mjs: prints resume.html to the PDF and renders the 1200x630 share card, using headless Chrome over the DevTools protocol.
//   node scripts/make-assets.mjs     needs Chrome or Chromium ($CHROME_PATH, /usr/bin/google-chrome, /usr/bin/chromium) and Node 22+. No npm packages.
// Run scripts/build.mjs first so resume.html matches src/content.mjs.
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import http from "node:http";
import { pathToFileURL } from "node:url";

const root = path.resolve(import.meta.dirname, "..");
const { identity } = await import(pathToFileURL(path.join(root, "src/content.mjs")).href);
const chromePath = [process.env.CHROME_PATH, "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser"].find((p) => p && fs.existsSync(p));
if (!chromePath) { console.error("make-assets: no Chrome or Chromium found. Set CHROME_PATH."); process.exit(1); }
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "assets-"));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const server = http.createServer((req, res) => {
  const f = path.join(root, decodeURIComponent(req.url.split("?")[0]));
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404).end(); return; }
  res.writeHead(200, { "content-type": f.endsWith(".woff2") ? "font/woff2" : f.endsWith(".html") ? "text/html; charset=utf-8" : "application/octet-stream" });
  res.end(fs.readFileSync(f));
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const base = "http://127.0.0.1:" + server.address().port;
const font = (n) => fs.readFileSync(path.join(root, "fonts", n)).toString("base64");

const chrome = spawn(chromePath, ["--headless=new", "--no-sandbox", "--disable-gpu", "--remote-debugging-port=0", "--user-data-dir=" + path.join(tmp, "profile"), "about:blank"], { stdio: "ignore" });
try {
  const portFile = path.join(tmp, "profile", "DevToolsActivePort");
  for (let i = 0; i < 100 && !fs.existsSync(portFile); i++) await sleep(100);
  const port = fs.readFileSync(portFile, "utf8").split("\n")[0];
  const targets = await (await fetch("http://127.0.0.1:" + port + "/json/list")).json();
  const ws = new WebSocket(targets.find((t) => t.type === "page").webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0;
  const pending = new Map();
  const waiters = [];
  ws.onmessage = (m) => {
    const d = JSON.parse(m.data);
    if (d.id && pending.has(d.id)) { const p = pending.get(d.id); pending.delete(d.id); d.error ? p.rej(new Error(JSON.stringify(d.error))) : p.res(d.result); }
    else if (d.method) for (const w of waiters.splice(0)) w(d);
  };
  const send = (method, params = {}) => new Promise((res, rej) => { const n = ++id; pending.set(n, { res, rej }); ws.send(JSON.stringify({ id: n, method, params })); });
  const loaded = () => new Promise((res) => { const f = (d) => (d.method === "Page.loadEventFired" ? res() : waiters.push(f)); waiters.push(f); });
  await send("Page.enable");
  const open = async (url) => { const l = loaded(); await send("Page.navigate", { url }); await l; await sleep(300); };

  await open(base + "/resume.html");
  await send("Runtime.evaluate", { expression: "document.fonts.ready.then(() => 1)", awaitPromise: true });
  const pdf = await send("Page.printToPDF", { printBackground: true, preferCSSPageSize: false, paperWidth: 8.5, paperHeight: 11, marginTop: 0.5, marginBottom: 0.5, marginLeft: 0.6, marginRight: 0.6 });
  fs.writeFileSync(path.join(root, "Cayleb-Alvarez-James-Resume.pdf"), Buffer.from(pdf.data, "base64"));

  const card = path.join(tmp, "card.html");
  const ff = (fam, n, extra) => "@font-face{font-family:'" + fam + "';src:url(data:font/woff2;base64," + font(n) + ") format('woff2');" + extra + "}";
  const [first, ...rest] = identity.name.split(" ");
  fs.writeFileSync(card,
    '<!doctype html><meta charset="utf-8"><style>' +
    ff("IS", "instrument-serif-latin-400-normal.woff2", "font-style:normal") + ff("IS", "instrument-serif-latin-400-italic.woff2", "font-style:italic") + ff("Geist", "geist-latin-wght-normal.woff2", "font-weight:100 900") +
    "html,body{margin:0;width:1200px;height:630px;overflow:hidden}body{box-sizing:border-box;padding:76px 84px;position:relative;color:#efe9dd;font-family:Geist,sans-serif;" +
    "background:radial-gradient(760px 520px at 86% -8%,rgba(205,172,114,.28),transparent 62%),radial-gradient(640px 460px at 2% 100%,rgba(110,104,170,.16),transparent 62%),#08080a}" +
    ".g{position:absolute;inset:0 84px;background:repeating-linear-gradient(90deg,rgba(239,233,221,.09) 0 1px,transparent 1px 172px);-webkit-mask-image:linear-gradient(180deg,transparent,#000 30%,#000 70%,transparent)}" +
    "h1{position:absolute;left:84px;bottom:196px;margin:0;font:400 144px/.9 IS,serif;letter-spacing:-.035em}h1 em{color:#cdac72;letter-spacing:-.04em}h1 span{display:block}" +
    "p{position:absolute;left:84px;bottom:68px;margin:0;max-width:34ch;color:rgba(239,233,221,.62);font-size:27px;line-height:1.3;letter-spacing:-.02em}" +
    ".m{position:absolute;left:84px;top:76px}</style><div class='g'></div>" +
    "<svg class='m' width='44' height='44' viewBox='0 0 28 28' fill='none'><g stroke='#cdac72'><circle cx='14' cy='14' r='11.5'/><circle cx='14' cy='14' r='4.2'/></g><circle cx='22.2' cy='7.2' r='1.7' fill='#cdac72'/></svg>" +
    "<h1><span>" + esc(first) + "</span><em>" + esc(rest.join(" ")) + "</em></h1><p>" + esc(identity.role) + "</p>");
  await send("Emulation.setDeviceMetricsOverride", { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false });
  await open(pathToFileURL(card).href);
  await send("Runtime.evaluate", { expression: "document.fonts.ready.then(() => 1)", awaitPromise: true });
  const shot = await send("Page.captureScreenshot", { format: "png" });
  fs.writeFileSync(path.join(root, "assets/og/card.png"), Buffer.from(shot.data, "base64"));
  ws.close();
} finally {
  chrome.kill();
  server.close();
  await sleep(300);
  fs.rmSync(tmp, { recursive: true, force: true });
}
console.log("make-assets: wrote the PDF and assets/og/card.png");
