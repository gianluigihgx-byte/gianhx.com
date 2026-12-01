// GIANHX profile interactions (plain JS, loaded only by the GHX profile design).
// GHX profile interactions: scroll reveals, a tap ripple and per-button animation on touch,
// "save contact" confirmation, share sheet (or copy link), QR dialog and the avatar tilt.
const root = document.querySelector('.ghx');
if (root) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const toastEl = root.querySelector('[data-toast]');
  let toastTimer = 0;
  const toast = (text) => {
    if (!toastEl) return;
    toastEl.textContent = text;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toastEl.classList.remove('is-on'), 2400);
  };

  // Elements appear as they scroll into view.
  const reveals = root.querySelectorAll('[data-reveal]');
  if (reduce || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('is-in'));
  } else {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      }),
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
    );
    reveals.forEach((el) => io.observe(el));
  }

  // Touch screens have no hover: each button plays its own animation on tap, plus a ripple.
  root.querySelectorAll('.act').forEach((btn) => {
    btn.addEventListener('pointerdown', (e) => {
      if (reduce) return;
      const r = btn.getBoundingClientRect();
      const dot = document.createElement('span');
      dot.className = 'tap';
      dot.style.left = `${e.clientX - r.left}px`;
      dot.style.top = `${e.clientY - r.top}px`;
      btn.append(dot);
      dot.addEventListener('animationend', () => dot.remove());
      btn.classList.remove('is-tapped');
      void btn.offsetWidth;
      btn.classList.add('is-tapped');
      window.setTimeout(() => btn.classList.remove('is-tapped'), 900);
    });
  });

  // Save contact: the link opens the inline vCard; confirm visually.
  root.querySelectorAll('[data-save]').forEach((a) =>
    a.addEventListener('click', () => {
      a.classList.add('is-saved');
      toast('Abriendo tus contactos…');
      window.setTimeout(() => a.classList.remove('is-saved'), 2800);
    }),
  );

  // Share: system sheet when available, otherwise copy the link.
  root.querySelectorAll('[data-share]').forEach((b) =>
    b.addEventListener('click', async () => {
      const url = b.dataset.url ?? location.href;
      const title = b.dataset.title ?? document.title;
      if (navigator.share) {
        try {
          await navigator.share({ title, url });
          return;
        } catch (e) {
          if (e && e.name === 'AbortError') return;
        }
      }
      try {
        await navigator.clipboard.writeText(url);
        toast('Enlace copiado');
      } catch {
        window.prompt('Copia este enlace', url);
      }
    }),
  );

  // QR dialog
  const dialog = root.querySelector('[data-qr]');
  root.querySelectorAll('[data-qr-open]').forEach((b) => b.addEventListener('click', () => dialog?.showModal()));
  dialog?.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });

  // The avatar leans toward the pointer (mouse only).
  const avatar = root.querySelector('[data-tilt]');
  if (avatar && !reduce && window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener('pointermove', (e) => {
      const r = avatar.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / window.innerWidth;
      const dy = (e.clientY - (r.top + r.height / 2)) / window.innerHeight;
      avatar.style.transform = `perspective(600px) rotateY(${(dx * 18).toFixed(2)}deg) rotateX(${(-dy * 14).toFixed(2)}deg)`;
    });
  }
}
