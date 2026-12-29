import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import { JSDOM } from 'jsdom';
import { litAt } from '../../src/scripts/channel-light.js';
import { channels } from '../../src/data/work-with-me.js';

describe('the light on the channels', () => {
  it('walks from the first to the last as the row moves up, and rests outside', () => {
    expect(litAt(900, 1000, 6)).toBe(-1);
    expect(litAt(860, 1000, 6)).toBe(0);
    expect(litAt(600, 1000, 6)).toBe(3);
    expect(litAt(361, 1000, 6)).toBe(5);
    expect(litAt(360, 1000, 6)).toBe(-1);
  });

  it.each(['dist/index.html', 'dist/connect/index.html'])('%s links every channel with a symbol and a name', (file) => {
    const { document } = new JSDOM(fs.readFileSync(file, 'utf8')).window;
    const links = Array.from(document.querySelectorAll('#links a'));
    expect(links.map((a) => a.getAttribute('href'))).toEqual(channels.map(({ href }) => href));
    expect(links.map((a) => a.textContent.trim())).toEqual(channels.map(({ label }) => `${label} (opens in a new tab)`));
    links.forEach((a) => expect(a.querySelector('svg[aria-hidden="true"] path').getAttribute('d')).toMatch(/^M/));
  });
});
