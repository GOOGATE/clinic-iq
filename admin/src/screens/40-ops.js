/* ============ 40-ops — الحجوزات، المدفوعات، المراجعون ============
   ثلاث شاشات للعرض فقط: الأدمن يرى ولا يغيّر. حالة الحجز يغيّرها الاستقبال من التطبيق، والدفع يُسجَّل عند الاستقبال
   (لا دفع إلكتروني ولا زرّ دفع). لا سبب زيارة ولا أي حقل طبي في أي مكان هنا — والخادم هو من يمنعها. */
Object.assign(T, {
  opView: ['View only. Reception changes a booking’s status from the app.', 'للعرض فقط. الاستقبال يغيّر حالة الحجز من التطبيق.'], opAllP: ['All places', 'كل الأماكن'], opPatient: ['Patient', 'المراجع'],
  bkSearch: ['Search by patient, booking number or place', 'ابحث بالمراجع أو رقم الحجز أو المكان'], bkAllS: ['All statuses', 'كل الحالات'], bkAllSrc: ['App and reception', 'التطبيق والاستقبال'], 'src.app': ['App', 'التطبيق'], 'src.desk': ['Reception desk', 'الاستقبال'],
  bkNo: ['Booking no.', 'رقم الحجز'], bkAt: ['Appointment', 'الموعد'], bkQ: ['Queue no.', 'رقم الدور'], bkSt: ['Status', 'الحالة'], bkSrc: ['Source', 'المصدر'], bkFee: ['Fee', 'السعر'],
  bkT: ['Booking {0}', 'الحجز {0}'], bkPath: ['Status path', 'مسار الحالة'], bkFacts: ['Booking details', 'تفاصيل الحجز'], bkDay: ['Date', 'التاريخ'], bkTime: ['Time', 'الوقت'],
  pySub: ['Recorded at reception: cash, Qi Card or card. View only — the panel takes no payments.', 'تُسجَّل عند الاستقبال: نقد أو كي كارد أو بطاقة. للعرض فقط — اللوحة لا تستلم أي دفعة.'],
  pySearch: ['Search by receipt number, patient or place', 'ابحث برقم الوصل أو المراجع أو المكان'], pyAllM: ['All methods', 'كل طرق الدفع'],
  pyNo: ['Receipt no.', 'رقم الوصل'], pyAmt: ['Amount', 'المبلغ'], pyM: ['Method', 'طريقة الدفع'], pyAt: ['Time', 'الوقت'], pyBy: ['Recorded by', 'سجّله'],
  pySum: ['Summary of the payments shown', 'ملخّص المدفوعات المعروضة'], pyTotal: ['Total recorded', 'المجموع المسجَّل'], pyCnt: ['{0} receipts', '{0} وصلاً'], pyAllN: ['all payments', 'كل المدفوعات'], pyFiltN: ['current filters', 'حسب التصفية الحالية'],
  ptSub: ['Patient accounts in the app. View only.', 'حسابات المراجعين في التطبيق. للعرض فقط.'],
  ptNote: ['No medical data appears here. It is hidden from the administration, and the server enforces that.', 'لا تظهر هنا أي بيانات طبية. هي محجوبة عن الإدارة، والخادم هو من يمنعها.'],
  ptSearch: ['Search by name or phone', 'ابحث بالاسم أو الهاتف'], ptAllGen: ['Male and female', 'ذكور وإناث'], 'g.m': ['Male', 'ذكر'], 'g.f': ['Female', 'أنثى'], ptAllOn: ['All accounts', 'كل الحسابات'],
  ptName: ['Name', 'الاسم'], ptGen: ['Gender', 'الجنس'], ptAge: ['Age', 'العمر'], ptYears: ['{0} years', '{0} سنة'], ptJoined: ['Joined', 'انضمّ'], ptLast: ['Last booking', 'آخر حجز'],
  ptFacts: ['Account', 'الحساب'], ptLatest: ['Latest bookings', 'آخر الحجوزات'], ptLatestS: ['Place, date and status only.', 'المكان والتاريخ والحالة فقط.'], ptOf: ['Latest {0} of {1}.', 'آخر {0} من {1}.'], ptNoBk: ['No bookings yet', 'لا حجوزات بعد'],
});

/* ---------------------------------------------------------------- خادم وهمي — يُستبدل عند الربط
   مجموع المدفوعات المطابقة للتصفية (عند الربط: GET /v1/payments/summary)، وحجوزات مراجع واحد (GET /v1/patients/:id/bookings). */
