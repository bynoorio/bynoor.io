import { prefersReducedMotion } from './utils/reduced-motion.js';

/**
 * Look through a product's page by moving the mouse down its picture: top of
 * the window shows the top of the page, bottom shows the end. It uses the
 * `translate` property, so it adds to the scroll-driven `transform` in
 * motion.css, and hands back to it when the mouse leaves.
 */
export function initRoomPeek(root = document) {
  if (prefersReducedMotion() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  root.querySelectorAll('.room--product .room__screen').forEach((view) => {
    const img = view.querySelector('img');
    let mouseY = null;
    let offset = 0;
    let frame = 0;
    let last = 0;

    function target() {
      if (mouseY === null) return 0;
      const { top, height } = view.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (mouseY - top - height * 0.15) / (height * 0.7)));
      const scrolled = new DOMMatrixReadOnly(getComputedStyle(img).transform).m42;
      return -progress * Math.max(0, img.offsetHeight - height) - scrolled;
    }

    function tick(now) {
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      const goal = target();
      offset += (goal - offset) * (1 - Math.exp(-dt * 6));
      const settled = mouseY === null && Math.abs(offset) < 0.3;
      if (settled) offset = 0;
      img.style.translate = settled ? '' : `0 ${offset.toFixed(1)}px`;
      frame = settled ? 0 : requestAnimationFrame(tick);
    }

    view.addEventListener('pointermove', (event) => {
      if (event.pointerType !== 'mouse') return;
      mouseY = event.clientY;
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    });
    view.addEventListener('pointerleave', () => (mouseY = null));
  });
}
