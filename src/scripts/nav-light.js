/**
 * The light on the navbar travels with the reader: it starts under the logo
 * and reaches each link as its section arrives. Where the links aren't shown,
 * or point to another page, it crosses the whole width instead.
 */

/** Where the light is, between the stops { y, x } on either side of `y` */
export function lightAt(stops, y) {
  const next = stops.findIndex((stop) => stop.y > y);
  if (next === 0) return stops[0].x;
  if (next === -1) return stops.at(-1).x;
  const from = stops[next - 1];
  const to = stops[next];
  return from.x + ((to.x - from.x) * (y - from.y)) / (to.y - from.y);
}

export function initNavLight(root = document) {
  const track = root.querySelector('[data-nav-track]');
  if (!track) return;

  const logo = root.querySelector('.nav__logo');
  const links = Array.from(root.querySelectorAll('.nav__link'));
  let stops = [];
  let ticking = false;

  function measure() {
    const width = window.innerWidth;
    const end = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const middle = (el) => {
      const box = el.getBoundingClientRect();
      return box.left + box.width / 2;
    };
    const sections = links
      .filter((link) => link.offsetParent && link.getAttribute('href').startsWith('#'))
      .map((link) => ({ link, section: root.querySelector(link.getAttribute('href')) }))
      .filter(({ section }) => section);

    stops = sections.length
      ? [
          { y: 0, x: middle(logo) },
          ...sections.map(({ link, section }) => ({
            // A section has arrived when it is a third of the way up the screen
            y: Math.min(end, section.getBoundingClientRect().top + window.scrollY - window.innerHeight / 3),
            x: middle(link),
          })),
        ]
      : [
          { y: 0, x: 0 },
          { y: end, x: width },
        ];
    update();
  }

  function update() {
    ticking = false;
    track.style.setProperty('--x', `${lightAt(stops, window.scrollY).toFixed(1)}px`);
  }

  window.addEventListener(
    'scroll',
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    },
    { passive: true }
  );

  // Late images, fonts and opened parts all move the sections
  new ResizeObserver(measure).observe(document.body);
  window.addEventListener('resize', measure);
  document.fonts?.ready.then(measure);
  measure();
}
