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

  it('renders every bio with its word count', () => {
    const cards = Array.from(doc.querySelectorAll('[data-bio-card]'));
    expect(cards.map((card) => card.dataset.bioCard)).toEqual(['one-liner', 'short', 'full', 'stage-intro']);
    pressBios.forEach((bio, i) => {
      bio.paragraphs.forEach((paragraph) => expect(cards[i].textContent).toContain(paragraph));
      const words = bio.paragraphs.join(' ').split(/\s+/).length;
      expect(cards[i].querySelector('.bio-card__count').textContent).toBe(`${words} words`);
    });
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

  it('copies the full joined bio text when clicking a bio copy button', async () => {
    const fullBioCard = document.querySelector('[data-bio-card="full"]');
    fullBioCard.querySelector('[data-copy-bio-card]').click();

    await Promise.resolve();
    expect(writeText).toHaveBeenCalledWith(pressBios[2].paragraphs.join('\n\n'));
  });
});
