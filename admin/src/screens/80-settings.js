/* ============ 80-settings — الإعدادات ============
   خمسة أقسام بمبدِّل واحد: المحافظات (ثابتة: إظهار/إخفاء + مناطقها)، التخصّصات، التحاليل الافتراضية لكل مختبر جديد،
   إعلانات التطبيق، ولغة اللوحة ومظهرها + لغات التطبيق. القوائم بطاقة فيها صفوف هادئة، لا جدول بيانات.
   كل تغيير يُكتب في سجلّ النشاط (settings.update) ثم تُعاد القراءة من «الخادم» — وهو الحَكَم في ما لا يُحذف. */
Object.assign(T, {
  setSub: ['The lists people see in the app, and how this panel looks.', 'القوائم التي يراها الناس في التطبيق، ومظهر هذه اللوحة.'], 'act.settings': ['Changed settings', 'عدّل الإعدادات'],
  setGovs: ['Governorates', 'المحافظات'], setSpecs: ['Specialties', 'التخصّصات'], setTests: ['Default lab tests', 'التحاليل الافتراضية'], setAnns: ['Announcements', 'الإعلانات'], setLook: ['Language and appearance', 'اللغة والمظهر'], setLangs: ['App languages', 'لغات التطبيق'],
  setGovsP: ['Iraq’s 18 governorates. Select one to edit its areas.', 'محافظات العراق الثماني عشرة. اضغط على محافظة لتعديل مناطقها.'], setSpecsP: ['A specialty used by a place cannot be deleted. Switch it off to hide it from the app.', 'التخصّص المستعمل في مكان لا يُحذف. أطفئه فيختفي من التطبيق.'],
  setTestsP: ['Every new lab starts from this list, then sets its own prices.', 'كل مختبر جديد يبدأ بهذه القائمة ثم يضع أسعاره.'], setAnnsP: ['Shown in the app between the two dates.', 'تظهر في التطبيق بين التاريخين.'],
  setCGov: ['Governorate', 'المحافظة'], setCDist: ['Areas', 'المناطق'], setCSpec: ['Specialty', 'التخصّص'], setCTest: ['Test', 'التحليل'], setCPrice: ['Price', 'السعر'], setCNew: ['For new labs', 'للمختبر الجديد'], setCAnn: ['Announcement', 'الإعلان'], setCAud: ['Audience', 'لمن'], setCDates: ['From – to', 'من – إلى'], setCSt: ['Status', 'الحالة'], setCOn: ['Active', 'مفعّل'],
  setOn: ['switched on', 'شُغّل'], setOff: ['switched off', 'أُطفئ'], setDeleted: ['Deleted', 'حُذف'], setDelWhat: ['deleted', 'حُذف'], setDelOk: ['Delete', 'احذف'], setDelQ: ['Delete “{0}”?', 'تحذف «{0}»؟'],
  'setDelP.specs': ['It is not used by any place. This cannot be undone.', 'لا يستعمله أي مكان. لا يمكن التراجع عن الحذف.'], 'setDelP.tests': ['New labs will no longer start with it. Existing labs keep their own lists.', 'المختبر الجديد لن يبدأ به. المختبرات القائمة تبقى قوائمها كما هي.'], 'setDelP.anns': ['It disappears from the app at once. This cannot be undone.', 'يختفي من التطبيق فوراً. لا يمكن التراجع عن الحذف.'],
  setGovOffQ: ['Hide {0} from the app?', 'تخفي {0} من التطبيق؟'], setGovOffP: ['Places visible in it now: {0}. Patients who choose this governorate will not see them. The places themselves stay as they are.', 'الأماكن الظاهرة فيها الآن: {0}. لن يراها من يختار هذه المحافظة. الأماكن نفسها تبقى كما هي.'], setGovOffOk: ['Hide governorate', 'أخفِ المحافظة'],
  setDistT: ['Areas of {0}', 'مناطق {0}'], setDistS: ['Patients and places choose from this list.', 'يختار منها المراجع والمكان.'], setDistNew: ['New area name', 'اسم المنطقة الجديدة'], setDistUsedP: ['An area with places in it (the number shows how many) cannot be removed. Move its places to another area first.', 'المنطقة التي فيها أماكن (الرقم عددها) لا تُحذف. انقل أماكنها إلى منطقة أخرى أولاً.'], setDistSave: ['Save areas', 'احفظ المناطق'],
  eDistName: ['Write the area name (2 letters or more)', 'اكتب اسم المنطقة (حرفان أو أكثر)'], eDistDup: ['This area is already in the list', 'هذه المنطقة موجودة في القائمة'], eDistPending: ['Press “Add” to include this area, or clear the box', 'اضغط «إضافة» لتدخل هذه المنطقة، أو امسح الحقل'], eDistNone: ['Keep at least one area', 'أبقِ منطقة واحدة على الأقلّ'],
  setSpecAdd: ['Add a specialty', 'أضف تخصّصاً'], setSpecEdit: ['Edit specialty', 'تعديل التخصّص'], setNameAr: ['Name in Arabic', 'الاسم بالعربية'], setNameEn: ['Name in English', 'الاسم بالإنجليزية'], setIcon: ['Icon', 'الأيقونة'], setSpecUsed: ['Used by places: {0}. It cannot be deleted, only switched off.', 'عدد الأماكن التي تستعمله: {0}. لا يُحذف، يُطفأ فقط.'],
  eSetAr: ['Write the Arabic name (2 letters or more)', 'اكتب الاسم بالعربية (حرفان أو أكثر)'], eSetDup: ['This name is already in the list', 'هذا الاسم موجود في القائمة'],
  setTestAdd: ['Add a test', 'أضف تحليلاً'], setTestEdit: ['Edit test', 'تعديل التحليل'], setTestName: ['Test name', 'اسم التحليل'], setPrice: ['Default price (IQD)', 'السعر الافتراضي (د.ع)'], setPrep: ['Preparation note', 'ملاحظة التحضير'], setPrepPh: ['e.g. Fast for 8 hours', 'مثال: صيام 8 ساعات'], setPrepH: ['The patient reads it before coming.', 'يقرؤها المراجع قبل أن يأتي.'], setNoTests: ['No default tests yet', 'لا تحاليل افتراضية بعد'],
  eSetPrice: ['Write the price in whole dinars, no decimals', 'اكتب السعر بالدينار، رقماً صحيحاً بلا كسور'],
  setAnnAdd: ['Add an announcement', 'أضف إعلاناً'], setAnnEdit: ['Edit announcement', 'تعديل الإعلان'], setAnnTitle: ['Title', 'العنوان'], setAnnBody: ['Text', 'النصّ'], setAnnAud: ['Who sees it', 'من يراه'], setAnnFrom: ['Shows from', 'يظهر من'], setAnnTo: ['Until', 'حتى'], setNoAnns: ['No announcements yet', 'لا إعلانات بعد'],
  'aud.patients': ['Patients', 'المراجعون'], 'aud.staff': ['Staff', 'الكوادر'], 'aud.all': ['Everyone', 'الجميع'],
  anSoon: ['Scheduled', 'مجدول'], anLive: ['Showing now', 'يُعرض الآن'], anEnded: ['Ended', 'انتهى'], anOff: ['Off', 'مطفأ'],
  setAnnWarn: ['Never write medical or personal information in an announcement. Everyone in the audience reads it.', 'لا تكتب في الإعلان أي معلومة طبية أو شخصية. يقرؤه كل من يصله.'], setPrev: ['How it reads in the app', 'كما يُقرأ في التطبيق'],
  eAnnTitle: ['Write the title (3 letters or more)', 'اكتب العنوان (3 أحرف أو أكثر)'], eAnnBody: ['Write the announcement text', 'اكتب نصّ الإعلان'], eAnnLong: ['Keep it to 240 characters', 'النصّ أطول من 240 حرفاً'], eAnnDate: ['Choose the date', 'اختر التاريخ'], eAnnRange: ['The end date is before the start date', 'تاريخ الانتهاء قبل تاريخ البدء'],
  setPanel: ['This panel', 'هذه اللوحة'], setPanelP: ['Yours, on this browser. Nothing here changes the app.', 'تخصّك أنت على هذا المتصفّح. لا شيء هنا يغيّر التطبيق.'], setDigP: ['Follow language: Arabic-Indic digits in Arabic, Latin digits in English.', 'حسب اللغة: أرقام هندية بالعربية ولاتينية بالإنجليزية.'],
  setLangsP: ['The languages people can choose in the app.', 'اللغات التي يختار منها المستخدم في التطبيق.'], setLangLock: ['Main language, always on', 'اللغة الأساسية، تعمل دائماً'],
});

