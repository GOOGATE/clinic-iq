// هيكل النموذج: حالة صغيرة (تبويب، دور حيّ، مظهر)، خلفية حيّة واحدة تحت كل الصفحات، ملّاح بانتقال زجاجي، وأثر الإصبع للتسجيل.
import 'dart:async';

import 'package:flutter/widgets.dart';

import 'kit.dart';
import 'live.dart';
import 'look.dart';
import 'motion.dart';
import 'screens.dart';

class AppState extends ChangeNotifier {
  AppState(this.live);
  final LiveController live;
  int tab = 0, ahead = 3, now = 10, seg = 0, day = 0, gen = 0;
  bool dark = false, notif = true, refreshing = false, busy = false;
  late VoidCallback toggleDark;
  void set(VoidCallback f) {
    f();
    notifyListeners();
  }
}

class AppScope extends InheritedNotifier<AppState> {
  const AppScope({super.key, required AppState super.notifier, required super.child});
  static AppState of(BuildContext c) => c.dependOnInheritedWidgetOfExactType<AppScope>()!.notifier!;
}

class ProtoApp extends StatefulWidget {
  const ProtoApp(this.kind, {super.key, this.lite = false, this.dark = false, this.live = true});
  final Kind kind;
  final bool lite, dark;

  /// الدور يتقدّم وحده كل 3.4 ثانية (للعرض).
  final bool live;
  @override
  State<ProtoApp> createState() => _ProtoAppState();
}

class _ProtoAppState extends State<ProtoApp> with SingleTickerProviderStateMixin {
  late final _theme = AnimationController(vsync: this, duration: const Duration(milliseconds: 640), value: widget.dark ? 1 : 0);
  final _live = LiveController();
  late final _app = AppState(_live)
    ..dark = widget.dark
    ..toggleDark = _toggle;
  final _finger = ValueNotifier<(Offset, bool)>((Offset.zero, false));
  Timer? _queue;

  void _toggle() {
    _app.set(() => _app.dark = !_app.dark);
    _theme.animateTo(_app.dark ? 1 : 0, curve: Motion.out);
  }

  @override
  void initState() {
    super.initState();
    if (widget.live) {
      _queue = Timer.periodic(const Duration(milliseconds: 3400), (_) {
        if (_app.ahead > 0) {
          _app.set(() {
            _app.ahead--;
            _app.now++;
          });
        }
      });
    }
  }

  @override
  void dispose() {
    _queue?.cancel();
    _theme.dispose();
    _app.dispose();
    _live.dispose();
    _finger.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => AnimatedBuilder(
        animation: _theme,
        builder: (context, child) => LookScope(look: Look.at(widget.kind, _theme.value, lite: widget.lite), child: child!),
        child: Directionality(
          textDirection: TextDirection.rtl,
          child: AppScope(
            notifier: _app,
            child: Listener(
              behavior: HitTestBehavior.translucent,
              onPointerDown: (e) {
                _live.poke(e.localPosition);
                _finger.value = (e.localPosition, true);
              },
              onPointerMove: (e) => _finger.value = (e.localPosition, true),
              onPointerUp: (e) => _finger.value = (e.localPosition, false),
              child: Stack(children: [
                Positioned.fill(child: LiveBg(_live)),
                Navigator(onGenerateInitialRoutes: (_, _) => [glassRoute<void>(const Shell())]),
                Positioned.fill(child: IgnorePointer(child: _Finger(_finger))),
              ]),
            ),
          ),
        ),
      );
}

/// أثر الإصبع: دائرة شفّافة تتبع اللمس — تُري في التسجيل أين ضُغط.
class _Finger extends StatelessWidget {
  const _Finger(this.v);
  final ValueNotifier<(Offset, bool)> v;
  @override
  Widget build(BuildContext context) => ValueListenableBuilder(
      valueListenable: v,
      builder: (context, f, _) => Stack(children: [
            Positioned(
                left: f.$1.dx - 24,
                top: f.$1.dy - 24,
                child: AnimatedOpacity(
                    duration: const Duration(milliseconds: 180),
                    opacity: f.$2 ? 1 : 0,
                    child: AnimatedScale(
                        duration: const Duration(milliseconds: 180),
                        scale: f.$2 ? 1 : 1.5,
                        child: Container(
                            width: 48,
                            height: 48,
                            decoration: BoxDecoration(shape: BoxShape.circle, color: const Color(0x40FFFFFF), border: Border.all(color: const Color(0xB3FFFFFF), width: 2), boxShadow: const [
                              BoxShadow(color: Color(0x40000000), blurRadius: 10),
                            ]))))),
          ]));
}

/// الصفحة الجذر: جسم التبويب يتبدّل بتلاشٍ وتكبير خفيف، وتحته شريط التنقّل.
class Shell extends StatelessWidget {
  const Shell({super.key});
  @override
  Widget build(BuildContext context) {
    final app = AppScope.of(context);
    return Column(children: [
      Expanded(
          child: AnimatedSwitcher(
              duration: const Duration(milliseconds: 300),
              switchInCurve: Motion.out,
              switchOutCurve: Motion.out.flipped,
              transitionBuilder: (child, a) => FadeTransition(opacity: a, child: ScaleTransition(scale: Tween(begin: .975, end: 1.0).animate(a), child: child)),
              child: KeyedSubtree(key: ValueKey(app.tab), child: switch (app.tab) { 0 => const Home(), 1 => const Bookings(), 2 => const Messages(), _ => const Account() }))),
      NavBar(index: app.tab, onTap: (i) => app.set(() => app.tab = i)),
    ]);
  }
}
