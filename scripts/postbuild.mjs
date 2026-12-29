/**
 * Post-build step for the static site in dist/<project>/browser:
 *   - 404.html  — copy of the prerendered /404 page, used by static hosts for unknown URLs
 *   - sitemap.xml and robots.txt — generated from the prerendered routes and `src/site.config.json`
 *
 * Override the site URL at build time with SITE_URL=https://your-domain.tld
 */
import { copyFileSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist', 'gsag-portfolio');
const browser = join(dist, 'browser');
const config = JSON.parse(readFileSync(join(root, 'src', 'site.config.json'), 'utf8'));
const siteUrl = (process.env.SITE_URL || config.siteUrl).replace(/\/+$/, '');

if (!existsSync(browser)) {
  console.error(`postbuild: ${browser} not found — run "ng build" first.`);
  process.exit(1);
}

// 1. 404 fallback page.
const notFound = join(browser, '404', 'index.html');
if (existsSync(notFound)) {
  copyFileSync(notFound, join(browser, '404.html'));
}

// 2. Sitemap from the prerendered routes, skipping redirects and the 404 page.
const { routes } = JSON.parse(readFileSync(join(dist, 'prerendered-routes.json'), 'utf8'));
const isRedirect = (route) => {
  const file = join(browser, route, 'index.html');
  return existsSync(file) && /http-equiv="refresh"/i.test(readFileSync(file, 'utf8'));
};
const indexable = Object.keys(routes)
  .filter((route) => route !== '/404' && !isRedirect(route))
  .sort();
const today = new Date().toISOString().slice(0, 10);
const urls = indexable
  .map((route) => {
    const loc = route === '/' ? `${siteUrl}/` : `${siteUrl}${route}`;
    const priority = route === '/' ? '1.0' : '0.8';
    return `  <url><loc>${loc}</loc><lastmod>${today}</lastmod><priority>${priority}</priority></url>`;
  })
  .join('\n');
writeFileSync(
  join(browser, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);

// 3. robots.txt
writeFileSync(
  join(browser, 'robots.txt'),
  `User-agent: *\nAllow: /\nDisallow: /404\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
);

console.log(
  `postbuild: 404.html, sitemap.xml (${indexable.length} URLs) and robots.txt → ${siteUrl}`,
);
