// الشاشات — مبنيّة لمهمّة Clinic IQ: المحافظة ← عيادات ومختبرات ← دوري الآن. بيانات وهمية. كلّها تتمرّر وتستجيب.
import 'dart:async';
import 'dart:math' as math;

import 'package:flutter/widgets.dart';

import 'app.dart';
import 'glass.dart';
import 'icons.g.dart';
import 'kit.dart';
import 'look.dart';
import 'motion.dart';
import 'shapes.dart';

typedef Place = ({String name, String sub, String status, bool open, String? fee, Ico icon, double rate, int votes});

const clinics = <Place>[
  (name: 'عيادة د. سلام كريم', sub: 'أطفال · المنصور', status: 'مفتوحة الآن', open: true, fee: '20,000', icon: Ph.baby, rate: 4.5, votes: 412),
  (name: 'عيادة د. عمر حسن', sub: 'أسنان · الكرادة', status: 'تفتح 4:00 م', open: false, fee: '15,000', icon: Ph.tooth, rate: 3.5, votes: 86),
  (name: 'عيادة د. نور العبيدي', sub: 'باطنية · الكرادة', status: 'مفتوحة الآن', open: true, fee: '25,000', icon: Ph.stethoscope, rate: 4.8, votes: 1240),
  (name: 'عيادة د. هدى الجبوري', sub: 'نسائية · الجادرية', status: 'مفتوحة الآن', open: true, fee: '25,000', icon: Ph.heartbeat, rate: 4.0, votes: 9),
];
const labs = <Place>[
  (name: 'مختبر بابل للتحاليل', sub: 'مختبر · المنصور', status: 'مفتوح الآن', open: true, fee: null, icon: Ph.flask, rate: 4.2, votes: 230),
  (name: 'مختبر دجلة للتحاليل', sub: 'مختبر · زيونة', status: 'مفتوح الآن', open: true, fee: null, icon: Ph.flask, rate: 4.7, votes: 57),
  (name: 'مختبر النخيل', sub: 'مختبر · الكرادة', status: 'يفتح 8:00 ص', open: false, fee: null, icon: Ph.flask, rate: 3.0, votes: 14),
];

/// مواعيد اليوم كما رتّبها الاستقبال: (الساعة، الدقيقة، المدّة بالدقائق، محجوز لمراجع آخر؟)
const daySlots = <(int, int, int, bool)>[
  (16, 0, 20, true), (16, 20, 20, false), (16, 40, 20, true), (17, 0, 30, false), (17, 30, 30, false), (18, 0, 20, true),
  (18, 20, 40, false), (19, 0, 30, false), (19, 30, 30, false), (20, 0, 30, true), (20, 30, 30, false),
];
String clock(int h, int m) => '${h % 12 == 0 ? 12 : h % 12}:${m.toString().padLeft(2, '0')} ${h < 12 ? 'ص' : 'م'}';

const _side = 20.0, _top = 50.0;
const _bounce = BouncingScrollPhysics(parent: AlwaysScrollableScrollPhysics());

Widget gap(double h) => SizedBox(height: h);

void _push(BuildContext c, Widget page) => Navigator.of(c).push(glassRoute<void>(page));

Widget _title(Look l, String t) => Text(t, style: l.h(l.kind == Kind.door ? 34 : 28, l.kind == Kind.door ? FontWeight.w900 : FontWeight.w700, l.ink, 1.25));

Widget _label(Look l, String t) => Padding(padding: const EdgeInsets.only(bottom: 8), child: Text(t, style: l.b(13, FontWeight.w700, l.ink2, 1.3)));

Widget _topBar(BuildContext c, String title) {
  final l = lk(c);
  return SizedBox(
      height: 48,
      child: Row(children: [
        IconBtn(Ph.arrowRight, key: const ValueKey('back'), onTap: () => Navigator.of(c).maybePop()),
        const SizedBox(width: 14),
        Expanded(child: Text(title, style: l.h(19, l.kind == Kind.door ? FontWeight.w800 : FontWeight.w700, l.ink, 1.3))),
      ]));
}

class GovChip extends StatelessWidget {
  const GovChip({super.key});
  @override
  Widget build(BuildContext context) {
    final l = lk(context), door = l.kind == Kind.door, fg = l.ink, shape = ctlShape(l, door: 13);
    return Press(
        shape: shape,
        scale: .94,
        child: Glass(
            shape: shape,
            padding: const EdgeInsets.symmetric(horizontal: 14),
            child: SizedBox(
                height: 44,
                child: Row(mainAxisSize: MainAxisSize.min, children: [
                  ic(l, Ph.mapPin, size: 17, color: door ? fg : l.primary),
                  const SizedBox(width: 6),
                  Text('بغداد', style: l.b(14.5, FontWeight.w700, fg, 1.2)),
                  const SizedBox(width: 6),
                  ic(l, Ph.caretDown, size: 13, color: fg, style: IconStyle.bold),
                ]))));
  }
}

// ---------------------------------------------------------------- بطاقة المكان (النجوم وعدد التقييمات تحت الاسم مباشرة — المالك 2026-12-13؛ لا ترتيب بالتقييم)
class PlaceCard extends StatelessWidget {
  const PlaceCard(this.p, {super.key, this.onTap});
  final Place p;
  final VoidCallback? onTap;
  @override
  Widget build(BuildContext context) {
    final l = lk(context);
    final status = StatusDot(p.status, color: p.open ? l.ok : l.ink3);
    if (l.kind == Kind.door) {
      return Surface(
          onTap: onTap,
          padding: EdgeInsets.zero,
          child: IntrinsicHeight(
              child: Row(children: [
            Padding(padding: const EdgeInsetsDirectional.fromSTEB(12, 12, 10, 12), child: IconBox(p.icon)),
            Expanded(
                child: Padding(
                    padding: const EdgeInsetsDirectional.fromSTEB(0, 11, 7, 11),
                    child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                      Text(p.name, maxLines: 1, overflow: TextOverflow.ellipsis, style: l.h(15.5, FontWeight.w800, l.ink, 1.35)),
                      const SizedBox(height: 2),
                      RatingLine(p.rate, count: p.votes, size: 13),
                      const SizedBox(height: 3),
                      Text(p.sub, style: l.b(13, FontWeight.w400, l.ink2, 1.4)),
                      const SizedBox(height: 4),
                      status,
                    ]))),
            CustomPaint(painter: Dashes(l.ink3.withValues(alpha: .5), vertical: true), child: const SizedBox(width: 1.5, height: double.infinity)),
            SizedBox(
                width: 72,
                child: Column(mainAxisAlignment: MainAxisAlignment.center, children: [
                  Text(p.fee ?? 'تحاليل', style: l.h(p.fee == null ? 13.5 : 16.5, FontWeight.w900, l.ink, 1.2)),
                  Text(p.fee == null ? 'حسب التحليل' : 'د.ع', style: l.b(11, FontWeight.w500, l.ink3, 1.4)),
                ])),
          ])));
    }
    return Surface(
        onTap: onTap,
        r: 22,
        padding: const EdgeInsetsDirectional.fromSTEB(14, 12, 16, 12),
        child: Row(children: [
          IconBox(p.icon, size: 54),
          const SizedBox(width: 14),
          Expanded(
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Text(p.name, style: l.h(14.5, FontWeight.w700, l.ink, 1.5)),
            Text(p.sub, style: l.b(13, FontWeight.w400, l.ink2, 1.4)),
            const SizedBox(height: 7),
            Row(children: [status, const Spacer(), Text(p.fee == null ? 'حسب التحليل' : '${p.fee} د.ع', style: l.b(13, FontWeight.w700, l.primary, 1.3))]),
          ])),
        ]));
  }
}

