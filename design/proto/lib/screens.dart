// الشاشات الست لكل اتجاه — مبنيّة لمهمّة Clinic IQ: المحافظة ← عيادات ومختبرات ← دوري الآن. بيانات وهمية.
import 'package:flutter/widgets.dart';
import 'icons.g.dart';

import 'kit.dart';
import 'look.dart';

typedef Place = ({String name, String sub, String status, bool open, String? fee, IconFn icon});

final places = <Place>[
  (name: 'عيادة د. سلام كريم', sub: 'أطفال · المنصور', status: 'مفتوحة الآن', open: true, fee: '20,000', icon: Ph.baby),
  (name: 'عيادة د. عمر حسن', sub: 'أسنان · الكرادة', status: 'تفتح 4:00 م', open: false, fee: '15,000', icon: Ph.tooth),
  (name: 'عيادة د. نور العبيدي', sub: 'باطنية · الكرادة', status: 'مفتوحة الآن', open: true, fee: '25,000', icon: Ph.stethoscope),
  (name: 'عيادة د. هدى الجبوري', sub: 'نسائية · الجادرية', status: 'مفتوحة الآن', open: true, fee: '25,000', icon: Ph.heartbeat),
  (name: 'مختبر دجلة للتحاليل', sub: 'مختبر · زيونة', status: 'مفتوح الآن', open: true, fee: null, icon: Ph.flask),
];

// 44 فوق: مكان شريط الحالة في الهاتف
const _pad = EdgeInsetsDirectional.fromSTEB(20, 52, 20, 24);

/// هيكل الشاشة: الخلفية، المحتوى، ثم شريط التنقّل أو زرّ أسفل.
Widget frame(Look l, List<Widget> children, {int? nav, Widget? bottom, EdgeInsetsGeometry padding = _pad}) => Directionality(
      textDirection: TextDirection.rtl,
      child: Stack(children: [
        Positioned.fill(child: Backdrop(l)),
        Column(children: [
          Expanded(child: ClipRect(child: ListView(padding: padding, physics: const NeverScrollableScrollPhysics(), children: children))),
          if (bottom != null) Padding(padding: const EdgeInsetsDirectional.fromSTEB(20, 8, 20, 28), child: bottom),
          if (nav != null) NavBar(l, nav),
        ]),
      ]),
    );

Widget gap(double h) => SizedBox(height: h);

class GovChip extends StatelessWidget {
  const GovChip(this.l, {super.key, this.onBand = false});
  final Look l;
  final bool onBand;
  @override
  Widget build(BuildContext context) {
    final fg = switch (l.kind) { Kind.door => l.onAccent, Kind.abbasi => onBand ? const Color(0xFFFFF8F0) : l.primary, Kind.afia => l.ink };
    final row = Row(mainAxisSize: MainAxisSize.min, children: [
      ic(l, Ph.mapPin, size: 17, color: l.kind == Kind.afia ? l.primary : fg),
      const SizedBox(width: 6),
      Text('بغداد', style: l.b(14.5, FontWeight.w700, fg, 1.2)),
      const SizedBox(width: 6),
      ic(l, Ph.caretDown, size: 13, color: fg, style: IconStyle.bold),
    ]);
    return switch (l.kind) {
      Kind.door => Container(height: 44, padding: const EdgeInsets.symmetric(horizontal: 14), decoration: BoxDecoration(color: l.accent, borderRadius: BorderRadius.circular(10)), child: row),
      Kind.abbasi => SizedBox(height: 44, child: row),
      Kind.afia => Container(height: 44, padding: const EdgeInsets.symmetric(horizontal: 16), decoration: panelDeco(l, r: 20), child: row),
    };
  }
}

Widget _title(Look l, String t) => Text(t, style: l.h(l.kind == Kind.door ? 34 : 28, l.kind == Kind.door ? FontWeight.w900 : (l.kind == Kind.afia ? FontWeight.w800 : FontWeight.w700), l.ink, 1.25));

