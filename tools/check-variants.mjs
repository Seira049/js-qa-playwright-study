// Tests that each practice's checks accept every reasonable correct answer and
// reject wrong or cheating ones.  Run from the tools folder:  npm run check:variants
// (npm run check runs it too.)
//
// variants.mjs lists, per practice, answers a learner might type and whether
// the book should accept them. They run through the real book page in Chromium.
// Every ```practice and ```exercise block in the chapters must have at least one
// accepted and one rejected answer there.
import fs from "node:fs";
import path from "node:path";
import { chromium } from "@playwright/test";
import { VARIANTS } from "./variants.mjs";
import { ROOT, startServer, PASSED, slug } from "./lib.mjs";

// ---- 1. every practice in the chapters has variants, and no variant is orphaned ----
const win = {};
new Function("window", fs.readFileSync(path.join(ROOT, "book.js"), "utf8"))(win);
let wrong = 0, total = 0;
const problem = (msg) => { wrong++; console.log("  ✗ " + msg); };
const found = {};
const editors = {}; // chapter -> title -> part of the editor's model name
for (const ch of win.BOOK.parts.flatMap((p) => p.chapters).filter((c) => c.file)) {
  const md = fs.readFileSync(path.join(ROOT, ch.file), "utf8");
  let exercise = 0; // the book keys exercise editors by their position in the chapter
  for (const m of md.matchAll(/^```(practice|exercise)[^\n]*title="([^"]*)"/gm)) {
    (found[ch.id] ||= []).push(m[2]);
    (editors[ch.id] ||= {})[m[2]] = m[1] === "exercise" ? `exercise-${ch.id}-${exercise++}` : `exercise-${ch.id}-p-${slug(m[2])}`;
  }
}
for (const [id, titles] of Object.entries(found)) {
  for (const t of titles) {
    const list = VARIANTS[id]?.[t];
    if (!list) { problem(`${id} · "${t}" has no entry in variants.mjs`); continue; }
    if (!list.some((v) => v.pass)) problem(`${id} · "${t}" needs at least one accepted answer`);
    if (!list.some((v) => !v.pass)) problem(`${id} · "${t}" needs at least one rejected answer`);
  }
}
for (const [id, practices] of Object.entries(VARIANTS)) for (const t of Object.keys(practices)) if (!found[id]?.includes(t)) problem(`variants.mjs has "${id} · ${t}", which is not a practice or exercise in the chapters`);

// ---- 2. run every variant through the page ----
const { server, base } = await startServer();
const browser = await chromium.launch();
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const ONLY = process.argv.find((a) => a.startsWith("--only="))?.slice(7); // run one chapter: --only=checkpoint-2
if (ONLY !== undefined && !(ONLY in VARIANTS)) { console.log(`Unknown --only=${ONLY}. Known: ${Object.keys(VARIANTS).join(", ")}`); process.exit(1); }
for (const [chapter, practices] of Object.entries(VARIANTS)) {
  if (ONLY && chapter !== ONLY) continue;
  const page = await browser.newPage();
  const pageErrors = [];
  page.on("pageerror", (e) => pageErrors.push(e.message));
  await page.goto(`${base}/#/c/${chapter}/all`);
  await page.locator(".exercise .monaco-editor").first().waitFor({ timeout: 60000 });
  for (const [title, variants] of Object.entries(practices)) {
    const boxes = page.locator(".exercise").filter({ has: page.locator("h3").filter({ hasText: new RegExp(`^\\s*${esc(title)}\\s*$`) }) });
    if (await boxes.count() !== 1) { problem(`${chapter} · "${title}": expected exactly one practice with this title, found ${await boxes.count()}`); continue; }
    const box = boxes.first();
    await box.locator(".monaco-editor").waitFor({ timeout: 60000 });
    const uriPart = editors[chapter]?.[title];
    for (const v of variants) {
      total++;
      try {
        const found = await page.evaluate(([part, code]) => {
          const m = window.monaco.editor.getModels().find((x) => x.uri.path.replace(/\.\w+$/, "") === "/" + part);
          if (!m) return false;
          m.setValue(code);
          return true;
        }, [uriPart, v.code]);
        if (!found) { problem(`${chapter} · ${title} · ${v.label}: editor not found (${uriPart})`); continue; }
        await box.locator(".run-output").evaluate((el) => { el.innerHTML = ""; });
        await box.getByRole("button", { name: "✔ Check answer" }).click();
        // A finished check shows a summary; a program that fails to run shows an error. Both are an answer.
        await box.locator(".ex-summary, .out-error").first().waitFor({ timeout: 30000 });
        const outText = await box.locator(".run-output").innerText();
        const passed = PASSED.test(outText);
        if (passed !== v.pass && process.env.DEBUG) console.log(outText.split("\n").filter((l) => l.trim() && !l.startsWith("✅")).slice(0, 8).join("\n"));
        if (passed !== v.pass) problem(`${chapter} · ${title} · ${v.label}: expected ${v.pass ? "PASS" : "FAIL"}, got ${passed ? "PASS" : "FAIL"}`);
      } catch (e) {
        // Never finishing counts as "not passed", which is right for a rejected answer.
        if (v.pass) problem(`${chapter} · ${title} · ${v.label}: the check never finished (${String(e.message).split("\n")[0]})`);
      }
    }
  }
  if (pageErrors.length) problem(`${chapter}: page errors ${JSON.stringify(pageErrors)}`);
  await page.close();
}
await browser.close();
server.close();
if (total === 0) { console.log("\nNo variants were run."); process.exit(1); }
console.log(wrong ? `\n${wrong} problem(s) in ${total} variants.` : `\nAll ${total} variants were judged correctly.`);
process.exit(wrong ? 1 : 0);
