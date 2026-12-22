import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const place = (page, share) =>
  page.locator('.quote--nagarajan').evaluate((el, s) => {
    window.scrollBy({ top: el.getBoundingClientRect().top - window.innerHeight * s, behavior: 'instant' });
  }, share);

/** 0 at the bottom of the climb, 100 at the top */
const starHeight = (page) =>
  page.evaluate(() => {
    const climb = document.querySelector('.star').getBoundingClientRect();
    const light = document.querySelector('.star__light').getBoundingClientRect();
    return Math.round((100 * (climb.bottom - light.top - light.height / 2)) / climb.height);
  });

for (const [width, height] of [[1440, 900], [390, 844]]) {
  test(`the star rises as the visitor reads, at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto('/');
    await place(page, 0.8);
    await expect.poll(() => starHeight(page)).toBeLessThan(15);
    await place(page, 0.3);
    await expect.poll(() => starHeight(page)).toBeGreaterThan(35);
    await place(page, -0.3);
    await expect.poll(() => starHeight(page)).toBe(100);
  });
}

test('reduced motion shows the star at the top', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await place(page, 0.8);
  expect(await starHeight(page)).toBe(100);
});

for (const [width, height] of [[1200, 900], [375, 667], [320, 568]]) {
  test(`fits and passes axe with color-contrast enabled at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/#recommendations');
    await expect(page.locator('.quote')).toHaveCount(2);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);

    const results = await new AxeBuilder({ page })
      .include('#recommendations')
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
  });
}

test('sits after How I Work and before Teaching', async ({ page }) => {
  await page.goto('/');
  const ids = await page.locator('main > section[id]').evaluateAll((sections) => sections.map((s) => s.id));
  const at = ids.indexOf('recommendations');
  expect(ids[at - 1]).toBe('skills');
  expect(ids[at + 1]).toBe('teach');
});
