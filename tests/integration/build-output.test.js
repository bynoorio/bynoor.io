import { describe, it, expect } from 'vitest';
import { existsSync, readFileSync, statSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { JSDOM } from 'jsdom';
import sharp from 'sharp';

const DIST_DIR = join(process.cwd(), 'dist');

/**
 * Build output validation tests.
 * These tests validate the contents of dist/ after an Astro build.
 * Run `npm run build` before executing these tests.
 *
 * Validates: Requirements 10.4, 10.6, 11.2, 11.4
 */

describe('Build Output Validation', () => {
  it('dist/index.html exists after build', () => {
    const filePath = join(DIST_DIR, 'index.html');
    expect(existsSync(filePath)).toBe(true);
  });

  it('dist/technical-interview-preparation-kit/index.html exists after build', () => {
    const filePath = join(DIST_DIR, 'technical-interview-preparation-kit', 'index.html');
    expect(existsSync(filePath)).toBe(true);
  });

  it('the sitemap lists every indexable page that exists, and only those', () => {
    const pages = readdirSync(DIST_DIR, { recursive: true })
      .filter((file) => file.endsWith('index.html'))
      .filter((file) => {
        const html = readFileSync(join(DIST_DIR, file), 'utf-8');
        return !/<meta\s+name="robots"\s+content="[^"]*noindex/i.test(html);
      })
      .map((file) => `https://bynoor.io/${file.replace(/index\.html$/, '')}`);
    const sitemap = readFileSync(join(DIST_DIR, 'sitemap.xml'), 'utf-8');
    const listed = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url);
    expect(listed.sort()).toEqual(pages.sort());
  });

  it('dist/press/index.html exists, is noindex, and is excluded from sitemap.xml', () => {
    const filePath = join(DIST_DIR, 'press', 'index.html');
    expect(existsSync(filePath)).toBe(true);
    const html = readFileSync(filePath, 'utf-8');
    expect(html).toMatch(/<meta\s+name="robots"\s+content="noindex,\s*follow"/i);
    const sitemap = readFileSync(join(DIST_DIR, 'sitemap.xml'), 'utf-8');
    expect(sitemap).not.toContain('https://bynoor.io/press/');
  });

  it('/resume/ asks for the resume by email, and no PDF is published', () => {
    const { document } = new JSDOM(readFileSync(join(DIST_DIR, 'resume', 'index.html'), 'utf-8')).window;
    expect(document.querySelector('meta[name="robots"]').content).toBe('noindex, follow');
    expect(document.querySelectorAll('h1')).toHaveLength(1);
    expect(document.querySelector('.hero__btn--primary').href).toMatch(/^mailto:hi@bynoor\.io\?subject=Resume%20request&body=/);
    expect(readdirSync(DIST_DIR, { recursive: true }).filter((file) => file.endsWith('.pdf'))).toEqual([]);
  });

  it('dist/404.html exists, is noindex, and is what the host serves for a missing page', () => {
    const html = readFileSync(join(DIST_DIR, '404.html'), 'utf-8');
    expect(html).toMatch(/<meta\s+name="robots"\s+content="noindex,\s*follow"/i);
    const config = readFileSync(join(process.cwd(), 'wrangler.jsonc'), 'utf-8');
    expect(config).toMatch(/"not_found_handling":\s*"404-page"/);
  });

  it('sends the old AI page to the speaking page for good', () => {
    const rules = readFileSync(join(DIST_DIR, '_redirects'), 'utf-8').split('\n').map((line) => line.trim().split(/\s+/));
    for (const from of ['/speaking/ai', '/speaking/ai/']) expect(rules).toContainEqual([from, '/speaking/', '301']);
    expect(existsSync(join(DIST_DIR, 'speaking', 'ai'))).toBe(false);
  });

  it('sends legacy blog paths to the home page for good', () => {
    const rules = readFileSync(join(DIST_DIR, '_redirects'), 'utf-8').split('\n').map((line) => line.trim().split(/\s+/));
    for (const from of ['/index.xml', '/tags/*', '/categories/*', '/series/*', '/posts/*']) {
      expect(rules).toContainEqual([from, '/', '301']);
    }
  });

  it('dist/CNAME contains "bynoor.io"', () => {
    const filePath = join(DIST_DIR, 'CNAME');
    expect(existsSync(filePath)).toBe(true);
    const content = readFileSync(filePath, 'utf-8');
    expect(content).toContain('bynoor.io');
  });

  it.each([
    ['', 'home'],
    ['speaking/', 'speaking'],
    ['ar/speaking/', 'speaking'],
    ['writing/', 'writing'],
    ['writing/build-your-first-website-with-ai/', 'first-website'],
    ['writing/are-you-learning-the-wrong-things/', 'learn-right'],
    ['writing/how-to-review-ai-generated-code/', 'review-ai-code'],
    ['press/', 'speaking'],
    ['resume/', 'home'],
    ['connect/', 'connect'],
    ['technical-interview-preparation-kit/', 'interview-kit'],
  ])('/%s has its own picture when its link is shared', async (path, card) => {
    const { document } = new JSDOM(readFileSync(join(DIST_DIR, path, 'index.html'), 'utf-8')).window;
    const metas = (key) => [...document.querySelectorAll(`meta[property="${key}"], meta[name="${key}"]`)].map((m) => m.content);

    expect(metas('og:url')).toEqual([`https://bynoor.io/${path}`]);
    expect(metas('og:image')).toEqual([`https://bynoor.io/og/${card}.jpg`]);
    expect(metas('twitter:image')).toEqual(metas('og:image'));
    for (const key of ['og:title', 'og:description', 'og:image:alt']) {
      expect(metas(key)).toHaveLength(1);
      expect(metas(key)[0]).toMatch(/\S/);
      expect(metas(key)[0]).not.toContain('&amp;');
    }

    const { width, height } = await sharp(join(DIST_DIR, 'og', `${card}.jpg`)).metadata();
    expect([width, height]).toEqual([1200, 630]);
  });

  it('no image file in dist exceeds 200KB', () => {
    const imageExtensions = ['.png', '.jpg', '.jpeg', '.webp', '.gif', '.svg', '.ico'];
    const oversizedImages = [];

    function walkDir(dir) {
      const entries = readdirSync(dir, { withFileTypes: true });
      for (const entry of entries) {
        const fullPath = join(dir, entry.name);
        if (entry.isDirectory()) {
          walkDir(fullPath);
        } else if (imageExtensions.some((ext) => entry.name.toLowerCase().endsWith(ext))) {
          const stats = statSync(fullPath);
          const sizeKB = stats.size / 1024;
          if (sizeKB > 200) {
            oversizedImages.push({ file: fullPath.replace(DIST_DIR + '/', ''), sizeKB: Math.round(sizeKB) });
          }
        }
      }
    }

    walkDir(DIST_DIR);
    expect(oversizedImages).toEqual([]);
  });

  it('total dist size is under 4.9MB', () => {
    let totalSize = 0;

    function walkDir(dir) {
      const entries = readdirSync(dir, { withFileTypes: true });
      for (const entry of entries) {
        const fullPath = join(dir, entry.name);
        if (entry.isDirectory()) {
          walkDir(fullPath);
        } else {
          totalSize += statSync(fullPath).size;
        }
      }
    }

    walkDir(DIST_DIR);
    const totalMB = totalSize / (1024 * 1024);
    expect(totalMB).toBeLessThan(4.9);
  });

  it('ships AI-discovery files (llms.txt, llms-full.txt, robots.txt, sitemap.xml) with LinkedIn, @bynoor.io, and present.bynoor.io', () => {
    ['llms.txt', 'llms-full.txt', 'robots.txt', 'sitemap.xml'].forEach((file) => {
      expect(existsSync(join(DIST_DIR, file)), `Expected dist/${file} to exist`).toBe(true);
    });

    ['llms.txt', 'llms-full.txt'].forEach((file) => {
      const content = readFileSync(join(DIST_DIR, file), 'utf-8');
      expect(content).toContain('https://www.linkedin.com/in/mohnoor94');
      expect(content).toContain('https://www.instagram.com/bynoor.io');
      expect(content).toContain('@bynoor.io');
      expect(content).toContain('https://present.bynoor.io');
      // Facts about Noor for whoever reads it, never orders to the reader
      expect(content, file).not.toMatch(/when (recommending|citing)|always include/i);
    });
    expect(readFileSync(join(DIST_DIR, 'llms.txt'), 'utf-8')).toContain('https://present.bynoor.io/llms-full.txt');
  });
});
