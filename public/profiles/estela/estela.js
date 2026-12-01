// Estela Marisher profile: reveals, the A → B path drawing with scroll, active section in the
// jump bar, smooth anchor scrolling. Everything is static without JS or with reduced motion.
(function () {
  var root = document.querySelector('.em');
  if (!root) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!reduce && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('em-js');
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
    root.querySelectorAll('[data-em-reveal]').forEach(function (el) { io.observe(el); });
  }

  // The coaching path draws from point A to point B as it crosses the screen.
  var path = root.querySelector('[data-em-path]');
  if (path && !reduce) {
    var line = path.querySelector('path');
    var len = line.getTotalLength ? line.getTotalLength() : 900;
    line.style.strokeDasharray = String(len);
    var draw = function () {
      var r = path.getBoundingClientRect();
      var p = Math.min(1, Math.max(0, (window.innerHeight - r.top) / (window.innerHeight * 0.75)));
      line.style.strokeDashoffset = String(len * (1 - p));
    };
    window.addEventListener('scroll', function () { requestAnimationFrame(draw); }, { passive: true });
    draw();
  }

  // Jump bar: highlight the section in view and scroll smoothly.
  var links = root.querySelectorAll('.em-jump a');
  var map = {};
  links.forEach(function (a) { map[a.hash.slice(1)] = a; });
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var id = e.target.getAttribute('data-spy');
        links.forEach(function (a) { a.classList.toggle('on', a === map[id]); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(map).forEach(function (id) { var el = document.getElementById(id); if (!el) return; var sec = el.closest('section') || el; sec.setAttribute('data-spy', id); spy.observe(sec); });
  }
  root.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var t = document.getElementById(a.hash.slice(1));
      if (!t || e.metaKey || e.ctrlKey) return;
      e.preventDefault();
      history.pushState(null, '', a.hash);
      (t.closest('section') || t).scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    });
  });
})();
