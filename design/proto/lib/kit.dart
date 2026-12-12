// عُدّة المكوّنات: كل مكوّن يأخذ شكله من [Look.kind] — الخلفية، البطاقة، الزرّ، الشريحة، الحقل، شريط التنقّل، بطاقة الدور.
import 'dart:math' as math;

import 'package:flutter/widgets.dart';
import 'icons.g.dart';

import 'look.dart';

Widget ic(Look l, IconFn f, {double size = 22, Color? color, IconStyle? style}) {
  final st = style ?? l.icons, c = color ?? l.ink;
  Widget g(int cp, String fam, Color c) => SizedBox.square(
      dimension: size,
      child: Text(String.fromCharCode(cp),
          textDirection: TextDirection.ltr, style: TextStyle(fontFamily: 'packages/phosphor_flutter/Phosphor$fam', fontSize: size, color: c, height: 1, inherit: false)));
  return switch (st) {
    IconStyle.regular => g(f.cp, 'Regular', c),
    IconStyle.bold => g(f.cp, 'Bold', c),
    IconStyle.fill => g(f.cp, 'Fill', c),
    // طبقتان: الجسم بشفافية خفيفة ثم الخطّ
    IconStyle.duotone => Stack(children: [g(f.duo2, 'Duotone', c.withValues(alpha: .22)), g(f.duo, 'Duotone', c)]),
  };
}

// ------------------------------------------------------------------ أشكال
/// النجمة الثمانية (مربّعان متقاطعان).
Path star8(Offset c, double r, [double rot = 0]) {
  final p = Path();
  for (var i = 0; i < 16; i++) {
    final a = rot + i * math.pi / 8, rr = i.isEven ? r : r * .7654;
    final o = c + Offset(math.cos(a), math.sin(a)) * rr;
    i == 0 ? p.moveTo(o.dx, o.dy) : p.lineTo(o.dx, o.dy);
  }
  return p..close();
}

class _StarPainter extends CustomPainter {
  _StarPainter(this.color);
  final Color color;
  @override
  void paint(Canvas canvas, Size s) => canvas.drawPath(star8(s.center(Offset.zero), s.shortestSide / 2), Paint()..color = color);
  @override
  bool shouldRepaint(_StarPainter o) => o.color != color;
}

class Star extends StatelessWidget {
  const Star({super.key, required this.size, required this.color, this.child});
  final double size;
  final Color color;
  final Widget? child;
  @override
  Widget build(BuildContext context) =>
      CustomPaint(painter: _StarPainter(color), child: SizedBox.square(dimension: size, child: Center(child: child)));
}

/// شبكة نجوم خطّية تخفت نحو الأسفل.
class Lattice extends CustomPainter {
  Lattice(this.color, {this.cell = 46, this.fade = true});
  final Color color;
  final double cell;
  final bool fade;
  @override
  void paint(Canvas canvas, Size s) {
    for (var y = cell / 2, row = 0; y < s.height + cell; y += cell, row++) {
      final a = fade ? (1 - y / s.height).clamp(0.0, 1.0) : 1.0;
      final p = Paint()
        ..style = PaintingStyle.stroke
        ..strokeWidth = 1
        ..color = color.withValues(alpha: color.a * a);
      for (var x = cell / 2; x < s.width + cell; x += cell) {
        canvas.drawPath(star8(Offset(x, y), cell * .36), p);
        canvas.drawPath(star8(Offset(x + cell / 2, y + cell / 2), cell * .12, math.pi / 8), p);
      }
    }
  }

  @override
  bool shouldRepaint(Lattice o) => o.color != color;
}

/// قوس مدبَّب (للصور الرمزية في الاتجاه العبّاسي).
class Arch extends CustomClipper<Path> {
  @override
  Path getClip(Size s) => Path()
    ..moveTo(0, s.height)
    ..lineTo(0, s.height * .46)
    ..cubicTo(0, s.height * .14, s.width * .30, s.height * .08, s.width / 2, 0)
    ..cubicTo(s.width * .70, s.height * .08, s.width, s.height * .14, s.width, s.height * .46)
    ..lineTo(s.width, s.height)
    ..close();
  @override
  bool shouldReclip(Arch o) => false;
}

/// وصل مثقوب الجانبين عند [notchY].
class Ticket extends CustomClipper<Path> {
  Ticket(this.notchY, {this.radius = 16, this.notch = 11});
  final double notchY, radius, notch;
  @override
  Path getClip(Size s) => Path.combine(
      PathOperation.difference,
      Path()..addRRect(RRect.fromRectAndRadius(Offset.zero & s, Radius.circular(radius))),
      Path()
        ..addOval(Rect.fromCircle(center: Offset(0, notchY), radius: notch))
        ..addOval(Rect.fromCircle(center: Offset(s.width, notchY), radius: notch)));
  @override
  bool shouldReclip(Ticket o) => o.notchY != notchY;
}

