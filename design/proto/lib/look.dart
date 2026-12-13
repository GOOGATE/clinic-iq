// رموز كل اتجاه (الجولة 4): ألوان دلالية + رموز الزجاج + ألوان الخلفية الحيّة. تُمزَج بين الفاتح والداكن بـ[Look.lerp].
import 'dart:ui' show lerpDouble;

import 'package:flutter/widgets.dart';

import 'icons.g.dart';

enum Kind { door, abbasi }

/// رموز الألوان بالاسم؛ ترتيبها هو ترتيب القيم في [Look.c].
enum C { bg1, bg2, orb1, orb2, orb3, ink, ink2, ink3, primary, onPrimary, accent, onAccent, tint, line, ok, bad, glass, glass2, rim, rim2, spec, depth, shadow, bar, barInk }

/// منحنيات الحركة: خروج قوي، نابض بتجاوز خفيف (للمؤشّر والتحرير بعد الضغط)، وانزلاق الصفحة.
abstract final class Motion {
  static const out = Cubic(.23, 1, .32, 1);
  static const spring = Cubic(.34, 1.42, .64, 1);
  static const page = Cubic(.2, .85, .2, 1);
  static const press = Duration(milliseconds: 120);
  static const release = Duration(milliseconds: 340);
  static const stagger = Duration(milliseconds: 55);
}

class Look {
  const Look(this.kind, this.t, this.c, {this.lite = false});

  final Kind kind;

  /// 0 فاتح … 1 داكن (قيمة وسطى أثناء الانتقال).
  final double t;
  final List<Color> c;

  /// النمط الخفيف: بلا ضباب خلفية وبلا حركة خلفية (للأجهزة الضعيفة ولمن يقلّل الحركة).
  final bool lite;

  bool get dark => t > .5;
  Color operator [](C k) => c[k.index];
  Color get ink => this[C.ink];
  Color get ink2 => this[C.ink2];
  Color get ink3 => this[C.ink3];
  Color get primary => this[C.primary];
  Color get onPrimary => this[C.onPrimary];
  Color get accent => this[C.accent];
  Color get onAccent => this[C.onAccent];
  Color get tint => this[C.tint];
  Color get line => this[C.line];
  Color get ok => this[C.ok];
  Color get bad => this[C.bad];

  String get head => kind == Kind.door ? 'Vazirmatn' : 'Noto Kufi Arabic';
  String get body => kind == Kind.door ? 'Vazirmatn' : 'Noto Sans Arabic';

  TextStyle h(double s, [FontWeight w = FontWeight.w700, Color? color, double height = 1.3]) =>
      TextStyle(inherit: false, fontFamily: head, fontFamilyFallback: [body, 'Vazirmatn'], fontSize: s, fontWeight: w, color: color ?? ink, height: height, letterSpacing: 0);
  TextStyle b(double s, [FontWeight w = FontWeight.w400, Color? color, double height = 1.5]) =>
      TextStyle(inherit: false, fontFamily: body, fontFamilyFallback: const ['Vazirmatn'], fontSize: s, fontWeight: w, color: color ?? ink, height: height, letterSpacing: 0);

  IconStyle get icons => kind == Kind.door ? IconStyle.bold : IconStyle.duotone;

  static Look at(Kind k, double t, {bool lite = false}) {
    final a = _light[k]!, b = _dark[k]!;
    return Look(k, t, [for (var i = 0; i < a.length; i++) Color.lerp(a[i], b[i], t)!], lite: lite);
  }

