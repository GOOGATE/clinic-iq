// يولّد src/icons.g.js: مسارات SVG لأيقونات Phosphor المستعملة فقط (MIT) — يُشغَّل وقت التطوير عند إضافة أيقونة.
// الأسماء تُجمع من الكود نفسه (كل نصّ بين علامتين يطابق اسم أيقونة)، وما في EXTRA.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), src = path.join(here, '../src');
const pkg = [path.join(here, 'node_modules/@phosphor-icons/core/assets'), process.env.PHOSPHOR].filter(Boolean).find(p => p && fs.existsSync(p));
if (!pkg) throw new Error('شغّل npm ci في tools/ أولاً (أو عيّن PHOSPHOR=مسار assets)');
const EXTRA = ['stethoscope', 'baby', 'tooth', 'hand', 'heartbeat', 'eye', 'bone', 'ear', 'heart', 'brain', 'drop', 'smiley', 'flask', 'star', 'ticket', 'check-circle', 'warning-circle', 'info', 'caret-up', 'caret-down', 'caret-up-down', 'caret-left', 'caret-right', 'trend-up', 'trend-down', 'warning', 'question', 'sun', 'moon', 'eye-slash', 'arrow-left', 'arrow-right'];
const files = [...fs.readdirSync(src), ...fs.readdirSync(path.join(src, 'screens')).map(f => 'screens/' + f)].filter(f => f.endsWith('.js') && f !== 'icons.g.js');
const names = new Set(EXTRA);
// كل نصّ قصير بين علامتين يُجرَّب اسمَ أيقونة (الأيقونة قد تُمرَّر وسيطاً)؛ ما ليس ملفّاً في Phosphor يُهمَل أدناه
for (const f of files) { const s = fs.readFileSync(path.join(src, f), 'utf8'); for (const m of s.matchAll(/'([a-z][a-z0-9-]*)'/g)) names.add(m[1]); }
const inner = file => fs.readFileSync(file, 'utf8').replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
const out = {}, miss = [];
for (const n of [...names].sort()) {
  const r = path.join(pkg, 'regular', n + '.svg'), f = path.join(pkg, 'fill', n + '-fill.svg');
  if (!fs.existsSync(r)) continue;   // كلمة ليست اسم أيقونة
  out[n] = inner(r); if (fs.existsSync(f)) out['f:' + n] = inner(f); else miss.push(n);
}
fs.writeFileSync(path.join(src, 'icons.g.js'), `/* مولَّد بـtools/icons.mjs — لا يُعدَّل باليد. Phosphor Icons 2.1.1 (MIT). ${Object.keys(out).length} مساراً. */\nconst ICONS = ${JSON.stringify(out)};\n`);
console.log(`icons: ${Object.keys(out).filter(k => !k.startsWith('f:')).length} أيقونة، ${(fs.statSync(path.join(src, 'icons.g.js')).size / 1024).toFixed(1)}KB`);