class Dashes extends CustomPainter {
  Dashes(this.color, {this.vertical = false});
  final Color color;
  final bool vertical;
  @override
  void paint(Canvas canvas, Size s) {
    final p = Paint()
      ..color = color
      ..strokeWidth = 1.5;
    final len = vertical ? s.height : s.width;
    for (var d = 0.0; d < len; d += 9) {
      canvas.drawLine(vertical ? Offset(0, d) : Offset(d, 0), vertical ? Offset(0, math.min(d + 5, len)) : Offset(math.min(d + 5, len), 0), p);
    }
  }

  @override
  bool shouldRepaint(Dashes o) => o.color != color;
}

class _Ring extends CustomPainter {
  _Ring(this.track, this.color, this.value);
  final Color track, color;
  final double value;
  @override
  void paint(Canvas canvas, Size s) {
    final r = Offset.zero & s, p = Paint()
      ..style = PaintingStyle.stroke
      ..strokeWidth = 9
      ..strokeCap = StrokeCap.round;
    canvas.drawArc(r.deflate(5), 0, math.pi * 2, false, p..color = track);
    canvas.drawArc(r.deflate(5), -math.pi / 2, math.pi * 2 * value, false, p..color = color);
  }

  @override
  bool shouldRepaint(_Ring o) => o.value != value || o.color != color;
}

// ------------------------------------------------------------------ الخلفية
class Backdrop extends StatelessWidget {
  const Backdrop(this.l, {super.key});
  final Look l;
  @override
  Widget build(BuildContext context) => switch (l.kind) {
        Kind.door => ColoredBox(color: l.bg, child: const SizedBox.expand()),
        Kind.abbasi => ColoredBox(
            color: l.bg,
            child: Align(
                alignment: Alignment.topCenter,
                child: CustomPaint(painter: Lattice(l.ink.withValues(alpha: l.dark ? .07 : .06)), child: const SizedBox(height: 420, width: double.infinity)))),
        Kind.afia => ColoredBox(
            color: l.bg,
            child: Stack(children: [
              PositionedDirectional(top: -150, end: -130, child: _glow(l.tint, 440)),
              PositionedDirectional(top: 380, start: -200, child: _glow(l.tint.withValues(alpha: .7), 460)),
            ])),
      };

  static Widget _glow(Color c, double d) => Container(
      width: d, height: d, decoration: BoxDecoration(shape: BoxShape.circle, gradient: RadialGradient(colors: [c, c.withValues(alpha: 0)], stops: const [.25, 1])));
}

// ------------------------------------------------------------------ البطاقة
/// «الورقة»: زاويتان متقابلتان كبيرتان وزاويتان صغيرتان — شكل اتجاه عافية.
BorderRadiusGeometry leaf(double r) =>
    BorderRadiusDirectional.only(topStart: Radius.circular(r), bottomEnd: Radius.circular(r), topEnd: Radius.circular(r * .36), bottomStart: Radius.circular(r * .36));

BoxDecoration panelDeco(Look l, {Color? color, double? r}) => switch (l.kind) {
      Kind.door => BoxDecoration(color: color ?? l.surface, borderRadius: BorderRadius.circular(r ?? 12), border: Border.all(color: l.line)),
      Kind.abbasi => BoxDecoration(
          color: color ?? l.surface,
          borderRadius: BorderRadius.circular(r ?? 22),
          border: Border.all(color: l.dark ? const Color(0x14FFFFFF) : const Color(0xCCFFFFFF)),
          boxShadow: [BoxShadow(color: l.shadow, blurRadius: 28, offset: const Offset(0, 12), spreadRadius: -14)]),
      Kind.afia => BoxDecoration(
          color: color ?? l.surface,
          borderRadius: leaf(r ?? 30),
          boxShadow: [BoxShadow(color: l.shadow, blurRadius: 44, offset: const Offset(0, 20), spreadRadius: -22)]),
    };

class Panel extends StatelessWidget {
  const Panel(this.l, {super.key, required this.child, this.padding = const EdgeInsets.all(16), this.color, this.r});
  final Look l;
  final Widget child;
  final EdgeInsetsGeometry padding;
  final Color? color;
  final double? r;
  @override
  Widget build(BuildContext context) => Container(
      decoration: panelDeco(l, color: color, r: r),
      clipBehavior: Clip.antiAlias,
      child: Padding(padding: padding, child: child));
}