Widget _places(BuildContext c, List<Place> items, {int from = 0}) => Column(children: [
      for (final (i, p) in items.indexed)
        Padding(padding: const EdgeInsets.only(bottom: 12), child: Stagger(from + i, child: PlaceCard(p, key: ValueKey('place$i'), onTap: () => _push(c, const PlacePage())))),
    ]);

// ---------------------------------------------------------------- 1) الرئيسية — بطاقة الدور بطلتها؛ سحب للتحديث
class Home extends StatefulWidget {
  const Home({super.key});
  @override
  State<Home> createState() => _HomeState();
}

class _HomeState extends State<Home> {
  final _ctrl = ScrollController();
  final _pull = ValueNotifier<double>(0);
  Timer? _t;

  @override
  void initState() {
    super.initState();
    _ctrl.addListener(() {
      AppScope.of(context).live.scroll = _ctrl.offset;
      _pull.value = math.max(0, -_ctrl.offset);
    });
  }

  @override
  void dispose() {
    _t?.cancel();
    _ctrl.dispose();
    _pull.dispose();
    super.dispose();
  }

  bool _onScroll(ScrollNotification n) {
    final app = AppScope.of(context);
    // أُفلت الإصبع والقائمة مسحوبة أكثر من 76: حدِّث
    if (n is ScrollUpdateNotification && n.dragDetails == null && n.metrics.pixels < -76 && !app.refreshing) {
      app.set(() => app.refreshing = true);
      _t = Timer(const Duration(milliseconds: 1500), () => app.set(() {
            app.refreshing = false;
            app.gen++;
          }));
    }
    return false;
  }

  @override
  Widget build(BuildContext context) {
    final l = lk(context), app = AppScope.of(context), door = l.kind == Kind.door;
    final list = app.seg == 0 ? clinics : labs;
    return Stack(children: [
      NotificationListener<ScrollNotification>(
        onNotification: _onScroll,
        child: ListView(controller: _ctrl, physics: _bounce, padding: const EdgeInsetsDirectional.fromSTEB(_side, _top, _side, 24), children: [
          Stagger(0, child: Row(children: [const GovChip(), const Spacer(), const IconBtn(Ph.bell, badge: true)])),
          gap(door ? 18 : 14),
          Stagger(
              1,
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Text(door ? 'صباح الخير، علي' : 'صباح الخير', style: l.b(door ? 15 : 14, FontWeight.w500, l.ink2, 1.3)),
                Text(door ? 'دورك الآن' : 'علي الربيعي', style: l.h(door ? 38 : 26, door ? FontWeight.w900 : FontWeight.w700, l.ink, door ? 1.2 : 1.45)),
              ])),
          gap(14),
          Stagger(2, child: QueueHero(ahead: app.ahead, now: app.now)),
          gap(20),
          const Stagger(3, child: Search()),
          gap(12),
          Stagger(4, child: Seg(const ['عيادات', 'مختبرات'], index: app.seg, onChanged: (i) => app.set(() => app.seg = i))),
          gap(20),
          Stagger(
              5,
              child: Row(children: [
                Text('في بغداد', style: l.h(17, door ? FontWeight.w800 : FontWeight.w700, l.ink, 1.3)),
                const Spacer(),
                Press(
                    key: const ValueKey('all'),
                    onTap: () => _push(context, const PlacesPage()),
                    scale: .92,
                    child: Padding(padding: const EdgeInsets.symmetric(vertical: 8), child: Text('عرض الكل', style: l.b(13.5, FontWeight.w700, door ? l.ink : l.primary, 1.3)))),
              ])),
          gap(6),
          AnimatedSwitcher(
              duration: const Duration(milliseconds: 260),
              child: app.refreshing
                  ? Column(key: const ValueKey('sk'), children: [for (var i = 0; i < 3; i++) Padding(padding: const EdgeInsets.only(bottom: 12), child: Skeleton(height: door ? 86 : 92, radius: door ? 18 : 22))])
                  : KeyedSubtree(key: ValueKey('l${app.seg}-${app.gen}'), child: _places(context, list, from: app.gen == 0 && app.seg == 0 ? 6 : 0))),
        ]),
      ),
      // مؤشّر السحب: ينزل مع الإصبع ويدور، ويصير دوّاراً أثناء التحديث
      Positioned(
          top: 6,
          left: 0,
          right: 0,
          child: IgnorePointer(
              child: ValueListenableBuilder(
                  valueListenable: _pull,
                  builder: (context, p, _) {
                    final v = app.refreshing ? 1.0 : (p / 76).clamp(0.0, 1.0);
                    return Opacity(
                        opacity: v,
                        child: Transform.translate(
                            offset: Offset(0, 40 * v),
                            child: Center(
                                child: Glass(
                                    shape: const RoundedRectangleBorder(borderRadius: BorderRadius.all(Radius.circular(22))),
                                    blur: true,
                                    child: SizedBox.square(
                                        dimension: 44,
                                        child: Center(
                                            child: app.refreshing
                                                ? Spinner(color: door ? l.ink : l.primary)
                                                : Transform.rotate(angle: v * math.pi * 1.5, child: ic(l, Ph.arrowClockwise, size: 20, color: door ? l.ink : l.primary))))))));
                  }))),
    ]);
  }
}

// ---------------------------------------------------------------- 2) اختيار المحافظة وقائمة الأماكن
class PlacesPage extends StatefulWidget {
  const PlacesPage({super.key});
  @override
  State<PlacesPage> createState() => _PlacesPageState();
}

