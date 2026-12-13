/* ============ data.js — بيانات وهمية + «خادم» وهمي بصفحات ============
   كل ما هنا مختلَق: الأسماء مركَّبة عشوائياً، والهواتف بصيغة 0770 000 00NN لا تخصّ أحداً.
   الواجهة لا تقرأ DB مباشرةً: تمرّ كلّها عبر api.* (وعود بصفحات من «الخادم») — فعند الربط يُستبدل جسم api وحده بطلبات /v1.
   لا بيانات طبية هنا إطلاقاً: الأدمن لا يراها، والخادم الحقيقي هو من يمنعها. */
// نسخة العرض: بلا خادم. ما دام DEMO صحيحاً فالدخول شكلي والبيانات مختلَقة — `node tools/build.mjs --release` يرفض البناء حتى يُحذف هذا الملف ويُربط /v1.
const DEMO = true;
const ME = { name: 'كوكا', role: 'admin' };   // عند الربط: من GET /v1/me
const NOW = (() => { const q = new URLSearchParams(location.search).get('now'), d = q && /^\d{4}-\d\d-\d\d$/.test(q) ? new Date(q + 'T13:20:00+03:00') : null; return d && !isNaN(d) ? d : new Date(); })();
const DAY = 864e5, T0 = Date.now();
// «الآن» المتحرّك: مع ?now= يبقى الوقت متقدّماً من اللحظة المثبَّتة (فيظهر ما يُسجَّل الآن أولاً في السجلّ)
const nowLive = () => new Date(+NOW + Date.now() - T0);
// اليوم بتوقيت بغداد (UTC+3 ثابت)
const dayKey = d => new Date(+d + 3 * 36e5).toISOString().slice(0, 10);

const GOVS = [
  ['baghdad', 'بغداد', 'Baghdad', ['الكرادة', 'المنصور', 'الكاظمية', 'الأعظمية', 'زيونة', 'الدورة', 'الجادرية', 'مدينة الصدر']],
  ['basra', 'البصرة', 'Basra', ['العشار', 'الجزائر', 'الزبير', 'أبو الخصيب']],
  ['nineveh', 'نينوى', 'Nineveh', ['الموصل', 'الحمدانية', 'تلعفر']],
  ['erbil', 'أربيل', 'Erbil', ['عينكاوا', 'شورش', 'سوران']],
  ['najaf', 'النجف', 'Najaf', ['المدينة القديمة', 'الكوفة', 'حي السعد']],
  ['karbala', 'كربلاء', 'Karbala', ['حي الحسين', 'الهندية', 'عين التمر']],
  ['sulaymaniyah', 'السليمانية', 'Sulaymaniyah', ['سالم', 'بختياري', 'جمجمال']],
  ['duhok', 'دهوك', 'Duhok', ['زاخو', 'العمادية', 'سميل']],
  ['kirkuk', 'كركوك', 'Kirkuk', ['المركز', 'الحويجة', 'داقوق']],
  ['anbar', 'الأنبار', 'Anbar', ['الرمادي', 'الفلوجة', 'هيت']],
  ['babil', 'بابل', 'Babil', ['الحلة', 'المسيب', 'الهاشمية']],
  ['diyala', 'ديالى', 'Diyala', ['بعقوبة', 'الخالص', 'المقدادية']],
  ['dhiqar', 'ذي قار', 'Dhi Qar', ['الناصرية', 'الشطرة', 'سوق الشيوخ']],
  ['maysan', 'ميسان', 'Maysan', ['العمارة', 'المجر الكبير']],
  ['muthanna', 'المثنى', 'Muthanna', ['السماوة', 'الرميثة']],
  ['qadisiyah', 'القادسية', 'Al-Qadisiyah', ['الديوانية', 'عفك']],
  ['saladin', 'صلاح الدين', 'Saladin', ['تكريت', 'سامراء', 'بلد']],
  ['wasit', 'واسط', 'Wasit', ['الكوت', 'الصويرة', 'العزيزية']],
  ['halabja', 'حلبجة', 'Halabja', ['حلبجة', 'سيروان', 'خورمال']],
].map(([id, ar, en, districts], i) => ({ id, ar, en, districts, on: true, order: i + 1 }));

