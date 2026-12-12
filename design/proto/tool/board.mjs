// يجمع لوحة لكل اتجاه من لقطات النموذج. التشغيل: node tool/board.mjs <مجلد اللقطات> <مجلد node_modules فيه @fontsource/noto-sans-arabic> <مجلد الإخراج>
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module'
const [shots, nm, dest] = process.argv.slice(2).map(p => path.resolve(p))
const { chromium } = createRequire(import.meta.url)('playwright')
const SHOTS = [['home', 'الرئيسية — بطاقة الدور'], ['places', 'المحافظة وقائمة الأماكن'], ['place', 'صفحة المكان'], ['book', 'الحجز'], ['bookings', 'حجوزاتي'], ['account', 'حسابي']]
const DIRS = [
  { k: 'abbasi', n: '١', name: 'عبّاسي', idea: 'طابوق بغداد ونجمته الثمانية — دافئ ومصنوع باليد.',
    traits: ['الخلفية: شبكة نجوم خفيفة ورأس طابوقي', 'البطاقة: كريمية بظلّ دافئ، الصور داخل قوس مدبَّب', 'الأزرار والشرائح: زوايا مقطوعة', 'الشريط: عائم داكن، التبويب الفعّال داخل نجمة', 'الخط: Noto Kufi Arabic للعناوين + Noto Sans Arabic', 'الأيقونات: طبقتان بلون واحد'],
    sw: ['#A84C16', '#C99A2E', '#2B1E16', '#F5EFE6', '#17100B'],
    icon: '<rect width="92" height="92" fill="#A84C16"/><g fill="#FFF8F0"><rect x="22" y="22" width="48" height="48"/><rect x="22" y="22" width="48" height="48" transform="rotate(45 46 46)"/></g><path d="M41 31h10v10h10v10H51v10H41V51H31V41h10z" fill="#A84C16"/>' },
  { k: 'door', n: '٢', name: 'الدور', idea: 'وصل الدور ولوحة «الرقم الحالي» — مسطّح، جريء، الرقم هو البطل.',
    traits: ['الخلفية: ورق مسطّح بلا زخرفة', 'البطاقة: حدّ رفيع بلا ظلّ، وبطاقة الدور وصل مثقوب', 'الأزرار: مستطيلة حبرية؛ الحقول خطّ سفلي', 'الشريط: ملتصق بالحافّة، خطّ كهرماني فوق الفعّال', 'الخط: Vazirmatn بأوزان ثقيلة للأرقام', 'الأيقونات: خطّ سميك بلون الحبر'],
    sw: ['#14193A', '#FFB000', '#F4F2EC', '#FFFFFF', '#0B0E1E'],
    icon: '<rect width="92" height="92" fill="#14193A"/><path d="M18 26h56a4 4 0 0 1 4 4v9a7 7 0 0 0 0 14v9a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4v-9a7 7 0 0 0 0-14v-9a4 4 0 0 1 4-4z" fill="#FFB000"/><text x="46" y="56" text-anchor="middle" font-family="Arial" font-weight="900" font-size="28" fill="#14193A">IQ</text>' },
  { k: 'afia', n: '٣', name: 'عافية', idea: 'ورقة خضراء — هادئ، ناعم، كثير الفراغ.',
    traits: ['الخلفية: وهج أخضر ناعم', 'البطاقة: بيضاء بشكل «الورقة» (زاويتان كبيرتان وزاويتان صغيرتان) وظلّ واسع', 'الأزرار والشرائح: بشكل الورقة نفسه', 'الشريط: ورقة بيضاء ملتصقة، الفعّال حبّة فيها الاسم', 'الخط: Zain', 'الأيقونات: خطّ رفيع أخضر'],
    sw: ['#15733D', '#DDF0E4', '#14231C', '#F3F8F4', '#0A130E'],
    icon: '<rect width="92" height="92" fill="#15733D"/><g fill="none" stroke="#fff" stroke-width="15" stroke-linecap="round"><path d="M46 25v42M25 46h42"/></g><circle cx="46" cy="46" r="5" fill="#15733D"/>' },
]
const face = w => `@font-face{font-family:B;font-weight:${w};src:url(file://${nm}/@fontsource/noto-sans-arabic/files/noto-sans-arabic-arabic-${w}-normal.woff2)}@font-face{font-family:B;font-weight:${w};unicode-range:U+0-24F;src:url(file://${nm}/@fontsource/noto-sans-arabic/files/noto-sans-arabic-latin-${w}-normal.woff2)}`
const row = (d, mode, label) => `<h3>${label}</h3><div class="row">${SHOTS.map(([f, cap]) => `<figure><img src="file://${shots}/${d.k}-${f}-${mode}.png"><figcaption>${cap}</figcaption></figure>`).join('')}</div>`
const html = `<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><style>${face(400)}${face(700)}
*{box-sizing:border-box;margin:0}body{font-family:B;background:#fff;color:#14181d;width:2080px}
section{padding:44px 40px 36px}header{display:flex;align-items:flex-start;gap:26px;margin-bottom:6px}
svg{width:96px;height:96px;border-radius:22px;flex:none}h2{font-size:42px;line-height:1.3}header p{font-size:19px;color:#55606c}
ul{margin-inline-start:auto;columns:2;column-gap:40px;font-size:14.5px;color:#3d4753;line-height:1.9;list-style:none;max-width:980px}
.sw{display:flex;gap:5px;margin-top:10px}.sw i{width:34px;height:34px;border-radius:8px;border:1px solid #0002}
h3{font-size:17px;color:#55606c;margin:22px 0 12px}.row{display:flex;gap:22px}
figure{width:315px}img{width:315px;border-radius:30px;display:block;box-shadow:0 0 0 1px #0002,0 10px 30px -14px #0006}
figcaption{text-align:center;font-size:14px;color:#55606c;margin-top:10px}</style>
${DIRS.map((d, i) => `<section id="d${i + 1}"><header><svg viewBox="0 0 92 92">${d.icon}</svg><div><h2>الاتجاه ${d.n} — ${d.name}</h2><p>${d.idea}</p><div class="sw">${d.sw.map(c => `<i style="background:${c}"></i>`).join('')}</div></div>
<ul>${d.traits.map(t => `<li>${t}</li>`).join('')}</ul></header>${row(d, 'light', 'فاتح')}${row(d, 'dark', 'داكن')}</section>`).join('')}</html>`
fs.writeFileSync(`${shots}/board.html`, html)
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 2080, height: 1000 }, deviceScaleFactor: 1.5 })
await p.goto(`file://${shots}/board.html`); await p.evaluate(() => document.fonts.ready)
for (const i of [1, 2, 3]) await p.locator('#d' + i).screenshot({ path: `${dest}/direction-${i}.jpg`, type: 'jpeg', quality: 88 })
await b.close()
