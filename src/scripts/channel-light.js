/**
 * "Or find me on ..." ends with a dot of light. Point at a symbol, or tab to
 * it, and the dot flies in and lights it; leave, and it goes back to ending the
 * sentence. Fingers can't point, so there the light walks from the first symbol
 * to the last as the row moves up the screen.
 */

/** Which of `count` symbols the light is on, for a row whose bottom edge is at `bottom`. -1 is none */
export function litAt(bottom, height, count) {
  const walked = (height * 0.86 - bottom) / (height * 0.5);
  return walked < 0 || walked >= 1 ? -1 : Math.floor(walked * count);
}

export function initChannelLight(root = document) {
  const row = root.querySelector('[data-channels]');
  if (!row) return;

  const links = Array.from(row.querySelectorAll('a'));

  function light(index) {
    row.classList.toggle('is-lit', index >= 0);
    if (index >= 0) row.style.setProperty('--at', index);
    else row.style.removeProperty('--at');
    links.forEach((link, i) => link.classList.toggle('is-lit', i === index));
  }

  const focused = () => links.findIndex((link) => link.matches(':focus-visible'));

  links.forEach((link, i) => {
    link.addEventListener('pointerenter', (event) => {
      if (event.pointerType === 'mouse') light(i);
    });
    link.addEventListener('focus', () => {
      if (link.matches(':focus-visible')) light(i);
    });
  });
  row.addEventListener('pointerleave', (event) => {
    if (event.pointerType === 'mouse') light(focused());
  });
  row.addEventListener('focusout', (event) => {
    if (!row.contains(event.relatedTarget)) light(-1);
  });

  if (window.matchMedia('(hover: hover)').matches || typeof IntersectionObserver === 'undefined') return;

  let queued = false;
  const queue = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      light(litAt(row.getBoundingClientRect().bottom, window.innerHeight, links.length));
    });
  };
  new IntersectionObserver(([entry]) => {
    window[entry.isIntersecting ? 'addEventListener' : 'removeEventListener']('scroll', queue, { passive: true });
    queue();
  }).observe(row);
}