Widget _label(Look l, String t) => Padding(padding: const EdgeInsets.only(bottom: 8), child: Text(t, style: l.b(12.5, FontWeight.w700, l.ink3, 1.3)));

Widget _topBar(Look l, String title) => SizedBox(
    height: 48,
    child: Row(children: [
      IconBtn(l, Ph.arrowRight),
      const SizedBox(width: 14),
      Expanded(child: Text(title, style: l.h(19, l.kind == Kind.door ? FontWeight.w800 : FontWeight.w700, l.ink, 1.3))),
    ]));

// ---------------------------------------------------------------- قائمة الأماكن (عرض محايد: بلا تقييم ولا ترتيب تفضيل)
class PlaceList extends StatelessWidget {
  const PlaceList(this.l, this.items, {super.key});
  final Look l;
  final List<Place> items;
  @override
  Widget build(BuildContext context) {
    Widget status(Place p) => StatusDot(l, p.status, color: p.open ? l.ok : l.ink3);
    switch (l.kind) {
      case Kind.door:
        return Column(children: [
          for (final p in items)
            Container(
                margin: const EdgeInsets.only(bottom: 10),
                decoration: panelDeco(l),
                child: IntrinsicHeight(
                    child: Row(children: [
                  Padding(padding: const EdgeInsetsDirectional.fromSTEB(12, 12, 12, 12), child: IconBox(l, p.icon)),
                  Expanded(
                      child: Padding(
                          padding: const EdgeInsets.symmetric(vertical: 11),
                          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                            Text(p.name, style: l.h(15.5, FontWeight.w800, l.ink, 1.35)),
                            Text(p.sub, style: l.b(13, FontWeight.w400, l.ink2, 1.4)),
                            const SizedBox(height: 5),
                            status(p),
                          ]))),
                  CustomPaint(painter: Dashes(l.ink3.withValues(alpha: .5), vertical: true), child: const SizedBox(width: 1.5, height: double.infinity)),
                  SizedBox(
                      width: 86,
                      child: Column(mainAxisAlignment: MainAxisAlignment.center, children: [
                        Text(p.fee ?? 'تحاليل', style: l.h(p.fee == null ? 13.5 : 16.5, FontWeight.w900, l.ink, 1.2)),
                        Text(p.fee == null ? 'حسب التحليل' : 'د.ع', style: l.b(11, FontWeight.w500, l.ink3, 1.4)),
                      ])),
                ]))),
        ]);
      case Kind.abbasi:
        return Column(children: [
          for (final p in items)
            Padding(
                padding: const EdgeInsets.only(bottom: 12),
                child: Panel(l,
                    r: 20,
                    padding: const EdgeInsetsDirectional.fromSTEB(14, 12, 16, 12),
                    child: Row(children: [
                      IconBox(l, p.icon, size: 54),
                      const SizedBox(width: 14),
                      Expanded(
                          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                        Text(p.name, style: l.h(14.5, FontWeight.w700, l.ink, 1.5)),
                        Text(p.sub, style: l.b(13, FontWeight.w400, l.ink2, 1.4)),
                        const SizedBox(height: 7),
                        Row(children: [
                          status(p),
                          const Spacer(),
                          Text(p.fee == null ? 'حسب التحليل' : '${p.fee} د.ع', style: l.b(13, FontWeight.w700, l.primary, 1.3)),
                        ]),
                      ])),
                    ]))),
        ]);
      case Kind.afia:
        return Panel(l,
            padding: const EdgeInsets.symmetric(horizontal: 18, vertical: 4),
            child: Column(children: [
              for (final (i, p) in items.indexed)
                Container(
                    padding: const EdgeInsets.symmetric(vertical: 14),
                    decoration: BoxDecoration(border: i == 0 ? null : Border(top: BorderSide(color: l.line))),
                    child: Row(children: [
                      IconBox(l, p.icon, size: 50),
                      const SizedBox(width: 14),
                      Expanded(
                          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                        Text(p.name, style: l.h(15.5, FontWeight.w700, l.ink, 1.25)),
                        Text(p.sub, style: l.b(13, FontWeight.w400, l.ink2, 1.3)),
                        const SizedBox(height: 4),
                        status(p),
                      ])),
                      Text(p.fee == null ? 'حسب التحليل' : '${p.fee} د.ع', style: l.b(13, FontWeight.w700, l.ink, 1.3)),
                    ])),
            ]));
    }
  }
}