/* ---------------------------------------------------------------- خادم وهمي — يُستبدل عند الربط
   يقرأ القوائم العامّة (GOVS, SPECS, LAB_TESTS, DB.announcements) ويعدّلها، ويحسب أعداد الأماكن، ويرفض حذف ما هو مستعمل. */
const APP_LANGS = [{ id: 'ar', ar: 'العربية', en: 'Arabic', native: 'العربية', on: true, lock: true }, { id: 'ku', ar: 'الكردية', en: 'Kurdish', native: 'کوردی', on: false }, { id: 'en', ar: 'الإنجليزية', en: 'English', native: 'English', on: true }];
(() => {
  const src = { govs: () => GOVS, specs: () => SPECS, tests: () => LAB_TESTS, anns: () => DB.announcements, langs: () => APP_LANGS };
  const later = fn => new Promise((ok, no) => setTimeout(() => { if (api.failNext) { api.failNext = false; return no(new Error('offline')); } try { ok(fn()); } catch (e) { no(e); } }, 150));
  const same = (a, b) => String(a) === String(b);
  api.settingsGet = () => later(() => {
    const byGov = {}, live = {}, bySpec = {}, used = {};
    for (const p of DB.places) { byGov[p.gov] = (byGov[p.gov] || 0) + 1; if (p.on) live[p.gov] = (live[p.gov] || 0) + 1; if (p.spec) bySpec[p.spec] = (bySpec[p.spec] || 0) + 1; (used[p.gov] ??= {})[p.district] = (used[p.gov][p.district] || 0) + 1; }
    return { govs: GOVS.map(g => ({ ...g, districts: [...g.districts], places: byGov[g.id] || 0, live: live[g.id] || 0, used: used[g.id] || {} })), specs: SPECS.map(x => ({ ...x, places: bySpec[x.id] || 0 })),
      tests: LAB_TESTS.map(x => ({ ...x })), anns: DB.announcements.map(x => ({ ...x })).sort((a, b) => b.from - a.from), langs: APP_LANGS.map(x => ({ ...x })) };
  });
  // item.id موجود في القائمة ⇒ تعديل حقوله، وإلا إضافة برقم جديد
  api.settingsSave = (list, item) => later(() => {
    const rows = src[list](); let row = rows.find(x => same(x.id, item.id));
    if (list === 'govs' && (!row || (item.districts && DB.places.some(p => p.gov === row.id && !item.districts.includes(p.district))))) throw new Error('in_use');
    if (list === 'langs' && (!row || (row.lock && !item.on))) throw new Error('locked');
    if (row) return Object.assign(row, item);
    const n = Math.max(0, ...rows.map(x => (list === 'specs' ? x.order : x.id) || 0)) + 1;
    rows.push((row = { on: true, ...item, id: list === 'specs' ? 'sp' + n : n, ...(list === 'specs' && { order: n }) })); return row;
  });
  api.settingsDel = (list, id) => later(() => {
    if (!['specs', 'tests', 'anns'].includes(list) || (list === 'specs' && DB.places.some(p => same(p.spec, id)))) throw new Error('in_use');
    const rows = src[list](), i = rows.findIndex(x => same(x.id, id)); if (i >= 0) rows.splice(i, 1); return true;
  });
})();

