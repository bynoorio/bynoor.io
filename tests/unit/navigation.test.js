import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { initNavigation } from '../../src/scripts/navigation.js';
import { progressAt } from '../../src/scripts/nav-light.js';

const $ = (selector) => document.querySelector(selector);
const press = (key, options = {}) =>
  document.dispatchEvent(new window.KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, ...options }));

beforeEach(() => {
  vi.stubGlobal('requestAnimationFrame', (cb) => cb());
  document.body.className = '';
  document.body.innerHTML = `
    <header class="header">
      <div class="nav__item--dropdown">
        <button class="nav__dropdown-trigger" aria-expanded="false">More</button>
        <div class="nav__dropdown-menu"><a href="#kit">Kit</a></div>
      </div>
      <button class="nav__hamburger" aria-expanded="false"><span data-menu-label>Menu</span></button>
    </header>
    <div id="mobile-menu" aria-hidden="true"><a href="#a" id="a">A</a><a href="#b" id="b">B</a></div>`;
  window.scrollY = 0;
});

afterEach(() => vi.unstubAllGlobals());

describe('header', () => {
  it('turns solid after scrolling and clear again at the top', () => {
    initNavigation();
    window.scrollY = 200;
    window.dispatchEvent(new window.Event('scroll'));
    expect($('.header').classList.contains('nav--scrolled')).toBe(true);
    window.scrollY = 0;
    window.dispatchEvent(new window.Event('scroll'));
    expect($('.header').classList.contains('nav--scrolled')).toBe(false);
  });
});

describe('More panel', () => {
  it('opens on click, and closes from outside, a link or Escape', () => {
    initNavigation();
    const trigger = $('.nav__dropdown-trigger');
    const isOpen = () => trigger.getAttribute('aria-expanded') === 'true' && $('.nav__item--dropdown').classList.contains('is-open');

    for (const close of [() => document.body.click(), () => $('.nav__dropdown-menu a').click(), () => trigger.click()]) {
      trigger.click();
      expect(isOpen()).toBe(true);
      close();
      expect(isOpen()).toBe(false);
    }
    trigger.click();
    press('Escape');
    expect(isOpen()).toBe(false);
    expect(document.activeElement).toBe(trigger);
  });
});

describe('phone menu', () => {
  it('opens and closes, and the button says which', () => {
    initNavigation();
    const button = $('.nav__hamburger');
    button.click();
    expect($('#mobile-menu').getAttribute('aria-hidden')).toBe('false');
    expect(button.textContent).toBe('Close');
    $('#a').click();
    expect($('#mobile-menu').getAttribute('aria-hidden')).toBe('true');
    expect(button.textContent).toBe('Menu');
    expect(document.body.classList.contains('menu-open')).toBe(false);
  });

  it('keeps keyboard focus on the button and the menu while open', () => {
    initNavigation();
    const button = $('.nav__hamburger');
    button.click();
    button.focus();
    press('Tab');
    expect(document.activeElement.id).toBe('a');
    press('Tab');
    press('Tab');
    expect(document.activeElement).toBe(button);
    press('Tab', { shiftKey: true });
    expect(document.activeElement.id).toBe('b');
    press('Escape');
    expect(document.activeElement).toBe(button);
  });
});

describe('the light on the navbar', () => {
  it('crosses the screen as the page is read', () => {
    expect(progressAt(0, 2000, 400)).toBe(0);
    expect(progressAt(500, 2000, 400)).toBe(100);
    expect(progressAt(2000, 2000, 400)).toBe(400);
  });

  it('stays on the screen, even past the ends or on a page that does not scroll', () => {
    expect(progressAt(-50, 2000, 400)).toBe(0);
    expect(progressAt(9000, 2000, 400)).toBe(400);
    expect(progressAt(0, 0, 400)).toBe(0);
  });
});