Widget _listHead(Look l, String t, String action) => Row(children: [
      Text(t, style: l.h(17, l.kind == Kind.door ? FontWeight.w800 : FontWeight.w700, l.ink, 1.3)),
      const Spacer(),
      Text(action, style: l.b(13.5, FontWeight.w700, l.kind == Kind.door ? l.ink : l.primary, 1.3)),
    ]);

// ---------------------------------------------------------------- 1) الرئيسية
Widget home(Look l) {
  final rest = [
    gap(20),
    Search(l),
    gap(18),
    Seg(l, const ['عيادات', 'مختبرات']),
    gap(16),
    _listHead(l, 'في بغداد', 'عرض الكل'),
    gap(10),
    PlaceList(l, places.sublist(0, 2)),
  ];
  switch (l.kind) {
    case Kind.door:
      return frame(l, nav: 0, [
        Row(children: [GovChip(l), const Spacer(), IconBtn(l, Ph.bell)]),
        gap(20),
        Text('صباح الخير، علي', style: l.b(15, FontWeight.w500, l.ink2, 1.3)),
        Text('دورك الآن', style: l.h(38, FontWeight.w900, l.ink, 1.2)),
        gap(12),
        QueueHero(l),
        gap(10),
        Steps(l),
        ...rest,
      ]);
    case Kind.abbasi:
      final band = l.dark ? const Color(0xFF4A2410) : l.primary;
      const fg = Color(0xFFFFF8F0);
      return frame(l, nav: 0, padding: EdgeInsets.zero, [
        Stack(children: [
          SizedBox(height: 252, width: double.infinity, child: ColoredBox(color: band, child: CustomPaint(painter: Lattice(fg.withValues(alpha: .16), cell: 40, fade: false)))),
          Padding(
              padding: _pad,
              child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
                Row(children: [GovChip(l, onBand: true), const Spacer(), IconBtn(l, Ph.bell, fg: fg, fill: fg.withValues(alpha: .16))]),
                gap(12),
                Text('صباح الخير', style: l.b(14, FontWeight.w400, fg.withValues(alpha: .85), 1.3)),
                Text('علي الربيعي', style: l.h(24, FontWeight.w700, fg, 1.45)),
                gap(14),
                QueueHero(l),
                ...rest,
              ])),
        ]),
      ]);
    case Kind.afia:
      return frame(l, nav: 0, [
        Row(children: [
          Container(
              width: 48, height: 48, alignment: Alignment.center, decoration: BoxDecoration(color: l.tint, borderRadius: leaf(22)), child: Text('ع', style: l.h(20, FontWeight.w800, l.primary, 1.1))),
          const SizedBox(width: 12),
          Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Text('صباح الخير', style: l.b(13, FontWeight.w400, l.ink3, 1.2)),
            Text('علي الربيعي', style: l.h(20, FontWeight.w800, l.ink, 1.2)),
          ]),
          const Spacer(),
          GovChip(l),
        ]),
        gap(20),
        QueueHero(l),
        ...rest,
      ]);
  }
}

