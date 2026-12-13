/* ============ 50-follow — المتابعة: بلاغات الدعم، التقييمات، المراسلة + سجلّ النشاط ============
   البلاغات: مبدّل حالة بأعداد حيّة، جدول، ودرج فيه الردود وصندوق الردّ وملاحظة داخلية وأفعال الحالة.
   التقييمات: شريط ملخّص، جدول، إخفاء بسبب إلزامي. المراسلة: أرقام فقط — لا نصّ محادثة في اللوحة إطلاقاً.
   السجلّ: من فعل ماذا ومتى. كل تغيير يمرّ بـapi.patch ثم api.audit، والخادم هو الحَكَم. لا بيانات طبية هنا. */
Object.assign(T, {
  'sup.sub': ['Sent from the support form in the app', 'تصل من نموذج الدعم في التطبيق'], 'sup.search': ['Search name, phone or text', 'ابحث بالاسم أو الهاتف أو الرقم أو النصّ'], 'sup.stL': ['Ticket status', 'حالة البلاغ'],
  'sup.s.new': ['New', 'جديد'], 'sup.s.open': ['Open', 'مفتوح'], 'sup.s.answered': ['Answered', 'أُجيب'], 'sup.s.closed': ['Closed', 'مغلق'],
  'sup.k.booking': ['Booking', 'الحجز'], 'sup.k.queue': ['Queue', 'الدور'], 'sup.k.account': ['Account', 'الحساب'], 'sup.k.place_info': ['Place details', 'معلومات المكان'], 'sup.k.suggestion': ['Suggestion', 'اقتراح'], 'sup.k.other': ['Other', 'أخرى'],
  'sup.cNo': ['No.', 'الرقم'], 'sup.cFrom': ['Sender', 'المرسل'], 'sup.cMsg': ['Message', 'الرسالة'], 'sup.cTime': ['Received', 'وصل'], 'sup.cSt': ['Status', 'الحالة'], 'sup.none': ['No tickets yet', 'لا بلاغات بعد'],
  'sup.t': ['Ticket {0}', 'بلاغ {0}'], 'sup.noMed': ['Do not ask for or write medical information here.', 'لا تطلب معلومات طبية ولا تكتبها هنا.'],
  'sup.thread': ['Replies', 'الردود'], 'sup.noReply': ['No replies yet', 'لا ردود بعد'], 'sup.admin': ['Admin', 'الإدارة'],
  'sup.reply': ['Your reply', 'ردّك'], 'sup.replyPh': ['Write a short, clear reply', 'اكتب ردّاً قصيراً وواضحاً'], 'sup.replyH': ['Sent to the person who opened the ticket.', 'يُرسَل إلى صاحب البلاغ.'], 'sup.send': ['Send reply', 'أرسل الردّ'], 'sup.sent': ['Reply sent — ticket marked answered', 'أُرسل الردّ — صار البلاغ «أُجيب»'],
  'sup.note': ['Internal note', 'ملاحظة داخلية'], 'sup.noteH': ['For the admin only. Never sent to the patient.', 'للإدارة وحدها. لا تُرسَل إلى المراجع أبداً.'], 'sup.noteSave': ['Save note', 'احفظ الملاحظة'], 'sup.noteSaved': ['Note saved', 'حُفظت الملاحظة'],
  'sup.markOpen': ['Mark as open', 'علّمه مفتوحاً'], 'sup.opened': ['Ticket marked open', 'صار البلاغ مفتوحاً'], 'sup.close': ['Close ticket', 'أغلق البلاغ'], 'sup.closeQ': ['Close ticket {0}?', 'تغلق البلاغ {0}؟'], 'sup.closeP': ['The reason is kept in the activity log. You can reopen the ticket later.', 'يُحفظ السبب في سجلّ النشاط. يمكنك إعادة فتح البلاغ لاحقاً.'], 'sup.closed': ['Ticket closed', 'أُغلق البلاغ'],
  'sup.reopen': ['Reopen', 'أعد فتحه'], 'sup.reopened': ['Ticket reopened', 'أُعيد فتح البلاغ'], 'sup.closedH': ['This ticket is closed. Reopen it to reply.', 'البلاغ مغلق. أعد فتحه لتردّ.'],
  'rat.sub': ['What patients said after their visits', 'ما قاله المراجعون بعد زياراتهم'], 'rat.search': ['Search patient, place, comment', 'ابحث بالمراجع أو المكان أو التعليق'],
  'rat.avg': ['Average rating', 'متوسّط التقييم'], 'rat.avgS': ['Hidden ratings are not counted', 'المخفيّة لا تدخل في الحساب'], 'rat.total': ['All ratings', 'كل التقييمات'], 'rat.hiddenN': ['{0} hidden', '{0} مخفيّة'],
  'rat.wait': ['Waiting for review', 'تنتظر المراجعة'], 'rat.waitS': ['Reported and still shown', 'مبلَّغ عنها وما زالت ظاهرة'], 'rat.waitGo': ['Show them', 'اعرضها'],
  'rat.cWho': ['Patient', 'المراجع'], 'rat.cStars': ['Stars', 'النجوم'], 'rat.cTags': ['Tags', 'الوسوم'], 'rat.cNote': ['Comment', 'التعليق'], 'rat.cTime': ['Date', 'التاريخ'], 'rat.noNote': ['No comment', 'بلا تعليق'],
  'rat.allStars': ['All stars', 'كل النجوم'], 'rat.nStars': ['{0} stars', '{0} نجوم'], 'rat.oneStar': ['One star', 'نجمة واحدة'], 'rat.allFlag': ['Reported or not', 'المبلَّغ عنها وغيرها'], 'rat.flagY': ['Reported', 'مبلَّغ عنها'], 'rat.flagN': ['Not reported', 'غير مبلَّغ عنها'],
  'rat.allHid': ['Shown and hidden', 'الظاهرة والمخفيّة'], 'rat.hidN': ['Shown', 'ظاهرة'], 'rat.hidY': ['Hidden', 'مخفيّة'], 'rat.allPl': ['All places', 'كل الأماكن'],
  'rat.shown': ['Shown', 'ظاهر'], 'rat.hidden': ['Hidden', 'مخفيّ'], 'rat.flagged': ['Reported', 'مبلَّغ عنه'], 'rat.flagH': ['Reported as abusive. Review it, then hide it or leave it.', 'مبلَّغ عنه. راجعه ثم أخفِه أو اتركه.'], 'rat.t': ['Rating — {0}', 'تقييم — {0}'],
  'rat.hide': ['Hide', 'أخفِ'], 'rat.show': ['Show', 'أظهر'], 'rat.hideQ': ['Hide this rating?', 'تخفي هذا التقييم؟'], 'rat.hideP': ['It disappears from the app and no longer counts in the place’s stars.', 'يختفي من التطبيق ولا يدخل بعدها في نجوم المكان.'], 'rat.hid': ['Rating hidden', 'أُخفي التقييم'],
  'rat.showQ': ['Show this rating again?', 'تظهر هذا التقييم من جديد؟'], 'rat.showP': ['It shows in the app again and counts in the place’s stars.', 'يظهر في التطبيق من جديد ويدخل في نجوم المكان.'], 'rat.shownOk': ['Rating shown again', 'أُظهر التقييم'],
  'msg.sub': ['How busy messaging is between patients and reception', 'حجم المراسلة بين المراجعين والاستقبال'], 'msg.only': ['Numbers only. Conversation text never appears in the admin panel.', 'أرقام فقط. نصوص المحادثات لا تظهر في لوحة الإدارة أبداً.'], 'msg.search': ['Search by place name', 'ابحث باسم المكان'],
  'msg.open': ['Open conversations', 'محادثات مفتوحة'], 'msg.today': ['Messages today', 'رسائل اليوم'], 'msg.week': ['Messages this week', 'رسائل هذا الأسبوع'], 'msg.reply': ['Average reception reply', 'متوسّط ردّ الاستقبال'],
  'msg.min': ['{0} min', '{0} د'], 'msg.places': ['Across {0} places', 'في {0} مكاناً'], 'msg.slowN': ['{0} places slower than {1} min', '{0} مكاناً أبطأ من {1} د'], 'msg.slow': ['slow', 'بطيء'],
  'msg.cOpen': ['Open', 'مفتوحة'], 'msg.cToday': ['Today', 'اليوم'], 'msg.cWeek': ['This week', 'هذا الأسبوع'], 'msg.cReply': ['Avg. reply', 'متوسّط الردّ'],
  'alog.sub': ['Who did what, and when — newest first', 'من فعل ماذا ومتى — الأحدث أولاً'], 'alog.search': ['Search action, target or name', 'ابحث بالفعل أو الهدف أو الاسم'], 'alog.all': ['All actions', 'كل الأفعال'],
  'alog.g.place': ['Places', 'الأماكن'], 'alog.g.account': ['Accounts', 'الحسابات'], 'alog.g.rating': ['Ratings', 'التقييمات'], 'alog.g.ticket': ['Tickets', 'البلاغات'], 'alog.g.settings': ['Settings', 'الإعدادات'], 'alog.g.auth': ['Sign-in', 'الدخول'], 'alog.g.report': ['Reports', 'التقارير'],
  'alog.cAt': ['Time', 'الوقت'], 'alog.cWho': ['Who', 'من'], 'alog.cAct': ['Action', 'الفعل'], 'alog.cTarget': ['On', 'على'], 'alog.cRes': ['Result', 'النتيجة'], 'alog.ok': ['Done', 'نجح'], 'alog.fail': ['Failed', 'فشل'],
  'act.ticket.reply': ['Replied to a ticket', 'ردّ على بلاغ'], 'act.ticket.close': ['Closed a ticket', 'أغلق بلاغاً'], 'act.ticket.open': ['Marked a ticket open', 'علّم بلاغاً مفتوحاً'], 'act.ticket.reopen': ['Reopened a ticket', 'أعاد فتح بلاغ'], 'act.ticket.note': ['Wrote an internal note', 'كتب ملاحظة داخلية'],
  'act.rating.hide': ['Hid a rating', 'أخفى تقييماً'], 'act.rating.keep': ['Cleared a report on a rating', 'أبقى تقييماً مبلَّغاً عنه'], 'rat.keep': ['Rating is fine — clear the report', 'التقييم سليم — أزل البلاغ'], 'rat.kept': ['Report cleared; the rating stays', 'أُزيل البلاغ والتقييم باقٍ'], 'act.rating.show': ['Showed a rating', 'أظهر تقييماً'], 'act.settings.update': ['Changed the settings', 'عدّل الإعدادات'], 'act.auth.login': ['Signed in', 'سجّل الدخول'], 'act.report.export': ['Exported a report', 'صدّر تقريراً'],
});

