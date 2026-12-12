// يصوّر كل شاشة لكل اتجاه، فاتحاً وداكناً، 390×844 @3x. التشغيل: flutter test --dart-define=OUT=<مجلد>
import 'dart:convert';
import 'dart:io';
import 'dart:ui' as ui;

import 'package:cq_proto/look.dart';
import 'package:cq_proto/screens.dart';
import 'package:flutter/rendering.dart';
import 'package:flutter/services.dart';
import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';

const out = String.fromEnvironment('OUT');

void main() {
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

  for (final k in Kind.values) {
    for (final dark in [false, true]) {
      for (final s in screens.entries) {
        final name = '${k.name}-${s.key}-${dark ? 'dark' : 'light'}';
        testWidgets(name, (tester) async {
          debugDisableShadows = false;
          addTearDown(() => debugDisableShadows = true);
          tester.view.physicalSize = const Size(1170, 2532);
          tester.view.devicePixelRatio = 3;
          addTearDown(tester.view.reset);
          final key = GlobalKey();
          await tester.pumpWidget(RepaintBoundary(key: key, child: s.value(Look.of(k, dark))));
          await tester.pump();
          expect(tester.takeException(), isNull, reason: 'تجاوز أو خطأ رسم في $name');
          if (out.isEmpty) return;
          await tester.runAsync(() async {
            final img = await (key.currentContext!.findRenderObject()! as RenderRepaintBoundary).toImage(pixelRatio: 3);
            final png = await img.toByteData(format: ui.ImageByteFormat.png);
            File('$out/$name.png').writeAsBytesSync(png!.buffer.asUint8List());
          });
        });
      }
    }
  }
}
