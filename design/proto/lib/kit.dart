// عُدّة المكوّنات (الجولة 4): كلّها زجاج، وكلّ ما يُضغط يستجيب. الشكل يتبع [Look.kind]:
// «الدور» — وصل مثقوب، زوايا 14–22، فواصل منقّطة، شريط ملتصق بخطّ كهرماني ينزلق.
// «عبّاسي» — نجمة ثمانية، قوس مدبَّب، زوايا مقطوعة، شريط عائم داكن بنجمة تنزلق.
import 'dart:math' as math;

import 'package:flutter/widgets.dart';

import 'glass.dart';
import 'icons.g.dart';
import 'look.dart';
import 'motion.dart';
import 'shapes.dart';

Look lk(BuildContext c) => LookScope.of(c);

Widget ic(Look l, Ico f, {double size = 22, Color? color, IconStyle? style}) {
  final st = style ?? l.icons, c = color ?? l.ink;
  Widget g(int cp, String fam, Color c) => SizedBox.square(
      dimension: size,
      child: Text(String.fromCharCode(cp),
          textDirection: TextDirection.ltr, style: TextStyle(fontFamily: 'packages/phosphor_flutter/Phosphor$fam', fontSize: size, color: c, height: 1, inherit: false)));
  return switch (st) {
    IconStyle.regular => g(f.cp, 'Regular', c),
    IconStyle.bold => g(f.cp, 'Bold', c),
    IconStyle.fill => g(f.cp, 'Fill', c),
    IconStyle.duotone => Stack(children: [g(f.duo2, 'Duotone', c.withValues(alpha: .24)), g(f.duo, 'Duotone', c)]),
  };
}

ShapeBorder cardShape(Look l, [double? r]) =>
    RoundedRectangleBorder(borderRadius: BorderRadius.circular(r ?? (l.kind == Kind.door ? 18 : 24)));

ShapeBorder ctlShape(Look l, {double door = 14, double abbasi = 12}) => l.kind == Kind.door
    ? RoundedRectangleBorder(borderRadius: BorderRadius.circular(door))
    : BeveledRectangleBorder(borderRadius: BorderRadius.circular(abbasi));

// ------------------------------------------------------------------ البطاقة
class Surface extends StatelessWidget {
  const Surface({super.key, required this.child, this.padding = const EdgeInsets.all(16), this.onTap, this.r, this.blur = false});
  final Widget child;
  final EdgeInsetsGeometry padding;
  final VoidCallback? onTap;
  final double? r;
  final bool blur;
  @override
  Widget build(BuildContext context) {
    final shape = cardShape(lk(context), r);
    final g = Glass(shape: shape, blur: blur, padding: padding, child: child);
    return onTap == null ? g : Press(onTap: onTap, shape: shape, scale: .975, child: g);
  }
}

// ------------------------------------------------------------------ الزرّ
class Btn extends StatelessWidget {
  const Btn(this.label, {super.key, this.icon, this.primary = true, this.height = 56, this.full = false, this.onTap, this.busy = false});
  final String label;
  final Ico? icon;
  final bool primary, full, busy;
  final double height;
  final VoidCallback? onTap;
  @override
  Widget build(BuildContext context) {
    final l = lk(context), shape = ctlShape(l), fg = primary ? l.onPrimary : (l.kind == Kind.door ? l.ink : l.primary);
    return Press(
      onTap: busy ? null : onTap,
      shape: shape,
      child: Glass(
        shape: shape,
        fill: primary ? l.primary : null,
        thin: !primary,
        shadow: primary,
        child: SizedBox(
          height: height,
          child: Padding(
            padding: const EdgeInsets.symmetric(horizontal: 20),
            child: Row(mainAxisAlignment: MainAxisAlignment.center, mainAxisSize: full ? MainAxisSize.max : MainAxisSize.min, children: [
              if (busy) Spinner(color: fg, size: 20) else if (icon != null) ic(l, icon!, size: 20, color: fg),
              if (busy || icon != null) const SizedBox(width: 10),
              Text(label, style: l.h(height < 50 ? 14 : 16, l.kind == Kind.door ? FontWeight.w800 : FontWeight.w700, fg, 1.2)),
            ]),
          ),
        ),
      ),
    );
  }
}

