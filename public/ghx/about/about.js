// Sobre mí (plain JS): split headings into words, reveal text and cards as they enter,
// and drive the scroll-linked parts (portrait drift, the "Multi" + "disciplina" fusion,
// the wire between the four cards, Gian's tilt). Nothing moves under reduced motion.
(function () {
  var root = document.querySelector('[data-ab]');
  if (!root) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Gian answers a tap even when motion is reduced.
  var sticker = root.querySelector('[data-ab-sticker]'), meow = root.querySelector('[data-ab-meow]');
  var lines = ((meow && meow.getAttribute('data-lines')) || '¡Miau!|Sigue curioseando.|Pensando en tres cosas a la vez…').split('|'), n = 0, mt = 0;
  if (sticker && meow) sticker.addEventListener('click', function () {
    if (!reduce) { sticker.classList.remove('wiggle'); void sticker.offsetWidth; sticker.classList.add('wiggle'); }
    meow.textContent = lines[n++ % lines.length];
    meow.classList.add('on');
    clearTimeout(mt); mt = setTimeout(function () { meow.classList.remove('on'); }, 1900);
  });

  if (reduce || !('IntersectionObserver' in window)) return;
  root.classList.add('ab-js');

  // words: wrap each word of the marked headings, keeping inner elements (the dots) as they are
  var wi = 0;
  function split(el) {
    Array.prototype.slice.call(el.childNodes).forEach(function (node) {
      if (node.nodeType !== 3) return;
      var frag = document.createDocumentFragment();
      node.textContent.split(/(\s+)/).forEach(function (part) {
        if (!part) return;
        if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
        var w = document.createElement('span'); w.className = 'ab-w';
        var inner = document.createElement('span'); inner.textContent = part; inner.style.setProperty('--wi', wi++);
        w.appendChild(inner); frag.appendChild(w);
      });
      node.parentNode.replaceChild(frag, node);
    });
  }
  root.querySelectorAll('[data-ab-words]').forEach(function (el) { wi = 0; split(el); });

  // hero copy follows the headline: after "¡dio vida al gato!"
  var heroRise = root.querySelectorAll('.ab-hero [data-ab-rise]');
  // (only for lines already on screen at load; the rest reveal as soon as they scroll in)
  heroRise.forEach(function (el, k) { if (k > 0 && el.getBoundingClientRect().top < window.innerHeight) el.style.setProperty('--d', (1.9 + (k - 1) * .18) + 's'); });

  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { threshold: 0.2, rootMargin: '0px 0px -8% 0px' });
  root.querySelectorAll('[data-ab-rise], [data-ab-words], [data-ab-card], [data-ab-photo]').forEach(function (el) { io.observe(el); });

  // scroll-linked parts
  var photo = root.querySelector('[data-ab-photo]'), hero = root.querySelector('.ab-hero');
  var fuse = root.querySelector('.ab-fuse'), halves = root.querySelectorAll('.ab-half');
  var wire = root.querySelector('[data-ab-wire]'), mix = root.querySelector('[data-ab-mix]');
  var gian = root.querySelector('[data-ab-gian]');
  var clamp = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; };
  var ticking = false;
  function frame() {
    ticking = false;
    var vh = window.innerHeight;
    if (hero && photo) {
      var h = clamp(window.scrollY / hero.offsetHeight);
      photo.style.transform = 'translate3d(0,' + (h * 70).toFixed(1) + 'px,0) scale(' + (1 + h * .05).toFixed(3) + ')';
    }
    if (fuse && halves.length === 2) {
      var r = fuse.getBoundingClientRect();
      var p = clamp((vh - r.top) / (vh * .7));
      var gap = (1 - p) * Math.min(window.innerWidth * .32, 420);
      halves[0].style.transform = 'translate3d(' + (-gap).toFixed(1) + 'px,0,0)';
      halves[1].style.transform = 'translate3d(' + gap.toFixed(1) + 'px,0,0)';
      fuse.style.opacity = (.2 + p * .8).toFixed(2);
      fuse.classList.toggle('fused', p > .97);
    }
    if (wire && mix) {
      var m = mix.getBoundingClientRect();
      wire.style.setProperty('--wire', (1 - clamp((vh - m.top - 120) / (vh * .6))).toFixed(3));
    }
    if (gian && sticker) {
      var g = gian.getBoundingClientRect();
      sticker.style.setProperty('--rot', (-10 + clamp((vh - g.top) / (vh + g.height)) * 14).toFixed(2) + 'deg');
    }
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  frame();
})();