/* ---------------------------------------------------------------- الصفحة */
S.v.setTab ??= 'govs';
let SET_D;   // آخر ما وصل: يبقى ظاهراً أثناء إعادة القراءة بعد كل تغيير، فلا يومض الهيكل
const setData = () => need('settings', () => api.settingsGet().then(v => (SET_D = v))) || SET_D;
const setFind = (list, id) => SET_D[list].find(x => String(x.id) === String(id));
const SET_NAME = { govs: 'setGovs', specs: 'setSpecs', tests: 'setTests', anns: 'setAnns', langs: 'setLangs' };
const SPEC_ICONS = ['stethoscope', 'baby', 'tooth', 'hand', 'heartbeat', 'eye', 'bone', 'ear', 'heart', 'brain', 'drop', 'smiley'];
const AUDS = () => ['patients', 'staff', 'all'].map(k => [k, t('aud.' + k)]);
const annState = a => { const n = dayKey(NOW); return !a.on ? ['mute', 'anOff'] : n < dayKey(a.from) ? ['info', 'anSoon'] : n > dayKey(a.to) ? ['mute', 'anEnded'] : ['ok', 'anLive']; };
const annDates = a => `<span class="num">${esc(dShort(a.from))} – ${esc(dShort(a.to))}</span>`;
const setCard = (cls, title, sub, action, body) => `<section class="card set ${cls}" aria-label="${esc(title)}"><header class="card-h"><div><h3>${esc(title)}</h3><p>${esc(sub)}</p></div><span class="grow"></span>${action}</header>${body}</section>`;
// قائمة: رأس أعمدة خفيف (للعين) + صفوف؛ الصفّ كلّه يُضغط عبر زرّه الأول، والمفتاح وسلّة الحذف فوقه
const setList = (heads, rows) => `<div class="set-head" aria-hidden="true">${heads.map(h => `<span>${esc(h)}</span>`).join('')}</div><ul class="set-list">${rows.join('')}</ul>`;
const setMain = (list, x, title, sub, ico = '') => `<button type="button" class="who set-main" data-a="setEdit" data-list="${list}" data-id="${esc(x.id)}" title="${esc(t('edit'))} — ${esc(title)}">${ico ? `<span class="ibox">${ic(ico, 20)}</span>` : ''}<span><b dir="auto">${esc(title)}</b><small dir="auto">${esc(sub)}</small></span></button>`;
const setN = (lbl, n) => `<span class="set-n"><span class="vh">${esc(lbl)}: </span><b class="num">${fmt(n)}</b></span>`;
const setSw = (list, x, name, attrs = '') => sw(x.on, 'setFlip', `data-list="${list}" data-id="${esc(x.id)}" ${attrs}`, `${t('cState')} — ${name}`);
const setTrash = (list, x, name) => btn('', { a: 'setDel', kind: 'ghost', sm: true, ico: 'trash', attrs: `data-list="${list}" data-id="${esc(x.id)}"`, title: `${t('setDelOk')} — ${name}` });
const setOpt = (lbl, sub, ctl) => `<li class="set-opt"><span><b>${esc(lbl)}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</span>${ctl}</li>`;
const SET_TABS = {
  govs: d => setCard('set-govs', t('setGovs'), t('setGovsP'), '', setList([t('setCGov'), t('setCDist'), t('nav.places'), t('cState')], d.govs.map(g =>
    `<li class="set-row${g.on ? '' : ' off'}">${setMain('govs', g, L(g), ar() ? g.en : g.ar)}${setN(t('setCDist'), g.districts.length)}${setN(t('nav.places'), g.places)}${setSw('govs', g, L(g))}</li>`))),
  specs: d => setCard('set-specs', t('setSpecs'), t('setSpecsP'), btn(t('setSpecAdd'), { a: 'setEdit', kind: 'primary', ico: 'plus', attrs: 'data-list="specs"' }), setList([t('setCSpec'), t('nav.places'), t('cState'), ''], d.specs.map(x =>
    `<li class="set-row${x.on ? '' : ' off'}">${setMain('specs', x, L(x), ar() ? x.en : x.ar, x.icon)}${setN(t('nav.places'), x.places)}${setSw('specs', x, L(x))}${x.places ? '<span></span>' : setTrash('specs', x, L(x))}</li>`))),
  tests: d => setCard('set-tests', t('setTests'), t('setTestsP'), btn(t('setTestAdd'), { a: 'setEdit', kind: 'primary', ico: 'plus', attrs: 'data-list="tests"' }), d.tests.length ? setList([t('setCTest'), t('setCPrice'), t('setCNew'), ''], d.tests.map(x =>
    `<li class="set-row${x.on ? '' : ' off'}">${setMain('tests', x, x.ar, x.prep, 'flask')}<span class="set-n">${iqd(x.price)}</span>${setSw('tests', x, x.ar)}${setTrash('tests', x, x.ar)}</li>`)) : empty('flask', t('setNoTests'))),
  anns: d => setCard('set-anns', t('setAnns'), t('setAnnsP'), btn(t('setAnnAdd'), { a: 'setEdit', kind: 'primary', ico: 'plus', attrs: 'data-list="anns"' }), d.anns.length ? setList([t('setCAnn'), t('setCAud'), t('setCDates'), t('setCSt'), t('setCOn'), ''], d.anns.map(x => { const [tone, key] = annState(x);
    return `<li class="set-row${x.on ? '' : ' off'}">${setMain('anns', x, x.title, x.body, 'megaphone')}<span>${tag(t('aud.' + x.aud))}</span>${annDates(x)}${st(tone, t(key))}${setSw('anns', x, x.title)}${setTrash('anns', x, x.title)}</li>`; })) : empty('megaphone', t('setNoAnns'))),
  // ضوابط اللوحة نفسها التي في قائمة الحساب (A.set يحفظها) — لا منطق جديد هنا
  look: d => `<div class="cols c2">${setCard('', t('setPanel'), t('setPanelP'), '', `<ul class="set-opts">${setOpt(t('mLang'), '', seg('lang', [['ar', 'العربية'], ['en', 'English']], { label: t('mLang') }))}${setOpt(t('mDigits'), t('setDigP'), seg('digits', [['auto', t('mDigAuto')], ['latn', t('mDigLatn')]], { label: t('mDigits') }))}
      ${setOpt(t('mTheme'), '', seg('theme', [['light', t('mLight')], ['dark', t('mDark')]], { label: t('mTheme') }))}${setOpt(t('mFs'), '', seg('fs', [['90', '90%'], ['100', '100%'], ['112', '112%'], ['125', '125%']], { label: t('mFs') }))}</ul>`)}
    ${setCard('set-langs', t('setLangs'), t('setLangsP'), '', `<ul class="set-opts">${d.langs.map(x => setOpt(L(x), x.lock ? t('setLangLock') : x.native, (x.lock ? ic('lock-simple', 16) : '') + setSw('langs', x, L(x), x.lock ? 'disabled' : ''))).join('')}</ul>`)}</div>`,
};
PAGES.settings = () => {
  const d = setData(), tab = SET_TABS[S.v.setTab] ? S.v.setTab : 'govs';
  const tabs = `<div>${seg('v.setTab', [['govs', t('setGovs'), d?.govs.length], ['specs', t('setSpecs'), d?.specs.length], ['tests', t('setTests'), d?.tests.length], ['anns', t('setAnns'), d?.anns.length], ['look', t('setLook')]], { label: t('nav.settings') })}</div>`;
  return head(t('nav.settings'), esc(t('setSub'))) + tabs + (d ? SET_TABS[tab](d) : `<div class="card">${failed('settings') ? errBox('retry', 'data-id="settings"') : `<div class="set-sk">${[72, 58, 66, 50, 61].map(w => sk(w + '%', 18)).join('')}</div>`}</div>`);
};