class Spinner extends StatefulWidget {
  const Spinner({super.key, required this.color, this.size = 22});
  final Color color;
  final double size;
  @override
  State<Spinner> createState() => _SpinnerState();
}

class _SpinnerState extends State<Spinner> with SingleTickerProviderStateMixin {
  late final _c = AnimationController(vsync: this, duration: const Duration(milliseconds: 800))..repeat();
  @override
  void dispose() {
    _c.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => RotationTransition(turns: _c, child: CustomPaint(size: Size.square(widget.size), painter: _Arc(widget.color)));
}

class _Arc extends CustomPainter {
  _Arc(this.color);
  final Color color;
  @override
  void paint(Canvas canvas, Size s) => canvas.drawArc(
      (Offset.zero & s).deflate(2),
      0,
      math.pi * 1.4,
      false,
      Paint()
        ..style = PaintingStyle.stroke
        ..strokeWidth = 2.6
        ..strokeCap = StrokeCap.round
        ..color = color);
  @override
  bool shouldRepaint(_Arc o) => o.color != color;
}

class IconBtn extends StatelessWidget {
  const IconBtn(this.icon, {super.key, this.onTap, this.badge = false});
  final Ico icon;
  final VoidCallback? onTap;
  final bool badge;
  @override
  Widget build(BuildContext context) {
    final l = lk(context), shape = ctlShape(l, door: 13);
    return Press(
        onTap: onTap,
        shape: shape,
        scale: .92,
        child: Glass(
            shape: shape,
            child: SizedBox.square(
                dimension: 44,
                child: Stack(alignment: Alignment.center, children: [
                  ic(l, icon, size: 20),
                  if (badge) PositionedDirectional(top: 11, end: 12, child: Container(width: 8, height: 8, decoration: BoxDecoration(color: l.accent, shape: BoxShape.circle))),
                ]))));
  }
}

// ------------------------------------------------------------------ الشريحة والتبديل
class Pick extends StatelessWidget {
  const Pick(this.label, {super.key, this.on = false, this.onTap});
  final String label;
  final bool on;
  final VoidCallback? onTap;
  @override
  Widget build(BuildContext context) {
    final l = lk(context), shape = ctlShape(l, door: 10, abbasi: 8);
    return Press(
        onTap: onTap,
        shape: shape,
        scale: .94,
        child: Glass(
            shape: shape,
            thin: !on,
            shadow: false,
            fill: on ? l.primary : null,
            padding: const EdgeInsets.symmetric(horizontal: 15, vertical: 9),
            child: Text(label, style: l.b(13.5, on ? FontWeight.w700 : FontWeight.w500, on ? l.onPrimary : l.ink2, 1.3))));
  }
}

/// تبديل بعدسة تنزلق بنبضة. «الدور»: خطّ كهرماني تحت الكلمة؛ «عبّاسي»: بلاطة مقطوعة الزوايا.
class Seg extends StatelessWidget {
  const Seg(this.items, {super.key, required this.index, this.onChanged});
  final List<String> items;
  final int index;
  final ValueChanged<int>? onChanged;
  @override
  Widget build(BuildContext context) {
    final l = lk(context), n = items.length;
    final lens = AnimatedAlign(
        duration: const Duration(milliseconds: 420),
        curve: Motion.spring,
        alignment: AlignmentDirectional(n == 1 ? 0 : -1 + 2 * index / (n - 1), l.kind == Kind.door ? 1 : 0),
        child: FractionallySizedBox(
            widthFactor: 1 / n,
            child: l.kind == Kind.door
                ? Align(alignment: Alignment.bottomCenter, child: Container(height: 4, width: 44, decoration: BoxDecoration(color: l.accent, borderRadius: BorderRadius.circular(2))))
                : Padding(padding: const EdgeInsets.all(4), child: Glass(shape: ctlShape(l, abbasi: 9), fill: l.primary, child: const SizedBox.expand()))));
    final labels = Row(children: [
      for (final (i, t) in items.indexed)
        Expanded(
            child: Press(
                onTap: () => onChanged?.call(i),
                scale: .95,
                child: SizedBox(
                    height: 48,
                    child: Center(
                        child: AnimatedDefaultTextStyle(
                            duration: const Duration(milliseconds: 220),
                            style: l.kind == Kind.door
                                ? l.h(16, FontWeight.w800, i == index ? l.ink : l.ink3, 1.2)
                                : l.b(14.5, i == index ? FontWeight.w700 : FontWeight.w500, i == index ? l.onPrimary : l.ink2, 1.2),
                            child: Text(t)))))),
    ]);
    return Glass(shape: ctlShape(l, door: 14, abbasi: 12), thin: true, shadow: false, child: SizedBox(height: 48, child: Stack(children: [Positioned.fill(child: lens), labels])));
  }
}

// ------------------------------------------------------------------ الحقل والبحث
class Field extends StatelessWidget {
  const Field(this.label, {super.key, this.value, this.hint, this.lines = 1, this.icon});
  final String label;
  final String? value, hint;
  final int lines;
  final Ico? icon;
  @override
  Widget build(BuildContext context) {
    final l = lk(context);
    final text = Row(crossAxisAlignment: lines > 1 ? CrossAxisAlignment.start : CrossAxisAlignment.center, children: [
      Expanded(child: Text(value ?? hint ?? '', style: l.b(16, value != null ? FontWeight.w500 : FontWeight.w400, value != null ? l.ink : l.ink3, 1.5))),
      if (icon != null) ic(l, icon!, size: 20, color: l.ink3),
    ]);
    final box = Glass(
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(l.kind == Kind.door ? 14 : 16)),
        shadow: false,
        padding: EdgeInsetsDirectional.fromSTEB(16, l.kind == Kind.door ? 9 : 14, 16, l.kind == Kind.door ? 10 : 14),
        child: ConstrainedBox(
            constraints: BoxConstraints(minHeight: lines > 1 ? 24.0 * lines + 18 : 0),
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, mainAxisSize: MainAxisSize.min, children: [
              if (l.kind == Kind.door) Text(label, style: l.b(11.5, FontWeight.w800, l.ink3, 1.35)),
              text,
            ])));
    if (l.kind == Kind.door) return box;
    return Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text(label, style: l.b(13, FontWeight.w500, l.ink2, 1.3)), const SizedBox(height: 6), box]);
  }
}