ShapeBorder _shape(Look l, {BorderSide side = BorderSide.none, double? r, double leafR = 28}) => switch (l.kind) {
      Kind.door => RoundedRectangleBorder(borderRadius: BorderRadius.circular(r ?? 10), side: side),
      Kind.abbasi => BeveledRectangleBorder(borderRadius: BorderRadius.circular(r ?? 12), side: side),
      Kind.afia => RoundedRectangleBorder(borderRadius: leaf(leafR), side: side),
    };

// ------------------------------------------------------------------ الزرّ
class Btn extends StatelessWidget {
  const Btn(this.l, this.label, {super.key, this.icon, this.primary = true, this.height = 56, this.full = false});
  final Look l;
  final String label;
  final IconFn? icon;
  final bool primary, full;
  final double height;
  @override
  Widget build(BuildContext context) {
    final fg = primary ? l.onPrimary : (l.kind == Kind.door ? l.ink : l.primary);
    final outline = !primary && l.kind != Kind.afia;
    return Container(
      height: height,
      padding: const EdgeInsets.symmetric(horizontal: 20),
      decoration: ShapeDecoration(
        color: primary ? l.primary : (l.kind == Kind.afia ? l.tint : null),
        shape: _shape(l, leafR: height / 2, side: outline ? BorderSide(color: fg, width: 1.5) : BorderSide.none),
        shadows: [
          if (primary && l.kind == Kind.afia) BoxShadow(color: l.primary.withValues(alpha: .38), blurRadius: 22, offset: const Offset(0, 10), spreadRadius: -8),
          if (primary && l.kind == Kind.abbasi) BoxShadow(color: l.shadow, blurRadius: 20, offset: const Offset(0, 10), spreadRadius: -10),
        ],
      ),
      child: Row(mainAxisAlignment: MainAxisAlignment.center, mainAxisSize: full ? MainAxisSize.max : MainAxisSize.min, children: [
        if (icon != null) ...[ic(l, icon!, size: 20, color: fg), const SizedBox(width: 10)],
        Text(label, style: l.h(height < 50 ? 14 : 16, l.kind == Kind.door ? FontWeight.w800 : FontWeight.w700, fg, 1.2)),
      ]),
    );
  }
}

/// زرّ أيقونة 44 (الرجوع، الجرس).
class IconBtn extends StatelessWidget {
  const IconBtn(this.l, this.icon, {super.key, this.fg, this.fill});
  final Look l;
  final IconFn icon;
  final Color? fg, fill;
  @override
  Widget build(BuildContext context) => Container(
        width: 44,
        height: 44,
        decoration: switch (l.kind) {
          Kind.door => BoxDecoration(borderRadius: BorderRadius.circular(10), border: Border.all(color: fg ?? l.ink, width: 1.5)),
          Kind.abbasi => ShapeDecoration(
              color: fill ?? l.surface,
              shape: const BeveledRectangleBorder(borderRadius: BorderRadius.all(Radius.circular(12))),
              shadows: fill == null ? [BoxShadow(color: l.shadow, blurRadius: 16, offset: const Offset(0, 6), spreadRadius: -8)] : null),
          Kind.afia => BoxDecoration(
              color: fill ?? l.surface, borderRadius: leaf(20), boxShadow: [BoxShadow(color: l.shadow, blurRadius: 20, offset: const Offset(0, 8), spreadRadius: -8)]),
        },
        child: Center(child: ic(l, icon, size: 20, color: fg ?? l.ink)),
      );
}

// ------------------------------------------------------------------ الشريحة والتبديل
class Pick extends StatelessWidget {
  const Pick(this.l, this.label, {super.key, this.on = false, this.icon});
  final Look l;
  final String label;
  final bool on;
  final IconFn? icon;
  @override
  Widget build(BuildContext context) {
    final fg = on ? l.onPrimary : l.ink2;
    return Container(
      padding: EdgeInsets.symmetric(horizontal: l.kind == Kind.afia ? 16 : 14, vertical: 9),
      decoration: ShapeDecoration(
          color: on ? l.primary : (l.kind == Kind.door ? null : l.surface),
          shape: _shape(l, r: 8, leafR: 18, side: on || l.kind == Kind.afia ? BorderSide.none : BorderSide(color: l.line, width: l.kind == Kind.door ? 1.5 : 1))),
      child: Row(mainAxisSize: MainAxisSize.min, children: [
        if (icon != null) ...[ic(l, icon!, size: 16, color: fg), const SizedBox(width: 6)],
        Text(label, style: l.b(13.5, on ? FontWeight.w700 : FontWeight.w500, fg, 1.3)),
      ]),
    );
  }
}

