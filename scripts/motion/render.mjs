// Renders a project's film (medmon, aisearch, lsp, cost, sipadatasih, casetudy, skills) offline and encodes it for the web.
//   node scripts/motion/render.mjs <project> <scene|all> <output dir>              full 10s loop, mp4
//   node scripts/motion/render.mjs <project> <scene> <output dir> 1.5,4,8          stills at those seconds
import { spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "../..");
const [project, scene, out, stills] = process.argv.slice(2);
const SIZES = { flow: [1280, 720], title: [960, 720], focus: [800, 800], list: [960, 720], press: [800, 800] };
const WIDE = { interfaces: [1280, 720], backend: [1280, 720], ai: [1280, 720] }; // project "skills", the Capabilities section
const FPS = 60;
const START = { backend: 0.2 }; // where a film opens, 0.45 unless named: past the loop's dip, so the poster (the first frame) already shows the product
const TYPES = { ".js": "text/javascript", ".html": "text/html", ".woff2": "font/woff2", ".webp": "image/webp" };
fs.mkdirSync(out, { recursive: true });

const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://x");
  const file = path.join(root, decodeURIComponent(url.pathname));
  if (!file.startsWith(root) || !fs.existsSync(file)) return void res.writeHead(404).end();
  res.writeHead(200, { "content-type": TYPES[path.extname(file)] ?? "application/octet-stream" }).end(fs.readFileSync(file));
});
await new Promise((done) => server.listen(0, "127.0.0.1", done));

const profile = fs.mkdtempSync(path.join(os.tmpdir(), "motion-"));
const chrome = spawn("google-chrome", ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--no-first-run", "--enable-gpu", "--ignore-gpu-blocklist", "--use-angle=gl-egl", "--ozone-platform=headless", "--hide-scrollbars", "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
const port = await new Promise((done) => chrome.stderr.on("data", (d) => /127\.0\.0\.1:(\d+)/.test(d) && done(RegExp.$1)));
const page = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === "page");
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((done) => (ws.onopen = done));
let id = 0;
const waiting = {};
ws.onmessage = ({ data }) => {
  const m = JSON.parse(data);
  if (m.id) waiting[m.id](m.result ?? m.error);
  else if (m.method === "Runtime.consoleAPICalled") console.log("page:", ...m.params.args.map((a) => a.value ?? a.description));
  else if (m.method === "Runtime.exceptionThrown") console.log("page error:", m.params.exceptionDetails.exception?.description);
};
const send = (method, params = {}) => new Promise((done) => { waiting[++id] = done; ws.send(JSON.stringify({ id, method, params })); });
await send("Runtime.enable");
await send("Page.enable");
await send("Page.navigate", { url: `http://127.0.0.1:${server.address().port}/scripts/motion/index.html?project=${project}` });
await new Promise((done) => setTimeout(done, 1500));

for (const name of scene === "all" ? Object.keys(project === "skills" ? WIDE : SIZES) : [scene]) {
  const [w, h] = SIZES[name] ?? WIDE[name];
  const started = Date.now();
  let ffmpeg, sink;
  await send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: 1, mobile: false });
  if (stills) sink = (jpg, t) => fs.promises.writeFile(path.join(out, `${project}-${name}-${t}.jpg`), jpg);
  else {
    ffmpeg = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", FPS, "-c:v", "mjpeg", "-i", "-", "-vf", "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-c:v", "libx264", "-preset", "slow", "-crf", "23", "-movflags", "+faststart", path.join(out, `${project}-${name}.mp4`)].map(String), { stdio: ["pipe", "inherit", "inherit"] });
    sink = (jpg) => new Promise((done) => ffmpeg.stdin.write(jpg, done));
  }
  const times = stills ? stills.split(",").map(Number) : Array.from({ length: 10 * FPS }, (_, i) => (i / FPS + (START[name] ?? 0.45)) % 10);
  const run = async (expression) => {
    const { exceptionDetails } = await send("Runtime.evaluate", { expression, awaitPromise: true });
    if (exceptionDetails) throw new Error(exceptionDetails.exception?.description);
  };
  await run(`scene("${name}", ${w}, ${h})`);
  for (const t of times) {
    await run(`pose(${t})`);
    const { data } = await send("Page.captureScreenshot", { format: "jpeg", quality: 95, optimizeForSpeed: true });
    await sink(Buffer.from(data, "base64"), t);
  }
  if (ffmpeg) { ffmpeg.stdin.end(); await new Promise((done) => ffmpeg.on("close", done)); }
  if (ffmpeg) {
    // The poster comes from the encoded video, so the swap from poster to video cannot be seen.
    const video = path.join(out, `${project}-${name}`);
    await new Promise((done) => spawn("ffmpeg", ["-y", "-loglevel", "error", "-i", `${video}.mp4`, "-frames:v", "1", "-c:v", "libwebp", "-quality", "82", `${video}.webp`], { stdio: "inherit" }).on("close", done));
  }
  console.log(name, `${times.length} frames, ${((Date.now() - started) / 1000).toFixed(1)}s`);
}
send("Browser.close");
await new Promise((done) => chrome.once("exit", done));
server.close();
await new Promise((done) => setTimeout(done, 500)); // Chrome's helpers finish writing the profile
fs.rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
process.exit();
