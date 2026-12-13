// فحوص اللوحة المبنيّة (site/) في Chromium تحت CSP الحقيقي: الدخول بخطوتين، الجدول، إطفاء مكان، نموذج المكان، الحسابات،
// لوحة الأوامر، حبس التركيز، ومنع حقن HTML. يفشل عند أي خطأ كونسول أو مخالفة CSP.   node tools/check.mjs [--site=مجلد]
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import assert from 'node:assert/strict'; import { fileURLToPath } from 'node:url'; import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const root = path.resolve(process.argv.find(a => a.startsWith('--site='))?.slice(7) || path.join(path.dirname(fileURLToPath(import.meta.url)), '../site'));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml' };
const csp = fs.readFileSync(path.join(root, 'csp.txt'), 'utf8').trim();
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname).replace(/^\/$/, '/index.html')); if (!f.startsWith(root) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Content-Security-Policy': csp, 'X-Content-Type-Options': 'nosniff' }); fs.createReadStream(f).pipe(r); }).listen(0);
const base = `http://127.0.0.1:${srv.address().port}/?now=2026-12-13&still&lang=ar&theme=light`;
const br = await chromium.launch(), pg = await br.newPage({ viewport: { width: 1440, height: 900 } }), errors = [];
pg.on('console', m => { if (m.type() === 'error') errors.push(m.text()); }); pg.on('pageerror', e => errors.push(e.message)); pg.on('dialog', d => { errors.push('dialog: ' + d.message()); d.dismiss(); });
const idle = () => pg.waitForFunction(() => !document.querySelector('.sk, .tb-sk, .btn.busy, .tb.is-loading'), null, { timeout: 8000 });
const step = async (name, fn) => { try { await fn(); console.log('  ✓ ' + name); } catch (e) { console.log('  ✗ ' + name + '\n    ' + String(e.message).split('\n')[0]); errors.push(name); } };

console.log('الدخول');
await pg.goto(base);
await step('كلمة مرور قصيرة تُرفض برسالة واحدة ولا تبقى في الحقل', async () => {
  await pg.fill('#li-ph', '07700000001'); await pg.fill('#li-pw', 'short'); await pg.click('[data-a=liSend]'); await pg.waitForSelector('.err-msg');
  assert.equal(await pg.inputValue('#li-pw'), ''); assert.ok(!(await pg.content()).includes('short'));
});
await step('خطوتان: كلمة المرور ثم رمز من ستّ خانات (لصق/كتابة) تُدخل إلى الرئيسية', async () => {
  await pg.fill('#li-pw', 'correct-horse'); await pg.keyboard.press('Enter'); await pg.waitForSelector('[data-otp="0"]');
  await pg.click('[data-otp="0"]'); await pg.keyboard.type('123456', { delay: 15 }); await pg.waitForSelector('.tk-main'); await idle();
});
await step('الرئيسية: وصل اليوم وأرقام الشهر والرسوم ظاهرة', async () => { assert.equal(await pg.locator('.tk-stub').count(), 5); assert.equal(await pg.locator('.kpi').count(), 4); assert.ok(await pg.locator('svg.ch').count() >= 1); });

console.log('لوحة الأوامر ولوحة المفاتيح');
await step('Ctrl+K ثم كتابة ثم Enter ينتقل إلى الأماكن', async () => { await pg.keyboard.press('Control+k'); await pg.waitForSelector('.palette'); await pg.keyboard.type('الأماكن'); await pg.keyboard.press('Enter'); await pg.waitForSelector('[data-page=places]'); await idle(); });

console.log('الأماكن');
const rows = () => pg.locator('.tbl tbody tr.row-a');
await step('صفحة من الخادم: 25 صفّاً لا الجدول كلّه', async () => assert.equal(await rows().count(), 25));
await step('البحث والتصفية يغيّران النتائج ويعيدان إلى الصفحة 1', async () => {
  await pg.click('.pager button[data-v="2"]'); await idle(); await pg.selectOption('[data-in="tb.places.filters.type"]', 'lab'); await idle();
  assert.ok((await pg.locator('.tbl tbody').innerText()).includes('مختبر')); assert.ok(await pg.locator('.pager button.on').innerText() === '١');
  await pg.fill('.tb-search input', 'دجلة'); await idle(); const n = await rows().count(); assert.ok(n > 0 && n < 25); await pg.click('[data-a=tbClear]'); await idle();
});
await step('الفرز يعكس الاتجاه', async () => { await pg.click('.th-sort[data-v=month]'); await idle(); const a = await rows().first().innerText(); await pg.click('.th-sort[data-v=month]'); await idle(); assert.notEqual(a, await rows().first().innerText()); });
await step('إطفاء مكان يطلب سبباً ثم يخفيه', async () => {
  const sw = rows().first().locator('[role=switch]'); assert.equal(await sw.getAttribute('aria-checked'), 'true'); await sw.click(); await pg.waitForSelector('.cf');
  assert.equal(await pg.locator('[data-a=confirmYes]').getAttribute('aria-disabled'), 'true'); await pg.locator('[data-a=confirmYes]').click({ force: true }); assert.ok(await pg.locator('.cf').count(), 'زرّ معطَّل نفّذ الفعل'); await pg.fill('[data-in="confirm.reason"]', 'طلب صاحب المكان'); await pg.click('[data-a=confirmYes]'); await pg.waitForSelector('.toast'); await idle();
  await pg.selectOption('[data-in="tb.places.filters.on"]', 'false'); await idle(); assert.ok(await rows().count() > 0); await pg.click('[data-a=tbClear]'); await idle();
});
await step('نموذج المكان: الحفظ الفارغ يؤشّر الحقول، والتركيز محبوس داخل النافذة', async () => {
  await pg.click('[data-a=placeNew]'); await pg.waitForSelector('.modal.lg'); await pg.click('[data-a=placeSave]'); await pg.waitForSelector('.modal .err-msg'); assert.ok(await pg.locator('.modal .err-msg').count() >= 5);
  for (let i = 0; i < 60; i++) await pg.keyboard.press('Tab'); assert.ok(await pg.evaluate(() => !!document.activeElement.closest('#ov')));
});
const evil = '<img src=x onerror=alert(1)>عيادة الفحص';
await step('حفظ مكان صحيح؛ والاسم الذي فيه HTML يُرسم نصّاً لا عنصراً', async () => {
  await pg.fill('[data-in="f.place.name"]', evil); await pg.fill('[data-in="f.place.owner"]', 'سلام كريم العبيدي'); await pg.selectOption('[data-in="f.place.spec"]', 'dental'); await pg.selectOption('[data-in="f.place.gov"]', 'basra');
  await pg.selectOption('[data-in="f.place.district"]', 'العشار'); await pg.fill('[data-in="f.place.address"]', 'شارع الكورنيش قرب الجسر'); await pg.fill('#ph0', '07700000123'); await pg.fill('[data-in="f.place.fee"]', '25000');
  await pg.click('.pin-map', { position: { x: 60, y: 60 } }); await pg.click('[data-a=placePhoneAdd]'); assert.equal(await pg.locator('.ph-row').count(), 2);
  await pg.click('[data-a=placeSave]'); await pg.waitForSelector('.modal', { state: 'detached' }); await idle(); await pg.fill('.tb-search input', 'عيادة الفحص'); await idle();
  assert.equal(await rows().count(), 1); assert.equal(await pg.locator('.tbl img').count(), 0); assert.ok((await rows().first().innerText()).includes('<img'));
});
await step('إغلاق نموذج فيه تعديل يسأل أولاً', async () => { await rows().first().click(); await pg.waitForSelector('.modal.lg'); await pg.fill('[data-in="f.place.address"]', 'عنوان آخر للتجربة'); await pg.keyboard.press('Escape'); await pg.waitForSelector('.cf'); await pg.click('[data-a=confirmYes]'); await pg.waitForSelector('.modal', { state: 'detached' }); });
await step('حسابات المكان: إنشاء حساب، ثم إيقافه بسبب', async () => {
  await pg.click('[data-a=placeAccounts]'); await pg.waitForSelector('.drawer'); await idle(); await pg.click('[data-a=accFormOn]'); await pg.click('[data-a=accCreate]'); await pg.waitForSelector('.drawer .err-msg');
  await pg.fill('[data-in="f.acc.name"]', 'زينب حسن الربيعي'); await pg.fill('[data-in="f.acc.phone"]', '07700000456'); await pg.click('[data-a=accCreate]'); await pg.waitForSelector('.ac'); await idle();
  assert.ok((await pg.locator('.ac-list').innerText()).includes('زينب')); await pg.locator('[data-a=accToggle]').first().click(); await pg.fill('[data-in="confirm.reason"]', 'ترك العمل'); await pg.click('[data-a=confirmYes]'); await pg.waitForSelector('.ac.off');
  await pg.keyboard.press('Escape'); await pg.waitForSelector('.drawer', { state: 'detached' });
});

console.log('اللغة والسمة');
await step('التبديل إلى الإنجليزية يقلب الاتجاه والأرقام، والداكن يبدّل الألوان', async () => {
  await pg.click('.topline [data-a=lang]'); await idle(); assert.equal(await pg.getAttribute('html', 'dir'), 'ltr'); assert.ok(/\d/.test(await pg.locator('.tb-count').innerText()));
  await pg.click('.topline [data-a=theme]'); assert.ok(await pg.evaluate(() => document.documentElement.classList.contains('dark')));
});
await step('التركيز يعود إلى الزرّ الذي فتح النافذة بعد Esc، والحقول مسمّاة', async () => {
  await pg.click('.side-nav [data-v=places]'); await idle(); await pg.focus('[data-a=placeNew]'); await pg.keyboard.press('Enter'); await pg.waitForSelector('.modal.lg');
  const unnamed = await pg.evaluate(() => [...document.querySelectorAll('#ov input:not([type=file]), #ov select, #ov textarea')].filter(el => !el.labels?.length && !el.getAttribute('aria-label')).length); assert.equal(unnamed, 0);
  await pg.keyboard.press('Escape'); await pg.waitForSelector('.modal', { state: 'detached' }); assert.equal(await pg.evaluate(() => document.activeElement?.dataset?.a), 'placeNew');
  await pg.click('.su'); await pg.waitForSelector('.menu'); assert.ok(await pg.evaluate(() => !!document.activeElement.closest('.menu'))); await pg.keyboard.press('Escape');
});
await step('كل صفحات القائمة تفتح بلا خطأ', async () => { for (const a of await pg.locator('.side-nav .sn').all()) { await a.click(); await idle(); } });

await br.close(); srv.close();
const bad = errors.filter(Boolean);
if (bad.length) { console.error('\nفشل:\n' + bad.join('\n')); process.exit(1); }
console.log('\nكل الفحوص نجحت');
