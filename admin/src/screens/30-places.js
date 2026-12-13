/* ============ 30-places — الأماكن (عيادات ومختبرات) وحساباتها ============
   الجدول: بحث، تصفية بالنوع والمحافظة والتخصّص والحالة، فرز، صفحات من الخادم، ومفتاح «نشط» يطفئ المكان فيختفي فوراً من التطبيق.
   النموذج: كل الحقول (النوع، الاسم، التخصّص، المحافظة، القضاء، العنوان، الدبّوس، حتى خمسة هواتف، الدوام، السعر، الصور).
   الحسابات: طبيب/مدير مختبر + استقبال — إنشاء، إيقاف، إعادة كلمة المرور. كل تغيير يُكتب في سجلّ النشاط، والخادم هو الحَكَم. */
Object.assign(T, {
  plSub: ['{0} active of {1} · switched-off places are hidden from the app at once', '{0} نشطة من {1} · المكان المطفأ يختفي من التطبيق فوراً'], plAdd: ['Add a place', 'أضف مكاناً'], plSearch: ['Search by name, doctor, area or phone', 'ابحث بالاسم أو الطبيب أو المنطقة أو الهاتف'],
  plAllT: ['All types', 'كل الأنواع'], plAllG: ['All governorates', 'كل المحافظات'], plAllS: ['All specialties', 'كل التخصّصات'], plAllOn: ['Active and off', 'النشطة والمطفأة'], plOn: ['Active', 'نشطة'], plOff: ['Switched off', 'مطفأة'],
  cPlace: ['Place', 'المكان'], cKind: ['Type', 'النوع'], cWhere: ['Location', 'الموقع'], cPhone: ['Phone', 'الهاتف'], cFee: ['Fee', 'الكشف'], cRate: ['Rating', 'التقييم'], cMonth: ['30-day bookings', 'حجوزات 30 يوماً'], plMore: ['+{0} more', '+{0} أخرى'], cState: ['In the app', 'في التطبيق'], cActs: ['Actions', 'إجراءات'],
  feeLab: ['Per test', 'حسب التحليل'], plShown: ['Shown', 'ظاهر'], plHidden: ['Hidden', 'مخفيّ'], plAccounts: ['Accounts', 'الحسابات'],
  plOffQ: ['Switch off “{0}”?', 'تطفئ «{0}»؟'], plOffP: ['It disappears from the app at once and takes no new bookings. Existing bookings stay.', 'يختفي من التطبيق فوراً ولا يقبل حجزاً جديداً. الحجوزات القائمة تبقى.'], plOffOk: ['Switch off', 'أطفئ المكان'], plOffed: ['Switched off — hidden from the app', 'أُطفئ — اختفى من التطبيق'],
  plOnQ: ['Switch “{0}” back on?', 'تشغّل «{0}» من جديد؟'], plOnP: ['It shows in the app again and takes bookings.', 'يظهر في التطبيق من جديد ويقبل الحجوزات.'], plOnOk: ['Switch on', 'شغّل المكان'], plOned: ['Switched on — visible in the app', 'شُغّل — ظاهر في التطبيق'],
  pfNew: ['Add a place', 'أضف مكاناً'], pfEdit: ['Edit place', 'تعديل المكان'], pfSave: ['Save place', 'احفظ المكان'], pfSaved: ['Place saved', 'حُفظ المكان'],
  pfBasic: ['The place', 'المكان'], pfType: ['Type', 'النوع'], pfName: ['Name as patients see it', 'الاسم كما يراه المراجع'], pfNamePh: ['e.g. Dr. Noor Al-Obaidi Clinic', 'مثال: عيادة د. نور العبيدي'], pfOwner: ['Doctor / lab manager', 'الطبيب / مدير المختبر'], pfSpec: ['Specialty', 'التخصّص'], pfPick: ['Choose…', 'اختر…'],
  pfLoc: ['Location', 'الموقع'], pfGov: ['Governorate', 'المحافظة'], pfDist: ['District / area', 'القضاء / المنطقة'], pfAddr: ['Full address', 'العنوان الكامل'], pfAddrPh: ['Street, nearest landmark, building and floor', 'الشارع، أقرب نقطة دالّة، البناية والطابق'],
  pfPin: ['Pin on the map', 'الدبّوس على الخريطة'], pfPinH: ['Click the map or use the arrow keys to move the pin. Sketch map until a real one is connected.', 'اضغط على الخريطة أو حرّك الدبّوس بالأسهم. خريطة تقريبية حتى تُربط خريطة حقيقية.'], pfLat: ['Latitude', 'خطّ العرض'], pfLng: ['Longitude', 'خطّ الطول'],
  pfPhones: ['Phones (up to five)', 'الهواتف (حتى خمسة)'], pfPhoneN: ['Phone {0}', 'هاتف {0}'], pfWa: ['WhatsApp', 'واتساب'], pfAddPhone: ['Add a phone', 'أضف هاتفاً'], pfDel: ['Remove', 'احذف'],
  pfHours: ['Working hours', 'الدوام'], pfDays: ['Days', 'الأيام'], 'd.sat-thu': ['Sat – Thu', 'السبت – الخميس'], 'd.sat-wed': ['Sat – Wed', 'السبت – الأربعاء'], 'd.all': ['Every day', 'كل الأيام'], pfFrom: ['Opens', 'يفتح'], pfTo: ['Closes', 'يغلق'],
  pfFee: ['Consultation fee (IQD)', 'سعر الكشف (د.ع)'], pfFeeLab: ['Labs are priced per test, from the test list.', 'المختبر يُسعَّر حسب التحليل من قائمة التحاليل.'],
  pfPhotos: ['Photos', 'الصور'], pfPhotosH: ['JPEG, PNG or WebP. Up to six. Resized before upload.', 'JPEG أو PNG أو WebP. حتى ستّ صور. تُصغَّر قبل الرفع.'], pfAddPhoto: ['Add photos', 'أضف صوراً'], pfPhotoBad: ['Only JPEG, PNG or WebP images', 'صور JPEG أو PNG أو WebP فقط'],
  pfShow: ['Show in the app', 'يظهر في التطبيق'],
  eName: ['Write the name (3 letters or more)', 'اكتب الاسم (3 أحرف أو أكثر)'], eOwner: ['Write the doctor’s or manager’s name', 'اكتب اسم الطبيب أو المدير'], eSpec: ['Choose the specialty', 'اختر التخصّص'], eGov: ['Choose the governorate', 'اختر المحافظة'], eDist: ['Choose the area', 'اختر المنطقة'], eAddr: ['Write the full address', 'اكتب العنوان الكامل'],
  ePhone: ['Iraqi mobile: 07XX XXX XXXX', 'رقم عراقي: 07XX XXX XXXX'], ePhone1: ['Add at least one phone', 'أضف هاتفاً واحداً على الأقلّ'], eFee: ['Write the fee in dinars', 'اكتب السعر بالدينار'], eFix: ['Fix the marked fields first', 'صحّح الحقول المؤشَّرة أولاً'],
  acT: ['Accounts — {0}', 'حسابات — {0}'], acS: ['The doctor or lab manager, and reception. They sign in from the app.', 'الطبيب أو مدير المختبر، والاستقبال. دخولهم من التطبيق.'], acAdd: ['New account', 'حساب جديد'], acRole: ['Role', 'الدور'], acName: ['Full name', 'الاسم الكامل'], acPhone: ['Mobile (the sign-in number)', 'الموبايل (رقم الدخول)'], acCreate: ['Create account', 'أنشئ الحساب'],
  acCreated: ['Account created. A temporary password went to the number; it must be changed at first sign-in.', 'أُنشئ الحساب. كلمة مرور مؤقتة أُرسلت إلى الرقم، وتُغيَّر عند أول دخول.'], acLast: ['Last sign-in {0}', 'آخر دخول {0}'], acNever: ['Never signed in', 'لم يدخل بعد'], acOn: ['Active', 'فعّال'], acOff: ['Stopped', 'موقوف'],
  acStop: ['Stop', 'أوقف'], acStart: ['Reactivate', 'فعّل'], acStopQ: ['Stop {0}’s account?', 'توقف حساب {0}؟'], acStopP: ['They are signed out everywhere and cannot sign in until reactivated.', 'يخرج من كل الأجهزة ولا يدخل حتى يُفعَّل من جديد.'], acStopped: ['Account stopped', 'أُوقف الحساب'], acStarted: ['Account reactivated', 'فُعّل الحساب'],
  acReset: ['Reset password', 'أعد كلمة المرور'], acResetQ: ['Reset {0}’s password?', 'تعيد كلمة مرور {0}؟'], acResetP: ['A temporary password goes to their number. All their sessions end, and they choose a new password at next sign-in.', 'تُرسَل كلمة مؤقتة إلى رقمه. تنتهي كل جلساته، ويختار كلمة جديدة عند دخوله.'], acResetOk: ['Temporary password sent', 'أُرسلت كلمة مرور مؤقتة'], acNone: ['No accounts yet', 'لا حسابات بعد'],
  'act.place.off': ['Switched a place off', 'أطفأ مكاناً'], 'act.place.on': ['Switched a place on', 'شغّل مكاناً'], 'act.place.create': ['Added a place', 'أضاف مكاناً'], 'act.place.update': ['Edited a place', 'عدّل مكاناً'], 'act.account.create': ['Created an account', 'أنشأ حساباً'], 'act.account.disable': ['Stopped an account', 'أوقف حساباً'], 'act.account.enable': ['Reactivated an account', 'فعّل حساباً'], 'act.account.reset': ['Reset a password', 'أعاد كلمة مرور'],
});
const placeIco = p => (p.type === 'lab' ? 'flask' : SPECS.find(x => x.id === p.spec)?.icon || 'stethoscope');
const placeCell = p => `<span class="who"><span class="ibox">${ic(placeIco(p), 20)}</span><span><b>${esc(p.name)}</b><small>${esc(p.owner)}</small></span></span>`;
const placeOpts = () => DB.places.map(p => [p.id, p.name]);   // للقوائم المنسدلة في الشاشات الأخرى (عند الربط: بحث من الخادم)
const govOpts = () => GOVS.filter(g => g.on).map(g => [g.id, L(g)]);
const PLACES_TB = () => ({
  kind: 'places', title: t('nav.places'), sort: 'name', search: t('plSearch'), rowA: 'placeEdit', empty: ['buildings', t('nothing')],
  filters: [{ k: 'type', all: t('plAllT'), options: [['clinic', t('ty.clinic')], ['lab', t('ty.lab')]] }, { k: 'gov', all: t('plAllG'), options: govOpts() }, { k: 'spec', all: t('plAllS'), options: SPECS.map(x => [x.id, L(x)]) }, { k: 'on', all: t('plAllOn'), options: [['true', t('plOn')], ['false', t('plOff')]] }],
  cols: [
    { h: t('cPlace'), sort: 'name', cell: placeCell, x: p => p.name },
    { h: t('cKind'), sort: 'type', cls: 'nowrap', cell: p => `<span class="two">${tag(t('ty.' + p.type))}<small>${p.spec ? esc(specName(p.spec)) : '&nbsp;'}</small></span>`, x: p => `${t('ty.' + p.type)}${p.spec ? ' · ' + specName(p.spec) : ''}` },
    { h: t('cWhere'), sort: 'gov', cls: 'nowrap', cell: p => `<span class="two"><b>${esc(govName(p.gov))}</b><small>${esc(p.district)}</small></span>`, x: p => `${govName(p.gov)} · ${p.district}` },
    { h: t('cPhone'), cls: 'nowrap', cell: p => `<span class="two">${ltr(p.phones[0].n)}<small>${p.phones.length > 1 ? esc(t('plMore', fmt(p.phones.length - 1))) : '&nbsp;'}</small></span>`, x: p => p.phones.map(x => x.n).join(' / ') },
    { h: t('cFee'), sort: 'fee', cls: 'nowrap', cell: p => (p.fee == null ? `<span class="sub">${t('feeLab')}</span>` : iqd(p.fee)), x: p => p.fee ?? '' },
    { h: t('cRate'), sort: 'rate', cls: 'nowrap', cell: p => stars(p.rate, p.votes), x: p => p.rate },
    { h: t('cMonth'), sort: 'month', cls: 'end', cell: p => `<b class="num">${fmt(p.month)}</b>`, x: p => p.month },
    { h: t('cState'), sort: 'on', cls: 'nowrap', cell: p => `<span class="sw-cell">${sw(p.on, 'placeToggle', `data-id="${p.id}"`, `${t('pfShow')} — ${p.name}`)}<small class="${p.on ? 'on' : ''}">${t(p.on ? 'plShown' : 'plHidden')}</small></span>`, x: p => t(p.on ? 'plOn' : 'plOff') },
    { h: t('cActs'), cls: 'acts', cell: p => btn('', { a: 'placeAccounts', kind: 'ghost', sm: true, ico: 'users-three', attrs: `data-id="${p.id}"`, title: `${t('plAccounts')} — ${p.name}` }) + btn('', { a: 'placeEdit', kind: 'ghost', sm: true, ico: 'pencil-simple', attrs: `data-id="${p.id}"`, title: `${t('edit')} — ${p.name}` }) },
  ],
});
PAGES.places = () => {
  const d = need('today', api.today);
  return head(t('nav.places'), d ? esc(t('plSub', fmt(d.activePlaces), fmt(d.allPlaces))) : sk('260px'), btn(t('plAdd'), { a: 'placeNew', kind: 'primary', ico: 'plus' })) + table('places', PLACES_TB());
};
PAL_ACTS.push({ label: () => t('plAdd'), ico: 'plus', run: () => A.placeNew() });

