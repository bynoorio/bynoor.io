import EmbedSnippet from '@calcom/embed-snippet';
import { CAL_BASE, EMAIL } from '../data/work-with-me.js';

export const CAL_ORIGIN = 'https://app.cal.com';
export const CAL_SCRIPT_URL = 'https://app.cal.com/embed/embed.js';
export const CAL_NAMESPACE = 'bynoor-booking';
export const CAL_USERNAME = 'mohammad-noor';

const CSS_VARS_LIGHT = {
  'cal-brand': '#265138',
  'cal-brand-emphasis': '#1d3e2b',
  'cal-brand-text': '#f5f4f2',
  'cal-brand-subtle': '#dce6df',
  'cal-brand-accent': '#f5f4f2',
  'cal-text': '#2a2621',
  'cal-text-emphasis': '#1a1714',
  'cal-text-subtle': '#57524b',
  'cal-text-muted': '#7a736a',
  'cal-text-inverted': '#f5f4f2',
  'cal-bg': '#fbfbfa',
  'cal-bg-emphasis': '#ebe9e4',
  'cal-bg-subtle': '#f5f4f2',
  'cal-bg-muted': '#f2f0ec',
  'cal-bg-inverted': '#1d3e2b',
  'cal-border': '#ddd8ce',
  'cal-border-emphasis': '#265138',
  'cal-border-subtle': '#e8e4dc',
  'cal-border-muted': '#efece6',
  'cal-border-booker': 'transparent',
  'cal-border-booker-width': '0px',
};

const DEFAULT_LENGTH = '30min';
const NO_TOPIC = 'your idea';

