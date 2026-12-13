/* ============ 20-dashboard — الرئيسية ============
   التوقيع: «وصل اليوم» الكهرماني المثقوب (بطاقة الدور في التطبيق) — أرقام اليوم كعُقَب الوصل وتحته مسار الحالات.
   تحته: أرقام آخر 30 يوماً مع المقارنة، رسم الحجوزات والحضور، طرق الدفع، المحافظات، ما يحتاج نظرك، وآخر الحجوزات. */
Object.assign(T, {
  dhSub: ['Today across every clinic and lab', 'اليوم في كل العيادات والمختبرات'], dhReport: ['Today’s report', 'تقرير اليوم'], dhAdd: ['Add a place', 'أضف مكاناً'],
  tkToday: ['Bookings today', 'حجوزات اليوم'], tkYest: ['Yesterday {0}', 'أمس {0}'], tkArr: ['Attended', 'حضروا'], tkNo: ['No-shows', 'غابوا'], tkInc: ['Recorded income', 'دخل مسجَّل'], tkPl: ['Active places', 'أماكن نشطة'], tkOf: ['of {0}', 'من {0}'], tkNew: ['New patients', 'مراجعون جدد'],
  tkPath: ['Where today’s bookings stand', 'أين وصلت حجوزات اليوم'],
  k30: ['Last 30 days', 'آخر 30 يوماً'], kBook: ['Bookings', 'الحجوزات'], kShow: ['Attendance rate', 'نسبة الحضور'], kShowS: ['{0} attended · {1} absent', '{0} حضروا · {1} غابوا'], kInc: ['Recorded income', 'الدخل المسجَّل'], kIncS: ['Paid at reception', 'مدفوع عند الاستقبال'], kNew: ['New patients', 'مراجعون جدد'], kNewS: ['{0} new places', '{0} أماكن جديدة'],
  chFlow: ['Bookings and attendance', 'الحجوزات والحضور'], chFlowS: ['Day by day, last 30 days', 'يوماً بيوم، آخر 30 يوماً'], lgBook: ['Booked', 'حُجز'], lgDone: ['Attended', 'حضر'], lgNo: ['Absent', 'غاب'],
  chPay: ['How patients paid', 'كيف دفع المراجعون'], chPayS: ['At reception, last 30 days', 'عند الاستقبال، آخر 30 يوماً'], chPayC: ['thousand IQD', 'ألف د.ع'],
  chGov: ['Busiest governorates', 'أنشط المحافظات'], chGovS: ['Bookings, last 30 days', 'حجوزات آخر 30 يوماً'],
  needT: ['Needs your eye', 'يحتاج نظرك'], needTk: ['New support tickets', 'بلاغات دعم جديدة'], needRt: ['Ratings reported as abusive', 'تقييمات مبلَّغ عنها'], needOff: ['Places switched off', 'أماكن مطفأة'], needAc: ['Accounts that never signed in', 'حسابات لم تدخل بعد'], needOk: ['All clear', 'لا شيء ينتظرك'],
  liveT: ['Latest bookings', 'آخر الحجوزات'], liveS: ['Today, newest first', 'اليوم، الأحدث أولاً'], liveAll: ['All bookings', 'كل الحجوزات'], liveNone: ['No bookings yet today', 'لا حجوزات اليوم بعد'],
});
const dashSk = () => `<section class="tk tk-sk">${sk('30%', 20)}${sk('18%', 64)}${sk('80%', 18)}</section><div class="cols c4">${`<div class="card kpi">${sk('50%')}${sk('40%', 30)}${sk('70%')}</div>`.repeat(4)}</div>`;
PAGES.home = () => {
  const d = need('today', api.today), m = need('stats30', () => api.stats());
  const acts = btn(t('dhReport'), { a: 'go', ico: 'chart-bar', attrs: 'data-v="reports"' }) + btn(t('dhAdd'), { a: 'placeNew', kind: 'primary', ico: 'plus' });
  if (failed('today') || failed('stats30')) return head(t('nav.home'), esc(t('dhSub')), acts) + `<div class="card">${errBox('retry', 'data-id=""')}</div>`;
  if (!d || !m) return head(t('nav.home'), esc(t('dhSub')), acts) + dashSk();
  const x = d.t, y = d.yd, attended = x.arrived + x.with_doctor + x.done;
  const stub = (lbl, val, sub = '') => `<div class="tk-stub"><span>${esc(lbl)}</span><b>${val}</b>${sub ? `<small>${sub}</small>` : ''}</div>`;
  const step = (k, n, on) => `<li class="${on ? 'on' : ''}"><i></i><span>${t('bs.' + k)}</span><b class="num">${fmt(n)}</b></li>`;
  const ticket = `<section class="tk" aria-label="${esc(t('tkToday'))}">
    <div class="tk-row"><div class="tk-main"><span>${t('tkToday')}</span><b class="num">${fmt(x.bookings)}</b><small>${t('tkYest', fmt(y.bookings))} ${delta(x.bookings, y.bookings)}</small></div>
      <div class="tk-stubs">${stub(t('tkArr'), `<span class="num">${fmt(attended)}</span>`, `${fmt(pct(attended, x.bookings - x.booked || 1))}%`)}${stub(t('tkNo'), `<span class="num">${fmt(x.no_show)}</span>`, t('tkYest', fmt(y.no_show)))}${stub(t('tkInc'), `<span class="num">${fmt(x.income)}</span>`, t('iqd'))}${stub(t('tkPl'), `<span class="num">${fmt(d.activePlaces)}</span>`, t('tkOf', fmt(d.allPlaces)))}${stub(t('tkNew'), `<span class="num">${fmt(d.newPatients)}</span>`)}</div></div>
    <div class="tk-perf" aria-hidden="true"></div>
    <div class="tk-foot"><span class="tk-cap">${t('tkPath')}</span><ol class="tk-steps">${step('booked', x.booked, 1)}${step('arrived', x.arrived, x.arrived)}${step('with_doctor', x.with_doctor, x.with_doctor)}${step('done', x.done, x.done)}</ol><span class="tk-out">${t('bs.no_show')} <b class="num">${fmt(x.no_show)}</b> · ${t('bs.cancelled')} <b class="num">${fmt(x.cancelled)}</b></span></div></section>`;
  const c = m.cur, p = m.prev, s = m.series, shown = pct(c.done, c.done + c.no_show), shownP = pct(p.done, p.done + p.no_show);
  const kpi = (lbl, val, sub, dl, sp) => `<article class="card kpi"><header><span>${esc(lbl)}</span>${dl}</header><b class="k-val">${val}</b><footer><small>${sub}</small>${sp || ''}</footer></article>`;
  const kpis = `<div class="cols c4" aria-label="${esc(t('k30'))}">${kpi(t('kBook'), `<span class="num">${fmt(c.bookings)}</span>`, esc(t('k30')), delta(c.bookings, p.bookings), spark(s.map(v => v.bookings)))}
    ${kpi(t('kShow'), `<span class="num">${fmt(shown)}%</span>`, esc(t('kShowS', fmt(c.done), fmt(c.no_show))), delta(shown, shownP), spark(s.map(v => pct(v.done, v.done + v.no_show || 1))))}
    ${kpi(t('kInc'), iqd(c.income), esc(t('kIncS')), delta(c.income, p.income), spark(s.map(v => v.income)))}
    ${kpi(t('kNew'), `<span class="num">${fmt(m.newPatients)}</span>`, esc(t('kNewS', fmt(m.newPlaces))), delta(m.newPatients, m.prevPatients), '')}</div>`;
  const lbl = s.map(v => dShort(new Date(v.day + 'T12:00:00+03:00')));
  const flow = `<section class="card"><header class="card-h"><div><h3>${t('chFlow')}</h3><p>${t('chFlowS')}</p></div><span class="grow"></span><ul class="legend row"><li><i class="lg a"></i><span>${t('lgBook')}</span></li><li><i class="lg d"></i><span>${t('lgDone')}</span></li><li><i class="lg e"></i><span>${t('lgNo')}</span></li></ul></header>
    <div class="card-b">${chLine([{ name: t('lgBook'), vals: s.map(v => v.bookings) }, { name: t('lgDone'), vals: s.map(v => v.done), cls: 'l2' }, { name: t('lgNo'), vals: s.map(v => v.no_show), cls: 'l3' }], lbl, { h: 230 })}</div></section>`;
  const pay = `<section class="card"><header class="card-h"><div><h3>${t('chPay')}</h3><p>${t('chPayS')}</p></div></header><div class="card-b">${chDonut([{ label: t('pm.cash'), v: m.byMethod.cash, cls: 'a' }, { label: t('pm.qi'), v: m.byMethod.qi, cls: 'b' }, { label: t('pm.card'), v: m.byMethod.card, cls: 'c' }], `<b class="num">${fmt(c.income / 1000)}</b><small>${t('chPayC')}</small>`)}</div></section>`;
  const govs = Object.entries(m.byGov).sort((a, b) => b[1].bookings - a[1].bookings).slice(0, 7).map(([g, v]) => ({ label: govName(g), v: v.bookings }));
  const gov = `<section class="card"><header class="card-h"><div><h3>${t('chGov')}</h3><p>${t('chGovS')}</p></div></header><div class="card-b">${chBars(govs)}</div></section>`;
  const offN = d.allPlaces - d.activePlaces, neverN = DASH_NEVER();
  const row = (n, lbl, ico, page, tone, extra = '') => (n ? `<li><a href="#" class="need-r" data-a="go" data-v="${page}" ${extra}><span class="ibox ${tone}">${ic(ico, 20)}</span><span class="grow">${esc(lbl)}</span><b class="num">${fmt(n)}</b>${ic(ar() ? 'caret-left' : 'caret-right', 14)}</a></li>` : '');
  const rows = row(m.newTickets, t('needTk'), 'lifebuoy', 'tickets', 'bad') + row(m.flagged, t('needRt'), 'flag', 'ratings', 'bad') + row(offN, t('needOff'), 'power', 'places', '', 'data-tab="tb.places.filters.on" data-tv="false"') + row(neverN, t('needAc'), 'user-circle-dashed', 'places', '');
  const needs = `<section class="card"><header class="card-h"><div><h3>${t('needT')}</h3></div></header><div class="card-b">${rows ? `<ul class="need">${rows}</ul>` : empty('check-circle', t('needOk'))}</div></section>`;
  const live = `<section class="card"><header class="card-h"><div><h3>${t('liveT')}</h3><p>${t('liveS')}</p></div><span class="grow"></span>${btn(t('liveAll'), { a: 'go', kind: 'ghost', sm: true, attrs: 'data-v="bookings"' })}</header><div class="card-b">${d.live.length ? `<ul class="live">${d.live.map(b => `<li><span class="lv-no num">${fmt(b.no)}</span><span class="grow who"><span><b>${esc(b.pname)}</b><small>${esc(DB.byId[b.place].name)}</small></span></span><span class="lv-t num">${esc(dTime(b.at))}</span>${bookSt(b.status)}</li>`).join('')}</ul>` : empty('calendar-blank', t('liveNone'))}</div></section>`;
  return head(t('nav.home'), esc(t('dhSub')), acts) + ticket + kpis + `<div class="cols c21">${flow}${pay}</div><div class="cols c3">${gov}${needs}${live}</div>`;
};
// عدد الحسابات التي لم تدخل قط — يأتي من الخادم ضمن أرقام اللوحة عند الربط
const DASH_NEVER = () => DB.accounts.filter(a => a.on && !a.last).length;
