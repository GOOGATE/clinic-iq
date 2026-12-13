// الزجاج: ضباب خلفية حقيقي (لما يطفو)، تعبئة شفّافة متدرّجة، حافّة ضوء، لمعة علوية، ظلّ عند القدم، وظلّ خارجي ناعم.
// قاعدة الكلفة: [Glass.blur] فقط على ما يطفو فوق المحتوى (بطاقة الدور، الأشرطة). بطاقات القوائم زجاج بلا ضباب.
import 'dart:ui' show ImageFilter;

import 'package:flutter/widgets.dart';

import 'look.dart';

const roundCard = RoundedRectangleBorder(borderRadius: BorderRadius.all(Radius.circular(22)));

class Glass extends StatelessWidget {
  const Glass({super.key, required this.child, this.shape = roundCard, this.blur = false, this.padding = EdgeInsets.zero, this.fill, this.shadow = true, this.thin = false});

  final Widget child;
  final ShapeBorder shape;
  final bool blur, shadow, thin;
  final EdgeInsetsGeometry padding;

  /// تعبئة ملوّنة بدل الزجاج الأبيض (وصل الدور الكهرماني، زرّ أساسي، الشريط الداكن).
  final Color? fill;

  /// مصفوفة `saturate(s)` القياسية (Filter Effects).
  static List<double> _sat(double s) => [
        .213 + .787 * s, .715 - .715 * s, .072 - .072 * s, 0, 0,
        .213 - .213 * s, .715 + .285 * s, .072 - .072 * s, 0, 0,
        .213 - .213 * s, .715 - .715 * s, .072 + .928 * s, 0, 0,
        0, 0, 0, 1, 0,
      ];

  @override
  Widget build(BuildContext context) {
    final l = LookScope.of(context), dir = Directionality.of(context);
    Widget body = CustomPaint(painter: _GlassPaint(l, shape, fill, dir, thin, blur && !l.lite), child: Padding(padding: padding, child: child));
    if (blur && !l.lite) {
      body = BackdropFilter(filter: ImageFilter.compose(outer: ColorFilter.matrix(_sat(1.7)), inner: ImageFilter.blur(sigmaX: 22, sigmaY: 22)), child: body);
    }
    final clipped = ClipPath(clipper: ShapeBorderClipper(shape: shape, textDirection: dir), child: body);
    return shadow && !thin ? CustomPaint(painter: _OuterShadow(l[C.shadow], shape, dir, l.lite), child: clipped) : clipped;
  }
}

class _GlassPaint extends CustomPainter {
  _GlassPaint(this.l, this.shape, this.fill, this.dir, this.thin, this.blur);
  final Look l;
  final ShapeBorder shape;
  final Color? fill;
  final TextDirection dir;
  final bool thin, blur;

  @override
  void paint(Canvas canvas, Size s) {
    final r = Offset.zero & s, path = shape.getOuterPath(r, textDirection: dir);
    // بلا ضباب خلفها تكون التعبئة أكثف (كي لا تمرّ الخلفية من خلال النصّ)؛ مع الضباب تبقى شفّافة
    final k = thin ? .9 : (blur ? 1.0 : 1.3);
    Color a(Color c) => c.withValues(alpha: (c.a * k).clamp(0, .95));
    // 1) التعبئة: أكثف في الأعلى؛ في النمط الخفيف شبه معتمة لأنه لا ضباب خلفها
    final top = fill ?? (l.lite ? l[C.glass].withValues(alpha: .93) : a(l[C.glass]));
    final bottom = fill == null ? (l.lite ? l[C.glass].withValues(alpha: .88) : a(l[C.glass2])) : Color.lerp(fill, const Color(0xFF000000), .10)!;
    canvas.drawPath(path, Paint()..shader = LinearGradient(begin: Alignment.topCenter, end: Alignment.bottomCenter, colors: [top, bottom]).createShader(r));
    // 2) ظلّ داخلي عند القدم: يعطي السماكة
    final foot = Rect.fromLTWH(0, s.height - 26, s.width, 26);
    canvas.drawPath(path, Paint()..shader = LinearGradient(begin: Alignment.bottomCenter, end: Alignment.topCenter, colors: [l[C.depth], l[C.depth].withValues(alpha: 0)]).createShader(foot));
    // 3) اللمعة: ضوء يسقط من الزاوية العليا
    final sx = dir == TextDirection.rtl ? s.width * .78 : s.width * .22;
    final sheen = Rect.fromCenter(center: Offset(sx, 0), width: s.width * 1.5, height: s.height.clamp(0, 190) * 1.3);
    // على زرّ ملوَّن صغير تبدو اللمعة بقعة: تُرسم للزجاج الأبيض وللسطوح الملوّنة الكبيرة (وصل الدور) فقط
    if (fill == null || s.height > 100) {
      canvas.drawPath(path, Paint()..shader = RadialGradient(colors: [l[C.spec].withValues(alpha: l[C.spec].a * (fill == null ? 1 : .55)), l[C.spec].withValues(alpha: 0)]).createShader(sheen));
    }
    // 4) الحافّة: مضيئة من جهة الضوء وتخفت في الجهة المقابلة
    canvas.drawPath(
        path,
        Paint()
          ..style = PaintingStyle.stroke
          ..strokeWidth = 2.4
          ..shader = LinearGradient(begin: Alignment.topCenter, end: Alignment.bottomCenter, colors: [l[C.rim], l[C.rim2], l[C.rim2]], stops: const [0, .55, 1]).createShader(r));
  }

  @override
  bool shouldRepaint(_GlassPaint o) => o.l.t != l.t || o.fill != fill || o.shape != shape || o.l.lite != l.lite;
}

/// ظلّ خارجي يُرسم خارج الشكل فقط — وإلا ظهر بقعةً داكنة خلف الزجاج الشفّاف.
class _OuterShadow extends CustomPainter {
  _OuterShadow(this.color, this.shape, this.dir, this.lite);
  final Color color;
  final ShapeBorder shape;
  final TextDirection dir;
  final bool lite;
  @override
  void paint(Canvas canvas, Size s) {
    final r = Offset.zero & s, path = shape.getOuterPath(r, textDirection: dir);
    canvas.save();
    canvas.clipPath(Path.combine(PathOperation.difference, Path()..addRect(r.inflate(70)), path));
    canvas.drawPath(
        path.shift(const Offset(0, 14)),
        Paint()
          ..color = color.withValues(alpha: color.a * (lite ? .6 : 1))
          ..maskFilter = MaskFilter.blur(BlurStyle.normal, lite ? 10 : 18));
    canvas.restore();
  }

  @override
  bool shouldRepaint(_OuterShadow o) => o.color != color || o.shape != shape || o.lite != lite;
}
