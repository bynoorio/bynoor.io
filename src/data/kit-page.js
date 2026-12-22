/**
 * Lays out the interview kit. The Markdown stays the only source of its words:
 * this only puts each heading together with what follows it, so the page can
 * be styled as parts, sheets and facts, and adds drawings without any words.
 */

const attrs = 'viewBox="0 0 216 124" fill="none" aria-hidden="true"';

// A tree of 7, numbered from the top, row by row
const spots = { 1: [108, 18], 2: [56, 62], 3: [160, 62], 4: [28, 106], 5: [84, 106], 6: [132, 106], 7: [188, 106] };

/** `visits` lists the nodes in the order the light reaches them */
export function tree(visits, { numbered = false, className = 'kit-tree' } = {}) {
  const has = (n) => visits.includes(n);
  const lines = visits
    .filter((n) => n > 1 && has(Math.floor(n / 2)))
    .map((n) => `M${spots[Math.floor(n / 2)].join(' ')}L${spots[n].join(' ')}`)
    .join('');
  const nodes = visits.map((n, i) => {
    const [x, y] = spots[n];
    const number = numbered ? `<text x="${x}" y="${y + 5}" text-anchor="middle">${i + 1}</text>` : '';
    return `<g class="kit-node" style="--i:${i}"><circle cx="${x}" cy="${y}" r="14"/>${number}</g>`;
  });
  return `<svg class="${className}" ${attrs}><path class="kit-tree__lines" d="${lines}"/>${nodes.join('')}</svg>`;
}

const bits = [0, 0, 1, 0, 1, 0, 1, 0];
const bitRow = `<svg class="kit-bits" viewBox="0 0 432 48" fill="none" aria-hidden="true">${bits
  .map((bit, i) => `<circle cx="${27 + i * 54}" cy="24" r="17" class="${bit ? 'is-on' : ''}${i === 3 ? ' is-ith' : ''}"/>`)
  .join('')}</svg>`;

const arrayAndList = `<svg class="kit-lists" viewBox="0 0 460 40" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M4 5h200v30H4zM44 5v30M84 5v30M124 5v30M164 5v30M286 20h26M346 20h26M406 20h26M306 14l6 6-6 6M366 14l6 6-6 6M426 14l6 6-6 6"/>${[271, 331, 391, 447]
  .map((x) => `<circle cx="${x}" cy="20" r="12" class="kit-lists__item"/>`)
  .join('')}</svg>`;

// Each bar starts where it was before sorting and slides to its place
const before = [5, 2, 7, 0, 4, 6, 1, 3];
const bars = `<svg class="kit-bars" viewBox="0 0 432 72" aria-hidden="true">${before
  .map((from, i) => `<rect class="kit-bar" style="--from:${(from - i) * 54}px;--i:${i}" x="${i * 54}" y="${63 - i * 8}" width="46" height="${9 + i * 8}" rx="3"/>`)
  .join('')}</svg>`;

/** Draw `art` right after the first `after`, which has to be there */
function put(html, after, art) {
  if (!html.includes(after)) throw new Error(`The kit no longer has: ${after}`);
  return html.replace(after, () => after + art);
}

function draw(html) {
  let out = html;
  const heading = (id) => out.match(new RegExp(`<h3 id="${id}">.*?</h3>`))?.[0] ?? id;
  out = put(out, heading('bit-manipulation-in-a-nutshell'), bitRow);
  out = put(out, heading('linked-lists-vs-arrays'), arrayAndList);
  out = put(out, heading('sort-algorithms'), bars);

  for (const [name, visits] of [
    ['Pre-order', [1, 2, 4, 5, 3, 6, 7]],
    ['In-order', [4, 2, 5, 1, 6, 3, 7]],
    ['Post-order', [4, 5, 2, 6, 7, 3, 1]],
  ]) {
    if (!out.includes(`<li>${name}:`)) throw new Error(`The kit no longer has: ${name}`);
    out = out.replace(`<li>${name}:`, () => `<li>${tree(visits, { numbered: true })}${name}:`);
  }

  // Small enough to compare: what each kind of binary tree can look like
  for (const [name, visits] of [
    ['binary tree', [1, 2, 5]],
    ['perfect binary tree', [1, 2, 3, 4, 5, 6, 7]],
    ['complete binary tree', [1, 2, 3, 4, 5, 6]],
    ['balanced binary tree', [1, 2, 3, 4, 7]],
    ['full binary tree', [1, 2, 3, 6, 7]],
    ['binary search tree', [4, 2, 5, 1, 6, 3, 7]],
  ]) {
    const start = `<li>A <strong>${name}</strong>`;
    if (!out.includes(start)) throw new Error(`The kit no longer has: ${name}`);
    out = out.replace(start, () => start.replace('<li>', `<li>${tree(visits, { numbered: name === 'binary search tree' })}`));
  }
  return out;
}

/** Everything from one heading to the next goes in a box named after it */
function group(html, level, className, inside = (body) => body) {
  const heading = new RegExp(`(?=<h${level} id=)`);
  const start = html.search(heading);
  if (start === -1) return html;
  const intro = html.slice(0, start);
  const sections = html.slice(start).split(heading);
  return (
    intro +
    sections
      .map((section) => {
        const id = section.match(/id="([^"]+)"/)[1];
        const end = section.indexOf(`</h${level}>`) + 5;
        return `<div class="${className}" data-kit="${id}" data-animate="light">${section.slice(0, end)}<div class="${className}__body">${inside(section.slice(end))}</div></div>`;
      })
      .join('')
  );
}

export function layOutKit(html) {
  const fact = (body) => group(body, 4, 'kit-fact');
  const sheet = (body) => group(body, 3, 'kit-sheet', fact);
  // The rules between sections are drawn by the layout instead
  return group(draw(html.replace(/<hr\s*\/?>/g, '')), 2, 'kit-part', sheet);
}
