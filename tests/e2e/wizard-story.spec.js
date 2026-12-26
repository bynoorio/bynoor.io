import { test, expect } from '@playwright/test';

const stageOf = (page) => page.locator('[data-wizard-story] [data-stage]');
const button = (page, n) => page.locator(`[data-stage-button="${n}"]`);

test('The Wizard story plays through once and settles on the finished platform', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await stageOf(page).evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));

  await expect(stageOf(page)).toHaveAttribute('data-stage', '1');
  await expect(stageOf(page)).toHaveAttribute('data-stage', '4', { timeout: 10000 });
  await expect(button(page, 4)).toHaveAttribute('aria-pressed', 'true');
});

test('picking a stage by keyboard stops the playback and stays put', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await stageOf(page).evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await expect(stageOf(page)).toHaveAttribute('data-stage', '1');

  await button(page, 2).focus();
  await page.keyboard.press('Enter');
  await page.waitForTimeout(2200); // longer than one playback step
  await expect(stageOf(page)).toHaveAttribute('data-stage', '2');
  await expect(button(page, 2)).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('[data-stage-button][aria-pressed="true"]')).toHaveCount(1);
});

test('reduced motion shows the finished platform without playing', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await stageOf(page).evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await page.waitForTimeout(600);
  await expect(stageOf(page)).toHaveAttribute('data-stage', '4');
});

test('on a phone the diagram stays in view and follows the stage being read', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 760 });
  await page.goto('/');
  for (const n of [1, 2, 3, 4, 2]) {
    // Bring each stage to just under the diagram, as a reader would
    await button(page, n).evaluate((el) => {
      const diagram = document.querySelector('[data-wizard-story] [data-stage]');
      window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - 64 - diagram.offsetHeight - 40, behavior: 'instant' });
    });
    await expect(stageOf(page)).toHaveAttribute('data-stage', String(n));
    await expect(button(page, n)).toHaveAttribute('aria-pressed', 'true');
    await expect(stageOf(page)).toBeInViewport({ ratio: 0.95 });
    await expect(button(page, n)).toBeInViewport({ ratio: 0.95 });
  }
});

test('on a phone, each step of the upgrade lights up as the visitor reaches it', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const steps = page.locator('.upgrade__step');
  const lit = (i) => steps.nth(i).evaluate((el) => Number(getComputedStyle(el, '::before').opacity));
  const reach = (i) => steps.nth(i).evaluate((el) => {
    window.scrollBy({ top: el.getBoundingClientRect().top - window.innerHeight * 0.45, behavior: 'instant' });
  });

  await reach(0);
  await expect.poll(() => lit(0)).toBe(1);
  // Longer than the timed version takes, which the wide layout has
  await page.waitForTimeout(2000);
  expect(await lit(4)).toBeLessThan(0.5);
  await reach(4);
  await expect.poll(() => lit(4)).toBe(1);
});