/** The time in Amman: as words, and as an hour from 0 to 24 */
export function ammanTime(date = new Date()) {
  const part = (options) => new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Amman', ...options }).format(date);
  const [hours, minutes] = part({ hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).split(':').map(Number);
  return { label: part({ hour: 'numeric', minute: '2-digit', hour12: true }), hour: hours + minutes / 60 };
}

/** Where that hour sits on the wave drawn in CalBookingModal.astro */
export const onTheWave = (hour) => ({ x: hour * 10, y: 32 + 24 * Math.cos((hour / 12) * Math.PI) });

/** "my next interview" is the visitor's; seen from Noor's side it is "your" */
export const titleFor = (topic) => `Let\u2019s talk about ${topic ? topic.replace(/\bmy\b/g, 'your') : NO_TOPIC}`;

/** Which of Noor's meetings a Cal.com address means, 30 minutes unless it says */
export function lengthFrom(href) {
  const [, length] = String(href ?? '').match(/cal\.com\/mohammad-noor\/([\w-]+)/) ?? [];
  return length ?? DEFAULT_LENGTH;
}

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

async function writeClipboard(text) {
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to execCommand fallback
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

/**
 * Booking links open the calendar on the page, in a <dialog>. The Cal.com
 * script only loads the first time someone opens it.
 * @param {{ embedLoader?: Function, slowTimeoutMs?: number }} [options]
 */
export function initCalModal({ embedLoader = EmbedSnippet, slowTimeoutMs = 8000 } = {}) {
  const dialog = document.getElementById('cal-booking-modal');
  if (!dialog) return null;

  const $ = (name) => dialog.querySelector(`[data-cal-${name}]`);
  const [title, text, embed, fallback, slowHint, live] = ['title', 'text', 'embed', 'fallback', 'slow-hint', 'live'].map($);
  const [sun, clock, zone, copy, copyHint] = ['sun', 'clock', 'zone', 'copy-email', 'copy-hint'].map($);
  const lengths = Array.from(dialog.querySelectorAll('input[name="cal-length"]'));
  const plainText = text.textContent;

  let state = 'idle';
  let mounted = null;
  let length = DEFAULT_LENGTH;
  let topic = '';
  let listening = false;
  let lastTrigger = null;
  let clockTimer = 0;
  let slowTimer = 0;
  let closeTimer = 0;
  let copyTimer = 0;

  function setState(next) {
    state = next;
    dialog.dataset.calState = next;
    if (next !== 'loading') clearTimeout(slowTimer);
    slowHint.hidden = true;
    fallback.hidden = next !== 'error';
  }

  const announce = (words) => (live.textContent = words);

  function showFallback() {
    setState('error');
    announce('The calendar did not open here. You can book on Cal.com or write an email.');
  }

  function showBooked() {
    setState('confirmed');
    title.textContent = 'It\u2019s booked';
    text.textContent = 'The invite is on its way to your email. Talk soon!';
    announce('It\u2019s booked. The invite is on its way to your email.');
    window.gtag?.('event', 'cal_booking_confirmed', { event_category: 'engagement' });
  }

  function tellTime() {
    const { label, hour } = ammanTime();
    const { x, y } = onTheWave(hour);
    sun.setAttribute('cx', x.toFixed(1));
    sun.setAttribute('cy', y.toFixed(1));
    clock.textContent = `It\u2019s ${label} here in Amman.`;
    const yours = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (yours) zone.textContent = `The calendar is in your own time (${yours.replaceAll('_', ' ')}).`;
  }

  function listen(ns) {
    if (listening) return;
    listening = true;
    const on = (action, callback) => ns('on', { action, callback });
    on('linkReady', () => {
      if (state === 'confirmed') return;
      setState('ready');
      announce('The calendar is open');
    });
    on('linkFailed', showFallback);
    on('bookingSuccessfulV2', showBooked);
    on('__closeIframe', close);
  }

  function mount() {
    const calLink = `${CAL_USERNAME}/${length}`;
    mounted = `${calLink} ${topic}`;
    embed.innerHTML = '';
    title.textContent = titleFor(topic);
    text.textContent = plainText;
    lengths.forEach((input) => (input.checked = input.value === length));
    dialog.querySelectorAll('[data-cal-external]').forEach((link) => (link.href = `https://cal.com/${calLink}`));

    setState('loading');
    clearTimeout(slowTimer);
    slowTimer = setTimeout(() => (slowHint.hidden = state !== 'loading'), slowTimeoutMs);

    try {
      const Cal = embedLoader(CAL_SCRIPT_URL);
      Cal('init', CAL_NAMESPACE, { origin: CAL_ORIGIN });
      const ns = Cal.ns?.[CAL_NAMESPACE] || Cal;
      document.querySelector('script[src*="app.cal.com/embed/embed.js"]')?.addEventListener(
        'error',
        () => {
          if (state === 'loading') showFallback();
        },
        { once: true }
      );

      // The dark side already says who, how long and where
      ns('ui', {
        theme: 'light',
        hideEventTypeDetails: true,
        layout: 'month_view',
        cssVarsPerTheme: { light: CSS_VARS_LIGHT },
      });
      listen(ns);
      ns('inline', {
        elementOrSelector: embed,
        calLink,
        config: {
          layout: 'month_view',
          theme: 'light',
          ...(topic && { notes: `Hi Noor, I'd like to talk about ${topic}.` }),
        },
      });
    } catch {
      showFallback();
    }
  }

  function open({ href = CAL_BASE, trigger = null } = {}) {
    clearTimeout(closeTimer);
    lastTrigger = trigger || document.activeElement;
    topic = trigger?.dataset?.about ?? '';
    length = lengthFrom(href);

    tellTime();
    clearInterval(clockTimer);
    clockTimer = setInterval(tellTime, 30000);

    document.documentElement.classList.add('cal-modal-open');
    dialog.classList.remove('is-closing');
    if (!dialog.open) dialog.showModal();
    if (prefersReducedMotion()) dialog.classList.add('is-open');
    else requestAnimationFrame(() => dialog.classList.add('is-open'));

    const wanted = `${CAL_USERNAME}/${length} ${topic}`;
    if (mounted !== wanted || state === 'error' || state === 'confirmed') mount();
  }

  function finishClose() {
    clearTimeout(closeTimer);
    dialog.classList.remove('is-open', 'is-closing');
    if (dialog.open) dialog.close();
    document.documentElement.classList.remove('cal-modal-open');
    if (lastTrigger?.isConnected) lastTrigger.focus({ preventScroll: true });
  }

  function close() {
    if (!dialog.open || dialog.classList.contains('is-closing')) return;
    clearInterval(clockTimer);
    if (prefersReducedMotion()) {
      finishClose();
      return;
    }
    dialog.classList.remove('is-open');
    dialog.classList.add('is-closing');
    closeTimer = setTimeout(finishClose, 200);
  }

  function handleDocumentClick(event) {
    const link = event.target?.closest?.(`a[href^="https://cal.com/${CAL_USERNAME}"]:not([data-cal-external])`);
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0 || event.defaultPrevented) return;
    event.preventDefault();
    open({ href: link.getAttribute('href'), trigger: link });
  }

  document.addEventListener('click', handleDocumentClick);
  $('close').addEventListener('click', close);
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) close();
  });
  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    close();
  });

  lengths.forEach((input) =>
    input.addEventListener('change', () => {
      length = input.value;
      mount();
    })
  );

  $('retry').addEventListener('click', () => {
    // A blocked script stays blocked until it is asked for again, and the
    // new one has not heard what to report back
    if (window.Cal && !window.Cal.instance) {
      window.Cal.loaded = false;
      listening = false;
      document.querySelector('script[src*="app.cal.com/embed/embed.js"]')?.remove();
    }
    mount();
  });

  copy.addEventListener('click', async () => {
    if (!(await writeClipboard(copy.dataset.calCopyEmail || EMAIL))) return;
    copyHint.textContent = 'Copied';
    announce('Email address copied');
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => (copyHint.textContent = 'Copy'), 2000);
  });

  return {
    open,
    close,
    destroy() {
      document.removeEventListener('click', handleDocumentClick);
      clearInterval(clockTimer);
      [slowTimer, closeTimer, copyTimer].forEach(clearTimeout);
    },
  };
}
