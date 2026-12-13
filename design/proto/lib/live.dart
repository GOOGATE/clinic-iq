// الخلفية الحيّة — خاصّة بـClinic IQ: «الدور» موجٌ يمشي عليه ضوء (الدور يتقدّم)، «عبّاسي» شبكة نجوم يمرّ عليها مصباح.
// تتحرّك بهدوء، تتبع التمرير، وكل لمسة تُطلق حلقة ضوء. في النمط الخفيف تقف ولا تُعاد رسمها.
import 'dart:math' as math;

import 'package:flutter/scheduler.dart';
import 'package:flutter/widgets.dart';

import 'look.dart';
import 'shapes.dart';

class LiveController extends ChangeNotifier {
  double time = 0, scroll = 0;
  final ripples = <(Offset, double)>[];

  void poke(Offset at) => ripples.add((at, time));
  void tick(double t) {
    time = t;
    ripples.removeWhere((r) => t - r.$2 > 2.2);
    notifyListeners();
  }
}

class LiveBg extends StatefulWidget {
  const LiveBg(this.live, {super.key});
  final LiveController live;
  @override
  State<LiveBg> createState() => _LiveBgState();
}

class _LiveBgState extends State<LiveBg> with SingleTickerProviderStateMixin {
  late final Ticker _ticker = createTicker((d) => widget.live.tick(d.inMicroseconds / 1e6));

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    final lite = LookScope.of(context).lite;
    if (lite && _ticker.isActive) _ticker.stop();
    if (!lite && !_ticker.isActive) _ticker.start();
  }

  @override
  void dispose() {
    _ticker.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => RepaintBoundary(child: CustomPaint(painter: _Painter(LookScope.of(context), widget.live), child: const SizedBox.expand()));
}

class _Painter extends CustomPainter {
  _Painter(this.l, this.live) : super(repaint: live);
  final Look l;
  final LiveController live;

  @override
  void paint(Canvas canvas, Size s) {
    final t = live.time, r = Offset.zero & s;
    canvas.drawRect(r, Paint()..shader = LinearGradient(begin: Alignment.topCenter, end: Alignment.bottomCenter, colors: [l[C.bg1], l[C.bg2]]).createShader(r));
    // ثلاث هالات لون تتجوّل ببطء: هي ما يلتقطه الزجاج ويضبّبه
    void orb(Color c, double a, double fx, double fy, double ph, double rad, double cx, double cy) {
      final o = Offset(s.width * (cx + .22 * math.sin(t * fx + ph)), s.height * (cy + .10 * math.cos(t * fy + ph * 1.7)) - live.scroll * .12);
      canvas.drawCircle(o, rad, Paint()..shader = RadialGradient(colors: [c.withValues(alpha: a), c.withValues(alpha: 0)]).createShader(Rect.fromCircle(center: o, radius: rad)));
    }

    final k = l.dark ? .62 : 1.0;
    orb(l[C.orb1], .50 * k, .21, .17, 0, 250, .78, .16);
    orb(l[C.orb2], .42 * k, .16, .23, 2.1, 300, .14, .46);
    orb(l[C.orb3], .38 * k, .19, .13, 4.2, 280, .82, .84);
    l.kind == Kind.door ? _waves(canvas, s, t) : _lattice(canvas, s, t);
    // حلقات اللمس
    for (final (at, t0) in live.ripples) {
      final p = ((t - t0) / 2.2).clamp(0.0, 1.0), e = Motion.out.transform(p);
      canvas.drawCircle(
          at,
          24 + 240 * e,
          Paint()
            ..style = PaintingStyle.stroke
            ..strokeWidth = 2 + 10 * (1 - e)
            ..color = l.accent.withValues(alpha: .42 * (1 - p)));
    }
  }

  // «الدور»: ثلاثة أمواج، وعلى الأوسط نقطة ضوء تتقدّم — الدور يمشي.
  void _waves(Canvas canvas, Size s, double t) {
    for (var i = 0; i < 3; i++) {
      final y0 = s.height * (.24 + .27 * i) - live.scroll * (.18 + .06 * i), amp = 26.0 + 10 * i, f = .011 - .002 * i, sp = .55 + .2 * i;
      double y(double x) => y0 + amp * math.sin(x * f + t * sp + i * 1.9) + 9 * math.sin(x * f * 2.7 - t * sp * .7);
      final p = Path()..moveTo(-10, y(-10));
      for (var x = 0.0; x <= s.width + 10; x += 8) {
        p.lineTo(x, y(x));
      }
      canvas.drawPath(
          p,
          Paint()
            ..style = PaintingStyle.stroke
            ..strokeWidth = i == 1 ? 2.2 : 1.4
            ..color = (i == 1 ? l.accent : l.ink).withValues(alpha: i == 1 ? .55 : (l.dark ? .16 : .12)));
      if (i == 1) {
        final x = (t * 46) % (s.width + 80) - 40, o = Offset(x, y(x));
        canvas.drawCircle(o, 22, Paint()..shader = RadialGradient(colors: [l.accent.withValues(alpha: .55), l.accent.withValues(alpha: 0)]).createShader(Rect.fromCircle(center: o, radius: 22)));
        canvas.drawCircle(o, 4.5, Paint()..color = l.accent);
      }
    }
  }

  // «عبّاسي»: شبكة نجوم ثمانية؛ مصباح يتجوّل فيضيء ما حوله، وحلقة اللمس تضيء ما تمرّ عليه.
  void _lattice(Canvas canvas, Size s, double t) {
    const cell = 52.0;
    final lamp = Offset(s.width * (.5 + .38 * math.sin(t * .31)), s.height * (.42 + .30 * math.cos(t * .23)));
    final dy = -(live.scroll * .2) % cell;
    final base = l.ink.withValues(alpha: l.dark ? .075 : .05);
    for (var y = dy - cell; y < s.height + cell; y += cell) {
      for (var x = cell / 2; x < s.width + cell; x += cell) {
        final o = Offset(x, y);
        var glow = math.max(0.0, 1 - (o - lamp).distance / 210);
        for (final (at, t0) in live.ripples) {
          final rad = 24 + 240 * Motion.out.transform(((t - t0) / 2.2).clamp(0.0, 1.0));
          glow = math.max(glow, (1 - ((o - at).distance - rad).abs() / 46).clamp(0.0, 1.0) * (1 - (t - t0) / 2.2));
        }
        canvas.drawPath(
            star8(o, cell * .34 * (1 + .10 * glow), t * .05),
            Paint()
              ..style = PaintingStyle.stroke
              ..strokeWidth = 1 + .7 * glow
              ..color = Color.lerp(base, l.primary.withValues(alpha: .42), glow)!);
        canvas.drawPath(star8(o + const Offset(cell / 2, cell / 2), cell * .10, math.pi / 8), Paint()..color = base.withValues(alpha: base.a * .9));
      }
    }
  }

  @override
  bool shouldRepaint(_Painter o) => o.l.t != l.t || o.l.kind != l.kind;
}