// ---------------------------------------------------------------- 2) اختيار المحافظة وقائمة الأماكن
Widget placesList(Look l) {
  Widget strip(List<String> xs) => SizedBox(
      height: 40,
      child: OverflowBox(
          alignment: AlignmentDirectional.centerStart,
          maxWidth: 900,
          child: Row(children: [for (final (i, x) in xs.indexed) Padding(padding: const EdgeInsetsDirectional.only(end: 8), child: Pick(l, x, on: i == 0))])));
  return frame(l, nav: 0, [
    _title(l, 'عيادات ومختبرات'),
    gap(14),
    _label(l, 'المحافظة'),
    strip(const ['بغداد', 'البصرة', 'نينوى', 'أربيل', 'النجف', 'كربلاء', 'بابل', 'السليمانية']),
    gap(16),
    Search(l),
    gap(18),
    Seg(l, const ['عيادات', 'مختبرات']),
    gap(16),
    _label(l, 'التخصّص'),
    strip(const ['الكل', 'باطنية', 'أطفال', 'أسنان', 'جلدية', 'نسائية', 'عيون']),
    gap(18),
    Row(children: [
      Text('4 عيادات · مرتّبة أبجدياً', style: l.b(12.5, FontWeight.w500, l.ink3, 1.3)),
      const Spacer(),
      Text('كل المناطق', style: l.b(13, FontWeight.w700, l.kind == Kind.door ? l.ink : l.primary, 1.3)),
      const SizedBox(width: 4),
      ic(l, Ph.caretDown, size: 12, color: l.kind == Kind.door ? l.ink : l.primary, style: IconStyle.bold),
    ]),
    gap(10),
    PlaceList(l, places.sublist(0, 4)),
  ]);
}

// ---------------------------------------------------------------- 3) صفحة المكان
Widget placePage(Look l) {
  Widget action(IconFn i, String t) => Expanded(
      child: Container(
          height: 78,
          decoration: panelDeco(l, r: l.kind == Kind.afia ? 26 : (l.kind == Kind.abbasi ? 18 : 12)),
          child: Column(mainAxisAlignment: MainAxisAlignment.center, children: [
            ic(l, i, size: 24, color: l.kind == Kind.door ? l.ink : l.primary),
            const SizedBox(height: 6),
            Text(t, style: l.b(12.5, FontWeight.w700, l.ink, 1.2)),
          ])));
  Widget info(IconFn i, String k, String v, {bool first = false}) => Container(
      padding: const EdgeInsets.symmetric(vertical: 12),
      decoration: BoxDecoration(border: first ? null : Border(top: BorderSide(color: l.line))),
      child: Row(children: [
        ic(l, i, size: 20, color: l.kind == Kind.door ? l.ink : l.primary),
        const SizedBox(width: 12),
        Text(k, style: l.b(14, FontWeight.w400, l.ink2, 1.3)),
        const Spacer(),
        Text(v, style: l.b(14, FontWeight.w700, l.ink, 1.3)),
      ]));
  return frame(l, bottom: Btn(l, 'احجز دور', icon: Ph.ticket, full: true), [
    _topBar(l, ''),
    gap(14),
    Row(children: [
      IconBox(l, Ph.stethoscope, size: 64),
      const SizedBox(width: 16),
      Expanded(
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Text('عيادة د. نور العبيدي', style: l.h(21, l.kind == Kind.door ? FontWeight.w900 : FontWeight.w700, l.ink, 1.35)),
        Text('عيادة · باطنية', style: l.b(14, FontWeight.w400, l.ink2, 1.4)),
        const SizedBox(height: 6),
        StatusDot(l, 'مفتوحة الآن · تغلق 9:00 م'),
      ])),
    ]),
    gap(18),
    Panel(l,
        padding: EdgeInsets.zero,
        child: Column(children: [
          MapBox(l),
          Padding(
              padding: const EdgeInsetsDirectional.fromSTEB(16, 12, 16, 14),
              child: Row(children: [
                Expanded(
                    child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  Text('بغداد · الكرادة', style: l.b(14.5, FontWeight.w700, l.ink, 1.4)),
                  Text('قرب ساحة كهرمانة', style: l.b(13, FontWeight.w400, l.ink2, 1.4)),
                ])),
                Btn(l, 'الاتجاهات', icon: Ph.navigationArrow, primary: false, height: 40),
              ])),
        ])),
    gap(12),
    Row(children: [
      action(Ph.phone, 'اتصال'),
      const SizedBox(width: 10),
      action(Ph.whatsappLogo, 'واتساب'),
      const SizedBox(width: 10),
      action(Ph.chatCircleDots, 'راسل الاستقبال'),
    ]),
    gap(12),
    Panel(l,
        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 4),
        child: Column(children: [
          info(Ph.clock, 'السبت – الخميس', '4:00 م – 9:00 م', first: true),
          info(Ph.calendarX, 'الجمعة', 'مغلقة'),
          info(Ph.money, 'سعر الكشف', '25,000 د.ع'),
          info(Ph.wallet, 'الدفع', 'عند الاستقبال'),
        ])),
    gap(14),
    Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
      ic(l, Ph.info, size: 17, color: l.ink3),
      const SizedBox(width: 8),
      Expanded(child: Text('الحجز يعطيك رقم دور لليوم اللي تختاره، وتتابع دورك من التطبيق.', style: l.b(12.5, FontWeight.w400, l.ink3, 1.5))),
    ]),
  ]);
}

