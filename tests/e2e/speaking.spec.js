import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const aim = (page) => page.evaluate(() => parseFloat(getComputedStyle(document.querySelector('.hall__light')).getPropertyValue('--aim')));

test('the spotlight follows the mouse', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/speaking/');
  await expect.poll(() => aim(page)).toBe(72);
  await page.mouse.move(288, 500);
  await expect.poll(() => aim(page)).toBe(20);
  // The lit people are where the light is
  const spots = () => page.locator('.hall__spot').evaluateAll((all) => all.map((el) => el.getBoundingClientRect()).map((box) => Math.round(box.x + box.width / 2)));
  await expect.poll(spots).toEqual([288, 288]);
});

test('on the Arabic page, where the hall is mirrored, it follows the mouse too', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/ar/speaking/');
  await expect.poll(() => aim(page)).toBe(72);
  await page.mouse.move(288, 500);
  const spots = () => page.locator('.hall__spot').evaluateAll((all) => all.map((el) => el.getBoundingClientRect()).map((box) => Math.round(box.x + box.width / 2)));
  await expect.poll(spots).toEqual([288, 288]);
});

test('the Arabic vote counts and speaks in Arabic', async ({ page }) => {
  await page.goto('/ar/speaking/');
  const habits = page.locator('.habit');
  for (let i = 0; i < 4; i += 1) await habits.nth(i).getByRole('button', { name: 'صحيحة' }).click();
  await expect(page.locator('.vote__score')).toHaveText('أصبت في 2 من 4.');
});

for (const path of ['/speaking/', '/ar/speaking/']) {
  test(`${path} opens a question, and the bio can be copied`, async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto(path);
    const second = page.locator('.faq details').nth(1);
    await expect(second.locator('p')).toBeHidden();
    await second.locator('summary').click();
    await expect(second.locator('p')).toBeVisible();
    await page.locator('[data-copy-bio]').click();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe((await page.locator('[data-bio]').textContent()).trim());
  });
}

test('the intro call opens the booking window about a talk', async ({ page }) => {
  await page.route('https://app.cal.com/**', (route) => route.abort());
  await page.goto('/speaking/');
  await page.locator('.hall').getByRole('link', { name: 'Book a 30-min intro call' }).click();
  await expect(page.locator('#cal-modal-title')).toHaveText('Let’s talk about a talk or workshop');
});

for (const [width, height] of [[320, 568], [390, 844], [820, 1100], [1440, 900]]) {
  test(`speaking page fits and is readable at ${width}px, before and after voting`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/speaking/');
    const check = async () => {
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
      const { violations } = await new AxeBuilder({ page }).include('main').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
      expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
    };
    await check();
    // Coloured bands reach both edges of the screen
    const bands = await page.locator('main > section').evaluateAll((all) => all.map((el) => Math.round(el.getBoundingClientRect().width)));
    expect(new Set(bands)).toEqual(new Set([await page.evaluate(() => document.documentElement.clientWidth)]));

    const habits = page.locator('.habit');
    for (let i = 0; i < 4; i += 1) await habits.nth(i).getByRole('button', { name: 'Wrong thing' }).click();
    await expect(page.locator('.vote__score')).toHaveText('You got 2 of 4.');
    await check();
  });
}

for (const path of ['/ar/speaking/']) {
  for (const [width, height] of [[320, 568], [390, 844], [820, 1100], [1440, 900]]) {
    test(`${path} fits and is readable at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(path);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
      const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
      expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
    });
  }
}

test('the menus still work on the Arabic page', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/ar/speaking/');
  await page.locator('.nav__hamburger').click();
  await expect(page.locator('#mobile-menu').getByRole('link', { name: 'Work with me' })).toBeVisible();
  await expect(page.locator('#mobile-menu')).toHaveCSS('direction', 'ltr');
});
