/* ============ backdrop.js — خلفية «الحرير» الهادئة (كما في التطبيق) ============
   أربع طبقات حرير بلون واحد هادئ وحافّة ضوء + خيط كهرماني رفيع عليه نقطة تسير. لا وهج ملوَّن.
   ضوابط الكلفة مأخوذة من المصدر: 24 إطاراً، دقّة منخفضة، تتوقّف والصفحة مخفيّة، وإطار واحد ثابت مع reduced-motion. */
(() => {
  const cv = document.querySelector('canvas.silk'), g = cv?.getContext('2d'); if (!g) return;
  let w = 0, h = 0, raf = 0, last = 0;
  const size = () => { const r = Math.min(1, 1100 / innerWidth); w = cv.width = Math.round(innerWidth * r); h = cv.height = Math.round(innerHeight * r); };
  const wave = (t, i, x) => Math.sin(x * (1.4 + i * .35) + t * (.11 + i * .03) + i * 1.9) * .5 + Math.sin(x * (2.6 + i * .2) - t * .07 + i) * .22;
  function draw(ms) {
    const t = ms / 1000, rgb = getComputedStyle(document.documentElement).getPropertyValue('--silk').trim() || '27,36,96', dark = document.documentElement.classList.contains('dark');
    g.clearRect(0, 0, w, h);
    for (let i = 0; i < 4; i++) {
      const base = h * (.2 + i * .2), amp = h * .075;
      g.beginPath(); g.moveTo(0, h);
      for (let x = 0; x <= w + 12; x += 12) g.lineTo(x, base + wave(t, i, x / w * 3) * amp);
      g.lineTo(w, h); g.closePath();
      g.fillStyle = `rgba(${rgb},${dark ? .05 : .045})`; g.fill();
      g.beginPath(); for (let x = 0; x <= w + 12; x += 12) { const y = base + wave(t, i, x / w * 3) * amp; x ? g.lineTo(x, y) : g.moveTo(x, y); }
      g.strokeStyle = dark ? 'rgba(255,255,255,.07)' : 'rgba(255,255,255,.7)'; g.lineWidth = 1.2; g.stroke();
    }
    // الخيط الكهرماني ونقطته
    const yAt = x => h * .46 + wave(t * .8, 5, x / w * 2.2) * h * .11;
    g.beginPath(); for (let x = 0; x <= w + 10; x += 10) x ? g.lineTo(x, yAt(x)) : g.moveTo(x, yAt(x));
    g.strokeStyle = 'rgba(255,176,0,.5)'; g.lineWidth = 1.1; g.stroke();
    const px = ((t * .018) % 1) * w; g.beginPath(); g.arc(px, yAt(px), 3.2, 0, 7); g.fillStyle = '#FFB000'; g.fill();
    g.beginPath(); g.arc(px, yAt(px), 7.5, 0, 7); g.fillStyle = 'rgba(255,176,0,.2)'; g.fill();
  }
  // ثابتة مع reduced-motion، أو إن أوقفها المستخدم من قائمة الحساب (WCAG 2.2.2)
  const fixed = matchMedia('(prefers-reduced-motion: reduce)').matches || new URLSearchParams(location.search).has('still');
  let still = fixed || S.motion === 'off';
  const loop = ms => { raf = requestAnimationFrame(loop); if (ms - last < 41) return; last = ms; draw(ms); };
  const start = () => { cancelAnimationFrame(raf); if (still || document.hidden) return draw(9000); raf = requestAnimationFrame(loop); };
  size(); start();
  addEventListener('resize', () => { size(); draw(still ? 9000 : performance.now()); });
  document.addEventListener('visibilitychange', start);
  addEventListener('cq-motion', () => { still = fixed || S.motion === 'off'; start(); });
  new MutationObserver(() => still && draw(9000)).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
})();