/* ---------------------------------------------------------------- إطفاء وتشغيل */
A.placeToggle = (d, el, e) => {
  e?.stopPropagation(); const p = DB.byId[d.id], off = p.on;
  askConfirm({ title: t(off ? 'plOffQ' : 'plOnQ', p.name), body: t(off ? 'plOffP' : 'plOnP'), ok: t(off ? 'plOffOk' : 'plOnOk'), danger: off, ico: 'power', why: off,
    fn: async why => { try { await api.patch('places', p.id, { on: !off }); api.audit(off ? 'place.off' : 'place.on', t(off ? 'act.place.off' : 'act.place.on'), p.name + (why ? ` — ${why}` : '')); fresh('today'); tbReload('places'); toast(t(off ? 'plOffed' : 'plOned')); } catch { toast(t('loadFail'), 'err'); } } });
};

/* ---------------------------------------------------------------- نموذج المكان */
const GOV_AT = { baghdad: [33.31, 44.37], basra: [30.51, 47.81], nineveh: [36.34, 43.13], erbil: [36.19, 44.01], najaf: [32.0, 44.34], karbala: [32.61, 44.02], sulaymaniyah: [35.56, 45.43], duhok: [36.87, 42.99], kirkuk: [35.47, 44.39], anbar: [33.42, 43.3], babil: [32.48, 44.43], diyala: [33.75, 44.64], dhiqar: [31.04, 46.26], maysan: [31.84, 47.14], muthanna: [31.31, 45.28], qadisiyah: [31.99, 44.93], saladin: [34.6, 43.68], wasit: [32.5, 45.82] };
const PIN_SPAN = .16;   // الخريطة التقريبية تغطّي ±0.08 درجة حول مركز المحافظة
const pinXY = f => { const c = GOV_AT[f.gov] || GOV_AT.baghdad; return [Math.min(96, Math.max(4, 50 + ((+f.lng - c[1]) / PIN_SPAN) * 100)), Math.min(92, Math.max(8, 50 - ((+f.lat - c[0]) / PIN_SPAN) * 100))]; };
const placeBlank = () => ({ id: 0, type: 'clinic', name: '', owner: '', spec: '', gov: '', district: '', address: '', lat: GOV_AT.baghdad[0], lng: GOV_AT.baghdad[1], phones: [{ n: '', wa: true }], days: 'sat-thu', from: '16:00', to: '21:00', fee: '', on: true, shots: [] });
const to24 = s => { const m = /^(\d+):(\d+)\s*(ص|م)?/.exec(s || ''); if (!m) return s || ''; let h = +m[1]; if (m[3] === 'م' && h < 12) h += 12; if (m[3] === 'ص' && h === 12) h = 0; return `${String(h).padStart(2, '0')}:${m[2]}`; };
const to12 = s => { const [h, m] = s.split(':').map(Number); return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'ص' : 'م'}`; };
A.placeNew = () => { S.page = 'places'; S.f.place = placeBlank(); S.f.placeErr = {}; openModal({ type: 'place' }); };
A.placeEdit = d => { const p = DB.byId[d.id]; S.f.place = { ...p, spec: p.spec || '', fee: p.fee ?? '', phones: p.phones.map(x => ({ ...x })), from: to24(p.from), to: to24(p.to), shots: Array.from({ length: p.photos || 0 }, (_, i) => ({ demo: i })) }; S.f.placeErr = {}; openModal({ type: 'place' }); };
const placeCheck = f => {
  const e = {}; if (f.name.trim().length < 3) e.name = t('eName'); if (f.owner.trim().length < 3) e.owner = t('eOwner'); if (f.type === 'clinic' && !f.spec) e.spec = t('eSpec'); if (!f.gov) e.gov = t('eGov'); if (!f.district) e.district = t('eDist'); if (f.address.trim().length < 5) e.address = t('eAddr');
  const ph = f.phones.filter(x => x.n.trim()); if (!ph.length) e.phone0 = t('ePhone1'); f.phones.forEach((x, i) => { if (x.n.trim() && !/^07\d{9}$/.test(x.n.replace(/\s/g, ''))) e['phone' + i] = t('ePhone'); });
  if (f.type === 'clinic' && !(+f.fee > 0)) e.fee = t('eFee'); return e;
};
MODALS.place = () => {
  const f = S.f.place, e = S.f.placeErr || {}, g = GOVS.find(x => x.id === f.gov), [px, py] = pinXY(f), lab = f.type === 'lab';
  const phones = f.phones.map((x, i) => `<div class="ph-row"><div class="field${e['phone' + i] ? ' has-err' : ''}"><label for="ph${i}">${t('pfPhoneN', fmt(i + 1))}</label><input class="input" id="ph${i}" dir="ltr" inputmode="tel" data-in="f.place.phones.${i}.n" data-k="ph${i}" value="${esc(x.n)}" placeholder="0770 000 0000" maxlength="13">${e['phone' + i] ? `<p class="err-msg" role="alert">${esc(e['phone' + i])}</p>` : ''}</div>
      <label class="ph-wa">${sw(x.wa, 'placePhoneWa', `data-v="${i}"`, `${t('pfWa')} — ${t('pfPhoneN', fmt(i + 1))}`)}<span>${t('pfWa')}</span></label>${f.phones.length > 1 ? btn('', { a: 'placePhoneDel', kind: 'ghost', ico: 'trash', attrs: `data-v="${i}"`, title: `${t('pfDel')} — ${t('pfPhoneN', fmt(i + 1))}` }) : '<span class="ph-sp"></span>'}</div>`).join('');
  const body = `<h3 class="m-sec">${t('pfBasic')}</h3>
    <div class="grid g2">${field(t('pfType'), seg('f.place.type', [['clinic', t('ty.clinic')], ['lab', t('ty.lab')]], { label: t('pfType') }))}${lab ? '<span></span>' : field(t('pfSpec'), sel('f.place.spec', SPECS.filter(x => x.on).map(x => [x.id, L(x)]), { all: t('pfPick') }), { req: true, err: e.spec })}
      ${field(t('pfName'), inp('f.place.name', { ph: t('pfNamePh'), attrs: 'maxlength="60"' }), { req: true, err: e.name })}${field(t('pfOwner'), inp('f.place.owner', { attrs: 'maxlength="60"' }), { req: true, err: e.owner })}</div>
    <h3 class="m-sec">${t('pfLoc')}</h3>
    <div class="grid g2">${field(t('pfGov'), sel('f.place.gov', govOpts(), { all: t('pfPick'), attrs: 'data-then="placeGov"' }), { req: true, err: e.gov })}${field(t('pfDist'), sel('f.place.district', (g?.districts || []).map(x => [x, x]), { all: t('pfPick'), attrs: g ? '' : 'disabled' }), { req: true, err: e.district })}
      <div class="span-all">${field(t('pfAddr'), inp('f.place.address', { ph: t('pfAddrPh'), attrs: 'maxlength="140"' }), { req: true, err: e.address })}</div></div>
    <div class="pin"><div class="pin-map" role="application" tabindex="0" data-a="placePin" data-pin aria-label="${esc(t('pfPin'))}"><i class="pm-road r1"></i><i class="pm-road r2"></i><i class="pm-road r3"></i><i class="pm-river"></i><span class="pm-pin" data-css="inset-inline-start:${px}%;top:${py}%">${ic('map-pin', 34, '', true)}</span></div>
      <div class="pin-side"><b>${t('pfPin')}</b><p class="hint">${t('pfPinH')}</p>${field(t('pfLat'), inp('f.place.lat', { attrs: 'dir="ltr" inputmode="decimal" data-numeric' }))}${field(t('pfLng'), inp('f.place.lng', { attrs: 'dir="ltr" inputmode="decimal" data-numeric' }))}</div></div>
    <h3 class="m-sec">${t('pfPhones')}</h3><div class="phones">${phones}</div>${f.phones.length < 5 ? `<div>${btn(t('pfAddPhone'), { a: 'placePhoneAdd', sm: true, ico: 'plus' })}</div>` : ''}
    <h3 class="m-sec">${t('pfHours')}</h3>
    <div class="grid g3">${field(t('pfDays'), sel('f.place.days', [['sat-thu', t('d.sat-thu')], ['sat-wed', t('d.sat-wed')], ['all', t('d.all')]]))}${field(t('pfFrom'), inp('f.place.from', { type: 'time' }))}${field(t('pfTo'), inp('f.place.to', { type: 'time' }))}</div>
    ${lab ? `<p class="hint">${ic('info', 15)} ${t('pfFeeLab')}</p>` : `<div class="grid g3">${field(t('pfFee'), inp('f.place.fee', { attrs: 'dir="ltr" inputmode="numeric" data-numeric maxlength="7"', ph: '25000' }), { req: true, err: e.fee })}</div>`}
    <h3 class="m-sec">${t('pfPhotos')}</h3>
    <div class="shots">${f.shots.map((x, i) => `<figure class="shot${x.url ? '' : ' demo'}">${x.url ? `<img src="${esc(x.url)}" alt="">` : ic('image', 26)}<button type="button" data-a="placeShotDel" data-v="${i}" aria-label="${esc(t('pfDel'))}">${ic('x', 14)}</button></figure>`).join('')}
      ${f.shots.length < 6 ? `<label class="shot add">${ic('plus', 22)}<span>${t('pfAddPhoto')}</span><input type="file" accept="image/jpeg,image/png,image/webp" multiple data-shots class="vh"></label>` : ''}</div><p class="hint">${t('pfPhotosH')}</p>
    <label class="show-row">${sw(f.on, 'placeFormOn', '', t('pfShow'))}<span><b>${t('pfShow')}</b><small>${t(f.on ? 'plOnP' : 'plOffP')}</small></span></label>`;
  return { title: t(f.id ? 'pfEdit' : 'pfNew'), sub: f.id ? esc(f.name) : '', size: 'lg', body, foot: btn(t('cancel'), { a: 'close' }) + btn(t('pfSave'), { a: 'placeSave', kind: 'primary', ico: 'check', busy: S.f.placeBusy }) };
};
Object.assign(A, {
  placeGov() { const f = S.f.place; f.district = ''; const c = GOV_AT[f.gov]; if (c) { f.lat = c[0]; f.lng = c[1]; } },
  placePin(d, el, e) { const f = S.f.place, r = el.getBoundingClientRect(), c = GOV_AT[f.gov] || GOV_AT.baghdad, fx = (e.clientX - r.left) / r.width, x = ar() ? 1 - fx : fx, y = (e.clientY - r.top) / r.height; f.lng = +(c[1] + (x - .5) * PIN_SPAN).toFixed(5); f.lat = +(c[0] - (y - .5) * PIN_SPAN).toFixed(5); S.modal.dirty = true; render(); },
  placePhoneAdd() { S.f.place.phones.push({ n: '', wa: false }); S.modal.dirty = true; render(); document.getElementById('ph' + (S.f.place.phones.length - 1))?.focus(); },
  placePhoneDel(d) { S.f.place.phones.splice(+d.v, 1); S.modal.dirty = true; render(); },
  placePhoneWa(d) { const x = S.f.place.phones[+d.v]; x.wa = !x.wa; S.modal.dirty = true; render(); },
  placeShotDel(d) { const x = S.f.place.shots.splice(+d.v, 1)[0]; if (x?.url) URL.revokeObjectURL(x.url); S.modal.dirty = true; render(); },
  placeFormOn() { S.f.place.on = !S.f.place.on; S.modal.dirty = true; render(); },
  async placeSave() {
    const f = S.f.place, e = (S.f.placeErr = placeCheck(f));
    if (Object.keys(e).length) { render(); toast(t('eFix'), 'err'); return document.querySelector('#ov .has-err .input, #ov .has-err .select')?.focus(); }
    const row = { type: f.type, name: f.name.trim(), owner: f.owner.trim(), spec: f.type === 'lab' ? null : f.spec, gov: f.gov, district: f.district, address: f.address.trim(), lat: +f.lat, lng: +f.lng, phones: f.phones.filter(x => x.n.trim()).map(x => ({ n: x.n.trim(), wa: x.wa })), days: f.days, from: to12(f.from), to: to12(f.to), fee: f.type === 'lab' ? null : +f.fee, on: f.on, photos: f.shots.length };
    S.f.placeBusy = true; render();
    try {
      if (f.id) { await api.patch('places', f.id, row); api.audit('place.update', t('act.place.update'), row.name); } else { await api.create('places', { ...row, created: new Date(), rate: 0, votes: 0, month: 0 }); api.audit('place.create', t('act.place.create'), row.name); }
      S.f.placeBusy = false; S.modal = null; fresh('today'); tbReload('places'); toast(t('pfSaved'));
    } catch { S.f.placeBusy = false; render(); toast(t('loadFail'), 'err'); }
  },
});
// الدبّوس بالأسهم (لوحة المفاتيح)
document.addEventListener('keydown', e => { if (!e.target.matches?.('[data-pin]') || !e.key.startsWith('Arrow')) return; e.preventDefault(); const f = S.f.place, k = PIN_SPAN / 50; if (e.key === 'ArrowUp') f.lat = +(+f.lat + k).toFixed(5); if (e.key === 'ArrowDown') f.lat = +(+f.lat - k).toFixed(5); const dx = (e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0) * (ar() ? -1 : 1); f.lng = +(+f.lng + dx * k).toFixed(5); S.modal.dirty = true; render(); });
// الصور: فحص النوع ثم تصغير على canvas (كما في المصدر: 1600 للعرض) — الرفع نفسه يأتي مع الخادم
document.addEventListener('change', async e => {
  const el = e.target.closest?.('[data-shots]'); if (!el) return; const f = S.f.place;
  for (const file of [...el.files].slice(0, 6 - f.shots.length)) {
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) { toast(t('pfPhotoBad'), 'err'); continue; }
    try { const bmp = await createImageBitmap(file), k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height)), cv = document.createElement('canvas'); cv.width = Math.round(bmp.width * k); cv.height = Math.round(bmp.height * k); cv.getContext('2d').drawImage(bmp, 0, 0, cv.width, cv.height);
      const blob = await new Promise(ok => cv.toBlob(ok, 'image/jpeg', .86)); f.shots.push({ url: URL.createObjectURL(blob), size: blob.size }); } catch { toast(t('pfPhotoBad'), 'err'); }
  }
  el.value = ''; S.modal.dirty = true; render();
});

/* ---------------------------------------------------------------- حسابات المكان (درج جانبي) */
A.placeAccounts = (d, el, e) => { e?.stopPropagation(); S.f.acc = { role: 'reception', name: '', phone: '', open: false, err: {} }; openDrawer({ type: 'accounts', id: +d.id }); };
DRAWERS.accounts = dr => {
  const p = DB.byId[dr.id], key = 'acc:' + dr.id, res = need(key, () => api.list('accounts', { filters: { place: dr.id }, size: 50 })), f = S.f.acc;
  const roles = [[p.type === 'lab' ? 'lab_manager' : 'doctor', t('role.' + (p.type === 'lab' ? 'lab_manager' : 'doctor'))], ['reception', t('role.reception')]];
  const list = failed(key) ? errBox('retry', `data-id="${key}"`) : !res ? `<div class="ac-list">${`<div class="ac">${sk('60%', 16)}${sk('40%')}</div>`.repeat(3)}</div>` : !res.rows.length ? empty('users-three', t('acNone')) :
    `<ul class="ac-list">${res.rows.map(a => `<li class="ac${a.on ? '' : ' off'}"><div class="ac-top">${avatar(a.name)}<span class="grow who"><span><b>${esc(a.name)}</b><small>${t('role.' + a.role)} · ${ltr(a.phone)}</small></span></span>${st(a.on ? 'ok' : 'mute', t(a.on ? 'acOn' : 'acOff'))}</div>
      <div class="ac-bot"><small>${a.last ? esc(t('acLast', rel(a.last))) : t('acNever')}</small><span class="grow"></span>${btn(t('acReset'), { a: 'accReset', kind: 'ghost', sm: true, ico: 'key', attrs: `data-id="${a.id}"` })}${btn(t(a.on ? 'acStop' : 'acStart'), { a: 'accToggle', kind: 'ghost', sm: true, ico: a.on ? 'prohibit' : 'check-circle', attrs: `data-id="${a.id}"` })}</div></li>`).join('')}</ul>`;
  const form = f.open ? `<div class="ac-form card"><div class="grid g2">${field(t('acRole'), seg('f.acc.role', roles, { label: t('acRole') }))}<span></span>${field(t('acName'), inp('f.acc.name', { attrs: 'maxlength="60"' }), { req: true, err: f.err.name })}${field(t('acPhone'), inp('f.acc.phone', { ph: '0770 000 0000', attrs: 'dir="ltr" inputmode="tel" maxlength="13"' }), { req: true, err: f.err.phone })}</div>
      <div class="ac-form-foot">${btn(t('cancel'), { a: 'accFormOff', sm: true })}${btn(t('acCreate'), { a: 'accCreate', kind: 'primary', sm: true, ico: 'check', attrs: `data-id="${dr.id}"` })}</div></div>` : `<div>${btn(t('acAdd'), { a: 'accFormOn', ico: 'plus' })}</div>`;
  return { title: t('acT', p.name), sub: esc(t('acS')), body: form + list };
};
const accRow = id => DB.accounts.find(a => a.id === +id);
Object.assign(A, {
  accFormOn() { S.f.acc.open = true; render(); document.querySelector('[data-k="f.acc.name"]')?.focus(); }, accFormOff() { S.f.acc.open = false; S.f.acc.err = {}; render(); },
  async accCreate(d) {
    const f = S.f.acc, e = (f.err = {}); if (f.name.trim().length < 3) e.name = t('eOwner'); if (!/^07\d{9}$/.test(f.phone.replace(/\s/g, ''))) e.phone = t('ePhone'); if (Object.keys(e).length) return render();
    try { await api.create('accounts', { place: +d.id, role: f.role, name: f.name.trim(), phone: f.phone.trim(), on: true, last: null }); api.audit('account.create', t('act.account.create'), `${f.name.trim()} — ${DB.byId[d.id].name}`); Object.assign(f, { open: false, name: '', phone: '' }); fresh('acc:'); toast(t('acCreated')); render(); } catch { toast(t('loadFail'), 'err'); }
  },
  accToggle(d) { const a = accRow(d.id), stop = a.on; askConfirm({ title: t(stop ? 'acStopQ' : 'plOnQ', a.name), body: stop ? t('acStopP') : '', ok: t(stop ? 'acStop' : 'acStart'), danger: stop, ico: stop ? 'prohibit' : 'check-circle', why: stop, fn: async why => { try { await api.patch('accounts', a.id, { on: !stop }); api.audit(stop ? 'account.disable' : 'account.enable', t(stop ? 'act.account.disable' : 'act.account.enable'), a.name + (why ? ` — ${why}` : '')); fresh('acc:'); toast(t(stop ? 'acStopped' : 'acStarted')); } catch { toast(t('loadFail'), 'err'); } } }); },
  accReset(d) { const a = accRow(d.id); askConfirm({ title: t('acResetQ', a.name), body: t('acResetP'), ok: t('acReset'), ico: 'key', fn: async () => { try { await api.patch('accounts', a.id, {}); api.audit('account.reset', t('act.account.reset'), a.name); toast(t('acResetOk')); } catch { toast(t('loadFail'), 'err'); } } }); },
});
