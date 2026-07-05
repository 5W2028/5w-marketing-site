export function initAsterisk() {
  const el = document.getElementById('asteriskViz');
  if (!el) return;

  let hovering = false;
  let ticking = false;

  const render = () => {
    const heroHeight = window.innerHeight || 800;
    const progress = Math.min(window.scrollY / heroHeight, 1);
    const rotation = progress * 28;
    const scale = hovering ? 1.07 : 1;
    el.style.transform = `rotate(${rotation}deg) scale(${scale})`;
    ticking = false;
  };

  const requestRender = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(render);
    }
  };

  window.addEventListener('scroll', requestRender, { passive: true });
  el.addEventListener('mouseenter', () => {
    hovering = true;
    requestRender();
  });
  el.addEventListener('mouseleave', () => {
    hovering = false;
    requestRender();
  });

  render();
}
