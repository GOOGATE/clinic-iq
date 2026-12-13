// يجمع لوحة لكل اتجاه من لقطات النموذج. التشغيل: node tool/board.mjs <مجلد اللقطات> <مجلد node_modules فيه @fontsource/noto-sans-arabic> <مجلد الإخراج>
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module'
const [shots, nm, dest] = process.argv.slice(2).map(p => path.resolve(p))
const { chromium } = createRequire(import.meta.url)('playwright')
const SHOTS = [['home', 'الرئيسية — بطاقة الدور'], ['places', 'المحافظة وقائمة الأماكن'], ['place', 'صفحة المكان'], ['book', 'الحجز'], ['bookings', 'حجوزاتي'], ['rate', 'تقييم الزيارة'], ['account', 'حسابي'], ['support', 'تواصل مع الدعم']]
const DIRS = [
  { k: 'door', n: '١', name: 'الدور', idea: 'وصل الدور ولوحة «الرقم الحالي» — كحلي وكهرماني. الخلفية: طبقات حرير هادئة وخطّ كهرماني رفيع تتقدّم عليه نقطة.',
    traits: ['الزجاج: ضباب خلفية على بطاقة الدور والأشرطة؛ بطاقات القوائم زجاج كثيف بلا ضباب', 'بطاقة الدور: وصل كهرماني مثقوب، الرقم 108 والعدّاد يتبدّل حيّاً', 'التأكيد بالضغط المطوّل؛ الخريطة معتمة؛ بلا أثر للّمس', 'الشريط: ملتصق، خطّ كهرماني ينزلق بنبضة', 'الخط: Vazirmatn حتى 900', 'الأيقونات: خطّ سميك بلون واحد'],
    sw: ['#14193A', '#FFB000', '#6C7BFF', '#EFF2FA', '#0B0E20'],
    icon: '<rect width="92" height="92" fill="#14193A"/><path d="M18 26h56a4 4 0 0 1 4 4v9a7 7 0 0 0 0 14v9a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4v-9a7 7 0 0 0 0-14v-9a4 4 0 0 1 4-4z" fill="#FFB000"/><text x="46" y="56" text-anchor="middle" font-family="Arial" font-weight="900" font-size="28" fill="#14193A">IQ</text>' },
  { k: 'abbasi', n: '٢', name: 'عبّاسي', idea: 'طابوق بغداد ونجمته الثمانية — دافئ. الخلفية: شبكة نجوم يمرّ عليها مصباح.',
    traits: ['الزجاج: ضباب خلفية على بطاقة الدور والأشرطة؛ بطاقات القوائم زجاج كثيف بلا ضباب', 'بطاقة الدور: الرقم داخل نجمة ثمانية زجاجية', 'الأزرار والشرائح: زوايا مقطوعة؛ الصور داخل قوس مدبَّب', 'الشريط: عائم داكن، نجمة تنزلق إلى التبويب الفعّال', 'الخط: Noto Kufi Arabic + Noto Sans Arabic', 'الأيقونات: طبقتان بلون واحد'],
    sw: ['#A84C16', '#C99A2E', '#2B1E16', '#F8F0E5', '#1B120B'],
    icon: '<rect width="92" height="92" fill="#A84C16"/><g fill="#FFF8F0"><rect x="22" y="22" width="48" height="48"/><rect x="22" y="22" width="48" height="48" transform="rotate(45 46 46)"/></g><path d="M41 31h10v10h10v10H51v10H41V51H31V41h10z" fill="#A84C16"/>' },
]
const face = w => `@font-face{font-family:B;font-weight:${w};src:url(file://${nm}/@fontsource/noto-sans-arabic/files/noto-sans-arabic-arabic-${w}-normal.woff2)}@font-face{font-family:B;font-weight:${w};unicode-range:U+0-24F;src:url(file://${nm}/@fontsource/noto-sans-arabic/files/noto-sans-arabic-latin-${w}-normal.woff2)}`
const row = (d, mode, label) => `<h3>${label}</h3><div class="row">${SHOTS.map(([f, cap]) => `<figure><img src="file://${shots}/${d.k}-${mode}-${f}.png"><figcaption>${cap}</figcaption></figure>`).join('')}</div>`
const html = `<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><style>${face(400)}${face(700)}
*{box-sizing:border-box;margin:0}body{font-family:B;background:#fff;color:#14181d;width:2400px}
section{padding:44px 40px 36px}header{display:flex;align-items:flex-start;gap:26px;margin-bottom:6px}
svg{width:96px;height:96px;border-radius:22px;flex:none}h2{font-size:42px;line-height:1.3}header p{font-size:19px;color:#55606c}
ul{margin-inline-start:auto;columns:2;column-gap:40px;font-size:14.5px;color:#3d4753;line-height:1.9;list-style:none;max-width:980px}
.sw{display:flex;gap:5px;margin-top:10px}.sw i{width:34px;height:34px;border-radius:8px;border:1px solid #0002}
h3{font-size:17px;color:#55606c;margin:22px 0 12px}.row{display:flex;gap:22px}
figure{width:266px}img{width:266px;border-radius:30px;display:block;box-shadow:0 0 0 1px #0002,0 10px 30px -14px #0006}
figcaption{text-align:center;font-size:14px;color:#55606c;margin-top:10px}</style>
${DIRS.map((d, i) => `<section id="d${i + 1}"><header><svg viewBox="0 0 92 92">${d.icon}</svg><div><h2>الاتجاه ${d.n} — ${d.name}</h2><p>${d.idea}</p><div class="sw">${d.sw.map(c => `<i style="background:${c}"></i>`).join('')}</div></div>
<ul>${d.traits.map(t => `<li>${t}</li>`).join('')}</ul></header>${row(d, 'light', 'فاتح')}${row(d, 'dark', 'داكن')}</section>`).join('')}</html>`
fs.writeFileSync(`${shots}/board.html`, html)
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 2400, height: 1000 }, deviceScaleFactor: 1.5 })
await p.goto(`file://${shots}/board.html`); await p.evaluate(() => document.fonts.ready)
for (const i of [1, 2]) await p.locator('#d' + i).screenshot({ path: `${dest}/direction-${i}.jpg`, type: 'jpeg', quality: 88 })
await b.close()
