// GIANHX team profile interactions (plain JS): viewfinder lock, depth on pointer, reveals,
// tap animations, share, save confirmation, dot-QR download (Gian embedded), Gian peeking.
(function () {
  var root = document.querySelector('[data-tm]');
  if (!root) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(pointer: fine)').matches;
  var toastEl = root.querySelector('[data-tm-toast]');
  var t = 0;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('on');
    clearTimeout(t);
    t = setTimeout(function () { toastEl.classList.remove('on'); }, 2400);
  }

  // Once the brackets land, they keep a slow "re-lock" pulse.
  var frame = root.querySelector('.tm-frame');
  if (frame && !reduce) setTimeout(function () { frame.classList.add('is-locked'); }, 3200);

  // Reveals below the first screen.
  var blocks = root.querySelectorAll('[data-tm-reveal]');
  if (!reduce && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('tm-js');
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
    blocks.forEach(function (b) { io.observe(b); });
    var foot = root.querySelector('.tm-foot');
    if (foot) new IntersectionObserver(function (es, o) {
      if (es[0].isIntersecting) { foot.classList.add('in'); o.disconnect(); }
    }, { threshold: 0.4 }).observe(foot);
  } else {
    var f = root.querySelector('.tm-foot');
    if (f) f.classList.add('in');
  }

  // Depth: the dots drift against the pointer, the portrait and the card back tilt toward it.
  if (fine && !reduce) {
    var dots = root.querySelectorAll('.tm-hero > .tm-dots');
    var card = root.querySelector('.tm-cardback');
    window.addEventListener('pointermove', function (e) {
      var dx = e.clientX / window.innerWidth - 0.5;
      var dy = e.clientY / window.innerHeight - 0.5;
      dots.forEach(function (d) {
        var k = d.classList.contains('lime') ? 22 : -18;
        d.style.setProperty('--dx', (dx * k).toFixed(1) + 'px');
        d.style.setProperty('--dy', (dy * k).toFixed(1) + 'px');
      });
      if (frame) frame.style.transform = 'perspective(900px) rotateY(' + (dx * 10).toFixed(2) + 'deg) rotateX(' + (-dy * 8).toFixed(2) + 'deg)';
    }, { passive: true });
    if (card) {
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = 'perspective(1100px) rotateY(' + (x * 7).toFixed(2) + 'deg) rotateX(' + (-y * 6).toFixed(2) + 'deg)';
      });
      card.addEventListener('pointerleave', function () { card.style.transform = ''; });
    }
  }

  // Touch: each button plays its own animation, and every tap sends a lime ring.
  root.querySelectorAll('.tm-act').forEach(function (b) {
    b.addEventListener('pointerdown', function () {
      if (reduce) return;
      b.classList.remove('tap'); void b.offsetWidth; b.classList.add('tap');
      setTimeout(function () { b.classList.remove('tap'); }, 900);
    });
  });
  if (!reduce) document.addEventListener('pointerdown', function (e) {
    if (e.button !== 0) return;
    var r = document.createElement('span');
    r.className = 'tm-tap';
    r.style.left = e.clientX + 'px';
    r.style.top = e.clientY + 'px';
    root.appendChild(r);
    r.addEventListener('animationend', function () { r.remove(); });
  }, { passive: true });

  // Phone number types itself in once.
  var num = root.querySelector('.tm-num');
  if (num && !reduce) {
    var full = num.getAttribute('data-num') || num.textContent;
    num.textContent = full.replace(/\d/g, '0');
    setTimeout(function () {
      var k = 0;
      var digits = full.split('');
      var iv = setInterval(function () {
        k++;
        num.textContent = digits.map(function (ch, j) { return j < k || !/\d/.test(ch) ? ch : String((Math.random() * 10) | 0); }).join('');
        if (k >= digits.length) { clearInterval(iv); num.textContent = full; }
      }, 38);
    }, 2900);
  }

  // Save contact.
  root.querySelectorAll('[data-tm-save], .tm-bubble a').forEach(function (a) {
    a.addEventListener('click', function () {
      var s = root.querySelector('[data-tm-save]');
      if (s) { s.classList.add('done'); setTimeout(function () { s.classList.remove('done'); }, 2600); }
      toast('Abriendo tus contactos…');
    });
  });

  // Share.
  var share = root.querySelector('[data-tm-share]');
  if (share) share.addEventListener('click', function () {
    var url = share.getAttribute('data-url') || location.href;
    var title = share.getAttribute('data-title') || document.title;
    if (navigator.share) navigator.share({ title: title, url: url }).catch(function (err) { if (!err || err.name !== 'AbortError') copy(url); });
    else copy(url);
  });
  function copy(url) {
    if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { toast('Enlace copiado'); }, function () { window.prompt('Copia este enlace', url); });
    else window.prompt('Copia este enlace', url);
  }

  // "Mi QR" scrolls to the live card back.
  var qrLink = root.querySelector('.tm-qr');
  if (qrLink) qrLink.addEventListener('click', function (e) {
    var target = document.getElementById('tarjeta');
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
  });

  // Download the dot QR exactly as shown, with Gian embedded so the file stands alone.
  var dl = root.querySelector('[data-tm-download]');
  var svg = root.querySelector('[data-tm-qr]');
  if (dl && svg) dl.addEventListener('click', function () {
    var clone = svg.cloneNode(true);
    ['role', 'aria-label', 'data-tm-qr'].forEach(function (a) { clone.removeAttribute(a); });
    var img = clone.querySelector('[data-tm-gian]');
    function save() {
      if (img) img.removeAttribute('data-tm-gian');
      var blob = new Blob(['<?xml version="1.0" encoding="UTF-8"?>\n' + new XMLSerializer().serializeToString(clone)], { type: 'image/svg+xml' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = dl.getAttribute('data-tm-download') || 'qr.svg';
      document.body.appendChild(a);
      a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
      toast('QR descargado');
    }
    if (!img) return save();
    fetch(img.getAttribute('href')).then(function (r) { return r.blob(); }).then(function (b) {
      return new Promise(function (res) { var fr = new FileReader(); fr.onload = function () { res(fr.result); }; fr.readAsDataURL(b); });
    }).then(function (data) { img.setAttribute('href', data); save(); }).catch(save);
  });

  // Gian peeks at the end; tapping him jumps and reminds you to save the contact.
  var peek = root.querySelector('[data-tm-peek]');
  var bubble = root.querySelector('[data-tm-bubble]');
  if (peek) peek.addEventListener('click', function () {
    peek.classList.remove('jump'); void peek.offsetWidth; peek.classList.add('jump');
    if (bubble) { bubble.classList.add('on'); setTimeout(function () { bubble.classList.remove('on'); }, 4200); }
  });
})();
