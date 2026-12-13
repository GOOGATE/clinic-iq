/* ============ 70-reports — التقارير ============
   منشئ تقرير في صفحة واحدة: النوع (مالي / تشغيلي / نموّ) × النطاق (التطبيق / محافظة / مكان) × الفترة (يوم / أسبوع / شهر / مخصّص).
   كل رقم يُقارَن بالفترة المساوية قبله. ونموذج واحد rpModel() يغذّي الشاشة وورقة الـPDF ومصنّف Excel — طريقة موقع المالك. */
Object.assign(T, {
  rpSub: ['Every figure is compared with the equal period before it', 'كل رقم يُقارَن بالفترة المساوية قبله'], rpBuild: ['Report options', 'خيارات التقرير'],
  rpKind: ['Report type', 'نوع التقرير'], 'rpK.financial': ['Financial', 'مالي'], 'rpK.operational': ['Operational', 'تشغيلي'], 'rpK.growth': ['Growth', 'النموّ'],
  'rpT.financial': ['Financial report', 'التقرير المالي'], 'rpT.operational': ['Operational report', 'التقرير التشغيلي'], 'rpT.growth': ['Growth report', 'تقرير النموّ'],
  rpScope: ['Scope', 'النطاق'], rpAllApp: ['The whole app', 'التطبيق كلّه'], rpAllPl: ['All places', 'كل الأماكن'],
  rpPer: ['Period', 'الفترة'], 'rpP.day': ['Day', 'يوم'], 'rpP.week': ['Week', 'أسبوع'], 'rpP.month': ['Month', 'شهر'], 'rpP.range': ['Custom', 'مخصّص'],
  rpPrevP: ['Previous period', 'الفترة السابقة'], rpNextP: ['Next period', 'الفترة التالية'], rpWas: ['Before: {0}', 'قبلها: {0}'], rpCmp: ['Compared with', 'تُقارَن بـ'], rpGen: ['Generated', 'أُعدّ في'],
  rpNote: ['Payment happens at reception only — these are the amounts reception recorded.', 'الدفع عند الاستقبال فقط — هذه مبالغ سجّلها الاستقبال.'],
  rpAvg: ['Average per paid visit', 'معدّل الزيارة المدفوعة'], rpPays: ['Payments recorded', 'دفعات مسجَّلة'], rpNo: ['No-shows', 'لم يحضروا'], rpCan: ['Cancellations', 'الإلغاءات'],
  rpNewPl: ['New places', 'أماكن جديدة'], rpAct: ['Active places', 'أماكن نشطة'], rpFirst: ['First-time patients here', 'مراجعون لأول مرّة هنا'],
  rpChInc: ['Recorded income, day by day', 'الدخل المسجَّل يوماً بيوم'], rpChIncS: ['Thousand IQD', 'بآلاف الدنانير'], rpAtDesk: ['At reception', 'عند الاستقبال'], rpDaily: ['Day by day', 'يوماً بيوم'],
  rpChSrc: ['Where bookings came from', 'من أين جاءت الحجوزات'], rpApp: ['The app', 'التطبيق'], rpDesk: ['Reception desk', 'مكتب الاستقبال'],
  rpChHours: ['Busiest hours', 'أكثر الساعات ازدحاماً'], rpChHoursS: ['Bookings by appointment hour', 'الحجوزات حسب ساعة الموعد'], rpChSpec: ['By specialty', 'حسب التخصّص'], rpChSpecS: ['Clinic bookings', 'حجوزات العيادات'],
  rpChNew: ['New patients, day by day', 'المراجعون الجدد يوماً بيوم'], rpChNewGov: ['New patients by governorate', 'المراجعون الجدد حسب المحافظة'], rpChGrow: ['Bookings against the period before', 'الحجوزات مقابل الفترة السابقة'], rpThis: ['This period', 'هذه الفترة'],
  rpTbGov: ['By governorate', 'حسب المحافظة'], rpTbPl: ['Top places', 'أبرز الأماكن'], rpTopOf: ['Top {0} of {1}', 'أعلى {0} من {1}'], rpShSum: ['Summary', 'الملخّص'], rpShDay: ['By day', 'حسب اليوم'], rpShPl: ['By place', 'حسب المكان'],
  rpCGov: ['Governorate', 'المحافظة'], rpCShare: ['Share', 'الحصّة'], rpCDone: ['Attended', 'حضروا'], rpCNo: ['Absent', 'غابوا'], rpCCan: ['Cancelled', 'ملغاة'], rpCRate: ['Attendance', 'نسبة الحضور'], rpCPrev: ['Before', 'قبلها'], rpCChg: ['Change', 'التغيّر'], rpCDay: ['Day', 'اليوم'],
  rpCMetric: ['Metric', 'المؤشّر'], rpCVal: ['Value', 'القيمة'],
  rpEmpty: ['Nothing recorded in this period', 'لا شيء مسجَّل في هذه الفترة'], rpEmptyP: ['Pick another period or widen the scope.', 'اختر فترة أخرى أو وسّع النطاق.'], rpThisMonth: ['This month', 'هذا الشهر'],
  rpPdfOk: ['Paper ready — choose “Save as PDF” in the print dialog', 'الورقة جاهزة — اختر «حفظ بصيغة PDF» من حوار الطباعة'], rpXlsOk: ['Excel file downloaded', 'نُزّل ملف Excel'],
});

