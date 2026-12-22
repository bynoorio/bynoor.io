import { describe, it, expect, afterEach, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { JSDOM } from 'jsdom';
import { initHeroStage } from '../../src/scripts/hero-stage.js';

function createHeroDom({ html } = {}) {
  const page = html ?? readFileSync(resolve(__dirname, '../../dist/index.html'), 'utf-8');
  const { window } = new JSDOM(page, { pretendToBeVisual: true, url: 'http://localhost:4173/' });
  vi.stubGlobal('window', window);
  vi.stubGlobal('document', window.document);
  // jsdom has no canvas: this is the "no WebGL2" browser
  window.HTMLCanvasElement.prototype.getContext = () => null;
  return { window, document: window.document };
}

// Lamp movement and painting need a real browser: see tests/e2e/hero-stage.spec.js
describe('Hero light', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('keeps the greeting intact, with proof links to each section', () => {
    const { document } = createHeroDom();
    const hero = document.querySelector('#hero');
    expect(hero.querySelector('h1').textContent).toBe("Hi, I'm Noor. (Mohammad Noor Abu Khlaif)");
    expect(Array.from(hero.querySelectorAll('.hero-proof__item'), (a) => a.getAttribute('href')))
      .toEqual(['#projects', '#highlights', '#teach']);
  });

  it('leaves the static full stop in place when WebGL2 is unavailable', () => {
    const { document, window } = createHeroDom();
    const raf = vi.spyOn(window, 'requestAnimationFrame');
    const stage = initHeroStage(document);
    const hero = document.querySelector('#hero');

    hero.dispatchEvent(new window.Event('pointermove', { bubbles: true }));
    expect(hero.className).toBe('hero');
    expect(raf).not.toHaveBeenCalled();
    expect(() => stage.destroy()).not.toThrow();
  });

  it('does nothing on pages without a hero', () => {
    const { document } = createHeroDom({ html: '<main></main>' });
    expect(() => initHeroStage(document).destroy()).not.toThrow();
  });
});