// ---------------------------------------------------------------- 4) الحجز
Widget book(Look l) {
  Widget day(String d, String n, {bool on = false, bool off = false}) {
    final fg = on ? l.onPrimary : (off ? l.ink3 : l.ink);
    return Expanded(
        child: Container(
            height: 68,
            margin: const EdgeInsetsDirectional.only(end: 8),
            decoration: switch (l.kind) {
              Kind.door => BoxDecoration(color: on ? l.primary : null, borderRadius: BorderRadius.circular(10), border: on ? null : Border.all(color: l.line, width: 1.5)),
              Kind.abbasi => ShapeDecoration(
                  color: on ? l.primary : l.surface, shape: BeveledRectangleBorder(borderRadius: BorderRadius.circular(10), side: on ? BorderSide.none : BorderSide(color: l.line))),
              Kind.afia => BoxDecoration(
                  color: on ? l.primary : l.surface,
                  borderRadius: leaf(22),
                  boxShadow: [BoxShadow(color: on ? l.primary.withValues(alpha: .35) : l.shadow, blurRadius: 20, offset: const Offset(0, 8), spreadRadius: -10)]),
            },
            child: Column(mainAxisAlignment: MainAxisAlignment.center, children: [
              Text(d, style: l.b(11.5, FontWeight.w500, fg.withValues(alpha: on ? .9 : 1), 1.2)),
              Text(n, style: l.h(20, l.kind == Kind.door ? FontWeight.w900 : FontWeight.w700, fg, 1.25)),
            ])));
  }

  return frame(l, bottom: Btn(l, 'أكّد الحجز وخذ رقمك', icon: Ph.ticket, full: true), [
    _topBar(l, 'حجز دور'),
    gap(14),
    Row(children: [
      IconBox(l, Ph.stethoscope, size: 46),
      const SizedBox(width: 12),
      Expanded(
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Text('عيادة د. نور العبيدي', style: l.h(15.5, l.kind == Kind.door ? FontWeight.w800 : FontWeight.w700, l.ink, 1.35)),
        Text('باطنية · الكرادة · سعر الكشف 25,000 د.ع', style: l.b(12.5, FontWeight.w400, l.ink2, 1.4)),
      ])),
    ]),
    gap(20),
    _label(l, 'اليوم'),
    Row(children: [day('اليوم', '12', on: true), day('الأحد', '13'), day('الاثنين', '14'), day('الثلاثاء', '15'), day('الأربعاء', '16'), day('الجمعة', '18', off: true)]),
    gap(20),
    Field(l, 'الاسم الكامل', value: 'علي حسين الربيعي'),
    gap(14),
    Row(crossAxisAlignment: CrossAxisAlignment.end, children: [
      Expanded(child: Field(l, 'العمر', value: '34')),
      const SizedBox(width: 14),
      Expanded(flex: 2, child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [if (l.kind != Kind.afia) _label(l, 'الجنس'), Seg(l, const ['ذكر', 'أنثى'])])),
    ]),
    gap(14),
    Field(l, 'رقم الهاتف', hint: '07XX XXX XXXX', icon: Ph.phone),
    gap(14),
    Field(l, 'سبب الزيارة', hint: 'مثال: ألم بالمعدة من يومين', lines: 2),
    gap(14),
    Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
      ic(l, Ph.info, size: 17, color: l.ink3),
      const SizedBox(width: 8),
      Expanded(child: Text('رقم دورك يطلع بعد التأكيد. الدفع عند الاستقبال.', style: l.b(12.5, FontWeight.w400, l.ink3, 1.4))),
    ]),
  ]);
}