class Seg extends StatelessWidget {
  const Seg(this.l, this.items, {super.key, this.index = 0});
  final Look l;
  final List<String> items;
  final int index;
  @override
  Widget build(BuildContext context) {
    if (l.kind == Kind.door) {
      return Row(children: [
        for (final (i, t) in items.indexed) ...[
          if (i > 0) const SizedBox(width: 22),
          Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.stretch, children: [
            Text(t, style: l.h(19, FontWeight.w800, i == index ? l.ink : l.ink3, 1.3)),
            const SizedBox(height: 4),
            Container(height: 4, width: 20, color: i == index ? l.accent : null),
          ].map((w) => w).toList()).intrinsic(),
        ],
      ]);
    }
    final afia = l.kind == Kind.afia;
    return Container(
      height: 48,
      padding: const EdgeInsets.all(4),
      decoration: ShapeDecoration(color: afia ? l.tint : l.surface2, shape: _shape(l, r: 10, leafR: 22)),
      child: Row(children: [
        for (final (i, t) in items.indexed)
          Expanded(
            child: Container(
              alignment: Alignment.center,
              decoration: i != index
                  ? null
                  : ShapeDecoration(
                      color: afia ? l.surface : l.primary,
                      shape: _shape(l, r: 8, leafR: 18),
                      shadows: afia ? [BoxShadow(color: l.shadow, blurRadius: 12, offset: const Offset(0, 4), spreadRadius: -4)] : null),
              child: Text(t, style: l.b(14.5, i == index ? FontWeight.w700 : FontWeight.w500, i == index ? (afia ? l.ink : l.onPrimary) : l.ink2, 1.2)),
            ),
          ),
      ]),
    );
  }
}

extension on Widget {
  Widget intrinsic() => IntrinsicWidth(child: this);
}

// ------------------------------------------------------------------ الحقل
class Field extends StatelessWidget {
  const Field(this.l, this.label, {super.key, this.value, this.hint, this.lines = 1, this.icon});
  final Look l;
  final String label;
  final String? value, hint;
  final int lines;
  final IconFn? icon;
  @override
  Widget build(BuildContext context) {
    final text = Row(crossAxisAlignment: lines > 1 ? CrossAxisAlignment.start : CrossAxisAlignment.center, children: [
      Expanded(child: Text(value ?? hint ?? '', style: l.b(16, value != null ? FontWeight.w500 : FontWeight.w400, value != null ? l.ink : l.ink3, 1.5))),
      if (icon != null) ic(l, icon!, size: 20, color: l.ink3),
    ]);
    final minH = lines > 1 ? 24.0 * lines * l.scale : 0.0;
    return switch (l.kind) {
      Kind.door => Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Text(label, style: l.b(12.5, FontWeight.w700, l.ink2, 1.3)),
          Container(
              constraints: BoxConstraints(minHeight: minH + 44),
              padding: const EdgeInsets.only(top: 8, bottom: 10),
              decoration: BoxDecoration(border: Border(bottom: BorderSide(color: value != null ? l.ink : l.ink3, width: 2))),
              child: text),
        ]),
      Kind.abbasi => Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Text(label, style: l.b(13, FontWeight.w500, l.ink2, 1.3)),
          const SizedBox(height: 6),
          Container(
              constraints: BoxConstraints(minHeight: minH + 52),
              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 13),
              decoration: BoxDecoration(color: l.surface, borderRadius: BorderRadius.circular(14), border: Border.all(color: l.line)),
              child: text),
        ]),
      Kind.afia => Container(
          constraints: BoxConstraints(minHeight: minH + 60),
          padding: const EdgeInsets.fromLTRB(20, 10, 20, 12),
          decoration: BoxDecoration(color: l.surface, borderRadius: leaf(22), boxShadow: [BoxShadow(color: l.shadow, blurRadius: 24, offset: const Offset(0, 10), spreadRadius: -14)]),
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Text(label, style: l.b(11.5, FontWeight.w700, l.primary, 1.3)),
            const SizedBox(height: 2),
            text,
          ])),
    };
  }
}

