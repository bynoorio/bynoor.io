import { describe, it, expect } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { JSDOM } from 'jsdom';
import { articles, articleUrl, PROJECT, WRITING_BASE } from '../../src/data/writing.js';

const readDist = (relPath) => readFileSync(resolve(__dirname, '../../dist', relPath), 'utf-8');
const parseDoc = (relPath) => new JSDOM(readDist(relPath)).window.document;
// The two dashes Samira and Yanal wrote. Quoted words are never changed
const verbatim = /2:00 lecture—|at this stage—/g;
const schemas = (doc) =>
  Array.from(doc.querySelectorAll('script[type="application/ld+json"]'), (s) => JSON.parse(s.textContent));

describe('/writing/ index page', () => {
  const doc = parseDoc('writing/index.html');
  const html = readDist('writing/index.html');

  it('has one h1, canonical URL, valid SEO lengths, and clean copy', () => {
    expect(doc.querySelectorAll('h1')).toHaveLength(1);
    expect(doc.querySelector('link[rel="canonical"]')?.href).toBe(WRITING_BASE);
    expect(doc.title.length).toBeLessThanOrEqual(60);
    const descLen = doc.querySelector('meta[name="description"]').content.length;
    expect(descLen).toBeGreaterThanOrEqual(50);
    expect(descLen).toBeLessThanOrEqual(160);
    expect(html).not.toMatch(/—|&mdash;|&#8212;|eg\s*wizard|server-routed|fail-open|default-deny/i);
  });

  it('emits CollectionPage and BreadcrumbList JSON-LD linking all articles and the kit', () => {
    const list = schemas(doc);
    expect(list.map((s) => s['@type'])).toEqual(['CollectionPage', 'BreadcrumbList']);
    const urls = list[0].mainEntity.itemListElement.map((entry) => entry.item.url);
    expect(urls).toEqual([
      ...articles.map((a) => articleUrl(a.slug)),
      'https://bynoor.io/technical-interview-preparation-kit/',
    ]);
  });

  it('links to every published article and the interview kit', () => {
    for (const article of articles) {
      expect(doc.querySelector(`main a[href="/writing/${article.slug}/"]`)).not.toBeNull();
    }
    expect(doc.querySelector('main a[href="/technical-interview-preparation-kit/"]')).not.toBeNull();
  });
});

describe('/writing/<slug>/ articles', () => {
  it.each(articles)('$slug builds cleanly with SEO metadata, article schema, a short answer, and depth', (article) => {
    const rel = `writing/${article.slug}/index.html`;
    const html = readDist(rel);
    const doc = parseDoc(rel);

    expect(doc.querySelectorAll('h1')).toHaveLength(1);
    expect(doc.querySelector('link[rel="canonical"]')?.href).toBe(articleUrl(article.slug));
    expect(doc.title.length, doc.title).toBeLessThanOrEqual(60);
    const descLen = doc.querySelector('meta[name="description"]').content.length;
    expect(descLen).toBeGreaterThanOrEqual(50);
    expect(descLen).toBeLessThanOrEqual(160);

    // Non-negotiable site hygiene rules
    expect(html.replace(verbatim, '')).not.toMatch(/—|&mdash;|&#8212;/);
    expect(html).not.toMatch(/eg\s*wizard/i);
    expect(html).not.toMatch(/server-routed|fail-open|default-deny/i);

    // Structured data
    const list = schemas(doc);
    expect(list.map((s) => s['@type'])).toEqual([article.type, 'BreadcrumbList']);
    const tech = list[0];
    expect(tech.author['@id']).toBe('https://bynoor.io/#person');
    const basedOn = Array.isArray(tech.isBasedOn) ? tech.isBasedOn : [tech.isBasedOn];
    expect(basedOn.some((item) => item['@id'] === `${article.talkUrl}#talk`)).toBe(true);
    expect(doc.querySelector('.essay-short .scene__tag').textContent).toBe('The short answer');
    expect(doc.querySelector('#questions')).not.toBeNull();

    // TOC matches every h2 inside .essay-prose
    const tocIds = Array.from(doc.querySelectorAll('.toc__list a'), (a) => a.getAttribute('href').slice(1));
    const h2Ids = Array.from(doc.querySelectorAll('.essay-prose h2'), (h) => h.id);
    expect(tocIds).toEqual(h2Ids);

    // Substantial editorial depth
    const words = doc.querySelector('.essay-prose').textContent.trim().split(/\s+/).length;
    expect(words, article.slug).toBeGreaterThan(1600);
    // Without the short answer above the article. textContent joins the last word of a
    // block with the first of the next, so it always counts a little low
    const body = words - doc.querySelector('.essay-short').textContent.trim().split(/\s+/).length;
    expect(Math.abs(tech.wordCount - body) / body, 'wordCount matches the page').toBeLessThan(0.1);
    expect(Math.abs(parseInt(article.readTime, 10) - words / 215), `${words} words`).toBeLessThan(1.5);

    // The answer that search and AI tools quote is on the page, next to who wrote it
    expect(doc.querySelector('.essay-short').textContent).toContain(article.answer);
    expect(tech.abstract).toBe(article.answer);
    expect(doc.querySelector('.essay-hero a[rel="author"]').textContent).toBe('Mohammad Noor Abu Khlaif');

    // Progressive enhancement: no-JS shows explanations and hides interactive pick buttons
    doc.querySelectorAll('[data-why]').forEach((el) => expect(el.hidden).toBe(false));
    doc.querySelectorAll('[data-pick]').forEach((el) => expect(el.hidden).toBe(true));
    doc.querySelectorAll('[data-diff-note]').forEach((el) => expect(el.hidden).toBe(false));

    // What somebody in the room said about this talk, word for word
    const said = doc.querySelector('.room__words').textContent;
    for (const text of article.quote.paragraphs) expect(said).toContain(text.replace(/\[\[|\]\]/g, ''));

    // All internal links under /writing/ resolve to built files
    doc.querySelectorAll('main a[href^="/writing/"]').forEach((a) => {
      const target = a.getAttribute('href').replace(/^\//, '').split('#')[0];
      expect(existsSync(resolve(__dirname, '../../dist', target, 'index.html')), target).toBe(true);
    });
  });

  it('has 10 habits total in the learn-right article', () => {
    const doc = parseDoc('writing/are-you-learning-the-wrong-things/index.html');
    expect(doc.querySelectorAll('[data-writing-vote] .habit-card')).toHaveLength(10);
  });

  it('links the guide to the workshop repo, its live demo and the real commit of each step', () => {
    const doc = parseDoc('writing/build-your-first-website-with-ai/index.html');
    const links = Array.from(doc.querySelectorAll('.commit-step__link a'), (a) => a.href);
    expect(links).toEqual([...Object.values(PROJECT.commits).map((sha) => `${PROJECT.repo}/commit/${sha}`), PROJECT.demo]);
    expect(doc.querySelector(`.essay-hero a[href="${PROJECT.repo}"]`)).not.toBeNull();
    expect(schemas(doc)[0].mentions.codeRepository).toBe(PROJECT.repo);
    // The story reads to the end without JavaScript
    expect(doc.querySelector('[data-door-after]').hidden).toBe(false);
    expect(doc.querySelectorAll('[data-pull]:not([hidden])')).toHaveLength(3);
  });

  it('is linked from every matching talk card on /speaking/ and /ar/speaking/', () => {
    for (const rel of ['speaking/index.html', 'ar/speaking/index.html']) {
      const doc = parseDoc(rel);
      for (const article of articles) {
        const card = doc.getElementById(article.talkSlug);
        expect(card, `${rel}#${article.talkSlug}`).not.toBeNull();
        expect(card.querySelector(`a[href="/writing/${article.slug}/"]`), `${rel} -> ${article.slug}`).not.toBeNull();
      }
      const uj = doc.getElementById('ai-swe-2026');
      expect(uj.querySelector('a[href="/writing/are-you-learning-the-wrong-things/"]'), `${rel} UJ career essay`).not.toBeNull();
      expect(uj.querySelector('a[href="/writing/how-to-review-ai-generated-code/"]'), `${rel} UJ review essay`).not.toBeNull();
    }
  });
});
