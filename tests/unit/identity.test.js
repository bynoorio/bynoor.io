import { describe, it, expect } from 'vitest';
import { existsSync, readFileSync } from 'fs';
import { resolve } from 'path';
import { JSDOM } from 'jsdom';
import { appearances, person } from '../../src/data/identity.js';
import { arabicPage, arabicTalks } from '../../src/data/speaking-ar.js';
import { englishPage, habits, publishedTalks, studentTopics, talkId, teamTopics, workshops } from '../../src/data/speaking.js';

const files = ['', 'speaking/', 'ar/speaking/', 'connect/', 'technical-interview-preparation-kit/'];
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

  it('describes each event in full, and never guesses a ticket price', () => {
    for (const path of ['', 'speaking/', 'ar/speaking/', 'connect/']) {
      const events = all(schemas(path), 'Event');
      expect(events.map(({ name }) => name), path).toEqual(appearances.map(({ event }) => event));
      events.forEach((event, i) => {
        expect(event.endDate, path).toBe(event.startDate);
        expect(event.eventStatus, path).toBe('https://schema.org/EventScheduled');
        expect(event.performer, path).toMatchObject({ '@id': person['@id'], name: person.name });
        expect(event.organizer.url, `${path} ${event.name}`).toMatch(/^https:\/\//);
        expect(event, path).not.toHaveProperty('offers');
        const { slides } = appearances[i];
        if (slides) {
          expect(event['@id'], `${path} ${event.name}`).toBe(`https://bynoor.io/speaking/#event-${talkId(slides)}`);
          expect(event.workFeatured, `${path} ${event.name}`).toEqual({ '@id': `${slides}#talk` });
        } else {
          expect(event, `${path} ${event.name}`).not.toHaveProperty('@id');
          expect(event, `${path} ${event.name}`).not.toHaveProperty('workFeatured');
        }
        const images = [event.image].flat();
        images.forEach((image) => {
          expect(image, `${path} ${event.name}`).toMatch(/^https:/);
          if (image.startsWith('https://bynoor.io/')) expect(existsSync(resolve(__dirname, '../../dist', new URL(image).pathname.slice(1))), image).toBe(true);
        });
      });
    }
  });

  it('tells of the university classes in both languages and to AI readers', () => {
    for (const path of ['speaking/', 'ar/speaking/']) expect(read(pages[path].querySelector('main')), path).toMatch(/2013.*150|150.*2013/s);
    for (const file of ['llms.txt', 'llms-full.txt']) expect(readFileSync(resolve(__dirname, '../../dist', file), 'utf-8'), file).toContain('classes of about 150 students');
  });

  it('offers keynotes and panels, but never says they were given', () => {
    const texts = [...files.map(html), ...['llms.txt', 'llms-full.txt'].map((file) => readFileSync(resolve(__dirname, '../../dist', file), 'utf-8'))];
    texts.forEach((text) => expect(text).not.toMatch(/keynote speaker|experienced guest|delivers [^.]*keynotes|regularly speaks|bar-raising|متحدث رئيسي/i));
  });

  it('describes only what the interview kit has', () => {
    const doc = pages['technical-interview-preparation-kit/'];
    expect(html('technical-interview-preparation-kit/')).not.toMatch(/system design/i);
    expect(doc.title.length).toBeLessThanOrEqual(60);
    expect(doc.querySelector('meta[name="description"]').content.length).toBeLessThanOrEqual(160);
    // The date in the markup is the date on the page
    const [article] = all(schemas('technical-interview-preparation-kit/'), 'TechArticle');
    const shown = doc.querySelector('.resources__updated').textContent.replace('Last updated', '').trim();
    expect(new Date(article.dateModified).toDateString()).toBe(new Date(`${shown} UTC`).toDateString());
    const ids = Array.from(doc.querySelectorAll('.kit-pages a[href^="/speaking/#"]'), (link) => link.getAttribute('href').split('#')[1]);
    expect(ids.length).toBe(2);
    ids.forEach((id) => expect(pages['speaking/'].getElementById(id), id).not.toBeNull());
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
    for (const path of ['speaking/', 'ar/speaking/']) {
      const spoken = pages[path].querySelector('#spoken');
      appearances.forEach(({ event, session, proof, recap, slides }) => {
        if (path === 'speaking/') expect(read(spoken), path).toContain(event);
        expect(read(spoken), path).toContain(session);
        [proof?.href, recap?.href, slides].filter(Boolean).forEach((href) => expect(spoken.querySelector(`a[href="${href}"]`), href).not.toBeNull());
      });
    }
  });

  it('keeps each photo on the event it was taken at, and lists the earlier times a talk was given', () => {
    // The file names end with the year
    all(schemas('speaking/'), 'Event').forEach(({ name, startDate, image }) => {
      [image].flat().filter((url) => url.startsWith('https://bynoor.io/')).forEach((url) => expect(url, name).toContain(`-${startDate.slice(0, 4)}.`));
    });
    const earlier = appearances.filter(({ slides }, i) => slides && appearances.findIndex((a) => a.slides === slides) < i);
    expect(earlier.length).toBeGreaterThan(0);
    for (const path of ['speaking/', 'ar/speaking/']) expect(pages[path].querySelectorAll('.deck__also').length, path).toBe(earlier.length);
  });
});