// ---------------------------------------------------------------- 5) حجوزاتي
Widget bookings(Look l) {
  Widget no(String n, bool live) {
    final fill = live ? (l.kind == Kind.door ? l.accent : l.primary) : l.surface2;
    final fg = live ? (l.kind == Kind.door ? l.onAccent : l.onPrimary) : l.ink2;
    final t = Text(n, style: l.h(l.kind == Kind.door ? 28 : 21, l.kind == Kind.door ? FontWeight.w900 : FontWeight.w700, fg, 1.15));
    return switch (l.kind) {
      Kind.door => Container(
          width: 76,
          color: fill,
          child: Column(mainAxisAlignment: MainAxisAlignment.center, children: [Text('الدور', style: l.b(11, FontWeight.w600, fg, 1.2)), t])),
      Kind.abbasi => Star(size: 58, color: fill, child: t),
      Kind.afia => Container(
          width: 56,
          height: 56,
          alignment: Alignment.center,
          decoration: BoxDecoration(borderRadius: leaf(26), color: live ? l.tint : l.surface2),
          child: Text(n, style: l.h(21, FontWeight.w800, live ? l.primary : l.ink2, 1.1))),
    };
  }

  Widget card(String n, String place, String when, String st, Color c, {bool live = false, String? cta}) {
    final text = Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
      Row(children: [
        Expanded(child: Text(place, style: l.h(15, l.kind == Kind.door ? FontWeight.w800 : FontWeight.w700, l.ink, 1.4))),
        StatusTag(l, st, c),
      ]),
      Text(when, style: l.b(13, FontWeight.w400, l.ink2, 1.5)),
      if (cta != null) ...[const SizedBox(height: 10), Align(alignment: AlignmentDirectional.centerStart, child: Btn(l, cta, icon: Ph.ticket, height: 40))],
    ]);
    return Padding(
        padding: const EdgeInsets.only(bottom: 12),
        child: l.kind == Kind.door
            ? Container(
                decoration: panelDeco(l),
                clipBehavior: Clip.antiAlias,
                child: IntrinsicHeight(child: Row(crossAxisAlignment: CrossAxisAlignment.stretch, children: [no(n, live), Expanded(child: Padding(padding: const EdgeInsets.all(14), child: text))])))
            : Panel(l, padding: const EdgeInsets.all(14), child: Row(children: [no(n, live), const SizedBox(width: 14), Expanded(child: text)])));
  }

  return frame(l, nav: 1, [
    _title(l, 'حجوزاتي'),
    gap(16),
    Seg(l, const ['القادمة', 'السابقة']),
    gap(18),
    card('14', 'عيادة د. نور العبيدي', 'اليوم · السبت 12 كانون الأول', 'حاجز', l.kind == Kind.door ? l.ink : l.primary, live: true, cta: 'تابع دورك'),
    card('7', 'مختبر دجلة للتحاليل', 'الثلاثاء 15 كانون الأول · تحليل دم', 'حاجز', l.kind == Kind.door ? l.ink : l.primary, live: true),
    gap(6),
    _label(l, 'السابقة'),
    card('5', 'عيادة د. سلام كريم', 'السبت 5 كانون الأول', 'انتهى', l.ok),
    card('21', 'عيادة د. عمر حسن', 'الاثنين 30 تشرين الثاني', 'لم يحضر', l.bad),
    card('9', 'عيادة د. هدى الجبوري', 'الأربعاء 18 تشرين الثاني', 'ملغى', l.ink3),
  ]);
}