// مركز كل محافظة (تقريبي) — للدبّوس على الخريطة
const GOV_AT = { baghdad: [33.31, 44.37], basra: [30.51, 47.81], nineveh: [36.34, 43.13], erbil: [36.19, 44.01], najaf: [32.0, 44.34], karbala: [32.61, 44.02], sulaymaniyah: [35.56, 45.43], duhok: [36.87, 42.99], kirkuk: [35.47, 44.39], anbar: [33.42, 43.3], babil: [32.48, 44.43], diyala: [33.75, 44.64], dhiqar: [31.04, 46.26], maysan: [31.84, 47.14], muthanna: [31.31, 45.28], qadisiyah: [31.99, 44.93], saladin: [34.6, 43.68], wasit: [32.5, 45.82], halabja: [35.18, 45.99] };

const SPECS = [
  ['internal', 'باطنية', 'Internal medicine', 'stethoscope'], ['peds', 'أطفال', 'Pediatrics', 'baby'], ['dental', 'أسنان', 'Dentistry', 'tooth'],
  ['derm', 'جلدية', 'Dermatology', 'hand'], ['obgyn', 'نسائية وتوليد', 'Obstetrics & gynecology', 'heartbeat'], ['eye', 'عيون', 'Ophthalmology', 'eye'],
  ['ortho', 'عظام ومفاصل', 'Orthopedics', 'bone'], ['ent', 'أنف وأذن وحنجرة', 'ENT', 'ear'], ['cardio', 'قلبية', 'Cardiology', 'heart'],
  ['neuro', 'عصبية', 'Neurology', 'brain'], ['uro', 'مسالك بولية', 'Urology', 'drop'], ['psych', 'نفسية', 'Psychiatry', 'smiley'],
].map(([id, ar, en, icon], i) => ({ id, ar, en, icon, on: true, order: i + 1 }));

const LAB_TESTS = [
  ['صورة دم كاملة CBC', 5000, 'لا يحتاج صياماً'], ['سكر صائم', 3000, 'صيام 8 ساعات'], ['السكر التراكمي HbA1c', 12000, 'لا يحتاج صياماً'],
  ['دهون الدم', 15000, 'صيام 12 ساعة'], ['وظائف الكلى', 10000, 'لا يحتاج صياماً'], ['وظائف الكبد', 12000, 'لا يحتاج صياماً'],
  ['هرمون الغدة الدرقية TSH', 15000, 'لا يحتاج صياماً'], ['فيتامين D', 25000, 'لا يحتاج صياماً'], ['تحليل الإدرار العام', 3000, 'عيّنة الصباح الأولى'],
  ['زمرة الدم', 2000, 'لا يحتاج صياماً'], ['الحديد ومخزونه', 14000, 'صيام 8 ساعات'], ['فحص الحمل بالدم', 8000, 'لا يحتاج صياماً'],
].map(([ar, price, prep], i) => ({ id: i + 1, ar, price, prep, on: true }));

const STATUSES = ['booked', 'arrived', 'with_doctor', 'done', 'no_show', 'cancelled'];
const METHODS = ['cash', 'qi', 'card'];
const TICKET_KINDS = ['booking', 'queue', 'account', 'place_info', 'suggestion', 'other'];
const RATE_TAGS = ['الاستقبال لطيف', 'الانتظار قصير', 'المكان نظيف', 'الموعد دقيق', 'الانتظار طويل', 'صعوبة الوصول', 'الموعد تأخّر'];