/* ---------------------------------------------------------------- خادم وهمي — يُستبدل عند الربط
   مجاميع تُحسب في الخادم والواجهة تستلم الأرقام فقط (GET /v1/tickets/counts ونحوها). api.failNext يُسقط الطلب كما في data.js. */
const fwWait = v => new Promise((ok, no) => setTimeout(() => (api.failNext ? (api.failNext = false, no(new Error('offline'))) : ok(v)), 160));
const FW_SLOW = 60;   // دقائق: ردّ أبطأ من هذا يُؤشَّر (يأتي من إعدادات الخادم عند الربط)
api.ticketCounts = () => fwWait(DB.tickets.reduce((c, x) => (c[x.status]++, c.all++, c), { all: 0, new: 0, open: 0, answered: 0, closed: 0 }));
api.ratingSummary = () => { const shown = DB.ratings.filter(x => !x.hidden); return fwWait({ total: DB.ratings.length, hidden: DB.ratings.length - shown.length, waiting: shown.filter(x => x.flagged).length, avg: shown.reduce((a, x) => a + x.stars, 0) / (shown.length || 1) }); };
api.chatSummary = () => { const c = DB.chat, sum = k => c.reduce((a, x) => a + x[k], 0); return fwWait({ places: c.length, open: sum('open'), today: sum('today'), week: sum('week'), reply: Math.round(sum('reply') / (c.length || 1)), slow: c.filter(x => x.reply > FW_SLOW).length }); };
// شارات القائمة الجانبية تُحسب في كل رسم، فتقرأ DB مباشرةً هنا — الرقم الحقيقي يصل مع مزامنة الخادم
NAV_COUNT.tickets = () => DB.tickets.filter(x => x.status === 'new').length;
NAV_COUNT.ratings = () => DB.ratings.filter(x => x.flagged && !x.hidden).length;

