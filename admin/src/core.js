/* ============ core.js — قلب اللوحة ============
   المعمارية مأخوذة من موقع المالك: حالة واحدة S، كل شاشة دالّة تُرجع HTML نصّاً، render() يدمجه بـmorphdom،
   والأحداث مفوَّضة: data-a="فعل" (في A)، data-in="مسار.في.S"، data-k (يحفظ التركيز)، data-sk (يحفظ التمرير).
   لا style="" في أي مكان (CSP): نكتب data-css وcsp-shim يطبّقه. وكل نصّ يُرسم يمرّ بـesc() بلا استثناء. */
const $ = (q, el = document) => el.querySelector(q);
const store = {
  get(k, d) { try { const v = localStorage.getItem('cq.' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('cq.' + k, JSON.stringify(v)); } catch { /* تخزين مغلق: نكمل بلا حفظ */ } },
};
const QS = new URLSearchParams(location.search);
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;

const S = {
  lang: QS.get('lang') || store.get('lang', 'ar'),
  theme: QS.get('theme') || store.get('theme', matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'),
  fs: store.get('fs', '100'), digits: store.get('digits', 'auto'), motion: store.get('motion', 'on'),
  authed: false, page: 'home',
  login: { step: 'phone', phone: '', code: '', err: '', busy: false, left: 0, show: false },
  modal: null, drawer: null, confirm: null, menu: null, palette: null,
  tb: {},   // حالة كل جدول: صفحة، فرز، بحث، تصفيات
  f: {},    // نماذج مفتوحة
  v: {},    // اختيارات الشاشات (فترة، تبويب…)
};
let FR = { page: 1 };          // أعلام «دخول» لمرّة واحدة: page / modal / drawer
const PAGES = {}, MODALS = {}, DRAWERS = {}, A = {}, AFTER = [];
const NAV = [];                // تملؤه الشاشات: { id, ico, group, count?() }

/* ---------------------------------------------------------------- أدوات صغيرة */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const ar = () => S.lang === 'ar';
// نصّ الواجهة باللغة الحالية؛ والأرقام المكتوبة داخل النصّ نفسه («آخر 30 يوماً») تتبع نظام الأرقام
const t = (k, ...a) => {
  const v = Object.hasOwn(T, k) ? T[k] : null; if (!v) return esc(k);   // مفتاح مجهول (قد يأتي من بيانات): يُرسم نصّاً مهرَّباً
  let s = v[ar() ? 1 : 0]; if (ar() && S.digits !== 'latn') s = s.replace(/\d/g, c => '٠١٢٣٤٥٦٧٨٩'[c]);
  // مرور واحد بدالّة: قيمة فيها «$&» أو «{1}» لا تُفسَّر
  return a.length ? s.replace(/\{([0-9٠-٩])\}/g, (all, i) => { const n = '٠١٢٣٤٥٦٧٨٩'.indexOf(i) >= 0 ? '٠١٢٣٤٥٦٧٨٩'.indexOf(i) : +i; return n < a.length ? a[n] : all; }) : s;
};
const L = o => (o ? (ar() ? o.ar : o.en || o.ar) : '');
const getPath = (o, p) => p.split('.').reduce((x, k) => (x == null ? x : x[k]), o);
const setPath = (o, p, v) => { const ks = p.split('.'), last = ks.pop(); ks.reduce((x, k) => (x[k] ??= {}), o)[last] = v; };
// الأرقام حسب لغة الواجهة (قرار المالك) — أو لاتينية دائماً من الإعدادات
const nu = () => (S.digits === 'latn' || !ar() ? 'latn' : 'arab');
const loc = () => `${ar() ? 'ar-IQ' : 'en-GB'}-u-nu-${nu()}`;
const fmt = (n, d = 0) => new Intl.NumberFormat(loc(), { maximumFractionDigits: d, minimumFractionDigits: d }).format(n ?? 0);
const digits = s => (nu() === 'arab' ? String(s).replace(/\d/g, c => '٠١٢٣٤٥٦٧٨٩'[c]) : String(s));
const iqd = n => `<span class="num">${fmt(n)}</span> <small class="cur">${t('iqd')}</small>`;
const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
const TZ = { timeZone: 'Asia/Baghdad' };
const dDay = d => new Intl.DateTimeFormat(loc(), { ...TZ, day: 'numeric', month: 'long', year: 'numeric' }).format(d);
const dShort = d => new Intl.DateTimeFormat(loc(), { ...TZ, day: 'numeric', month: 'short' }).format(d);
const dWeek = d => new Intl.DateTimeFormat(loc(), { ...TZ, weekday: 'long', day: 'numeric', month: 'long' }).format(d);
const dTime = d => new Intl.DateTimeFormat(loc(), { ...TZ, hour: 'numeric', minute: '2-digit', hour12: true }).format(d);
const dFull = d => `${dShort(d)} · ${dTime(d)}`;
const rel = d => { const m = Math.round((NOW - d) / 6e4); return m < 1 ? t('now') : m < 60 ? t('minAgo', fmt(m)) : m < 1440 ? t('hrAgo', fmt(Math.round(m / 60))) : m < 43200 ? t('dayAgo', fmt(Math.round(m / 1440))) : dDay(d); };
const govName = id => L(GOVS.find(g => g.id === id));
const specName = id => L(SPECS.find(x => x.id === id));
// هاتف أو رقم مرجعي: يبقى من اليسار إلى اليمين. علامة LRM بعد كل مسافة تمنع انقلاب مجموعات الأرقام العربية
const ltr = s => `<span class="ltr num" dir="ltr">${esc(digits(s)).replace(/ /g, ' \u200E')}</span>`;

// أيقونة Phosphor مضمَّنة (icons.g.js يُولَّد وقت البناء من الأسماء المستعملة)
const ic = (name, size = 20, cls = '', fill = false) => {
  const p = ICONS[(fill ? 'f:' : '') + name] || ICONS[name];
  return `<svg class="ic ${cls}" width="${size}" height="${size}" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" focusable="false">${p || '<rect x="48" y="48" width="160" height="160" rx="24" opacity=".25"/>'}</svg>`;
};

/* ---------------------------------------------------------------- قطع الواجهة (HTML نصّاً) */
const head = (title, sub = '', actions = '') => `<header class="page-head"><div><h1>${esc(title)}</h1>${sub ? `<p>${sub}</p>` : ''}</div>${actions ? `<div class="head-actions">${actions}</div>` : ''}</header>`;
// زرّ: kind = primary | glass | ghost | danger
const btn = (label, { a = '', kind = 'glass', ico = '', sm = false, attrs = '', dis = false, busy = false, title = '' } = {}) =>
  `<button type="button" class="btn btn-${kind}${sm ? ' sm' : ''}${label ? '' : ' icon'}${busy ? ' busy' : ''}" ${a ? `data-a="${a}"` : ''} ${attrs} ${dis || busy ? 'aria-disabled="true"' : ''} ${title ? `title="${esc(title)}" aria-label="${esc(title)}"` : ''}>${busy ? '<i class="spin"></i>' : ico ? ic(ico, sm ? 16 : 18) : ''}${label ? `<span>${esc(label)}</span>` : ''}</button>`;
// الحقل: التسمية تُربط بأول تحكّم في inner (بمعرّفه)، والخطأ يُربط به (aria-invalid + aria-describedby)، والإلزامي aria-required
const field = (lbl, inner, { req = false, err = '', hint = '', id = '' } = {}) => {
  const cid = id || (/<(?:input|select|textarea)\b[^>]*\bid="([^"]+)"/.exec(inner) || [])[1] || '', eid = cid ? `e-${cid}` : '';
  if (cid && (err || req)) inner = inner.replace(/<(input|select|textarea)\b/, m => `${m}${req ? ' aria-required="true"' : ''}${err ? ` aria-invalid="true" aria-describedby="${eid}"` : ''}`);
  return `<div class="field${err ? ' has-err' : ''}"><label ${cid ? `for="${cid}"` : ''}>${esc(lbl)}${req ? `<span class="req" aria-hidden="true">*</span>` : ''}</label>${inner}${err ? `<p class="err-msg" ${eid ? `id="${eid}"` : ''} role="alert">${esc(err)}</p>` : hint ? `<p class="hint">${esc(hint)}</p>` : ''}</div>`;
};
const inp = (path, { type = 'text', ph = '', attrs = '', cls = '', id = '' } = {}) =>
  `<input class="input ${cls}" type="${type}" ${/\bid=/.test(attrs) ? '' : `id="${id || 'i-' + path}"`} data-in="${path}" data-k="${path}" value="${esc(getPath(S, path) ?? '')}" placeholder="${esc(ph)}" ${attrs}>`;
const area = (path, { ph = '', rows = 4, attrs = '' } = {}) => `<textarea class="input" rows="${rows}" ${/\bid=/.test(attrs) ? '' : `id="i-${path}"`} data-in="${path}" data-k="${path}" placeholder="${esc(ph)}" ${attrs}>${esc(getPath(S, path) ?? '')}</textarea>`;
// قائمة: options = [[value, label], …]
const sel = (path, options, { attrs = '', cls = '', all = '' } = {}) => {
  const cur = String(getPath(S, path) ?? '');
  return `<select class="select ${cls}" ${/\bid=/.test(attrs) ? '' : `id="i-${path}"`} data-in="${path}" data-k="${path}" ${attrs}>${all ? `<option value=""${cur === '' ? ' selected' : ''}>${esc(all)}</option>` : ''}${options.map(([v, l]) => `<option value="${esc(v)}"${String(v) === cur ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select>`;
};
const seg = (path, options, { cls = '', label = '' } = {}) => {
  const cur = String(getPath(S, path) ?? '');
  return `<div class="seg ${cls}" role="group" ${label ? `aria-label="${esc(label)}"` : ''}>${options.map(([v, l, n]) => `<button type="button" class="${String(v) === cur ? 'on' : ''}" aria-pressed="${String(v) === cur}" data-a="set" data-p="${path}" data-v="${esc(v)}">${esc(l)}${n != null ? `<b class="cnt num">${fmt(n)}</b>` : ''}</button>`).join('')}</div>`;
};
const sw = (on, a, attrs = '', label = '') => `<button type="button" role="switch" aria-checked="${!!on}" class="sw${on ? ' on' : ''}" data-a="${a}" ${attrs} ${label ? `aria-label="${esc(label)}"` : ''}><i></i></button>`;
// حالة بمربّع صغير كما في التطبيق: tone = ok | warn | bad | mute | info | accent
const st = (tone, txt) => `<span class="st st-${tone}"><i></i>${esc(txt)}</span>`;
const tag = txt => `<span class="tag">${esc(txt)}</span>`;
const STATUS_TONE = { booked: 'info', arrived: 'accent', with_doctor: 'accent', done: 'ok', no_show: 'bad', cancelled: 'mute' };
const bookSt = s => st(STATUS_TONE[s], t('bs.' + s));
// خمس نجوم تمتلئ بالمعدّل + العدد مقرَّباً — نفس قاعدة التطبيق
const votesLabel = n => (n < 10 ? fmt(n) : '+' + fmt(n >= 1000 ? Math.floor(n / 1000) * 1000 : n >= 100 ? Math.floor(n / 100) * 100 : Math.floor(n / 10) * 10));
const stars = (avg, votes, size = 14) => {
  const row = c => `<span class="${c}">${ic('star', size, '', true).repeat(5)}</span>`;
  return `<span class="stars" role="img" aria-label="${esc(t('rateAria', fmt(avg, 1), votes == null ? '' : votesLabel(votes)))}"><span class="stars-b">${row('s0')}<span class="s1w" data-css="width:${(avg / 5) * 100}%">${row('s1')}</span></span>${votes == null ? '' : `<b class="num" dir="ltr">${votesLabel(votes)}</b>`}</span>`;
};
const empty = (ico, h, p = '', cta = '') => `<div class="empty"><div class="e-ico">${ic(ico, 28)}</div><h4>${esc(h)}</h4>${p ? `<p>${esc(p)}</p>` : ''}${cta}</div>`;
const errBox = (retryA, attrs = '') => `<div class="empty err" role="alert"><div class="e-ico">${ic('wifi-slash', 28)}</div><h4>${t('loadFail')}</h4><p>${t('loadFailP')}</p>${btn(t('retry'), { a: retryA, ico: 'arrow-clockwise', attrs })}</div>`;
const sk = (w = '100%', h = 14) => `<i class="sk" data-css="width:${w};height:${h}px"></i>`;
const avatar = name => `<span class="avatar" aria-hidden="true">${esc(String(name).trim()[0] || '؟')}</span>`;
const kv = rows => `<dl class="kv">${rows.filter(Boolean).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${v}</dd></div>`).join('')}</dl>`;

/* ---------------------------------------------------------------- تحميل بيانات شاشة (غير الجداول)
   need('مفتاح', () => api.x()) يُرجع القيمة إن وصلت، وإلا undefined ويبدأ الجلب ثم يعيد الرسم. */
const D = {};
function need(key, fn) { const c = (D[key] ??= {}); if (!c.p) c.p = fn().then(v => { c.v = v; c.err = null; rerender(); }, e => { c.err = e; rerender(); }); return c.v; }
const failed = key => !!D[key]?.err;
// fresh: يعيد الجلب ويُبقي القيمة القديمة ظاهرة حتى تصل الجديدة (لا وميض هيكل)؛ drop يمسحها (عند الخروج)
function fresh(prefix = '', drop = false) { for (const k in D) if (k.startsWith(prefix)) { if (drop) delete D[k]; else { D[k].p = null; D[k].err = null; } } }
A.retry = d => { fresh(d.id); render(); };

/* ---------------------------------------------------------------- الرسوم — SVG باليد (كما في تقارير المصدر): خفيفة وتُطبع متّجهات */
function chCols(series, { h = 200, money = false, cls = '' } = {}) {
  // series: [{ label, v, v2? }] — v2 عمود ثانٍ أدكن فوق الأول (مثل: الحضور من الحجوزات)
  const W = 720, pad = 26, n = series.length, max = Math.max(1, ...series.map(x => x.v)), bw = (W - pad * 2) / n, rtl = ar();
  const X = i => pad + (rtl ? n - 1 - i : i) * bw, Y = v => h - 22 - (v / max) * (h - 40);
  const ticks = [0, .5, 1].map(f => `<line x1="${pad}" x2="${W - pad}" y1="${Y(max * f)}" y2="${Y(max * f)}" class="ch-grid"/><text x="${rtl ? W - pad + 4 : pad - 4}" y="${Y(max * f) + 3}" class="ch-ax" text-anchor="end">${esc(fmt(money ? (max * f) / 1000 : max * f))}</text>`).join('');
  const step = Math.ceil(n / 8);
  return `<svg class="ch ${cls}" viewBox="0 0 ${W} ${h}" role="img" aria-label="${esc(series.map(x => `${x.label}: ${fmt(x.v)}`).slice(-7).join('، '))}">${ticks}${series.map((x, i) =>
    `<g class="ch-col"><title>${esc(x.label)} — ${esc(fmt(x.v))}${x.v2 != null ? ` / ${esc(fmt(x.v2))}` : ''}</title><rect x="${X(i) + bw * .18}" y="${Y(x.v)}" width="${bw * .64}" height="${Math.max(0, h - 22 - Y(x.v))}" rx="${Math.min(5, bw * .2)}" class="c0"/>${x.v2 != null ? `<rect x="${X(i) + bw * .18}" y="${Y(x.v2)}" width="${bw * .64}" height="${Math.max(0, h - 22 - Y(x.v2))}" rx="${Math.min(5, bw * .2)}" class="c1"/>` : ''}${i % step === 0 ? `<text x="${X(i) + bw / 2}" y="${h - 6}" class="ch-ax" text-anchor="middle">${esc(x.short ?? x.label)}</text>` : ''}</g>`).join('')}</svg>`;
}
function chLine(lines, labels, { h = 200 } = {}) {
  // lines: [{ name, vals, cls }] — الخطّ الأول يُملأ تحته
  const W = 720, pad = 30, n = labels.length, max = Math.max(1, ...lines.flatMap(l => l.vals)), rtl = ar();
  const X = i => pad + ((rtl ? n - 1 - i : i) / Math.max(1, n - 1)) * (W - pad * 2), Y = v => h - 22 - (v / max) * (h - 40);
  const path = vals => vals.map((v, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)} ${Y(v).toFixed(1)}`).join(' ');
  const step = Math.ceil(n / 7);
  return `<svg class="ch" viewBox="0 0 ${W} ${h}" role="img" aria-label="${esc(lines.map(l => `${l.name}: ${fmt(l.vals.reduce((a, b) => a + b, 0))}`).join('، '))}">${[0, .5, 1].map(f => `<line x1="${pad}" x2="${W - pad}" y1="${Y(max * f)}" y2="${Y(max * f)}" class="ch-grid"/><text x="${rtl ? W - pad + 4 : pad - 4}" y="${Y(max * f) + 3}" class="ch-ax" text-anchor="end">${esc(fmt(max * f))}</text>`).join('')}
  <path d="${path(lines[0].vals)} L${X(n - 1)} ${h - 22} L${X(0)} ${h - 22} Z" class="ch-fill"/>${lines.map(l => `<path d="${path(l.vals)}" class="ch-ln ${l.cls || ''}"/>`).join('')}
  ${labels.map((lb, i) => (i % step === 0 ? `<text x="${X(i)}" y="${h - 6}" class="ch-ax" text-anchor="middle">${esc(lb)}</text>` : '')).join('')}
  ${labels.map((lb, i) => `<g class="ch-pt"><title>${esc(lb)} — ${lines.map(l => `${esc(l.name)}: ${esc(fmt(l.vals[i]))}`).join(' · ')}</title><rect x="${X(i) - (W - pad * 2) / n / 2}" y="0" width="${(W - pad * 2) / n}" height="${h - 22}" fill="transparent"/><circle cx="${X(i)}" cy="${Y(lines[0].vals[i])}" r="3.5"/></g>`).join('')}</svg>`;
}
function chDonut(parts, center = '') {
  // parts: [{ label, v, cls }]
  const total = parts.reduce((a, p) => a + p.v, 0) || 1, R = 54, C = 2 * Math.PI * R; let off = 0;
  return `<div class="donut"><svg viewBox="0 0 140 140" role="img" aria-label="${esc(parts.map(p => `${p.label} ${pct(p.v, total)}%`).join('، '))}"><circle cx="70" cy="70" r="${R}" class="dn-bg"/>${parts.map(p => { const len = (p.v / total) * C, s = `<circle cx="70" cy="70" r="${R}" class="dn ${p.cls}" stroke-dasharray="${Math.max(0, len - 3)} ${C}" stroke-dashoffset="${-off}" transform="rotate(-90 70 70)"><title>${esc(p.label)} — ${pct(p.v, total)}%</title></circle>`; off += len; return s; }).join('')}</svg><div class="dn-c">${center}</div>
  <ul class="legend">${parts.map(p => `<li><i class="lg ${p.cls}"></i><span>${esc(p.label)}</span><b class="num">${esc(fmt(pct(p.v, total)))}%</b></li>`).join('')}</ul></div>`;
}
const chBars = (rows, max = Math.max(1, ...rows.map(x => x.v))) => `<ul class="hbars">${rows.map(x => `<li><span class="hb-l">${esc(x.label)}</span><span class="hb-t"><i data-css="width:${Math.max(2, (x.v / max) * 100)}%"></i></span><b class="num">${x.text ?? esc(fmt(x.v))}</b></li>`).join('')}</ul>`;
const spark = (vals, cls = '') => { const W = 120, H = 34, max = Math.max(1, ...vals), min = Math.min(...vals), n = vals.length, rtl = ar(); return `<svg class="spark ${cls}" viewBox="0 0 ${W} ${H}" aria-hidden="true"><path d="${vals.map((v, i) => `${i ? 'L' : 'M'}${(((rtl ? n - 1 - i : i) / (n - 1)) * W).toFixed(1)} ${(H - 3 - ((v - min) / (max - min || 1)) * (H - 6)).toFixed(1)}`).join(' ')}"/></svg>`; };
const delta = (cur, prev, goodUp = true) => { if (!prev) return ''; const d = Math.round(((cur - prev) / prev) * 100), up = d >= 0; return `<span class="delta ${up === goodUp ? 'good' : 'bad'}" title="${esc(t('vsPrev'))}">${ic(up ? 'trend-up' : 'trend-down', 14)}<span class="num" dir="ltr">${up ? '+' : '−'}${esc(fmt(Math.abs(d)))}%</span></span>`; };

/* ---------------------------------------------------------------- محرّك الجداول — الصفحات من «الخادم»، لا يُحمَّل الجدول كلّه أبداً
   def = { kind, cols:[{ h, k?, sort?, cell(row), x?(row) نصّ للتصدير, cls? }], search?, filters?:[{ k, all, options }], dates?, scope?, size?, sort?, dir?, rowA?, empty?, title? } */
const TB = {}, TBDEF = {};
// حالة الجدول؛ إن وُضعت تصفية مسبقاً (انتقال من الرئيسية) تُكمَّل بالافتراضيات
const tbState = (id, def) => { const s = S.tb[id]; return s && s.size ? s : (S.tb[id] = { page: 1, size: def.size || 25, sort: def.sort || '', dir: def.dir || 'asc', q: '', from: '', to: '', ...s, filters: { ...s?.filters } }); };
const tbOpts = (id, def) => { const s = tbState(id, def); return { ...s, filters: { ...s.filters, ...(def.scope || {}) } }; };
function tbLoad(id, def) {
  const s = tbState(id, def), c = (TB[id] ??= {}), key = JSON.stringify([s, def.scope]);
  if (c.key === key) return c;
  const typing = c.key && c.q !== s.q; c.key = key; c.q = s.q; c.loading = true; c.err = null; clearTimeout(c.timer);
  const gen = (c.gen = (c.gen || 0) + 1);   // عدّاد جيل: جواب قديم يُرمى
  c.timer = setTimeout(() => api.list(def.kind, tbOpts(id, def)).then(res => { if (c.gen !== gen) return; c.res = res; c.loading = false; rerender(); }, err => { if (c.gen !== gen) return; c.err = err; c.loading = false; rerender(); }), typing ? 260 : 0);
  return c;
}
const tbReload = id => { if (TB[id]) TB[id].key = null; rerender(); };
function table(id, def) {
  TBDEF[id] = def;
  const s = tbState(id, def), c = tbLoad(id, def), res = c.res, n = def.cols.length, p = `tb.${id}`;
  const active = s.q || s.from || s.to || Object.values(s.filters).some(v => v !== '' && v != null);
  const bar = `<div class="tb-bar">${def.search ? `<label class="input-ico tb-search">${ic('magnifying-glass', 18)}<input class="input" type="search" data-in="${p}.q" data-k="${p}.q" value="${esc(s.q)}" placeholder="${esc(def.search)}" aria-label="${esc(def.search)}"></label>` : ''}
    ${(def.filters || []).map(f => sel(`${p}.filters.${f.k}`, f.options, { all: f.all, cls: 'sm', attrs: `aria-label="${esc(f.all)}"` })).join('')}
    ${def.dates ? `<label class="tb-date"><span>${t('from')}</span><input class="input sm" type="date" data-in="${p}.from" data-k="${p}.from" value="${esc(s.from)}"></label><label class="tb-date"><span>${t('to')}</span><input class="input sm" type="date" data-in="${p}.to" data-k="${p}.to" value="${esc(s.to)}"></label>` : ''}
    ${active ? btn(t('clear'), { a: 'tbClear', kind: 'ghost', sm: true, ico: 'x', attrs: `data-id="${id}"` }) : ''}<span class="grow"></span>
    ${def.noExport ? '' : btn('Excel', { a: 'tbExport', kind: 'ghost', sm: true, ico: 'file-xls', attrs: `data-id="${id}" data-v="xlsx"`, title: t('exportXlsx') }) + btn('CSV', { a: 'tbExport', kind: 'ghost', sm: true, ico: 'file-csv', attrs: `data-id="${id}" data-v="csv"`, title: t('exportCsv') })}</div>`;
  const th = def.cols.map(col => `<th scope="col" class="${col.cls || ''}" ${col.sort ? `aria-sort="${s.sort === col.sort ? (s.dir === 'asc' ? 'ascending' : 'descending') : 'none'}"` : ''}>${col.sort ? `<button type="button" class="th-sort${s.sort === col.sort ? ' on' : ''}" data-a="tbSort" data-id="${id}" data-v="${col.sort}">${esc(col.h)}${ic(s.sort === col.sort ? (s.dir === 'asc' ? 'caret-up' : 'caret-down') : 'caret-up-down', 13)}</button>` : col.cls === 'acts' ? `<span class="vh">${esc(col.h)}</span>` : esc(col.h)}</th>`).join('');
  let body;
  if (c.err) body = `<tr class="tb-msg"><td colspan="${n}">${errBox('tbRetry', `data-id="${id}"`)}</td></tr>`;
  else if (!res) body = Array.from({ length: 8 }, (_, i) => `<tr class="tb-sk"><td colspan="${n}">${sk(`${92 - (i % 4) * 11}%`, 16)}</td></tr>`).join('');
  else if (!res.rows.length) body = `<tr class="tb-msg"><td colspan="${n}">${active ? empty('funnel-x', t('noMatch'), t('noMatchP'), btn(t('clear'), { a: 'tbClear', ico: 'x', attrs: `data-id="${id}"` })) : empty(def.empty?.[0] || 'tray', def.empty?.[1] || t('nothing'), def.empty?.[2] || '')}</td></tr>`;
  else body = res.rows.map(r => `<tr ${def.rowA ? `class="row-a" data-a="${def.rowA}" data-id="${esc(r.id)}"` : ''}>${def.cols.map((col, ci) => `<td class="${col.cls || ''}">${def.rowA && !ci ? `<button type="button" class="row-btn" data-a="${def.rowA}" data-id="${esc(r.id)}">${col.cell(r)}</button>` : col.cell(r)}</td>`).join('')}</tr>`).join('');
  const total = res?.total ?? 0, pages = Math.max(1, Math.ceil(total / s.size)), a = (s.page - 1) * s.size + 1, b = Math.min(total, s.page * s.size);
  const nums = pages <= 7 ? Array.from({ length: pages }, (_, i) => i + 1) : [...new Set([1, 2, s.page - 1, s.page, s.page + 1, pages - 1, pages].filter(x => x >= 1 && x <= pages))].sort((x, y) => x - y);
  const pager = nums.map((x, i) => `${i && x - nums[i - 1] > 1 ? '<span class="dots">…</span>' : ''}<button type="button" class="${x === s.page ? 'on' : ''}" ${x === s.page ? 'aria-current="page"' : ''} data-a="tbPage" data-id="${id}" data-v="${x}"><span class="num">${fmt(x)}</span></button>`).join('');
  return `<section class="card tb${c.loading && res ? ' is-loading' : ''}" aria-label="${esc(def.title || '')}" aria-busy="${!!c.loading}">${bar}
    <div class="tb-wrap" data-sk="tb-${id}"><table class="tbl"><thead><tr>${th}</tr></thead><tbody>${body}</tbody></table></div>
    <footer class="tb-foot"><span class="tb-count" aria-live="polite">${res ? (total ? t('showing', fmt(a), fmt(b), fmt(total)) : t('noMatch')) : t('loading')}</span><span class="grow"></span>
      ${sel(`${p}.size`, [[10, t('perPage', fmt(10))], [25, t('perPage', fmt(25))], [50, t('perPage', fmt(50))], [100, t('perPage', fmt(100))]], { cls: 'sm', attrs: `aria-label="${esc(t('rows'))}"` })}
      <nav class="pager" aria-label="${esc(t('pages'))}"><button type="button" data-a="tbPage" data-id="${id}" data-v="${s.page - 1}" ${s.page <= 1 ? 'disabled' : ''} aria-label="${esc(t('prev'))}">${ic(ar() ? 'caret-right' : 'caret-left', 16)}</button>${pager}<button type="button" data-a="tbPage" data-id="${id}" data-v="${s.page + 1}" ${s.page >= pages ? 'disabled' : ''} aria-label="${esc(t('next'))}">${ic(ar() ? 'caret-left' : 'caret-right', 16)}</button></nav></footer></section>`;
}
Object.assign(A, {
  tbSort(d) { const s = S.tb[d.id]; if (s.sort === d.v) s.dir = s.dir === 'asc' ? 'desc' : 'asc'; else { s.sort = d.v; s.dir = 'asc'; } s.page = 1; render(); },
  tbPage(d) { S.tb[d.id].page = Math.max(1, +d.v); render(); },
  tbClear(d) { Object.assign(S.tb[d.id], { q: '', filters: {}, from: '', to: '', page: 1 }); render(); document.querySelector(`[data-k="tb.${CSS.escape(d.id)}.q"]`)?.focus(); },
  tbRetry(d) { tbReload(d.id); },
  // التصدير: كل الصفوف المطابقة للتصفية الحالية (لا الصفحة الظاهرة وحدها)
  async tbExport(d) {
    const def = TBDEF[d.id], cols = def.cols.filter(c => c.x), s = tbOpts(d.id, def);
    toast(t('exporting'), 'info');
    try {
      const rows = await api.all(def.kind, s), name = `clinic-iq-${d.id}-${dayKey(NOW)}`;
      if (d.v === 'csv') saveFile(name + '.csv', csvOf(cols.map(c => c.h), rows.map(r => cols.map(c => c.x(r)))), 'text/csv;charset=utf-8');
      else saveFile(name + '.xlsx', xlsxOf([{ name: def.title || d.id, head: cols.map(c => c.h), rows: rows.map(r => cols.map(c => c.x(r))) }]), 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
      api.audit('report.export', t('act.export'), def.title || d.id); toast(t('exported', fmt(rows.length)));
    } catch { toast(t('loadFail'), 'err'); }
  },
});
// CSV بحماية من حقن المعادلات (مأخوذة من المصدر): خليّة نصّية تبدأ بـ= + - @ تُسبَق بفاصلة عليا (الأرقام تبقى أرقاماً)
const csvOf = (headRow, rows) => '﻿' + [headRow, ...rows].map(r => r.map(v => { let s = String(v ?? ''); if (typeof v !== 'number' && /^[=+\-@\t\r]/.test(s)) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; }).join(',')).join('\r\n');
function saveFile(name, data, type) { const url = URL.createObjectURL(new Blob([data], { type })), a = document.createElement('a'); a.href = url; a.download = name.replace(/[^\w.\-]/g, '_'); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 2000); }

/* ---------------------------------------------------------------- الطباعة / PDF — طريقة المصدر: #print-root + حوار الطباعة (نصّ متّجه، العربية سليمة، لا يكسر CSP) */
function printDoc(html, pageRule = '@page{size:A4;margin:18mm 14mm 16mm}') {
  const root = $('#print-root'), sh = [...document.styleSheets].reverse().find(x => { try { return !!x.cssRules; } catch { return false; } });
  let at = -1; try { at = sh.insertRule(pageRule, sh.cssRules.length); } catch { /* بلا قاعدة صفحة: يُطبع بالافتراضي */ }
  root.innerHTML = html; document.body.classList.add('printing');
  const done = () => { document.body.classList.remove('printing'); root.innerHTML = ''; try { if (at >= 0) sh.deleteRule(at); } catch { /* تغيّرت الورقة */ } removeEventListener('afterprint', done); };
  addEventListener('afterprint', done);
  if (QS.has('noprint')) return;   // للاختبار الآلي: تبقى الورقة مرسومة بلا حوار
  setTimeout(() => print(), 60);
}

/* ---------------------------------------------------------------- التوست والنوافذ */
function toast(msg, kind = 'ok') {
  const box = $('#toasts'), el = document.createElement('div');
  el.className = `toast ${kind}`; el.setAttribute('role', kind === 'err' ? 'alert' : 'status');
  el.innerHTML = `${ic(kind === 'err' ? 'warning-circle' : kind === 'info' ? 'info' : 'check-circle', 20, '', true)}<span>${esc(msg)}</span>`;
  box.append(el); while (box.children.length > 3) box.firstChild.remove();
  const out = () => { el.classList.add('out'); setTimeout(() => el.remove(), 260); };
  el.addEventListener('click', out); setTimeout(out, kind === 'err' ? 4600 : 3000);
}
const openModal = m => { S.modal = m; FR.modal = 1; render(); };
const openDrawer = d => { S.drawer = d; FR.drawer = 1; render(); };
// askConfirm({ title, body, ok, danger, ico, why (سبب إلزامي), fn(reason) })
const askConfirm = c => { S.confirm = { reason: '', ...c }; FR.modal = 1; render(); };
function closeTop(force = false) {
  if (S.confirm) S.confirm = null;
  else if (S.menu) S.menu = null;
  else if (S.palette) S.palette = null;
  else if (S.modal) {
    // نموذج فيه تعديل غير محفوظ: نسأل قبل الإغلاق (ناقص في المصدر)
    if (!force && S.modal.dirty) return askConfirm({ title: t('discardQ'), body: t('discardP'), ok: t('discard'), danger: true, ico: 'warning', fn: () => { S.modal = null; } });
    S.modal = null;
  } else if (S.drawer) S.drawer = null;
  else return false;
  render(); return true;
}
function Overlays() {
  let h = '';
  if (S.drawer) { const d = DRAWERS[S.drawer.type](S.drawer); h += `<div class="overlay drawer-ov${FR.drawer ? ' anim' : ''}" data-ov="drawer"><aside class="drawer glass" role="dialog" aria-modal="true" aria-labelledby="dr-t"><header class="m-head"><div><h2 id="dr-t">${esc(d.title)}</h2>${d.sub ? `<p>${d.sub}</p>` : ''}</div>${btn('', { a: 'close', kind: 'ghost', ico: 'x', title: t('close') })}</header><div class="m-body" data-sk="drawer">${d.body}</div>${d.foot ? `<footer class="m-foot">${d.foot}</footer>` : ''}</aside></div>`; }
  if (S.modal) { const m = MODALS[S.modal.type](S.modal); h += `<div class="overlay${FR.modal && !S.confirm ? ' anim' : ''}" data-ov="modal"><section class="modal glass ${m.size || 'md'}" role="dialog" aria-modal="true" aria-labelledby="mo-t"><header class="m-head"><div><h2 id="mo-t">${esc(m.title)}</h2>${m.sub ? `<p>${m.sub}</p>` : ''}</div>${btn('', { a: 'close', kind: 'ghost', ico: 'x', title: t('close') })}</header><div class="m-body" data-sk="modal">${m.body}</div>${m.foot ? `<footer class="m-foot">${m.foot}</footer>` : ''}</section></div>`; }
  if (S.palette) h += Palette();
  if (S.menu) h += `<div class="overlay menu-ov" data-ov="menu">${Menu()}</div>`;
  if (S.confirm) {
    const c = S.confirm, bad = c.why && c.reason.trim().length < 3;
    h += `<div class="overlay${FR.modal ? ' anim' : ''}" data-ov="confirm"><section class="modal glass sm cf" role="alertdialog" aria-modal="true" aria-labelledby="cf-t" aria-describedby="cf-b"><div class="cf-ico ${c.danger ? 'bad' : ''}">${ic(c.ico || (c.danger ? 'warning' : 'question'), 26)}</div><h2 id="cf-t">${esc(c.title)}</h2><div id="cf-b" class="cf-b">${c.body ? `<p>${esc(c.body)}</p>` : ''}${c.why ? field(t('reason'), inp('confirm.reason', { ph: t('reasonPh'), attrs: 'maxlength="140" autofocus' }), { req: true, hint: t('reasonMin') }) : ''}</div>
      <footer class="m-foot">${btn(t('cancel'), { a: 'close', attrs: c.danger && !c.why ? 'autofocus' : '' })}${btn(c.ok || t('confirm'), { a: 'confirmYes', kind: c.danger ? 'danger' : 'primary', dis: bad, busy: c.busy, attrs: c.danger || c.why ? '' : 'autofocus' })}</footer></section></div>`;
  }
  return h;
}
Object.assign(A, {
  close() { closeTop(); },
  async confirmYes() { const c = S.confirm; if (!c || c.busy) return; c.busy = true; render(); try { await c.fn?.(c.reason.trim()); } finally { if (S.confirm === c) S.confirm = null; render(); } },
  set(d) { let v = d.v; if (d.num != null) v = +v; if (d.bool != null) v = v === 'true'; setPath(S, d.p, v); if (d.p.startsWith('f.') && S.modal) S.modal.dirty = true; if (['lang', 'theme', 'fs', 'digits', 'motion'].includes(d.p)) store.set(d.p, v); if (d.p === 'motion') dispatchEvent(new Event('cq-motion')); if (d.p.startsWith('tb.')) S.tb[d.p.split('.')[1]].page = 1; render(); },
  go(d) { if (!Object.hasOwn(PAGES, d.v)) return; S.page = d.v; S.menu = S.palette = S.drawer = null; FR.page = 1; if (d.tab) setPath(S, d.tab, d.tv); render(); $('#main')?.focus({ preventScroll: true }); },
  theme() { S.theme = S.theme === 'dark' ? 'light' : 'dark'; store.set('theme', S.theme); render(); },
  lang() { S.lang = ar() ? 'en' : 'ar'; store.set('lang', S.lang); fresh(); render(); },
});

/* ---------------------------------------------------------------- الرسم */
function morph(el, html) {
  // حقل مربوط بالحالة (data-in) تغيّرت قيمته في S من غير كتابة (مثل تفريغه بعد الإرسال): تُنقل القيمة ولو تساوى العنصران.
  // كما في المصدر: كلمة المرور لا تُكتب في الـHTML، والنمط المطبَّق عبر csp-shim يُنقل كما هو، واللوحات (canvas) لا تُمَسّ
  morphdom(el, `<div>${html}</div>`, { childrenOnly: true, onBeforeElUpdated: (from, to) => (to.dataset.secret && (to.value = from.value), true) && (to.dataset.in && (from.tagName === 'TEXTAREA' || from.tagName === 'INPUT') && from.type !== 'checkbox' && from.type !== 'file' && from.value !== to.value && (from.value = to.value), true) && (to.hasAttribute('data-css') && to.getAttribute('data-css') === from.getAttribute('data-css') && from.style.cssText && (to.style.cssText = from.style.cssText), true) && from.tagName !== 'CANVAS' && !from.isEqualNode(to) });
}
let rq = 0;
const rerender = () => { if (!rq) rq = requestAnimationFrame(() => { rq = 0; render(); }); };
let hadOv = false, lastFocus = null;
const ovOpen = () => !!(S.modal || S.drawer || S.confirm || S.palette || S.menu);
function render() {
  const de = document.documentElement; de.lang = S.lang; de.dir = ar() ? 'rtl' : 'ltr'; de.classList.toggle('dark', S.theme === 'dark');
  de.style.setProperty('--fs', +S.fs / 100);
  document.body.classList.toggle('authed', S.authed);
  document.title = S.authed ? `${t('nav.' + S.page)} · ${t('brand')}` : t('brand');
  const act = document.activeElement, key = act?.dataset?.k, pos = [act?.selectionStart, act?.selectionEnd];
  const ovNow = ovOpen(); if (ovNow && !hadOv) lastFocus = { el: act, sel: act?.dataset?.a ? `[data-a="${CSS.escape(act.dataset.a)}"]${act.dataset.id ? `[data-id="${CSS.escape(act.dataset.id)}"]` : ''}` : '' };
  const keep = {}; document.querySelectorAll('[data-sk],#main').forEach(el => { keep[el.dataset.sk || el.id] = [el.scrollTop, el.scrollLeft]; });
  morph($('#app'), S.authed ? Shell() : Login());
  morph($('#ov'), Overlays());
  document.querySelectorAll('[data-sk],#main').forEach(el => { const k = el.dataset.sk || el.id, v = keep[k]; if (v && !(k === 'main' && FR.page) && !((k === 'modal' || k === 'drawer') && (FR.modal || FR.drawer))) { el.scrollTop = v[0]; el.scrollLeft = v[1]; } });
  if (FR.page) $('#main') && ($('#main').scrollTop = 0);
  $('meta[name=theme-color]').content = S.theme === 'dark' ? '#0B0E20' : '#EFF2FA';
  if (key && !FR.modal && !FR.drawer) { const el = document.querySelector(`[data-k="${CSS.escape(key)}"]`); if (el && el !== document.activeElement) { el.focus({ preventScroll: true }); try { if (pos[0] != null) el.setSelectionRange(pos[0], pos[1]); } catch { /* حقل بلا تحديد (date/number) */ } } }
  else if (FR.modal || FR.drawer || FR.pal || FR.menu) { const top = [...document.querySelectorAll('#ov .overlay')].pop(); (top?.querySelector('[autofocus]') || top?.querySelector('input:not([type=hidden]),select,textarea') || top?.querySelector('button'))?.focus({ preventScroll: true }); }
  // أُغلقت آخر نافذة: التركيز يعود إلى الزرّ الذي فتحها (أو مثيله بعد إعادة الرسم)، وإلا إلى المحتوى
  if (!ovNow && hadOv) { const el = lastFocus?.el?.isConnected ? lastFocus.el : lastFocus?.sel ? document.querySelector(lastFocus.sel) : null; (el || $('#main'))?.focus({ preventScroll: true }); }
  hadOv = ovNow;
  AFTER.forEach(fn => fn()); FR = {};
}

// الفعل يُنفَّذ فقط إن كان مسجَّلاً في A نفسه (لا constructor ولا __proto__)
const act = (name, el, e) => (Object.hasOwn(A, name) ? A[name](el.dataset, el, e) : undefined);

/* ---------------------------------------------------------------- الأحداث — ثلاثة مستمعين مفوَّضين على document (كما في المصدر) */
document.addEventListener('click', e => {
  const el = e.target.closest('[data-a]');
  if (S.menu && !e.target.closest('.menu') && !e.target.closest('[data-a="menu"]')) { S.menu = null; if (!el) return render(); }
  if (el) { if (el.disabled || el.getAttribute('aria-disabled') === 'true') return; if (el.tagName === 'A') e.preventDefault(); return act(el.dataset.a, el, e); }
  const ov = e.target.closest('[data-ov]'); if (ov && e.target === ov) closeTop();
});
document.addEventListener('input', e => {
  const el = e.target.closest('[data-in]'); if (!el) return;
  let v = el.type === 'checkbox' ? el.checked : el.value;
  if (el.dataset.numeric != null) { v = v.replace(/[٠-٩]/g, c => '٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/[^\d.]/g, ''); if (el.value !== v) el.value = v; }
  if (el.dataset.num != null) v = v === '' ? '' : +v;
  setPath(S, el.dataset.in, v);
  const p = el.dataset.in; if (p.startsWith('tb.') && !p.endsWith('.page')) S.tb[p.split('.')[1]].page = 1;
  if (p.startsWith('f.') && S.modal) S.modal.dirty = true;
  if (el.dataset.then) act(el.dataset.then, el, e);
  render();
});
document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k' && S.authed) { e.preventDefault(); S.palette = S.palette ? null : { q: '', i: 0 }; FR.pal = 1; return render(); }
  if (e.key === 'Escape') { if (closeTop()) e.preventDefault(); return; }
  if (S.palette && ['ArrowDown', 'ArrowUp', 'Enter'].includes(e.key)) { e.preventDefault(); return A.palKey({ v: e.key }); }
  if (e.key === 'Enter' || e.key === ' ') { const row = e.target.closest?.('tr.row-a'); if (row && e.target === row) { e.preventDefault(); return row.click(); } }
  if (e.key === 'Enter') { const en = e.target.closest?.('[data-enter]'); if (en && e.target.tagName !== 'TEXTAREA') { e.preventDefault(); return act(en.dataset.enter, en, e); } }
  // حبس التركيز داخل أعلى نافذة (ناقص في المصدر)
  if (e.key === 'Tab') {
    const top = [...document.querySelectorAll('#ov .overlay')].pop(); if (!top) return;
    const f = [...top.querySelectorAll('button,[href],input,select,textarea,[tabindex]:not([tabindex="-1"])')].filter(x => !x.disabled && x.offsetParent !== null); if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (!top.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
    else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});
