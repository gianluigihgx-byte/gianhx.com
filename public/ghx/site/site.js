// GIANHX marketing pages (plain JS): reveals, the NFC tap loop when on screen, the services
// accordion, catalog/project filters and the live profile showcase. Nothing moves under
// reduced motion; everything stays usable without this file.
(function () {
  var root = document.querySelector('[data-sx-page]');
  if (!root) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // accordion: one open at a time
  root.querySelectorAll('[data-sx-acc]').forEach(function (acc) {
    var items = acc.querySelectorAll('.sx-acc-item');
    items.forEach(function (item) {
      var btn = item.querySelector('.sx-acc-btn');
      btn.addEventListener('click', function () {
        var open = !item.classList.contains('open');
        items.forEach(function (x) { x.classList.remove('open'); x.querySelector('.sx-acc-btn').setAttribute('aria-expanded', 'false'); });
        if (open) { item.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); }
      });
    });
  });

  // filters: buttons with data-sx-filter over items with data-kinds
  root.querySelectorAll('[data-sx-filters]').forEach(function (bar) {
    var target = document.getElementById(bar.getAttribute('data-sx-filters'));
    var btns = bar.querySelectorAll('[data-sx-filter]');
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        var f = b.getAttribute('data-sx-filter');
        btns.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        target.querySelectorAll('[data-kinds]').forEach(function (el) { el.hidden = f !== 'todos' && el.getAttribute('data-kinds').split(' ').indexOf(f) < 0; });
      });
    });
  });

  // showcase: the selected example loads in the phone (one iframe at a time)
  var frame = root.querySelector('[data-sx-frame]'), cap = root.querySelector('[data-sx-cap]');
  var picks = root.querySelectorAll('[data-sx-pick]');
  function show(p) {
    picks.forEach(function (x) { x.setAttribute('aria-selected', x === p ? 'true' : 'false'); });
    if (frame) frame.src = p.getAttribute('data-sx-pick');
    var open = root.querySelector('[data-sx-open]'); if (open) open.href = p.getAttribute('data-sx-pick');
    if (cap) cap.textContent = p.getAttribute('data-name') + ' · ' + (cap.getAttribute('data-hint') || 'toca dentro del teléfono para explorarlo');
  }
  picks.forEach(function (p) { p.addEventListener('click', function () { show(p); if (window.innerWidth < 900 && frame) frame.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' }); }); });
  if (frame && picks[0] && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { show(picks[0]); o.disconnect(); } }, { rootMargin: '200px' }).observe(frame);
  } else if (frame && picks[0]) show(picks[0]);

  // optional "how it's used" video: a <video data-src> loads only when it scrolls in
  root.querySelectorAll('video[data-src]').forEach(function (v) {
    if (!('IntersectionObserver' in window)) { v.src = v.getAttribute('data-src'); return; }
    new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { v.src = v.getAttribute('data-src'); o.disconnect(); } }).observe(v);
  });

  if (reduce || !('IntersectionObserver' in window)) return;
  root.classList.add('sx-js');
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
  root.querySelectorAll('[data-sx]').forEach(function (el) { io.observe(el); });
  // the tap loop runs only while on screen
  var tio = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.classList.toggle('on', e.isIntersecting); }); });
  root.querySelectorAll('.sx-tap').forEach(function (el) { tio.observe(el); });
})();
