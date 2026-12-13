/* ============ 10-shell — الدخول بخطوتين + الهيكل (شريط جانبي، رأس، محتوى) + لوحة الأوامر + قائمة الحساب ============
   التخطيط والتدفّق من موقع المالك (20-shell + 80-server): aside.side / header.topline / main > .page،
   والدخول: كلمة مرور ← رمز من ستّ خانات (لصق يملأ ويرسل، إعادة إرسال بعد 30 ث، جواب واحد لكل فشل).
   كلمة المرور لا تدخل S ولا الـHTML: تُقرأ من الحقل لحظة الإرسال فقط. */
const NAV_GROUPS = [['', ['home']], ['grp.run', ['places', 'bookings', 'payments', 'patients']], ['grp.follow', ['tickets', 'ratings', 'chat']], ['grp.manage', ['reports', 'log', 'settings']]];
const NAV_ICO = { home: 'house', places: 'buildings', bookings: 'calendar-check', payments: 'money', patients: 'users', tickets: 'lifebuoy', ratings: 'star', chat: 'chats-circle', reports: 'chart-bar', log: 'clock-counter-clockwise', settings: 'gear-six' };
const NAV_COUNT = {};   // الشاشات تسجّل عدّادها: NAV_COUNT.tickets = () => n

const brandMark = (size = 34) => `<span class="mark" data-css="width:${size}px;height:${size}px" aria-hidden="true">${ic('ticket', size * .62, '', true)}</span>`;

