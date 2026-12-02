// Pieces shared by check.mjs and check-variants.mjs.
import fs from "node:fs";
import path from "node:path";
import http from "node:http";
export const ROOT = path.resolve(import.meta.dirname, "..");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".md": "text/markdown", ".json": "application/json", ".sql": "text/plain", ".svg": "image/svg+xml" };
// The summary text app.js prints when a task's checks all pass.
export const PASSED = /All \d+ checks passed|The check passed/;
export const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
// Serves the book's files on a free local port. Returns { server, base }.
export async function startServer() {
  const server = http.createServer((req, res) => {
    let pathname;
    try { pathname = decodeURIComponent(new URL(req.url, "http://x").pathname); } catch { return res.writeHead(400).end(); }
    const p = path.join(ROOT, pathname);
    const rel = path.relative(ROOT, p);
    if (rel.startsWith("..") || path.isAbsolute(rel)) return res.writeHead(403).end(); // never leave the book's folder
    const file = pathname.endsWith("/") ? path.join(p, "index.html") : p;
    fs.readFile(file, (err, data) => {
      if (err) return res.writeHead(404).end();
      res.writeHead(200, { "content-type": TYPES[path.extname(file)] || "application/octet-stream" }).end(data);
    });
  });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  return { server, base: `http://127.0.0.1:${server.address().port}` };
}
// ---- book contents ----
export function bookChapters() {
  const win = {};
  new Function("window", fs.readFileSync(path.join(ROOT, "book.js"), "utf8"))(win);
  return win.BOOK.parts.flatMap((p) => p.chapters).filter((c) => c.file);
}
// The ```solution of the practice/exercise with this title, found in the chapter's Markdown.
export function solutionOf(chapterId, title) {
  const ch = bookChapters().find((c) => c.id === chapterId);
  if (!ch) throw new Error(`No chapter ${chapterId}`);
  const md = fs.readFileSync(path.join(ROOT, ch.file), "utf8");
  const i = md.indexOf(`title="${title}"`);
  if (i < 0) throw new Error(`No task "${title}" in ${chapterId}`);
  const m = /```solution\n([\s\S]*?)\n```/.exec(md.slice(i));
  if (!m) throw new Error(`No solution for "${title}"`);
  return m[1] + "\n";
}
// A variant made by changing the book's own solution. Each pair is [from, to];
// "from" must exist (so a variant never silently stops testing what it says).
export function mut(chapterId, title, ...pairs) {
  let s = solutionOf(chapterId, title);
  for (const [from, to] of pairs) {
    if (!s.includes(from)) throw new Error(`variants: "${from.slice(0, 50)}" not found in the solution of "${title}"`);
    s = s.split(from).join(to);
  }
  return s;
}
