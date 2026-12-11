// GIANHX · CEO profile (plain JS): wake-up terminal, code rain, name decode, reveals, taps,
// share, save, dot-QR download, Gian peeking. Every effect stops under reduced motion.
(function () {
  var root = document.querySelector('[data-ceo]');
  if (!root) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var EN = document.documentElement.lang === 'en';
  var at = function (es, en) { return EN ? en : es; };
  var fine = window.matchMedia('(pointer: fine)').matches;
  var GLYPHS = 'GIANHX01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワン0123456789⌁◇';
  var pick = function () { return GLYPHS[(Math.random() * GLYPHS.length) | 0]; };

  // ── code rain on a canvas; pauses when off screen or the tab is hidden ──
  function Rain(canvas, opts) {
    var ctx = canvas.getContext('2d');
    var size = opts.size || 16, color = opts.color || '#9dff4f', head = opts.head || '#eaffd0', fade = opts.fade || 0.08;
    var drops = [], cols = 0, w = 0, h = 0, running = false, onScreen = true, last = 0, frameMs = 1000 / (opts.fps || 24);
    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = Math.max(1, w * dpr); canvas.height = Math.max(1, h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / size);
      drops = [];
      for (var c = 0; c < cols; c++) drops.push(opts.full ? Math.random() * h / size : -Math.random() * (h / size) * (opts.spread || 1));
      ctx.fillStyle = '#000'; ctx.fillRect(0, 0, w, h);
    }
    function frame(t) {
      if (!running) return;
      requestAnimationFrame(frame);
      if (t - last < frameMs) return;
      last = t;
      ctx.fillStyle = 'rgba(0,0,0,' + fade + ')';
      ctx.fillRect(0, 0, w, h);
      ctx.font = '600 ' + size + 'px ui-monospace, Menlo, Consolas, monospace';
      for (var c = 0; c < cols; c++) {
        var y = drops[c] * size;
        if (y > 0) {
          ctx.fillStyle = color;
          ctx.fillText(pick(), c * size, y - size);
          ctx.fillStyle = head;
          ctx.fillText(pick(), c * size, y);
        }
        drops[c] += opts.speed || 1;
        if (y > h && Math.random() > 0.975) drops[c] = 0;
      }
    }
    function start() { if (running || !onScreen || document.hidden) return; running = true; requestAnimationFrame(frame); }
    function stop() { running = false; }
    resize();
    window.addEventListener('resize', function () { resize(); });
    document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { onScreen = es[0].isIntersecting; onScreen ? start() : stop(); }).observe(canvas);
    return { start: start, stop: stop };
  }

  var canvases = {};
  root.querySelectorAll('canvas[data-rain]').forEach(function (c) { canvases[c.getAttribute('data-rain')] = c; });
  if (!reduce) {
    if (canvases.hero) Rain(canvases.hero, { size: 16, fade: 0.09, spread: 1.4 }).start();
    if (canvases.portrait) Rain(canvases.portrait, { size: 13, fade: 0.1, full: true, color: '#7fe33a' }).start();
    if (canvases.card) Rain(canvases.card, { size: 14, fade: 0.1, full: true }).start();
  }

  // ── wake-up terminal: types three lines, then the rain floods in; tap to skip ──
  var boot = root.querySelector('[data-boot]');
  var cardIntro = root.querySelector('[data-cardintro]');
  if (cardIntro) {
    if (reduce) cardIntro.remove();
    else cardIntro.addEventListener('animationend', function (e) { if (e.target === cardIntro) cardIntro.remove(); });
  }
  if (boot) {
    if (reduce) boot.remove();
    else {
      var bootRain = canvases.boot ? Rain(canvases.boot, { size: 18, fade: 0.06, speed: 1.6, spread: 0.3 }) : null;
      setTimeout(function () { if (bootRain) bootRain.start(); }, 1500);
      var lines = boot.querySelectorAll('[data-type]');
      var at = 80;
      lines.forEach(function (p) {
        var text = p.getAttribute('data-type');
        setTimeout(function () {
          p.classList.add('typing');
          var k = 0;
          var iv = setInterval(function () {
            p.textContent = text.slice(0, ++k);
            if (k >= text.length) { clearInterval(iv); setTimeout(function () { p.classList.remove('typing'); }, 120); }
          }, 32);
        }, at);
        at += text.length * 32 + 240;
      });
      // Tap skips the terminal and the card: the profile comes in right away.
      boot.addEventListener('click', function () {
        boot.classList.add('skip');
        if (cardIntro) cardIntro.classList.add('skip');
        root.style.setProperty('--enter', '0.15s');
      });
      boot.addEventListener('animationend', function (e) {
        if (e.target === boot) setTimeout(function () { if (bootRain) bootRain.stop(); boot.remove(); }, 50);
      });
    }
  }

  // ── the name decodes out of the rain, letter by letter ──
  var enter = reduce ? 0 : 5350;
  var chars = root.querySelectorAll('.ceo-ch');
  if (!reduce && chars.length) {
    chars.forEach(function (ch) { ch.classList.add('decoding'); ch.textContent = pick(); });
    var t0 = 0;
    setTimeout(function () {
      t0 = performance.now();
      var total = chars.length;
      (function tick(now) {
        var done = 0;
        chars.forEach(function (ch, idx) {
          var lockAt = 260 + idx * 55;
          if (now - t0 >= lockAt) {
            if (ch.classList.contains('decoding')) { ch.classList.remove('decoding'); ch.textContent = ch.getAttribute('data-final'); ch.classList.add('locked'); }
            done++;
          } else if (Math.random() > 0.45) ch.textContent = pick();
        });
        if (done < total) requestAnimationFrame(tick);
      })(t0);
    }, enter + 350);
  }

  // phone number decodes once
  var num = root.querySelector('[data-decode]');
  if (num && !reduce) {
    var full = num.textContent;
    num.textContent = full.replace(/\d/g, '0');
    setTimeout(function () {
      var k = 0, digits = full.split('');
      var iv = setInterval(function () {
        k++;
        num.textContent = digits.map(function (c, j) { return j < k || !/\d/.test(c) ? c : String((Math.random() * 10) | 0); }).join('');
        if (k >= digits.length) { clearInterval(iv); num.textContent = full; }
      }, 40);
    }, enter + 1300);
  }

  // viewfinder keeps a slow re-lock pulse once it lands
  var frame = root.querySelector('.ceo-frame');
  if (frame && !reduce) setTimeout(function () { frame.classList.add('is-locked'); }, enter + 1500);

  // ── reveals ──
  if (!reduce && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('ceo-js');
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } });
    }, { threshold: 0.15, rootMargin: '0px 0px -30px 0px' });
    root.querySelectorAll('[data-ceo-reveal]').forEach(function (el) { io.observe(el); });
    var foot = root.querySelector('.ceo-foot');
    if (foot) new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { foot.classList.add('in'); o.disconnect(); } }, { threshold: 0.4 }).observe(foot);
  } else {
    var f = root.querySelector('.ceo-foot');
    if (f) f.classList.add('in');
  }

  // ── depth on pointer ──
  if (fine && !reduce) {
    var dots = root.querySelectorAll('.ceo-hero > .ceo-dots');
    var card = root.querySelector('.ceo-card');
    window.addEventListener('pointermove', function (e) {
      var dx = e.clientX / window.innerWidth - 0.5, dy = e.clientY / window.innerHeight - 0.5;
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
        var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = 'perspective(1100px) rotateY(' + (x * 7).toFixed(2) + 'deg) rotateX(' + (-y * 6).toFixed(2) + 'deg)';
      });
      card.addEventListener('pointerleave', function () { card.style.transform = ''; });
    }
  }

  // ── taps: buttons animate, and every tap scatters a few code glyphs ──
  root.querySelectorAll('.ceo-act').forEach(function (b) {
    b.addEventListener('pointerdown', function () {
      if (reduce) return;
      b.classList.remove('tap'); void b.offsetWidth; b.classList.add('tap');
      setTimeout(function () { b.classList.remove('tap'); }, 900);
    });
  });
  if (!reduce) document.addEventListener('pointerdown', function (e) {
    if (e.button !== 0) return;
    for (var n = 0; n < 6; n++) {
      var g = document.createElement('span');
      g.className = 'ceo-tap';
      g.textContent = pick();
      var a = (Math.PI * 2 * n) / 6 + Math.random() * 0.6;
      g.style.left = e.clientX + 'px';
      g.style.top = e.clientY + 'px';
      g.style.setProperty('--tx', (Math.cos(a) * 46).toFixed(0) + 'px');
      g.style.setProperty('--ty', (Math.sin(a) * 46).toFixed(0) + 'px');
      root.appendChild(g);
      g.addEventListener('animationend', function () { this.remove(); });
    }
  }, { passive: true });

  // ── toast, save, share, QR ──
  var toastEl = root.querySelector('[data-ceo-toast]'), tt = 0;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg; toastEl.classList.add('on');
    clearTimeout(tt); tt = setTimeout(function () { toastEl.classList.remove('on'); }, 2400);
  }
  root.querySelectorAll('[data-ceo-save], .ceo-save-alt, .ceo-bubble a').forEach(function (a) {
    a.addEventListener('click', function () {
      var s = root.querySelector('[data-ceo-save]');
      if (s) { s.classList.add('done'); setTimeout(function () { s.classList.remove('done'); }, 2600); }
      toast(at('Abriendo tus contactos…', 'Opening your contacts…'));
    });
  });
  var share = root.querySelector('[data-ceo-share]');
  function copy(url) {
    if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { toast(at('Enlace copiado', 'Link copied')); }, function () { window.prompt(at('Copia este enlace', 'Copy this link'), url); });
    else window.prompt(at('Copia este enlace', 'Copy this link'), url);
  }
  if (share) share.addEventListener('click', function () {
    var url = share.getAttribute('data-url') || location.href, title = share.getAttribute('data-title') || document.title;
    if (navigator.share) navigator.share({ title: title, url: url }).catch(function (err) { if (!err || err.name !== 'AbortError') copy(url); });
    else copy(url);
  });
  var qrLink = root.querySelector('.ceo-qr');
  if (qrLink) qrLink.addEventListener('click', function (e) {
    var target = document.getElementById('tarjeta');
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
  });
  var dl = root.querySelector('[data-ceo-download]'), svg = root.querySelector('[data-ceo-qr]');
  if (dl && svg) dl.addEventListener('click', function () {
    var clone = svg.cloneNode(true);
    ['role', 'aria-label', 'data-ceo-qr'].forEach(function (a) { clone.removeAttribute(a); });
    var img = clone.querySelector('[data-ceo-gian]');
    function save() {
      if (img) img.removeAttribute('data-ceo-gian');
      var blob = new Blob(['<?xml version="1.0" encoding="UTF-8"?>\n' + new XMLSerializer().serializeToString(clone)], { type: 'image/svg+xml' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = dl.getAttribute('data-ceo-download') || 'qr.svg';
      document.body.appendChild(a); a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
      toast(at('QR descargado', 'QR downloaded'));
    }
    if (!img) return save();
    fetch(img.getAttribute('href')).then(function (r) { return r.blob(); }).then(function (b) {
      return new Promise(function (res) { var fr = new FileReader(); fr.onload = function () { res(fr.result); }; fr.readAsDataURL(b); });
    }).then(function (data) { img.setAttribute('href', data); save(); }).catch(save);
  });

  // ── follow the orange cat ──
  var peek = root.querySelector('[data-ceo-peek]'), bubble = root.querySelector('[data-ceo-bubble]');
  if (peek) peek.addEventListener('click', function () {
    peek.classList.remove('jump'); void peek.offsetWidth; peek.classList.add('jump');
    if (bubble) { bubble.classList.add('on'); setTimeout(function () { bubble.classList.remove('on'); }, 4200); }
  });
})();