class Search extends StatelessWidget {
  const Search(this.l, {super.key});
  final Look l;
  @override
  Widget build(BuildContext context) {
    final row = Row(children: [
      ic(l, Ph.magnifyingGlass, size: 20, color: l.kind == Kind.door ? l.ink : l.primary),
      const SizedBox(width: 10),
      Expanded(child: Text('ابحث عن طبيب، تخصّص أو مختبر', style: l.b(15, FontWeight.w400, l.ink3, 1.3))),
    ]);
    return switch (l.kind) {
      Kind.door => Container(height: 52, decoration: BoxDecoration(border: Border(bottom: BorderSide(color: l.ink, width: 2))), child: row),
      Kind.abbasi => Container(height: 54, padding: const EdgeInsets.symmetric(horizontal: 16), decoration: panelDeco(l, r: 16), child: row),
      Kind.afia => Container(height: 56, padding: const EdgeInsets.symmetric(horizontal: 20), decoration: panelDeco(l, r: 26), child: row),
    };
  }
}

// ------------------------------------------------------------------ صغار
/// البلاطة التي تسبق اسم المكان: مربّع / قوس / دائرة.
class IconBox extends StatelessWidget {
  const IconBox(this.l, this.icon, {super.key, this.size = 52});
  final Look l;
  final IconFn icon;
  final double size;
  @override
  Widget build(BuildContext context) {
    final fg = l.kind == Kind.door ? (l.dark ? l.accent : l.ink) : l.primary;
    final box = Container(width: size, height: l.kind == Kind.abbasi ? size * 1.12 : size, color: l.tint, alignment: Alignment(0, l.kind == Kind.abbasi ? .3 : 0), child: ic(l, icon, size: size * .46, color: fg));
    return switch (l.kind) {
      Kind.door => ClipRRect(borderRadius: BorderRadius.circular(size * .2), child: box),
      Kind.abbasi => ClipPath(clipper: Arch(), child: box),
      Kind.afia => ClipRRect(borderRadius: leaf(size * .46), child: box),
    };
  }
}

class StatusDot extends StatelessWidget {
  const StatusDot(this.l, this.text, {super.key, this.color});
  final Look l;
  final String text;
  final Color? color;
  @override
  Widget build(BuildContext context) {
    final c = color ?? l.ok;
    return Row(mainAxisSize: MainAxisSize.min, children: [
      Container(
          width: 8,
          height: 8,
          decoration: BoxDecoration(color: c, shape: l.kind == Kind.door ? BoxShape.rectangle : BoxShape.circle),
          transform: l.kind == Kind.abbasi ? (Matrix4.identity()..rotateZ(math.pi / 4)) : null,
          transformAlignment: Alignment.center),
      const SizedBox(width: 7),
      Text(text, style: l.b(12.5, FontWeight.w600, c, 1.3)),
    ]);
  }
}

class StatusTag extends StatelessWidget {
  const StatusTag(this.l, this.text, this.color, {super.key});
  final Look l;
  final String text;
  final Color color;
  @override
  Widget build(BuildContext context) => Container(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
      decoration: ShapeDecoration(
          color: l.kind == Kind.door ? null : color.withValues(alpha: .13),
          shape: _shape(l, r: 6, leafR: 12, side: l.kind == Kind.door ? BorderSide(color: color, width: 1.5) : BorderSide.none)),
      child: Text(text, style: l.b(12, FontWeight.w700, color, 1.3)));
}

class Toggle extends StatelessWidget {
  const Toggle(this.l, {super.key});
  final Look l;
  @override
  Widget build(BuildContext context) => Container(
      width: 48,
      height: 28,
      padding: const EdgeInsets.all(3),
      alignment: AlignmentDirectional.centerEnd,
      decoration: ShapeDecoration(color: l.primary, shape: l.kind == Kind.door ? RoundedRectangleBorder(borderRadius: BorderRadius.circular(7)) : const StadiumBorder()),
      child: Container(
          width: 22,
          decoration: ShapeDecoration(color: l.onPrimary, shape: l.kind == Kind.door ? RoundedRectangleBorder(borderRadius: BorderRadius.circular(5)) : const CircleBorder())));
}

