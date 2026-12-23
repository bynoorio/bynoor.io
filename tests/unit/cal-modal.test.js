import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import { ammanTime, initCalModal, lengthFrom, onTheWave, titleFor } from '../../src/scripts/cal-modal.js';

// The real built window, so the script and the markup can't drift apart
const page = new DOMParser().parseFromString(readFileSync(resolve(__dirname, '../../dist/connect/index.html'), 'utf-8'), 'text/html');
const markup = page.getElementById('cal-booking-modal').outerHTML;

const $ = (selector) => document.querySelector(selector);
const click = (el, options = {}) => {
  const event = new window.MouseEvent('click', { bubbles: true, cancelable: true, button: 0, ...options });
  el.dispatchEvent(event);
  return event;
};

let dialog;
let calls;
let emit;
let loader;
let modal;

beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal('requestAnimationFrame', (cb) => cb());
  document.body.innerHTML = `
    <a id="plain" href="https://cal.com/mohammad-noor">Book</a>
    <a id="about" href="https://cal.com/mohammad-noor" data-about="my next interview">Book</a>
    <a id="short" href="https://cal.com/mohammad-noor/15min">Book</a>
    ${markup}`;
  dialog = $('#cal-booking-modal');
  dialog.showModal = () => dialog.setAttribute('open', '');
  dialog.close = () => dialog.removeAttribute('open');

  calls = [];
  const listeners = {};
  const ns = (method, arg) => {
    calls.push([method, arg]);
    if (method === 'on') listeners[arg.action] = arg.callback;
  };
  emit = (action) => listeners[action]({ detail: { data: {} } });
  loader = vi.fn(() => Object.assign(vi.fn(), { ns: { 'bynoor-booking': ns } }));
  modal = initCalModal({ embedLoader: loader, slowTimeoutMs: 5000 });
});

afterEach(() => {
  modal.destroy();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

const inline = () => calls.filter(([method]) => method === 'inline').map(([, arg]) => arg);

describe('booking helpers', () => {
  it('knows the time in Amman, and puts noon at the top of the wave', () => {
    const noon = ammanTime(new Date('2026-12-15T09:00:00Z'));
    expect(noon.hour).toBe(12);
    expect(noon.label).toMatch(/^12:00\sPM$/);
    expect(ammanTime(new Date('2026-12-15T21:30:00Z')).hour).toBe(0.5);
    expect(onTheWave(12).y).toBeLessThan(onTheWave(6).y);
    expect(onTheWave(0).y).toBeGreaterThan(onTheWave(6).y);
  });

  it('turns the visitor\u2019s subject around', () => {
    expect(titleFor('')).toBe('Let\u2019s talk about your idea');
    expect(titleFor('my next interview')).toBe('Let\u2019s talk about your next interview');
    expect(titleFor('a role on my team')).toBe('Let\u2019s talk about a role on your team');
  });

  it('opens the 30 minute calendar unless the link names another', () => {
    expect(lengthFrom('https://cal.com/mohammad-noor')).toBe('30min');
    expect(lengthFrom('https://cal.com/mohammad-noor/15min')).toBe('15min');
    expect(lengthFrom('https://cal.com/someone-else/60min')).toBe('30min');
  });
});

describe('booking window', () => {
  it('loads Cal.com only when opened, straight on the calendar', () => {
    expect(loader).not.toHaveBeenCalled();
    expect(click($('#plain')).defaultPrevented).toBe(true);
    expect(dialog.hasAttribute('open')).toBe(true);
    expect(dialog.dataset.calState).toBe('loading');
    expect(inline().at(-1).calLink).toBe('mohammad-noor/30min');
    expect(inline().at(-1).config.notes).toBeUndefined();
    emit('linkReady');
    expect(dialog.dataset.calState).toBe('ready');
  });

  it('leaves new-tab clicks and the Cal.com links alone', () => {
    for (const key of ['metaKey', 'ctrlKey', 'shiftKey', 'altKey']) {
      expect(click($('#plain'), { [key]: true }).defaultPrevented).toBe(false);
    }
    expect(click($('[data-cal-external]')).defaultPrevented).toBe(false);
    expect(dialog.hasAttribute('open')).toBe(false);
  });

  it('carries the subject into the title and the booking note', () => {
    click($('#about'));
    expect($('[data-cal-title]').textContent).toBe('Let\u2019s talk about your next interview');
    expect(inline().at(-1).config.notes).toBe("Hi Noor, I'd like to talk about my next interview.");
  });

  it('keeps the calendar when reopened, and changes it for another length', () => {
    click($('#plain'));
    emit('linkReady');
    modal.close();
    vi.advanceTimersByTime(300);
    expect(dialog.hasAttribute('open')).toBe(false);
    expect(document.activeElement).toBe($('#plain'));
    click($('#plain'));
    expect(inline().length).toBe(1);

    const short = $('input[value="15min"]');
    short.checked = true;
    short.dispatchEvent(new window.Event('change', { bubbles: true }));
    expect(inline().at(-1).calLink).toBe('mohammad-noor/15min');
    document.querySelectorAll('[data-cal-external]').forEach((a) => expect(a.href).toBe('https://cal.com/mohammad-noor/15min'));
  });

  it('follows a link to the short meeting', () => {
    click($('#short'));
    expect($('input[value="15min"]').checked).toBe(true);
    expect(inline().at(-1).calLink).toBe('mohammad-noor/15min');
  });

  it('says so when it is slow, when it fails, and when it is booked', () => {
    window.gtag = vi.fn();
    click($('#plain'));
    expect($('[data-cal-slow-hint]').hidden).toBe(true);
    vi.advanceTimersByTime(5000);
    expect($('[data-cal-slow-hint]').hidden).toBe(false);

    emit('linkFailed');
    expect($('[data-cal-fallback]').hidden).toBe(false);
    click($('[data-cal-retry]'));
    expect($('[data-cal-fallback]').hidden).toBe(true);
    expect(inline().length).toBe(2);

    emit('linkReady');
    emit('bookingSuccessfulV2');
    expect(dialog.dataset.calState).toBe('confirmed');
    expect($('[data-cal-title]').textContent).toBe('It\u2019s booked');
    expect(window.gtag).toHaveBeenCalledTimes(1);

    // Opening it again is for another booking
    modal.close();
    vi.advanceTimersByTime(300);
    click($('#plain'));
    expect(dialog.dataset.calState).toBe('loading');
    expect($('[data-cal-title]').textContent).toBe('Let\u2019s talk about your idea');
  });

  it('closes from the button, the backdrop and Escape', () => {
    for (const leave of [
      () => click($('[data-cal-close]')),
      () => click(dialog),
      () => dialog.dispatchEvent(new window.Event('cancel', { cancelable: true })),
    ]) {
      click($('#plain'));
      leave();
      vi.advanceTimersByTime(300);
      expect(dialog.hasAttribute('open')).toBe(false);
      expect(document.documentElement.classList.contains('cal-modal-open')).toBe(false);
    }
  });

  it('copies the email address', async () => {
    const writeText = vi.fn().mockResolvedValue();
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
    click($('[data-cal-copy-email]'));
    await vi.advanceTimersByTimeAsync(10);
    expect(writeText).toHaveBeenCalledWith('hi@bynoor.io');
    expect($('[data-cal-copy-hint]').textContent).toBe('Copied');
    await vi.advanceTimersByTimeAsync(2000);
    expect($('[data-cal-copy-hint]').textContent).toBe('Copy');
  });
});
