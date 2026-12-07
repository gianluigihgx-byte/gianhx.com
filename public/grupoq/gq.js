// Grupo Q agent profile (plain JS): intro skip, brand tabs, financing checklist that writes the
// WhatsApp message of what is missing, star rating sent by WhatsApp, share, scroll reveals.
(function () {
  var root = document.querySelector('[data-gq]');
  if (!root) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var phone = root.getAttribute('data-phone'), first = root.getAttribute('data-first'), name = root.getAttribute('data-name');
  var wa = function (t) { return 'https://wa.me/' + phone + '?text=' + encodeURIComponent(t); };

  var intro = root.querySelector('[data-gq-intro]');
  if (intro) {
    if (reduce) intro.remove();
    else {
      intro.addEventListener('click', function () { intro.classList.add('skip'); root.style.setProperty('--enter', '0.1s'); });
      intro.addEventListener('animationend', function (e) { if (e.target === intro) intro.remove(); });
    }
  }

  var toastEl = root.querySelector('[data-gq-toast]'), tt = 0;
  function toast(m) { if (!toastEl) return; toastEl.textContent = m; toastEl.classList.add('on'); clearTimeout(tt); tt = setTimeout(function () { toastEl.classList.remove('on'); }, 2200); }

  // tabs (brands) and segments (financing): one generic switcher
  function tabs(btnAttr, paneSel) {
    var btns = root.querySelectorAll('[' + btnAttr + ']');
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        btns.forEach(function (x) {
          var on = x === b;
          x.setAttribute('aria-selected', on ? 'true' : 'false');
          var pane = document.getElementById(x.getAttribute('aria-controls'));
          if (pane) pane.hidden = !on;
        });
      });
    });
  }
  tabs('data-gq-tab'); tabs('data-gq-seg');

  // checklist → progress + the message of what is still missing
  root.querySelectorAll('[data-gq-docs]').forEach(function (box) {
    var inputs = box.querySelectorAll('input[type=checkbox]'), have = box.querySelector('[data-gq-have]'), fill = box.querySelector('[data-gq-fill]'), send = box.querySelector('[data-gq-send]');
    function update() {
      var missing = [], n = 0;
      inputs.forEach(function (i) { if (i.checked) n++; else missing.push(i.value); });
      have.textContent = n; fill.style.width = (n / inputs.length * 100) + '%';
      var seg = box.getAttribute('data-name').toLowerCase();
      var text = 'Hola, ' + first + '. Quiero financiar como ' + seg + '. ' + (missing.length ? 'Ya tengo ' + n + ' de ' + inputs.length + ' documentos. Me faltan: ' + missing.join(', ') + '.' : 'Ya tengo todos los documentos.');
      send.href = wa(text);
      send.textContent = missing.length ? 'Enviar lo que me falta' : 'Avisar que tengo todo';
    }
    inputs.forEach(function (i) { i.addEventListener('change', update); });
    update();
  });

  // rating
  var stars = root.querySelectorAll('[data-gq-stars] button'), rate = root.querySelector('[data-gq-rate]'), note = root.querySelector('[data-gq-comment]'), score = 0;
  function writeRate() {
    if (!rate) return;
    rate.setAttribute('aria-disabled', score ? 'false' : 'true');
    var c = note && note.value.trim();
    rate.href = wa('Hola, ' + first + '. Califico tu atención con ' + score + ' de 5 estrellas.' + (c ? ' Comentario: ' + c : ''));
  }
  stars.forEach(function (s) {
    s.addEventListener('click', function () {
      score = +s.getAttribute('data-n');
      stars.forEach(function (x) { var on = +x.getAttribute('data-n') <= score; x.classList.toggle('on', on); x.setAttribute('aria-checked', +x.getAttribute('data-n') === score ? 'true' : 'false'); });
      writeRate();
    });
  });
  if (note) note.addEventListener('input', writeRate);
  if (rate) rate.addEventListener('click', function () { toast('¡Gracias por tu calificación!'); });

  var share = root.querySelector('[data-gq-share]');
  if (share) share.addEventListener('click', function () {
    var url = share.getAttribute('data-url');
    if (navigator.share) navigator.share({ title: name + ' · Grupo Q', url: url }).catch(function () {});
    else if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { toast('Enlace copiado'); });
  });

  if (!reduce && 'IntersectionObserver' in window) {
    root.classList.add('gq-js');
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } }); }, { threshold: .12 });
    root.querySelectorAll('[data-gq-reveal]').forEach(function (el) { io.observe(el); });
  }
})();