/* خادم وهمي — يُستبدل عند الربط: ما ينقص api.stats للنموّ (الجدد يوماً بيوم وحسب المحافظة، والفترة السابقة).
   «مراجع جديد»: للتطبيق أو المحافظة = يوم تسجيله؛ ولمكانٍ واحد = أول حجز غير ملغى له في ذلك المكان. */
api.growth = ({ from, to, gov = '', place = '' }) => {
  const a = +new Date(from + 'T00:00:00+03:00'), b = +new Date(to + 'T00:00:00+03:00') + DAY, mk = () => ({ patients: 0, places: 0, active: 0, all: 0 });
  const out = { days: Array.from({ length: Math.round((b - a) / DAY) }, (_, i) => ({ day: dayKey(new Date(a + i * DAY)), patients: 0, places: 0 })), byGov: {}, patients: 0, prevPatients: 0, places: 0, prevPlaces: 0 };
  const add = (at, g, k) => { if (at >= a && at < b) { out[k]++; out.days[Math.floor((at - a) / DAY)][k]++; (out.byGov[g] ??= mk())[k]++; } else if (at >= a - (b - a) && at < a) out[k === 'patients' ? 'prevPatients' : 'prevPlaces']++; };
  if (place) { const first = {}; for (const x of DB.bookings) if (x.place === +place && x.status !== 'cancelled' && !(first[x.patient] <= +x.at)) first[x.patient] = +x.at; for (const at of Object.values(first)) add(at, DB.byId[place].gov, 'patients'); }
  else for (const p of DB.patients) if (!gov || p.gov === gov) add(+p.joined, p.gov, 'patients');
  for (const p of DB.places) if ((!gov || p.gov === gov) && (!place || p.id === +place)) { add(+p.created, p.gov, 'places'); const g = (out.byGov[p.gov] ??= mk()); g.all++; if (p.on) g.active++; }
  return new Promise(ok => setTimeout(() => ok(out), 150));
};

