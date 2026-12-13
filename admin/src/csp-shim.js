/* ============ csp-shim — يعمل أولاً، قبل كل شيء ============
   من موقع المالك، مُشدَّداً. الصفحة تعمل تحت CSP بلا 'unsafe-inline' للأنماط، فالشاشات لا تكتب style="…" أبداً:
   تكتب data-css="…" وهذا يطبّقه عبر CSSOM (element.style) الذي لا يغطّيه style-src.
   حُذف من الأصل الفرع الذي كان يعيد تطبيق style="…" و<style> للمكتبات: لا مكتبة هنا تحتاجه، وبقاؤه يُبطل style-src
   لو تسرّب HTML محقون (مراجعة الأمان 2026-12-13). */
(() => {
  const done = new WeakMap();
  const apply = el => {
    const want = el.getAttribute('data-css'); if (want == null || done.get(el) === want) return;
    // حجم الخط من قائمة الحساب يصل الأحجام المكتوبة هنا أيضاً (البناء يضع القاعدة نفسها في app.css)
    el.style.cssText = want.replace(/font-size:\s*([\d.]+)px/g, 'font-size:calc($1px * var(--fs, 1))'); done.set(el, want);
  };
  const walk = n => { if (n.nodeType !== 1) return; if (n.hasAttribute('data-css')) apply(n); if (n.firstElementChild) n.querySelectorAll('[data-css]').forEach(apply); };
  new MutationObserver(list => { for (const m of list) { if (m.type === 'attributes') apply(m.target); else m.addedNodes.forEach(walk); } })
    .observe(document, { subtree: true, childList: true, attributes: true, attributeFilter: ['data-css'] });
  document.querySelectorAll('[data-css]').forEach(apply);
})();