/// مراحل الحجز: حاجز ← وصل ← عند الطبيب ← انتهى.
class Steps extends StatelessWidget {
  const Steps(this.l, {super.key, this.current = 0});
  final Look l;
  final int current;
  static const labels = ['حاجز', 'وصل', 'عند الطبيب', 'انتهى'];
  @override
  Widget build(BuildContext context) {
    if (l.kind == Kind.door) {
      return Row(children: [
        for (final (i, t) in labels.indexed) ...[
          if (i > 0) const SizedBox(width: 6),
          Expanded(
              child: Container(
                  height: 34,
                  alignment: Alignment.center,
                  decoration: BoxDecoration(
                      color: i <= current ? l.accent : null, borderRadius: BorderRadius.circular(6), border: i <= current ? null : Border.all(color: l.line, width: 1.5)),
                  child: Text(t, style: l.b(12, i <= current ? FontWeight.w800 : FontWeight.w500, i <= current ? l.onAccent : l.ink3, 1.2)))),
        ],
      ]);
    }
    Widget mark(bool on) => l.kind == Kind.abbasi
        ? Transform.rotate(angle: math.pi / 4, child: Container(width: 11, height: 11, color: on ? l.primary : l.surface2))
        : Container(
            width: 14,
            height: 14,
            decoration: BoxDecoration(shape: BoxShape.circle, color: on ? l.primary : l.surface, border: Border.all(color: on ? l.tint : l.line, width: on ? 3 : 2)));
    return Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
      for (final (i, t) in labels.indexed)
        Expanded(
            child: Column(children: [
          SizedBox(
              height: 16,
              child: Row(children: [
                Expanded(child: Container(height: 2, color: i == 0 ? null : (i <= current ? l.primary : l.line))),
                mark(i <= current),
                Expanded(child: Container(height: 2, color: i == labels.length - 1 ? null : (i < current ? l.primary : l.line))),
              ])),
          const SizedBox(height: 6),
          Text(t, style: l.b(11.5, i <= current ? FontWeight.w700 : FontWeight.w400, i <= current ? l.ink : l.ink3, 1.2)),
        ])),
    ]);
  }
}

// ------------------------------------------------------------------ بطاقة الدور — بطلة الرئيسية
class QueueHero extends StatelessWidget {
  const QueueHero(this.l, {super.key});
  final Look l;
  @override
  Widget build(BuildContext context) => switch (l.kind) { Kind.door => _door(), Kind.abbasi => _abbasi(), Kind.afia => _afia() };

