import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import { JSDOM } from 'jsdom';
import { layOutKit, tree } from '../../src/data/kit-page.js';

const parse = (html) => new JSDOM(html).window.document;
const built = parse(readFileSync(resolve(__dirname, '../../dist/technical-interview-preparation-kit/index.html'), 'utf-8'));
const words = (el) => {
  const copy = el.cloneNode(true);
  copy.querySelectorAll('svg').forEach((svg) => svg.remove());
  return copy.textContent.replace(/\s+/g, ' ').trim();
};
const page = built.querySelector('.kit-pages');

describe('kit page layout', () => {
  it('keeps the words of a guide in order while putting sections in boxes', () => {
    const traversals = ['Pre-order', 'In-order', 'Post-order'].map((name) => `<li>${name}: x</li>`).join('');
    const types = ['binary tree', 'perfect binary tree', 'complete binary tree', 'balanced binary tree', 'full binary tree', 'binary search tree']
      .map((name) => `<li>A <strong>${name}</strong> is</li>`)
      .join('');
    const html = `<h2 id="one">One</h2><p>a</p><hr><h2 id="two">Two</h2><p>b</p><h3 id="bit-manipulation-in-a-nutshell">Bits</h3><p>c</p><h3 id="linked-lists-vs-arrays">Lists</h3><h3 id="sort-algorithms">Sort</h3><h4 id="deep">Deep</h4><ul>${traversals}${types}</ul>`;
    const out = parse(layOutKit(html));
    expect(words(out.body).replace(/\s/g, '')).toBe(words(parse(html).body).replace(/\s/g, ''));
    expect(out.querySelector('[data-kit="two"] [data-kit="sort-algorithms"] [data-kit="deep"] li')).not.toBeNull();
    expect(out.querySelector('[data-kit="one"] .kit-part__body').textContent).toBe('a');
  });

  it('stops the build when a heading it draws under is renamed', () => {
    expect(() => layOutKit('<h2 id="one">One</h2>')).toThrow(/no longer has/);
  });

  it('numbers a tree in the order it is walked', () => {
    const numbers = Array.from(parse(tree([4, 2, 5, 1, 6, 3, 7], { numbered: true })).querySelectorAll('text'));
    // Left to right across the drawing is smallest to largest
    const across = numbers.sort((a, b) => a.getAttribute('x') - b.getAttribute('x')).map((t) => t.textContent);
    expect(across.join('')).toBe('1234567');
  });

  it('uses every line of the Markdown', () => {
    const plain = (text) => text.replace(/[^\p{L}\p{N}]/gu, '');
    const source = readFileSync(resolve(__dirname, '../../src/content/guide/interview-kit.md'), 'utf-8').split(/^---$/m).slice(2).join('');
    const text = plain(words(page));
    const lines = source
      .split('\n')
      .map((line) => line.replace(/<[^>]*>/g, '').replace(/\]\([^)]*\)/g, '').replace(/&\w+;/g, '').replace(/^\s*\d+\. /, ''))
      .map(plain)
      .filter(Boolean);
    expect(lines.length).toBeGreaterThan(150);
    expect(lines.filter((line) => !text.includes(line))).toEqual([]);
  });

  it('lists every part and sheet in the contents, and hides the drawings from screen readers', () => {
    const links = Array.from(built.querySelectorAll('.toc__list a'), (a) => a.getAttribute('href').slice(1));
    expect(Array.from(page.querySelectorAll('h2, h3'), (h) => h.id)).toEqual(links);
    page.querySelectorAll('svg').forEach((svg) => expect(svg.getAttribute('aria-hidden')).toBe('true'));
  });
});