api.paySum = opts => api.all('payments', opts).then(rows => {
  const m = { total: 0, n: rows.length, by: Object.fromEntries(METHODS.map(k => [k, { sum: 0, n: 0 }])) };
  for (const p of rows) { m.total += p.amount; m.by[p.method].sum += p.amount; m.by[p.method].n++; }
  return m;
});
api.patientBookings = (id, size = 8) => api.all('bookings', { sort: 'at', dir: 'desc' }).then(rows => { const mine = rows.filter(b => b.patient === +id); return { rows: mine.slice(0, size), total: mine.length }; });

/* ---------------------------------------------------------------- قطع مشتركة بين الشاشات الثلاث */
const opNote = (icon, txt) => `<p class="op-note">${icon}<span>${esc(txt)}</span></p>`;
const opAt = d => `<span class="two"><b>${esc(dDay(d))}</b><small>${esc(dTime(d))}</small></span>`;
const opAtX = d => new Date(+d + 3 * 36e5).toISOString().slice(0, 16).replace('T', ' ');   // للتصدير: توقيت بغداد بصيغة يفرزها Excel
const opPlace = id => { const p = DB.byId[id]; return `<span class="two"><b>${esc(p.name)}</b><small>${esc(govName(p.gov))}</small></span>`; };
const opPlaceX = id => `${DB.byId[id].name} · ${govName(DB.byId[id].gov)}`;
const opPlaceF = () => [{ k: 'place', all: t('opAllP'), options: placeOpts() }, { k: 'gov', all: t('plAllG'), options: govOpts() }];
const opSk = () => sk('100%', 46) + sk('72%', 16) + sk('88%', 16) + sk('56%', 16);

/* ---------------------------------------------------------------- الحجوزات */
const BOOK_TB = () => ({
  kind: 'bookings', title: t('nav.bookings'), sort: 'at', dir: 'desc', dates: true, search: t('bkSearch'), rowA: 'bookingOpen', empty: ['calendar-blank', t('nothing')],
  filters: [...opPlaceF(), { k: 'status', all: t('bkAllS'), options: STATUSES.map(s => [s, t('bs.' + s)]) }, { k: 'src', all: t('bkAllSrc'), options: [['app', t('src.app')], ['desk', t('src.desk')]] }],
  cols: [
    { h: t('bkNo'), sort: 'id', cls: 'nowrap', cell: b => ltr(b.id), x: b => b.id },
    { h: t('opPatient'), sort: 'pname', cell: b => `<b class="w6">${esc(b.pname)}</b>`, x: b => b.pname },
    { h: t('cPlace'), sort: 'placeName', cell: b => opPlace(b.place), x: b => opPlaceX(b.place) },
    { h: t('bkAt'), sort: 'at', cls: 'nowrap', cell: b => opAt(b.at), x: b => opAtX(b.at) },
    { h: t('bkQ'), sort: 'no', cell: b => `<span class="lv-no num">${fmt(b.no)}</span>`, x: b => b.no },
    { h: t('bkSt'), cls: 'nowrap', cell: b => bookSt(b.status), x: b => t('bs.' + b.status) },
    { h: t('bkSrc'), cls: 'nowrap', cell: b => tag(t('src.' + b.src)), x: b => t('src.' + b.src) },
    { h: t('bkFee'), sort: 'fee', cls: 'nowrap end', cell: b => iqd(b.fee), x: b => b.fee },
  ],
});
PAGES.bookings = () => head(t('nav.bookings'), esc(t('opView'))) + table('bookings', BOOK_TB());

// مسار الحالة: حاجز ← وصل ← عند الطبيب ← انتهى؛ و«لم يحضر/ملغى» نهاية جانبية بعد الحجز
const BK_PATH = ['booked', 'arrived', 'with_doctor', 'done'];
const bkPath = s => {
  const off = s === 'no_show' || s === 'cancelled', steps = off ? ['booked', s] : BK_PATH, at = steps.indexOf(s);
  return `<ol class="bk-path" aria-label="${esc(t('bkPath'))}">${steps.map((k, i) => `<li class="${i <= at ? 'on' : ''}${i === at ? ' cur' : ''}${off && i ? ` off ${STATUS_TONE[k]}` : ''}"${i === at ? ' aria-current="step"' : ''}><i></i><span>${esc(t('bs.' + k))}</span></li>`).join('')}</ol>`;
};
A.bookingOpen = d => { fresh('bk:'); openDrawer({ type: 'booking', id: +d.id }); };
DRAWERS.booking = dr => {
  const key = 'bk:' + dr.id, b = need(key, () => api.get('bookings', dr.id)), title = t('bkT', digits(dr.id));
  if (failed(key)) return { title, body: errBox('retry', `data-id="${key}"`) };
  if (!b) return { title, body: opSk() };
  const p = DB.byId[b.place];
  return { title, sub: esc(b.pname), body: `<h3 class="m-sec">${esc(t('bkPath'))}</h3>${bkPath(b.status)}${opNote(ic('info', 18), t('opView'))}<h3 class="m-sec">${esc(t('bkFacts'))}</h3>` +
    kv([[t('bkNo'), ltr(b.id)], [t('bkSt'), bookSt(b.status)], [t('opPatient'), esc(b.pname)], [t('bkQ'), `<span class="num">${fmt(b.no)}</span>`], [t('cPlace'), esc(p.name)], [t('pfOwner'), esc(p.owner)],
      [t('cWhere'), esc(`${govName(p.gov)} · ${p.district}`)], [t('bkSrc'), esc(t('src.' + b.src))], [t('bkDay'), esc(dDay(b.at))], [t('bkTime'), esc(dTime(b.at))], [t('bkFee'), iqd(b.fee)]]) };
};