class _PlacesPageState extends State<PlacesPage> {
  int gov = 0, spec = 0, seg = 0;
  @override
  Widget build(BuildContext context) {
    final l = lk(context);
    Widget strip(List<String> xs, int on, ValueChanged<int> pick) => SizedBox(
        height: 42,
        child: ListView.separated(
            scrollDirection: Axis.horizontal,
            physics: const BouncingScrollPhysics(),
            clipBehavior: Clip.none,
            itemCount: xs.length,
            separatorBuilder: (_, _) => const SizedBox(width: 8),
            itemBuilder: (_, i) => Center(child: Pick(xs[i], on: i == on, onTap: () => pick(i)))));
    final list = seg == 0 ? clinics : labs;
    return ListView(physics: _bounce, padding: const EdgeInsetsDirectional.fromSTEB(_side, _top, _side, 32), children: [
      _topBar(context, ''),
      gap(10),
      Stagger(0, child: _title(l, 'عيادات ومختبرات')),
      gap(14),
      Stagger(1, child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [_label(l, 'المحافظة'), strip(const ['بغداد', 'البصرة', 'نينوى', 'أربيل', 'النجف', 'كربلاء', 'بابل', 'السليمانية'], gov, (i) => setState(() => gov = i))])),
      gap(16),
      const Stagger(2, child: Search()),
      gap(16),
      Stagger(3, child: Seg(const ['عيادات', 'مختبرات'], index: seg, onChanged: (i) => setState(() => seg = i))),
      gap(16),
      Stagger(4, child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [_label(l, 'التخصّص'), strip(const ['الكل', 'باطنية', 'أطفال', 'أسنان', 'جلدية', 'نسائية', 'عيون'], spec, (i) => setState(() => spec = i))])),
      gap(16),
      Stagger(
          5,
          child: Row(children: [
            Text('${list.length} ${seg == 0 ? 'عيادات' : 'مختبرات'} · مرتّبة أبجدياً', style: l.b(12.5, FontWeight.w500, l.ink3, 1.3)),
            const Spacer(),
            Text('كل المناطق', style: l.b(13, FontWeight.w700, l.kind == Kind.door ? l.ink : l.primary, 1.3)),
            const SizedBox(width: 4),
            ic(l, Ph.caretDown, size: 12, color: l.kind == Kind.door ? l.ink : l.primary, style: IconStyle.bold),
          ])),
      gap(10),
      AnimatedSwitcher(duration: const Duration(milliseconds: 240), child: KeyedSubtree(key: ValueKey(seg), child: _places(context, list, from: seg == 0 ? 6 : 0))),
    ]);
  }
}

// ---------------------------------------------------------------- 3) صفحة المكان — زرّ الحجز في شريط زجاجي يطفو
class PlacePage extends StatelessWidget {
  const PlacePage({super.key});
  @override
  Widget build(BuildContext context) {
    final l = lk(context), door = l.kind == Kind.door;
    Widget action(int i, Ico icon, String t) => Expanded(
        child: Stagger(3 + i,
            child: Surface(
                onTap: () {},
                padding: EdgeInsets.zero,
                child: SizedBox(
                    height: 78,
                    child: Column(mainAxisAlignment: MainAxisAlignment.center, children: [
                      ic(l, icon, size: 24, color: door ? l.ink : l.primary),
                      const SizedBox(height: 6),
                      Text(t, style: l.b(12.5, FontWeight.w700, l.ink, 1.2)),
                    ])))));
    Widget info(Ico i, String k, String v, {bool first = false}) => Container(
        padding: const EdgeInsets.symmetric(vertical: 12),
        decoration: BoxDecoration(border: first ? null : Border(top: BorderSide(color: l.line))),
        child: Row(children: [
          ic(l, i, size: 20, color: door ? l.ink : l.primary),
          const SizedBox(width: 12),
          Text(k, style: l.b(14, FontWeight.w400, l.ink2, 1.3)),
          const Spacer(),
          Text(v, style: l.b(14, FontWeight.w700, l.ink, 1.3)),
        ]));
    return Stack(children: [
      ListView(physics: _bounce, padding: const EdgeInsetsDirectional.fromSTEB(_side, _top, _side, 130), children: [
        _topBar(context, ''),
        gap(14),
        Stagger(
            0,
            child: Row(children: [
              const IconBox(Ph.stethoscope, size: 64),
              const SizedBox(width: 16),
              Expanded(
                  child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Text('عيادة د. نور العبيدي', style: l.h(21, door ? FontWeight.w900 : FontWeight.w700, l.ink, 1.35)),
                const SizedBox(height: 3),
                const RatingLine(4.8, count: 1240, size: 16, word: true),
                const SizedBox(height: 4),
                Text('عيادة · باطنية', style: l.b(14, FontWeight.w400, l.ink2, 1.4)),
                const SizedBox(height: 6),
                const StatusDot('مفتوحة الآن · تغلق 9:00 م'),
              ])),
            ])),
        gap(18),
        Stagger(
            1,
            child: Surface(
                padding: EdgeInsets.zero,
                child: Column(children: [
                  const MapBox(),
                  Padding(
                      padding: const EdgeInsetsDirectional.fromSTEB(16, 12, 12, 12),
                      child: Row(children: [
                        Expanded(
                            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                          Text('بغداد · الكرادة', style: l.b(14.5, FontWeight.w700, l.ink, 1.4)),
                          Text('قرب ساحة كهرمانة', style: l.b(13, FontWeight.w400, l.ink2, 1.4)),
                        ])),
                        const Btn('الاتجاهات', icon: Ph.navigationArrow, primary: false, height: 42),
                      ])),
                ]))),
        gap(12),
        Row(children: [action(0, Ph.phone, 'اتصال'), const SizedBox(width: 10), action(1, Ph.whatsappLogo, 'واتساب'), const SizedBox(width: 10), action(2, Ph.chatCircleDots, 'راسل الاستقبال')]),
        gap(12),
        Stagger(
            6,
            child: Surface(
                padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 4),
                child: Column(children: [
                  info(Ph.clock, 'السبت – الخميس', '4:00 م – 9:00 م', first: true),
                  info(Ph.calendarX, 'الجمعة', 'مغلقة'),
                  info(Ph.money, 'سعر الكشف', '25,000 د.ع'),
                  info(Ph.wallet, 'الدفع', 'عند الاستقبال'),
                ]))),
        gap(14),
        Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
          ic(l, Ph.info, size: 17, color: l.ink3),
          const SizedBox(width: 8),
          Expanded(child: Text('الحجز يعطيك رقم دور لليوم اللي تختاره، وتتابع دورك من التطبيق.', style: l.b(12.5, FontWeight.w400, l.ink3, 1.5))),
        ]),
      ]),
      Positioned(left: 0, right: 0, bottom: 0, child: _bottomBar(Btn('احجز دور', key: const ValueKey('book'), icon: Ph.ticket, full: true, onTap: () => _push(context, const BookPage())))),
    ]);
  }
}

/// شريط سفلي زجاجي يطفو فوق المحتوى (ضباب)، فيه الفعل الأساسي في منطقة الإبهام.
Widget _bottomBar(Widget child) => Glass(
    shape: const RoundedRectangleBorder(borderRadius: BorderRadius.vertical(top: Radius.circular(26))),
    blur: true,
    thin: true,
    child: Padding(padding: const EdgeInsetsDirectional.fromSTEB(_side, 14, _side, 30), child: child));

// ---------------------------------------------------------------- 4) الحجز
class BookPage extends StatefulWidget {
  const BookPage({super.key});
  @override
  State<BookPage> createState() => _BookPageState();
}

class _BookPageState extends State<BookPage> {
  int gender = 0;

