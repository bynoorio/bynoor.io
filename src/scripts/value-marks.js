import { prefersReducedMotion } from './utils/reduced-motion.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

/**
 * The three pictures in "What I leave behind" answer to touch, and each one
 * acts out its own promise. The marks never change number or colour, so the
 * picture stays the evidence:
 * - time:    weeks scatter from the pointer, then spring back
 * - running: a pulse runs once round the hour from where it was touched
 * - people:  a ripple spreads from one learner to all the others
 *
 * Work only happens while something moves: the loop stops once all is still.
 */
const kinds = {
  time: {
    stiffness: 170,
    damping: 13, // loose enough to overshoot a little on the way back
    reach: 32,
    wave: { speed: 110, width: 16, life: 1.1 },
    marks: (svg) =>
      Array.from(svg.children, (el) => ({ el, cx: Number(el.getAttribute('x')) + 4, cy: Number(el.getAttribute('y')) + 4 })),
    distance: (mark, point) => Math.hypot(mark.cx - point.x, mark.cy - point.y),
    draw(mark) {
      mark.el.setAttribute('transform', `translate(${(mark.x * 3.2).toFixed(2)} ${(mark.y * 3.2).toFixed(2)})`);
    },
  },
  running: {
    stiffness: 210,
    damping: 21,
    reach: 40,
    waveOnEnter: true,
    wave: { speed: 330, width: 42, life: 1.3 }, // degrees: one lap, then done
    marks: (svg) =>
      Array.from(svg.children, (el, i) => ({ el, angle: i * 6 + 3, home: el.getAttribute('transform') })),
    distance(mark, point) {
      const gap = Math.abs(mark.angle - angleOf(point)) % 360;
      return Math.min(gap, 360 - gap);
    },
    // Clockwise only, the way a clock runs
    waveDistance: (mark, point) => (mark.angle - angleOf(point) + 360) % 360,
    draw(mark) {
      mark.el.setAttribute('transform', `${mark.home} translate(0 ${(-mark.x * 9).toFixed(2)})`);
    },
  },
  people: {
    stiffness: 230,
    damping: 23,
    reach: 46,
    waveOnEnter: true,
    wave: { speed: 260, width: 38, life: 1.5 },
    // The page ships 34 dotted lines; they become single dots on first touch
    marks(svg) {
      const marks = [];
      const dots = document.createDocumentFragment();
      Array.from(svg.children).forEach((line) => {
        const cx = Number(line.getAttribute('x1'));
        for (let cy = 5; cy <= 105; cy += 10) {
          const el = document.createElementNS(SVG_NS, 'circle');
          el.setAttribute('cx', cx);
          el.setAttribute('cy', cy);
          el.setAttribute('r', 3.4);
          dots.append(el);
          marks.push({ el, cx, cy });
        }
      });
      svg.replaceChildren(dots);
      return marks;
    },
    distance: (mark, point) => Math.hypot(mark.cx - point.x, mark.cy - point.y),
    draw(mark) {
      mark.el.setAttribute('r', (3.4 * (1 + mark.x * 0.42)).toFixed(2));
    },
  },
};

function angleOf({ x, y }) {
  return ((Math.atan2(x, -y) * 180) / Math.PI + 360) % 360;
}

function bringToLife(svg, kind) {
  const { stiffness, damping, reach, wave } = kind;
  const waveDistance = kind.waveDistance ?? kind.distance;
  let marks = null;
  let pointer = null;
  let waves = [];
  let frame = 0;
  let last = 0;

  function toPicture(event) {
    const matrix = svg.getScreenCTM();
    return matrix ? new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse()) : null;
  }

  function tick(now) {
    const dt = Math.min((now - last) / 1000, 0.032);
    last = now;
    waves.forEach((w) => (w.age += dt));
    waves = waves.filter((w) => w.age < wave.life);

    let moving = Boolean(pointer) || waves.length > 0;
    marks.forEach((mark) => {
      let force = 0;
      let from = null;
      if (pointer) {
        force = Math.max(0, 1 - kind.distance(mark, pointer) / reach) ** 2;
        from = pointer;
      }
      waves.forEach((w) => {
        const crest = 1 - Math.abs(waveDistance(mark, w.at) - w.age * wave.speed) / wave.width;
        const strength = Math.max(0, crest) * (1 - (w.age / wave.life) ** 3);
        if (strength > force) {
          force = strength;
          from = w.at;
        }
      });

      // Weeks are pushed away from the touch; the others only swell
      let tx = force;
      let ty = 0;
      if (kind === kinds.time && from) {
        const away = Math.hypot(mark.cx - from.x, mark.cy - from.y) || 1;
        tx = (force * (mark.cx - from.x)) / away;
        ty = (force * (mark.cy - from.y)) / away;
      }

      mark.vx += ((tx - mark.x) * stiffness - mark.vx * damping) * dt;
      mark.vy += ((ty - mark.y) * stiffness - mark.vy * damping) * dt;
      mark.x += mark.vx * dt;
      mark.y += mark.vy * dt;

      const still = !force && Math.abs(mark.x) + Math.abs(mark.y) < 0.003 && Math.abs(mark.vx) + Math.abs(mark.vy) < 0.03;
      if (still && mark.still) return;
      if (still) mark.x = mark.y = mark.vx = mark.vy = 0;
      else moving = true;
      mark.still = still;
      kind.draw(mark);
    });

    frame = moving ? requestAnimationFrame(tick) : 0;
  }

  function wake() {
    marks ??= kind.marks(svg).map((mark) => ({ ...mark, x: 0, y: 0, vx: 0, vy: 0, still: true }));
    if (frame) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }

  function send(event) {
    const at = toPicture(event);
    if (!at) return;
    waves = [...waves.slice(-2), { at, age: 0 }];
    wake();
  }

  svg.addEventListener('pointerenter', (event) => {
    if (event.pointerType === 'mouse' && kind.waveOnEnter) send(event);
  });
  svg.addEventListener('pointermove', (event) => {
    pointer = toPicture(event);
    wake();
  });
  svg.addEventListener('pointerdown', send);
  ['pointerleave', 'pointercancel'].forEach((type) => svg.addEventListener(type, () => (pointer = null)));
}

export function initValueMarks(root = document) {
  if (prefersReducedMotion()) return;
  root.querySelectorAll('[data-marks]').forEach((svg) => {
    const kind = kinds[svg.dataset.marks];
    if (kind) bringToLife(svg, kind);
  });
}