/* ---------------------------------------------------------------- المدفوعات — ما سُجّل عند الاستقبال؛ لا زرّ دفع هنا إطلاقاً */
const PAY_TB = () => ({
  kind: 'payments', title: t('nav.payments'), sort: 'at', dir: 'desc', dates: true, search: t('pySearch'), empty: ['money', t('nothing')],
  filters: [...opPlaceF(), { k: 'method', all: t('pyAllM'), options: METHODS.map(m => [m, t('pm.' + m)]) }],
  cols: [
    { h: t('pyNo'), sort: 'id', cls: 'nowrap', cell: p => ltr(p.id), x: p => p.id },
    { h: t('opPatient'), sort: 'pname', cell: p => `<b class="w6">${esc(p.pname)}</b>`, x: p => p.pname },
    { h: t('cPlace'), sort: 'placeName', cell: p => opPlace(p.place), x: p => opPlaceX(p.place) },
    { h: t('pyAmt'), sort: 'amount', cls: 'nowrap', cell: p => iqd(p.amount), x: p => p.amount },
    { h: t('pyM'), cls: 'nowrap', cell: p => tag(t('pm.' + p.method)), x: p => t('pm.' + p.method) },
    { h: t('pyAt'), sort: 'at', cls: 'nowrap', cell: p => opAt(p.at), x: p => opAtX(p.at) },
    { h: t('pyBy'), sort: 'by', cell: p => esc(p.by), x: p => p.by },
  ],
});
const PAY_LG = { cash: 'a', qi: 'b', card: 'c' };   // ألوان طرق الدفع كما في رسم الرئيسية
let payLast;   // آخر ملخّص وصل — يبقى ظاهراً (باهتاً) حتى يصل ملخّص التصفية الجديدة
PAGES.payments = () => {
  const tb = table('payments', PAY_TB()), s = S.tb.payments, f = { q: s.q, filters: s.filters, from: s.from, to: s.to }, key = 'paySum:' + JSON.stringify(f);
  // يُطلب بعد أن يستقرّ الجدول، فلا طلب لكل حرف يُكتب في البحث
  const got = TB.payments.loading && !D[key] ? null : need(key, () => api.paySum(f));
  if (got) payLast = got;
  const m = payLast, some = s.q || s.from || s.to || Object.values(s.filters).some(v => v !== '' && v != null);
  const card = (lbl, sum, n, more) => `<article class="card kpi"><header><span>${lbl}</span></header><b class="k-val">${iqd(sum)}</b><footer><small>${esc(t('pyCnt', fmt(n)))} · ${more}</small></footer></article>`;
  const strip = failed(key) ? `<div class="card py-err" role="alert">${st('bad', t('loadFail'))}<span class="grow"></span>${btn(t('retry'), { a: 'retry', sm: true, ico: 'arrow-clockwise', attrs: `data-id="${esc(key)}"` })}</div>`
    : !m ? `<div class="cols c4 py-sum">${`<div class="card kpi">${sk('50%')}${sk('70%', 30)}${sk('40%')}</div>`.repeat(4)}</div>`
    : `<section class="cols c4 py-sum${got ? '' : ' is-stale'}" aria-label="${esc(t('pySum'))}" aria-busy="${!got}">${card(esc(t('pyTotal')), m.total, m.n, esc(t(some ? 'pyFiltN' : 'pyAllN')))}${METHODS.map(k => card(`<i class="lg ${PAY_LG[k]}"></i>${esc(t('pm.' + k))}`, m.by[k].sum, m.by[k].n, `<span class="num">${esc(fmt(pct(m.by[k].sum, m.total)))}%</span>`)).join('')}</section>`;
  return head(t('nav.payments'), esc(t('pySub'))) + strip + tb;
};