/* ---------------------------------------------------------------- الفترة — أيام بغداد نصّاً YYYY-MM-DD (الحساب عليها UTC فلا ينزاح يوم) */
const RP = () => (S.v.rp ??= { kind: 'financial', gov: '', place: '', per: 'month', at: dayKey(NOW), from: '', to: '' });
const rpAdd = (s, n) => new Date(Date.parse(s) + n * DAY).toISOString().slice(0, 10);
const rpMon = (s, n) => new Date(Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1 + n, 1)).toISOString().slice(0, 10);
const rpOk = s => /^\d{4}-\d\d-\d\d$/.test(s) && !isNaN(Date.parse(s));
const rpD = (s, o) => new Intl.DateTimeFormat(loc(), { timeZone: 'UTC', ...o }).format(new Date(s));
// الفترة بالكلمات: «1–13 كانون الأول 2026»
const rpSpan = (a, b) => { const full = { day: 'numeric', month: 'long', year: 'numeric' }; return a === b ? rpD(a, full) : a.slice(0, 7) === b.slice(0, 7) ? `${rpD(a, { day: 'numeric' })}–${rpD(b, full)}` : `${rpD(a, a.slice(0, 4) === b.slice(0, 4) ? { day: 'numeric', month: 'long' } : full)} – ${rpD(b, full)}`; };
function rpRange() {
  const v = RP(), today = dayKey(NOW); let from, to;
  if (v.per === 'day') from = to = v.at;
  else if (v.per === 'week') { from = rpAdd(v.at, -((new Date(v.at).getUTCDay() + 1) % 7)); to = rpAdd(from, 6); }   // الأسبوع يبدأ السبت
  else if (v.per === 'month') { from = rpMon(v.at, 0); to = rpAdd(rpMon(v.at, 1), -1); }
  else { from = rpOk(v.from) ? v.from : v.f0; to = rpOk(v.to) ? v.to : v.t0; if (from > to) [from, to] = [to, from]; }
  if (to > today) to = today; if (from > today) from = today;   // لا مستقبل: الفترة الجارية تُقصّ عند اليوم
  // آخر فترة صالحة تبقى (حقل التاريخ يفرغ أثناء الكتابة)، و«مخصّص» يبدأ ممّا كان معروضاً
  v.f0 = from; v.t0 = to; if (v.per !== 'range') { v.from = from; v.to = to; }
  const days = Math.round((Date.parse(to) - Date.parse(from)) / DAY) + 1;
  return { from, to, days, pFrom: rpAdd(from, -days), pTo: rpAdd(from, -1), last: to >= today, text: rpSpan(from, to) };
}
const rpLoad = (r, sc) => {
  const pays = (from, to) => api.list('payments', { from, to, size: 1, filters: sc }).then(x => x.total);
  return Promise.all([api.stats({ from: r.from, to: r.to, ...sc }), api.stats({ from: r.pFrom, to: r.pTo, ...sc }), pays(r.from, r.to), pays(r.pFrom, r.pTo), api.growth({ from: r.from, to: r.to, ...sc })])
    .then(([m, pm, pays, prevPays, g]) => ({ m, pm, pays, prevPays, g }));
};
function rpCur() {
  const v = RP(), r = rpRange(), sc = { gov: v.place ? '' : v.gov, place: v.place }, key = `rp|${r.from}|${r.to}|${sc.gov}|${sc.place}`, d = need(key, () => rpLoad(r, sc));
  return { v, r, key, M: d && rpModel(v.kind, r, d) };
}

