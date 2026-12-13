// يشغّل النموذج ويتفاعل معه كما يفعل إصبع (ضغط، تمرير، سحب للتحديث، تبديل تبويب)، ويلتقط كل إطار.
//   flutter test test/demo_test.dart --dart-define=OUT=<مجلد> [--dart-define=VIDEO=true]
// VIDEO=true: فيديو لكل اتجاه (30 إطاراً/ثانية، يُضغط بـffmpeg). بدونه: لقطات ثابتة فقط (6 شاشات × فاتح/داكن + النمط الخفيف).
// الإطارات تُرسم واحداً واحداً بساعة الاختبار: الحركة والتفاعل حقيقيان، لكن السرعة ليست قياس أداء جهاز.
import 'dart:convert';
import 'dart:io';
import 'dart:ui' as ui;

import 'package:cq_proto/app.dart';
import 'package:cq_proto/kit.dart' show votesLabel;
import 'package:cq_proto/look.dart';
import 'package:flutter/rendering.dart';
import 'package:flutter/services.dart';
import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';

const out = String.fromEnvironment('OUT');
const video = bool.fromEnvironment('VIDEO');
const frame = Duration(microseconds: 33333);

class Rig {
  Rig(this.t, this.key, this.name);
  final WidgetTester t;
  final GlobalKey key;
  final String name;
  Process? ff;
  int frames = 0;

  RenderRepaintBoundary get _box => key.currentContext!.findRenderObject()! as RenderRepaintBoundary;
  AppState get app => AppScope.of(t.element(find.byType(Shell)));

  Future<void> record() async {
    await t.runAsync(() async {
      ff = await Process.start('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', '780x1688', '-r', '30', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '23', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '$out/$name.mp4']);
      ff!.stderr.transform(utf8.decoder).listen(stderr.write);
    });
  }

  Future<void> step() async {
    await t.pump(frame);
    if (ff == null) return;
    frames++;
    await t.runAsync(() async {
      final img = await _box.toImage(pixelRatio: 2);
      final data = await img.toByteData(format: ui.ImageByteFormat.rawRgba);
      img.dispose();
      ff!.stdin.add(data!.buffer.asUint8List());
      await ff!.stdin.flush();
    });
  }

  Future<void> hold(double seconds) async {
    for (var i = 0; i < (seconds * 30).round(); i++) {
      await step();
    }
  }

  Future<void> tap(Finder f) async {
    final g = await t.startGesture(t.getCenter(f));
    await hold(.13);
    await g.up();
  }

  Future<void> drag(Offset from, Offset by, {double seconds = .6}) async {
    final n = (seconds * 30).round(), g = await t.startGesture(from);
    await step();
    for (var i = 0; i < n; i++) {
      await g.moveBy(by / n.toDouble());
      await step();
    }
    await g.up();
  }

  Future<void> still(String shot) async {
    if (out.isEmpty || ff != null) return;
    await t.runAsync(() async {
      final img = await _box.toImage(pixelRatio: 3);
      File('$out/$name-$shot.png').writeAsBytesSync((await img.toByteData(format: ui.ImageByteFormat.png))!.buffer.asUint8List());
    });
  }

  Future<void> close() async {
    await t.pumpWidget(const SizedBox());
    await t.pump(const Duration(seconds: 3));
    if (ff == null) return;
    await t.runAsync(() async {
      await ff!.stdin.close();
      expect(await ff!.exitCode, 0);
    });
    // ignore: avoid_print
    print('$name: $frames frames = ${(frames / 30).toStringAsFixed(1)} s');
  }
}

Future<Rig> open(WidgetTester t, Kind k, String name, {bool dark = false, bool lite = false}) async {
  debugDisableShadows = false;
  addTearDown(() => debugDisableShadows = true);
  t.view.physicalSize = const Size(780, 1688);
  t.view.devicePixelRatio = 2;
  addTearDown(t.view.reset);
  final key = GlobalKey();
  await t.pumpWidget(RepaintBoundary(key: key, child: ProtoApp(k, dark: dark, lite: lite, live: false)));
  return Rig(t, key, name);
}

Finder k(String key) => find.byKey(ValueKey(key));

