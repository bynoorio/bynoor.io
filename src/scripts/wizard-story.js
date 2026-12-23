import { prefersReducedMotion } from './utils/reduced-motion.js';

const STAGE_MS = 1700;

// A page scrolling under a resting mouse is not the visitor pointing at something
const isPointing = (event) => event.pointerType === 'mouse' && (event.movementX !== 0 || event.movementY !== 0);

/**
 * The Wizard's story: four buttons that set the diagram's stage (CSS does the
 * drawing). It plays through once when it comes into view, and stops for good
 * as soon as the visitor points at or picks a stage. On narrow screens, where
 * the diagram stays in view above the stages, scrolling through them sets the
 * stage instead. Pointing at a part, in the diagram or in the list below it,
 * lights up what that part connects to.
 * Without JS, or under reduced motion, the finished platform is shown.
 */
export function initWizardStory(root = document) {
  const story = root.querySelector('[data-wizard-story]');
  const diagram = story?.querySelector('[data-stage]');
  const buttons = Array.from(story?.querySelectorAll('[data-stage-button]') ?? []);
  if (!diagram || !buttons.length) return;

  const reduced = prefersReducedMotion();
  const last = buttons.length;
  const explained = Array.from(root.querySelectorAll('[data-explains]'));
  let timer = null;
  let observer = null;
  let reading = 0; // the stage the scroll position is at
  let held = false; // a picked stage stays until the visitor scrolls to another

  // Send a light down a route to the code. The human one waits for approval.
  function run(route, delay = 0) {
    if (reduced) return;
    diagram.querySelectorAll(`[data-run="${route}"] > *`).forEach((motion) => motion.beginElementAt?.(delay));
  }

  function show(stage) {
    if (diagram.dataset.stage === String(stage)) return;
    diagram.dataset.stage = String(stage);
    if (stage !== last) focus('');
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i + 1 === stage)));
    if (stage === last) ['human', 'unattended'].forEach((route) => run(route, 0.7));
  }

  function play(stage) {
    show(stage);
    if (stage < last) timer = setTimeout(play, STAGE_MS, stage + 1);
  }

  function pick(stage) {
    observer?.disconnect();
    clearTimeout(timer);
    held = true;
    show(stage);
  }

  const followsScroll = () => getComputedStyle(diagram).position === 'sticky';

  function followScroll() {
    if (!followsScroll()) return;
    clearTimeout(timer);
    // Beside the stages, read at mid-screen; above them, a little below it
    const { bottom, right } = diagram.getBoundingClientRect();
    const beside = buttons[0].getBoundingClientRect().left >= right;
    const line = beside ? window.innerHeight * 0.55 : bottom + (window.innerHeight - bottom) * 0.35;
    const reached = Math.max(1, buttons.findLastIndex((button) => button.getBoundingClientRect().top <= line) + 1);
    if (reached === reading) return;
    reading = reached;
    if (!held) show(reached);
  }

  function focus(part) {
    if ((diagram.dataset.focus ?? '') === part) return;
    if (part) diagram.dataset.focus = part;
    else delete diagram.dataset.focus;
    diagram.querySelectorAll('[data-part]').forEach((el) => {
      el.classList.toggle('is-focus', el.dataset.part.split(' ').includes(part));
    });
    explained.forEach((el) => el.classList.toggle('is-focus', el.dataset.explains === part));
    if (part) run(part);
  }

  buttons.forEach((button, i) => {
    button.addEventListener('click', () => pick(i + 1));
    button.addEventListener('pointermove', (event) => {
      if (isPointing(event)) pick(i + 1);
    });
  });

  explained.forEach((el) => {
    el.addEventListener('pointermove', (event) => {
      if (!isPointing(event)) return;
      pick(last);
      focus(el.dataset.explains);
    });
    el.addEventListener('pointerleave', () => focus(''));
  });

  diagram.addEventListener('pointerover', (event) => {
    const part = event.target.closest('[data-part]')?.dataset.part ?? '';
    // "Your code" sits on both routes, so it singles out neither
    focus(diagram.dataset.stage === String(last) && !part.includes(' ') ? part : '');
  });
  // A finger always leaves; what it tapped stays lit until the next tap or stage
  diagram.addEventListener('pointerleave', (event) => {
    if (event.pointerType === 'mouse') focus('');
  });

  if (reduced || typeof IntersectionObserver === 'undefined') return;

  observer = new IntersectionObserver(
    (entries) => {
      if (followsScroll() || !entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      play(1);
    },
    { threshold: 0.6 }
  );
  observer.observe(diagram);

  let queued = false;
  const queue = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      followScroll();
    });
  };
  // Only the visitor's own scrolling lets go of a pick, not the page moving to it
  const release = () => {
    held = false;
  };
  new IntersectionObserver(([entry]) => {
    const method = entry.isIntersecting ? 'addEventListener' : 'removeEventListener';
    window[method]('scroll', queue, { passive: true });
    window[method]('resize', queue);
    window[method]('touchmove', release, { passive: true });
    window[method]('wheel', release, { passive: true });
    queue();
  }).observe(story);
}
