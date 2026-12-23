/**
 * The light on the navbar. It rests under the link of the section being read,
 * as marked by scroll-spy.js, and glides to the next one. Where the links
 * aren't shown, or point to another page, it follows the reading instead,
 * from one side of the screen to the other.
 */

/** How far across `width` the light is, after scrolling `y` out of `end` */
export function progressAt(y, end, width) {
  if (end <= 0) return 0;
  return Math.min(1, Math.max(0, y / end)) * width;
}

export function initNavLight(root = document) {
  const track = root.querySelector('[data-nav-track]');
  if (!track) return;

  const logo = root.querySelector('.nav__logo');
  const links = Array.from(root.querySelectorAll('.nav__link'));
  let onLinks = false;
  let end = 0;
  let ticking = false;

  function rest() {
    if (!onLinks) return;
    const current = [logo, ...links].find((link) => link?.classList.contains('nav__link--active'));
    // Some sections have no link: the light goes out until the next one that does
    track.classList.toggle('is-lit', Boolean(current));
    if (!current) return;
    const box = current.getBoundingClientRect();
    track.style.setProperty('--x', `${box.left.toFixed(1)}px`);
    track.style.setProperty('--w', (box.width / 100).toFixed(3));
  }

  function follow() {
    ticking = false;
    if (onLinks) return;
    track.style.setProperty('--x', `${progressAt(window.scrollY, end, window.innerWidth).toFixed(1)}px`);
  }

  function measure() {
    end = document.documentElement.scrollHeight - window.innerHeight;
    onLinks = links.some((link) => link.offsetParent && link.getAttribute('href').startsWith('#'));
    track.classList.toggle('nav__track--links', onLinks);
    rest();
    follow();
  }

  window.addEventListener(
    'scroll',
    () => {
      if (ticking || onLinks) return;
      ticking = true;
      requestAnimationFrame(follow);
    },
    { passive: true }
  );

  const marks = new MutationObserver(rest);
  [logo, ...links].forEach((link) => link && marks.observe(link, { attributeFilter: ['class'] }));

  // Late images, fonts and opened parts all change the length of the page
  new ResizeObserver(measure).observe(document.body);
  window.addEventListener('resize', measure);
  document.fonts?.ready.then(measure);
  measure();
}
