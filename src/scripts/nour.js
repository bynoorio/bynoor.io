import { prefersReducedMotion } from './utils/reduced-motion.js';

const HOME = { x: 1149, y: -629 };

/**
 * نور: the dot of the ن is a light the visitor can move. It follows the mouse
 * or a finger over the word, the letters catch it, and it goes back to being
 * the dot when let go. Without JS, or under reduced motion, it stays put.
 */
export function initNour(root = document) {
  const word = root.querySelector('[data-nour]');
  if (!word || prefersReducedMotion()) return;

  const svg = word.querySelector('svg');
  const lamp = word.querySelector('[data-nour-lamp]');
  const glow = word.querySelector('[data-nour-glow]');
  const at = { ...HOME };
  let goal = HOME;
  let frame = 0;
  let last = 0;

  function tick(now) {
    const ease = 1 - Math.exp((-Math.min(now - last, 100) / 1000) * 9);
    last = now;
    at.x += (goal.x - at.x) * ease;
    at.y += (goal.y - at.y) * ease;
    const still = Math.hypot(goal.x - at.x, goal.y - at.y) < 0.5;
    if (still) Object.assign(at, goal);
    lamp.setAttribute('transform', `translate(${at.x.toFixed(1)} ${at.y.toFixed(1)})`);
    glow.setAttribute('cx', at.x.toFixed(1));
    glow.setAttribute('cy', at.y.toFixed(1));
    frame = still ? 0 : requestAnimationFrame(tick);
  }

  function moveTo(place) {
    goal = place;
    if (frame) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }

  svg.addEventListener('pointermove', (event) => {
    const matrix = svg.getScreenCTM();
    if (!matrix) return;
    const { x, y } = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
    moveTo({ x, y });
  });
  ['pointerleave', 'pointercancel'].forEach((type) => svg.addEventListener(type, () => moveTo(HOME)));
}
