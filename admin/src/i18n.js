/* ============ i18n.js — النصوص: [English, العربية] ============
   t('مفتاح') يُرجع نصّ اللغة الحالية. كل شاشة تضيف نصوصها بـObject.assign(T, {…}) في أول ملفّها. */
const T = {
  brand: ['Clinic IQ', 'كلينك آي كيو'], brandSub: ['Admin panel', 'لوحة الإدارة'], iqd: ['IQD', 'د.ع'],
  now: ['just now', 'الآن'], minAgo: ['{0} min ago', 'قبل {0} د'], hrAgo: ['{0} h ago', 'قبل {0} س'], dayAgo: ['{0} d ago', 'قبل {0} يوم'],
  // عامّ
  save: ['Save', 'حفظ'], cancel: ['Cancel', 'إلغاء'], confirm: ['Confirm', 'تأكيد'], close: ['Close', 'إغلاق'], retry: ['Try again', 'أعد المحاولة'], clear: ['Clear filters', 'امسح التصفية'],
  edit: ['Edit', 'تعديل'], add: ['Add', 'إضافة'], open: ['Open', 'فتح'], all: ['All', 'الكل'], yes: ['Yes', 'نعم'], no: ['No', 'لا'], search: ['Search', 'بحث'],
  from: ['From', 'من'], to: ['To', 'إلى'], reason: ['Reason', 'السبب'], reasonMin: ['At least 3 characters. The confirm button unlocks after that.', 'ثلاثة أحرف على الأقل، وبعدها يُفتح زرّ التأكيد.'], mMotion: ['Background motion', 'حركة الخلفية'], mOn: ['On', 'تعمل'], mOff: ['Still', 'ثابتة'], reasonPh: ['Write the reason (kept in the activity log)', 'اكتب السبب (يُحفظ في سجلّ النشاط)'],
  loading: ['Loading…', 'جارٍ التحميل…'], loadFail: ['Could not load', 'تعذّر التحميل'], loadFailP: ['Check the connection, then try again.', 'تأكّد من الاتصال ثم أعد المحاولة.'],
  nothing: ['Nothing here yet', 'لا شيء هنا بعد'], noMatch: ['No results match', 'لا نتائج مطابقة'], noMatchP: ['Change the search or clear the filters.', 'غيّر البحث أو امسح التصفية.'],
  showing: ['{0}–{1} of {2}', '{0}–{1} من {2}'], perPage: ['{0} rows', '{0} صفّاً'], rows: ['Rows per page', 'عدد الصفوف'], pages: ['Pages', 'الصفحات'], prev: ['Previous', 'السابق'], next: ['Next', 'التالي'],
  exportXlsx: ['Export to Excel', 'تصدير Excel'], exportCsv: ['Export to CSV', 'تصدير CSV'], exporting: ['Preparing the file…', 'يُجهَّز الملف…'], exported: ['Exported {0} rows', 'صُدّر {0} صفّاً'], 'act.export': ['Exported a report', 'صدّر تقريراً'],
  discardQ: ['Close without saving?', 'تغلق بلا حفظ؟'], discardP: ['Your changes in this form will be lost.', 'تعديلاتك في هذا النموذج ستضيع.'], discard: ['Close without saving', 'أغلق بلا حفظ'],
  saved: ['Saved', 'حُفظ'], vsPrev: ['Compared with the previous period', 'مقارنةً بالفترة السابقة'], rateAria: ['Rated {0} of 5, {1} ratings', 'التقييم {0} من 5، {1} تقييم'],
  demoOnly: ['Demo data — not connected to the server yet', 'بيانات تجريبية — لم يُربط بالخادم بعد'],
  // حالات الحجز
  'bs.booked': ['Booked', 'حاجز'], 'bs.arrived': ['Arrived', 'وصل'], 'bs.with_doctor': ['With the doctor', 'عند الطبيب'], 'bs.done': ['Done', 'انتهى'], 'bs.no_show': ['No-show', 'لم يحضر'], 'bs.cancelled': ['Cancelled', 'ملغى'],
  'pm.cash': ['Cash', 'نقد'], 'pm.qi': ['Qi Card', 'كي كارد'], 'pm.card': ['Card', 'بطاقة'],
  'ty.clinic': ['Clinic', 'عيادة'], 'ty.lab': ['Lab', 'مختبر'],
  'role.doctor': ['Doctor', 'طبيب'], 'role.lab_manager': ['Lab manager', 'مدير مختبر'], 'role.reception': ['Reception', 'استقبال'], 'role.admin': ['Admin', 'أدمن'],
  // القائمة
  'grp.run': ['Operations', 'التشغيل'], 'grp.follow': ['Follow-up', 'المتابعة'], 'grp.manage': ['Management', 'الإدارة'],
  'nav.home': ['Home', 'الرئيسية'], 'nav.places': ['Places', 'الأماكن'], 'nav.bookings': ['Bookings', 'الحجوزات'], 'nav.payments': ['Payments', 'المدفوعات'], 'nav.patients': ['Patients', 'المراجعون'],
  'nav.tickets': ['Support tickets', 'بلاغات الدعم'], 'nav.ratings': ['Ratings', 'التقييمات'], 'nav.chat': ['Messaging', 'المراسلة'], 'nav.reports': ['Reports', 'التقارير'], 'nav.log': ['Activity log', 'سجلّ النشاط'], 'nav.settings': ['Settings', 'الإعدادات'],
  // الهيكل
  skip: ['Skip to content', 'انتقل إلى المحتوى'], mainNav: ['Main menu', 'القائمة الرئيسية'], searchAll: ['Search or jump to…', 'ابحث أو انتقل إلى…'], palNone: ['No match', 'لا مطابقة'], palPages: ['Pages', 'الصفحات'], palActs: ['Actions', 'إجراءات'],
  themeDark: ['Dark mode', 'الوضع الداكن'], themeLight: ['Light mode', 'الوضع الفاتح'], langSwitch: ['العربية', 'English'], account: ['Account', 'الحساب'],
  mTheme: ['Appearance', 'المظهر'], mLight: ['Light', 'فاتح'], mDark: ['Dark', 'داكن'], mLang: ['Language', 'اللغة'], mFs: ['Text size', 'حجم الخط'], mDigits: ['Numerals', 'الأرقام'], mDigAuto: ['Follow language', 'حسب اللغة'], mDigLatn: ['123', '123'],
  signOut: ['Sign out', 'تسجيل الخروج'], signOutQ: ['Sign out of the admin panel?', 'تخرج من لوحة الإدارة؟'], signedOut: ['Signed out', 'خرجت من اللوحة'],
  owner: ['Owner', 'المالك'],
  // الدخول
  liTitle: ['Sign in to the admin panel', 'ادخل إلى لوحة الإدارة'], liSub: ['For the owner only. Two steps: your password, then a code.', 'للمالك وحده. خطوتان: كلمة المرور ثم رمز.'],
  liPhone: ['Mobile number', 'رقم الموبايل'], liPass: ['Password', 'كلمة المرور'], liShow: ['Show password', 'أظهر كلمة المرور'], liHide: ['Hide password', 'أخفِ كلمة المرور'],
  liNext: ['Continue', 'متابعة'], liBad: ['The number or the password is not right.', 'الرقم أو كلمة المرور غير صحيح.'],
  liCodeT: ['Enter the code', 'اكتب الرمز'], liCodeS: ['We sent six digits to your email.', 'أرسلنا ستّة أرقام إلى بريدك.'], liCode: ['Verification code', 'رمز التحقّق'], liCodeBad: ['That code is not right. Try again.', 'الرمز غير صحيح. جرّب مرّة أخرى.'],
  liEnter: ['Sign in', 'دخول'], liBack: ['Back', 'رجوع'], liResend: ['Send a new code', 'أرسل رمزاً جديداً'], liResendIn: ['New code in {0}s', 'رمز جديد بعد {0} ث'], liResent: ['A new code is on its way', 'رمز جديد في الطريق'],
  liDemo: ['Demo build: any Iraqi mobile number, any password of 8+ characters, any six digits.', 'نسخة عرض: أي رقم موبايل عراقي، أي كلمة مرور من 8 أحرف، وأي ستّة أرقام.'],
  heroT: ['Every queue, every clinic, one desk.', 'كل دور، كل عيادة، من مكتب واحد.'], heroP: ['Places, bookings, support and reports for Clinic IQ.', 'الأماكن والحجوزات والدعم والتقارير لتطبيق كلينك آي كيو.'],
  heroNo: ['Your turn', 'رقم دورك'], heroAt: ['Admin desk', 'مكتب الإدارة'],
};
