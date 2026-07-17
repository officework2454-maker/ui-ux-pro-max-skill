import { chromium } from "playwright-core";
import { createServer } from "http";
import { readFile } from "fs/promises";
import { extname, join } from "path";

const root = "/home/user/ui-ux-pro-max-skill/website/dist";
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".woff": "font/woff", ".svg": "image/svg+xml", ".json": "application/json" };
const server = createServer(async (req, res) => {
  let p = req.url.split("?")[0];
  if (p === "/") p = "/index.html";
  try {
    const data = await readFile(join(root, p));
    res.writeHead(200, { "content-type": types[extname(p)] || "application/octet-stream" });
    res.end(data);
  } catch {
    res.writeHead(404); res.end("nf");
  }
});
await new Promise((r) => server.listen(4173, r));

const browser = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium", args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
const out = process.argv[2] || "/tmp/shots";
// optional named anchors to capture individually
const anchors = (process.argv[3] || "").split(",").filter(Boolean);

for (const [name, vp] of [["desktop", { width: 1440, height: 900 }], ["mobile", { width: 390, height: 844 }]]) {
  const page = await browser.newPage({ viewport: vp, deviceScaleFactor: 1 });
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  await page.goto("http://127.0.0.1:4173/", { waitUntil: "networkidle" });
  await page.waitForTimeout(2800);
  await page.screenshot({ path: `${out}/hero-${name}.png` });
  // scroll through so in-view animations fire
  await page.evaluate(async () => {
    const step = innerHeight / 2;
    for (let y = 0; y <= document.body.scrollHeight; y += step) {
      window.scrollTo({ top: y, behavior: "instant" });
      await new Promise((r) => setTimeout(r, 200));
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  });
  await page.waitForTimeout(1000);
  if (name === "desktop") {
    for (const a of anchors) {
      const el = await page.$(`#${a}`);
      if (el) {
        await el.scrollIntoViewIfNeeded();
        await page.waitForTimeout(700);
        await page.screenshot({ path: `${out}/sec-${a}.png` });
      }
    }
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await page.waitForTimeout(400);
  }
  await page.screenshot({ path: `${out}/full-${name}.png`, fullPage: true, timeout: 120000, animations: "disabled" });
  console.log(name, "done", errors.length ? errors : "no errors");
  await page.close();
}
await browser.close();
server.close();
