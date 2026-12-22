import { test, expect } from '@playwright/test';

const current = (page) => page.locator('.timeline__chapter[aria-current]');
const lampAt = (page) =>
  page.evaluate(() => {
    const line = document.querySelector('.timeline__line').getBoundingClientRect();
    const lamp = document.querySelector('.timeline__lamp').getBoundingClientRect();
    return ((lamp.left + lamp.width / 2 - line.left) / line.width) * 100;
  });
const scrollToChapter = (page, year, share = 0.3) =>
  page.locator(`#journey-${year}`).evaluate((el, s) => {
    window.scrollBy({ top: el.getBoundingClientRect().top - window.innerHeight * s, behavior: 'instant' });
  }, share);

for (const [width, height] of [[320, 568], [375, 667], [390, 844], [1440, 900]]) {
  test(`the timeline fits and stays under the header at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto('/');
    await scrollToChapter(page, '2019');
    await expect(current(page)).toHaveAttribute('href', '#journey-2019');

    const layout = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      spilling: Array.from(document.querySelectorAll('.timeline__chapter')).filter((el) => el.scrollWidth > el.clientWidth).length,
      gap: Math.round(document.querySelector('.timeline').getBoundingClientRect().top - document.querySelector('header').getBoundingClientRect().bottom),
    }));
    expect(layout.overflow).toBeLessThanOrEqual(0);
    expect(layout.spilling).toBe(0);
    expect(Math.abs(layout.gap)).toBeLessThanOrEqual(2);
  });
}

test('the light travels through the years as the visitor scrolls', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');

  const seen = [];
  for (const year of ['2013', '2017', '2019', '2021']) {
    await scrollToChapter(page, year);
    const link = page.locator(`.timeline__chapter[href="#journey-${year}"]`);
    await expect(link).toHaveAttribute('aria-current', 'true');
    await expect(current(page)).toHaveCount(1);

    const [start, length] = await link.evaluate((el) => [Number(el.dataset.start), Number(el.dataset.length)]);
    const at = await lampAt(page);
    expect(at).toBeGreaterThanOrEqual(start - 0.5);
    expect(at).toBeLessThanOrEqual(start + length + 0.5);
    seen.push(at);
  }
  expect(seen).toEqual([...seen].sort((a, b) => a - b));
});

test('a year on the timeline takes the keyboard to its chapter, clear of the bars above', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'reduce' }); // no smooth scrolling to wait for
  await page.goto('/');
  await page.locator('.timeline__chapter[href="#journey-2019"]').focus();
  await page.keyboard.press('Enter');

  await expect(current(page)).toHaveAttribute('href', '#journey-2019');
  const clear = await page.evaluate(() =>
    document.querySelector('#journey-2019 .chapter__year').getBoundingClientRect().top -
    document.querySelector('.timeline').getBoundingClientRect().bottom);
  expect(clear).toBeGreaterThan(0);
  expect(clear).toBeLessThan(200);
});

test('The Wizard in the story leads to its room, clear of the header', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.locator('#journey-2021 .text-link').click();
  await expect(page).toHaveURL(/#room-wizard$/);

  const clear = () => page.evaluate(() =>
    document.querySelector('#room-wizard').getBoundingClientRect().top - document.querySelector('header').getBoundingClientRect().bottom);
  await expect.poll(clear).toBeGreaterThan(8);
  expect(await clear()).toBeLessThan(120);
});
