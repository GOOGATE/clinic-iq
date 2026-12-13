// الحركة — كلّها مبنيّة: استجابة الضغط، دخول متدرّج، عدّاد يتبدّل، هيكل تحميل، انتقال الصفحات.
// القيم من [Motion]: الضغط 120ms خروج قوي، التحرير 340ms نابض، التدرّج 55ms بين عنصر وآخر.
import 'dart:async';

import 'package:flutter/widgets.dart';

import 'look.dart';

/// استجابة الضغط: يصغر العنصر ويلمع موضع اللمس عند نزول الإصبع (لا عند رفعه)، ويعود بنبضة.
class Press extends StatefulWidget {
  const Press({super.key, required this.child, this.onTap, this.shape, this.scale = .965});
  final Widget child;
  final VoidCallback? onTap;
  final ShapeBorder? shape;
  final double scale;
  @override
  State<Press> createState() => _PressState();
}

class _PressState extends State<Press> with SingleTickerProviderStateMixin {
  late final _c = AnimationController(vsync: this, duration: Motion.press, reverseDuration: Motion.release);
  late final _v = CurvedAnimation(parent: _c, curve: Motion.out, reverseCurve: Motion.spring.flipped);
  Offset _at = Offset.zero;

  @override
  void dispose() {
    _c.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => Listener(
        onPointerDown: (e) {
          _at = e.localPosition;
          _c.forward();
        },
        onPointerUp: (_) => _c.reverse(),
        onPointerCancel: (_) => _c.reverse(),
        child: GestureDetector(
          behavior: HitTestBehavior.opaque,
          onTap: widget.onTap,
          child: AnimatedBuilder(
            animation: _v,
            builder: (context, child) => Transform.scale(
                scale: 1 - (1 - widget.scale) * _v.value,
                child: CustomPaint(foregroundPainter: _Light(_at, _c.value, widget.shape, Directionality.of(context)), child: child)),
            child: widget.child,
          ),
        ),
      );
}

class _Light extends CustomPainter {
  _Light(this.at, this.v, this.shape, this.dir);
  final Offset at;
  final double v;
  final ShapeBorder? shape;
  final TextDirection dir;
  @override
  void paint(Canvas canvas, Size s) {
    if (v <= 0) return;
    final r = Offset.zero & s, rad = s.longestSide * .9;
    final p = Paint()..shader = RadialGradient(colors: [Color.fromRGBO(255, 255, 255, .30 * v), const Color(0x00FFFFFF)]).createShader(Rect.fromCircle(center: at, radius: rad));
    shape == null ? canvas.drawRect(r, p) : canvas.drawPath(shape!.getOuterPath(r, textDirection: dir), p);
  }

  @override
  bool shouldRepaint(_Light o) => o.v != v || o.at != at;
}

/// دخول متدرّج: العنصر رقم [i] يظهر بعد من قبله بـ55ms، صاعداً 16 نقطة ومكبِّراً من 0.97.
class Stagger extends StatefulWidget {
  const Stagger(this.i, {super.key, required this.child});
  final int i;
  final Widget child;
  @override
  State<Stagger> createState() => _StaggerState();
}

class _StaggerState extends State<Stagger> with SingleTickerProviderStateMixin {
  late final _c = AnimationController(vsync: this, duration: const Duration(milliseconds: 480));
  late final _v = CurvedAnimation(parent: _c, curve: Motion.out);
  Timer? _t;

  @override
  void initState() {
    super.initState();
    _t = Timer(Motion.stagger * widget.i, _c.forward);
  }

  @override
  void dispose() {
    _t?.cancel();
    _c.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    if (LookScope.of(context).lite) return widget.child; // النمط الخفيف: بلا حركة دخول
    return AnimatedBuilder(
        animation: _v,
        builder: (context, child) =>
            Opacity(opacity: _v.value.clamp(0, 1), child: Transform.translate(offset: Offset(0, 16 * (1 - _v.value)), child: Transform.scale(scale: .97 + .03 * _v.value, child: child))),
        child: widget.child);
  }
}

/// عدّاد: الرقم الجديد يصعد من الأسفل والقديم يخرج إلى الأعلى.
class Roll extends StatelessWidget {
  const Roll(this.text, this.style, {super.key});
  final String text;
  final TextStyle style;
  @override
  Widget build(BuildContext context) => AnimatedSwitcher(
        duration: const Duration(milliseconds: 520),
        switchInCurve: Motion.out,
        switchOutCurve: Motion.out.flipped,
        transitionBuilder: (child, a) {
          final incoming = child.key == ValueKey(text);
          return ClipRect(
              child: SlideTransition(position: Tween(begin: Offset(0, incoming ? .7 : -.7), end: Offset.zero).animate(a), child: FadeTransition(opacity: a, child: child)));
        },
        child: Text(text, key: ValueKey(text), style: style),
      );
}

/// هيكل تحميل بشكل ما سيأتي، عليه وميض يمرّ كل 1.3 ثانية.
class Skeleton extends StatefulWidget {
  const Skeleton({super.key, required this.height, this.radius = 18});
  final double height, radius;
  @override
  State<Skeleton> createState() => _SkeletonState();
}

class _SkeletonState extends State<Skeleton> with SingleTickerProviderStateMixin {
  late final _c = AnimationController(vsync: this, duration: const Duration(milliseconds: 1300))..repeat();
  @override
  void dispose() {
    _c.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final l = LookScope.of(context), base = l.ink.withValues(alpha: .07), hi = l[C.rim].withValues(alpha: l.dark ? .14 : .7);
    return AnimatedBuilder(
        animation: _c,
        builder: (context, _) => Container(
            height: widget.height,
            decoration: BoxDecoration(
                borderRadius: BorderRadius.circular(widget.radius),
                gradient: LinearGradient(begin: Alignment(-3 + 4 * _c.value, 0), end: Alignment(-1 + 4 * _c.value, 0), colors: [base, hi, base]))));
  }
}

/// انتقال الصفحة: الجديدة تنزلق من جهة البداية وتظهر، والسابقة تتراجع وتخفت. الصفحات شفّافة فوق خلفية واحدة حيّة.
Route<T> glassRoute<T>(Widget page) => PageRouteBuilder<T>(
      opaque: false,
      transitionDuration: const Duration(milliseconds: 460),
      reverseTransitionDuration: const Duration(milliseconds: 380),
      pageBuilder: (context, a, s) => page,
      transitionsBuilder: (context, a, s, child) {
        final dir = Directionality.of(context) == TextDirection.rtl ? -1.0 : 1.0;
        final inn = CurvedAnimation(parent: a, curve: Motion.page, reverseCurve: Motion.page.flipped);
        final out = CurvedAnimation(parent: s, curve: Motion.page, reverseCurve: Motion.page.flipped);
        return FadeTransition(
          opacity: Tween(begin: 1.0, end: 0.0).animate(CurvedAnimation(parent: s, curve: const Interval(0, .5))),
          child: SlideTransition(
            position: Tween(begin: Offset.zero, end: Offset(-.22 * dir, 0)).animate(out),
            child: FadeTransition(
              opacity: CurvedAnimation(parent: a, curve: const Interval(0, .55)),
              child: SlideTransition(position: Tween(begin: Offset(.42 * dir, 0), end: Offset.zero).animate(inn), child: child),
            ),
          ),
        );
      },
    );
