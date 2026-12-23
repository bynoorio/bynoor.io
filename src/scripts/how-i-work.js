import { prefersReducedMotion } from './utils/reduced-motion.js';
import { knotPath } from './utils/work-line.js';

const WIDE = '(min-width: 900px)';
const STIFFNESS = 90;
const DAMPING = 9; // loose, so the line twangs a little when it comes straight

/**
 * The line in "How I Work". With a mouse, moving across the four moves pulls
 * the knot straight and brings the light along; leaving lets it tangle again
 * and sends the light off. On narrow screens, where the line runs down the
 * side, scrolling does the same. Without JS, or under reduced motion, the
 * finished picture is shown.
 */
export function initHowIWork(root = document) {
  const moves = root.querySelector('[data-moves]');
  if (!moves || prefersReducedMotion()) return;

  const items = Array.from(moves.querySelectorAll('[data-move]'));
  const lamp = moves.querySelector('[data-moves-lamp]');
  const wide = window.matchMedia(WIDE);
  let knot = 1;
  let velocity = 0;
  let goal = 1;
  let frame = 0;
  let last = 0;

  function draw() {
    const layout = wide.matches ? 'wide' : 'tall';
    moves.querySelector(`[data-knot="${layout}"]`).setAttribute('d', knotPath(knot, !wide.matches));
  }

  function tick(now) {
    // Small fixed steps keep the spring steady when frames are slow
    let left = Math.min((now - last) / 1000, 0.1);
    last = now;
    while (left > 0) {
      const dt = Math.min(left, 0.012);
      velocity += ((goal - knot) * STIFFNESS - velocity * DAMPING) * dt;
      knot += velocity * dt;
      left -= dt;
    }
    const still = Math.abs(goal - knot) < 0.002 && Math.abs(velocity) < 0.01;
    if (still) {
      knot = goal;
      velocity = 0;
    }
    draw();
    frame = still ? 0 : requestAnimationFrame(tick);
  }

  function pull(to) {
    if (Math.abs(to - goal) < 0.001) return;
    goal = to;
    if (frame) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }

  const lightAt = (step) => {
    if (lamp.dataset.at !== String(step)) lamp.dataset.at = String(step);
  };

  moves.addEventListener('pointermove', (event) => {
    if (!wide.matches || event.pointerType !== 'mouse') return;
    const { left, width } = moves.getBoundingClientRect();
    const along = Math.min(0.999, Math.max(0, (event.clientX - left) / width)) * items.length;
    // Across the first move, the further the mouse goes, the straighter the line
    pull(Math.max(0, 1 - along));
    lightAt(Math.floor(along) + 1);
  });
  moves.addEventListener('pointerleave', () => {
    if (!wide.matches) return;
    pull(1);
    lightAt(items.length);
  });

  let queued = false;
  function followScroll() {
    queued = false;
    if (wide.matches) return;
    const readingLine = window.innerHeight * 0.55;
    const reached = items.findLastIndex((item) => item.getBoundingClientRect().top <= readingLine);
    const first = items[0].getBoundingClientRect();
    pull(Math.min(1, Math.max(0, 1 - (readingLine - first.top) / first.height)));
    lightAt(Math.max(1, reached + 1));
  }
  const queue = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(followScroll);
  };

  new IntersectionObserver(([entry]) => {
    window[entry.isIntersecting ? 'addEventListener' : 'removeEventListener']('scroll', queue, { passive: true });
    queue();
  }).observe(moves);

  wide.addEventListener('change', () => {
    goal = 1;
    knot = 1;
    velocity = 0;
    lightAt(items.length);
    draw();
    queue();
  });
}