  Widget _door() {
    final fg = l.onAccent;
    return ClipPath(
      clipper: Ticket(176),
      child: Container(
        color: l.accent,
        child: Column(children: [
          SizedBox(
            height: 176,
            child: Padding(
              padding: const EdgeInsetsDirectional.fromSTEB(24, 18, 24, 6),
              child: Row(crossAxisAlignment: CrossAxisAlignment.end, children: [
                Column(crossAxisAlignment: CrossAxisAlignment.start, mainAxisAlignment: MainAxisAlignment.end, children: [
                  Text('رقم دورك', style: l.b(14, FontWeight.w700, fg, 1.2)),
                  Text('14', style: l.h(112, FontWeight.w900, fg, 1.05)),
                ]),
                const Spacer(),
                Padding(
                  padding: const EdgeInsets.only(bottom: 18),
                  child: Column(crossAxisAlignment: CrossAxisAlignment.end, mainAxisSize: MainAxisSize.min, children: [
                    Text('أمامك', style: l.b(13, FontWeight.w600, fg, 1.2)),
                    Text('3', style: l.h(46, FontWeight.w900, fg, 1.1)),
                    Text('مراجعين', style: l.b(13, FontWeight.w600, fg, 1.2)),
                  ]),
                ),
              ]),
            ),
          ),
          Padding(padding: const EdgeInsets.symmetric(horizontal: 18), child: CustomPaint(painter: Dashes(fg.withValues(alpha: .55)), child: const SizedBox(height: 1.5, width: double.infinity))),
          Padding(
            padding: const EdgeInsetsDirectional.fromSTEB(24, 14, 16, 16),
            child: Row(children: [
              Expanded(
                  child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Text('عيادة د. نور العبيدي', style: l.h(16, FontWeight.w800, fg, 1.3)),
                Text('باطنية · الكرادة', style: l.b(13, FontWeight.w500, fg.withValues(alpha: .78), 1.4)),
              ])),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
                decoration: BoxDecoration(color: fg, borderRadius: BorderRadius.circular(8)),
                child: Row(mainAxisSize: MainAxisSize.min, children: [
                  Text('عند الطبيب الآن', style: l.b(12, FontWeight.w600, l.accent, 1.2)),
                  const SizedBox(width: 10),
                  Text('10', style: l.h(20, FontWeight.w900, l.accent, 1.1)),
                ]),
              ),
            ]),
          ),
        ]),
      ),
    );
  }

  Widget _abbasi() => Panel(l,
      r: 26,
      padding: const EdgeInsets.all(18),
      child: Column(children: [
        Row(children: [
          Star(
              size: 104,
              color: l.primary,
              child: Column(mainAxisSize: MainAxisSize.min, children: [
                Text('دورك', style: l.b(11, FontWeight.w500, l.onPrimary.withValues(alpha: .85), 1.1)),
                Text('14', style: l.h(32, FontWeight.w700, l.onPrimary, 1.15)),
              ])),
          const SizedBox(width: 16),
          Expanded(
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Text('أمامك 3 مراجعين', style: l.h(19, FontWeight.w700, l.ink, 1.4)),
            const SizedBox(height: 2),
            Text('عند الطبيب الآن: رقم 10', style: l.b(13.5, FontWeight.w400, l.ink2, 1.5)),
            const SizedBox(height: 8),
            Row(children: [
              ic(l, Ph.clock, size: 17, color: l.primary),
              const SizedBox(width: 6),
              Text('حوالي 30 دقيقة', style: l.b(13, FontWeight.w500, l.primary, 1.3)),
            ]),
          ])),
        ]),
        const SizedBox(height: 16),
        Steps(l),
        Padding(padding: const EdgeInsets.symmetric(vertical: 14), child: Container(height: 1, color: l.line)),
        Row(children: [
          IconBox(l, Ph.stethoscope, size: 40),
          const SizedBox(width: 12),
          Expanded(
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Text('عيادة د. نور العبيدي', style: l.h(14, FontWeight.w700, l.ink, 1.5)),
            Text('باطنية · الكرادة', style: l.b(12.5, FontWeight.w400, l.ink2, 1.4)),
          ])),
          ic(l, Ph.caretLeft, size: 18, color: l.ink3, style: IconStyle.bold),
        ]),
      ]));

  Widget _afia() => Panel(l,
      r: 32,
      padding: const EdgeInsets.all(20),
      child: Column(children: [
        Row(children: [
          SizedBox.square(
              dimension: 122,
              child: CustomPaint(
                  painter: _Ring(l.tint, l.primary, .72),
                  child: Center(
                      child: Column(mainAxisSize: MainAxisSize.min, children: [
                    Text('14', style: l.h(40, FontWeight.w800, l.primary, 1.0)),
                    Text('رقم دورك', style: l.b(11, FontWeight.w400, l.ink3, 1.2)),
                  ])))),
          const SizedBox(width: 18),
          Expanded(
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Text('باقي 3 قبلك', style: l.h(23, FontWeight.w800, l.ink, 1.2)),
            const SizedBox(height: 2),
            Text('عند الطبيب الآن رقم 10', style: l.b(13.5, FontWeight.w400, l.ink2, 1.4)),
            const SizedBox(height: 10),
            Container(
                padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                decoration: BoxDecoration(color: l.tint, borderRadius: leaf(14)),
                child: Row(mainAxisSize: MainAxisSize.min, children: [
                  ic(l, Ph.clock, size: 16, color: l.primary),
                  const SizedBox(width: 6),
                  Text('حوالي 30 دقيقة', style: l.b(12.5, FontWeight.w700, l.primary, 1.2)),
                ])),
          ])),
        ]),
        const SizedBox(height: 18),
        Steps(l),
        const SizedBox(height: 16),
        Container(height: 1, color: l.line),
        const SizedBox(height: 14),
        Row(children: [
          IconBox(l, Ph.stethoscope, size: 42),
          const SizedBox(width: 12),
          Expanded(
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Text('عيادة د. نور العبيدي', style: l.h(15, FontWeight.w700, l.ink, 1.3)),
            Text('باطنية · الكرادة', style: l.b(12.5, FontWeight.w400, l.ink2, 1.3)),
          ])),
          ic(l, Ph.caretLeft, size: 18, color: l.ink3, style: IconStyle.bold),
        ]),
      ]));
}

// ------------------------------------------------------------------ الخريطة (رسم بديل حتى يُختار المزوّد)
class _Map extends CustomPainter {
  _Map(this.l);
  final Look l;
  @override
  void paint(Canvas canvas, Size s) {
    canvas.drawRect(Offset.zero & s, Paint()..color = l.surface2);
    final block = Paint()..color = l.surface.withValues(alpha: l.dark ? .35 : .55);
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
          ..color = l.primary.withValues(alpha: l.kind == Kind.door ? .12 : .2));
    final road = Paint()
      ..color = l.surface
      ..strokeWidth = 7
      ..strokeCap = StrokeCap.round;
    canvas.drawLine(Offset(0, s.height * .44), Offset(s.width, s.height * .40), road);
    canvas.drawLine(Offset(s.width * .58, 0), Offset(s.width * .60, s.height), road);
    canvas.drawLine(Offset(s.width * .27, 0), Offset(s.width * .33, s.height), road..strokeWidth = 4);
  }

  @override
  bool shouldRepaint(_Map o) => false;
}