class Search extends StatelessWidget {
  const Search({super.key});
  @override
  Widget build(BuildContext context) {
    final l = lk(context), shape = RoundedRectangleBorder(borderRadius: BorderRadius.circular(l.kind == Kind.door ? 14 : 18));
    return Press(
        shape: shape,
        scale: .98,
        child: Glass(
            shape: shape,
            padding: const EdgeInsets.symmetric(horizontal: 16),
            child: SizedBox(
                height: 54,
                child: Row(children: [
                  ic(l, Ph.magnifyingGlass, size: 20, color: l.kind == Kind.door ? l.ink : l.primary),
                  const SizedBox(width: 10),
                  Expanded(child: Text('ابحث عن طبيب، تخصّص أو مختبر', style: l.b(15, FontWeight.w400, l.ink3, 1.3))),
                ]))));
  }
}

// ------------------------------------------------------------------ صغار
class IconBox extends StatelessWidget {
  const IconBox(this.icon, {super.key, this.size = 52});
  final Ico icon;
  final double size;
  @override
  Widget build(BuildContext context) {
    final l = lk(context), arch = l.kind == Kind.abbasi;
    final fg = arch ? l.primary : (l.dark ? l.accent : l.ink);
    return ClipPath(
        clipper: ShapeBorderClipper(shape: arch ? const ArchBorder() : RoundedRectangleBorder(borderRadius: BorderRadius.circular(size * .24))),
        child: Container(width: size, height: arch ? size * 1.12 : size, color: l.tint, alignment: Alignment(0, arch ? .3 : 0), child: ic(l, icon, size: size * .46, color: fg)));
  }
}