const DB = (() => {
  // مولّد عشوائي ببذرة ثابتة ⇒ نفس البيانات في كل فتح (واللقطات تتطابق)
  let s = 20261213;
  const r = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
  const ri = (a, b) => a + Math.floor(r() * (b - a + 1));
  const pick = a => a[Math.floor(r() * a.length)];
  const first = ['أحمد', 'محمد', 'علي', 'حسين', 'عمر', 'مصطفى', 'حيدر', 'كرار', 'سيف', 'ياسر', 'زيد', 'عباس', 'سلام', 'مهند', 'بلال', 'ليث', 'نور', 'زينب', 'فاطمة', 'مريم', 'سارة', 'هدى', 'رنا', 'دعاء', 'آية', 'شهد', 'ريم', 'إسراء', 'تبارك', 'بنين'];
  const fem = new Set(first.slice(16));
  const mid = ['جاسم', 'كاظم', 'عبد الله', 'حسن', 'خليل', 'إبراهيم', 'صالح', 'ناصر', 'فاضل', 'رحيم', 'عدنان', 'ماجد', 'سعد', 'طارق', 'وليد'];
  const last = ['العبيدي', 'الجبوري', 'التميمي', 'الساعدي', 'الربيعي', 'الخفاجي', 'الدليمي', 'الزبيدي', 'الموسوي', 'الشمري', 'البياتي', 'الكعبي', 'العزاوي', 'الحسيني', 'النعيمي', 'الطائي', 'الجنابي', 'السوداني', 'العامري', 'الحمداني'];
  const person = () => { const f = pick(first); return { name: `${f} ${pick(mid)} ${pick(last)}`, gender: fem.has(f) ? 'f' : 'm' }; };
  const phone = n => `0770 000 ${String(n % 10000).padStart(4, '0')}`;
  const labNames = ['دجلة', 'بابل', 'النخيل', 'الرافدين', 'سومر', 'الفرات', 'أور', 'الزهراء', 'الحياة', 'النور', 'الشفاء', 'الأمل', 'المدينة', 'السلام'];
  const ago = (d, jitter = true) => new Date(+NOW - d * DAY - (jitter ? r() * DAY : 0));

  const places = [];
  for (let i = 1; i <= 248; i++) {
    const lab = r() < .24, g = r() < .34 ? GOVS[0] : pick(GOVS), sp = lab ? null : pick(SPECS), doc = person();
    const votes = r() < .12 ? ri(0, 9) : Math.round(Math.pow(r(), 2.2) * 1600) + 10;
    places.push({
      id: i, type: lab ? 'lab' : 'clinic', spec: sp ? sp.id : null,
      name: lab ? `مختبر ${pick(labNames)} للتحاليل` : `عيادة د. ${doc.name.split(' ')[0]} ${doc.name.split(' ').pop()}`,
      owner: doc.name, gov: g.id, district: pick(g.districts), address: `شارع ${ri(1, 60)}، قرب ${pick(['الجامع الكبير', 'ساحة التحرير', 'المستشفى التعليمي', 'السوق المركزي', 'مجمّع الأطباء', 'دائرة البريد'])}`,
      lat: +(GOV_AT[g.id][0] + (r() - .5) * .1).toFixed(5), lng: +(GOV_AT[g.id][1] + (r() - .5) * .1).toFixed(5),
      phones: Array.from({ length: ri(1, 3) }, (_, k) => ({ n: phone(i * 7 + k), wa: k === 0 || r() < .4 })),
      days: r() < .7 ? 'sat-thu' : 'sat-wed', from: pick(['9:00 ص', '10:00 ص', '3:00 م', '4:00 م']), to: pick(['1:00 م', '8:00 م', '9:00 م', '10:00 م']),
      fee: lab ? null : pick([10, 15, 15, 20, 25, 25, 30, 35, 40, 50]) * 1000,
      on: r() > .09, created: ago(ri(3, 420)), rate: Math.round((3 + r() * 2) * 10) / 10, votes,
      month: 0, photos: ri(0, 5),
    });
  }
  const byId = Object.fromEntries(places.map(p => [p.id, p]));

  const accounts = [];
  places.forEach(p => {
    const mk = (role, name) => accounts.push({ id: accounts.length + 1, place: p.id, role, name, phone: phone(accounts.length * 3 + 11), on: p.on && r() > .06, last: r() < .12 ? null : ago(ri(0, 20)) });
    mk(p.type === 'lab' ? 'lab_manager' : 'doctor', p.owner);
    for (let k = ri(1, 2); k--;) mk('reception', person().name);
  });

  const patients = [];
  for (let i = 1; i <= 3200; i++) {
    const q = person(), g = r() < .4 ? GOVS[0] : pick(GOVS);
    patients.push({ id: i, name: q.name, gender: q.gender, age: ri(1, 82), phone: phone(i + 2000), gov: g.id, joined: ago(Math.pow(r(), 1.6) * 400), bookings: 0, last: null, on: r() > .015 });
  }

  // الحجوزات: 120 يوماً مضت + 7 قادمة؛ الحجم يكبر مع الوقت (نموّ) ويهبط الجمعة
  const bookings = [], payments = [], active = places.filter(p => p.on);
  for (let d = 120; d >= -7; d--) {
    const date = new Date(+NOW - d * DAY), fri = new Date(+date + 3 * 36e5).getUTCDay() === 5;
    const n = Math.round((fri ? 12 : 46) * (1 + (120 - d) / 150) * (.82 + r() * .36));
    const seq = {};
    for (let k = 0; k < n; k++) {
      const p = pick(active), pt = pick(patients), h = ri(9, 20), m = pick([0, 10, 15, 20, 30, 40, 45]);
      const at = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate(), h - 3, m));
      let st;
      if (d > 0) st = r() < .74 ? 'done' : r() < .5 ? 'no_show' : 'cancelled';
      else if (d < 0) st = r() < .93 ? 'booked' : 'cancelled';
      else st = +at < +NOW - 36e5 ? (r() < .78 ? 'done' : r() < .5 ? 'no_show' : 'cancelled') : +at < +NOW ? pick(['arrived', 'with_doctor', 'arrived']) : 'booked';
      seq[p.id] = (seq[p.id] || 0) + 1;
      const b = { id: bookings.length + 10001, place: p.id, patient: pt.id, pname: pt.name, at, no: seq[p.id], status: st, src: r() < .82 ? 'app' : 'desk', fee: p.fee ?? pick([5, 8, 12, 15, 25]) * 1000 };
      bookings.push(b); pt.bookings++; if (!pt.last || +at > +pt.last) pt.last = at;
      if (d <= 30 && d >= 0) p.month++;
      if (st === 'done' && r() < .96) payments.push({ id: payments.length + 50001, booking: b.id, place: p.id, pname: pt.name, amount: b.fee, method: r() < .7 ? 'cash' : r() < .7 ? 'qi' : 'card', at: new Date(+at + ri(10, 50) * 6e4), by: accounts.find(a => a.place === p.id && a.role === 'reception')?.name || p.owner });
    }
  }

  const ticketTexts = {
    booking: ['حجزت موعداً ولم يظهر في حجوزاتي.', 'أريد تغيير وقت الموعد ولا أجد الزرّ.', 'أُلغي موعدي ولم يصلني إشعار.'],
    queue: ['رقم دوري تغيّر بعد أن حجزت.', 'عدّاد «أمامك» لا يتحدّث.'],
    account: ['لا يصلني رمز التحقّق على البريد.', 'نسيت كلمة المرور ورقمي تغيّر.'],
    place_info: ['عنوان العيادة على الخريطة غير صحيح.', 'رقم هاتف المختبر لا يردّ.', 'أوقات الدوام المكتوبة غير مطابقة.'],
    suggestion: ['أقترح إضافة تذكير قبل الموعد بساعة.', 'أتمنّى إضافة محافظة جديدة للقائمة.'],
    other: ['التطبيق بطيء عندي عند فتح القائمة.', 'الخطّ صغير في صفحة الحجز.'],
  };
  const tickets = [];
  for (let i = 0; i < 184; i++) {
    const kind = pick(TICKET_KINDS), pt = pick(patients), d = Math.pow(r(), 1.8) * 60, st = d < 1.2 ? pick(['new', 'new', 'open']) : d < 5 ? pick(['new', 'open', 'answered']) : pick(['answered', 'closed', 'closed']);
    tickets.push({ id: 1042 + 184 - i, kind, body: pick(ticketTexts[kind]), name: pt.name, phone: pt.phone, status: st, at: ago(d), place: r() < .6 ? pick(places).id : null,
      replies: st === 'answered' || st === 'closed' ? [{ by: 'الإدارة', at: ago(Math.max(0, d - .4)), text: 'شكراً لتواصلك. راجعنا المشكلة وعالجناها، جرّب الآن وأخبرنا إن بقيت.' }] : [], note: '' });
  }
  tickets.sort((a, b) => b.at - a.at);

  const ratings = [];
  for (let i = 1; i <= 960; i++) {
    const p = pick(active), stars = r() < .55 ? 5 : r() < .55 ? 4 : r() < .5 ? 3 : pick([1, 2]);
    const note = r() < .45 ? pick(stars >= 4 ? ['تعامل ممتاز ودقّة في الموعد.', 'الاستقبال محترم والمكان نظيف.', 'تجربة جيدة، أنصح به.'] : ['انتظرت أكثر من ساعة بعد موعدي.', 'الاستقبال لم يردّ على الرسائل.', 'المكان صعب الوصول.', 'كلام غير لائق — يُراجَع.']) : '';
    ratings.push({ id: i, place: p.id, name: pick(patients).name, stars, tags: [pick(stars >= 4 ? RATE_TAGS.slice(0, 4) : RATE_TAGS.slice(4))], note, hidden: note.includes('غير لائق') && r() < .4, flagged: note.includes('غير لائق'), at: ago(Math.pow(r(), 1.5) * 90) });
  }
  ratings.sort((a, b) => b.at - a.at);

  const acts = [['place.create', 'أضاف مكاناً'], ['place.update', 'عدّل مكاناً'], ['place.off', 'أطفأ مكاناً'], ['place.on', 'شغّل مكاناً'], ['account.create', 'أنشأ حساباً'], ['account.disable', 'أوقف حساباً'],
    ['account.reset', 'أعاد كلمة مرور'], ['rating.hide', 'أخفى تقييماً'], ['ticket.reply', 'ردّ على بلاغ'], ['ticket.close', 'أغلق بلاغاً'], ['settings.update', 'عدّل الإعدادات'], ['auth.login', 'سجّل الدخول'], ['report.export', 'صدّر تقريراً']];
  const log = [];
  for (let i = 0; i < 1400; i++) {
    const a = pick(acts), p = pick(places);
    log.push({ id: 90000 - i, at: ago(Math.pow(r(), 1.7) * 90), actor: ME.name, role: ME.role, action: a[0], label: a[1],
      target: a[0].startsWith('auth') || a[0].startsWith('settings') || a[0].startsWith('report') ? '' : a[0].startsWith('ticket') ? `بلاغ ${pick(tickets).id}` : p.name, ok: r() > .02 });
  }
  log.sort((a, b) => b.at - a.at);

  // المراسلة: أعداد فقط — لا نصوص محادثات في اللوحة إطلاقاً
  const chat = active.map(p => ({ place: p.id, open: ri(0, 14), today: ri(0, 60), week: ri(20, 400), reply: ri(2, 95) }));

  const announcements = [
    { id: 1, title: 'عطلة عيد الجيش', body: 'بعض العيادات تغلق يوم 6 كانون الثاني. راجع صفحة المكان قبل الحجز.', aud: 'patients', from: ago(-20, false), to: ago(-25, false), on: true },
    { id: 2, title: 'تحديث أوقات المواعيد', body: 'صار بإمكان الاستقبال تكرار المواعيد أسبوعياً من شاشة «مواعيد العيادة».', aud: 'staff', from: ago(6, false), to: ago(-8, false), on: true },
    { id: 3, title: 'صيانة قصيرة', body: 'يتوقّف الحجز ربع ساعة فجر الجمعة.', aud: 'all', from: ago(30, false), to: ago(28, false), on: false },
  ];
  return { places, byId, accounts, patients, bookings, payments, tickets, ratings, log, chat, announcements };
})();

