/** Renders the social card and touch icons to public/. `npm run images` */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const b64 = (path) => readFileSync(join(root, path)).toString('base64');
const browser = await chromium.launch({
  executablePath: process.env.PW_CHROMIUM_PATH || undefined,
});
const page = await browser.newPage();

await page.setViewportSize({ width: 1200, height: 630 });
await page.setContent(`<style>
body{margin:0;width:1200px;height:630px;display:flex;background:#14276e;color:#fbf8f1;font-family:serif}
img{width:680px;height:630px;object-fit:cover}
div{padding:60px 40px;display:flex;flex-direction:column;justify-content:center;gap:22px}
.logo{width:170px;height:170px}
h1{margin:0;font-size:84px;color:#f0b533}p{margin:0;font-size:34px;line-height:1.4}
</style><img src="data:image/webp;base64,${b64('public/img/painting-1280.webp')}">
<div><img class="logo" src="data:image/svg+xml;base64,${b64('public/logo.svg')}"><h1>G-SAG</h1><p>Gokhale School Alumni Group</p><p>Kalladathur · since 1914</p></div>`);
await page.screenshot({ path: join(root, 'public/og-image.png') });

for (const [name, size] of [
  ['apple-touch-icon.png', 180],
  ['icon-512.png', 512],
]) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(
    `<style>body{margin:0;background:#14276e}img{width:${size}px;height:${size}px}</style><img src="data:image/svg+xml;base64,${b64('public/favicon.svg')}">`,
  );
  await page.screenshot({ path: join(root, 'public', name) });
}
await browser.close();
console.log('images: og-image.png, apple-touch-icon.png, icon-512.png');
