// Armónico Restobar — interactions: welcome screen (once per visit), sticky category bar with a
// sliding pill and scrollspy, search, reveals, and the dish "carta" (shared element transition,
// deep link #platillo-…, previous/next, swipe down to close, back button closes it).
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var doc = document.documentElement;

  // ── welcome ──
  var welcome = document.querySelector('[data-arm-welcome]');
  if (welcome && !doc.classList.contains('arm-seen') && !reduce) {
    var t0 = performance.now(), done = false;
    var finish = function () {
      if (done) return; done = true;
      try { sessionStorage.setItem('arm-welcome', '1'); } catch (e) {}
      welcome.classList.add('settle');
      setTimeout(function () { welcome.classList.add('open'); }, 380);
      setTimeout(function () { welcome.remove(); }, 1300);
    };
    var ready = function () { setTimeout(finish, Math.max(0, 1500 - (performance.now() - t0))); };
    if (document.readyState === 'complete') ready(); else window.addEventListener('load', ready);
    setTimeout(finish, 3200);
    welcome.addEventListener('click', finish);
  } else if (welcome) {
    welcome.remove();
  }

  // ── premium details ──
  function splitWords(el) {
    if (!el || el.classList.contains('arm-split')) return;
    var i = 0;
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (c) {
        if (c.nodeType === 3) {
          var parts = c.textContent.split(/(\s+)/), frag = document.createDocumentFragment();
          parts.forEach(function (part) {
            if (!part) return;
            if (!part.trim()) { frag.appendChild(document.createTextNode(part)); return; }
            var w = document.createElement('span'); w.className = 'w';
            var inner = document.createElement('span'); inner.textContent = part; inner.style.setProperty('--i', String(i++));
            w.appendChild(inner); frag.appendChild(w);
          });
          c.parentNode.replaceChild(frag, c);
        } else if (c.nodeType === 1 && c.tagName !== 'IMG' && c.tagName !== 'svg') walk(c);
      });
    })(el);
    el.classList.add('arm-split');
  }
  window.armSplitWords = splitWords;

  // photos: fade in once loaded (cached ones too)
  function softImage(img) {
    if (!img || img.classList.contains('arm-img')) return;
    img.classList.add('arm-img');
    var done = function () { requestAnimationFrame(function () { img.classList.add('loaded'); }); };
    if (img.complete && img.naturalWidth) done(); else { img.addEventListener('load', done); img.addEventListener('error', done); }
  }
  if (!reduce) document.querySelectorAll('.arm-dish-photo img, .arm-hero-photo img, .arm-cat-card img').forEach(softImage);

  // buttons: label rolls up on hover
  document.querySelectorAll('.arm-btn').forEach(function (b) {
    if (b.children.length || !b.textContent.trim() || reduce) return;
    var t = b.textContent.trim();
    b.textContent = '';
    var roll = document.createElement('span'); roll.className = 'arm-roll';
    var a = document.createElement('span'); a.textContent = t;
    var c = document.createElement('span'); c.textContent = t; c.setAttribute('aria-hidden', 'true');
    roll.appendChild(a); roll.appendChild(c); b.appendChild(roll);
  });

  // stars light one by one
  if (!reduce) document.querySelectorAll('.arm-stars').forEach(function (p) {
    var n = p.textContent.trim().length; p.textContent = '';
    for (var k = 0; k < n; k++) { var st = document.createElement('span'); st.className = 's'; st.textContent = '★'; st.style.setProperty('--s', String(k)); p.appendChild(st); }
    p.classList.add('arm-js-stars');
  });

  // headings: words rise as they enter
  if (!reduce) {
    var heads = document.querySelectorAll('.arm-menu-header h1, .arm-section > h2, .arm-visit h2, .arm-section-head h2');
    heads.forEach(splitWords);
    var hero = document.querySelector('.arm-menu-header h1');
    if (hero) requestAnimationFrame(function () { hero.classList.add('is-in'); });
    if ('IntersectionObserver' in window) {
      var hio = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); hio.unobserve(e.target); } });
      }, { threshold: 0.3 });
      heads.forEach(function (h) { if (h !== hero) hio.observe(h); });
    }
  }

  // ── reveals ──
  if (!reduce && 'IntersectionObserver' in window) {
    doc.classList.add('arm-js');
    document.querySelectorAll('.arm-section h2, .arm-category-grid, .arm-visit, .arm-reviews').forEach(function (el) { el.classList.add('arm-reveal'); });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { threshold: 0.1, rootMargin: '0px 0px -20px 0px' });
    document.querySelectorAll('.arm-dish, .arm-section-head, .arm-reveal').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('.arm-section-head').forEach(function (el) { el.classList.add('is-in'); });
  }

  // ── sticky toolbar: stuck border, sliding pill, scrollspy ──
  var toolbar = document.querySelector('[data-arm-toolbar]');
  var nav = toolbar && toolbar.querySelector('.arm-menu-nav');
  var pill = nav && nav.querySelector('.arm-nav-pill');
  var chips = nav ? Array.prototype.slice.call(nav.querySelectorAll('a[data-cat]')) : [];
  function setActive(slug) {
    chips.forEach(function (a) {
      var on = a.getAttribute('data-cat') === slug;
      a.classList.toggle('on', on);
      if (on) {
        if (pill) { pill.style.opacity = '1'; pill.style.width = a.offsetWidth + 'px'; pill.style.transform = 'translateX(' + a.offsetLeft + 'px)'; }
        var left = a.offsetLeft - (nav.clientWidth - a.offsetWidth) / 2;
        nav.scrollTo({ left: left, behavior: reduce ? 'auto' : 'smooth' });
      }
    });
  }
  if (toolbar && 'IntersectionObserver' in window) {
    var sentinel = document.createElement('span');
    toolbar.parentNode.insertBefore(sentinel, toolbar);
    new IntersectionObserver(function (es) { toolbar.classList.toggle('stuck', !es[0].isIntersecting); }).observe(sentinel);
    var spy = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) setActive(e.target.getAttribute('data-section')); });
    }, { rootMargin: '-35% 0px -60% 0px' });
    document.querySelectorAll('[data-section]').forEach(function (s) { spy.observe(s); });
  }

  // ── search ──
  var search = document.querySelector('[data-arm-search]');
  var empty = document.querySelector('[data-arm-empty]');
  var norm = function (s) { return (s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); };
  if (search) search.addEventListener('input', function () {
    var q = norm(search.value.trim());
    var any = false;
    document.querySelectorAll('[data-section]').forEach(function (sec) {
      var shown = 0;
      sec.querySelectorAll('.arm-dish').forEach(function (d) {
        var hit = !q || norm(d.dataset.title + ' ' + d.dataset.description + ' ' + d.dataset.category).indexOf(q) !== -1;
        d.hidden = !hit;
        if (hit) { shown++; d.classList.add('is-in'); }
      });
      sec.hidden = q !== '' && shown === 0;
      if (shown) any = true;
    });
    if (empty) empty.hidden = any;
  });

  // ── the carta ──
  var carta = document.querySelector('[data-arm-carta]');
  if (!carta) return;
  var dishes = Array.prototype.slice.call(document.querySelectorAll('.arm-dish'));
  var $ = function (sel) { return carta.querySelector(sel); };
  var img = $('[data-arm-c-img]'), photoBox = $('.arm-carta-photo');
  var current = -1, openedByPush = false;
  var wa = carta.getAttribute('data-wa') || '';
  var toastEl = document.querySelector('[data-arm-toast]'), tt = 0;
  function toast(m) { if (!toastEl) return; toastEl.textContent = m; toastEl.classList.add('on'); clearTimeout(tt); tt = setTimeout(function () { toastEl.classList.remove('on'); }, 2200); }
  function visibleList() { return dishes.filter(function (d) { return !d.hidden; }); }

  function fill(d) {
    var ds = d.dataset;
    if (!reduce) { img.classList.add('arm-img'); img.classList.remove('loaded'); img.onload = function () { requestAnimationFrame(function () { img.classList.add('loaded'); }); }; }
    img.src = ds.image || '';
    if (!reduce && img.complete && img.naturalWidth) img.classList.add('loaded');
    img.alt = ds.title || '';
    photoBox.hidden = !ds.image;
    var thumb = d.querySelector('.arm-dish-photo img');
    photoBox.classList.toggle('packaged', !!(thumb && thumb.classList.contains('arm-packaged')));
    $('[data-arm-c-cat]').textContent = ds.category || '';
    var titleEl = $('[data-arm-c-title]');
    titleEl.textContent = ds.title || '';
    titleEl.classList.remove('arm-split');
    if (!reduce) splitWords(titleEl);
    $('[data-arm-c-price]').textContent = ds.price || '';
    var desc = $('[data-arm-c-desc]');
    desc.textContent = ds.description || '';
    desc.hidden = !ds.description;
    var msg = 'Hola, Armónico. Me interesa: ' + ds.title + ' (' + ds.price + ').';
    $('[data-arm-c-wa]').href = wa + (wa.indexOf('?') === -1 ? '?' : '&') + 'text=' + encodeURIComponent(msg);
    var list = visibleList(), pos = list.indexOf(d);
    $('[data-arm-c-pos]').textContent = (pos + 1) + ' de ' + list.length;
    $('[data-arm-prev]').disabled = pos <= 0;
    $('[data-arm-next]').disabled = pos >= list.length - 1;
    current = dishes.indexOf(d);
  }

  function open(d, push) {
    var thumb = d.querySelector('.arm-dish-photo img');
    var show = function () {
      fill(d);
      if (!carta.open) carta.showModal();
      carta.scrollTop = 0;
      var card = $('.arm-carta-card'); if (card) card.scrollTop = 0;
    };
    if (push !== false) { history.pushState({ armCarta: true }, '', '#' + d.id); openedByPush = true; }
    if (document.startViewTransition && thumb && !reduce && !carta.open) {
      thumb.style.viewTransitionName = 'arm-dish-photo';
      var vt = document.startViewTransition(function () { thumb.style.viewTransitionName = ''; img.style.viewTransitionName = 'arm-dish-photo'; show(); });
      vt.finished.finally(function () { img.style.viewTransitionName = ''; });
    } else show();
  }

  function close(fromPop) {
    if (!carta.open) return;
    carta.classList.add('closing');
    setTimeout(function () { carta.classList.remove('closing'); carta.close(); }, reduce ? 0 : 240);
    if (!fromPop && openedByPush) { openedByPush = false; history.back(); }
    else if (!fromPop) history.replaceState(null, '', location.pathname + location.search);
  }

  function step(dir) {
    var list = visibleList(), pos = list.indexOf(dishes[current]), next = list[pos + dir];
    if (!next) return;
    carta.style.setProperty('--dir', (dir > 0 ? 16 : -16) + 'px');
    carta.classList.remove('swap'); void carta.offsetWidth; carta.classList.add('swap');
    fill(next);
    history.replaceState({ armCarta: true }, '', '#' + next.id);
  }

  dishes.forEach(function (d) {
    var btn = d.querySelector('.arm-dish-open');
    if (btn) btn.addEventListener('click', function () { open(d); });
  });
  $('[data-arm-close]').addEventListener('click', function () { close(false); });
  carta.addEventListener('cancel', function (e) { e.preventDefault(); close(false); });
  carta.addEventListener('click', function (e) { if (e.target === carta) close(false); });
  $('[data-arm-prev]').addEventListener('click', function () { step(-1); });
  $('[data-arm-next]').addEventListener('click', function () { step(1); });
  carta.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); });
  window.addEventListener('popstate', function () { if (carta.open) { openedByPush = false; close(true); } });

  $('[data-arm-share]').addEventListener('click', function () {
    var d = dishes[current]; if (!d) return;
    var url = location.origin + location.pathname + '#' + d.id;
    var title = d.dataset.title + ' · Armónico Restobar';
    if (navigator.share) navigator.share({ title: title, url: url }).catch(function () {});
    else if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { toast('Enlace copiado'); });
  });

  // swipe: down closes (phones), left/right moves between dishes
  var card = $('.arm-carta-card'), sx = 0, sy = 0, dy = 0, tracking = false;
  card.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; dy = 0; tracking = card.scrollTop <= 0; }, { passive: true });
  card.addEventListener('touchmove', function (e) {
    if (!tracking) return;
    dy = e.touches[0].clientY - sy;
    if (dy > 0 && Math.abs(dy) > Math.abs(e.touches[0].clientX - sx)) card.style.transform = 'translateY(' + dy + 'px)';
  }, { passive: true });
  card.addEventListener('touchend', function (e) {
    var dx = e.changedTouches[0].clientX - sx;
    card.style.transform = '';
    if (tracking && dy > 110) close(false);
    else if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
    tracking = false;
  });

  // deep link: /menu#platillo-… opens that dish's carta
  if (/^#platillo-/.test(location.hash)) {
    var target = document.getElementById(location.hash.slice(1));
    if (target && target.classList.contains('arm-dish')) {
      var go = function () { target.scrollIntoView({ block: 'center' }); open(target, false); };
      if (doc.classList.contains('arm-seen') || reduce) setTimeout(go, 200); else setTimeout(go, 2300);
    }
  }
})();
