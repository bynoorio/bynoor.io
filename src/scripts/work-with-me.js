import { prefersReducedMotion } from './utils/reduced-motion.js';
import { messageLink, saidBack } from '../data/work-with-me.js';

const NOTHING_PICKED = 'an idea';

/**
 * "Let's talk about ...": picking a need finishes the sentence
 * and starts the email. A mouse passing over a need tries it on; leaving goes
 * back to what was picked. On phones, where the sentence stays in view, scrolling
 * through the needs tries them on the same way until one is picked. Without JS the sentence and the email still work.
 */
export function initWorkWithMe(root = document) {
  const section = root.querySelector('[data-workwith]');
  if (!section) return;

  const phrase = section.querySelector('[data-phrase]');
  const lamp = section.querySelector('[data-lamp]');
  const email = section.querySelector('[data-email]');
  const call = section.querySelector('.workwith__cta');
  const needs = Array.from(section.querySelectorAll('[data-need]'));
  const reduced = prefersReducedMotion();
  const message = section.querySelector('.message');
  let picked = NOTHING_PICKED;
  let reading = null; // the need the scroll position is at

  function say(topic) {
    const words = saidBack(topic === NOTHING_PICKED ? '' : topic);
    if (phrase.textContent === words) return;
    const before = lamp.getBoundingClientRect();
    phrase.textContent = words;
    if (reduced || !lamp.animate) return;

    // The light travels to the new end of the sentence
    const after = lamp.getBoundingClientRect();
    lamp.animate(
      [{ transform: `translate(${before.left - after.left}px, ${before.top - after.top}px)` }, { transform: 'none' }],
      { duration: 420, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
    );
    phrase.animate([{ opacity: 0.25 }, { opacity: 1 }], { duration: 220, easing: 'ease-out' });
  }

  function read(need) {
    needs.forEach((other) => other.classList.toggle('is-read', other === need));
  }

  function pick(words) {
    picked = words;
    reading = null;
    read(null);
    say(words);
    email.href = messageLink(words);
    // The booking window picks the subject up from here
    if (words === NOTHING_PICKED) delete call.dataset.about;
    else call.dataset.about = words;
    needs.forEach((need) => {
      const on = need.dataset.need === words;
      need.classList.toggle('is-picked', on);
      need.querySelector('button').setAttribute('aria-pressed', String(on));
    });
  }

  needs.forEach((need) => {
    const words = need.dataset.need;
    need.addEventListener('pointerenter', (event) => {
      if (event.pointerType === 'mouse') say(words);
    });
    need.addEventListener('pointerleave', () => say(picked));
    // The whole block can be clicked, but its links keep working as links
    need.addEventListener('click', (event) => {
      if (event.target.closest('a')) return;
      pick(picked === words ? NOTHING_PICKED : words);
    });
  });

  let queued = false;
  function followScroll() {
    queued = false;
    if (picked !== NOTHING_PICKED || getComputedStyle(message).position !== 'sticky') return;
    const { bottom } = message.getBoundingClientRect();
    const line = bottom + (window.innerHeight - bottom) * 0.3;
    // Past the last one, the sentence goes back to what the email will say
    const need = needs.find((el) => {
      const rect = el.getBoundingClientRect();
      return rect.top <= line && rect.bottom > line;
    });
    // Between two needs, keep the one just read
    const between = !need && needs[0].getBoundingClientRect().top <= line && needs.at(-1).getBoundingClientRect().bottom > line;
    if (between || (need ?? null) === reading) return;
    reading = need ?? null;
    read(reading);
    say(reading?.dataset.need ?? NOTHING_PICKED);
  }
  const queue = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(followScroll);
  };

  if (typeof IntersectionObserver === 'undefined') return;
  new IntersectionObserver(([entry]) => {
    window[entry.isIntersecting ? 'addEventListener' : 'removeEventListener']('scroll', queue, { passive: true });
  }).observe(section);
}