describe('the English and Arabic speaking pages', () => {
  it('says "AI" and "Jordan" where a search result shows it', () => {
    for (const path of ['speaking/']) {
      const doc = pages[path];
      for (const text of [doc.title, doc.querySelector('h1').textContent]) {
        expect(text, path).toMatch(/\bAI\b/);
        expect(text, path).toContain('Jordan');
      }
    }
  });

  it('has one heading, its own address, and a title and description that fit', () => {
    for (const path of ['ar/speaking/']) {
      const doc = pages[path];
      expect(doc.querySelectorAll('h1').length, path).toBe(1);
      expect(doc.querySelector('link[rel="canonical"]').href, path).toBe(`https://bynoor.io/${path}`);
      expect(doc.title.length, path).toBeLessThanOrEqual(60);
      const { length } = doc.querySelector('meta[name="description"]').content;
      expect(length, path).toBeGreaterThanOrEqual(50);
      expect(length, path).toBeLessThanOrEqual(160);
      // But the ones Samira and Yanal wrote
      expect(html(path).replace(/2:00 lecture—|at this stage—/g, ''), path).not.toMatch(/—|&mdash;|&#8212;/);
    }
  });

  it('says in Arabic everything the English page offers', () => {
    const arabic = read(pages['ar/speaking/'].querySelector('main'));
    const ids = (list) => list.map(({ id }) => id).sort();
    expect(ids(arabicPage.studentTopics)).toEqual(ids(studentTopics));
    expect(ids(arabicPage.workshops)).toEqual(ids(workshops));
    expect(ids(arabicPage.teamTopics)).toEqual(ids(teamTopics));
    [...arabicPage.studentTopics, ...arabicPage.workshops, ...arabicPage.teamTopics].forEach(({ title, summary, covers = [] }) =>
      [title, summary, ...covers].forEach((line) => expect(arabic).toContain(line)));
    arabicPage.faqs.forEach(({ answer }) => expect(arabic).toContain(answer));
    // Both pages are drawn from the same keys, so neither can miss a part
    expect(Object.keys(arabicPage).sort()).toEqual(Object.keys(englishPage).sort());
    Object.keys(englishPage.words).forEach((key) => expect(arabicPage.words, key).toHaveProperty(key));
    expect(arabicPage.habits.map(({ right }) => right)).toEqual(habits.map(({ right }) => right));
    // Every talk has its Arabic words, and an alt for each photo
    expect(Object.keys(arabicTalks).sort()).toEqual(publishedTalks.map(({ url }) => talkId(url)).sort());
    publishedTalks.forEach(({ url, photos = [] }) => {
      const { alts = [], summary, covers } = arabicTalks[talkId(url)];
      expect(alts.length).toBe(photos.length);
      [summary, ...covers].forEach((line) => expect(arabic).toContain(line));
    });
  });

  it('never shows a topic as a talk that was given', () => {
    for (const path of ['speaking/', 'ar/speaking/']) {
      const cards = Array.from(pages[path].querySelectorAll('.deck'), ({ id }) => id);
      [...studentTopics, ...teamTopics].forEach(({ id }) => {
        expect(cards, path).not.toContain(id);
        expect(pages[path].getElementById(id), `${path} ${id}`).not.toBeNull();
      });
    }
    // Shown with photos, so it happened, under the name it was announced with
    publishedTalks.filter(({ photos }) => photos).forEach(({ url, title }) => expect(appearances.find(({ slides }) => slides === url)?.session).toBe(title));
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
    for (const href of ['/ar/speaking/']) expect(pages['speaking/'].querySelector(`main a[href="${href}"]`), href).not.toBeNull();
  });

  it('links to present.bynoor.io llms.txt and llms-full.txt as plain-text alternates', () => {
    for (const path of ['speaking/', 'ar/speaking/']) {
      const alternates = Array.from(pages[path].querySelectorAll('head link[rel="alternate"][type="text/plain"]'), (l) => [l.getAttribute('href'), l.getAttribute('title')]);
      expect(alternates, path).toEqual([
        ['https://present.bynoor.io/llms.txt', 'All talks by Mohammad Noor Abu Khlaif, as plain text'],
        ['https://present.bynoor.io/llms-full.txt', 'All talks by Mohammad Noor Abu Khlaif, full text'],
      ]);
    }
  });
});
