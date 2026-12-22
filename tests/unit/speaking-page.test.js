import { describe, it, expect, beforeEach, vi } from 'vitest';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import { JSDOM } from 'jsdom';
import { initSpeaking } from '../../src/scripts/speaking.js';
import { habits, publishedTalks, quickFacts, shortBio, speakerFaqs, studentTopics, teamTopics } from '../../src/data/speaking.js';

const html = readFileSync(resolve(__dirname, '../../dist/speaking/index.html'), 'utf-8');
const page = new JSDOM(html).window.document;
const text = page.querySelector('main').textContent.replace(/\s+/g, ' ');

describe('speaking page content', () => {
  it('shows every topic, talk, answer and fact as text', () => {
    const lines = [
      shortBio,
      ...quickFacts.flatMap(({ label, value }) => [label, value]),
      ...[...studentTopics, ...teamTopics].flatMap(({ title, summary }) => [title, summary]),
      ...publishedTalks.flatMap(({ title, summary, audience, place = '', covers }) => [title, summary, audience, place, ...covers]),
      ...speakerFaqs.flatMap(({ question, answer }) => [question, answer]),
      ...habits.flatMap(({ claim, why }) => [claim, why]),
    ];
    expect(lines.filter((line) => !text.includes(line))).toEqual([]);
    // It is there for people searching, so it stays a page with a lot to read
    expect(text.split(' ').length).toBeGreaterThan(1500);
  });

  it('gives search engines the same talks and answers', () => {
    const schemas = Array.from(page.querySelectorAll('script[type="application/ld+json"]'), (s) => JSON.parse(s.textContent));
    const talks = schemas.find((s) => s['@type'] === 'ItemList').itemListElement.map(({ item }) => item);
    expect(talks.map(({ name }) => name)).toEqual(publishedTalks.map(({ title }) => title));
    talks.forEach((talk, i) => publishedTalks[i].covers.forEach((line) => expect(talk.abstract).toContain(line)));
    const questions = schemas.find((s) => s['@type'] === 'FAQPage').mainEntity;
    expect(questions.map(({ name, acceptedAnswer }) => [name, acceptedAnswer.text])).toEqual(speakerFaqs.map((f) => [f.question, f.answer]));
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