void main() {
  test('votesLabel', () => expect([9, 86, 412, 999, 1240, 25300].map(votesLabel).toList(), ['9', '+80', '+400', '+900', '+1000', '+25000']));
  setUpAll(() async {
    final manifest = json.decode(await rootBundle.loadString('FontManifest.json')) as List;
    for (final f in manifest) {
      final l = FontLoader(f['family'] as String);
      for (final a in f['fonts'] as List) {
        l.addFont(rootBundle.load(a['asset'] as String));
      }
      await l.load();
    }
  });

  // الهويّة المختارة «الدور» فقط (قرار المالك 2026-12-13)
  for (final kind in const [Kind.door]) {
    if (video) {
      // ------------------------------------------------------------ الفيديو: جولة واحدة متّصلة، تنتهي بالوضع الداكن
      testWidgets('video ${kind.name}', (t) async {
        final r = await open(t, kind, kind.name);
        await r.record();
        await r.hold(2.4); // الدخول المتدرّج
        r.app.set(() {
          r.app.ahead--;
          r.app.now++;
        }); // الخادم: تقدّم الدور — العدّاد يتبدّل
        await r.hold(1.8);
        await r.drag(const Offset(200, 620), const Offset(0, -340), seconds: .7); // تمرير
        await r.hold(.9);
        await r.drag(const Offset(200, 300), const Offset(0, 340), seconds: .6);
        await r.hold(.8);
        await r.drag(const Offset(200, 330), const Offset(0, 300), seconds: .7); // سحب للتحديث
        await r.hold(2.6);
        r.app.set(() {
          r.app.ahead--;
          r.app.now++;
        });
        await r.hold(1.2);
        await r.drag(const Offset(200, 600), const Offset(0, -260), seconds: .5);
        await r.hold(.5);
        await r.tap(find.text('مختبرات')); // العدسة تنزلق
        await r.hold(1.3);
        await r.tap(find.text('عيادات'));
        await r.hold(1.1);
        await r.tap(k('all')); // صفحة الأماكن
        await r.hold(1.7);
        await r.tap(find.text('أربيل'));
        await r.hold(.6);
        await r.tap(find.text('بغداد').last);
        await r.hold(.5);
        await r.drag(const Offset(200, 640), const Offset(0, -150), seconds: .45);
        await r.hold(.7);
        await r.tap(find.text('عيادة د. نور العبيدي').last); // صفحة المكان
        await r.hold(1.9);
        await r.drag(const Offset(200, 560), const Offset(0, -170), seconds: .5);
        await r.hold(.7);
        await r.tap(k('book')); // الحجز
        await r.hold(1.6);
        await r.tap(k('day2'));
        await r.hold(.7);
        await r.tap(k('slot6')); // اختيار الوقت
        await r.hold(.5);
        await r.tap(k('slot4'));
        await r.hold(.6);
        // ضغطة قصيرة: التعبئة تتقدّم ثم تتراجع؛ ثم ضغط مطوّل حتى الاكتمال
        var g = await t.startGesture(t.getCenter(k('confirm')));
        await r.hold(.4);
        await g.up();
        await r.hold(.8);
        g = await t.startGesture(t.getCenter(k('confirm')));
        await r.hold(1.15);
        await g.up();
        await r.hold(2.6);
        await r.tap(find.text('السابقة').first);
        await r.hold(1.1);
        await r.tap(k('rate')); // ورقة التقييم تصعد
        await r.hold(1.4);
        await r.tap(k('star4')); // النجوم تمتلئ كموجة
        await r.hold(1.1);
        await r.tap(k('tag0'));
        await r.hold(.5);
        await r.tap(k('tag2'));
        await r.hold(.6);
        await r.tap(k('sendRate'));
        await r.hold(2.3);
        await r.tap(k('rateDone'));
        await r.hold(1.2);
        await r.tap(k('tab3')); // المؤشّر ينزلق إلى «حسابي»
        await r.hold(1.5);
        await r.tap(k('support')); // تواصل مع الدعم
        await r.hold(1.7);
        await r.tap(k('kind1'));
        await r.hold(.7);
        await r.tap(k('send'));
        await r.hold(2.8);
        await r.tap(k('supportBack'));
        await r.hold(1.2);
        await r.drag(const Offset(200, 600), const Offset(0, -300), seconds: .5);
        await r.hold(.6);
        await r.tap(k('desk')); // واجهة الاستقبال: ترتيب المواعيد
        await r.hold(2);
        await r.tap(k('cancel1')); // إلغاء موعد
        await r.hold(1);
        await r.tap(k('addSlot'));
        await r.hold(1.3);
        await r.tap(k('tPlus'));
        await r.hold(.5);
        await r.tap(k('dur3')); // المدّة
        await r.hold(.5);
        await r.tap(k('weekly')); // تكرار أسبوعي
        await r.hold(.8);
        await r.tap(k('wd2'));
        await r.hold(.6);
        await r.tap(k('saveSlot'));
        await r.hold(1.6);
        await r.tap(k('back'));
        await r.hold(1.2);
        await r.drag(const Offset(200, 300), const Offset(0, 300), seconds: .4);
        await r.hold(.6);
        await r.tap(k('notif'));
        await r.hold(.6);
        await r.tap(k('theme')); // إلى الداكن
        await r.hold(1.7);
        await r.tap(k('tab0'));
        await r.hold(1.6);
        r.app.set(() {
          r.app.ahead--;
          r.app.now++;
        }); // دورك الآن
        await r.hold(2.2);
        await r.drag(const Offset(200, 620), const Offset(0, -300), seconds: .6);
        await r.hold(1.3);
        await r.close();
      }, timeout: const Timeout(Duration(minutes: 20)));
    } else {
      // ------------------------------------------------------------ اللقطات الثابتة
      for (final dark in [false, true]) {
        testWidgets('stills ${kind.name} ${dark ? 'dark' : 'light'}', (t) async {
          final r = await open(t, kind, '${kind.name}-${dark ? 'dark' : 'light'}', dark: dark);
          await r.hold(2);
          await r.still('home');
          await r.tap(k('all'));
          await r.hold(2);
          await r.still('places');
          await r.tap(find.text('عيادة د. نور العبيدي').last);
          await r.hold(2);
          await r.still('place');
          await r.tap(k('book'));
          await r.hold(2);
          await r.tap(k('slot0')); // وقت محجوز: لا يُختار
          await r.hold(.3);
          expect(r.app.slot, 4, reason: 'وقت محجوز اختير');
          await r.tap(k('slot6'));
          await r.hold(.5);
          expect(r.app.slot, 6);
          await r.tap(k('slot4'));
          await r.hold(.5);
          await r.still('book');
          final g = await t.startGesture(t.getCenter(k('confirm')));
          await r.hold(.55);
          await r.still('hold');
          await r.hold(.6);
          await g.up();
          await r.hold(.5);
          await r.still('held');
          await r.hold(2.5);
          expect(r.app.tab, 1, reason: 'الضغط المطوّل لم يؤكّد الحجز');
          await r.still('bookings');
          await r.tap(find.text('السابقة').first);
          await r.hold(1.2);
          await r.tap(k('rate'));
          await r.hold(1.5);
          await r.tap(k('star4'));
          await r.hold(1);
          await r.tap(k('tag0'));
          await r.hold(.6);
          await r.still('rate');
          await r.tap(k('sendRate'));
          await r.hold(2);
          expect(r.app.rated, 5, reason: 'التقييم لم يُرسَل');
          await r.tap(k('rateDone'));
          await r.hold(1);
          await r.tap(k('tab3'));
          await r.hold(2);
          await r.still('account');
          await r.tap(k('support'));
          await r.hold(2);
          await r.tap(k('kind1'));
          await r.hold(.5);
          await r.still('support');
          await r.tap(k('send'));
          await r.hold(2.4);
          expect(find.text('وصلت مشكلتك'), findsOneWidget, reason: 'البلاغ لم يُرسَل');
          await r.still('sent');
          await r.tap(k('supportBack'));
          await r.hold(1.2);
          await r.drag(const Offset(200, 600), const Offset(0, -300), seconds: .4);
          await r.hold(.8);
          await r.tap(k('desk'));
          await r.hold(2);
          await r.still('desk');
          await r.tap(k('addSlot'));
          await r.hold(1.4);
          await r.tap(k('dur3'));
          await r.tap(k('weekly'));
          await r.hold(.8);
          await r.tap(k('wd2'));
          await r.hold(.5);
          await r.still('slot');
          await r.tap(k('saveSlot'));
          await r.hold(1.4);
          expect(find.text('12 موعداً'), findsOneWidget, reason: 'الموعد الجديد لم يُضَف');
          await r.tap(k('cancel1'));
          await r.hold(.8);
          expect(find.text('ملغى'), findsOneWidget, reason: 'الإلغاء لم يحدث');
          expect(t.takeException(), isNull);
          await r.close();
        });
      }
      testWidgets('refresh ${kind.name}', (t) async {
        final r = await open(t, kind, '${kind.name}-light');
        await r.hold(2);
        final g = await t.startGesture(const Offset(200, 330));
        for (var i = 0; i < 20; i++) {
          await g.moveBy(const Offset(0, 15));
          await r.step();
        }
        await r.still('pull');
        await g.up();
        await r.hold(.7);
        expect(r.app.refreshing, isTrue, reason: 'السحب للتحديث لم يبدأ');
        await r.still('skeleton');
        await r.hold(2);
        expect(r.app.refreshing, isFalse);
        await r.close();
      });
      testWidgets('lite ${kind.name}', (t) async {
        final r = await open(t, kind, '${kind.name}-lite', lite: true);
        await r.hold(1);
        await r.still('home');
        await r.close();
      });
    }
  }
}