class StatusDot extends StatelessWidget {
  const StatusDot(this.text, {super.key, this.color});
  final String text;
  final Color? color;
  @override
  Widget build(BuildContext context) {
    final l = lk(context), c = color ?? l.ok;
    return Row(mainAxisSize: MainAxisSize.min, children: [
      Transform.rotate(angle: l.kind == Kind.abbasi ? math.pi / 4 : 0, child: Container(width: 8, height: 8, color: c)),
      const SizedBox(width: 7),
      Text(text, style: l.b(12.5, FontWeight.w600, c, 1.3)),
    ]);
  }
}

class StatusTag extends StatelessWidget {
  const StatusTag(this.text, this.color, {super.key});
  final String text;
  final Color color;
  @override
  Widget build(BuildContext context) {
    final l = lk(context);
    return Container(
        padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
        decoration: ShapeDecoration(color: color.withValues(alpha: .14), shape: ctlShape(l, door: 7, abbasi: 6)),
        child: Text(text, style: l.b(12, FontWeight.w700, color, 1.3)));
  }
}

class Toggle extends StatelessWidget {
  const Toggle({super.key, required this.on});
  final bool on;
  @override
  Widget build(BuildContext context) {
    final l = lk(context), door = l.kind == Kind.door;
    return AnimatedContainer(
        duration: const Duration(milliseconds: 220),
        width: 50,
        height: 30,
        padding: const EdgeInsets.all(3),
        decoration: BoxDecoration(color: on ? l.primary : l.ink.withValues(alpha: .18), borderRadius: BorderRadius.circular(door ? 9 : 15)),
        child: AnimatedAlign(
            duration: const Duration(milliseconds: 320),
            curve: Motion.spring,
            alignment: on ? AlignmentDirectional.centerEnd : AlignmentDirectional.centerStart,
            child: Container(width: 24, decoration: BoxDecoration(color: on ? l.onPrimary : const Color(0xFFFFFFFF), borderRadius: BorderRadius.circular(door ? 6 : 12)))));
  }
}

/// مراحل الحجز: حاجز ← وصل ← عند الطبيب ← انتهى.
class Steps extends StatelessWidget {
  const Steps({super.key, this.current = 0, this.onFill = false});
  final int current;

  /// فوق تعبئة ملوّنة (وصل الدور الكهرماني): الألوان من حبر التعبئة.
  final bool onFill;
  static const labels = ['حاجز', 'وصل', 'عند الطبيب', 'انتهى'];
  @override
  Widget build(BuildContext context) {
    final l = lk(context), on = onFill ? l.onAccent : l.primary, off = (onFill ? l.onAccent : l.ink).withValues(alpha: .22), ink = onFill ? l.onAccent : l.ink;
    Widget mark(bool a) => AnimatedContainer(
        duration: const Duration(milliseconds: 360),
        curve: Motion.spring,
        width: a ? 12 : 9,
        height: a ? 12 : 9,
        transform: l.kind == Kind.abbasi ? (Matrix4.identity()..rotateZ(math.pi / 4)) : null,
        transformAlignment: Alignment.center,
        decoration: BoxDecoration(color: a ? on : off, borderRadius: BorderRadius.circular(l.kind == Kind.door ? 3 : 0)));
    return Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
      for (final (i, t) in labels.indexed)
        Expanded(
            child: Column(children: [
          SizedBox(
              height: 16,
              child: Row(children: [
                Expanded(child: AnimatedContainer(duration: const Duration(milliseconds: 360), height: 2, color: i == 0 ? const Color(0x00000000) : (i <= current ? on : off))),
                mark(i <= current),
                Expanded(
                    child: AnimatedContainer(duration: const Duration(milliseconds: 360), height: 2, color: i == labels.length - 1 ? const Color(0x00000000) : (i < current ? on : off))),
              ])),
          const SizedBox(height: 6),
          Text(t, style: l.b(11.5, i <= current ? FontWeight.w700 : FontWeight.w400, ink.withValues(alpha: i <= current ? 1 : .6), 1.2)),
        ])),
    ]);
  }
}

