/* ───── SCROLL PROGRESS BAR ───── */
const progress = document.getElementById('scrollProgress');
if (progress) {
  let ticking = false;
  const updateProgress = () => {
    const st = window.scrollY;
    const h = document.documentElement.scrollHeight - window.innerHeight;
    const pct = h > 0 ? (st / h) * 100 : 0;
    progress.style.width = pct + '%';
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(updateProgress); ticking = true; }
  }, { passive: true });
  updateProgress();
}

/* ───── BACK TO TOP ───── */
const backTop = document.getElementById('backTop');
if (backTop) {
  window.addEventListener('scroll', () => {
    backTop.classList.toggle('show', window.scrollY > 600);
  }, { passive: true });
  backTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ───── CUSTOM GOLD CURSOR (desktop only) ───── */
const uiPrefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasHover = window.matchMedia('(hover: hover)').matches;
const dot = document.getElementById('cursorDot');
const ring = document.getElementById('cursorRing');

if (hasHover && !uiPrefersReduced && dot && ring) {
  let x = window.innerWidth / 2, y = window.innerHeight / 2;
  let rx = x, ry = y;
  let visible = false;

  window.addEventListener('mousemove', e => {
    x = e.clientX; y = e.clientY;
    if (!visible) {
      dot.style.opacity = ring.style.opacity = '1';
      visible = true;
    }
    dot.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
  });
  window.addEventListener('mouseleave', () => {
    dot.style.opacity = ring.style.opacity = '0';
    visible = false;
  });

  const tick = () => {
    rx += (x - rx) * 0.18;
    ry += (y - ry) * 0.18;
    ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
    requestAnimationFrame(tick);
  };
  tick();

  const hoverables = 'a, button, .dest-card, .chip, input, select, textarea, [role="button"]';
  document.querySelectorAll(hoverables).forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('hover'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
  });
  // Réapplique aux éléments ajoutés dynamiquement (messages de chat, etc.)
  const observer = new MutationObserver(muts => {
    muts.forEach(m => m.addedNodes.forEach(node => {
      if (node.nodeType !== 1) return;
      if (node.matches && node.matches(hoverables)) {
        node.addEventListener('mouseenter', () => ring.classList.add('hover'));
        node.addEventListener('mouseleave', () => ring.classList.remove('hover'));
      }
      node.querySelectorAll && node.querySelectorAll(hoverables).forEach(el => {
        el.addEventListener('mouseenter', () => ring.classList.add('hover'));
        el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
      });
    }));
  });
  observer.observe(document.body, { childList: true, subtree: true });
}