  @override
  Widget build(BuildContext context) {
    final l = lk(context), app = AppScope.of(context), door = l.kind == Kind.door;
    Widget day(int i, String d, String n, {bool off = false}) {
      final on = app.day == i, fg = on ? l.onPrimary : (off ? l.ink3 : l.ink), shape = ctlShape(l, door: 13, abbasi: 10);
      return Expanded(
          child: Padding(
              padding: const EdgeInsetsDirectional.only(end: 8),
              child: Press(
                  key: ValueKey('day$i'),
                  onTap: off ? null : () => app.set(() => app.day = i),
                  shape: shape,
                  scale: .92,
                  child: Glass(
                      shape: shape,
                      fill: on ? l.primary : null,
                      thin: !on,
                      shadow: on,
                      child: SizedBox(
                          height: 68,
                          child: Column(mainAxisAlignment: MainAxisAlignment.center, children: [
                            Text(d, style: l.b(11.5, FontWeight.w500, fg, 1.2)),
                            Text(n, style: l.h(20, door ? FontWeight.w900 : FontWeight.w700, fg, 1.25)),
                          ]))))));
    }

    return Stack(children: [
      ListView(physics: _bounce, padding: const EdgeInsetsDirectional.fromSTEB(_side, _top, _side, 130), children: [
        _topBar(context, 'حجز دور'),
        gap(14),
        Stagger(
            0,
            child: Row(children: [
              const IconBox(Ph.stethoscope, size: 46),
              const SizedBox(width: 12),
              Expanded(
                  child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Text('عيادة د. نور العبيدي', style: l.h(15.5, door ? FontWeight.w800 : FontWeight.w700, l.ink, 1.35)),
                Text('باطنية · الكرادة · سعر الكشف 25,000 د.ع', style: l.b(12.5, FontWeight.w400, l.ink2, 1.4)),
              ])),
            ])),
        gap(20),
        Stagger(
            1,
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              _label(l, 'اليوم'),
              Row(children: [day(0, 'اليوم', '12'), day(1, 'الأحد', '13'), day(2, 'الاثنين', '14'), day(3, 'الثلاثاء', '15'), day(4, 'الأربعاء', '16'), day(5, 'الجمعة', '18', off: true)]),
            ])),
        gap(18),
        Stagger(
            2,
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Row(children: [
                Expanded(child: _label(l, 'الوقت')),
                Padding(padding: const EdgeInsets.only(bottom: 8), child: Text('المشطوب محجوز', style: l.b(12, FontWeight.w400, l.ink3, 1.3))),
              ]),
              cardGrid([
                for (final (i, t) in daySlots.indexed) Pick(clock(t.$1, t.$2), key: ValueKey('slot$i'), on: i == app.slot, off: t.$4, block: true, onTap: () => app.set(() => app.slot = i)),
              ], 4),
            ])),
        gap(18),
        const Stagger(2, child: Field('الاسم الكامل', value: 'علي حسين الربيعي')),
        gap(12),
        Stagger(
            3,
            child: Row(crossAxisAlignment: CrossAxisAlignment.end, children: [
              const Expanded(child: Field('العمر', value: '34')),
              const SizedBox(width: 12),
              Expanded(flex: 2, child: Seg(const ['ذكر', 'أنثى'], index: gender, height: door ? 59 : 52, onChanged: (i) => setState(() => gender = i))),
            ])),
        gap(12),
        const Stagger(4, child: Field('رقم الهاتف', hint: '07XX XXX XXXX', icon: Ph.phone)),
        gap(12),
        const Stagger(5, child: Field('سبب الزيارة', hint: 'مثال: ألم بالمعدة من يومين', lines: 2)),
        gap(12),
        Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
          ic(l, Ph.info, size: 17, color: l.ink3),
          const SizedBox(width: 8),
          Expanded(child: Text('الوقت يُحجز لك وحدك. رقم دورك يطلع بعد التأكيد، والدفع عند الاستقبال.', style: l.b(12.5, FontWeight.w400, l.ink2, 1.4))),
        ]),
      ]),
      Positioned(
          left: 0,
          right: 0,
          bottom: 0,
          child: _bottomBar(HoldBtn('اضغط مطوّلاً لتأكيد الحجز', key: const ValueKey('confirm'), doneLabel: 'تمّ الحجز · رقمك 14', onDone: () {
            app.set(() => app.tab = 1);
            Navigator.of(context).popUntil((r) => r.isFirst);
          }))),
    ]);
  }
}

// ---------------------------------------------------------------- 5) حجوزاتي
class Bookings extends StatefulWidget {
  const Bookings({super.key});
  @override
  State<Bookings> createState() => _BookingsState();
}

class _BookingsState extends State<Bookings> {
  int seg = 0;
  @override
  Widget build(BuildContext context) {
    final l = lk(context), door = l.kind == Kind.door, app = AppScope.of(context);
    Widget no(String n, bool live) {
      final fg = live ? (door ? l.onAccent : l.onPrimary) : l.ink2;
      final t = Text(n, style: l.h(door ? 28 : 21, door ? FontWeight.w900 : FontWeight.w700, fg, 1.15));
      if (door) {
        return Container(width: 76, color: live ? l.accent : l.ink.withValues(alpha: .07), child: Column(mainAxisAlignment: MainAxisAlignment.center, children: [Text('الدور', style: l.b(11, FontWeight.w600, fg, 1.2)), t]));
      }
      return SizedBox.square(dimension: 60, child: Glass(shape: const StarBorder8(), fill: live ? l.primary : l.ink.withValues(alpha: .10), shadow: live, child: Center(child: t)));
    }

    Widget card(int i, String n, String place, String when, String st, Color c, (int, int) at, {bool live = false, String? cta, bool rate = false}) {
      final text = Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Row(children: [Expanded(child: Text(place, style: l.h(15, door ? FontWeight.w800 : FontWeight.w700, l.ink, 1.4))), StatusTag(st, c, live: live)]),
        Text(when, style: l.b(13, FontWeight.w400, l.ink2, 1.5)),
        const SizedBox(height: 4),
        BookedAt(at.$1, at.$2, label: 'الموعد'),
        if (cta != null) ...[const SizedBox(height: 10), Align(alignment: AlignmentDirectional.centerStart, child: Btn(cta, icon: Ph.ticket, height: 40, onTap: () => app.set(() => app.tab = 0)))],
        if (rate) ...[
          const SizedBox(height: 10),
          Align(
              alignment: AlignmentDirectional.centerStart,
              child: app.rated > 0
                  ? Row(mainAxisSize: MainAxisSize.min, children: [Text('قيّمتها  ', style: l.b(12.5, FontWeight.w500, l.ink2, 1.3)), Stars(value: app.rated, size: 17)])
                  : Btn('قيّم الزيارة', key: const ValueKey('rate'), icon: Ph.star, primary: false, height: 40, onTap: () => showSheet<void>(context, RateSheet(place: place)))),
        ],
      ]);
      return Padding(
          padding: const EdgeInsets.only(bottom: 12),
          child: Stagger(i,
              child: door
                  ? Surface(
                      onTap: () {},
                      padding: EdgeInsets.zero,
                      child: IntrinsicHeight(child: Row(crossAxisAlignment: CrossAxisAlignment.stretch, children: [no(n, live), Expanded(child: Padding(padding: const EdgeInsets.all(14), child: text))])))
                  : Surface(onTap: () {}, padding: const EdgeInsets.all(14), child: Row(children: [no(n, live), const SizedBox(width: 14), Expanded(child: text)]))));
    }

    final liveC = door ? l.ink : l.primary;
    return ListView(physics: _bounce, padding: const EdgeInsetsDirectional.fromSTEB(_side, _top, _side, 24), children: [
      Stagger(0, child: _title(l, 'حجوزاتي')),
      gap(16),
      Stagger(1, child: Seg(const ['القادمة', 'السابقة'], index: seg, onChanged: (i) => setState(() => seg = i))),
      gap(18),
      AnimatedSwitcher(
          duration: const Duration(milliseconds: 240),
          child: Column(
              key: ValueKey(seg),
              children: seg == 0
                  ? [
                      card(2, '14', 'عيادة د. نور العبيدي', 'اليوم · السبت 12 كانون الأول', 'حاجز', liveC, (17, 30), live: true, cta: 'تابع دورك'),
                      card(3, '7', 'مختبر دجلة للتحاليل', 'الثلاثاء 15 كانون الأول · تحليل دم', 'حاجز', liveC, (9, 0), live: true),
                    ]
                  : [
                      card(0, '5', 'عيادة د. سلام كريم', 'السبت 5 كانون الأول', 'انتهى', l.ok, (16, 5), rate: true),
                      card(1, '21', 'عيادة د. عمر حسن', 'الاثنين 30 تشرين الثاني', 'لم يحضر', l.bad, (11, 30)),
                      card(2, '9', 'عيادة د. هدى الجبوري', 'الأربعاء 18 تشرين الثاني', 'ملغى', l.ink3, (18, 45)),
                    ])),
      if (seg == 0) ...[
        gap(6),
        Stagger(4, child: _label(l, 'السابقة')),
        card(5, '5', 'عيادة د. سلام كريم', 'السبت 5 كانون الأول', 'انتهى', l.ok, (16, 5)),
        card(6, '21', 'عيادة د. عمر حسن', 'الاثنين 30 تشرين الثاني', 'لم يحضر', l.bad, (11, 30)),
      ],
    ]);
  }
}

