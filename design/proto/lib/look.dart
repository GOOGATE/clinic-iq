// رموز كل اتجاه: ألوان دلالية، خطّان، سلّم طباعة، نمط أيقونات. الشكل (خلفية، بطاقة، زرّ، شريط) في kit.dart حسب [Kind].
import 'package:flutter/widgets.dart';
import 'icons.g.dart';

enum Kind { door, abbasi, afia }

typedef IconFn = Ico;

class Look {
  const Look({
    required this.kind, required this.dark, required this.bg, required this.surface, required this.surface2, required this.ink,
    required this.ink2, required this.ink3, required this.primary, required this.onPrimary, required this.accent, required this.onAccent,
    required this.tint, required this.line, required this.ok, required this.warn, required this.bad, required this.shadow,
    required this.head, required this.body, required this.icons, this.scale = 1,
  });

  final Kind kind;
  final bool dark;
  final Color bg, surface, surface2, ink, ink2, ink3, primary, onPrimary, accent, onAccent, tint, line, ok, warn, bad, shadow;
  final String head, body;
  final IconStyle icons;

  /// بعض الخطوط أصغر عيناً من غيرها عند الحجم نفسه.
  final double scale;

  TextStyle h(double s, [FontWeight w = FontWeight.w700, Color? c, double height = 1.3]) => TextStyle(
      fontFamily: head, fontFamilyFallback: [body, 'Vazirmatn'], fontSize: s * scale, fontWeight: w, color: c ?? ink, height: height, letterSpacing: 0);
  TextStyle b(double s, [FontWeight w = FontWeight.w400, Color? c, double height = 1.5]) => TextStyle(
      fontFamily: body, fontFamilyFallback: const ['Vazirmatn'], fontSize: s * scale, fontWeight: w, color: c ?? ink, height: height, letterSpacing: 0);

  static Look of(Kind k, bool dark) => switch ((k, dark)) {
        (Kind.door, false) => const Look(
            kind: Kind.door, dark: false, bg: Color(0xFFF4F2EC), surface: Color(0xFFFFFFFF), surface2: Color(0xFFE9E6DD), ink: Color(0xFF14193A),
            ink2: Color(0xFF474C69), ink3: Color(0xFF666B82), primary: Color(0xFF14193A), onPrimary: Color(0xFFFFFFFF), accent: Color(0xFFFFB000),
            onAccent: Color(0xFF14193A), tint: Color(0xFFFFEFC2), line: Color(0x2414193A), ok: Color(0xFF0F7A4A), warn: Color(0xFF8F5B00),
            bad: Color(0xFFB3261E), shadow: Color(0x00000000), head: 'Vazirmatn', body: 'Vazirmatn', icons: IconStyle.bold),
        (Kind.door, true) => const Look(
            kind: Kind.door, dark: true, bg: Color(0xFF0B0E1E), surface: Color(0xFF151930), surface2: Color(0xFF1E2342), ink: Color(0xFFF3F1EA),
            ink2: Color(0xFFB7BBCF), ink3: Color(0xFF8D92AA), primary: Color(0xFFFFB000), onPrimary: Color(0xFF14193A), accent: Color(0xFFFFB000),
            onAccent: Color(0xFF14193A), tint: Color(0xFF3A2F0C), line: Color(0x24FFFFFF), ok: Color(0xFF4AD08F), warn: Color(0xFFF2B84B),
            bad: Color(0xFFFF7A6E), shadow: Color(0x00000000), head: 'Vazirmatn', body: 'Vazirmatn', icons: IconStyle.bold),
        (Kind.abbasi, false) => const Look(
            kind: Kind.abbasi, dark: false, bg: Color(0xFFF5EFE6), surface: Color(0xFFFFFBF5), surface2: Color(0xFFEDE3D5), ink: Color(0xFF2B1E16),
            ink2: Color(0xFF5E4E42), ink3: Color(0xFF78675B), primary: Color(0xFFA84C16), onPrimary: Color(0xFFFFF8F0), accent: Color(0xFFC99A2E),
            onAccent: Color(0xFF2B1E16), tint: Color(0xFFF6E3D3), line: Color(0x1F2B1E16), ok: Color(0xFF2E7D4F), warn: Color(0xFF8A5A00),
            bad: Color(0xFFB03030), shadow: Color(0x596B3A12), head: 'Noto Kufi Arabic', body: 'Noto Sans Arabic', icons: IconStyle.duotone),
        (Kind.abbasi, true) => const Look(
            kind: Kind.abbasi, dark: true, bg: Color(0xFF17100B), surface: Color(0xFF251A13), surface2: Color(0xFF30231A), ink: Color(0xFFF3E9DF),
            ink2: Color(0xFFC6B5A8), ink3: Color(0xFF9C8B7E), primary: Color(0xFFE58A52), onPrimary: Color(0xFF2A1307), accent: Color(0xFFE2BC62),
            onAccent: Color(0xFF2B1E16), tint: Color(0xFF3B2618), line: Color(0x1AFFFFFF), ok: Color(0xFF6CCB93), warn: Color(0xFFF0B44A),
            bad: Color(0xFFFF7B72), shadow: Color(0xB3000000), head: 'Noto Kufi Arabic', body: 'Noto Sans Arabic', icons: IconStyle.duotone),
        (Kind.afia, false) => const Look(
            kind: Kind.afia, dark: false, bg: Color(0xFFF3F8F4), surface: Color(0xFFFFFFFF), surface2: Color(0xFFE9F3EC), ink: Color(0xFF14231C),
            ink2: Color(0xFF486153), ink3: Color(0xFF5E7566), primary: Color(0xFF15733D), onPrimary: Color(0xFFFFFFFF), accent: Color(0xFF0F5C36),
            onAccent: Color(0xFFFFFFFF), tint: Color(0xFFDDF0E4), line: Color(0x1414231C), ok: Color(0xFF15733D), warn: Color(0xFF8A5A00),
            bad: Color(0xFFB3382C), shadow: Color(0x38143C26), head: 'Zain', body: 'Zain', icons: IconStyle.regular, scale: 1.12),
        (Kind.afia, true) => const Look(
            kind: Kind.afia, dark: true, bg: Color(0xFF0A130E), surface: Color(0xFF14211A), surface2: Color(0xFF1C2D23), ink: Color(0xFFE8F3EC),
            ink2: Color(0xFFA8BDB0), ink3: Color(0xFF829A8B), primary: Color(0xFF58D08C), onPrimary: Color(0xFF06210F), accent: Color(0xFF9BE5B8),
            onAccent: Color(0xFF06210F), tint: Color(0xFF173524), line: Color(0x14FFFFFF), ok: Color(0xFF58D08C), warn: Color(0xFFF0B44A),
            bad: Color(0xFFFF8478), shadow: Color(0x99000000), head: 'Zain', body: 'Zain', icons: IconStyle.regular, scale: 1.12),
      };
}
