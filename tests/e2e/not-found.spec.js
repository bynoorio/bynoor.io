import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const MISSING = '/this-page-is-gone/';
const centre = (locator) =>
  locator.evaluate((el) => {
    const box = el.getBoundingClientRect();
    return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
  });
const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

test('a missing address answers 404 with a way back', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (err) => errors.push(err.message));

  const response = await page.goto(MISSING);
  expect(response.status()).toBe(404);
  await expect(page.locator('h1')).toHaveText('This page isn’t here, but the light is on.');
  await expect(page.locator('.hero-proof__item')).toHaveCount(3);

  for (const link of await page.locator('.hero-proof__item').all()) {
    expect((await page.request.get(await link.getAttribute('href'))).status()).toBe(200);
  }
  await page.getByRole('link', { name: 'Go to the homepage' }).click();
  await expect(page).toHaveURL('/');
  expect(errors).toEqual([]);
});

test('the zero is the lamp: it follows the mouse and goes back to being the zero', async ({ page }) => {
  await page.setViewportSize({ width: 1200, height: 900 });
  await page.goto(MISSING);
  await expect(page.locator('#hero')).toHaveClass(/hero--lit/);
  const lamp = page.locator('[data-hero-lamp]');
  const home = await centre(page.locator('[data-hero-socket]'));
  await expect.poll(async () => distance(await centre(lamp), home)).toBeLessThan(2);

  await page.mouse.move(800, 200);
  await expect.poll(async () => distance(await centre(lamp), { x: 800, y: 200 })).toBeLessThan(2);

  await page.mouse.move(800, 20); // onto the header
  await expect.poll(async () => distance(await centre(lamp), home)).toBeLessThan(2);
});

test('under reduced motion a still, round zero sits where the lamp would', async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1200, height: 900 } });
  const page = await context.newPage();
  await page.goto(MISSING);
  await expect(page.locator('#hero')).toHaveClass(/hero--painted/);
  await expect(page.locator('#hero')).not.toHaveClass(/hero--lit/);
  await expect(page.locator('.hero__invite--mouse')).toBeHidden();

  const off = await page.evaluate(() => {
    const stop = document.querySelector('[data-hero-stop]');
    const box = stop.getBoundingClientRect();
    const disc = getComputedStyle(stop, '::before');
    const lamp = document.querySelector('[data-hero-lamp]');
    const at = new DOMMatrix(lamp.style.transform);
    const hero = document.querySelector('#hero').getBoundingClientRect();
    const d = parseFloat(lamp.style.width);
    return {
      x: box.x + parseFloat(disc.left) - (hero.x + at.e + d / 2),
      y: box.y + parseFloat(disc.top) - (hero.y + at.f + d / 2),
      size: parseFloat(disc.width) - d,
    };
  });
  for (const [key, px] of Object.entries(off)) expect(Math.abs(px), key).toBeLessThan(2);
  await context.close();
});

for (const [width, height] of [[1440, 900], [1024, 700], [768, 1024], [375, 667], [320, 568]]) {
  test(`fits and passes the axe audit at ${width}x${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto(MISSING);
    await expect(page.locator('#hero')).toHaveClass(/hero--lit/);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);

    // Its own styles sit on top of the homepage's, not under them
    expect((await page.locator('h1').boundingBox()).x).toBeGreaterThanOrEqual(20);
    await expect(page.locator('.hero__btn--primary')).not.toHaveCSS('padding-left', '0px');

    // The way home is on the first screen
    const button = await page.getByRole('link', { name: 'Go to the homepage' }).boundingBox();
    expect(button.y + button.height).toBeLessThanOrEqual(height);

    const { violations } = await new AxeBuilder({ page }).include('main').withTags(['wcag2a', 'wcag2aa']).analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target)}`)).toEqual([]);
  });
}