// ---------------------------------------------------------------- الرسائل — حالة فارغة مصمَّمة
class Messages extends StatelessWidget {
  const Messages({super.key});
  @override
  Widget build(BuildContext context) {
    final l = lk(context);
    return ListView(physics: _bounce, padding: const EdgeInsetsDirectional.fromSTEB(_side, _top, _side, 24), children: [
      Stagger(0, child: _title(l, 'الرسائل')),
      gap(90),
      Stagger(1, child: Center(child: IconBox(Ph.chatsCircle, size: 84))),
      gap(18),
      Stagger(2, child: Center(child: Text('لا رسائل بعد', style: l.h(19, FontWeight.w700, l.ink, 1.3)))),
      gap(6),
      Stagger(3, child: Center(child: Text('راسل استقبال أي عيادة أو مختبر من صفحته.', style: l.b(14, FontWeight.w400, l.ink2, 1.5)))),
      gap(20),
      Stagger(4, child: Center(child: Btn('تصفّح الأماكن', icon: Ph.magnifyingGlass, primary: false, height: 46, onTap: () => _push(context, const PlacesPage())))),
    ]);
  }
}

// ---------------------------------------------------------------- 6) حسابي — المظهر يتبدّل بانتقال حيّ
class Account extends StatelessWidget {
  const Account({super.key});
  @override
  Widget build(BuildContext context) {
    final l = lk(context), app = AppScope.of(context), door = l.kind == Kind.door;
    Widget row(Ico i, String t, {String? sub, String? value, Widget? trailing, Color? color, bool first = false, VoidCallback? onTap, Key? key}) {
      final c = color ?? (door ? l.ink : l.primary);
      return Press(
          key: key,
          onTap: onTap ?? () {},
          scale: .985,
          child: Container(
              constraints: const BoxConstraints(minHeight: 56),
              decoration: BoxDecoration(border: first ? null : Border(top: BorderSide(color: l.line))),
              padding: const EdgeInsets.symmetric(vertical: 9),
              child: Row(children: [
                ic(l, i, size: door ? 22 : 24, color: c),
                const SizedBox(width: 14),
                Expanded(
                    child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  Text(t, style: l.b(15, FontWeight.w600, color ?? l.ink, 1.35)),
                  if (sub != null) Text(sub, style: l.b(12.5, FontWeight.w400, l.ink3, 1.35)),
                ])),
                if (value != null) Padding(padding: const EdgeInsetsDirectional.only(end: 8), child: Roll(value, l.b(14, FontWeight.w400, l.ink3, 1.3))),
                trailing ?? ic(l, Ph.caretLeft, size: 16, color: l.ink3, style: IconStyle.bold),
              ])));
    }

    Widget group(int i, List<Widget> rows) =>
        Padding(padding: const EdgeInsets.only(bottom: 14), child: Stagger(i, child: Surface(padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 2), child: Column(children: rows))));
    return ListView(physics: _bounce, padding: const EdgeInsetsDirectional.fromSTEB(_side, _top, _side, 24), children: [
      Stagger(0, child: _title(l, 'حسابي')),
      gap(14),
      Stagger(
          1,
          child: Surface(
              onTap: () {},
              child: Row(children: [
                SizedBox.square(
                    dimension: 60,
                    child: Glass(
                        shape: door ? const RoundedRectangleBorder(borderRadius: BorderRadius.all(Radius.circular(16))) : const StarBorder8(),
                        fill: door ? l.accent : l.primary,
                        child: Center(child: Text('ع', style: l.h(door ? 24 : 21, door ? FontWeight.w900 : FontWeight.w700, door ? l.onAccent : l.onPrimary, 1.2))))),
                const SizedBox(width: 14),
                Expanded(
                    child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  Text('علي حسين الربيعي', style: l.h(17, door ? FontWeight.w800 : FontWeight.w700, l.ink, 1.4)),
                  Text('بغداد · 34 سنة', style: l.b(13, FontWeight.w400, l.ink2, 1.4)),
                ])),
                ic(l, Ph.pencilSimple, size: 20, color: l.ink3),
              ]))),
      gap(14),
      group(2, [
        row(Ph.heartbeat, 'معلوماتي الصحية', sub: 'أمراض مزمنة، حساسية، أدوية دائمة', first: true),
        row(Ph.eye, 'من فتح ملفي', sub: 'سجلّ كل من اطّلع ومتى'),
      ]),
      group(3, [
        row(Ph.globe, 'اللغة', value: 'العربية', first: true),
        row(Ph.moon, 'المظهر', value: app.dark ? 'داكن' : 'فاتح', onTap: app.toggleDark, key: const ValueKey('theme')),
        row(Ph.bell, 'الإشعارات', trailing: Toggle(on: app.notif), onTap: () => app.set(() => app.notif = !app.notif), key: const ValueKey('notif')),
      ]),
      group(4, [
        row(Ph.headset, 'تواصل مع الدعم', sub: 'ارفع مشكلة أو اقتراح', first: true, key: const ValueKey('support'), onTap: () => _push(context, const SupportPage())),
        row(Ph.shieldCheck, 'الخصوصية'),
        row(Ph.trash, 'حذف الحساب وبياناتي', color: l.bad),
      ]),
      group(5, [
        row(Ph.calendarDots, 'معاينة: واجهة الاستقبال', sub: 'للنموذج فقط — ترتيب أوقات المواعيد', first: true, key: const ValueKey('desk'), onTap: () => _push(context, const DeskPage())),
      ]),
      Center(child: Text('Clinic IQ · كلينك آي كيو', style: l.b(12.5, FontWeight.w500, l.ink3, 1.4))),
      Center(child: Text('© GOOGA', textDirection: TextDirection.ltr, style: l.b(12, FontWeight.w400, l.ink3, 1.4))),
    ]);
  }
}

