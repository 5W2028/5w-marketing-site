import { animate, inView } from 'framer-motion/dom';

const EASE = [0.16, 1, 0.3, 1];

const REVEAL_SPRING = { type: 'spring', stiffness: 65, damping: 16 };

function revealOnce(el, keyframes, options = {}) {
  const stop = inView(
    el,
    () => {
      animate(el, keyframes, { ...REVEAL_SPRING, ...options });
      stop();
    },
    { amount: 0.15, margin: '0px 0px -60px 0px' }
  );
}

export function initMotion() {
  // Generic fade-up reveal for any .reveal element (cards, paragraphs, rows...)
  document.querySelectorAll('.reveal').forEach((el) => {
    const delayMs = parseInt(getComputedStyle(el).getPropertyValue('--reveal-delay'), 10) || 0;
    revealOnce(el, { opacity: 1, y: 0 }, { delay: delayMs / 1000 });
  });

  // Kinetic typography: headlines slide up from behind a masked, overflow-hidden frame
  document.querySelectorAll('[data-mask-reveal]').forEach((wrapper) => {
    const inner = wrapper.firstElementChild;
    if (!inner) return;
    const stop = inView(
      wrapper,
      () => {
        animate(inner, { y: ['110%', '0%'] }, { duration: 1.1, ease: EASE });
        stop();
      },
      { amount: 0.4 }
    );
  });

  // Technical hairlines stretch outward from center as they enter view
  document.querySelectorAll('.hairline').forEach((el) => {
    revealOnce(el, { scaleX: 1 }, { type: 'tween', duration: 1.3, ease: EASE });
  });

  // Founders: numerals and corner frames settle in with a soft delayed bloom
  document.querySelectorAll('.founder-card').forEach((card, i) => {
    const numeral = card.querySelector('.founder-numeral');
    if (!numeral) return;
    const stop = inView(
      card,
      () => {
        animate(numeral, { opacity: [0, 1], scale: [0.85, 1] }, { duration: 1, delay: 0.25 + i * 0.1, ease: EASE });
        stop();
      },
      { amount: 0.3 }
    );
  });

  // 5W concept matrix: physics-based hover — lift, lime glow on the hairline border
  const SPRING = { type: 'spring', stiffness: 320, damping: 22, mass: 0.6 };
  document.querySelectorAll('.qmatrix-card').forEach((card) => {
    const isAnchor = card.classList.contains('qmatrix-card--anchor');
    const restBorder = isAnchor ? 'rgba(207, 255, 94, 0.4)' : 'rgba(240, 240, 240, 0.1)';
    const hoverBorder = isAnchor ? 'rgba(207, 255, 94, 0.8)' : 'rgba(207, 255, 94, 0.45)';

    card.addEventListener('mouseenter', () => {
      animate(
        card,
        { scale: 1.02, borderColor: hoverBorder, boxShadow: '0 20px 45px -20px rgba(207, 255, 94, 0.2)' },
        SPRING
      );
    });
    card.addEventListener('mouseleave', () => {
      animate(card, { scale: 1, borderColor: restBorder, boxShadow: '0 0px 0px 0px rgba(207, 255, 94, 0)' }, SPRING);
    });
  });
}