// ------------------------------------------------------------------ بطاقة الدور — بطلة الرئيسية، حيّة
class QueueHero extends StatelessWidget {
  const QueueHero({super.key, required this.ahead, required this.now, this.onTap});
  final int ahead, now;
  final VoidCallback? onTap;

  String get _aheadText => switch (ahead) { 0 => 'دورك الآن — تفضّل', 1 => 'أمامك مراجع واحد', 2 => 'أمامك مراجعان', _ => 'أمامك $ahead مراجعين' };

  @override
  Widget build(BuildContext context) => lk(context).kind == Kind.door ? _door(lk(context)) : _abbasi(lk(context));

  // وصل زجاجي كهرماني مثقوب الجانبين؛ الرقم 108 والعدّاد يتبدّل حيّاً
  Widget _door(Look l) {
    final fg = l.onAccent, shape = const TicketBorder(172);
    return Press(
      onTap: onTap,
      shape: shape,
      scale: .98,
      child: Glass(
        shape: shape,
        blur: true,
        fill: l.accent.withValues(alpha: .90),
        child: Column(children: [
          SizedBox(
            height: 172,
            child: Padding(
              padding: const EdgeInsetsDirectional.fromSTEB(24, 16, 24, 4),
              child: Row(crossAxisAlignment: CrossAxisAlignment.end, children: [
                Column(crossAxisAlignment: CrossAxisAlignment.start, mainAxisAlignment: MainAxisAlignment.end, children: [
                  Text('رقم دورك', style: l.b(14, FontWeight.w700, fg, 1.2)),
                  Text('14', style: l.h(108, FontWeight.w900, fg, 1.05)),
                ]),
                const Spacer(),
                Padding(
                  padding: const EdgeInsets.only(bottom: 18),
                  child: Column(crossAxisAlignment: CrossAxisAlignment.end, mainAxisSize: MainAxisSize.min, children: [
                    Text(ahead == 0 ? 'دورك' : 'أمامك', style: l.b(13, FontWeight.w600, fg, 1.2)),
                    Roll(ahead == 0 ? 'الآن' : '$ahead', l.h(ahead == 0 ? 32 : 46, FontWeight.w900, fg, 1.15)),
                    Text(ahead == 0 ? 'تفضّل' : 'مراجعين', style: l.b(13, FontWeight.w600, fg, 1.2)),
                  ]),
                ),
              ]),
            ),
          ),
          Padding(padding: const EdgeInsets.symmetric(horizontal: 18), child: CustomPaint(painter: Dashes(fg.withValues(alpha: .55)), child: const SizedBox(height: 1.5, width: double.infinity))),
          Padding(
            padding: const EdgeInsetsDirectional.fromSTEB(24, 12, 16, 12),
            child: Row(children: [
              Expanded(
                  child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Text('عيادة د. نور العبيدي', style: l.h(16, FontWeight.w800, fg, 1.3)),
                Text('باطنية · الكرادة', style: l.b(13, FontWeight.w500, fg.withValues(alpha: .78), 1.4)),
              ])),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 7),
                decoration: BoxDecoration(color: fg, borderRadius: BorderRadius.circular(10)),
                child: Row(mainAxisSize: MainAxisSize.min, children: [
                  Text('عند الطبيب الآن', style: l.b(12, FontWeight.w600, l.accent, 1.2)),
                  const SizedBox(width: 10),
                  Roll('$now', l.h(20, FontWeight.w900, l.accent, 1.15)),
                ]),
              ),
            ]),
          ),
          Padding(padding: const EdgeInsetsDirectional.fromSTEB(14, 2, 14, 14), child: Steps(current: ahead == 0 ? 2 : 0, onFill: true)),
        ]),
      ),
    );
  }

  // بطاقة زجاجية، الرقم داخل نجمة ثمانية
  Widget _abbasi(Look l) {
    final shape = cardShape(l, 28);
    return Press(
      onTap: onTap,
      shape: shape,
      scale: .98,
      child: Glass(
        shape: shape,
        blur: true,
        padding: const EdgeInsets.all(18),
        child: Column(children: [
          Row(children: [
            SizedBox.square(
                dimension: 108,
                child: Glass(
                    shape: const StarBorder8(),
                    fill: l.primary,
                    child: Center(
                        child: Column(mainAxisSize: MainAxisSize.min, children: [
                      Text('دورك', style: l.b(11, FontWeight.w500, l.onPrimary.withValues(alpha: .85), 1.1)),
                      Text('14', style: l.h(34, FontWeight.w700, l.onPrimary, 1.15)),
                    ])))),
            const SizedBox(width: 16),
            Expanded(
                child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Roll(_aheadText, l.h(18.5, FontWeight.w700, l.ink, 1.45)),
              const SizedBox(height: 2),
              Row(children: [
                Text('عند الطبيب الآن: رقم ', style: l.b(13.5, FontWeight.w400, l.ink2, 1.5)),
                Roll('$now', l.b(13.5, FontWeight.w700, l.ink, 1.5)),
              ]),
              const SizedBox(height: 8),
              Row(children: [
                ic(l, Ph.clock, size: 17, color: l.primary),
                const SizedBox(width: 6),
                Roll(ahead == 0 ? 'الآن' : 'حوالي ${ahead * 10} دقيقة', l.b(13, FontWeight.w500, l.primary, 1.3)),
              ]),
            ])),
          ]),
          const SizedBox(height: 16),
          Steps(current: ahead == 0 ? 2 : 0),
          Padding(padding: const EdgeInsets.symmetric(vertical: 14), child: Container(height: 1, color: l.line)),
          Row(children: [
            const IconBox(Ph.stethoscope, size: 40),
            const SizedBox(width: 12),
            Expanded(
                child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Text('عيادة د. نور العبيدي', style: l.h(14, FontWeight.w700, l.ink, 1.5)),
              Text('باطنية · الكرادة', style: l.b(12.5, FontWeight.w400, l.ink2, 1.4)),
            ])),
            ic(l, Ph.caretLeft, size: 18, color: l.ink3, style: IconStyle.bold),
          ]),
        ]),
      ),
    );
  }
}

