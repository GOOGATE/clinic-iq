# One-time edits of the SCRATCH copy: fictional Iraqi data, the new name, the dinar, two extra shots.
# Before this script, by hand in the scratch copy (cp -r nahdi-care-flutter <scratch>/app):
#   - test/visual/*.dart: the Windows output path -> String.fromEnvironment('OUT'), '\\flutter-$name.png' -> '/$name.png'
# After it, by hand:
#   - materialicons-regular.otf -> MaterialIcons-Regular.otf (Linux file name)
#   - lib: fontFamilyFallback lists get a third family 'Sym', loaded in the test from DejaVuSans.ttf (the star glyph)
#   - the test: doctor d1 renamed, the insurer's name made generic, a testWidgets 'account' that taps the tabs
#     «حسابي» and «مواعيدي» and shoots 'account' and 'appts'
# Run per direction: python skin.py N; flutter test test/visual/home_booking_visual_test.dart --tags visual
#   --run-skipped --dart-define=OUT=<out>/sN --dart-define=HUE=<hue printed by skin.py>; then node board.mjs <out> <node_modules>
import pathlib, re
APP = pathlib.Path('/tmp/claude-0/s/576248160075/scratchpad/skin/app')
def sub(path, pairs, count=None):
    f = APP / path; s = f.read_text()
    for a, b in pairs:
        assert a in s, (path, a[:50]); s = s.replace(a, b)
    f.write_text(s)

names = [('ريم الحربي', 'زينب العبيدي'), ('عبدالله الشمري', 'سلام كريم'), ('ماجد الغامدي', 'عمر حسن'), ('منى القرني', 'نور جاسم'),
         ('نورة الشهري', 'مريم الخفاجي'), ('وجدان الخثعمي', 'هدى الجبوري'), ('ياسر الكلثي', 'حيدر الموسوي'),
         ('يوسف المطيري', 'علي الربيعي'), ('Yousef Almutairi', 'Ali Alrubaie'), ('هند المطيري', 'سارة الربيعي'), ('آدم المطيري', 'حسن الربيعي'),
         ('فرع جدة - أبحر', 'فرع الكرادة'), ('فرع الروضة', 'فرع المنصور'), ('فرع التحلية', 'فرع زيونة'), ('فرع النرجس', 'فرع العشار'),
         ('فرع الملقا', 'فرع الجزائر'), ('فرع الشاطئ', 'فرع عنكاوا'), ("'جدة'", "'بغداد'"), ("'الرياض'", "'البصرة'"), ("'الدمام'", "'أربيل'"),
         ('البورد السعودي في طب الأسرة', 'البورد العراقي في طب الأسرة')]
t = 'test/visual/home_booking_visual_test.dart'
sub(t, names + [
    ("'lat': 21.7347, 'lng': 39.0960", "'lat': 33.3128, 'lng': 44.4200"),
    ('const GeoFix(21.75, 39.13)', 'const GeoFix(33.33, 44.44)'),
    ("'fees': {'clinic': 220, 'video': video ? 175 : null, 'phone': 130}", "'fees': {'clinic': 25000, 'video': video ? 15000 : null, 'phone': 10000}"),
    ("'fees': {'clinic': 220, 'video': 175}", "'fees': {'clinic': 25000, 'video': 15000}"),
    ("'settings': {'vatRate': .15,", "'settings': {'vatRate': 0,"),
    ("const _sp = [\n  ('fam', 'طب الأسرة', 'stetho', 168)", "const _hue = int.fromEnvironment('HUE', defaultValue: 168);\n\nconst _sp = [\n  ('fam', 'طب الأسرة', 'stetho', _hue)"),
    ("_doc('d1', 'زينب العبيدي', 'fam', 168,", "_doc('d1', 'زينب العبيدي', 'fam', _hue,"),
    ("_appt('a1', 'd1', 168,", "_appt('a1', 'd1', _hue,"),
    ("'n': _n('علي الربيعي', 'Ali Alrubaie'), 'h': 168,", "'n': _n('علي الربيعي', 'Ali Alrubaie'), 'h': _hue,"),
    ("'queue': const [],", "'queue': [{'id': 'q1', 'seq': 1, 'apptId': 'a1', 'doctorId': 'd1', 'memberId': 'm1', 'no': 14, 'ahead': 3, 'avgMin': 10, 'room': ['عيادة 4', 'Clinic 4'], 'state': 'waiting', 'day': '2026-11-22'}],"),
    ("  await load('IBM Plex Sans Arabic', [for (final x in w) 'assets/fonts/IBMPlexSansArabic-$x.ttf']);\n}",
     "  await load('IBM Plex Sans Arabic', [for (final x in w) 'assets/fonts/IBMPlexSansArabic-$x.ttf']);\n  await load('MaterialIcons', ['${Platform.environment['FLUTTER_ROOT']}/bin/cache/artifacts/material_fonts/materialicons-regular.otf']);\n}"),
    ("      final key = await _open(tester, dark);\n      await _scroll(tester, 760);",
     "      final key = await _open(tester, dark);\n      await shot(tester, key, 'home-top');\n      await _scroll(tester, 330);\n      await shot(tester, key, 'home-330');\n      await _scroll(tester, 760);"),
])
sub('lib/shared/ui/format.dart', [("${ar ? 'ر.س' : 'SAR'}", "${ar ? 'د.ع' : 'IQD'}")])
for f in ['lib/l10n/app_ar.arb', 'lib/l10n/app_en.arb', 'lib/l10n/app_localizations_ar.dart', 'lib/l10n/app_localizations_en.dart']:
    p = APP / f; s = p.read_text()
    for a, b in [('Nahdi Care', 'Clinic IQ'), ('النهدي كير', 'كلينك آي كيو'), ('نهدي كير', 'كلينك آي كيو'), ('نقاط النهدي', 'نقاطي'), ('ر.س', 'د.ع'), ('SAR', 'IQD')]:
        s = s.replace(a, b)
    p.write_text(s)
print('data ok')
