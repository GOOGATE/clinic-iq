# نظام تصميم المصدر كما هو في الكود — مرجع هندسة لا مظهر

المصدر: `Nahdi-Care/nahdi-care-flutter` (قراءة فقط). القاعدة النهائية (2026-12-12، `rules.md` بند 8): **تؤخذ الهندسة ومستوى الجودة؛ المظهر يُصمَّم من جديد** (`identity.md`). هذا الجرد يبقى مرجعاً لِما يجب أن يبلغه نظامنا من إتقان.
تُحقِّق منه بتشغيل الشاشات الحقيقية (منصّة الصور في `test/visual/`) لا بقراءة الكود فقط.

## اللغة البصرية
«زجاج سائل» فوق «قماش» متحرّك: خلفية قماش بخيوط وطيّات ولمعة (`mesh.dart`)، فوقها بطاقات زجاجية شبه شفّافة بحافّة مضيئة وظلّ ناعم. الضبابية (blur) فقط لما يطفو فوق المحتوى (شريط التبويبات، الأوراق السفلية) — قاعدة أداء مكتوبة في `glass.dart`.

## الثيم — `lib/core/theme/`
| الملف | ما فيه |
|---|---|
| `nc_colors.dart` (178) | `ThemeExtension` واحد فيه **30 رمز لون** بنسختين `light`/`dark`: الأرضية `bg`؛ الحبر `ink/ink2/ink3`؛ العلامة `accent/accent2/warm` وما فوقها `onAccent/onWarm/onWarn/onBad`؛ الحالات `ok/warn/bad`؛ الزجاج `glass/glass2/glass3/rim/rim2/edge/depth/spec/line/scrim/shadow`؛ القماش `mBase1/mBase2`؛ `solid` (بلا شفافية)؛ `island/islandInk` (التوست). مشتقّات: `accentLit`، `gold`، `controlEdge`. التباين مضبوط على WCAG AA وله اختبار (`test/core/theme/contrast_test.dart`) |
| `nc_theme.dart` (100) | `_build(brightness, colors)` يبني الفاتح والداكن؛ منحنيات الحركة `NcCurves` (`spring`، `ease`، `slide`، `slideRetarget`)؛ الخطّان `NcFonts.display/body`؛ مفاتيح: وضع الثيم، «تقليل الشفافية»، «الوضع الخفيف» |
| `glass.dart` (123) | `NcBlurGlass`، `NcOuterShadow` |

## المكوّنات المشتركة — `lib/shared/ui/` (23 ملفاً، ~5,800 سطر)
| الملف | المكوّنات |
|---|---|
| `page.dart` (625) | `NcPage` (هيكل الصفحة والعنوان الكبير)، `NcPageStack`/`NcPageRoute` (الدفع والسحب للرجوع، قفل 480ms)، `NcScreen`، `NcGap` |
| `mesh.dart` (541) | `NcMesh` خلفية القماش (دورة 42.5 ثانية، لمعة 7.5)، `NcBeat` |
| `card.dart` (403) | `NcCard` الزجاجية بأنواعها (`NcGlass`)، `NcPress` (انضغاط)، `NcTapTarget`، `NcRim`، `NcTopLight`، مفاتيح `NcReduceTransparency`/`NcLite` |
| `buttons.dart` (216) | `NcButton` (يبقى مشغولاً حتى ينتهي النداء)، `NcIconButton`، `NcFab`، `NcBadge` |
| `hold_button.dart` (130) | `NcHoldButton` — اضغط مطوّلاً 850ms للتأكيد |
| `fields.dart` (360) | `NcField`، `NcSelect`، `NcSwitch`، `NcDobField`، `NcLabel`، `NcForm` |
| `choice.dart` (382) | `NcSegmented` (بعدسة منزلقة)، `NcChip(s)`، `NcMemberCard/Chips`، `NcOption` |
| `days_slots.dart` (266) | `NcDayChips` (سكّة الأيام)، `NcSlot`/`NcSlotGrid`/`NcSlotSections` (الأوقات) |
| `list.dart` (168) | `NcList`/`NcListRow`، `NcTile` (أيقونة على تدرّج لونها)، `NcEmpty` |
| `sheet.dart` (323) | الورقة السفلية (تُسحب، قابلة للقفل) |
| `island.dart` (206) | «الجزيرة»: التوست وبانر الإشعار الحيّ |
| `pill.dart` (251) | `NcPill` بنغماتها، `NcLiveDot`، `NcCountdown`، `NcConnectionPill` (حالة الاتصال) |
| `skeleton.dart` (158) | هياكل التحميل بأشكال ما سيأتي (بطاقة 88، بطل 168، صفوف 64…) |
| `states.dart` (220) | `NcFailPanel` (تعذّر التحميل + إعادة)، `NcMore` (المزيد)، `NcStateFade`، `NcShake` |
| `edge.dart` (190) | `NcEdge` — البطاقات تكبر وهي تدخل من الأسفل مع التمرير |
| `text.dart` (147) | `NcType`: عنوان كبير 31/700، قسم 18/600، نصّ 15/1.55، فرعي 14؛ `NcLargeTitle`، `NcSectionHeader`، `NcHScroll` |
| `icons.dart` (441) | مجموعة أيقونات خطّية خاصّة (24px، سُمك 1.8) يرسمها `NcIcon` |
| `avatar.dart`، `round_image.dart`، `format.dart`، `keep.dart`، `frame_pacer.dart`، `words.dart` | الصورة الرمزية بالحرف الأول ولونه؛ صورة مدوّرة بلا قصّ مكلف؛ الأرقام والتواريخ والساعة؛ إعادة البناء عند التغيّر فقط؛ ضبط الإطارات؛ أزواج النصوص |

