import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import { JSDOM } from 'jsdom';
import { appearances, person } from '../../src/data/identity.js';
import { aiFaqs, aiTalks, arabicPage } from '../../src/data/ai-talks.js';

const files = ['', 'speaking/', 'speaking/ai/', 'ar/speaking/', 'connect/', 'technical-interview-preparation-kit/'];
const html = (path) => readFileSync(resolve(__dirname, '../../dist', path, 'index.html'), 'utf-8');
const pages = Object.fromEntries(files.map((path) => [path, new JSDOM(html(path)).window.document]));
const schemas = (path) => Array.from(pages[path].querySelectorAll('script[type="application/ld+json"]'), (s) => JSON.parse(s.textContent));
const read = (el) => el.textContent.replace(/\s+/g, ' ');

/** Every object of a type, however deep */
const all = (node, type) =>
  node && typeof node === 'object' ? [...(node['@type'] === type ? [node] : []), ...Object.values(node).flatMap((child) => all(child, type))] : [];

describe('who Noor is', () => {
  it('is the same person, in the same words, on every page', () => {
    for (const path of files) {
      const people = all(schemas(path), 'Person').filter((p) => p['@id'] === person['@id'] && p.name);
      expect(people.length, path).toBeGreaterThan(0);
      people.forEach((p) => {
        expect(p.name, path).toBe(person.name);
        if (p.sameAs) for (const key of ['jobTitle', 'image', 'sameAs', 'alternateName', 'worksFor']) expect(p[key], `${path} ${key}`).toEqual(person[key]);
      });
    }
  });

  it('only marks up questions a visitor can read on the page', () => {
    for (const path of files) {
      const main = read(pages[path].querySelector('main'));
      all(schemas(path), 'Question').forEach(({ name, acceptedAnswer }) => {
        expect(main, path).toContain(name);
        expect(main, path).toContain(acceptedAnswer.text);
      });
      expect(all(schemas(path), 'Review'), path).toEqual([]);
    }
  });

  it('shows where he has spoken, and links to whoever wrote about it', () => {
    for (const path of ['speaking/', 'speaking/ai/', 'ar/speaking/']) {
      const spoken = pages[path].querySelector('#spoken');
      appearances.forEach(({ event, session, proof, recap, slides }) => {
        expect(read(spoken), path).toContain(event);
        expect(read(spoken), path).toContain(session);
        [proof?.href, recap?.href, slides].filter(Boolean).forEach((href) => expect(spoken.querySelector(`a[href="${href}"]`), href).not.toBeNull());
      });
    }
  });
});

describe('the AI and Arabic pages', () => {
  it('says "AI" and "Jordan" where a search result shows it', () => {
    for (const path of ['speaking/', 'speaking/ai/']) {
      const doc = pages[path];
      for (const text of [doc.title, doc.querySelector('h1').textContent]) {
        expect(text, path).toMatch(/\bAI\b/);
        expect(text, path).toContain('Jordan');
      }
    }
  });

  it('has one heading, its own address, and a title and description that fit', () => {
    for (const path of ['speaking/ai/', 'ar/speaking/']) {
      const doc = pages[path];
      expect(doc.querySelectorAll('h1').length, path).toBe(1);
      expect(doc.querySelector('link[rel="canonical"]').href, path).toBe(`https://bynoor.io/${path}`);
      expect(doc.title.length, path).toBeLessThanOrEqual(60);
      const { length } = doc.querySelector('meta[name="description"]').content;
      expect(length, path).toBeGreaterThanOrEqual(50);
      expect(length, path).toBeLessThanOrEqual(160);
      expect(html(path), path).not.toMatch(/—|&mdash;|&#8212;/);
    }
  });

  it('shows every talk and answer', () => {
    const english = read(pages['speaking/ai/'].querySelector('main'));
    const arabic = read(pages['ar/speaking/'].querySelector('main'));
    aiTalks.forEach(({ id, en, ar }) => {
      [en.title, en.audience, en.summary, ...en.covers].forEach((line) => expect(english).toContain(line));
      [ar.title, ar.audience, ar.summary].forEach((line) => expect(arabic).toContain(line));
      expect(pages['speaking/ai/'].getElementById(id)).not.toBeNull();
    });
    aiFaqs.forEach(({ answer }) => expect(english).toContain(answer));
    arabicPage.workshops.forEach(({ text }) => expect(arabic).toContain(text));
  });

  it('is an Arabic page in Arabic, paired with the English one', () => {
    const doc = pages['ar/speaking/'];
    expect(doc.documentElement.lang).toBe('ar');
    expect(doc.querySelector('main').dir).toBe('rtl');
    expect(doc.querySelector('.header').closest('[lang]').lang).toBe('en');
    const pair = (path) => Object.fromEntries(Array.from(pages[path].querySelectorAll('link[hreflang]'), (l) => [l.hreflang, l.href]));
    expect(pair('ar/speaking/')).toEqual({ en: 'https://bynoor.io/speaking/', ar: 'https://bynoor.io/ar/speaking/', 'x-default': 'https://bynoor.io/speaking/' });
    expect(pair('speaking/')).toEqual(pair('ar/speaking/'));
  });

  it('can be reached from the speaking page', () => {
    for (const href of ['/speaking/ai/', '/ar/speaking/']) expect(pages['speaking/'].querySelector(`main a[href="${href}"]`), href).not.toBeNull();
  });
});
