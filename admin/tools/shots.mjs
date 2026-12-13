// يشغّل اللوحة المبنيّة (site/) في Chromium ويلتقط الشاشات فاتحاً وداكناً، ويفشل عند أي خطأ في الكونسول أو مخالفة CSP.
//   node tools/shots.mjs <مجلد الإخراج> [صفحة،صفحة…] [--lang=en] [--site=مجلد البناء]
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const root = path.resolve(process.argv.find(a => a.startsWith('--site='))?.slice(7) || path.join(path.dirname(fileURLToPath(import.meta.url)), '../site')), outDir = path.resolve(process.argv[2] || 'shots');
const pages = (process.argv[3] && !process.argv[3].startsWith('--') ? process.argv[3] : 'login,home,places').split(','), lang = process.argv.find(a => a.startsWith('--lang='))?.slice(7) || 'ar';
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml' };
const csp = fs.readFileSync(path.join(root, 'csp.txt'), 'utf8').trim();
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname).replace(/^\/$/, '/index.html')); if (!f.startsWith(root) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Content-Security-Policy': csp }); fs.createReadStream(f).pipe(r); }).listen(0);
const base = `http://127.0.0.1:${srv.address().port}/`;
fs.mkdirSync(outDir, { recursive: true });
const br = await chromium.launch(), errors = [];
for (const theme of ['light', 'dark']) {
  const pg = await br.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, locale: 'en-GB' });
  pg.on('console', m => { if (m.type() === 'error') errors.push(`[${theme}] ${m.text()}`); }); pg.on('pageerror', e => errors.push(`[${theme}] ${e.message}`));
  for (const p of pages) {
    await pg.goto(`${base}?now=2026-12-13&still&theme=${theme}&lang=${lang}${p === 'login' ? '' : `&demo&page=${p}`}`);
    await pg.waitForFunction(() => !document.querySelector('.sk, .tb-sk') && document.querySelector('#app > *'), null, { timeout: 8000 }).catch(() => errors.push(`[${theme}] ${p}: بقي يحمّل`));
    await pg.waitForTimeout(700);
    await pg.screenshot({ path: path.join(outDir, `${p}-${theme}${lang === 'ar' ? '' : '-' + lang}.png`) });
  }
  await pg.close();
}
await br.close(); srv.close();
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`shots ok → ${outDir}`);
