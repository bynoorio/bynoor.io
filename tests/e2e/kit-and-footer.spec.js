import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const violations = async (page, selector) =>
  (await new AxeBuilder({ page }).include(selector).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()).violations.map(
    ({ id, nodes }) => `${id}: ${nodes.map((n) => n.target).join(', ')}`
  );

test('phones swipe through the cheat sheets, and tapping one opens that part of the kit', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const last = page.locator('.sheet').last();
  await last.scrollIntoViewIfNeeded();
  await expect(last).toBeInViewport({ ratio: 0.9 });
  // Anywhere on the sheet works, not only its title
  await last.click({ position: { x: 60, y: 300 } });
  await expect(page).toHaveURL(/technical-interview-preparation-kit\/#bit-manipulation-in-a-nutshell$/);
});

test('a lifted sheet stays lifted with the mouse on its bottom edge', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const sheet = page.locator('.sheet').nth(2);
  await sheet.scrollIntoViewIfNeeded();
  await page.waitForTimeout(1200);
  const box = await sheet.boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height - 4);
  for (let i = 0; i < 6; i++) {
    await page.waitForTimeout(150);
    expect(await sheet.evaluate((el) => el.matches(':hover'))).toBe(true);
  }
});

test('the light in the footer turns off and on', async ({ page }) => {
  await page.goto('/');
  const footer = page.locator('footer.footer');
  await page.getByRole('button', { name: 'Turn off the light' }).click();
  await expect(footer).toHaveClass(/is-dark/);
  await expect(page.locator('.footer__sky')).toHaveCSS('opacity', '1');
  await page.getByRole('button', { name: 'Turn on the light' }).press('Enter');
  await expect(footer).not.toHaveClass(/is-dark/);
});

for (const [width, height] of [
  [320, 640],
  [390, 844],
  [900, 800],
  [1440, 900],
]) {
  test(`kit and footer fit and are readable at ${width}px, light on and off`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width, height });
    await page.goto('/');
    expect(await violations(page, '#prep-kit')).toEqual([]);
    expect(await violations(page, 'footer.footer')).toEqual([]);
    await page.locator('.lamp').click();
    expect(await violations(page, 'footer.footer')).toEqual([]);

    const label = await page.locator('.lamp__label').boundingBox();
    expect(label.x).toBeGreaterThanOrEqual(0);
    expect(label.x + label.width).toBeLessThanOrEqual(width);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });
}

test('the last line of the footer goes back to the top', async ({ page }) => {
  for (const path of ['/', '/technical-interview-preparation-kit/']) {
    await page.goto(path);
    await page.locator('.footer__top').click();
    await expect.poll(() => page.evaluate(() => window.scrollY), path).toBe(0);
  }
});

test('the kit page footer can still book a call', async ({ page }) => {
  await page.goto('/technical-interview-preparation-kit/');
  await page.locator('footer a.footer__cta').click();
  await expect(page.locator('#cal-booking-modal')).toBeVisible();
});