/* ---------------------------------------------------------------- النماذج: نافذة واحدة، لكل قائمة حقولها وفحصها */
const SET_FORMS = {
  govs: {
    open: g => ({ id: g.id, name: L(g), districts: [...g.districts], used: g.used, add: '' }), title: f => t('setDistT', f.name), sub: () => esc(t('setDistS')), ok: 'setDistSave',
    what: f => { const was = setFind('govs', f.id).districts; return `${f.name} — ${t('setCDist')}: ${[...f.districts.filter(x => !was.includes(x)).map(x => '+' + x), ...was.filter(x => !f.districts.includes(x)).map(x => '−' + x)].join('، ')}`; },
    check: f => { const e = {}; if (f.add.trim()) e.add = t('eDistPending'); else if (!f.districts.length) e.add = t('eDistNone'); return e; }, pack: f => ({ id: f.id, districts: [...f.districts] }),
    body: (f, e) => `<div class="chips">${f.districts.map((x, i) => (f.used[x] ? `<span class="chip used">${ic('lock-simple', 14)}<span>${esc(x)}</span><b class="num">${fmt(f.used[x])}</b></span>` : `<span class="chip"><span>${esc(x)}</span><button type="button" data-a="setDistDel" data-v="${i}" aria-label="${esc(t('pfDel'))} — ${esc(x)}">${ic('x', 13)}</button></span>`)).join('')}</div>
      <p class="hint">${ic('lock-simple', 15)} ${t('setDistUsedP')}</p>
      <div class="set-add${e.add ? ' has-err' : ''}" data-enter="setDistAdd">${inp('f.set.add', { ph: t('setDistNew'), attrs: `maxlength="40" aria-label="${esc(t('setDistNew'))}"` })}${btn(t('add'), { a: 'setDistAdd', ico: 'plus' })}${e.add ? `<p class="err-msg" role="alert">${esc(e.add)}</p>` : ''}</div>`,
  },
  specs: {
    open: x => ({ id: x?.id ?? '', ar: x?.ar || '', en: x?.en || '', icon: x?.icon || SPEC_ICONS[0], places: x?.places || 0 }), title: f => t(f.id ? 'setSpecEdit' : 'setSpecAdd'), what: f => f.ar.trim(),
    check: f => { const e = {}, a = f.ar.trim(); if (a.length < 2) e.ar = t('eSetAr'); else if (SET_D.specs.some(x => x.id !== f.id && x.ar === a)) e.ar = t('eSetDup'); return e; }, pack: f => ({ id: f.id, ar: f.ar.trim(), en: f.en.trim(), icon: f.icon }),
    body: (f, e) => `<div class="grid g2">${field(t('setNameAr'), inp('f.set.ar', { attrs: 'maxlength="40" dir="rtl"' }), { req: true, err: e.ar })}${field(t('setNameEn'), inp('f.set.en', { attrs: 'maxlength="40" dir="ltr"' }))}</div>
      ${field(t('setIcon'), `<div class="set-icons" role="group" aria-label="${esc(t('setIcon'))}">${SPEC_ICONS.map(n => `<button type="button" class="${n === f.icon ? 'on' : ''}" aria-pressed="${n === f.icon}" data-a="setIcon" data-v="${n}" aria-label="${n}" title="${n}">${ic(n, 22)}</button>`).join('')}</div>`)}
      ${f.places ? `<p class="hint">${ic('info', 15)} ${esc(t('setSpecUsed', fmt(f.places)))}</p>` : ''}`,
  },
  tests: {
    open: x => ({ id: x?.id ?? 0, ar: x?.ar || '', price: String(x?.price ?? ''), prep: x?.prep || '' }), title: f => t(f.id ? 'setTestEdit' : 'setTestAdd'), what: f => `${f.ar.trim()} — ${fmt(+f.price)} ${t('iqd')}`,
    check: f => { const e = {}, a = f.ar.trim(); if (a.length < 2) e.ar = t('eSetAr'); else if (SET_D.tests.some(x => x.id !== f.id && x.ar === a)) e.ar = t('eSetDup'); if (!/^\d+$/.test(f.price) || !(+f.price > 0)) e.price = t('eSetPrice'); return e; }, pack: f => ({ id: f.id, ar: f.ar.trim(), price: +f.price, prep: f.prep.trim() }),
    body: (f, e) => `<div class="grid g2">${field(t('setTestName'), inp('f.set.ar', { attrs: 'maxlength="60" dir="auto"' }), { req: true, err: e.ar })}${field(t('setPrice'), inp('f.set.price', { ph: '5000', attrs: 'dir="ltr" inputmode="numeric" data-numeric maxlength="7"' }), { req: true, err: e.price })}
      <div class="span-all">${field(t('setPrep'), inp('f.set.prep', { ph: t('setPrepPh'), attrs: 'maxlength="60" dir="auto"' }), { hint: t('setPrepH') })}</div></div>`,
  },
  anns: {
    open: x => ({ id: x?.id ?? 0, title: x?.title || '', body: x?.body || '', aud: x?.aud || 'patients', from: dayKey(x?.from || NOW), to: dayKey(x?.to || +NOW + 7 * DAY) }), title: f => t(f.id ? 'setAnnEdit' : 'setAnnAdd'), what: f => f.title.trim(),
    check: f => { const e = {}, n = f.body.trim().length; if (f.title.trim().length < 3) e.title = t('eAnnTitle'); if (!n) e.body = t('eAnnBody'); else if (n > 240) e.body = t('eAnnLong'); if (!f.from) e.from = t('eAnnDate'); if (!f.to) e.to = t('eAnnDate'); else if (f.from && f.to < f.from) e.to = t('eAnnRange'); return e; },
    pack: f => ({ id: f.id, title: f.title.trim(), body: f.body.trim(), aud: f.aud, from: new Date(f.from + 'T00:00:00+03:00'), to: new Date(f.to + 'T23:59:59+03:00') }),
    body: (f, e) => `<p class="hint set-warn">${ic('warning', 15)} ${t('setAnnWarn')}</p>
      ${field(t('setAnnTitle'), inp('f.set.title', { attrs: 'maxlength="60" dir="auto"' }), { req: true, err: e.title })}
      ${field(t('setAnnBody'), area('f.set.body', { rows: 3, attrs: 'maxlength="240" dir="auto"' }) + `<span class="set-count num${f.body.length > 220 ? ' near' : ''}" aria-live="polite">${fmt(f.body.length)} / ${fmt(240)}</span>`, { req: true, err: e.body })}
      <div class="grid g3">${field(t('setAnnAud'), sel('f.set.aud', AUDS()))}${field(t('setAnnFrom'), inp('f.set.from', { type: 'date' }), { req: true, err: e.from })}${field(t('setAnnTo'), inp('f.set.to', { type: 'date' }), { req: true, err: e.to })}</div>
      <div class="set-prev"><small>${t('setPrev')}</small><div><span class="ibox">${ic('megaphone', 20)}</span><span><b dir="auto">${esc(f.title.trim() || t('setAnnTitle'))}</b><p dir="auto">${esc(f.body.trim() || t('setAnnBody'))}</p><small>${esc(t('aud.' + f.aud))}${f.from && f.to >= f.from ? ` · ${annDates({ from: new Date(f.from + 'T12:00:00+03:00'), to: new Date(f.to + 'T12:00:00+03:00') })}` : ''}</small></span></div></div>`,
  },
};
MODALS.set = () => { const f = S.f.set, k = SET_FORMS[f.list]; return { title: k.title(f), sub: k.sub?.(f) || '', body: k.body(f, S.f.setErr || {}), foot: btn(t('cancel'), { a: 'close' }) + btn(t(k.ok || 'save'), { a: 'setSave', kind: 'primary', ico: 'check', busy: S.f.setBusy }) }; };
Object.assign(A, {
  setEdit(d) { S.f.set = { list: d.list, ...SET_FORMS[d.list].open(d.id ? setFind(d.list, d.id) : null) }; S.f.setErr = {}; S.f.setBusy = false; openModal({ type: 'set' }); },
  setIcon(d) { S.f.set.icon = d.v; S.modal.dirty = true; render(); },
  setDistAdd() { const f = S.f.set, v = f.add.trim(), e = (S.f.setErr = {}); if (v.length < 2) e.add = t('eDistName'); else if (f.districts.includes(v)) e.add = t('eDistDup'); else { f.districts.push(v); f.add = ''; S.modal.dirty = true; } render(); document.querySelector('[data-k="f.set.add"]')?.focus(); },
  setDistDel(d) { S.f.set.districts.splice(+d.v, 1); S.modal.dirty = true; render(); },
  async setSave() {
    const f = S.f.set, k = SET_FORMS[f.list], e = (S.f.setErr = k.check(f));
    if (Object.keys(e).length) { render(); toast(t('eFix'), 'err'); return document.querySelector('#ov .has-err .input, #ov .has-err .select')?.focus(); }
    if (!S.modal.dirty) { S.modal = null; return render(); }   // لم يتغيّر شيء: لا حفظ ولا سطر في السجلّ
    S.f.setBusy = true; render();
    try { await api.settingsSave(f.list, k.pack(f)); api.audit('settings.update', t('act.settings'), `${t(SET_NAME[f.list])}: ${k.what(f)}`); S.modal = null; fresh('settings'); toast(t('saved')); } catch { toast(t('loadFail'), 'err'); }
    S.f.setBusy = false; render();
  },
  // المفتاح يتحرّك فوراً ثم يُحفظ؛ إن فشل الحفظ أعادته القراءة التالية. إخفاء محافظة وحده يسأل أولاً (ومعه السبب)
  setFlip(d) {
    const x = setFind(d.list, d.id), on = !x.on, name = x.title || L(x);
    const go = async why => { x.on = on; render(); try { await api.settingsSave(d.list, { id: x.id, on }); api.audit('settings.update', t('act.settings'), `${t(SET_NAME[d.list])}: ${name} — ${t(on ? 'setOn' : 'setOff')}${why ? ` — ${why}` : ''}`); toast(t('saved')); } catch { toast(t('loadFail'), 'err'); } fresh('settings'); render(); };
    if (d.list === 'govs' && !on) return askConfirm({ title: t('setGovOffQ', name), body: t('setGovOffP', fmt(x.live)), ok: t('setGovOffOk'), danger: true, ico: 'eye-slash', why: true, fn: go });
    go();
  },
  setDel(d) {
    const x = setFind(d.list, d.id), name = x.title || L(x);
    askConfirm({ title: t('setDelQ', name), body: t('setDelP.' + d.list), ok: t('setDelOk'), danger: true, ico: 'trash', fn: async () => { try { await api.settingsDel(d.list, x.id); api.audit('settings.update', t('act.settings'), `${t(SET_NAME[d.list])}: ${name} — ${t('setDelWhat')}`); toast(t('setDeleted')); } catch { toast(t('loadFail'), 'err'); } fresh('settings'); } });
  },
});
