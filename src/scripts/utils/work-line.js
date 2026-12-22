// The one line in "How I Work". Drawn at build time by HowIWork.astro and
// redrawn in the browser by how-i-work.js, so both share this geometry.
// It runs along 1200 units, 300 for each step, and is 260 across.
const MIDDLE = 130;
const SAMPLES = 220;

const point = (along, across, vertical) =>
  vertical ? `${across.toFixed(1)} ${along.toFixed(1)}` : `${along.toFixed(1)} ${across.toFixed(1)}`;

/** The line up to where it is shared. knot: 1 is fully tangled, 0 is straight. */
export function knotPath(knot, vertical = false) {
  const points = [point(vertical ? 0 : -1200, MIDDLE, vertical)];
  for (let i = 0; i <= SAMPLES; i += 1) {
    const t = i / SAMPLES;
    const size = knot * Math.sin(Math.PI * t) ** 1.3;
    const turn = 2 * Math.PI * t;
    points.push(point(
      20 + 260 * t + size * 92 * Math.sin(6 * turn + 0.6),
      MIDDLE + size * 122 * Math.sin(8.3 * turn) * (0.72 + 0.28 * Math.cos(2.3 * turn)),
      vertical
    ));
  }
  points.push(point(620, MIDDLE, vertical));
  return `M${points.join('L')}`;
}

/** One line becomes seven, and all of them carry on */
export function sharedPaths(vertical = false) {
  const p = (along, across) => point(along, across, vertical);
  return Array.from({ length: 7 }, (_, i) => {
    const across = MIDDLE + (i - 3) * 32;
    return `M${p(620, MIDDLE)}C${p(730, MIDDLE)} ${p(750, across)} ${p(880, across)}L${p(vertical ? 1200 : 2400, across)}`;
  });
}
