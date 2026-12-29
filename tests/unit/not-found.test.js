import { describe, it, expect } from 'vitest';
import { closestPage, initNotFound, readable } from '../../src/scripts/not-found.js';
import { lostPages } from '../../src/data/lost-pages.js';

const goesTo = (path) => closestPage(path)?.href ?? null;

describe('404 page', () => {
  it('knows where a mistyped address was going', () => {
    expect(goesTo('/speking')).toBe('/speaking/');
    expect(goesTo('/Spekaing/')).toBe('/speaking/');
    expect(goesTo('/intervew')).toBe('/technical-interview-preparation-kit/');
    expect(goesTo('/technical-interview-prep')).toBe('/technical-interview-preparation-kit/');
    expect(goesTo('/contact.html')).toBe('/connect/');
    expect(goesTo('/project')).toBe('/#projects');
    expect(goesTo('/ar/connect')).toBe('/ar/speaking/');
  });

  it('does not guess when it has no idea', () => {
    for (const path of ['/awfwae', '/this-page-is-gone/', '/wp-login.php', '/pricing', '/x', '/', '/كتاب']) {
      expect(goesTo(path), path).toBeNull();
    }
  });

  it('finds every page by each of its own words', () => {
    lostPages.forEach(({ href, words }) => words.forEach((word) => expect(goesTo(`/${word}`), word).toBe(href)));
  });

  it('shows an address as a person would read it', () => {
    expect(readable('/%D9%86%D9%88%D8%B1')).toBe('/نور');
    expect(readable('/%E0%A4%A')).toBe('/%E0%A4%A');
    expect(readable(`/${'a'.repeat(90)}/end`)).toHaveLength(44);
  });

  it('leaves the page as it is when opened at its own address', () => {
    document.body.innerHTML = '<p data-lost-message>Hello</p><a data-lost-home href="/">Home</a><a data-lost-email href="mailto:a@b.c?subject=x">Email</a>';
    initNotFound(document, { pathname: '/404', href: 'http://localhost/404' });
    expect(document.querySelector('[data-lost-message]').textContent).toBe('Hello');
    expect(document.querySelectorAll('a')).toHaveLength(2);
  });
});