const fwKpi = (lbl, val, sub, extra = '') => `<article class="card kpi"><header><span>${esc(lbl)}</span></header><b class="k-val">${val}</b><footer><small>${sub}</small>${extra}</footer></article>`;
// شريط أرقام من مجموع واحد: هيكل أثناء التحميل، وصندوق خطأ بإعادة المحاولة
const fwStrip = (key, v, n, cards) => (failed(key) ? `<div class="card">${errBox('retry', `data-id="${key}"`)}</div>` : `<div class="cols c${n}">${v ? cards(v) : `<div class="card kpi">${sk('50%')}${sk('40%', 30)}${sk('70%')}</div>`.repeat(n)}</div>`);
const fwNote = (icon, txt, cls = '') => `<p class="fw-note ${cls}">${icon}<span>${esc(txt)}</span></p>`;   // icon = ic('…') مكتوبة عند النداء ليلتقطها tools/icons.mjs
// هاتف بمجموعات: ltr() يعكس ترتيب المجموعات مع الأرقام العربية (فراغ بين رقمين عربيين يأخذ اتجاه اليمين)، فنفرض الاتجاه بـ<bdo>
const fwTel = s => `<bdo dir="ltr" class="num">${esc(digits(s))}</bdo>`;
// الصفّ من الدرج المفتوح أو من صفحة الجدول المحمَّلة
const fwRow = (tb, id) => [S.drawer?.row, ...(TB[tb]?.res?.rows || [])].find(x => x?.id === +id);