/* ---------------------------------------------------------------- المراجعون — حساب وحجوزات فقط، بلا أي معلومة طبية */
const patSt = p => st(p.on ? 'ok' : 'mute', t(p.on ? 'acOn' : 'acOff'));
const PAT_TB = () => ({
  kind: 'patients', title: t('nav.patients'), sort: 'joined', dir: 'desc', search: t('ptSearch'), rowA: 'patientOpen', empty: ['users', t('nothing')],
  filters: [{ k: 'gov', all: t('plAllG'), options: govOpts() }, { k: 'gender', all: t('ptAllGen'), options: [['m', t('g.m')], ['f', t('g.f')]] }, { k: 'on', all: t('ptAllOn'), options: [['true', t('acOn')], ['false', t('acOff')]] }],
  cols: [
    { h: t('ptName'), sort: 'name', cell: p => `<span class="who">${avatar(p.name)}<span><b>${esc(p.name)}</b></span></span>`, x: p => p.name },
    { h: t('cPhone'), cls: 'nowrap', cell: p => ltr(p.phone), x: p => p.phone },
    { h: t('pfGov'), sort: 'gov', cls: 'nowrap', cell: p => esc(govName(p.gov)), x: p => govName(p.gov) },
    { h: t('ptGen'), sort: 'gender', cls: 'nowrap', cell: p => esc(t('g.' + p.gender)), x: p => t('g.' + p.gender) },
    { h: t('ptAge'), sort: 'age', cell: p => `<span class="num">${fmt(p.age)}</span>`, x: p => p.age },
    { h: t('ptJoined'), sort: 'joined', cls: 'nowrap', cell: p => esc(dDay(p.joined)), x: p => dayKey(p.joined) },
    { h: t('nav.bookings'), sort: 'bookings', cell: p => `<b class="num">${fmt(p.bookings)}</b>`, x: p => p.bookings },
    { h: t('ptLast'), sort: 'last', cls: 'nowrap', cell: p => (p.last ? esc(dDay(p.last)) : '<span class="sub">—</span>'), x: p => (p.last ? dayKey(p.last) : '') },
    { h: t('account'), sort: 'on', cls: 'nowrap', cell: patSt, x: p => t(p.on ? 'acOn' : 'acOff') },
  ],
});
PAGES.patients = () => head(t('nav.patients'), esc(t('ptSub'))) + opNote(ic('shield-check', 18), t('ptNote')) + table('patients', PAT_TB());
A.patientOpen = d => { fresh('pat'); openDrawer({ type: 'patient', id: +d.id }); };
DRAWERS.patient = dr => {
  const k1 = 'pat:' + dr.id, k2 = 'patb:' + dr.id, p = need(k1, () => api.get('patients', dr.id)), bk = need(k2, () => api.patientBookings(dr.id));
  if (failed(k1) || failed(k2)) return { title: t('nav.patients'), body: errBox('retry', 'data-id="pat"') };
  if (!p || !bk) return { title: t('loading'), body: opSk() };
  const list = bk.rows.length ? `<ul class="live">${bk.rows.map(b => `<li><span class="grow who"><span><b>${esc(DB.byId[b.place].name)}</b><small>${esc(dDay(b.at))} · ${esc(dTime(b.at))}</small></span></span>${bookSt(b.status)}</li>`).join('')}</ul>` : empty('calendar-blank', t('ptNoBk'));
  return { title: p.name, sub: ltr(p.phone), body: opNote(ic('shield-check', 18), t('ptNote')) + `<h3 class="m-sec">${esc(t('ptFacts'))}</h3>` +
    kv([[t('account'), patSt(p)], [t('cPhone'), ltr(p.phone)], [t('pfGov'), esc(govName(p.gov))], [t('ptGen'), esc(t('g.' + p.gender))], [t('ptAge'), esc(t('ptYears', fmt(p.age)))], [t('ptJoined'), esc(dDay(p.joined))],
      [t('nav.bookings'), `<span class="num">${fmt(p.bookings)}</span>`], [t('ptLast'), p.last ? esc(dDay(p.last)) : '—']]) +
    `<h3 class="m-sec">${esc(t('ptLatest'))}</h3><p class="hint">${esc(t('ptLatestS'))}${bk.total > bk.rows.length ? ' ' + esc(t('ptOf', fmt(bk.rows.length), fmt(bk.total))) : ''}</p>${list}` };
};
