// make-assets.mjs: prints resume.html to the PDF and renders the 1200x630 share card, using headless Chrome over the DevTools protocol.
//   node scripts/make-assets.mjs     needs Chrome or Chromium ($CHROME_PATH, /usr/bin/google-chrome, /usr/bin/chromium) and Node 22+. No npm packages.
// Run scripts/build.mjs first so resume.html matches src/content.mjs.
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = path.resolve(import.meta.dirname, "..");
const { identity } = await import(pathToFileURL(path.join(root, "src/content.mjs")).href);
const chromePath = [process.env.CHROME_PATH, "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser"].find((p) => p && fs.existsSync(p));
if (!chromePath) { console.error("make-assets: no Chrome or Chromium found. Set CHROME_PATH."); process.exit(1); }
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "assets-"));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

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

  await open(pathToFileURL(path.join(root, "resume.html")).href);
  const pdf = await send("Page.printToPDF", { printBackground: true, preferCSSPageSize: false, paperWidth: 8.5, paperHeight: 11, marginTop: 0.5, marginBottom: 0.5, marginLeft: 0.6, marginRight: 0.6 });
  fs.writeFileSync(path.join(root, "Cayleb-Alvarez-James-Resume.pdf"), Buffer.from(pdf.data, "base64"));

  const card = path.join(tmp, "card.html");
  fs.writeFileSync(card,
    '<!doctype html><meta charset="utf-8"><style>html,body{margin:0;width:1200px;height:630px;background:#0a0a0b;color:#f2f2f3;font-family:system-ui,Helvetica,Arial,sans-serif}' +
    "body{box-sizing:border-box;padding:84px 88px;display:flex;flex-direction:column;justify-content:center}h1{margin:0;font-size:104px;font-weight:600;letter-spacing:-.035em;line-height:1}" +
    "p{margin:36px 0 0;max-width:30ch;color:#8d9099;font-size:36px;line-height:1.3}</style><h1>" + esc(identity.name) + "</h1><p>" + esc(identity.role) + "</p>");
  await send("Emulation.setDeviceMetricsOverride", { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false });
  await open(pathToFileURL(card).href);
  const shot = await send("Page.captureScreenshot", { format: "png" });
  fs.writeFileSync(path.join(root, "assets/og/card.png"), Buffer.from(shot.data, "base64"));
  ws.close();
} finally {
  chrome.kill();
  await sleep(300);
  fs.rmSync(tmp, { recursive: true, force: true });
}
console.log("make-assets: wrote the PDF and assets/og/card.png");
