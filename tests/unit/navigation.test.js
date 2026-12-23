import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { initNavigation } from '../../src/scripts/navigation.js';
import { lightAt } from '../../src/scripts/nav-light.js';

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
  const stops = [
    { y: 0, x: 100 },
    { y: 1000, x: 200 },
    { y: 3000, x: 300 },
  ];

  it('is on a link when its section arrives, and between links on the way', () => {
    expect(lightAt(stops, 0)).toBe(100);
    expect(lightAt(stops, 500)).toBe(150);
    expect(lightAt(stops, 1000)).toBe(200);
    expect(lightAt(stops, 2000)).toBe(250);
  });

  it('stays at the ends', () => {
    expect(lightAt(stops, -50)).toBe(100);
    expect(lightAt(stops, 9000)).toBe(300);
  });
});
