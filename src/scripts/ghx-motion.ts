// GIANHX motion layer — "la señal". Progressive enhancement only: without JS (or with reduced
// motion) every page reads exactly as written; nothing here changes a link or the content.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(pointer: fine)').matches;

/** Wraps each word of an element in a mask, keeping inner markup (spans, strong, br) intact. */
export function splitWords(el: HTMLElement, start = 0): number {
  let i = start;
  const walk = (node: Node) => {
    for (const child of [...node.childNodes]) {
      if (child.nodeType === Node.TEXT_NODE) {
        const parts = (child.textContent ?? '').split(/(\s+)/);
        if (!parts.some((p) => p.trim())) continue;
        const frag = document.createDocumentFragment();
        for (const part of parts) {
          if (!part) continue;
          if (!part.trim()) { frag.append(document.createTextNode(part)); continue; }
          const w = document.createElement('span');
          w.className = 'w';
          const inner = document.createElement('span');
          inner.textContent = part;
          inner.style.setProperty('--i', String(i++));
          w.append(inner);
          frag.append(w);
        }
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE && !['BR', 'SVG', 'IMG'].includes((child as Element).tagName)) {
        walk(child);
      }
    }
  };
  walk(el);
  el.classList.add('ghx-split');
  return i;
}

if (!reduce) {
  // Headlines: word-by-word mask reveal as they enter the viewport.
  const heads = document.querySelectorAll<HTMLElement>('.page-hero h1, .section-head h2, .cta-band h2, .scene h2, .panel > h2, .path-card h3, [data-split]');
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) {
      e.target.classList.add('lit');
      e.target.closest('.page-hero')?.classList.add('lit');
      io.unobserve(e.target);
    }
  }, { threshold: 0.2 });
  heads.forEach((h) => { if (!h.closest('.hero')) { splitWords(h); io.observe(h); } });

  // Every tap sends out a signal ring.
  addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    for (const cls of ['ghx-tap', 'ghx-tap two']) {
      const ring = document.createElement('span');
      ring.className = cls;
      ring.style.left = `${e.clientX}px`;
      ring.style.top = `${e.clientY}px`;
      document.body.append(ring);
      ring.addEventListener('animationend', () => ring.remove());
    }
  }, { passive: true });

  // Header tucks away while reading down, returns on the way up; progress line along its edge.
  const header = document.querySelector<HTMLElement>('.site-header');
  if (header) {
    const bar = document.createElement('span');
    bar.className = 'ghx-progress';
    header.append(bar);
    let last = scrollY;
    let ticking = false;
    const onScroll = () => {
      const y = scrollY;
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.setProperty('--p', String(max > 0 ? Math.min(1, y / max) : 0));
      const menuOpen = document.getElementById('nav-links')?.classList.contains('open');
      header.classList.toggle('is-tucked', !menuOpen && y > 140 && y > last + 4);
      if (y < last - 4 || y < 140) header.classList.remove('is-tucked');
      last = y;
      ticking = false;
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
    onScroll();
  }

  if (fine) {
    // Cursor halo that grows over anything pressable.
    const halo = document.createElement('span');
    halo.className = 'ghx-cursor';
    document.body.append(halo);
    let x = innerWidth / 2, y = innerHeight / 2, hx = x, hy = y;
    addEventListener('pointermove', (e) => {
      x = e.clientX; y = e.clientY;
      halo.classList.add('on');
      halo.classList.toggle('hot', !!(e.target as Element).closest?.('a, button, [role="button"], input, textarea, select, label'));
    }, { passive: true });
    document.addEventListener('pointerleave', () => halo.classList.remove('on'));
    const loop = () => {
      hx += (x - hx) * 0.22; hy += (y - hy) * 0.22;
      halo.style.transform = `translate3d(${hx.toFixed(1)}px, ${hy.toFixed(1)}px, 0)`;
      requestAnimationFrame(loop);
    };
    loop();

    // Cards: an edge light follows the pointer.
    document.querySelectorAll<HTMLElement>('.service-card, .project-card, .path-card, .panel, .contact-method, .feature-bit').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    });

    // Primary buttons lean toward the pointer.
    document.querySelectorAll<HTMLElement>('.button.primary, .nav-actions .button').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
        const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
        btn.style.transform = `translate(${(dx * 8).toFixed(1)}px, ${(dy * 6 - 2).toFixed(1)}px)`;
      });
      btn.addEventListener('pointerleave', () => { btn.style.transform = ''; });
    });
  }
}
