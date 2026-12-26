import { describe, it, expect, beforeEach, vi } from 'vitest';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import { JSDOM } from 'jsdom';
import { initSpeaking } from '../../src/scripts/speaking.js';
import { arabicFaqs, arabicTopics, habits, publishedTalks, quickFacts, shortBio, speakerFaqs, studentTopics, teamTopics, workshops } from '../../src/data/speaking.js';

const html = readFileSync(resolve(__dirname, '../../dist/speaking/index.html'), 'utf-8');
const page = new JSDOM(html).window.document;
const text = page.querySelector('main').textContent.replace(/\s+/g, ' ');

/** The images the sitemap lists for a page */
const listed = (path) => {
  const sitemap = readFileSync(resolve(__dirname, '../../dist/sitemap.xml'), 'utf-8');
  const entry = sitemap.split('<url>').find((url) => url.includes(`<loc>https://bynoor.io/${path}</loc>`));
  return Array.from(entry.matchAll(/<image:loc>(.+?)<\/image:loc>/g), ([, loc]) => loc);
};

describe('speaking page content', () => {
  it('shows every topic, talk, answer and fact as text', () => {
    const lines = [
      shortBio,
      ...quickFacts.flatMap(({ label, value }) => [label, value]),
      ...[...studentTopics, ...workshops, ...teamTopics].flatMap(({ title, summary }) => [title, summary]),
      ...arabicTopics,
      ...arabicFaqs.flatMap(({ question, answer }) => [question, answer]),
      ...publishedTalks.flatMap(({ title, summary, audience, place = '', covers }) => [title, summary, audience, place, ...covers]),
      ...speakerFaqs.flatMap(({ question, answer }) => [question, answer]),
      ...habits.flatMap(({ claim, why }) => [claim, why]),
    ];
    expect(lines.filter((line) => !text.includes(line))).toEqual([]);
    // It is there for people searching, so it stays a page with a lot to read
    expect(text.split(' ').length).toBeGreaterThan(2000);
  });

  it('gives search engines the same talks and answers', () => {
    const schemas = Array.from(page.querySelectorAll('script[type="application/ld+json"]'), (s) => JSON.parse(s.textContent));
    const talks = schemas.find((s) => s['@type'] === 'ItemList').itemListElement.map(({ item }) => item);
    expect(talks.map(({ name }) => name)).toEqual(publishedTalks.map(({ title }) => title));
    talks.forEach((talk, i) => publishedTalks[i].covers.forEach((line) => expect(talk.abstract).toContain(line)));
    const questions = schemas.find((s) => s['@type'] === 'FAQPage').mainEntity;
    expect(questions.map(({ name, acceptedAnswer }) => [name, acceptedAnswer.text])).toEqual([...speakerFaqs, ...arabicFaqs].map((f) => [f.question, f.answer]));
  });

  // The file names carry a hash. If this fails after changing a photo, copy the new address into public/sitemap.xml
  it('shows one address per talk photo to people, the schema and the sitemap', () => {
    const withPhotos = publishedTalks.filter(({ photos }) => photos);
    const figures = Array.from(page.querySelectorAll('.deck__photos'));
    expect(figures.map((f) => f.querySelector('figcaption').textContent)).toEqual(withPhotos.map(({ photoCaption }) => photoCaption));
    const images = figures.flatMap((f) => Array.from(f.querySelectorAll('img')));
    expect(images.map(({ alt }) => alt)).toEqual(withPhotos.flatMap(({ photos }) => photos.map(({ alt }) => alt)));
    const shown = images.map((img) => new URL(img.getAttribute('src'), 'https://bynoor.io').href);
    const list = Array.from(page.querySelectorAll('script[type="application/ld+json"]'), (s) => JSON.parse(s.textContent)).find((s) => s['@type'] === 'ItemList');
    expect(list.itemListElement.flatMap(({ item }) => (item.image ?? []).map(({ contentUrl }) => contentUrl))).toEqual(shown);
    expect(listed('speaking/')).toEqual(shown);
  });

  it('shows one described talk photo on the homepage, the AI page and the Arabic page', () => {
    for (const path of ['', 'speaking/ai/', 'ar/speaking/']) {
      const doc = new JSDOM(readFileSync(resolve(__dirname, '../../dist', path, 'index.html'), 'utf-8')).window.document;
      const photos = doc.querySelectorAll('figure img[src*="/mohammad-noor-"]');
      expect(photos.length, path).toBe(1);
      expect(photos[0].alt.length, path).toBeGreaterThan(20);
      expect(photos[0].closest('figure').querySelector('figcaption').textContent, path).toContain('SoftVerse');
      expect(listed(path), path).toContain(new URL(photos[0].getAttribute('src'), 'https://bynoor.io').href);
    }
  });

  it('leads from the other pages to a talk that is on this one', () => {
    for (const path of ['', 'speaking/ai/']) {
      const doc = new JSDOM(readFileSync(resolve(__dirname, '../../dist', path, 'index.html'), 'utf-8')).window.document;
      const links = Array.from(doc.querySelectorAll('main a[href^="/speaking/#"]'), (a) => a.getAttribute('href').split('#')[1]);
      expect(links.length, path).toBeGreaterThan(0);
      links.forEach((id) => expect(page.getElementById(id)?.className, id).toBe('deck'));
    }
  });

  it('is about more than AI, in the words people search with', () => {
    const topics = [...studentTopics, ...workshops, ...teamTopics];
    expect(topics.filter(({ title }) => /\bAI\b/.test(title)).length).toBeLessThan(topics.length / 2);
    const top = `${page.title} ${page.querySelector('meta[name="description"]').content} ${page.querySelector('h1').textContent}`;
    ['Speaker', 'Trainer', 'Jordan', 'Mohammad Noor Abu Khlaif', 'student events', 'workshops', 'Arabic'].forEach((word) => expect(top).toContain(word));
    ['متحدث', 'مدرب', 'الأردن', 'محمد نور أبو خليف'].forEach((word) => expect(text).toContain(word));
  });

  it('gives the same name, in English and Arabic, on every page about Noor', () => {
    ['index.html', 'connect/index.html', 'speaking/index.html'].forEach((file) => {
      const other = readFileSync(resolve(__dirname, '../../dist', file), 'utf-8');
      ['Mohammad Noor AbuKhleif', 'محمد نور أبو خليف'].forEach((name) => expect(other, file).toContain(name));
      const doc = new JSDOM(other).window.document;
      expect(doc.title.length, doc.title).toBeLessThanOrEqual(60);
      const length = doc.querySelector('meta[name="description"]').content.length;
      expect(length, file).toBeLessThanOrEqual(160);
    });
  });

  // Exactly as Samira wrote it. If this fails, fix the page, not the quote.
  it('quotes the audience word for word', () => {
    const words = Array.from(page.querySelectorAll('.heard blockquote p'), (p) => p.textContent.trim());
    expect(words).toEqual([
      'I was at your session at ASU today and honestly, it was so good that I stayed till the end even though it made me 15 minutes late to my 2:00 lecture—totally worth it.',
      '… It felt like we barely scratched the surface in just an hour, so if you’re ever down to come back for a deeper dive into any topic you’re into, we’d love to have you. Speaking as one of the attendees, I know a lot of my peers there would say the same',
    ]);
    expect(page.querySelector('.heard figcaption').textContent).toContain('Samira Sweidan');
    expect(Array.from(page.querySelectorAll('.heard a'), (a) => a.getAttribute('href'))).toEqual([
      'https://www.linkedin.com/in/samira-sweidan-003223391/',
      'https://present.bynoor.io/learn-right/',
    ]);
  });

  it('shows the answers to the vote when there is no script', () => {
    page.querySelectorAll('[data-why]').forEach((why) => expect(why.hidden).toBe(false));
    page.querySelectorAll('[data-pick]').forEach((pick) => expect(pick.hidden).toBe(true));
  });
});

describe('the vote', () => {
  beforeEach(() => {
    vi.stubGlobal('matchMedia', () => ({ matches: true }));
    document.body.innerHTML = page.querySelector('.vote').outerHTML;
    initSpeaking();
  });

  it('answers once per habit and counts the right ones', () => {
    const score = document.querySelector('[data-vote-score]');
    const items = Array.from(document.querySelectorAll('.habit'));
    items.forEach((item, i) => {
      const why = item.querySelector('[data-why]');
      const [wrong, right] = item.querySelectorAll('button');
      expect(why.hidden).toBe(true);
      expect(score.hidden).toBe(true);
      // Every guess correct but the first
      const guess = habits[i].right === (i !== 0) ? right : wrong;
      guess.click();
      (guess === right ? wrong : right).click();
      expect(why.hidden).toBe(false);
      expect(guess.getAttribute('aria-pressed')).toBe('true');
      expect(document.querySelector('[data-vote-live]').textContent).toContain(habits[i].why);
    });
    expect(score.hidden).toBe(false);
    expect(score.textContent).toBe('You got 3 of 4.');
  });
});
