import { describe, it, expect } from 'vitest';
import { existsSync, readFileSync } from 'fs';
import { resolve } from 'path';
import { JSDOM } from 'jsdom';
import { appearances, fullPerson, person } from '../../src/data/identity.js';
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
});

describe('AI, speaker and trainer', () => {
  it('says all three, with his full name, in the search result and the job title', () => {
    for (const path of ['', 'speaking/', 'connect/']) {
      expect(pages[path].title, path).toMatch(/AI( & |\/)Tech Speaker( &|,) Trainer/);
      expect(pages[path].title, path).toContain(person.name);
      all(schemas(path), 'Person').filter(({ jobTitle }) => jobTitle).forEach(({ jobTitle }) => expect(jobTitle, path).toContain('AI & Tech Speaker and Trainer'));
    }
    expect(pages[''].title).toContain('Engineer');
    for (const path of ['', 'speaking/']) {
      const meta = (name) => pages[path].querySelector(`meta[name="${name}"], meta[property="${name}"]`).content;
      expect(meta('description'), path).toMatch(/AI (and|&) tech speaker,? and trainer/);
      expect(meta('og:title'), path).toMatch(/AI & Tech Speaker (and|&) Trainer/);
      expect(meta('twitter:title'), path).toBe(meta('og:title'));
    }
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

  it('names conferences and teams before universities and students, in the search result, the opening line and the share text', () => {
    const order = {
      'speaking/': ['conferences', 'engineering teams', 'universities', 'students'],
      'ar/speaking/': ['للمؤتمرات', 'والشركات', 'والجامعات', 'والطلاب'],
    };
    for (const [path, words] of Object.entries(order)) {
      const doc = pages[path];
      const meta = (name) => doc.querySelector(`meta[name="${name}"], meta[property="${name}"]`).content;
      const inOrder = (text, expected) => expect(expected.map((word) => text.indexOf(word)), text).toEqual(expected.map((word) => text.indexOf(word)).filter((at) => at >= 0).sort((a, b) => a - b));
      inOrder(meta('description'), words.slice(0, 3));
      [doc.querySelector('.speaking__lede').textContent, meta('og:description'), meta('twitter:description')].forEach((text) => inOrder(text, words));
      expect(doc.title, path).toContain(path === 'speaking/' ? 'Mohammad Noor Abu Khlaif' : 'محمد نور أبو خليف');
    }
    // "متحدث" alone can be read as a spokesperson, and he speaks and trains on both AI and tech
    const arabic = pages['ar/speaking/'];
    [arabic.title, arabic.querySelector('meta[name="description"]').content, arabic.querySelector('meta[property="og:title"]').content].forEach((text) =>
      expect(text).toMatch(/متحدث ومدرب .*(ذكاء اصطناعي وتقنية|الذكاء الاصطناعي والتقنية)/));
  });

  it('answers companies in both languages, and conference organizers in Arabic', () => {
    const questions = (path) => all(schemas(path), 'Question').map(({ name }) => name);
    expect(questions('speaking/')).toContain('Do you run corporate AI workshops for companies in Amman and the Gulf?');
    expect(questions('ar/speaking/')).toEqual(expect.arrayContaining(['هل يقدّم ورشات ذكاء اصطناعي للشركات في عمّان والخليج؟', 'كيف أحجز متحدثًا تقنيًا لمؤتمر في الأردن؟']));
  });

  it('says where he studied, worked and lives, and that he knows GitHub Copilot, on both pages', () => {
    for (const path of ['speaking/', 'ar/speaking/']) {
      const { mainEntity } = schemas(path).find((s) => s['@type'] === 'ProfilePage');
      expect(mainEntity.alumniOf, path).toEqual(fullPerson.alumniOf);
      expect(mainEntity.homeLocation, path).toMatchObject({ '@type': 'City', name: 'Amman', address: { addressCountry: 'JO' } });
      expect(mainEntity.knowsAbout, path).toContain('GitHub Copilot');
    }
  });

  it('gives AI readers the same Arabic profile in both files, with every event and how to book', () => {
    const [short, full] = ['llms.txt', 'llms-full.txt'].map((file) =>
      readFileSync(resolve(__dirname, '../../dist', file), 'utf-8').split('\n## ').find((part) => part.startsWith('Arabic Speaker Profile'))?.trim());
    expect(short).toBeTruthy();
    expect(full).toBe(short);
    ['**للمؤتمرات:** متاح', '**للشركات:** متاح', 'hi@bynoor.io', 'https://cal.com/mohammad-noor', 'https://bynoor.io/ar/speaking/'].forEach((text) => expect(short).toContain(text));
    appearances.forEach(({ session, slides, proof }) => expect(short).toContain(`[${session}](${slides ?? proof.href})`));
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