// ------------------------------------------------------------------ الخريطة (رسم بديل حتى يُختار المزوّد)
class _Map extends CustomPainter {
  _Map(this.l);
  final Look l;
  @override
  void paint(Canvas canvas, Size s) {
    canvas.drawRect(Offset.zero & s, Paint()..color = l.ink.withValues(alpha: l.dark ? .30 : .06));
    final block = Paint()..color = l[C.rim].withValues(alpha: l.dark ? .06 : .55);
    for (final r in const [(.04, .10, .20, .30), (.30, .08, .26, .22), (.62, .12, .16, .28), (.06, .56, .24, .34), (.38, .50, .18, .20), (.80, .50, .17, .40), (.36, .78, .22, .18)]) {
      canvas.drawRRect(RRect.fromRectAndRadius(Rect.fromLTWH(r.$1 * s.width, r.$2 * s.height, r.$3 * s.width, r.$4 * s.height), const Radius.circular(4)), block);
    }
    canvas.drawPath(
        Path()
          ..moveTo(-10, s.height * .95)
          ..cubicTo(s.width * .25, s.height * .55, s.width * .30, s.height * 1.05, s.width * .58, s.height * .72)
          ..cubicTo(s.width * .78, s.height * .50, s.width * .82, s.height * .20, s.width + 10, s.height * .16),
        Paint()
          ..style = PaintingStyle.stroke
          ..strokeWidth = 24
          ..color = (l.kind == Kind.door ? l[C.orb2] : l.primary).withValues(alpha: .26));
    final road = Paint()
      ..color = l[C.rim].withValues(alpha: l.dark ? .16 : .9)
      ..strokeWidth = 7
      ..strokeCap = StrokeCap.round;
    canvas.drawLine(Offset(0, s.height * .44), Offset(s.width, s.height * .40), road);
    canvas.drawLine(Offset(s.width * .58, 0), Offset(s.width * .60, s.height), road);
    canvas.drawLine(Offset(s.width * .27, 0), Offset(s.width * .33, s.height), road..strokeWidth = 4);
  }

