// Gerardo Machado profile: reveals, the readout counting up, the hanging print leaning toward
// the pointer. Static and complete without JS or with reduced motion.
(function () {
  var root = document.querySelector('.gm');
  if (!root) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('gm-js');
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
  root.querySelectorAll('[data-gm-reveal]').forEach(function (el) { io.observe(el); });

  // Numbers count up when the readout comes into view.
  var readout = root.querySelector('.gm-readout');
  if (readout) new IntersectionObserver(function (es, o) {
    if (!es[0].isIntersecting) return;
    o.disconnect();
    readout.querySelectorAll('[data-count]').forEach(function (b) {
      var raw = b.getAttribute('data-count'), n = parseInt(raw, 10), suffix = raw.replace(/\d+/, '');
      if (!n) return;
      var t0 = performance.now();
      (function step(t) {
        var p = Math.min(1, (t - t0) / 1400), eased = 1 - Math.pow(1 - p, 3);
        b.textContent = Math.round(n * eased) + suffix;
        if (p < 1) requestAnimationFrame(step);
      })(t0);
    });
  }, { threshold: 0.5 }).observe(readout);

  // The print leans toward the pointer (mouse only).
  var print = root.querySelector('[data-tilt]');
  if (print && window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener('pointermove', function (e) {
      var dx = e.clientX / window.innerWidth - 0.5, dy = e.clientY / window.innerHeight - 0.5;
      print.style.transform = 'perspective(900px) rotateY(' + (dx * 8).toFixed(2) + 'deg) rotateX(' + (-dy * 6).toFixed(2) + 'deg)';
    }, { passive: true });
  }
})();