/* ---------------------------------------------------------------- النموذج الواحد: أرقام + رسوم + جداول. أنواع الأعمدة: s نصّ · n عدد · m مبلغ · p نسبة · d تغيّر % */
const rpChg = (c, p) => (p ? Math.round(((c - p) / p) * 100) : '');
function rpModel(kind, r, { m, pm, pays, prevPays, g }) {
  const v = RP(), c = m.cur, p = m.prev, s = m.series, n = s.length, all = !v.gov && !v.place, pl = v.place && DB.byId[v.place];
  const lbl = s.map(x => dShort(new Date(x.day + 'T12:00:00+03:00'))), sp = f => (n > 1 ? s.map(f) : null), att = x => pct(x.done, x.done + x.no_show);
  const K = (l, val, prev, u = 'n', spark, up = true, sub = '') => ({ l, v: val, p: prev, u, sp: spark, up, sub });
  const C = (title, sub, html, w = 2, lg) => ({ t: title, s: sub, html, w, lg });
  const title = t('rpT.' + kind), scope = pl ? `${pl.name} · ${govName(pl.gov)}` : v.gov ? govName(v.gov) : t('rpAllApp');
  const M = { kind, title, scope, period: r.text, before: rpSpan(r.pFrom, r.pTo), full: `${title} — ${scope} — ${r.text}`, file: `clinic-iq-${kind}-${r.from}_${r.to}`, note: '', more: [], showGov: all, showPl: !pl,
    empty: !c.bookings && !c.income && !g.patients && !g.places };
  const govs = Object.entries(m.byGov), places = Object.entries(m.byPlace).map(([id, x]) => [DB.byId[id], x, pm.byPlace[id]?.bookings || 0]), by = k => (a, b) => b[1][k] - a[1][k];
  const hGov = [t('rpCGov'), 's'], hPl = [t('cPlace'), 's'], hBook = [t('kBook'), 'n'], hDone = [t('rpCDone'), 'n'], hDay = [t('rpCDay'), 's'];
  if (kind === 'financial') {
    M.note = t('rpNote');
    M.kpis = [K(t('kInc'), c.income, p.income, 'm', sp(x => x.income)), K(t('rpAvg'), pays ? Math.round(c.income / pays) : 0, prevPays ? Math.round(p.income / prevPays) : 0, 'm'), K(t('rpPays'), pays, prevPays)];
    M.more = METHODS.map(k => [`${t('kInc')} — ${t('pm.' + k)} (${t('iqd')})`, m.byMethod[k], pm.byMethod[k]]);
    const donut = C(t('chPay'), t('rpAtDesk'), chDonut(METHODS.map((k, i) => ({ label: t('pm.' + k), v: m.byMethod[k], cls: 'abc'[i] })), `<b class="num">${fmt(c.income / 1000)}</b><small>${t('chPayC')}</small>`), 1);
    M.rows = [n > 1 ? [C(t('rpChInc'), t('rpChIncS'), chCols(s.map((x, i) => ({ label: lbl[i], v: x.income })), { h: 230, money: true, cls: 'money' })), donut] : [donut]];
    M.days = { head: [hDay, [t('kInc'), 'm'], hDone, hBook], rows: s.map(x => [x.day, x.income, x.done, x.bookings]) };
    M.govs = { head: [hGov, [t('kInc'), 'm'], [t('rpCShare'), 'p'], hDone], rows: govs.filter(e => e[1].income).sort(by('income')).map(([id, x]) => [govName(id), x.income, pct(x.income, c.income), x.done]) };
    M.places = { head: [hPl, hGov, [t('kInc'), 'm'], hDone], rows: places.filter(e => e[1].income).sort(by('income')).map(([q, x]) => [q.name, govName(q.gov), x.income, x.done]) };
  } else if (kind === 'operational') {
    M.kpis = [K(t('kBook'), c.bookings, p.bookings, 'n', sp(x => x.bookings)), K(t('kShow'), att(c), att(p), 'p', sp(att)), K(t('rpNo'), c.no_show, p.no_show, 'n', null, false), K(t('rpCan'), c.cancelled, p.cancelled, 'n', null, false)];
    M.more = [[`${t('kBook')} — ${t('rpApp')}`, c.app, p.app], [`${t('kBook')} — ${t('rpDesk')}`, c.desk, p.desk]];
    const spec = Object.entries(m.bySpec).sort(by('bookings')), hrs = m.byHour.flatMap((x, h) => (x ? [h] : [])), h0 = Math.min(8, ...hrs), h1 = Math.max(21, ...hrs);
    const hour = h => new Intl.DateTimeFormat(loc(), { timeZone: 'UTC', hour: 'numeric', hour12: true }).format(new Date(Date.UTC(2026, 0, 1, h)));
    const flow = C(t('chFlow'), t('rpDaily'), chLine([{ name: t('lgBook'), vals: s.map(x => x.bookings) }, { name: t('lgDone'), vals: s.map(x => x.done), cls: 'l2' }, { name: t('lgNo'), vals: s.map(x => x.no_show), cls: 'l3' }], lbl, { h: 230 }), 2, [['a', t('lgBook')], ['d', t('lgDone')], ['e', t('lgNo')]]);
    const src = C(t('rpChSrc'), '', chDonut([{ label: t('rpApp'), v: c.app, cls: 'a' }, { label: t('rpDesk'), v: c.desk, cls: 'b' }], `<b class="num">${fmt(pct(c.app, c.bookings))}%</b><small>${t('rpApp')}</small>`), 1);
    const specC = spec.length > 1 && C(t('rpChSpec'), t('rpChSpecS'), chBars(spec.map(([id, x]) => ({ label: specName(id), v: x.bookings }))), 1);
    const hours = C(t('rpChHours'), t('rpChHoursS'), chCols(Array.from({ length: h1 - h0 + 1 }, (_, i) => ({ label: hour(h0 + i), v: m.byHour[h0 + i] })), { h: specC || n < 2 ? 230 : 170, cls: 'solid' }));
    M.rows = n > 1 ? [[flow, src], [hours, specC]] : [[hours, src], [specC]];
    M.days = { head: [hDay, hBook, hDone, [t('rpCNo'), 'n'], [t('rpCCan'), 'n'], [t('rpCRate'), 'p']], rows: s.map(x => [x.day, x.bookings, x.done, x.no_show, x.cancelled, att(x)]) };
    M.govs = { head: [hGov, hBook, hDone, [t('rpCNo'), 'n'], [t('rpCRate'), 'p']], rows: govs.sort(by('bookings')).map(([id, x]) => [govName(id), x.bookings, x.done, x.no_show, att(x)]) };
    M.places = { head: [hPl, hGov, hBook, hDone, [t('rpCNo'), 'n'], [t('rpCRate'), 'p']], rows: places.sort(by('bookings')).map(([q, x]) => [q.name, govName(q.gov), x.bookings, x.done, x.no_show, att(x)]) };
  } else {
    const gsp = n > 1 ? g.days.map(x => x.patients) : null, book = K(t('kBook'), c.bookings, p.bookings, 'n', sp(x => x.bookings)), hPrev = [t('rpCPrev'), 'n'], hChg = [t('rpCChg'), 'd'];
    M.kpis = pl ? [K(t('rpFirst'), g.patients, g.prevPatients, 'n', gsp), book]
      : [K(t('kNew'), g.patients, g.prevPatients, 'n', gsp), K(t('rpNewPl'), g.places, g.prevPlaces), K(t('rpAct'), m.activePlaces, null, 'n', null, true, t('tkOf', fmt(m.allPlaces))), book];
    const gg = Object.entries(g.byGov).sort(by('patients'));
    const grow = C(t('rpChGrow'), t('rpDaily'), chLine([{ name: t('rpThis'), vals: s.map(x => x.bookings) }, { name: t('rpPrevP'), vals: pm.series.map(x => x.bookings), cls: 'l2 rp-prev' }], lbl, { h: all ? 230 : 170 }), 2, [['a', t('rpThis')], ['rp-prev', t('rpPrevP')]]);
    const newC = C(t(pl ? 'rpFirst' : 'rpChNew'), pl ? t('rpDaily') : '', chCols(g.days.map((x, i) => ({ label: lbl[i], v: x.patients })), { h: 170, cls: 'solid' }));
    const byG = all && C(t('rpChNewGov'), '', chBars(gg.slice(0, 7).map(([id, x]) => ({ label: govName(id), v: x.patients }))), 1);
    M.rows = n > 1 ? [[grow, byG], [newC]] : [[byG]];
    M.days = { head: [hDay, [t(pl ? 'rpFirst' : 'kNew'), 'n'], [t('rpNewPl'), 'n'], hBook, hPrev], rows: s.map((x, i) => [x.day, g.days[i].patients, g.days[i].places, x.bookings, pm.series[i].bookings]) };
    M.govs = { head: [hGov, [t('kNew'), 'n'], [t('rpNewPl'), 'n'], [t('rpAct'), 'n'], hBook, hPrev, hChg], rows: gg.map(([id, x]) => { const cb = m.byGov[id]?.bookings || 0, pb = pm.byGov[id]?.bookings || 0; return [govName(id), x.patients, x.places, x.active, cb, pb, rpChg(cb, pb)]; }) };
    M.places = { head: [hPl, hGov, hBook, hPrev, hChg], rows: places.sort(by('bookings')).map(([q, x, pb]) => [q.name, govName(q.gov), x.bookings, pb, rpChg(x.bookings, pb)]) };
  }
  M.rows = M.rows.map(row => row.filter(Boolean)).filter(row => row.length);
  return M;
}