function Login() {
  const l = S.login, code = l.step === 'code';
  const form = code
    ? `<div class="li-head"><h1>${t('liCodeT')}</h1><p>${t('liCodeS')}</p></div>
       <div class="field${l.err ? ' has-err' : ''}"><label id="otp-l">${t('liCode')}</label>
         <div class="otp" role="group" aria-labelledby="otp-l" dir="ltr">${Array.from({ length: 6 }, (_, i) => `<input class="input" inputmode="numeric" autocomplete="${i ? 'off' : 'one-time-code'}" maxlength="1" data-otp="${i}" data-k="otp${i}" value="${esc(l.code[i] || '')}" aria-label="${esc(t('liCode'))} ${i + 1}" ${i === 0 && FR.step ? 'autofocus' : ''}>`).join('')}</div>
         ${l.err ? `<p class="err-msg" role="alert">${esc(l.err)}</p>` : ''}</div>
       ${btn(t('liEnter'), { a: 'liCode', kind: 'primary', busy: l.busy, dis: l.code.length < 6, attrs: 'data-full' })}
       <div class="li-links">${btn(t('liBack'), { a: 'liBack', kind: 'ghost', sm: true, ico: ar() ? 'arrow-right' : 'arrow-left' })}${l.left > 0 ? `<span class="hint num">${t('liResendIn', fmt(l.left))}</span>` : btn(t('liResend'), { a: 'liResend', kind: 'ghost', sm: true })}</div>`
    : `<div class="li-head"><h1>${t('liTitle')}</h1><p>${t('liSub')}</p></div>
       <div data-enter="liSend">
       ${field(t('liPhone'), `<div class="phone" dir="ltr"><span class="cc">+964</span>${inp('login.phone', { type: 'tel', ph: '770 000 0000', id: 'li-ph', attrs: 'inputmode="tel" autocomplete="username" data-numeric maxlength="11"' })}</div>`, { id: 'li-ph' })}
       ${field(t('liPass'), `<div class="input-ico end"><input class="input" id="li-pw" type="${l.show ? 'text' : 'password'}" data-secret="pw" data-k="pw" autocomplete="current-password"><button type="button" class="eye" data-a="liShow" aria-label="${esc(t(l.show ? 'liHide' : 'liShow'))}" aria-pressed="${!!l.show}">${ic(l.show ? 'eye-slash' : 'eye', 18)}</button></div>`, { id: 'li-pw', err: l.err })}
       </div>
       ${btn(t('liNext'), { a: 'liSend', kind: 'primary', busy: l.busy, attrs: 'data-full' })}`;
  return `<main class="login"><section class="li-hero" aria-hidden="true">
      <div class="li-ticket"><div class="lt-top"><span>${t('heroNo')}</span><b class="num">${fmt(1)}</b></div><div class="lt-perf"></div><div class="lt-bot"><span>${t('heroAt')}</span><i></i><i></i><i></i><i class="on"></i></div></div>
      <h2>${t('heroT')}</h2><p>${t('heroP')}</p></section>
    <section class="li-card glass"><header class="li-top"><span class="brand">${brandMark()}<span><b>${t('brand')}</b><small>${t('brandSub')}</small></span></span><span class="grow"></span>
      ${btn(t('langSwitch'), { a: 'lang', kind: 'ghost', sm: true, ico: 'translate', attrs: `lang="${ar() ? 'en' : 'ar'}"` })}${btn('', { a: 'theme', kind: 'ghost', sm: true, ico: S.theme === 'dark' ? 'sun' : 'moon', title: t(S.theme === 'dark' ? 'themeLight' : 'themeDark') })}</header>
      <div class="li-body${FR.step ? ' anim' : ''}">${form}</div><footer class="li-foot">${ic('info', 16)}<span>${t('liDemo')}</span></footer></section></main>`;
}
// علم جلسة العرض — التخزين قد يكون مغلقاً (إطار معزول): نكمل بلا حفظ
const sess = v => { try { if (v === undefined) return sessionStorage.getItem('cq.demo-session'); v ? sessionStorage.setItem('cq.demo-session', '1') : sessionStorage.removeItem('cq.demo-session'); } catch { return null; } };
let liTimer = 0;
const liTick = () => { clearInterval(liTimer); S.login.left = 30; liTimer = setInterval(() => { if (--S.login.left <= 0) clearInterval(liTimer); if (!S.authed && S.login.step === 'code') render(); }, 1000); };
Object.assign(A, {
  liShow() { S.login.show = !S.login.show; render(); },
  async liSend() {
    const l = S.login, pw = $('#li-pw')?.value || ''; if (l.busy) return;
    // «الخادم» الوهمي: الجواب واحد لكل فشل — لا يكشف أيّ الحقلين خطأ (كما في المصدر)
    l.busy = true; l.err = ''; render();
    await new Promise(r => setTimeout(r, 420));
    l.busy = false;
    if (!/^0?7\d{9}$/.test(l.phone) || pw.length < 8) { l.err = t('liBad'); $('#li-pw') && ($('#li-pw').value = ''); return render(); }
    $('#li-pw').value = ''; l.step = 'code'; l.code = ''; FR.step = 1; liTick(); render();
  },
  async liCode() {
    const l = S.login; if (l.busy || l.code.length < 6) return;
    l.busy = true; l.err = ''; render();
    await new Promise(r => setTimeout(r, 420));
    l.busy = false;
    if (!/^\d{6}$/.test(l.code)) { l.err = t('liCodeBad'); l.code = ''; FR.step = 1; render(); return document.querySelector('[data-otp="0"]')?.focus(); }
    clearInterval(liTimer); Object.assign(l, { step: 'phone', code: '', phone: '', err: '' });
    S.authed = true; S.page = 'home'; FR.page = 1; sess(true); api.audit('auth.login', 'سجّل الدخول'); render();
  },
  liBack() { clearInterval(liTimer); Object.assign(S.login, { step: 'phone', code: '', err: '' }); FR.step = 1; render(); },
  liResend() { liTick(); toast(t('liResent'), 'info'); render(); },
  signOut() { S.menu = null; askConfirm({ title: t('signOutQ'), ok: t('signOut'), ico: 'sign-out', fn: () => { sess(false); S.authed = false; S.drawer = S.modal = null; fresh('', true); for (const k in TB) delete TB[k]; toast(t('signedOut'), 'info'); } }); },
});
// خانات الرمز: رقم واحد لكل خانة، التنقّل تلقائي، واللصق يملأ الكل ويرسل
document.addEventListener('input', e => {
  const el = e.target.closest('[data-otp]'); if (!el) return;
  const i = +el.dataset.otp, d = el.value.replace(/[٠-٩]/g, c => '٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/\D/g, ''), l = S.login;
  const a = l.code.padEnd(6, ' ').split(''); a[i] = d.slice(-1) || ' '; l.code = a.join('').trimEnd().replace(/ /g, ''); l.err = '';
  render(); if (d) (document.querySelector(`[data-otp="${Math.min(5, i + 1)}"]`))?.focus(); if (l.code.length === 6) A.liCode();
});
document.addEventListener('paste', e => {
  if (!e.target.closest?.('[data-otp]')) return; e.preventDefault();
  const d = (e.clipboardData.getData('text') || '').replace(/[٠-٩]/g, c => '٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/\D/g, '').slice(0, 6); if (!d) return;
  S.login.code = d; S.login.err = ''; render(); if (d.length === 6) A.liCode();
});
document.addEventListener('keydown', e => { const el = e.target.closest?.('[data-otp]'); if (el && e.key === 'Backspace' && !el.value && +el.dataset.otp > 0) document.querySelector(`[data-otp="${+el.dataset.otp - 1}"]`)?.focus(); });

function Shell() {
  const item = id => { const n = NAV_COUNT[id]?.() || 0, on = S.page === id; return `<a href="#" class="sn${on ? ' on' : ''}" ${on ? 'aria-current="page"' : ''} data-a="go" data-v="${id}"><span class="sni">${ic(NAV_ICO[id], 20, '', on)}</span><span class="snl">${t('nav.' + id)}</span>${n ? `<b class="n num">${fmt(n)}</b>` : ''}</a>`; };
  return `<a class="skip" href="#main" data-a="skip">${t('skip')}</a>
  <aside class="side glass"><div class="side-top"><span class="brand">${brandMark(38)}<span><b>${t('brand')}</b><small>${t('brandSub')}</small></span></span></div>
    <nav class="side-nav" aria-label="${esc(t('mainNav'))}" data-sk="nav">${NAV_GROUPS.map(([g, ids]) => `${g ? `<p class="side-label" id="sg-${g}">${t(g)}</p>` : ''}<ul ${g ? `aria-labelledby="sg-${g}"` : ''}>${ids.filter(id => PAGES[id]).map(id => `<li>${item(id)}</li>`).join('')}</ul>`).join('')}</nav>
    <button type="button" class="su" data-a="menu" aria-haspopup="dialog" aria-expanded="${!!S.menu}">${avatar(ME.name)}<span><b>${esc(ME.name)}</b><small>${t('owner')} · GOOGA</small></span>${ic('caret-up-down', 16)}</button></aside>
  <div class="stage"><header class="topline glass"><div class="crumbs"><span>${t('brand')}</span>${ic(ar() ? 'caret-left' : 'caret-right', 12)}<b>${t('nav.' + S.page)}</b></div>
      <button type="button" class="search-trigger" data-a="palette">${ic('magnifying-glass', 18)}<span>${t('searchAll')}</span><kbd>Ctrl K</kbd></button>
      <div class="tb-right"><span class="demo-pill" title="${esc(t('demoOnly'))}">${ic('flask', 14)}<span>${t('demoOnly')}</span></span><span class="today">${esc(dWeek(NOW))}</span>
        ${btn('', { a: 'theme', kind: 'ghost', ico: S.theme === 'dark' ? 'sun' : 'moon', title: t(S.theme === 'dark' ? 'themeLight' : 'themeDark') })}${btn(t('langSwitch'), { a: 'lang', kind: 'ghost', sm: true, ico: 'translate', attrs: `lang="${ar() ? 'en' : 'ar'}"` })}</div></header>
    <main class="main" id="main" tabindex="-1"><div class="page${FR.page ? ' anim' : ''}" data-page="${S.page}">${PAGES[S.page]()}</div><footer class="foot">© GOOGA · ${t('brand')}</footer></main></div>`;
}
function Menu() {
  return `<div class="menu glass" role="dialog" aria-modal="true" aria-label="${esc(t('account'))}"><div class="mrow"><span>${t('mTheme')}</span>${seg('theme', [['light', t('mLight')], ['dark', t('mDark')]])}</div>
    <div class="mrow"><span>${t('mLang')}</span>${seg('lang', [['ar', 'العربية'], ['en', 'English']])}</div>
    <div class="mrow"><span>${t('mDigits')}</span>${seg('digits', [['auto', t('mDigAuto')], ['latn', t('mDigLatn')]])}</div>
    <div class="mrow"><span>${t('mFs')}</span>${seg('fs', [['90', '90%'], ['100', '100%'], ['112', '112%'], ['125', '125%']])}</div>
    <div class="mrow"><span>${t('mMotion')}</span>${seg('motion', [['on', t('mOn')], ['off', t('mOff')]])}</div>
    <button type="button" class="mi danger" data-a="signOut">${ic('sign-out', 18)}<span>${t('signOut')}</span></button></div>`;
}
// لوحة الأوامر (Ctrl+K): الصفحات + إجراءات تسجّلها الشاشات في PAL_ACTS
const PAL_ACTS = [];   // { label: () => نصّ, ico, run() }
const palItems = () => { const q = (S.palette?.q || '').trim().toLowerCase(), all = [...NAV_GROUPS.flatMap(([, ids]) => ids).filter(id => PAGES[id]).map(id => ({ sec: 'palPages', label: t('nav.' + id), ico: NAV_ICO[id], run: () => A.go({ v: id }) })), ...PAL_ACTS.map(x => ({ sec: 'palActs', label: x.label(), ico: x.ico, run: x.run }))]; return q ? all.filter(x => x.label.toLowerCase().includes(q)) : all; };
function Palette() {
  const items = palItems(), i = Math.min(S.palette.i, Math.max(0, items.length - 1)); let last = '';
  return `<div class="overlay pal-ov${FR.pal ? ' anim' : ''}" data-ov="palette"><section class="palette glass" role="dialog" aria-modal="true" aria-label="${esc(t('search'))}"><label class="p-in">${ic('magnifying-glass', 20)}<input type="text" data-in="palette.q" data-k="pal" data-then="palReset" value="${esc(S.palette.q)}" placeholder="${esc(t('searchAll'))}" aria-label="${esc(t('searchAll'))}" autofocus role="combobox" aria-expanded="true" aria-controls="pal-l" ${items.length ? `aria-activedescendant="pal-${i}"` : ''}><kbd>Esc</kbd></label>
    <ul class="p-list" id="pal-l" role="listbox">${items.length ? items.map((x, k) => `${x.sec !== last ? `<li class="p-sec" role="presentation">${t((last = x.sec))}</li>` : ''}<li id="pal-${k}" role="option" aria-selected="${k === i}" class="p-item${k === i ? ' on' : ''}" data-a="palRun" data-v="${k}">${ic(x.ico, 18)}<span>${esc(x.label)}</span></li>`).join('') : `<li class="p-none" role="option" aria-disabled="true" aria-selected="false">${t('palNone')}</li>`}</ul></section></div>`;
}
Object.assign(A, {
  menu() { S.menu = S.menu ? null : {}; FR.menu = 1; render(); },
  palette() { S.palette = { q: '', i: 0 }; FR.pal = 1; render(); },
  palReset() { S.palette.i = 0; },
  palKey(d) { const n = palItems().length; if (d.v === 'Enter') return A.palRun({ v: S.palette.i }); S.palette.i = (S.palette.i + (d.v === 'ArrowDown' ? 1 : -1) + n) % Math.max(1, n); render(); document.getElementById('pal-' + S.palette.i)?.scrollIntoView({ block: 'nearest' }); },
  palRun(d) { const x = palItems()[+d.v]; S.palette = null; if (x) x.run(); else render(); },
  skip() { $('#main')?.focus(); },
});
// الإقلاع: مع خادم حقيقي تُستأنف الجلسة بالكوكي (GET /v1/me)؛ هنا علم في sessionStorage للعرض فقط. ?demo&page=… للتصوير الآلي.
// DEMO (في data.js) هو البوّابة الوحيدة لكل هذا؛ البناء بـ--release يرفض وجوده.
function boot() { if (DEMO && (QS.has('demo') || sess())) S.authed = true; const p = QS.get('page'); if (p && Object.hasOwn(PAGES, p)) S.page = p; render(); }
