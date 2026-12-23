import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

/** Put "Noor is a rising star" at a share of the screen's height */
const place = (page, share) =>
  page.locator('.night .quote__large').evaluate((el, s) => {
    window.scrollBy({ top: el.getBoundingClientRect().top - window.innerHeight * s, behavior: 'instant' });
  }, share);

/** How far the light still is from its place at the end of the sentence */
const toGo = (page) =>
  page.evaluate(() => {
    const middle = (selector) => {
      const box = document.querySelector(selector).getBoundingClientRect();
      return { x: box.left + box.width / 2, y: box.top + box.height / 2 };
    };
    const light = middle('.rise__light');
    const place = middle('.rise');
    return { left: Math.round(place.x - light.x), below: Math.round(light.y - place.y) };
  });

for (const [width, height] of [[1440, 900], [390, 844]]) {
  test(`the light rises to be the full stop, at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto('/');
    await place(page, 0.92);
    await expect.poll(async () => (await toGo(page)).below).toBeGreaterThan(height * 0.4);
    const start = await toGo(page);
    expect(start.left).toBeGreaterThan(width * 0.25);
    await place(page, 0.65);
    await expect.poll(async () => (await toGo(page)).below).toBeLessThan(start.below / 2);
    await place(page, 0.2);
    await expect.poll(() => toGo(page)).toEqual({ left: 0, below: 0 });
  });
}

test('reduced motion shows the light in its place', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await place(page, 0.8);
  expect(await toGo(page)).toEqual({ left: 0, below: 0 });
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