// ---------------------------------------------------------------- 7) تواصل مع الدعم — يرفع بلاغاً يصل إلى الأدمن في لوحة الويب
// الترتيب: النوع أولاً (ضغطة)، ثم الشرح، ثم بيانات التواصل وهي معبّأة من الحساب. لا بيانات طبية: البلاغ يراه الأدمن.
class SupportPage extends StatefulWidget {
  const SupportPage({super.key});
  @override
  State<SupportPage> createState() => _SupportPageState();
}

class _SupportPageState extends State<SupportPage> {
  static const kinds = ['الحجز', 'رقم الدور', 'الحساب والدخول', 'معلومات مكان', 'اقتراح', 'شيء آخر'];
  int kind = 0;
  bool busy = false, sent = false;
  Timer? _t;
  @override
  void dispose() {
    _t?.cancel();
    super.dispose();
  }

  void _send() {
    // كتابة تنتظر الخادم: الزرّ يبقى مشغولاً حتى يعود رقم البلاغ
    setState(() => busy = true);
    _t = Timer(const Duration(milliseconds: 1000), () => setState(() {
          busy = false;
          sent = true;
        }));
  }

  @override
  Widget build(BuildContext context) {
    final l = lk(context), door = l.kind == Kind.door;
    final form = ListView(key: const ValueKey('form'), physics: _bounce, padding: const EdgeInsetsDirectional.fromSTEB(_side, _top, _side, 130), children: [
      _topBar(context, 'تواصل مع الدعم'),
      gap(12),
      Stagger(0, child: Text('اختر نوع المشكلة واكتبها، وتصل إلى فريق Clinic IQ.', style: l.b(14, FontWeight.w400, l.ink2, 1.5))),
      gap(20),
      Stagger(
          1,
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            _label(l, 'نوع المشكلة'),
            cardGrid([for (final (i, k) in kinds.indexed) Pick(k, key: ValueKey('kind$i'), on: i == kind, block: true, onTap: () => setState(() => kind = i))], 3),
          ])),
      gap(20),
      const Stagger(2, child: Field('اشرح المشكلة', hint: 'اكتب ما حدث، وفي أي عيادة أو حجز.', lines: 4)),
      gap(10),
      Stagger(
          3,
          child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
            ic(l, Ph.shieldCheck, size: 17, color: l.ink2),
            const SizedBox(width: 8),
            Expanded(child: Text('لا تكتب معلومات طبية هنا. الدعم لا يطّلع على ملفك الطبي.', style: l.b(12.5, FontWeight.w400, l.ink2, 1.45))),
          ])),
      gap(20),
      Stagger(4, child: _label(l, 'للتواصل معك')),
      const Stagger(5, child: Field('الاسم', value: 'علي حسين الربيعي')),
      gap(12),
      const Stagger(6, child: Field('رقم الهاتف', value: '07XX XXX XXXX', icon: Ph.phone)),
    ]);
    final done = ListView(key: const ValueKey('done'), physics: _bounce, padding: const EdgeInsetsDirectional.fromSTEB(_side, _top, _side, 40), children: [
      _topBar(context, 'تواصل مع الدعم'),
      gap(70),
      Stagger(
          0,
          child: Center(
              child: SizedBox.square(
                  dimension: 96,
                  child: Glass(
                      shape: door ? const RoundedRectangleBorder(borderRadius: BorderRadius.all(Radius.circular(26))) : const StarBorder8(),
                      fill: door ? l.accent : l.primary,
                      child: Center(child: ic(l, Ph.check, size: 44, color: door ? l.onAccent : l.onPrimary, style: IconStyle.bold)))))),
      gap(22),
      Stagger(1, child: Center(child: Text('وصلت مشكلتك', style: l.h(24, door ? FontWeight.w900 : FontWeight.w700, l.ink, 1.3)))),
      gap(6),
      Stagger(2, child: Center(child: Text('نراجعها ونتواصل معك على رقمك.', style: l.b(14.5, FontWeight.w400, l.ink2, 1.5)))),
      gap(24),
      Stagger(
          3,
          child: Surface(
              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 4),
              child: Column(children: [
                _kv(l, 'رقم البلاغ', Text('1042', style: l.h(16, door ? FontWeight.w900 : FontWeight.w700, l.ink, 1.3)), first: true),
                _kv(l, 'النوع', Text(kinds[kind], style: l.b(14, FontWeight.w700, l.ink, 1.3))),
                _kv(l, 'الحالة', const StatusTag('قيد المراجعة', Color(0x00000000), live: true)),
              ]))),
      gap(20),
      Stagger(4, child: Center(child: Btn('رجوع إلى حسابي', key: const ValueKey('supportBack'), primary: false, height: 48, onTap: () => Navigator.of(context).maybePop()))),
    ]);
    return Stack(children: [
      AnimatedSwitcher(duration: const Duration(milliseconds: 320), switchInCurve: Motion.out, child: sent ? done : form),
      if (!sent)
        Positioned(
            left: 0,
            right: 0,
            bottom: 0,
            child: _bottomBar(Btn(busy ? 'جارٍ الإرسال…' : 'أرسل المشكلة', key: const ValueKey('send'), icon: Ph.paperPlaneTilt, full: true, busy: busy, onTap: _send))),
    ]);
  }
}

Widget _kv(Look l, String k, Widget v, {bool first = false}) => Container(
    padding: const EdgeInsets.symmetric(vertical: 13),
    decoration: BoxDecoration(border: first ? null : Border(top: BorderSide(color: l.line))),
    child: Row(children: [Text(k, style: l.b(14, FontWeight.w400, l.ink2, 1.3)), const Spacer(), v]));

// ---------------------------------------------------------------- تقييم العيادة أو المختبر — بعد زيارة منتهية فقط، تقييم واحد لكل زيارة
class RateSheet extends StatefulWidget {
  const RateSheet({super.key, required this.place});
  final String place;
  @override
  State<RateSheet> createState() => _RateSheetState();
}

