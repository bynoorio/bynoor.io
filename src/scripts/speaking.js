import { copyToClipboard } from './clipboard.js';
import { prefersReducedMotion } from './utils/reduced-motion.js';

/** How far behind the visitor the light trails */
const GLIDE_MS = 90;

/** The spotlight follows the mouse, or sweeps the audience once on a phone */
function initHall(hall) {
  if (prefersReducedMotion()) return;
  // The Arabic page draws the hall mirrored, so its light is measured from the right
  const mirrored = Boolean(hall.closest('[dir="rtl"]'));
  // Set on the light alone, so the text over it is never styled again
  const light = hall.querySelector('[data-hall-light]');
  let at = parseFloat(getComputedStyle(light).getPropertyValue('--aim')) || 72;
  let target = at;
  let last = 0;

  // Closes the same share of the gap per millisecond at any frame rate
  function glide(now) {
    at += (target - at) * (1 - Math.exp(-Math.min(50, now - last) / GLIDE_MS));
    last = now;
    const there = Math.abs(target - at) < 0.05;
    if (there) at = target;
    light.style.setProperty('--aim', at.toFixed(2));
    if (there) last = 0;
    else requestAnimationFrame(glide);
  }

  function aim(share) {
    target = share * 100;
    if (last || Math.abs(target - at) < 0.05) return;
    last = performance.now() - 8;
    requestAnimationFrame(glide);
  }

  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    hall.addEventListener('pointermove', (event) => {
      const box = hall.getBoundingClientRect();
      const share = (event.clientX - box.left) / box.width;
      aim(mirrored ? 1 - share : share);
    });
    return;
  }
  // Tied to the scroll, so it only moves when the visitor does
  let ticking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (ticking || window.scrollY > hall.offsetHeight) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        aim(0.72 - 0.55 * Math.min(1, window.scrollY / hall.offsetHeight));
      });
    },
    { passive: true }
  );
}

/** Wrong thing, or right thing? Without a script the answers simply show */
function initVote(list) {
  const score = document.querySelector('[data-vote-score]');
  const live = document.querySelector('[data-vote-live]');
  const items = Array.from(list.children);
  let right = 0;
  let voted = 0;

  items.forEach((item) => {
    const pick = item.querySelector('[data-pick]');
    const why = item.querySelector('[data-why]');
    pick.hidden = false;
    why.hidden = true;

    pick.addEventListener('click', (event) => {
      const button = event.target.closest('button');
      if (!button || item.dataset.voted) return;
      const correct = button.dataset.says === item.dataset.right;
      item.dataset.voted = correct ? 'yes' : 'no';
      pick.querySelectorAll('button').forEach((option) => {
        option.setAttribute('aria-pressed', String(option === button));
        option.setAttribute('aria-disabled', 'true');
      });
      why.hidden = false;
      voted += 1;
      right += correct ? 1 : 0;
      live.textContent = why.textContent.trim();
      if (voted < items.length) return;
      score.textContent = score.dataset.voteScore.replace('{right}', right).replace('{total}', items.length);
      score.hidden = false;
      live.textContent += ` ${score.textContent}`;
    });
  });
}

export function initSpeaking() {
  const hall = document.querySelector('[data-hall]');
  const vote = document.querySelector('[data-vote]');
  const copy = document.querySelector('[data-copy-bio]');
  if (hall) initHall(hall);
  if (vote) initVote(vote);
  if (copy) {
    copy.hidden = false;
    copy.addEventListener('click', () => copyToClipboard(document.querySelector('[data-bio]').textContent.trim(), copy.dataset.copyBio));
  }
}
