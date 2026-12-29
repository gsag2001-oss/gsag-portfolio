/** Renders the printable bilingual membership form to public/. `npm run form` */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const font = readFileSync(
  join(root, 'node_modules/@fontsource/chilanka/files/chilanka-malayalam-400-normal.woff2'),
).toString('base64');
const anek = (subset) =>
  readFileSync(
    join(
      root,
      `node_modules/@fontsource-variable/anek-malayalam/files/anek-malayalam-${subset}-wght-normal.woff2`,
    ),
  ).toString('base64');

const fields = [
  ['Name', 'പേര്'],
  ['House name and address', 'വീട്ടുപേരും വിലാസവും'],
  ['Year you left school / batch', 'സ്കൂൾ വിട്ട വർഷം / ബാച്ച്'],
  ['Mobile / WhatsApp number', 'മൊബൈൽ / വാട്സ്ആപ്പ് നമ്പർ'],
  ['Email', 'ഇമെയിൽ'],
  ['Occupation', 'തൊഴിൽ'],
  ['Where you live now', 'ഇപ്പോൾ താമസം'],
  ['A memory of the school', 'സ്കൂളിനെക്കുറിച്ചൊരോർമ്മ'],
];

const html = `<!doctype html><html lang="ml"><head><meta charset="utf-8"><style>
@font-face{font-family:Anek;src:url(data:font/woff2;base64,${anek('malayalam')});unicode-range:U+0D00-0D7F,U+200C-200D}
@font-face{font-family:Anek;src:url(data:font/woff2;base64,${anek('latin')})}
@font-face{font-family:Hand;src:url(data:font/woff2;base64,${font})}
body{font-family:Anek,sans-serif;color:#1e2233;margin:0}
header{text-align:center;border-bottom:6px solid #1f3fbf;padding-bottom:10px}
h1{margin:0;font-size:30px}h2{margin:4px 0;font-size:17px;font-weight:500}
.tag{display:inline-block;margin-top:14px;padding:4px 18px;border:2px solid #a33d20;border-radius:30px;color:#a33d20;font-weight:700}
.row{margin-top:30px;font-size:14px}.line{border-bottom:1px dotted #555;height:30px}
.sign{display:flex;justify-content:space-between;margin-top:60px;font-size:13px}
.office{margin-top:30px;border:1px dashed #555;padding:12px;font-size:13px;line-height:2.6}
footer{margin-top:18px;text-align:center;font-family:Hand;font-size:14px}
</style></head><body>
<header><h1>ജി - സാഗ് · G-SAG</h1>
<h2>ഗോഖലെ സ്കൂൾ അലുമിനി ഗ്രൂപ്പ് · Gokhale School Alumni Group</h2>
<h2>ഗോഖലെ ഗവ: ഹയർ സെക്കന്ററി സ്കൂൾ, കല്ലടത്തൂർ, പാലക്കാട്</h2>
<span class="tag">അംഗത്വ അപേക്ഷ · Membership application</span></header>
${fields.map(([en, ml]) => `<div class="row">${ml} · ${en}<div class="line"></div></div>`).join('')}
<div class="sign"><span>തീയതി · Date: ____________</span><span>ഒപ്പ് · Signature: ____________</span></div>
<div class="office"><b>ഓഫീസ് ഉപയോഗത്തിന് · For office use</b><br>അംഗത്വ നമ്പർ · Membership no: ________ &nbsp; രസീത് നമ്പർ · Receipt no: ________ &nbsp; തുക · Amount: ________</div>
<footer>ഓർമകളുടെ തിരുമുറ്റത്ത്, ഒരുവട്ടം കൂടി.</footer>
</body></html>`;

const browser = await chromium.launch({
  executablePath: process.env.PW_CHROMIUM_PATH || undefined,
});
const page = await browser.newPage();
await page.setContent(html);
await page.evaluate(() => document.fonts.ready);
await page.pdf({
  path: join(root, 'public', 'G-SAG_Membership_Form.pdf'),
  format: 'A4',
  margin: { top: '16mm', bottom: '14mm', left: '18mm', right: '18mm' },
  printBackground: true,
  tagged: true,
});
await browser.close();
console.log('form: public/G-SAG_Membership_Form.pdf');