/* ---------------------------------------------------------------- بلاغات الدعم */
const FW_TK_TONE = { new: 'accent', open: 'info', answered: 'ok', closed: 'mute' };
const fwTkTb = () => ({
  kind: 'tickets', title: t('nav.tickets'), sort: 'at', dir: 'desc', search: t('sup.search'), rowA: 'ticketOpen', empty: ['lifebuoy', t('sup.none')],
  filters: [{ k: 'kind', all: t('plAllT'), options: TICKET_KINDS.map(k => [k, t('sup.k.' + k)]) }],
  cols: [
    { h: t('sup.cNo'), sort: 'id', cls: 'nowrap', cell: x => `<b>${ltr('#' + x.id)}</b>`, x: x => x.id },
    { h: t('cKind'), cls: 'nowrap', cell: x => tag(t('sup.k.' + x.kind)), x: x => t('sup.k.' + x.kind) },
    { h: t('sup.cFrom'), sort: 'name', cls: 'nowrap', cell: x => `<span class="two"><b>${esc(x.name)}</b><small>${fwTel(x.phone)}</small></span>`, x: x => `${x.name} · ${x.phone}` },
    { h: t('sup.cMsg'), cell: x => `<span class="fw-line" title="${esc(x.body)}"><bdi>${esc(x.body)}</bdi></span>`, x: x => x.body },
    { h: t('sup.cTime'), sort: 'at', cls: 'nowrap', cell: x => `<span class="sub" title="${esc(dFull(x.at))}">${esc(rel(x.at))}</span>`, x: x => dFull(x.at) },
    { h: t('sup.cSt'), cls: 'nowrap', cell: x => st(FW_TK_TONE[x.status], t('sup.s.' + x.status)), x: x => t('sup.s.' + x.status) },
  ],
});
PAGES.tickets = () => {
  const c = need('fw:tk', api.ticketCounts), tb = table('tickets', fwTkTb());   // الجدول أولاً: ينشئ S.tb.tickets الذي يكتب فيه المبدّل
  return head(t('nav.tickets'), esc(t('sup.sub'))) + `<div class="fw-bar">${seg('tb.tickets.filters.status', [['', t('all'), c?.all], ...['new', 'open', 'answered', 'closed'].map(s => [s, t('sup.s.' + s), c?.[s]])], { label: t('sup.stL') })}</div>` + tb;
};
DRAWERS.ticket = dr => {
  // data-len على الحقلين: core يتخطّى العنصر إن تساوى HTMLه (isEqualNode لا يرى value)، فلا يُفرَّغ textarea بعد الإرسال بلا سمة تتغيّر
  const x = dr.row, f = S.f.tk, p = x.place && DB.byId[x.place], closed = x.status === 'closed';   // عند الربط: GET /v1/tickets/:id يجلب الردود والملاحظة
  const thread = x.replies.length ? `<ol class="fw-thread">${x.replies.map(r => `<li><header><b>${r.by === 'الإدارة' ? t('sup.admin') : esc(r.by)}</b><small>${esc(dFull(r.at))}</small></header><p dir="auto">${esc(r.text)}</p></li>`).join('')}</ol>` : `<p class="hint">${t('sup.noReply')}</p>`;
  const reply = closed ? fwNote(ic('lock', 18), t('sup.closedH')) : field(t('sup.reply'), area('f.tk.reply', { ph: t('sup.replyPh'), rows: 3, attrs: `id="fw-reply" maxlength="1000" data-len="${f.reply.length}"` }), { hint: t('sup.replyH'), id: 'fw-reply' })
    + `<div class="fw-end">${btn(t('sup.send'), { a: 'ticketReply', kind: 'primary', ico: 'paper-plane-tilt', dis: f.reply.trim().length < 2, busy: f.busy === 'reply' })}</div>`;
  const body = fwNote(ic('shield-warning', 18), t('sup.noMed'), 'warn')
    + kv([[t('sup.cNo'), ltr('#' + x.id)], [t('cKind'), tag(t('sup.k.' + x.kind))], [t('sup.cFrom'), esc(x.name)], [t('cPhone'), fwTel(x.phone)], p && [t('cPlace'), esc(p.name)], [t('sup.cTime'), esc(dFull(x.at))]])
    + `<h3 class="m-sec">${t('sup.cMsg')}</h3><p class="fw-msg" dir="auto">${esc(x.body)}</p><h3 class="m-sec">${t('sup.thread')}</h3>${thread}${reply}
    <h3 class="m-sec" id="fw-note-l">${t('sup.note')}</h3>${area('f.tk.note', { rows: 2, attrs: `id="fw-note" aria-labelledby="fw-note-l" aria-describedby="fw-note-h" maxlength="500" data-len="${f.note.length}"` })}<p class="hint" id="fw-note-h">${t('sup.noteH')}</p>
    <div class="fw-end">${btn(t('sup.noteSave'), { a: 'ticketNote', ico: 'note-pencil', dis: f.note.trim() === (x.note || ''), busy: f.busy === 'note' })}</div>`;
  const foot = (x.status === 'new' ? btn(t('sup.markOpen'), { a: 'ticketSt', ico: 'folder-open', attrs: 'data-v="open"', busy: f.busy === 'st' }) : '')
    + (closed ? btn(t('sup.reopen'), { a: 'ticketSt', kind: 'primary', ico: 'arrow-counter-clockwise', attrs: 'data-v="reopen"', busy: f.busy === 'st' }) : btn(t('sup.close'), { a: 'ticketClose', ico: 'check-circle' }));
  return { title: t('sup.t', digits(x.id)), sub: `${st(FW_TK_TONE[x.status], t('sup.s.' + x.status))} · ${esc(rel(x.at))}`, body, foot };
};
// تغيير على البلاغ المفتوح في الدرج: حفظ ← سجلّ النشاط ← تحديث الأعداد والجدول. يُرجع true عند النجاح
async function fwTkSave(busy, fields, act, msg, why = '') {
  const f = S.f.tk, id = S.drawer.row.id; if (f.busy) return false; f.busy = busy; render();
  try { const row = await api.patch('tickets', id, fields); api.audit('ticket.' + act, t('act.ticket.' + act), t('sup.t', id) + (why ? ` — ${why}` : '')); if (S.drawer?.row?.id === id) S.drawer.row = row; fresh('fw:tk'); tbReload('tickets'); toast(t(msg)); return true; }
  catch { toast(t('loadFail'), 'err'); return false; }
  finally { f.busy = ''; render(); }
}
Object.assign(A, {
  // مسودّة الردّ تبقى ما دام البلاغ نفسه يُفتح من جديد (إغلاق الدرج خطأً لا يضيّعها)
  ticketOpen(d) { const row = fwRow('tickets', d.id); if (!row) return; if (S.f.tk?.id !== row.id) S.f.tk = { id: row.id, reply: '', note: row.note || '', busy: '' }; openDrawer({ type: 'ticket', row }); },
  async ticketReply() { const f = S.f.tk, text = f.reply.trim(); if (text.length < 2) return; if (await fwTkSave('reply', { replies: [...S.drawer.row.replies, { by: 'الإدارة', at: new Date(), text }], status: 'answered' }, 'reply', 'sup.sent')) { f.reply = ''; render(); } },
  ticketNote() { const f = S.f.tk; f.note = f.note.trim(); fwTkSave('note', { note: f.note }, 'note', 'sup.noteSaved'); },
  ticketSt(d) { fwTkSave('st', { status: 'open' }, d.v, d.v === 'reopen' ? 'sup.reopened' : 'sup.opened'); },   // d.v = open | reopen
  ticketClose() { askConfirm({ title: t('sup.closeQ', digits(S.drawer.row.id)), body: t('sup.closeP'), ok: t('sup.close'), ico: 'check-circle', why: true, fn: why => fwTkSave('st', { status: 'closed' }, 'close', 'sup.closed', why) }); },
});

