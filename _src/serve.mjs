// Local preview server that mirrors GitHub Pages URL handling (zero dependencies).
// Usage:  node _src/serve.mjs [port]      then open http://localhost:8099
//   /            → index.html
//   /contact     → contact.html          (clean URLs, as on the live site)
//   anything else missing → 404.html with status 404
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { dirname, extname, join, normalize, sep } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const PORT = Number(process.argv[2] || process.env.PORT || 8099);
const TYPES = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".ico": "image/x-icon",
  ".xml": "application/xml", ".txt": "text/plain; charset=utf-8", ".webmanifest": "application/manifest+json", ".json": "application/json",
};

const isFile = async (p) => (await stat(p).catch(() => null))?.isFile();

createServer(async (req, res) => {
  const path = decodeURIComponent(new URL(req.url, "http://x").pathname);
  const safe = normalize(join(ROOT, path));
  if (!safe.startsWith(ROOT) || path.split("/").some((s) => s.startsWith("_") || s === ".git")) {
    res.writeHead(404).end("Not found");
    return;
  }
  const candidates = path.endsWith("/") ? [join(safe, "index.html")] : [safe, `${safe}.html`, join(safe, "index.html")];
  for (const file of candidates) {
    if (await isFile(file)) {
      res.writeHead(200, { "Content-Type": TYPES[extname(file)] || "application/octet-stream", "Cache-Control": "no-cache" });
      res.end(await readFile(file));
      return;
    }
  }
  res.writeHead(404, { "Content-Type": TYPES[".html"] });
  res.end(await readFile(join(ROOT, "404.html")));
}).listen(PORT, () => console.log(`Ayzenn preview on http://localhost:${PORT}  (root: ${ROOT.split(sep).pop()})`));