هيكل التطبيق: `lib/core/shell/` (شريط التبويبات العائم «الكبسولة» + زرّ + العائم، `tab_shell.dart`).

## الشاشات المرجعية (مراجع)
`lib/faces/patient/`: `home/` (الرئيسية، البحث، التخصّص، صفحة الطبيب، الفروع)، `booking/` (خمس خطوات: النوع ← التخصّص ← الطبيب ← الوقت ← المراجعة)، `visits/` (المواعيد، **بطاقة الدور** `queue.dart`، التقييم)، `records/`، `account/`. وللأدوار الأخرى: `faces/doctor/` و`faces/admin/`.

## كيف يُبنى نظام Clinic IQ منه
1. **البنية تؤخذ:** `ThemeExtension` واحد للرموز الدلالية بنسختين، باني ثيم واحد، مكوّنات تقرأ الرموز لا ألواناً مباشرة، منحنيات حركة مسمّاة، مفاتيح تقليل الحركة والشفافية.
2. **المادّة تؤخذ والشكل لا** (تصحيح 2026-12-13): زجاج بطبقاته وضبابه، خلفية حيّة، حركة نابضية — بأشكالنا. لا قماش مائل ولا كبسولة عائمة مع زرّ دائري ولا بلاطات متعدّدة الألوان. مكوّناتنا تُكتب بشكل الاتجاه المختار (نموذجها في `design/proto/lib/kit.dart`) وتبلغ إتقان مكوّنات المصدر: حالة الانشغال في الزرّ، هياكل تحميل بشكل المحتوى، لوحة فشل مع إعادة، قوائم «المزيد»، حالة الاتصال.
3. يُغيَّر: النصوص (ARB)، العملة (دينار بلا كسور)، أسماء «الفرع» ← «المكان/المحافظة»، ما لا يخصّنا (نقاط، كوبونات، تأمين، زيارة فيديو، باقات، عروض).
4. `design/tokens.json` مصدر واحد للقيم ← يولِّد ملف ألوان التطبيق ومتغيّرات CSS للوحة الأدمن (الموقع يستعمل نفس أسماء الرموز: `--bg`، `--ink`، `--accent`، `--glass`…).

## لم يُتحقَّق منه
الحركة لم تُشاهَد (الصور ثابتة). لم تُقرأ ملفات المكوّنات سطراً سطراً — الجرد من رؤوسها وأصنافها ومن الشاشات المصوَّرة. لا قياس أداء.
