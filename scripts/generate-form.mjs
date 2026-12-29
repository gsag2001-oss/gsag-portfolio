/** Renders the printable bilingual membership form to public/. `npm run form` */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const font = readFileSync(
  join(root, 'node_modules/@fontsource/chilanka/files/chilanka-malayalam-400-normal.woff2'),
).toString('base64');
const logo = readFileSync(join(root, 'public/logo.svg')).toString('base64');
const anek = (subset) =>
  readFileSync(
    join(
      root,
      `node_modules/@fontsource-variable/anek-malayalam/files/anek-malayalam-${subset}-wght-normal.woff2`,
    ),
  ).toString('base64');

// [English, Malayalam, number of writing lines]
const fields = [
  ['Name', 'പേര്', 1],
  ['House name and address', 'വീട്ടുപേരും വിലാസവും', 3],
  ['Year you left school / batch', 'സ്കൂൾ വിട്ട വർഷം / ബാച്ച്', 1],
  ['Mobile / WhatsApp number', 'മൊബൈൽ / വാട്സ്ആപ്പ് നമ്പർ', 1],
  ['Email', 'ഇമെയിൽ', 1],
  ['Occupation', 'തൊഴിൽ', 1],
  ['Where you live now', 'ഇപ്പോൾ താമസം', 1],
  ['A memory of the school', 'സ്കൂളിനെക്കുറിച്ചൊരോർമ്മ', 3],
];

const office = [
  ['Membership no.', 'അംഗത്വ നമ്പർ'],
  ['Receipt no.', 'രസീത് നമ്പർ'],
  ['Amount', 'തുക'],
];

const label = (en, ml) => `<div class="label"><b>${ml}</b><span>${en}</span></div>`;

const html = `<!doctype html><html lang="ml"><head><meta charset="utf-8"><style>
@font-face{font-family:Anek;src:url(data:font/woff2;base64,${anek('malayalam')});unicode-range:U+0D00-0D7F,U+200C-200D}
@font-face{font-family:Anek;src:url(data:font/woff2;base64,${anek('latin')})}
@font-face{font-family:Hand;src:url(data:font/woff2;base64,${font})}
*{box-sizing:border-box}
body{font-family:Anek,sans-serif;color:#1e2233;margin:0;height:266mm;display:flex;flex-direction:column}
.logo{position:absolute;left:0;top:0;width:25mm;height:25mm}
header{position:relative;text-align:center;border-bottom:4px solid #1f3fbf;padding-bottom:14px}
h1{margin:0;font-size:30px;line-height:1.3}h2{margin:2px 0;font-size:15px;font-weight:500;line-height:1.5}
.tag{display:inline-block;margin-top:10px;padding:3px 18px;border:2px solid #a33d20;border-radius:30px;color:#a33d20;font-weight:700;font-size:14px}
.fields{margin-top:10px}
.row{display:grid;grid-template-columns:62mm 1fr;column-gap:6mm}
.label{display:flex;flex-direction:column;justify-content:flex-end;height:13mm;line-height:1.35}
.label b{font-size:13px;font-weight:600}.label span{font-size:11px;color:#555}
.lines i{display:block;height:13mm;border-bottom:1px dotted #555}
.lines i+i{height:11mm}
.sign{display:grid;grid-template-columns:1fr 1fr;column-gap:20mm;margin-top:auto;padding-top:8mm}
.sign>div,.office .cell{display:flex;align-items:flex-end;gap:3mm}
.sign .label,.office .label{height:auto}
.fill{flex:1;border-bottom:1px dotted #555;height:8mm}
.office{margin-top:8mm;border:1px dashed #555;border-radius:6px;padding:4mm 5mm 5mm}
.office h3{margin:0 0 2mm;font-size:13px}
.office .cells{display:grid;grid-template-columns:repeat(3,1fr);column-gap:7mm}
footer{margin-top:5mm;text-align:center;font-family:Hand;font-size:14px}
</style></head><body>
<header><img class="logo" src="data:image/svg+xml;base64,${logo}" alt="G-SAG"><h1>ജി - സാഗ് · G-SAG</h1>
<h2>ഗോഖലെ സ്കൂൾ അലുമിനി ഗ്രൂപ്പ് · Gokhale School Alumni Group</h2>
<h2>ഗോഖലെ ഗവ: ഹയർ സെക്കന്ററി സ്കൂൾ, കല്ലടത്തൂർ, പാലക്കാട്</h2>
<span class="tag">അംഗത്വ അപേക്ഷ · Membership application</span></header>
<div class="fields">${fields
  .map(
    ([en, ml, lines]) =>
      `<div class="row">${label(en, ml)}<div class="lines">${'<i></i>'.repeat(lines)}</div></div>`,
  )
  .join('')}</div>
<div class="sign">
<div>${label('Date', 'തീയതി')}<span class="fill"></span></div>
<div>${label('Signature', 'ഒപ്പ്')}<span class="fill"></span></div>
</div>
<div class="office"><h3>ഓഫീസ് ഉപയോഗത്തിന് · For office use</h3>
<div class="cells">${office.map(([en, ml]) => `<div class="cell">${label(en, ml)}<span class="fill"></span></div>`).join('')}</div></div>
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
