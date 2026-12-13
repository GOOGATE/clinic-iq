// يبني اللوحة إلى site/: خمسة ملفات (index.html, app.js, app.css, csp.txt, icon.svg) — نفس خطوات بناء موقع المالك
// (build.py + build-site.mjs) في سكربت واحد: ضمّ القطع بالترتيب، تضمين الخط base64، ضرب أحجام الخط في --fs،
// رفض eval، تصغير terser، كتابة CSP الصارم، وبصمة v=. لا شبكة وقت البناء.
//   node tools/build.mjs            بناء مصغَّر
//   node tools/build.mjs --dev      بناء مقروء (بلا تصغير)
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import { fileURLToPath } from 'node:url';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), dev = process.argv.includes('--dev');
const out = path.resolve(root, process.argv.find(a => a.startsWith('--out='))?.slice(6) || 'site');
const rd = f => fs.readFileSync(path.join(root, f), 'utf8'), ls = (d, ext) => fs.readdirSync(path.join(root, d)).filter(f => f.endsWith(ext)).sort().map(f => `${d}/${f}`);

// 1) الخط: Vazirmatn (OFL) — عربي + لاتيني، خمسة أوزان، مضمَّن (font-src 'self' data:)
const RANGE = { arabic: 'U+0600-06FF,U+0750-077F,U+0870-088E,U+0890-0891,U+0898-08E1,U+08E3-08FF,U+200C-200E,U+2010-2011,U+204F,U+2E41,U+FB50-FDFF,U+FE70-FE74,U+FE76-FEFC', latin: 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD' };
const fonts = [400, 500, 700, 800, 900].flatMap(w => ['arabic', 'latin'].map(s => `@font-face{font-family:Vazirmatn;font-style:normal;font-weight:${w};font-display:swap;src:url(data:font/woff2;base64,${fs.readFileSync(path.join(root, `assets/fonts/vazirmatn-${s}-${w}-normal.woff2`)).toString('base64')}) format("woff2");unicode-range:${RANGE[s]}}`)).join('\n');

// 2) CSS: الأساس ثم أنماط الشاشات بالترتيب؛ كل font-size بالبكسل يُضرب في --fs (حجم الخط من قائمة الحساب)
let css = [fonts, ...['src/styles.css', ...ls('src/screens', '.css')].map(f => `/* ---- ${f} ---- */\n${rd(f)}`)].join('\n').replace(/font-size:\s*([\d.]+)px/g, 'font-size:calc($1px * var(--fs, 1))');

// 3) JS: الدرع أولاً ثم morphdom ثم التطبيق بالترتيب، ثم render() للإقلاع
const shim = rd('src/csp-shim.js'), vendor = rd('vendor/morphdom-umd.min.js');
const parts = ['src/icons.g.js', 'src/data.js', 'src/i18n.js', 'src/core.js', 'src/xlsx.js', ...ls('src/screens', '.js'), 'src/backdrop.js'];
let app = parts.map(f => `/* ---- ${f} ---- */\n${rd(f)}`).join('\n') + '\nboot();\n';
// --release: بناء الربط بالخادم — يرفض أي أثر لنسخة العرض (دخول شكلي، بيانات مختلَقة)
if (process.argv.includes('--release') && /\bDEMO\b/.test(app)) throw new Error('release: ما زالت نسخة العرض في الكود (DEMO / data.js) — اربط /v1 واحذفها أولاً');
for (const [name, code] of [['vendor', vendor], ['app', app]]) if (/\beval\(|new Function\(/.test(code)) throw new Error(`${name}: eval/new Function ممنوع (CSP)`);
// xlsx.js مستثنى: style="thin" فيه XML داخل ملف Excel لا HTML
for (const f of parts.filter(f => f !== 'src/xlsx.js')) if (/\sstyle="/.test(rd(f).replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, ''))) throw new Error(`${f}: style="…" ممنوع — استعمل data-css`);
let shimOut = shim;
if (!dev) {
  const { minify } = await import(path.join(root, 'tools/node_modules/terser/main.js'));
  app = (await minify(app, { ecma: 2022, toplevel: true, compress: { passes: 2, drop_debugger: true }, mangle: { toplevel: true }, format: { comments: false, ascii_only: true } })).code;
  shimOut = (await minify(shim, { compress: true, mangle: true })).code;
}
const js = `${shimOut}\n${vendor}\n;${app}`;
const v = crypto.createHash('sha256').update(js + css).digest('hex').slice(0, 10);

// 4) CSP — بحرفه من موقع المالك: لا inline، لا eval، لا CDN
const csp = "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self'; media-src 'self' data: blob:; worker-src 'self' blob:; manifest-src 'self'; object-src 'none'; base-uri 'none'; form-action 'self'; frame-src 'none'";
const html = rd('src/index.html')
  .replace('__HEAD__', `<meta http-equiv="Content-Security-Policy" content="${csp}">\n<link rel="icon" href="icon.svg">\n<link rel="stylesheet" href="app.css?v=${v}">`)
  .replace('__SCRIPT__', `<script src="app.js?v=${v}"></script>`);
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, 'index.html'), html); fs.writeFileSync(path.join(out, 'app.js'), js); fs.writeFileSync(path.join(out, 'app.css'), css);
fs.writeFileSync(path.join(out, 'csp.txt'), csp + "; frame-ancestors 'none'\n"); fs.copyFileSync(path.join(root, 'assets/icon.svg'), path.join(out, 'icon.svg'));
console.log(`v=${v}  app.js ${(js.length / 1024).toFixed(0)}KB  app.css ${(css.length / 1024).toFixed(0)}KB${dev ? '  (dev)' : ''}`);