  @override
  bool shouldRepaint(_Map o) => o.l.t != l.t;
}

class MapBox extends StatelessWidget {
  const MapBox({super.key, this.height = 150});
  final double height;
  @override
  Widget build(BuildContext context) {
    final l = lk(context);
    return SizedBox(
        height: height,
        width: double.infinity,
        child: CustomPaint(painter: _Map(l), child: Align(alignment: const Alignment(.18, -.25), child: ic(l, Ph.mapPin, size: 38, color: l.kind == Kind.door ? l.accent : l.primary, style: IconStyle.fill))));
  }
}

// ------------------------------------------------------------------ شريط التنقّل — زجاج بضباب، ومؤشّر ينزلق بنبضة
class NavBar extends StatelessWidget {
  const NavBar({super.key, required this.index, required this.onTap});
  final int index;
  final ValueChanged<int> onTap;
  static const items = <(Ico, String)>[(Ph.house, 'الرئيسية'), (Ph.calendarCheck, 'حجوزاتي'), (Ph.chatsCircle, 'الرسائل'), (Ph.user, 'حسابي')];

  @override
  Widget build(BuildContext context) {
    final l = lk(context), door = l.kind == Kind.door, n = items.length;
    final fg = door ? l.ink : l[C.barInk];
    final indicator = AnimatedAlign(
        duration: const Duration(milliseconds: 460),
        curve: Motion.spring,
        alignment: AlignmentDirectional(-1 + 2 * index / (n - 1), door ? -1 : -.55),
        child: FractionallySizedBox(
            widthFactor: 1 / n,
            child: Center(
                heightFactor: 1,
                child: door
                    ? Container(height: 3.5, width: 40, decoration: BoxDecoration(color: l.accent, borderRadius: const BorderRadius.vertical(bottom: Radius.circular(3))))
                    : SizedBox.square(dimension: 44, child: Glass(shape: const StarBorder8(), fill: l.primary, child: const SizedBox.expand())))));
    final row = Row(children: [
      for (final (i, it) in items.indexed)
        Expanded(
            child: Press(
                key: ValueKey('tab$i'),
                onTap: () => onTap(i),
                scale: .9,
                child: Column(mainAxisAlignment: MainAxisAlignment.center, children: [
                  SizedBox(
                      height: door ? 30 : 44,
                      child: Center(
                          child: ic(l, it.$1,
                              size: door ? 24 : 21,
                              color: i == index ? (door ? fg : l.onPrimary) : fg.withValues(alpha: .58),
                              style: i == index ? IconStyle.fill : (door ? IconStyle.bold : IconStyle.regular)))),
                  Text(it.$2, style: l.b(door ? 11.5 : 10.5, i == index ? FontWeight.w800 : FontWeight.w500, fg.withValues(alpha: i == index ? 1 : .62), 1.3)),
                ]))),
    ]);
    if (door) {
      // ملتصق بالحافّة بزاويتين علويتين، يعلوه خطّ كهرماني ينزلق
      return Glass(
          shape: const RoundedRectangleBorder(borderRadius: BorderRadius.vertical(top: Radius.circular(24))),
          blur: true,
          fill: l[C.bar],
          child: Padding(padding: const EdgeInsets.only(bottom: 22), child: SizedBox(height: 62, child: Stack(children: [Positioned.fill(child: indicator), row]))));
    }
    // عائم داكن، التبويب الفعّال داخل نجمة تنزلق
    return Padding(
        padding: const EdgeInsets.fromLTRB(16, 6, 16, 20),
        child: Glass(
            shape: const RoundedRectangleBorder(borderRadius: BorderRadius.all(Radius.circular(24))),
            blur: true,
            fill: l[C.bar],
            child: SizedBox(height: 72, child: Stack(children: [Positioned.fill(child: indicator), row]))));
  }
}
