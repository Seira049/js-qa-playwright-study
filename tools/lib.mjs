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
