/**
 * Zero-dependency static server for previewing the production build and for
 * end-to-end tests. Mirrors common static-host behaviour: `/path` serves
 * `/path/index.html`, and unknown URLs get `404.html` with a 404 status.
 *
 *   node scripts/serve-static.mjs [port]
 */
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { dirname, extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(
  dirname(fileURLToPath(import.meta.url)),
  '..',
  'dist',
  'gsag-portfolio',
  'browser',
);
const port = Number(process.argv[2] || process.env.PORT || 4300);

const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.webmanifest': 'application/manifest+json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
  '.pdf': 'application/pdf',
  '.webp': 'image/webp',
  '.mp4': 'video/mp4',
};

function resolve(urlPath) {
  let decoded;
  try {
    decoded = decodeURIComponent(urlPath);
  } catch {
    return undefined; // malformed escape sequence → 404
  }
  const safe = normalize(decoded).replace(/^(\.\.[/\\])+/, '');
  const candidates = [join(root, safe), join(root, safe, 'index.html'), join(root, `${safe}.html`)];
  return candidates.find(
    (file) => file.startsWith(root) && existsSync(file) && statSync(file).isFile(),
  );
}

createServer((req, res) => {
  const { pathname } = new URL(req.url ?? '/', 'http://localhost');
  const file = resolve(pathname);
  if (file) {
    res.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream' });
    createReadStream(file).pipe(res);
    return;
  }
  res.writeHead(404, { 'Content-Type': types['.html'] });
  const notFound = join(root, '404.html');
  // A missing 404 page (e.g. a build without the postbuild step) must not crash the server.
  if (existsSync(notFound)) createReadStream(notFound).pipe(res);
  else res.end('<!doctype html><title>Not found</title><h1>404 — not found</h1>');
}).listen(port, () => console.log(`Serving ${root} on http://localhost:${port}`));
