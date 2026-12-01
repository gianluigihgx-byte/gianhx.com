// Home hero — the signature moment: the headline "tunes in" like a signal locking, then Gian
// broadcasts. Runs once per load; reduced motion shows the final state immediately.
const hero = document.querySelector<HTMLElement>('.hero');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

if (hero && !reduce) {
  const h1 = hero.querySelector<HTMLElement>('h1');
  const glyphs = '01<>/\\|_-+*#%&@$◇◆○●⌁✳';
  if (h1) {
    // Collect text nodes, keep their final text, and resolve them left to right.
    const nodes: { node: Text; final: string }[] = [];
    const tw = document.createTreeWalker(h1, NodeFilter.SHOW_TEXT);
    while (tw.nextNode()) {
      const n = tw.currentNode as Text;
      if (n.textContent?.trim()) nodes.push({ node: n, final: n.textContent });
    }
    const total = nodes.reduce((s, n) => s + n.final.length, 0);
    const duration = Math.min(1500, 600 + total * 16);
    h1.classList.add('is-tuning');
    const t0 = performance.now();
    const frame = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      let offset = 0;
      for (const { node, final } of nodes) {
        let out = '';
        for (let i = 0; i < final.length; i++) {
          const ch = final[i];
          const at = (offset + i) / total;
          out += ch === ' ' || at < p * 1.08 - 0.08 ? ch : glyphs[(Math.random() * glyphs.length) | 0];
        }
        node.textContent = out;
        offset += final.length;
      }
      if (p < 1) requestAnimationFrame(frame);
      else {
        nodes.forEach(({ node, final }) => (node.textContent = final));
        h1.classList.remove('is-tuning');
        h1.classList.add('is-locked');
        hero.classList.add('is-live');
      }
    };
    requestAnimationFrame(frame);
  } else hero.classList.add('is-live');

  // Pointer: the grid lights up under the cursor, the stage drifts in depth.
  if (matchMedia('(pointer: fine)').matches) {
    const stage = hero.querySelector<HTMLElement>('.hero-stage');
    hero.addEventListener('pointermove', (e) => {
      const r = hero.getBoundingClientRect();
      hero.style.setProperty('--hx', `${e.clientX - r.left}px`);
      hero.style.setProperty('--hy', `${e.clientY - r.top}px`);
      if (stage) {
        const dx = (e.clientX - r.left) / r.width - 0.5;
        const dy = (e.clientY - r.top) / r.height - 0.5;
        stage.style.setProperty('--dx', dx.toFixed(3));
        stage.style.setProperty('--dy', dy.toFixed(3));
      }
    });
  }
} else hero?.classList.add('is-live');