class _RateSheetState extends State<RateSheet> {
  static const good = ['تعامل ممتاز', 'انتظار قصير', 'نظافة المكان', 'شرح واضح'], bad = ['انتظار طويل', 'تعامل غير جيّد', 'صعوبة الوصول', 'المكان غير نظيف'];
  int stars = 0;
  final tags = <String>{};
  bool busy = false, sent = false;
  Timer? _t;
  @override
  void dispose() {
    _t?.cancel();
    super.dispose();
  }

  void _send() {
    final app = AppScope.of(context);
    setState(() => busy = true);
    _t = Timer(const Duration(milliseconds: 900), () {
      app.set(() => app.rated = stars);
      setState(() {
        busy = false;
        sent = true;
      });
    });
  }

  @override
  Widget build(BuildContext context) {
    final l = lk(context), door = l.kind == Kind.door;
    final form = Column(key: const ValueKey('f'), mainAxisSize: MainAxisSize.min, children: [
      Text('كيف كانت زيارتك؟', style: l.h(21, door ? FontWeight.w900 : FontWeight.w700, l.ink, 1.3)),
      const SizedBox(height: 2),
      Text(widget.place, style: l.b(14, FontWeight.w400, l.ink2, 1.4)),
      const SizedBox(height: 18),
      Stars(
          value: stars,
          onChanged: (v) => setState(() {
                if ((v >= 4) != (stars >= 4)) tags.clear(); // الوسوم تتبع النجوم: ما أعجبك / ما لم يعجبك
                stars = v;
              })),
      AnimatedSize(
          duration: const Duration(milliseconds: 320),
          curve: Motion.out,
          alignment: Alignment.topCenter,
          child: stars == 0
              ? const SizedBox(width: double.infinity)
              : Padding(
                  padding: const EdgeInsets.only(top: 18),
                  child: Column(children: [
                    cardGrid([
                      for (final (i, t) in (stars >= 4 ? good : bad).indexed)
                        Pick(t, key: ValueKey('tag$i'), on: tags.contains(t), block: true, onTap: () => setState(() => tags.contains(t) ? tags.remove(t) : tags.add(t))),
                    ], 2),
                    const SizedBox(height: 14),
                    const Field('ملاحظة (اختياري)', hint: 'لا تكتب معلومات طبية.', lines: 2),
                  ]))),
      const SizedBox(height: 18),
      Opacity(opacity: stars == 0 ? .45 : 1, child: Btn(busy ? 'جارٍ الإرسال…' : 'أرسل التقييم', key: const ValueKey('sendRate'), full: true, busy: busy, onTap: stars == 0 ? null : _send)),
    ]);
    final done = Column(key: const ValueKey('d'), mainAxisSize: MainAxisSize.min, children: [
      const SizedBox(height: 6),
      Stars(value: stars, size: 34),
      const SizedBox(height: 14),
      Text('شكراً، وصل تقييمك', style: l.h(21, door ? FontWeight.w900 : FontWeight.w700, l.ink, 1.3)),
      const SizedBox(height: 4),
      Text('تقييمك يساعد المراجعين الآخرين.', style: l.b(14, FontWeight.w400, l.ink2, 1.5)),
      const SizedBox(height: 20),
      Btn('تمّ', key: const ValueKey('rateDone'), full: true, primary: false, height: 50, onTap: () => Navigator.of(context).maybePop()),
    ]);
    return Glass(
        shape: const RoundedRectangleBorder(borderRadius: BorderRadius.vertical(top: Radius.circular(30))),
        blur: true,
        fill: l[C.glass].withValues(alpha: l.dark ? .86 : .90),
        child: Padding(
            padding: const EdgeInsetsDirectional.fromSTEB(_side, 10, _side, 34),
            child: Column(mainAxisSize: MainAxisSize.min, children: [
              Container(width: 40, height: 5, decoration: BoxDecoration(color: l.ink.withValues(alpha: .2), borderRadius: BorderRadius.circular(3))),
              const SizedBox(height: 18),
              AnimatedSize(
                  duration: const Duration(milliseconds: 320),
                  curve: Motion.out,
                  alignment: Alignment.bottomCenter,
                  child: AnimatedSwitcher(duration: const Duration(milliseconds: 260), child: sent ? done : form)),
            ])));
  }
}

// ---------------------------------------------------------------- واجهة الاستقبال: ترتيب أوقات المواعيد
// الاستقبال يضع كل موعد ومدّته، يكرّره أسبوعياً، ويلغيه. الموعد المحجوز لمراجع لا يُحجز لغيره (يفرضه الخادم).
typedef DeskSlot = ({int h, int m, int min, String? who, bool cancelled, bool weekly});

class DeskPage extends StatefulWidget {
  const DeskPage({super.key});
  @override
  State<DeskPage> createState() => _DeskPageState();
}

class _DeskPageState extends State<DeskPage> {
  static const names = ['حسين كاظم', 'زهراء محمد', 'مصطفى جواد', 'رقية سعد'];
  int day = 0;
  late final slots = <DeskSlot>[
    for (final (i, t) in daySlots.indexed) (h: t.$1, m: t.$2, min: t.$3, who: t.$4 ? names[i % names.length] : (i == 4 ? 'علي الربيعي' : null), cancelled: false, weekly: i.isEven),
  ];

