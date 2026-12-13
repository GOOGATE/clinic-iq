// أشكال Clinic IQ: النجمة الثمانية، القوس المدبَّب، وصل الدور المثقوب.
import 'dart:math' as math;

import 'package:flutter/widgets.dart';

Path star8(Offset c, double r, [double rot = 0]) {
  final p = Path();
  for (var i = 0; i < 16; i++) {
    final a = rot + i * math.pi / 8, rr = i.isEven ? r : r * .7654;
    final o = c + Offset(math.cos(a), math.sin(a)) * rr;
    i == 0 ? p.moveTo(o.dx, o.dy) : p.lineTo(o.dx, o.dy);
  }
  return p..close();
}

class StarBorder8 extends OutlinedBorder {
  const StarBorder8({super.side});
  @override
  Path getOuterPath(Rect rect, {TextDirection? textDirection}) => star8(rect.center, rect.shortestSide / 2);
  @override
  Path getInnerPath(Rect rect, {TextDirection? textDirection}) => getOuterPath(rect);
  @override
  void paint(Canvas canvas, Rect rect, {TextDirection? textDirection}) {}
  @override
  StarBorder8 copyWith({BorderSide? side}) => StarBorder8(side: side ?? this.side);
  @override
  ShapeBorder scale(double t) => this;
}

/// قوس مدبَّب فوق مستطيل.
class ArchBorder extends OutlinedBorder {
  const ArchBorder({super.side});
  @override
  Path getOuterPath(Rect r, {TextDirection? textDirection}) => Path()
    ..moveTo(r.left, r.bottom)
    ..lineTo(r.left, r.top + r.height * .46)
    ..cubicTo(r.left, r.top + r.height * .14, r.left + r.width * .30, r.top + r.height * .08, r.center.dx, r.top)
    ..cubicTo(r.left + r.width * .70, r.top + r.height * .08, r.right, r.top + r.height * .14, r.right, r.top + r.height * .46)
    ..lineTo(r.right, r.bottom)
    ..close();
  @override
  Path getInnerPath(Rect rect, {TextDirection? textDirection}) => getOuterPath(rect);
  @override
  void paint(Canvas canvas, Rect rect, {TextDirection? textDirection}) {}
  @override
  ArchBorder copyWith({BorderSide? side}) => ArchBorder(side: side ?? this.side);
  @override
  ShapeBorder scale(double t) => this;
}

/// وصل مثقوب الجانبين عند [notchY].
class TicketBorder extends OutlinedBorder {
  const TicketBorder(this.notchY, {this.radius = 22, this.notch = 11, super.side});
  final double notchY, radius, notch;
  @override
  Path getOuterPath(Rect r, {TextDirection? textDirection}) => Path.combine(
      PathOperation.difference,
      Path()..addRRect(RRect.fromRectAndRadius(r, Radius.circular(radius))),
      Path()
        ..addOval(Rect.fromCircle(center: Offset(r.left, r.top + notchY), radius: notch))
        ..addOval(Rect.fromCircle(center: Offset(r.right, r.top + notchY), radius: notch)));
  @override
  Path getInnerPath(Rect rect, {TextDirection? textDirection}) => getOuterPath(rect);
  @override
  void paint(Canvas canvas, Rect rect, {TextDirection? textDirection}) {}
  @override
  TicketBorder copyWith({BorderSide? side}) => TicketBorder(notchY, radius: radius, notch: notch, side: side ?? this.side);
  @override
  ShapeBorder scale(double t) => this;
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
