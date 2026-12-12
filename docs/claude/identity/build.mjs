// يبني board.html من board.src.html ويصوّر كل اتجاه PNG.
// التشغيل: npm i @fontsource/noto-naskh-arabic @fontsource/vazirmatn @fontsource/noto-kufi-arabic @fontsource/noto-sans-arabic lucide-static
//          node build.mjs <مجلد node_modules>
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module'
const nm = path.resolve(process.argv[2] || 'node_modules'), here = path.dirname(new URL(import.meta.url).pathname)
const { chromium } = createRequire(import.meta.url)('playwright')
const fams = { 'Noto Naskh Arabic': 'noto-naskh-arabic', Vazirmatn: 'vazirmatn', 'Noto Kufi Arabic': 'noto-kufi-arabic', 'Noto Sans Arabic': 'noto-sans-arabic' }
let faces = ''
for (const [name, pkg] of Object.entries(fams)) for (const w of [400, 500, 600, 700, 800]) for (const sub of ['arabic', 'latin']) {
  const f = `${nm}/@fontsource/${pkg}/files/${pkg}-${sub}-${w}-normal.woff2`
  if (fs.existsSync(f)) faces += `@font-face{font-family:'${name}';font-weight:${w};src:url(file://${f})}\n`
}
const icon = n => fs.readFileSync(`${nm}/lucide-static/icons/${n}.svg`, 'utf8').replace(/<!--[\s\S]*?-->/, '').replace(/<svg[^>]*>/, '<svg class="i" viewBox="0 0 24 24">')
const nav = on => `<div class="nav">${[['house', 'الرئيسية'], ['calendar-check', 'حجوزاتي'], ['messages-square', 'الرسائل'], ['user', 'حسابي']].map(([i, t], k) => `<div class="${k === on ? 'on' : ''}">${icon(i)}${t}</div>`).join('')}</div>`
const html = fs.readFileSync(`${here}/board.src.html`, 'utf8')
  .replace('/*FONTS*/', faces)
  .replace(/<!--SW:(.*?)-->/g, (_, l) => `<div class="sw">${l.split(',').map(c => `<div><div style="background:${c}"></div><span>${c}</span></div>`).join('')}</div>`)
  .replace(/<i data-i="(.*?)"><\/i>/g, (_, n) => icon(n))
  .replaceAll('<!--NAV-->', nav(0)).replaceAll('<!--NAV2-->', nav(1))
fs.writeFileSync(`${here}/board.html`, html)
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1360, height: 900 }, deviceScaleFactor: 2 })
await p.goto(`file://${here}/board.html`); await p.evaluate(() => document.fonts.ready)
for (const id of ['d1', 'd2', 'd3']) await p.locator('#' + id).screenshot({ path: `${here}/direction-${id[1]}.png` })
await b.close()
