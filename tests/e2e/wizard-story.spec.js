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
