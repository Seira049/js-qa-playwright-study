// Tests that each practice's checks accept every reasonable correct answer and
// reject wrong or cheating ones.  Run from the tools folder:  npm run check:variants
//
// variants.mjs lists, per practice, answers a learner might type and whether
// the book should accept them. They run through the real book page in Chromium.
import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import { chromium } from "@playwright/test";
import { VARIANTS } from "./variants.mjs";

const ROOT = path.resolve(import.meta.dirname, "..");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".md": "text/markdown", ".json": "application/json", ".sql": "text/plain", ".svg": "image/svg+xml" };
const server = http.createServer((req, res) => {
  const p = path.join(ROOT, decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (!p.startsWith(ROOT)) return res.writeHead(403).end();
  const file = p.endsWith(path.sep) || p === ROOT ? path.join(p, "index.html") : p;
  fs.readFile(file, (err, data) => err ? res.writeHead(404).end() : res.writeHead(200, { "content-type": TYPES[path.extname(file)] || "application/octet-stream" }).end(data));
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const base = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch();
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
let wrong = 0, total = 0;
for (const [chapter, practices] of Object.entries(VARIANTS)) {
  const page = await browser.newPage();
  await page.goto(`${base}/#/c/${chapter}/all`);
  await page.locator(".exercise .monaco-editor").first().waitFor({ timeout: 60000 });
  for (const [title, variants] of Object.entries(practices)) {
    const box = page.locator(".exercise", { has: page.locator("h3", { hasText: title }) }).first();
    await box.locator(".monaco-editor").waitFor({ timeout: 60000 });
    const uriPart = `exercise-${chapter}-p-${slug(title)}`;
    for (const v of variants) {
      total++;
      await page.evaluate(([part, code]) => {
        const m = window.monaco.editor.getModels().find((x) => x.uri.path.includes(part));
        m.setValue(code);
      }, [uriPart, v.code]);
      await box.locator(".run-output").evaluate((el) => { el.innerHTML = ""; });
      await box.getByRole("button", { name: "✔ Check answer" }).click();
      await box.locator(".ex-summary").waitFor({ timeout: 30000 });
      const text = await box.locator(".run-output").innerText();
      const passed = /All \d+ checks passed|The check passed/.test(text);
      const ok = passed === v.pass;
      if (!ok) { wrong++; console.log(`  ✗ ${chapter} · ${title} · ${v.label}: expected ${v.pass ? "PASS" : "FAIL"}, got ${passed ? "PASS" : "FAIL"}`); }
    }
  }
  await page.close();
}
await browser.close();
server.close();
console.log(wrong ? `\n${wrong} of ${total} variants were judged wrongly.` : `\nAll ${total} variants were judged correctly.`);
process.exit(wrong ? 1 : 0);
