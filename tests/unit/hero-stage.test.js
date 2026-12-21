import { describe, it, expect, afterEach, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { JSDOM } from 'jsdom';
import { initHeroStage } from '../../src/scripts/hero-stage.js';

function createHeroDom({ reducedMotion = true } = {}) {
  const html = readFileSync(resolve(__dirname, '../../dist/index.html'), 'utf-8');
  const dom = new JSDOM(html, { pretendToBeVisual: true, url: 'http://localhost:4173/' });
  const { window } = dom;

  const mockMatchMedia = vi.fn().mockImplementation((query) => ({
    matches: reducedMotion && query === '(prefers-reduced-motion: reduce)',
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));

  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: mockMatchMedia,
  });

  vi.stubGlobal('window', window);
  vi.stubGlobal('document', window.document);
  vi.stubGlobal('matchMedia', mockMatchMedia);

  return { dom, window, document: window.document };
}

describe('Pine Hero Converging Lines Stage', () => {
  let controller;

  afterEach(() => {
    if (controller) {
      controller.destroy();
      controller = null;
    }
    vi.unstubAllGlobals();
  });

  it('renders warm greeting, separate mantra, zero Arabic, canvas, no build button, and 3 show-only proof links', () => {
    const { document } = createHeroDom();
    controller = initHeroStage(document);

    const hero = document.querySelector('#hero');
    expect(hero.querySelector('h1').textContent).toContain("Hi, I'm Noor.");
    expect(hero.querySelector('.hero__tagline').textContent.trim()).toBe('I build the systems other engineers build on.');
    expect(hero.querySelector('canvas.hero__canvas')).not.toBeNull();
    expect(hero.querySelector('[data-hero-stack]')).toBeNull();
    expect(hero.querySelector('[data-hero-drop]')).toBeNull();
    expect(hero.textContent).not.toMatch(/[\u0600-\u06FF]/);
    expect(controller.getRibbonCount()).toBe(16);

    const items = Array.from(hero.querySelectorAll('.hero-proof__item'));
    expect(items.length).toBe(3);
    expect(items.map((a) => a.getAttribute('href'))).toEqual(['#projects', '#highlights', '#teach']);
  });

  it('handles pointermove and pointerdown cleanly without scheduling rAF under reduced motion', () => {
    const { document, window } = createHeroDom({ reducedMotion: true });
    const rafSpy = vi.spyOn(window, 'requestAnimationFrame');

    controller = initHeroStage(document);
    expect(typeof controller.getRibbonCount).toBe('function');
    expect(controller.getRibbonCount()).toBe(16);
    expect(rafSpy).not.toHaveBeenCalled();

    const hero = document.querySelector('#hero');
    expect(() => {
      hero.dispatchEvent(new window.Event('pointermove', { bubbles: true }));
      hero.dispatchEvent(new window.Event('pointerdown', { bubbles: true }));
    }).not.toThrow();
    expect(rafSpy).not.toHaveBeenCalled();
  });
});
