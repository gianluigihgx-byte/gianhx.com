// GIANHX profile signal (plain JS). Interactions for the shared profile layer: share, QR dialog
// with SVG download, save-contact confirmation, button cascade, scroll reveals, tap rings.
(function () {
  var sig = document.querySelector('[data-sig]');
  if (!sig) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var toastEl = sig.querySelector('[data-sig-toast]');
  var timer = 0;
  function toast(text) {
    if (!toastEl) return;
    toastEl.textContent = text;
    toastEl.classList.add('on');
    clearTimeout(timer);
    timer = setTimeout(function () { toastEl.classList.remove('on'); }, 2400);
  }

  // Button cascade: space the entrance of each group's buttons.
  var groups = ['.estela .actions', '.estela .jump-links', '.ifg-page .body', '.insurance-page .quick-actions', '.insurance-page .secondary-actions',
    '.stand-quick', '.personal-profile .actions', '.personal-profile .links', '.profile-content .actions', '.med-primary-actions'];
  groups.forEach(function (sel) {
    document.querySelectorAll(sel).forEach(function (g) {
      g.querySelectorAll('a, button').forEach(function (el, k) { el.style.setProperty('--k', String(k)); });
    });
  });

  // Scroll reveals for content below the first screen (templates with their own reveal are left alone).
  if (!reduce && 'IntersectionObserver' in window) {
    var picks = document.querySelectorAll('.estela .content > section, .estela .content > article, .estela .news, .estela .booking, .estela .work, .estela .connect, .estela .details,' +
      '.ifg-page section, .insurance-page section, .insurance-page .location-card, .insurance-page .contact-details, .personal-profile .links, .personal-profile .intro, .profile-content .section');
    var targets = [];
    picks.forEach(function (el) {
      if (el.closest('.reveal') || el.classList.contains('reveal') || el.closest('[data-sig-reveal]')) return;
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
      el.setAttribute('data-sig-reveal', '');
      targets.push(el);
    });
    if (targets.length) {
      document.documentElement.classList.add('sig-js');
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add('sig-on'); io.unobserve(e.target); }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
      targets.forEach(function (t) { io.observe(t); });
    }
  }

  // Tap rings in the client's colour.
  if (!reduce) {
    document.addEventListener('pointerdown', function (e) {
      if (e.button !== 0) return;
      var ring = document.createElement('span');
      ring.className = 'sig-ring';
      ring.style.left = e.clientX + 'px';
      ring.style.top = e.clientY + 'px';
      sig.appendChild(ring);
      ring.addEventListener('animationend', function () { ring.remove(); });
    }, { passive: true });
  }

  // Share: system sheet, or copy the link.
  var share = sig.querySelector('[data-sig-share]');
  if (share) share.addEventListener('click', function () {
    var url = share.getAttribute('data-url') || location.href;
    var title = share.getAttribute('data-title') || document.title;
    if (navigator.share) {
      navigator.share({ title: title, url: url }).catch(function (err) { if (!err || err.name !== 'AbortError') copy(url); });
    } else copy(url);
  });
  function copy(url) {
    if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { toast('Enlace copiado'); }, function () { window.prompt('Copia este enlace', url); });
    else window.prompt('Copia este enlace', url);
  }

  // QR dialog + SVG download (the file is the exact code shown, quiet zone included).
  var dialog = sig.querySelector('[data-sig-dialog]');
  var openQr = sig.querySelector('[data-sig-qr]');
  if (dialog && openQr) {
    openQr.addEventListener('click', function () { dialog.showModal(); });
    dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });
    var dl = dialog.querySelector('[data-sig-download]');
    var svg = dialog.querySelector('[data-sig-svg]');
    if (dl && svg) dl.addEventListener('click', function () {
      var clone = svg.cloneNode(true);
      clone.removeAttribute('role');
      clone.removeAttribute('aria-label');
      clone.removeAttribute('data-sig-svg');
      var blob = new Blob(['<?xml version="1.0" encoding="UTF-8"?>\n' + clone.outerHTML], { type: 'image/svg+xml' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = dl.getAttribute('data-sig-download') || 'qr.svg';
      document.body.appendChild(a);
      a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
      toast('QR descargado');
    });
  }

  // Save contact confirmation.
  var save = sig.querySelector('.sig-save');
  if (save) save.addEventListener('click', function () { toast('Abriendo tus contactos…'); });
})();
