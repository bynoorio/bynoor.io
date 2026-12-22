import { prefersReducedMotion } from './utils/reduced-motion.js';

const STAGE_MS = 1700;

/**
 * The Wizard's story: four buttons that set the diagram's stage (CSS does the
 * drawing). It plays through once when it comes into view, and stops for good
 * as soon as the visitor picks a stage. Without JS, or under reduced motion,
 * the finished platform is shown.
 */
export function initWizardStory(root = document) {
  const story = root.querySelector('[data-wizard-story]');
  const diagram = story?.querySelector('[data-stage]');
  const buttons = Array.from(story?.querySelectorAll('[data-stage-button]') ?? []);
  if (!diagram || !buttons.length) return;

  let timer = null;

  function show(stage) {
    diagram.dataset.stage = String(stage);
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i + 1 === stage)));
  }

  function play(stage) {
    show(stage);
    if (stage < buttons.length) timer = setTimeout(play, STAGE_MS, stage + 1);
  }

  let observer = null;
  buttons.forEach((button, i) => {
    button.addEventListener('click', () => {
      observer?.disconnect();
      clearTimeout(timer);
      show(i + 1);
    });
  });

  if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') return;

  observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      play(1);
    },
    { threshold: 0.6 }
  );
  observer.observe(diagram);
}
