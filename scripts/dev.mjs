// Local dev server: serves the repo as static files, no caching, so edits show on reload.
//
//   npm run dev              → http://127.0.0.1:5188/
//   PORT=4000 npm run dev    → another port
//
// Folders redirect to their trailing-slash URL (as on Vercel, trailingSlash: true) so each
// prototype's relative asset paths resolve. The Vercel password walls (middleware.js) don't run here.

import { createServer } from "node:http";
import { existsSync, readdirSync } from "node:fs";
import { readFile, stat } from "node:fs/promises";
import { dirname, extname, join, normalize, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const port = Number(process.env.PORT) || 5188;
const host = process.env.HOST || "127.0.0.1";

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json",
  ".webmanifest": "application/manifest+json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".mp4": "video/mp4",
};

const server = createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  let path;
  try { path = decodeURIComponent(url.pathname); } catch { res.writeHead(400); return res.end("Bad request"); }
  let file = normalize(join(root, path));
  if (file !== root && !file.startsWith(root + sep)) { res.writeHead(403); return res.end("Forbidden"); }
  try {
    const info = await stat(file);
    if (info.isDirectory()) {
      if (!path.endsWith("/")) {
        res.writeHead(308, { Location: path + "/" + url.search });
        return res.end();
      }
      file = join(file, "index.html");
    }
    const body = await readFile(file);
    res.writeHead(200, {
      "Content-Type": types[extname(file).toLowerCase()] || "application/octet-stream",
      "Cache-Control": "no-store",
    });
    res.end(body);
  } catch {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("404 Not found");
  }
});

// If the port is taken (e.g. the Claude preview pane already runs this server), try the next ones
const MAX_TRIES = 20;
let tryPort = port;
server.on("error", (err) => {
  if (err.code === "EADDRINUSE" && tryPort < port + MAX_TRIES) {
    console.log(`Port ${tryPort} is in use, trying ${tryPort + 1}…`);
    tryPort += 1;
    server.listen(tryPort, host);
  } else {
    console.error(err.message);
    process.exit(1);
  }
});
// Every prototype folder (one with its own index.html), so each link is printed at start
const prototypes = readdirSync(root, { withFileTypes: true })
  .filter((d) => d.isDirectory() && !d.name.startsWith(".") && existsSync(join(root, d.name, "index.html")))
  .map((d) => d.name)
  .sort();
server.on("listening", () => {
  console.log(`Dev server: http://${host}:${tryPort}/`);
  for (const slug of prototypes) console.log(`  ${slug.padEnd(28)} http://${host}:${tryPort}/${slug}/`);
});
server.listen(tryPort, host);