// ---------------------------------------------------------------- 6) حسابي
Widget account(Look l) {
  Widget row(IconFn i, String t, {String? sub, String? value, Widget? trailing, Color? color, bool first = false}) {
    final c = color ?? (l.kind == Kind.door ? l.ink : l.primary);
    final lead = switch (l.kind) {
      Kind.door => ic(l, i, size: 22, color: c),
      Kind.abbasi => ic(l, i, size: 24, color: c),
      Kind.afia => Container(width: 38, height: 38, decoration: BoxDecoration(color: color == null ? l.tint : c.withValues(alpha: .12), borderRadius: leaf(17)), child: Center(child: ic(l, i, size: 19, color: c))),
    };
    return Container(
        constraints: const BoxConstraints(minHeight: 56),
        decoration: BoxDecoration(border: first ? null : Border(top: BorderSide(color: l.line))),
        padding: const EdgeInsets.symmetric(vertical: 9),
        child: Row(children: [
          lead,
          const SizedBox(width: 14),
          Expanded(
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Text(t, style: l.b(15, FontWeight.w600, color ?? l.ink, 1.35)),
            if (sub != null) Text(sub, style: l.b(12.5, FontWeight.w400, l.ink3, 1.35)),
          ])),
          if (value != null) Padding(padding: const EdgeInsetsDirectional.only(end: 8), child: Text(value, style: l.b(14, FontWeight.w400, l.ink3, 1.3))),
          trailing ?? ic(l, Ph.caretLeft, size: 16, color: l.ink3, style: IconStyle.bold),
        ]));
  }

  Widget group(List<Widget> rows) => Padding(padding: const EdgeInsets.only(bottom: 14), child: Panel(l, padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 2), child: Column(children: rows)));
  return frame(l, nav: 3, [
    _title(l, 'حسابي'),
    gap(14),
    Panel(l,
        child: Row(children: [
          switch (l.kind) {
            Kind.door => Container(width: 58, height: 58, alignment: Alignment.center, decoration: BoxDecoration(color: l.accent, borderRadius: BorderRadius.circular(12)), child: Text('ع', style: l.h(24, FontWeight.w900, l.onAccent, 1.1))),
            Kind.abbasi => Star(size: 62, color: l.primary, child: Text('ع', style: l.h(22, FontWeight.w700, l.onPrimary, 1.3))),
            Kind.afia => Container(width: 58, height: 58, alignment: Alignment.center, decoration: BoxDecoration(color: l.tint, borderRadius: leaf(27)), child: Text('ع', style: l.h(24, FontWeight.w800, l.primary, 1.1))),
          },
          const SizedBox(width: 14),
          Expanded(
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Text('علي حسين الربيعي', style: l.h(17, l.kind == Kind.door ? FontWeight.w800 : FontWeight.w700, l.ink, 1.4)),
            Text('بغداد · 34 سنة', style: l.b(13, FontWeight.w400, l.ink2, 1.4)),
          ])),
          ic(l, Ph.pencilSimple, size: 20, color: l.ink3),
        ])),
    gap(14),
    group([
      row(Ph.heartbeat, 'معلوماتي الصحية', sub: 'أمراض مزمنة، حساسية، أدوية دائمة', first: true),
      row(Ph.eye, 'من فتح ملفي', sub: 'سجلّ كل من اطّلع ومتى'),
    ]),
    group([
      row(Ph.globe, 'اللغة', value: 'العربية', first: true),
      row(Ph.moon, 'المظهر', value: 'تلقائي'),
      row(Ph.bell, 'الإشعارات', trailing: Toggle(l)),
    ]),
    group([
      row(Ph.question, 'المساعدة', first: true),
      row(Ph.shieldCheck, 'الخصوصية'),
      row(Ph.trash, 'حذف الحساب وبياناتي', color: l.bad),
    ]),
    Center(child: Text('Clinic IQ · كلينك آي كيو', style: l.b(12.5, FontWeight.w500, l.ink3, 1.4))),
    Center(child: Text('© GOOGA', textDirection: TextDirection.ltr, style: l.b(12, FontWeight.w400, l.ink3, 1.4))),
  ]);
}

final screens = <String, Widget Function(Look)>{'home': home, 'places': placesList, 'place': placePage, 'book': book, 'bookings': bookings, 'account': account};