/* ---------------------------------------------------------------- التقييمات */
const fwRtSt = x => (x.hidden ? st('mute', t('rat.hidden')) : x.flagged ? st('bad', t('rat.flagged')) : st('ok', t('rat.shown')));
const fwRtStX = x => t(x.hidden ? 'rat.hidden' : x.flagged ? 'rat.flagged' : 'rat.shown');
const fwRtBtn = (x, sm = true) => btn(t(x.hidden ? 'rat.show' : 'rat.hide'), { a: 'ratingToggle', kind: sm ? 'ghost' : 'glass', sm, ico: x.hidden ? 'eye' : 'eye-slash', attrs: `data-id="${esc(x.id)}"` });
const fwRtTb = () => ({
  kind: 'ratings', title: t('nav.ratings'), sort: 'at', dir: 'desc', search: t('rat.search'), rowA: 'ratingOpen', empty: ['star', t('nothing')],
  filters: [{ k: 'stars', all: t('rat.allStars'), options: [5, 4, 3, 2, 1].map(n => [n, n === 1 ? t('rat.oneStar') : t('rat.nStars', fmt(n))]) }, { k: 'flagged', all: t('rat.allFlag'), options: [['true', t('rat.flagY')], ['false', t('rat.flagN')]] },
    { k: 'hidden', all: t('rat.allHid'), options: [['false', t('rat.hidN')], ['true', t('rat.hidY')]] }, { k: 'place', all: t('rat.allPl'), options: placeOpts() }],
  cols: [
    { h: t('cPlace'), sort: 'placeName', cell: x => placeCell(DB.byId[x.place]), x: x => DB.byId[x.place].name },
    { h: t('rat.cWho'), sort: 'name', cls: 'nowrap', cell: x => esc(x.name), x: x => x.name },
    { h: t('rat.cStars'), sort: 'stars', cls: 'nowrap', cell: x => stars(x.stars), x: x => x.stars },
    { h: t('rat.cTags'), cls: 'nowrap', cell: x => x.tags.map(tag).join(' '), x: x => x.tags.join('، ') },
    { h: t('rat.cNote'), cell: x => (x.note ? `<span class="fw-line" title="${esc(x.note)}"><bdi>${esc(x.note)}</bdi></span>` : `<span class="sub">—</span>`), x: x => x.note },
    { h: t('rat.cTime'), sort: 'at', cls: 'nowrap', cell: x => `<span class="sub" title="${esc(dFull(x.at))}">${esc(rel(x.at))}</span>`, x: x => dFull(x.at) },
    { h: t('sup.cSt'), cls: 'nowrap', cell: fwRtSt, x: fwRtStX },
    { h: t('cActs'), cls: 'acts', cell: x => fwRtBtn(x) },
  ],
});
PAGES.ratings = () => {
  const m = need('fw:rt', api.ratingSummary);
  return head(t('nav.ratings'), esc(t('rat.sub'))) + fwStrip('fw:rt', m, 3, v => fwKpi(t('rat.avg'), `<span class="num">${fmt(v.avg, 1)}</span>`, esc(t('rat.avgS')), stars(v.avg, null, 18))
    + fwKpi(t('rat.total'), `<span class="num">${fmt(v.total)}</span>`, esc(t('rat.hiddenN', fmt(v.hidden))))
    + fwKpi(t('rat.wait'), `<span class="num">${fmt(v.waiting)}</span>`, esc(t('rat.waitS')), v.waiting ? btn(t('rat.waitGo'), { a: 'ratingWaiting', sm: true, ico: 'funnel' }) : '')) + table('ratings', fwRtTb());
};
DRAWERS.rating = dr => {
  const x = dr.row, p = DB.byId[x.place];
  return { title: t('rat.t', p.name), sub: fwRtSt(x), foot: (x.flagged && !x.hidden ? btn(t('rat.keep'), { a: 'ratingKeep', ico: 'check-circle', attrs: `data-id="${esc(x.id)}"` }) : '') + fwRtBtn(x, false),
    body: (x.flagged && !x.hidden ? fwNote(ic('flag', 18), t('rat.flagH'), 'warn') : '') + kv([[t('rat.cWho'), esc(x.name)], [t('rat.cStars'), stars(x.stars)], [t('rat.cTime'), esc(dFull(x.at))], [t('rat.cTags'), x.tags.map(tag).join(' ')]])
      + `<h3 class="m-sec">${t('rat.cNote')}</h3>${x.note ? `<p class="fw-msg" dir="auto">${esc(x.note)}</p>` : `<p class="hint">${t('rat.noNote')}</p>`}` };
};
Object.assign(A, {
  ratingOpen(d) { const row = fwRow('ratings', d.id); if (row) openDrawer({ type: 'rating', row }); },
  // بلاغ رُوجع والتقييم سليم: يُزال البلاغ ويبقى التقييم ظاهراً
  async ratingKeep(d) { const x = fwRow('ratings', d.id); try { const row = await api.patch('ratings', x.id, { flagged: false }); api.audit('rating.keep', t('act.rating.keep'), DB.byId[x.place].name); if (S.drawer?.row?.id === x.id) S.drawer.row = row; fresh('fw:rt'); tbReload('ratings'); toast(t('rat.kept')); render(); } catch { toast(t('loadFail'), 'err'); } },
  ratingWaiting() { Object.assign(S.tb.ratings, { filters: { flagged: 'true', hidden: 'false' }, page: 1 }); render(); },
  ratingToggle(d, el, e) {
    e?.stopPropagation(); const x = fwRow('ratings', d.id), hide = !x.hidden;
    askConfirm({ title: t(hide ? 'rat.hideQ' : 'rat.showQ'), body: t(hide ? 'rat.hideP' : 'rat.showP'), ok: t(hide ? 'rat.hide' : 'rat.show'), danger: hide, ico: hide ? 'eye-slash' : 'eye', why: hide,
      fn: async why => { try { const row = await api.patch('ratings', x.id, { hidden: hide }); api.audit(hide ? 'rating.hide' : 'rating.show', t(hide ? 'act.rating.hide' : 'act.rating.show'), DB.byId[x.place].name + (why ? ` — ${why}` : '')); if (S.drawer?.row?.id === x.id) S.drawer.row = row; fresh('fw:rt'); tbReload('ratings'); toast(t(hide ? 'rat.hid' : 'rat.shownOk')); } catch { toast(t('loadFail'), 'err'); } } });
  },
});

