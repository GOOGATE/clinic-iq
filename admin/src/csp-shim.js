/* ============ csp-shim — runs first, before every library ============
   The page runs under a CSP with no 'unsafe-inline' for styles, and the browser logs a violation for every style="…"
   it parses. So the screens never write style="…": they write data-css="…", and this applies it through the CSSOM
   (element.style), which style-src does not cover — nothing is parsed as inline style and nothing is evaluated.
   A library that still sets a style attribute or adds a <style> element is re-applied the same way, as a fallback. */
(() => {
  const done = new WeakMap(), sheets = new Map();
  const apply = el => {
    const want = el.getAttribute('data-css');
    if (want == null) {   // no data-css: a library's own style attribute (fallback)
      const v = el.getAttribute('style');
      if (v == null || done.get(el) === v) return;
      el.style.cssText = v; done.set(el, el.getAttribute('style')); return;
    }
    const cur = el.getAttribute('style');
    if (done.get(el) === want + '\n' + cur) return;   // already applied, and nothing wiped the reflection since
    // the account menu's text size reaches inline sizes too (app.css gets the same rule at build)
    el.style.cssText = want.replace(/font-size:\s*([\d.]+)px/g, 'font-size:calc($1px * var(--fs, 1))'); done.set(el, want + '\n' + el.getAttribute('style'));
  };
  const adopt = st => {
    let sh = sheets.get(st);
    if (!sh) { sh = new CSSStyleSheet(); sheets.set(st, sh); document.adoptedStyleSheets = [...document.adoptedStyleSheets, sh]; }
    try { sh.replaceSync(st.textContent || ''); } catch { /* a rule the browser cannot read is skipped, as a <style> would */ }
  };
  const drop = st => { const sh = sheets.get(st); if (!sh) return; sheets.delete(st); document.adoptedStyleSheets = document.adoptedStyleSheets.filter(x => x !== sh); };
  const SEL = '[data-css],[style],style';
  const walk = n => {
    if (n.nodeType !== 1) return;
    if (n.tagName === 'STYLE') { adopt(n); return; }
    if (n.hasAttribute('data-css') || n.hasAttribute('style')) apply(n);
    if (n.firstElementChild) n.querySelectorAll(SEL).forEach(x => (x.tagName === 'STYLE' ? adopt(x) : apply(x)));
  };
  new MutationObserver(list => {
    for (const m of list) {
      if (m.type === 'attributes') { apply(m.target); continue; }
      const st = m.target.nodeType === 1 && m.target.tagName === 'STYLE' ? m.target : m.target.parentNode && m.target.parentNode.tagName === 'STYLE' ? m.target.parentNode : null;
      if (st) { adopt(st); continue; }
      m.addedNodes.forEach(walk);
      m.removedNodes.forEach(n => { if (n.nodeType === 1 && n.tagName === 'STYLE') drop(n); });
    }
  }).observe(document, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['style', 'data-css'] });
  document.querySelectorAll(SEL).forEach(x => (x.tagName === 'STYLE' ? adopt(x) : apply(x)));
})();