  static const _w = Color(0xFFFFFFFF);
  static final _light = <Kind, List<Color>>{
    // bg1, bg2, orb1, orb2, orb3, ink, ink2, ink3, primary, onPrimary, accent, onAccent, tint, line, ok, bad, glass, glass2, rim, rim2, spec, depth, shadow, bar, barInk
    Kind.door: const [
      Color(0xFFEFF2FA), Color(0xFFD9E0F2), Color(0xFFFFB000), Color(0xFF6C7BFF), Color(0xFF9FB2FF), Color(0xFF14193A), Color(0xFF41476A), Color(0xFF5B6180),
      Color(0xFF14193A), _w, Color(0xFFFFB000), Color(0xFF14193A), Color(0x38FFB000), Color(0x1A14193A), Color(0xFF0C6E42), Color(0xFFAD2219),
      Color(0xA8FFFFFF), Color(0x66FFFFFF), Color(0xF2FFFFFF), Color(0x40FFFFFF), Color(0x8CFFFFFF), Color(0x1F14193A), Color(0x4D1B2460), Color(0x99FFFFFF), Color(0xFF14193A),
    ],
    Kind.abbasi: const [
      Color(0xFFF8F0E5), Color(0xFFEAD9C4), Color(0xFFD9722F), Color(0xFFE6B450), Color(0xFFCB8468), Color(0xFF2B1E16), Color(0xFF574639), Color(0xFF6F5E52),
      Color(0xFFA84C16), Color(0xFFFFF8F0), Color(0xFFC99A2E), Color(0xFF2B1E16), Color(0x29A84C16), Color(0x1A2B1E16), Color(0xFF256E44), Color(0xFFA62B2B),
      Color(0xADFFFBF5), Color(0x66FFF6EC), Color(0xF2FFFFFF), Color(0x40FFFFFF), Color(0x80FFFFFF), Color(0x1F6B3A12), Color(0x596B3A12), Color(0xC72B1E16), Color(0xFFF3E9DF),
    ],
  };
  static final _dark = <Kind, List<Color>>{
    Kind.door: const [
      Color(0xFF0B0E20), Color(0xFF05060E), Color(0xFFFFB000), Color(0xFF3D4BD6), Color(0xFF24308F), Color(0xFFF3F1EA), Color(0xFFBBBFD3), Color(0xFF9398B0),
      Color(0xFFFFB000), Color(0xFF14193A), Color(0xFFFFB000), Color(0xFF14193A), Color(0x2EFFB000), Color(0x1AFFFFFF), Color(0xFF4AD08F), Color(0xFFFF7A6E),
      Color(0x8C232A52), Color(0x66141A3A), Color(0x57FFFFFF), Color(0x0DFFFFFF), Color(0x1FFFFFFF), Color(0x66000000), Color(0x99000000), Color(0x9912172F), Color(0xFFF3F1EA),
    ],
    Kind.abbasi: const [
      Color(0xFF1B120B), Color(0xFF0D0805), Color(0xFFC2581F), Color(0xFF8F5F1F), Color(0xFF5E2C17), Color(0xFFF3E9DF), Color(0xFFCBBBAE), Color(0xFFA39285),
      Color(0xFFE58A52), Color(0xFF2A1307), Color(0xFFE2BC62), Color(0xFF2B1E16), Color(0x2EE58A52), Color(0x17FFFFFF), Color(0xFF6CCB93), Color(0xFFFF7B72),
      Color(0x8F3C2A1D), Color(0x66291C13), Color(0x4DFFFFFF), Color(0x0AFFFFFF), Color(0x1AFFFFFF), Color(0x66000000), Color(0xA6000000), Color(0xA3261A12), Color(0xFFF3E9DF),
    ],
  };

  static double mix(double a, double b, double t) => lerpDouble(a, b, t)!;
}

/// يوصل [Look] إلى الشجرة؛ كل مكوّن يقرأه بـ`LookScope.of(context)`.
class LookScope extends InheritedWidget {
  const LookScope({super.key, required this.look, required super.child});
  final Look look;
  static Look of(BuildContext context) => context.dependOnInheritedWidgetOfExactType<LookScope>()!.look;
  @override
  bool updateShouldNotify(LookScope old) => old.look.t != look.t || old.look.kind != look.kind || old.look.lite != look.lite;
}
