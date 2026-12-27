import { describe, it, expect, beforeEach, vi } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { JSDOM } from 'jsdom';
import { initPress } from '../../src/scripts/press.js';
import { announcementDetails, pressBios, pressPhotos } from '../../src/data/press.js';

const DIST_DIR = resolve(__dirname, '../../dist');
const html = readFileSync(join(DIST_DIR, 'press', 'index.html'), 'utf-8');
const doc = new JSDOM(html).window.document;

describe('press kit page content', () => {
  it('marks the page as noindex, follow', () => {
    const robots = doc.querySelector('meta[name="robots"]');
    expect(robots?.content).toBe('noindex, follow');
  });

  it('renders every curated photo with a valid download link into dist/', () => {
    const downloadLinks = Array.from(doc.querySelectorAll('.photo-card a[download]'));
    expect(downloadLinks.map((a) => a.getAttribute('download'))).toEqual(
      pressPhotos.map((photo) => photo.downloadName)
    );
    downloadLinks.forEach((link) => {
      const href = link.getAttribute('href').replace(/^\//, '');
      expect(existsSync(join(DIST_DIR, href)), `Missing asset: ${href}`).toBe(true);
    });
  });

  it('renders every bio in English and Arabic, both visible without JS', () => {
    for (const key of ['en', 'ar']) {
      pressBios[key].forEach((bio) => {
        const version = doc.querySelector(`[data-bio-card="${bio.id}"] [data-bio-version="${key}"]`);
        expect(version.hidden).toBe(false);
        expect(version.getAttribute('lang')).toBe(key);
        expect(version.getAttribute('dir')).toBe(key === 'ar' ? 'rtl' : 'ltr');
        bio.paragraphs.forEach((paragraph) => expect(version.textContent).toContain(paragraph));
      });
    }
  });

  it('offers the same bios in both languages, each with its word count', () => {
    expect(pressBios.ar.map(({ id }) => id)).toEqual(pressBios.en.map(({ id }) => id));
    expect(pressBios.en.map(({ id }) => id)).toContain('stage-intro');
    const counts = Array.from(doc.querySelectorAll('.bio-card__count')).map((el) => parseInt(el.textContent, 10));
    const words = pressBios.en.flatMap((bio, i) => [bio, pressBios.ar[i]]).map((bio) => bio.paragraphs.join(' ').split(/\s+/).length);
    expect(counts).toEqual(words);
  });

  it('includes every official announcement detail with a copy control', () => {
    const detailsText = doc.querySelector('.details-list').textContent;
    const copyValues = Array.from(doc.querySelectorAll('[data-copy-value]')).map(
      (btn) => btn.getAttribute('data-copy-value')
    );

    announcementDetails.forEach(({ value }) => {
      expect(detailsText).toContain(value);
      expect(copyValues).toContain(value);
    });
  });
});

describe('press kit interactions', () => {
  let writeText;

  beforeEach(() => {
    writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(window, 'isSecureContext', { value: true, configurable: true });
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });
    document.body.innerHTML = doc.querySelector('main').outerHTML;
    initPress(document);
  });

  it('opens every card in English and switches one card at a time', () => {
    const shown = () => Array.from(document.querySelectorAll('[data-bio-card]'), (card) =>
      card.querySelector('[data-bio-version]:not([hidden])').dataset.bioVersion);
    expect(shown()).toEqual(['en', 'en', 'en', 'en']);

    const card = document.querySelector('[data-bio-card="short"]');
    card.querySelector('[data-bio-switch="ar"]').click();
    expect(shown()).toEqual(['en', 'ar', 'en', 'en']);
    expect(document.activeElement).toBe(card.querySelector('[data-bio-switch="en"]'));

    document.activeElement.click();
    expect(shown()).toEqual(['en', 'en', 'en', 'en']);
  });

  it('copies the full joined bio text when clicking a bio copy button', async () => {
    const fullBioCard = document.querySelector('[data-bio-card="full"] [data-bio-version="en"]');
    fullBioCard.querySelector('[data-copy-bio-card]').click();

    await Promise.resolve();
    expect(writeText).toHaveBeenCalledWith(pressBios.en[2].paragraphs.join('\n\n'));
  });
});
