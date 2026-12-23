import { prefersReducedMotion } from './utils/reduced-motion.js';

/**
 * Scrolling through Journey moves a light along its to-scale timeline: halfway
 * through reading the Amazon chapter, the light is halfway through the Amazon
 * years. Chapters light up as it reaches them. Without JS every chapter is lit;
 * under reduced motion the light steps from chapter to chapter instead.
 */
export function initJourneyTime(root = document) {
  const timeline = root.querySelector('[data-timeline]');
  const chapters = Array.from(root.querySelectorAll('[data-chapter]'));
  if (!timeline || !chapters.length) return;

  const lit = timeline.querySelector('[data-timeline-lit]');
  const lamp = timeline.querySelector('[data-timeline-lamp]');
  const links = Array.from(timeline.querySelectorAll('[data-start]'));
  const spans = links.map((link) => ({ start: Number(link.dataset.start), length: Number(link.dataset.length) }));
  const stepped = prefersReducedMotion();
  let queued = false;
  let current = null;

  function update() {
    queued = false;
    const readingLine = window.innerHeight * 0.6;
    const rects = chapters.map((chapter) => chapter.getBoundingClientRect());
    let index = rects.findLastIndex((rect) => rect.top <= readingLine);
    let progress = 0;
    if (index >= 0) progress = Math.min(1, (readingLine - rects[index].top) / rects[index].height);
    if (stepped) progress = index === chapters.length - 1 ? 1 : 0;

    const { start, length } = spans[Math.max(index, 0)];
    const at = Math.min(100, start + length * progress);
    lit.style.transform = `scaleX(${(at / 100).toFixed(4)})`;
    lamp.style.transform = `translateX(${at.toFixed(2)}%)`;

    if (index === current) return;
    current = index;
    links.forEach((link, i) => {
      if (i === index) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
    chapters.forEach((chapter, i) => chapter.classList.toggle('is-ahead', i > index));
  }

  function queue() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  }

  // Only listen while the section is near the screen
  const section = timeline.closest('section');
  new IntersectionObserver(([entry]) => {
    const method = entry.isIntersecting ? 'addEventListener' : 'removeEventListener';
    window[method]('scroll', queue, { passive: true });
    window[method]('resize', queue);
    queue();
  }).observe(section);
}