/* ---------------------------------------------------------------- المراسلة — أعداد فقط: لا يُبنى هنا ما يعرض نصّ رسالة */
const fwMin = n => t('msg.min', fmt(n));
const fwChTb = () => ({
  kind: 'chat', title: t('nav.chat'), sort: 'open', dir: 'desc', search: t('msg.search'), empty: ['chats-circle', t('nothing')],
  filters: [{ k: 'gov', all: t('plAllG'), options: govOpts() }],
  cols: [
    { h: t('cPlace'), sort: 'placeName', cell: c => placeCell(DB.byId[c.place]), x: c => DB.byId[c.place].name },
    { h: t('pfGov'), cls: 'nowrap', cell: c => esc(govName(DB.byId[c.place].gov)), x: c => govName(DB.byId[c.place].gov) },
    { h: t('msg.cOpen'), sort: 'open', cls: 'end', cell: c => `<b class="num">${fmt(c.open)}</b>`, x: c => c.open },
    { h: t('msg.cToday'), sort: 'today', cls: 'end', cell: c => `<span class="num">${fmt(c.today)}</span>`, x: c => c.today },
    { h: t('msg.cWeek'), sort: 'week', cls: 'end', cell: c => `<span class="num">${fmt(c.week)}</span>`, x: c => c.week },
    { h: t('msg.cReply'), sort: 'reply', cls: 'nowrap', cell: c => (c.reply > FW_SLOW ? st('warn', `${fwMin(c.reply)} · ${t('msg.slow')}`) : `<span class="num">${esc(fwMin(c.reply))}</span>`), x: c => c.reply },
  ],
});
PAGES.chat = () => {
  const m = need('fw:ch', api.chatSummary), num = n => `<span class="num">${fmt(n)}</span>`;
  return head(t('nav.chat'), esc(t('msg.sub'))) + fwNote(ic('lock', 18), t('msg.only')) + fwStrip('fw:ch', m, 4, v => fwKpi(t('msg.open'), num(v.open), esc(t('msg.places', fmt(v.places)))) + fwKpi(t('msg.today'), num(v.today), esc(dShort(NOW)))
    + fwKpi(t('msg.week'), num(v.week), esc(t('msg.places', fmt(v.places)))) + fwKpi(t('msg.reply'), `<span class="num">${esc(fwMin(v.reply))}</span>`, esc(t('msg.slowN', fmt(v.slow), fmt(FW_SLOW))))) + table('chat', fwChTb());
};