  @override
  Widget build(BuildContext context) {
    final l = lk(context), door = l.kind == Kind.door;
    final booked = slots.where((s) => s.who != null && !s.cancelled).length, open = slots.where((s) => s.who == null && !s.cancelled).length;
    Widget dayChip(int i, String d, String n) {
      final on = day == i, shape = ctlShape(l, door: 13, abbasi: 10);
      return Expanded(
          child: Padding(
              padding: const EdgeInsetsDirectional.only(end: 8),
              child: Press(
                  onTap: () => setState(() => day = i),
                  shape: shape,
                  scale: .92,
                  child: Glass(
                      shape: shape,
                      fill: on ? l.primary : null,
                      thin: !on,
                      shadow: on,
                      child: SizedBox(
                          height: 60,
                          child: Column(mainAxisAlignment: MainAxisAlignment.center, children: [
                            Text(d, style: l.b(11, FontWeight.w500, on ? l.onPrimary : l.ink, 1.2)),
                            Text(n, style: l.h(18, door ? FontWeight.w900 : FontWeight.w700, on ? l.onPrimary : l.ink, 1.25)),
                          ]))))));
    }

    Widget rowOf(int i, DeskSlot s) {
      final dim = s.cancelled;
      return Container(
          padding: const EdgeInsets.symmetric(vertical: 11),
          decoration: BoxDecoration(border: i == 0 ? null : Border(top: BorderSide(color: l.line))),
          child: Opacity(
              opacity: dim ? .5 : 1,
              child: Row(children: [
                SizedBox(
                    width: 78,
                    child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                      Text(clock(s.h, s.m), style: l.h(15.5, door ? FontWeight.w800 : FontWeight.w700, l.ink, 1.3).copyWith(decoration: dim ? TextDecoration.lineThrough : null)),
                      Row(mainAxisSize: MainAxisSize.min, children: [
                        Text('${s.min} دقيقة', style: l.b(12, FontWeight.w500, l.ink3, 1.3)),
                        if (s.weekly) ...[const SizedBox(width: 5), ic(l, Ph.repeat, size: 13, color: l.ink3, style: IconStyle.bold)],
                      ]),
                    ])),
                Expanded(
                    child: s.cancelled
                        ? Text('ملغى', style: l.b(13.5, FontWeight.w700, l.bad, 1.3))
                        : s.who != null
                            ? Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                                Text(s.who!, style: l.b(14.5, FontWeight.w700, l.ink, 1.3)),
                                Text('محجوز', style: l.b(12, FontWeight.w500, door ? l.ink2 : l.primary, 1.3)),
                              ])
                            : const StatusDot('متاح')),
                Press(
                    key: ValueKey('cancel$i'),
                    onTap: () => setState(() => slots[i] = (h: s.h, m: s.m, min: s.min, who: s.who, cancelled: !s.cancelled, weekly: s.weekly)),
                    scale: .88,
                    child: SizedBox.square(dimension: 44, child: Center(child: ic(l, s.cancelled ? Ph.arrowCounterClockwise : Ph.x, size: 19, color: s.cancelled ? l.ink2 : l.bad, style: IconStyle.bold)))),
              ])));
    }

    return Stack(children: [
      ListView(physics: _bounce, padding: const EdgeInsetsDirectional.fromSTEB(_side, _top, _side, 130), children: [
        _topBar(context, 'مواعيد العيادة'),
        gap(10),
        Stagger(0, child: Text('عيادة د. نور العبيدي · واجهة الاستقبال', style: l.b(14, FontWeight.w400, l.ink2, 1.5))),
        gap(16),
        Stagger(1, child: Row(children: [dayChip(0, 'اليوم', '12'), dayChip(1, 'الأحد', '13'), dayChip(2, 'الاثنين', '14'), dayChip(3, 'الثلاثاء', '15'), dayChip(4, 'الأربعاء', '16'), dayChip(5, 'الخميس', '17')])),
        gap(16),
        Stagger(
            2,
            child: Row(children: [
              Roll('${slots.length} موعداً', l.b(13, FontWeight.w700, l.ink, 1.3)),
              Text('  ·  ', style: l.b(13, FontWeight.w400, l.ink3, 1.3)),
              Roll('$booked محجوزة', l.b(13, FontWeight.w500, l.ink2, 1.3)),
              Text('  ·  ', style: l.b(13, FontWeight.w400, l.ink3, 1.3)),
              Roll('$open متاحة', l.b(13, FontWeight.w500, l.ok, 1.3)),
            ])),
        gap(10),
        Stagger(3, child: Surface(padding: const EdgeInsetsDirectional.fromSTEB(16, 2, 4, 2), child: Column(children: [for (final (i, s) in slots.indexed) rowOf(i, s)]))),
      ]),
      Positioned(
          left: 0,
          right: 0,
          bottom: 0,
          child: _bottomBar(Btn('أضف موعداً', key: const ValueKey('addSlot'), icon: Ph.plus, full: true, onTap: () async {
            final s = await showSheet<DeskSlot>(context, const SlotSheet());
            if (s != null) setState(() => slots.add(s));
          }))),
    ]);
  }
}

/// ورقة «موعد جديد»: الوقت، المدّة التي يحتاجها الموعد، والتكرار الأسبوعي بأيامه.
class SlotSheet extends StatefulWidget {
  const SlotSheet({super.key});
  @override
  State<SlotSheet> createState() => _SlotSheetState();
}

class _SlotSheetState extends State<SlotSheet> {
  static const mins = [10, 15, 20, 30, 45, 60], days = ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'];
  int h = 21, m = 0, dur = 2;
  bool weekly = false;
  final on = <int>{0};

  void _shift(int by) => setState(() {
        final t = (h * 60 + m + by).clamp(6 * 60, 23 * 60 + 50);
        h = t ~/ 60;
        m = t % 60;
      });

  @override
  Widget build(BuildContext context) {
    final l = lk(context), door = l.kind == Kind.door;
    Widget lbl(String t) => Align(alignment: AlignmentDirectional.centerStart, child: _label(l, t));
    return Glass(
        shape: const RoundedRectangleBorder(borderRadius: BorderRadius.vertical(top: Radius.circular(30))),
        blur: true,
        fill: l[C.glass].withValues(alpha: l.dark ? .86 : .90),
        child: Padding(
            padding: const EdgeInsetsDirectional.fromSTEB(_side, 10, _side, 34),
            child: Column(mainAxisSize: MainAxisSize.min, children: [
              Container(width: 40, height: 5, decoration: BoxDecoration(color: l.ink.withValues(alpha: .2), borderRadius: BorderRadius.circular(3))),
              const SizedBox(height: 16),
              Text('موعد جديد', style: l.h(21, door ? FontWeight.w900 : FontWeight.w700, l.ink, 1.3)),
              const SizedBox(height: 16),
              lbl('الوقت'),
              Row(children: [
                IconBtn(Ph.minus, key: const ValueKey('tMinus'), onTap: () => _shift(-10)),
                Expanded(child: Center(child: Roll(clock(h, m), l.h(30, door ? FontWeight.w900 : FontWeight.w700, l.ink, 1.2)))),
                IconBtn(Ph.plus, key: const ValueKey('tPlus'), onTap: () => _shift(10)),
              ]),
              const SizedBox(height: 16),
              lbl('كم يحتاج هذا الموعد؟'),
              cardGrid([for (final (i, v) in mins.indexed) Pick('$v دقيقة', key: ValueKey('dur$i'), on: i == dur, block: true, onTap: () => setState(() => dur = i))], 3),
              const SizedBox(height: 14),
              Press(
                  key: const ValueKey('weekly'),
                  onTap: () => setState(() => weekly = !weekly),
                  scale: .985,
                  child: Row(children: [
                    ic(l, Ph.repeat, size: 21, color: door ? l.ink : l.primary),
                    const SizedBox(width: 12),
                    Expanded(child: Text('كرّره كل أسبوع', style: l.b(15, FontWeight.w600, l.ink, 1.35))),
                    Toggle(on: weekly),
                  ])),
              AnimatedSize(
                  duration: const Duration(milliseconds: 300),
                  curve: Motion.out,
                  alignment: Alignment.topCenter,
                  child: !weekly
                      ? const SizedBox(width: double.infinity)
                      : Padding(
                          padding: const EdgeInsets.only(top: 12),
                          // الأيام بأسمائها في شبكة 4 + 3: بطاقات متساوية، والاسم لا يخرج من بطاقته
                          child: cardGrid([
                            for (final (i, d) in days.indexed) Pick(d, key: ValueKey('wd$i'), on: on.contains(i), block: true, onTap: () => setState(() => on.contains(i) ? on.remove(i) : on.add(i))),
                          ], 4))),
              const SizedBox(height: 18),
              Btn('أضف الموعد', key: const ValueKey('saveSlot'), full: true, onTap: () => Navigator.of(context).pop<DeskSlot>((h: h, m: m, min: mins[dur], who: null, cancelled: false, weekly: weekly))),
            ])));
  }
}
