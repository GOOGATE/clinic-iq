// الخلفية الحيّة — خاصّة بـClinic IQ، هادئة ومحترفة:
// «الدور»: طبقات حرير تنساب ببطء، لكل طبقة حافّة ضوء، وعلى إحداها خطّ كهرماني رفيع تتقدّم عليه نقطة (الدور يمشي).
// «عبّاسي»: شبكة نجوم ثمانية يمرّ فوقها مصباح بطيء.
// لا هالات لون متوهّجة، ولا أثر للّمس. تتبع التمرير. في النمط الخفيف تقف ولا يُعاد رسمها.
import 'dart:math' as math;

import 'package:flutter/scheduler.dart';
import 'package:flutter/widgets.dart';

import 'look.dart';
import 'shapes.dart';

class LiveController extends ChangeNotifier {
  double time = 0, scroll = 0;
  void tick(double t) {
    time = t;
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
    l.kind == Kind.door ? _silk(canvas, s, t) : _lattice(canvas, s, t);
  }

  // «الدور»: أربع طبقات حرير بلون واحد هادئ؛ كل طبقة تعبئة تخفت نحو الأسفل وحافّة ضوء رفيعة.
  void _silk(Canvas canvas, Size s, double t) {
    final band = l[C.orb2], edge = l[C.rim];
    for (var i = 0; i < 4; i++) {
      final y0 = s.height * (.13 + .22 * i) - live.scroll * (.08 + .035 * i);
      final amp = 30.0 + 9 * i, f = .0078 - .0011 * i, sp = .16 + .035 * i;
      double y(double x) => y0 + amp * math.sin(x * f + t * sp + i * 2.3) + 11 * math.sin(x * f * 2.6 - t * sp * .6 + i);
      final top = Path()..moveTo(-12, y(-12));
      for (var x = -4.0; x <= s.width + 12; x += 8) {
        top.lineTo(x, y(x));
      }
      final fill = Path.from(top)
        ..lineTo(s.width + 12, y0 + 330)
        ..lineTo(-12, y0 + 330)
        ..close();
      final box = Rect.fromLTWH(0, y0 - amp - 12, s.width, 330);
      canvas.drawPath(
          fill,
          Paint()
            ..shader = LinearGradient(
                begin: Alignment.topCenter,
                end: Alignment.bottomCenter,
                colors: [band.withValues(alpha: l.dark ? .20 : .15), band.withValues(alpha: l.dark ? .05 : .03), band.withValues(alpha: 0)],
                stops: const [0, .45, 1]).createShader(box));
      canvas.drawPath(
          top,
          Paint()
            ..style = PaintingStyle.stroke
            ..strokeWidth = 1.2
            ..color = edge.withValues(alpha: l.dark ? .16 : .85));
      if (i == 1) {
        // خطّ الدور: كهرماني رفيع يساير الحافّة، ونقطة تتقدّم عليه ببطء
        double ya(double x) => y(x) + 22;
        final line = Path()..moveTo(-12, ya(-12));
        for (var x = -4.0; x <= s.width + 12; x += 8) {
          line.lineTo(x, ya(x));
        }
        canvas.drawPath(
            line,
            Paint()
              ..style = PaintingStyle.stroke
              ..strokeWidth = 1.4
              ..color = l.accent.withValues(alpha: l.dark ? .55 : .7));
        final x = (t * 24) % (s.width + 60) - 30, o = Offset(x, ya(x));
        canvas.drawCircle(o, 9, Paint()..color = l.accent.withValues(alpha: .22));
        canvas.drawCircle(o, 3.6, Paint()..color = l.accent);
      }
    }
  }

  // «عبّاسي»: شبكة نجوم ثمانية؛ مصباح يتجوّل ببطء فيضيء ما حوله.
  void _lattice(Canvas canvas, Size s, double t) {
    const cell = 52.0;
    final lamp = Offset(s.width * (.5 + .38 * math.sin(t * .17)), s.height * (.42 + .30 * math.cos(t * .13)));
    final warm = Rect.fromCircle(center: lamp, radius: 300);
    canvas.drawCircle(lamp, 300, Paint()..shader = RadialGradient(colors: [l[C.orb2].withValues(alpha: l.dark ? .16 : .20), l[C.orb2].withValues(alpha: 0)]).createShader(warm));
    final dy = -(live.scroll * .2) % cell;
    final base = l.ink.withValues(alpha: l.dark ? .075 : .05);
    for (var y = dy - cell; y < s.height + cell; y += cell) {
      for (var x = cell / 2; x < s.width + cell; x += cell) {
        final o = Offset(x, y), glow = math.max(0.0, 1 - (o - lamp).distance / 220);
        canvas.drawPath(
            star8(o, cell * .34 * (1 + .08 * glow), t * .03),
            Paint()
              ..style = PaintingStyle.stroke
              ..strokeWidth = 1 + .6 * glow
              ..color = Color.lerp(base, l.primary.withValues(alpha: .40), glow)!);
        canvas.drawPath(star8(o + const Offset(cell / 2, cell / 2), cell * .10, math.pi / 8), Paint()..color = base.withValues(alpha: base.a * .9));
      }
    }
  }

  @override
  bool shouldRepaint(_Painter o) => o.l.t != l.t || o.l.kind != l.kind;
}