/* ---------------------------------------------------------------- سجلّ النشاط */
const fwLogAct = l => (T['act.' + l.action] ? t('act.' + l.action) : l.label);   // الفعل بلغة الواجهة إن عُرف، وإلا كما حُفظ
const fwLogTb = () => ({
  kind: 'log', title: t('nav.log'), sort: 'at', dir: 'desc', search: t('alog.search'), dates: true, empty: ['clock-counter-clockwise', t('nothing')],
  filters: [{ k: 'action', all: t('alog.all'), options: ['place', 'account', 'rating', 'ticket', 'settings', 'auth', 'report'].map(g => [g, t('alog.g.' + g)]) }],
  cols: [
    { h: t('alog.cAt'), sort: 'at', cls: 'nowrap', cell: l => `<span class="num">${esc(dFull(l.at))}</span>`, x: l => dFull(l.at) },
    { h: t('alog.cWho'), sort: 'actor', cls: 'nowrap', cell: l => `<span class="two"><b>${esc(l.actor)}</b><small>${t('role.' + l.role)}</small></span>`, x: l => `${l.actor} · ${t('role.' + l.role)}` },
    { h: t('alog.cAct'), sort: 'action', cls: 'nowrap', cell: l => `<b class="w6">${esc(fwLogAct(l))}</b>`, x: fwLogAct },
    { h: t('alog.cTarget'), cell: l => (l.target ? `<span class="fw-line wide" title="${esc(l.target)}"><bdi>${esc(digits(l.target))}</bdi></span>` : `<span class="sub">—</span>`), x: l => l.target },
    { h: t('alog.cRes'), cls: 'nowrap', cell: l => st(l.ok ? 'ok' : 'bad', t(l.ok ? 'alog.ok' : 'alog.fail')), x: l => t(l.ok ? 'alog.ok' : 'alog.fail') },
  ],
});
PAGES.log = () => head(t('nav.log'), esc(t('alog.sub'))) + table('log', fwLogTb());