class MapBox extends StatelessWidget {
  const MapBox(this.l, {super.key, this.height = 150});
  final Look l;
  final double height;
  @override
  Widget build(BuildContext context) => SizedBox(
      height: height,
      width: double.infinity,
      child: CustomPaint(
          painter: _Map(l),
          child: Align(
              alignment: const Alignment(.18, -.25),
              child: ic(l, Ph.mapPin, size: 38, color: l.kind == Kind.door && !l.dark ? l.ink : l.primary, style: IconStyle.fill))));
}

// ------------------------------------------------------------------ شريط التنقّل
class NavBar extends StatelessWidget {
  const NavBar(this.l, this.index, {super.key});
  final Look l;
  final int index;
  static final items = <(IconFn, String)>[
    (Ph.house, 'الرئيسية'),
    (Ph.calendarCheck, 'حجوزاتي'),
    (Ph.chatsCircle, 'الرسائل'),
    (Ph.user, 'حسابي'),
  ];
  @override
  Widget build(BuildContext context) => switch (l.kind) { Kind.door => _door(), Kind.abbasi => _abbasi(), Kind.afia => _afia() };

  // ملتصق بالحافّة، خطّ كهرماني فوق التبويب الفعّال
  Widget _door() => Container(
      decoration: BoxDecoration(color: l.surface, border: Border(top: BorderSide(color: l.line))),
      padding: const EdgeInsets.only(bottom: 22),
      child: Row(children: [
        for (final (i, it) in items.indexed)
          Expanded(
              child: Column(mainAxisSize: MainAxisSize.min, children: [
            Container(height: 3, width: 36, color: i == index ? l.accent : null),
            const SizedBox(height: 9),
            ic(l, it.$1, size: 24, color: i == index ? l.ink : l.ink3, style: i == index ? IconStyle.fill : IconStyle.bold),
            const SizedBox(height: 3),
            Text(it.$2, style: l.b(11.5, i == index ? FontWeight.w800 : FontWeight.w500, i == index ? l.ink : l.ink3, 1.3)),
          ])),
      ]));

  // عائم داكن، التبويب الفعّال داخل نجمة
  Widget _abbasi() {
    final bar = l.dark ? l.surface2 : const Color(0xFF2B1E16), fg = const Color(0xFFF3E9DF);
    return Padding(
      padding: const EdgeInsets.fromLTRB(16, 6, 16, 20),
      child: Container(
          height: 70,
          decoration: BoxDecoration(
              color: bar,
              borderRadius: BorderRadius.circular(22),
              border: l.dark ? Border.all(color: l.line) : null,
              boxShadow: [BoxShadow(color: l.shadow, blurRadius: 30, offset: const Offset(0, 14), spreadRadius: -12)]),
          child: Row(children: [
            for (final (i, it) in items.indexed)
              Expanded(
                  child: Column(mainAxisAlignment: MainAxisAlignment.center, children: [
                if (i == index)
                  Star(size: 40, color: l.primary, child: ic(l, it.$1, size: 20, color: l.onPrimary, style: IconStyle.fill))
                else
                  SizedBox(height: 40, child: Center(child: ic(l, it.$1, size: 23, color: fg.withValues(alpha: .62), style: IconStyle.regular))),
                Text(it.$2, style: l.b(10.5, i == index ? FontWeight.w700 : FontWeight.w400, fg.withValues(alpha: i == index ? 1 : .62), 1.3)),
              ])),
          ])),
    );
  }

  // ورقة بيضاء بزوايا عليا مدوّرة، التبويب الفعّال حبّة فيها الأيقونة والاسم
  Widget _afia() => Container(
      decoration: BoxDecoration(
          color: l.surface,
          borderRadius: const BorderRadius.vertical(top: Radius.circular(30)),
          boxShadow: [BoxShadow(color: l.shadow, blurRadius: 40, offset: const Offset(0, -10), spreadRadius: -18)]),
      padding: const EdgeInsets.fromLTRB(18, 12, 18, 26),
      child: Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
        for (final (i, it) in items.indexed)
          if (i == index)
            Container(
                height: 46,
                padding: const EdgeInsets.symmetric(horizontal: 18),
                decoration: BoxDecoration(color: l.tint, borderRadius: leaf(23)),
                child: Row(mainAxisSize: MainAxisSize.min, children: [
                  ic(l, it.$1, size: 22, color: l.primary, style: IconStyle.fill),
                  const SizedBox(width: 8),
                  Text(it.$2, style: l.b(13.5, FontWeight.w700, l.primary, 1.2)),
                ]))
          else
            SizedBox(width: 56, height: 46, child: Center(child: ic(l, it.$1, size: 24, color: l.ink3))),
      ]));
}
