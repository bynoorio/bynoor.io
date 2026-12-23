import { test, expect } from '@playwright/test';

const lamp = (page) => page.locator('[data-moves-lamp]');
const place = (page, share) =>
  page.locator('.moves').evaluate((el, s) => {
    window.scrollBy({ top: el.getBoundingClientRect().top - window.innerHeight * s, behavior: 'instant' });
  }, share);

/** How far the line strays from its middle: 0 when it is straight */
const tangle = (page, layout) =>
  page.locator(`[data-knot="${layout}"]`).evaluate((path, axis) => {
    const across = path.getAttribute('d').slice(1).split('L').map((pair) => Number(pair.split(' ')[axis]));
    return Math.max(...across) - Math.min(...across);
  }, layout === 'wide' ? 1 : 0);

test('a mouse pulls the knot straight, brings the light, and lets go again', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await place(page, 0.25);
  await expect(lamp(page)).toHaveAttribute('data-at', '4');
  expect(await tangle(page, 'wide')).toBeGreaterThan(120);

  const box = await page.locator('.moves').boundingBox();
  await page.mouse.move(box.x + 20, box.y + 120);
  await expect(lamp(page)).toHaveAttribute('data-at', '1');
  await page.mouse.move(box.x + box.width * 0.6, box.y + 120, { steps: 5 });
  await expect(lamp(page)).toHaveAttribute('data-at', '3');
  await expect.poll(() => tangle(page, 'wide'), { timeout: 8000 }).toBe(0);

  await page.mouse.move(box.x + 20, 5);
  await expect(lamp(page)).toHaveAttribute('data-at', '4');
  await expect.poll(() => tangle(page, 'wide'), { timeout: 8000 }).toBeGreaterThan(120);
});

test('on a phone, scrolling untangles the line and carries the light down', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await place(page, 0.6);
  await expect(lamp(page)).toHaveAttribute('data-at', '1');
  expect(await tangle(page, 'tall')).toBeGreaterThan(120);

  await place(page, 0);
  await expect.poll(() => tangle(page, 'tall'), { timeout: 8000 }).toBe(0);
  await place(page, -0.6);
  await expect(lamp(page)).toHaveAttribute('data-at', '4');
});

for (const [width, height] of [[320, 568], [899, 1000], [1440, 900]]) {
  test(`the line never widens the page at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto('/');
    await place(page, 0.2);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
  });
}

test('reduced motion leaves the finished picture alone', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await place(page, 0.25);
  const before = await page.locator('[data-knot="wide"]').getAttribute('d');
  const box = await page.locator('.moves').boundingBox();
  await page.mouse.move(box.x + box.width * 0.6, box.y + 120, { steps: 4 });
  await page.waitForTimeout(300);
  expect(await page.locator('[data-knot="wide"]').getAttribute('d')).toBe(before);
  await expect(lamp(page)).toHaveAttribute('data-at', '4');
});