/* ---------------------------------------------------------------- الرسم (شاشة وورقة من النموذج نفسه) */
const rpVal = (v, u) => (u === 'm' ? iqd(v) : `<span class="num">${fmt(v)}${u === 'p' ? '%' : ''}</span>`);
const rpCell = (v, ty) => (ty === 's' ? esc(v) : ty === 'd' ? (v === '' ? '—' : `<span class="delta ${v >= 0 ? 'good' : 'bad'}"><span class="num" dir="ltr">${v >= 0 ? '+' : '−'}${esc(fmt(Math.abs(v)))}%</span></span>`) : rpVal(v, ty));
const rpTable = (tb, cls, max = Infinity) => `<table class="${cls}"><thead><tr>${tb.head.map(([h, ty]) => `<th scope="col" class="${ty === 's' ? '' : 'end'}">${esc(h)}</th>`).join('')}</tr></thead><tbody>${tb.rows.slice(0, max).map(row => `<tr>${row.map((v, i) => `<td class="${tb.head[i][1] === 's' ? '' : 'end'}">${rpCell(v, tb.head[i][1])}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const rpLegend = lg => (lg ? `<ul class="legend row">${lg.map(([cls, l]) => `<li><i class="lg ${cls}"></i><span>${esc(l)}</span></li>`).join('')}</ul>` : '');
const rpWas = k => (k.sub ? esc(k.sub) : t('rpWas', rpVal(k.p, k.u)));
const RP_TOP = 10;
const rpTopSub = M => t('rpTopOf', fmt(Math.min(RP_TOP, M.places.rows.length)), fmt(M.places.rows.length));
function rpBody(M) {
  const kpi = k => `<article class="card kpi"><header><span>${esc(k.l)}</span>${k.p == null ? '' : delta(k.v, k.p, k.up)}</header><b class="k-val">${rpVal(k.v, k.u)}</b><footer><small>${rpWas(k)}</small>${k.sp ? spark(k.sp) : ''}</footer></article>`;
  const chart = c => `<section class="card"><header class="card-h"><div><h3>${esc(c.t)}</h3>${c.s ? `<p>${esc(c.s)}</p>` : ''}</div>${c.lg ? `<span class="grow"></span>${rpLegend(c.lg)}` : ''}</header><div class="card-b">${c.html}</div></section>`;
  const tcard = (title, sub, tb, max) => `<section class="card rp-tb"><header class="card-h"><div><h3>${esc(title)}</h3>${sub ? `<p>${esc(sub)}</p>` : ''}</div></header><div class="tb-wrap">${rpTable(tb, 'tbl', max)}</div></section>`;
  const tbs = [M.showGov && tcard(t('rpTbGov'), '', M.govs), M.showPl && M.places.rows.length && tcard(t('rpTbPl'), rpTopSub(M), M.places, RP_TOP)].filter(Boolean);
  return `<div class="cols c${M.kpis.length}">${M.kpis.map(kpi).join('')}</div>${M.note ? `<p class="rp-note">${ic('info', 16)}<span>${esc(M.note)}</span></p>` : ''}
    ${M.rows.map(row => `<div class="cols ${row.length < 2 ? 'rp-solo' : row[0].w > 1 ? 'c21' : 'c2'}">${row.map(chart).join('')}</div>`).join('')}
    ${tbs.length ? `<div class="cols ${tbs.length > 1 && M.govs.head.length < 6 ? 'c2' : ''}">${tbs.join('')}</div>` : ''}`;
}
// ورقة A4: غلاف قصير، الأرقام، الرسوم نفسها (SVG متّجه)، ثم الجداول. نصّ حقيقي كلّه — لا صور.
function rpPaper(M) {
  const charts = M.rows.flat(), nar = charts.filter(c => c.w === 1);
  const fig = c => `<figure class="rp-fig${c.w > 1 || (nar.length % 2 && c === nar[nar.length - 1]) ? ' w2' : ''}"><figcaption><b>${esc(c.t)}</b>${c.s ? `<span>${esc(c.s)}</span>` : ''}${rpLegend(c.lg)}</figcaption>${c.html}</figure>`;
  const sec = (h, sub, inner) => `<section class="rp-sec"><h2>${esc(h)}${sub ? `<small>${esc(sub)}</small>` : ''}</h2>${inner}</section>`;
  return `<article class="rp-paper"><header class="rp-cover"><div class="rp-brand"><i></i><b>Clinic IQ</b>${ar() ? `<span>${esc(T.brand[1])}</span>` : ''}<small>© GOOGA</small></div><h1>${esc(M.title)}</h1>
      ${kv([[t('rpScope'), esc(M.scope)], [t('rpPer'), esc(M.period)], [t('rpCmp'), esc(M.before)], [t('rpGen'), esc(`${dDay(NOW)} · ${dTime(NOW)}`)]])}</header>
    <div class="rp-ks">${M.kpis.map(k => `<div class="rp-k"><span>${esc(k.l)}</span><b>${rpVal(k.v, k.u)}</b><small>${rpWas(k)}${k.p == null ? '' : delta(k.v, k.p, k.up)}</small></div>`).join('')}</div>
    ${M.note ? `<p class="rp-pnote">${esc(M.note)}</p>` : ''}${charts.length ? `<div class="rp-figs">${[...charts.filter(c => c.w > 1), ...nar].map(fig).join('')}</div>` : ''}
    ${M.showGov ? sec(t('rpTbGov'), '', rpTable(M.govs, 'rp-t')) : ''}${M.showPl && M.places.rows.length ? sec(t('rpTbPl'), rpTopSub(M), rpTable(M.places, 'rp-t', RP_TOP)) : ''}
    <footer class="rp-end"><span>${esc(M.full)}</span><span>© GOOGA · Clinic IQ</span></footer></article>`;
}

PAGES.reports = () => {
  const { v, r, key, M } = rpCur(), today = dayKey(NOW), ready = M && !M.empty, back = ar() ? 'caret-right' : 'caret-left', fwd = ar() ? 'caret-left' : 'caret-right';
  const acts = btn('PDF', { a: 'rpPdf', kind: 'primary', ico: 'file-pdf', dis: !ready }) + btn('Excel', { a: 'rpXlsx', ico: 'file-xls', dis: !ready });
  const date = k => `<label class="tb-date"><span>${t(k)}</span><input class="input sm" type="date" data-in="v.rp.${k}" data-k="v.rp.${k}" value="${esc(v[k])}" max="${today}"></label>`;
  const bar = `<section class="card rp-bar" aria-label="${esc(t('rpBuild'))}">
    <div class="rp-row">${seg('v.rp.kind', ['financial', 'operational', 'growth'].map(k => [k, t('rpK.' + k)]), { label: t('rpKind') })}<i class="rp-sep"></i>
      ${sel('v.rp.gov', govOpts(), { all: t('plAllG'), cls: 'sm', attrs: `data-then="rpGov" aria-label="${esc(t('rpCGov'))}"` })}${sel('v.rp.place', placeOpts().filter(([id]) => !v.gov || DB.byId[id].gov === v.gov), { all: t('rpAllPl'), cls: 'sm rp-pl', attrs: `data-then="rpPlace" aria-label="${esc(t('cPlace'))}"` })}</div>
    <div class="rp-row">${seg('v.rp.per', ['day', 'week', 'month', 'range'].map(k => [k, t('rpP.' + k)]), { label: t('rpPer') })}<i class="rp-sep"></i>
      <span class="rp-step">${btn('', { a: 'rpStep', kind: 'ghost', sm: true, ico: back, attrs: 'data-v="-1"', title: t('rpPrevP') })}<b class="rp-when" aria-live="polite">${esc(r.text)}</b>${btn('', { a: 'rpStep', kind: 'ghost', sm: true, ico: fwd, attrs: 'data-v="1"', title: t('rpNextP'), dis: r.last })}</span>
      ${v.per === 'range' ? date('from') + date('to') : ''}<span class="grow"></span><span class="rp-vs">${esc(t('rpWas', rpSpan(r.pFrom, r.pTo)))}</span></div></section>`;
  const box = h => `<div class="card card-b rp-sk">${sk('34%', 16)}${sk('100%', h)}</div>`;
  const body = failed(key) ? `<div class="card">${errBox('retry', 'data-id="rp|"')}</div>`
    : !M ? `<div class="cols c4">${`<div class="card kpi">${sk('50%')}${sk('40%', 30)}${sk('70%')}</div>`.repeat(4)}</div><div class="cols c21">${box(250)}${box(250)}</div>`
    : M.empty ? `<div class="card">${empty('chart-bar', t('rpEmpty'), t('rpEmptyP'), v.per === 'month' && r.last ? '' : btn(t('rpThisMonth'), { a: 'rpNow', ico: 'calendar-blank' }))}</div>`
    : rpBody(M);
  return head(t('nav.reports'), esc(t('rpSub')), acts) + bar + body;
};

Object.assign(A, {
  // السابق/التالي: يوم، أسبوع، شهر، أو بطول المدى المخصّص — ولا يدخل المستقبل
  rpStep(d) {
    const v = RP(), r = rpRange(), n = +d.v, today = dayKey(NOW);
    if (v.per === 'range') { let to = rpAdd(r.to, n * r.days); if (to > today) to = today; v.to = to; v.from = rpAdd(to, 1 - r.days); }
    else { const at = v.per === 'month' ? rpMon(r.from, n) : rpAdd(r.from, n * (v.per === 'week' ? 7 : 1)); v.at = at > today ? today : at; if (rpRange().last) v.at = today; }   // الفترة الجارية ترتكز على اليوم
    render();
  },
  // اختيار مكان يغلب المحافظة؛ وتغيير المحافظة يُسقط مكاناً ليس فيها
  rpGov() { const v = RP(); if (v.place && DB.byId[v.place].gov !== v.gov) v.place = ''; },
  rpPlace() { const v = RP(); if (v.place) v.gov = DB.byId[v.place].gov; },
  rpNow() { Object.assign(RP(), { per: 'month', at: dayKey(NOW) }); render(); },
  rpPdf() {
    const M = rpCur().M; if (!M || M.empty) return;
    document.title = M.file; addEventListener('afterprint', rerender, { once: true });   // اسم ملف الـPDF المقترح؛ render() يعيد العنوان
    printDoc(rpPaper(M), `@page{size:A4;margin:18mm 14mm 16mm;@bottom-center{content:counter(page${nu() === 'arab' ? ',arabic-indic' : ''});font:8pt Vazirmatn,sans-serif}}`);
    api.audit('report.export', t('act.export'), M.full); toast(t('rpPdfOk'));
  },
  rpXlsx() {
    const M = rpCur().M; if (!M || M.empty) return;
    const unit = u => (u === 'm' ? ` (${t('iqd')})` : u === 'p' || u === 'd' ? ' %' : ''), sheet = (name, tb) => ({ name, title: `${name} — ${M.full}`, head: tb.head.map(([h, ty]) => h + unit(ty)), rows: tb.rows });
    const sum = [...M.kpis.map(k => [k.l + unit(k.u) + (k.sub ? ` (${k.sub})` : ''), k.v, k.p ?? '', rpChg(k.v, k.p)]), ...M.more.map(([l, c, p]) => [l, c, p, rpChg(c, p)])];
    saveFile(M.file + '.xlsx', xlsxOf([{ name: t('rpShSum'), title: M.full, head: [t('rpCMetric'), t('rpCVal'), t('rpPrevP'), t('rpCChg') + ' %'], rows: sum }, sheet(t('rpShDay'), M.days), sheet(t('rpTbGov'), M.govs), sheet(t('rpShPl'), M.places)]), 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    api.audit('report.export', t('act.export'), M.full); toast(t('rpXlsOk'));
  },
});