/* ---------------------------------------------------------------- «الخادم»: صفحات، فرز، بحث، تصفية
   يُرجع وعداً بعد مهلة قصيرة ليظهر التحميل كما سيظهر مع الشبكة. الواجهة لا تحمل الجدول كلّه أبداً. */
const api = (() => {
  const wait = (v, ms = 140 + Math.random() * 160) => new Promise((ok, no) => setTimeout(() => (api.failNext ? (api.failNext = false, no(new Error('offline'))) : ok(v)), ms));
  const norm = s => String(s ?? '').toLowerCase().replace(/[ً-ْ]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');
  // لكل جدول: الأعمدة التي يُبحث فيها، وكيف تُقرأ قيمة الفرز والتصفية
  const T = {
    places: { src: () => DB.places, q: p => [p.name, p.owner, p.district, p.phones.map(x => x.n).join(' ')], f: { type: p => p.type, gov: p => p.gov, spec: p => p.spec, on: p => String(p.on) } },
    accounts: { src: () => DB.accounts, q: a => [a.name, a.phone, DB.byId[a.place].name], f: { role: a => a.role, on: a => String(a.on), place: a => String(a.place) } },
    bookings: { src: () => DB.bookings, q: b => [b.pname, String(b.id), DB.byId[b.place].name], f: { status: b => b.status, place: b => String(b.place), gov: b => DB.byId[b.place].gov, src: b => b.src }, date: b => b.at },
    payments: { src: () => DB.payments, q: p => [p.pname, String(p.id), DB.byId[p.place].name, p.by], f: { method: p => p.method, place: p => String(p.place), gov: p => DB.byId[p.place].gov }, date: p => p.at },
    patients: { src: () => DB.patients, q: p => [p.name, p.phone], f: { gov: p => p.gov, gender: p => p.gender, on: p => String(p.on) } },
    tickets: { src: () => DB.tickets, q: t => [t.name, t.body, String(t.id), t.phone], f: { status: t => t.status, kind: t => t.kind } },
    ratings: { src: () => DB.ratings, q: x => [x.name, x.note, DB.byId[x.place].name], f: { stars: x => String(x.stars), hidden: x => String(x.hidden), flagged: x => String(x.flagged), place: x => String(x.place) } },
    log: { src: () => DB.log, q: l => [l.label, l.target, l.actor], f: { action: l => l.action.split('.')[0] }, date: l => l.at },
    chat: { src: () => DB.chat, q: c => [DB.byId[c.place].name], f: { gov: c => DB.byId[c.place].gov } },
  };
  const val = (row, key) => { const v = key === 'placeName' ? DB.byId[row.place]?.name : row[key]; return v instanceof Date ? +v : v ?? ''; };
  const query = (kind, { q = '', filters = {}, from, to, sort, dir = 'asc' } = {}) => {
    const t = T[kind]; let rows = t.src();
    const fs = Object.entries(filters).filter(([, v]) => v !== '' && v != null);
    if (fs.length) rows = rows.filter(x => fs.every(([k, v]) => t.f[k](x) === String(v)));
    if (t.date && (from || to)) { const a = from ? +new Date(from + 'T00:00:00+03:00') : -Infinity, b = to ? +new Date(to + 'T23:59:59+03:00') : Infinity; rows = rows.filter(x => +t.date(x) >= a && +t.date(x) <= b); }
    if (q.trim()) { const n = norm(q.trim()); rows = rows.filter(x => t.q(x).some(c => norm(c).includes(n))); }
    if (sort) { const m = dir === 'desc' ? -1 : 1; rows = [...rows].sort((a, b) => { const x = val(a, sort), y = val(b, sort); return (typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y), 'ar')) * m; }); }
    return rows;
  };
  const inRange = (d, a, b) => +d >= +a && +d < +b;
  const startOf = (d, n = 0) => new Date(+new Date(dayKey(d) + 'T00:00:00+03:00') + n * DAY);
  return {
    failNext: false,
    list: (kind, o = {}) => { const all = query(kind, o), size = o.size || 25, page = Math.max(1, Math.min(o.page || 1, Math.ceil(all.length / size) || 1)); return wait({ rows: all.slice((page - 1) * size, page * size), total: all.length, page, size }); },
    // للتصدير: كل الصفوف المطابقة (الخادم الحقيقي يبثّها ملفاً؛ هنا مصفوفة)
    all: (kind, o = {}) => wait(query(kind, o), 60),
    get: (kind, id) => wait(T[kind].src().find(x => x.id === +id) || null, 90),
    patch: (kind, id, fields) => { const row = T[kind].src().find(x => x.id === +id); if (row) Object.assign(row, fields); return wait(row, 220); },
    create: (kind, row) => { const src = T[kind].src(); row.id = Math.max(0, ...src.map(x => x.id)) + 1; src.unshift(row); if (kind === 'places') DB.byId[row.id] = row; return wait(row, 260); },
    audit: (action, label, target = '') => { DB.log.unshift({ id: DB.log[0].id + 1, at: nowLive(), actor: ME.name, role: ME.role, action, label, target, ok: true }); },
    // أرقام اللوحة والتقارير — تُحسب في «الخادم»، والواجهة تستلم المجاميع فقط
    stats({ from, to, gov = '', place = '' } = {}) {
      const a = from ? startOf(new Date(from + 'T12:00:00+03:00')) : startOf(NOW, -29), b = to ? startOf(new Date(to + 'T12:00:00+03:00'), 1) : startOf(NOW, 1);
      const days = Math.round((b - a) / DAY), keep = x => (!gov || DB.byId[x.place].gov === gov) && (!place || x.place === +place);
      const mk = () => ({ bookings: 0, done: 0, no_show: 0, cancelled: 0, income: 0, app: 0, desk: 0 });
      const cur = mk(), prev = mk(), series = Array.from({ length: days }, (_, i) => ({ day: dayKey(new Date(+a + i * DAY)), ...mk() }));
      const byGov = {}, byPlace = {}, bySpec = {}, byMethod = { cash: 0, qi: 0, card: 0 }, byHour = Array(24).fill(0);
      for (const x of DB.bookings) {
        if (!keep(x)) continue;
        const isCur = inRange(x.at, a, b), isPrev = !isCur && inRange(x.at, +a - (b - a), a);
        if (!isCur && !isPrev) continue;
        const t = isCur ? cur : prev; t.bookings++; if (t[x.status] != null) t[x.status]++; t[x.src]++;
        if (!isCur) continue;
        const sr = series[Math.floor((x.at - a) / DAY)]; if (sr) { sr.bookings++; if (sr[x.status] != null) sr[x.status]++; }
        const p = DB.byId[x.place]; byHour[new Date(+x.at + 3 * 36e5).getUTCHours()]++;
        (byGov[p.gov] ??= mk()).bookings++; (byPlace[p.id] ??= mk()).bookings++; if (p.spec) (bySpec[p.spec] ??= mk()).bookings++;
        if (x.status === 'done') { byGov[p.gov].done++; byPlace[p.id].done++; } if (x.status === 'no_show') { byGov[p.gov].no_show++; byPlace[p.id].no_show++; }
      }
      for (const x of DB.payments) {
        if (!keep(x)) continue;
        if (inRange(x.at, a, b)) { cur.income += x.amount; byMethod[x.method] += x.amount; const sr = series[Math.floor((x.at - a) / DAY)]; if (sr) sr.income += x.amount; (byGov[DB.byId[x.place].gov] ??= mk()).income += x.amount; (byPlace[x.place] ??= mk()).income += x.amount; }
        else if (inRange(x.at, +a - (b - a), a)) prev.income += x.amount;
      }
      const newPt = DB.patients.filter(p => inRange(p.joined, a, b) && (!gov || p.gov === gov)).length, prevPt = DB.patients.filter(p => inRange(p.joined, +a - (b - a), a) && (!gov || p.gov === gov)).length;
      const newPl = DB.places.filter(p => inRange(p.created, a, b) && (!gov || p.gov === gov)).length;
      return wait({ from: dayKey(a), to: dayKey(new Date(+b - 1)), days, cur, prev, series, byGov, byPlace, bySpec, byMethod, byHour, newPatients: newPt, prevPatients: prevPt, newPlaces: newPl,
        activePlaces: DB.places.filter(p => p.on && (!gov || p.gov === gov)).length, allPlaces: DB.places.filter(p => !gov || p.gov === gov).length, patients: DB.patients.length,
        newTickets: DB.tickets.filter(t => t.status === 'new').length, flagged: DB.ratings.filter(x => x.flagged && !x.hidden).length }, 200);
    },
    today() {
      const a = startOf(NOW), b = startOf(NOW, 1), y = startOf(NOW, -1), t = { bookings: 0, booked: 0, arrived: 0, with_doctor: 0, done: 0, no_show: 0, cancelled: 0, income: 0 }, yd = { bookings: 0, done: 0, no_show: 0, income: 0 };
      for (const x of DB.bookings) { if (inRange(x.at, a, b)) { t.bookings++; t[x.status]++; } else if (inRange(x.at, y, a)) { yd.bookings++; if (yd[x.status] != null) yd[x.status]++; } }
      for (const x of DB.payments) { if (inRange(x.at, a, b)) t.income += x.amount; else if (inRange(x.at, y, a)) yd.income += x.amount; }
      const live = DB.bookings.filter(x => inRange(x.at, a, b)).sort((p, q) => q.at - p.at).filter(x => +x.at <= +NOW).slice(0, 7);
      return wait({ t, yd, live, newPatients: DB.patients.filter(p => inRange(p.joined, a, b)).length, activePlaces: DB.places.filter(p => p.on).length, allPlaces: DB.places.length }, 160);
    },
  };
})();
