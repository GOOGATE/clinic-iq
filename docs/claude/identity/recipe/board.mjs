// يجمع لوحة لكل اتجاه من لقطات التطبيق الحقيقية المُلبَّسة. التشغيل: node board.mjs <مجلد اللقطات out> <مجلد node_modules فيه @fontsource/noto-sans-arabic>
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module'
const [out, nm] = process.argv.slice(2).map(p => path.resolve(p)), here = path.dirname(new URL(import.meta.url).pathname)
const { chromium } = createRequire(import.meta.url)('playwright')
const SHOTS = [['home-top', 'الرئيسية + بطاقة الدور'], ['home-search', 'البحث وقائمة الأطباء'], ['home-doctor', 'صفحة الطبيب'], ['booking-time', 'الحجز: اليوم والوقت'], ['appts', 'مواعيدي'], ['account', 'حسابي']]
const DIRS = [
  { n: '١', name: 'عبّاسي', idea: 'طابوق بغداد العبّاسي: دافئ ومحلّي.', font: 'العناوين Noto Kufi Arabic · النصوص كما في الأصل',
    light: ['#B4531A', '#C28A1E', '#A12D4F', '#2A1D14', '#F1EBE4'], dark: ['#F09A62', '#E5BE6A', '#FF8FA8', '#F5EBE3', '#140D08'],
    icon: '<rect width="92" height="92" fill="#B4531A"/><g fill="#fff"><rect x="22" y="22" width="48" height="48"/><rect x="22" y="22" width="48" height="48" transform="rotate(45 46 46)"/></g><path d="M41 31h10v10h10v10H51v10H41V51H31V41h10z" fill="#B4531A"/>' },
  { n: '٢', name: 'الدور', idea: 'وصل الدور ولوحة «الرقم الحالي»: كحلي وكهرماني.', font: 'Vazirmatn للعناوين والنصوص',
    light: ['#26347E', '#5868D8', '#F0A51A', '#0F1730', '#E8ECF4'], dark: ['#93A4FF', '#6FC3FF', '#FFB020', '#E8ECF8', '#070B18'],
    icon: '<rect width="92" height="92" fill="#26347E"/><path d="M18 26h56a4 4 0 0 1 4 4v9a7 7 0 0 0 0 14v9a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4v-9a7 7 0 0 0 0-14v-9a4 4 0 0 1 4-4z" fill="#F0A51A"/><text x="46" y="56" text-anchor="middle" font-family="Arial" font-weight="900" font-size="28" fill="#26347E">IQ</text>' },
  { n: '٣', name: 'عافية', idea: 'أخضر لافتة الصيدلية: هادئ ومطمئن.', font: 'خطّا الأصل كما هما (Readex Pro + IBM Plex Sans Arabic)',
    light: ['#1B8544', '#6FA72C', '#A85C08', '#10231A', '#E8F1EA'], dark: ['#4FD08A', '#B4DE6E', '#FFB85C', '#E6F4EB', '#06130C'],
    icon: '<rect width="92" height="92" fill="#1B8544"/><g fill="none" stroke="#fff" stroke-width="15" stroke-linecap="round"><path d="M46 25v42M25 46h42"/></g><circle cx="46" cy="46" r="5" fill="#1B8544"/>' },
]
const face = w => `@font-face{font-family:B;font-weight:${w};src:url(file://${nm}/@fontsource/noto-sans-arabic/files/noto-sans-arabic-arabic-${w}-normal.woff2)}@font-face{font-family:B;font-weight:${w};unicode-range:U+0-24F;src:url(file://${nm}/@fontsource/noto-sans-arabic/files/noto-sans-arabic-latin-${w}-normal.woff2)}`
const sw = l => `<div class="sw">${l.map(c => `<i style="background:${c}"></i>`).join('')}</div>`
const row = (i, mode, label) => `<h3>${label}</h3><div class="row">${SHOTS.map(([f, cap]) => `<figure><img src="file://${out}/s${i}/${f}-${mode}.png"><figcaption>${cap}</figcaption></figure>`).join('')}</div>`
const html = `<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><style>${face(400)}${face(700)}
*{box-sizing:border-box;margin:0}body{font-family:B;background:#fff;color:#14181d;width:2080px}
section{padding:44px 40px 36px}header{display:flex;align-items:center;gap:26px;margin-bottom:8px}
svg{width:96px;height:96px;border-radius:22px;flex:none}h2{font-size:44px;line-height:1.3}header p{font-size:19px;color:#55606c}
.meta{margin-inline-start:auto;display:flex;gap:28px;align-items:center;font-size:15px;color:#55606c}
.sw{display:flex;gap:5px;margin-top:6px}.sw i{width:38px;height:38px;border-radius:8px;border:1px solid #0002}
h3{font-size:17px;color:#55606c;margin:22px 0 12px}.row{display:flex;gap:22px}
figure{width:315px}img{width:315px;border-radius:30px;display:block;box-shadow:0 0 0 1px #0002,0 10px 30px -14px #0006}
figcaption{text-align:center;font-size:14px;color:#55606c;margin-top:10px}</style>
${DIRS.map((d, k) => `<section id="d${k + 1}"><header><svg viewBox="0 0 92 92">${d.icon}</svg><div><h2>الاتجاه ${d.n} — ${d.name}</h2><p>${d.idea} <b>Clinic IQ · كلينك آي كيو</b></p></div>
<div class="meta"><div>فاتح${sw(d.light)}</div><div>داكن${sw(d.dark)}</div><div style="max-width:250px">الخط: ${d.font}</div></div></header>
${row(k + 1, 'light', 'فاتح')}${row(k + 1, 'dark', 'داكن')}</section>`).join('')}</html>`
fs.writeFileSync(`${out}/board.html`, html)
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 2080, height: 1000 }, deviceScaleFactor: 1.5 })
await p.goto(`file://${out}/board.html`); await p.evaluate(() => document.fonts.ready)
for (const i of [1, 2, 3]) await p.locator('#d' + i).screenshot({ path: `${here}/../direction-${i}.jpg`, type: 'jpeg', quality: 88 })
await b.close()
