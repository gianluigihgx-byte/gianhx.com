// Contacto (plain JS): split the headline into words and reveal blocks as they scroll in.
// Nothing moves under reduced motion; the form itself is the React island.
(function () {
  var root = document.querySelector('[data-ct]');
  if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  root.classList.add('ct-js');
  root.querySelectorAll('[data-ct-words]').forEach(function (el) {
    var wi = 0, frag = document.createDocumentFragment();
    el.textContent.split(/(\s+)/).forEach(function (part) {
      if (!part) return;
      if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
      var w = document.createElement('span'); w.className = 'ct-w';
      var s = document.createElement('span'); s.textContent = part; s.style.setProperty('--wi', wi++);
      w.appendChild(s); frag.appendChild(w);
    });
    el.textContent = ''; el.appendChild(frag);
  });
  // hero lines after the headline; the rest as they come in
  var hero = root.querySelectorAll('.ct-hero [data-ct-rise]');
  if (hero[1]) hero[1].style.setProperty('--d', '.65s');
  root.querySelectorAll('.ct-aside [data-ct-rise]').forEach(function (el, k) { el.style.setProperty('--d', (.15 + k * .1) + 's'); });
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  root.querySelectorAll('[data-ct-rise], [data-ct-words]').forEach(function (el) { io.observe(el); });
})();
