import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('hero renders converging lines canvas, warm greeting, mantra, portrait, zero Arabic, and show-only proof strip', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (err) => errors.push(err.message));

  await page.setViewportSize({ width: 1200, height: 900 });
  await page.goto('/');
  await page.waitForLoadState('domcontentloaded');

  await expect(page.locator('#hero h1')).toContainText("Hi, I'm Noor.");
  await expect(page.locator('#hero .hero__tagline')).toHaveText('I build the systems other engineers build on.');
  await expect(page.locator('#hero [data-hero-stack]')).toHaveCount(0);
  await expect(page.locator('#hero [data-hero-drop]')).toHaveCount(0);

  const heroText = await page.locator('#hero').textContent();
  expect(heroText).not.toMatch(/[\u0600-\u06FF]/);

  const portraitBox = await page.locator('#hero .hero__portrait-frame').boundingBox();
  expect(portraitBox).not.toBeNull();
  expect(portraitBox.width).toBeGreaterThanOrEqual(120);

  const canvasBox = await page.locator('#hero canvas.hero__canvas').boundingBox();
  expect(canvasBox).not.toBeNull();
  expect(canvasBox.width).toBeGreaterThan(300);
  expect(canvasBox.height).toBeGreaterThan(300);

  const proofItems = page.locator('#hero .hero-proof__item');
  await expect(proofItems).toHaveCount(3);

  const emailLink = page.locator('#hero a[href="mailto:hi@bynoor.io"]');
  await expect(emailLink).toBeVisible();
  expect(await emailLink.getAttribute('data-copy-email')).toBeNull();

  const copyBtn = page.locator('#hero button[data-copy-email="hi@bynoor.io"]');
  await expect(copyBtn).toBeVisible();
  await copyBtn.click();
  await expect(copyBtn.locator('.hero__copy-inline-hint')).toHaveText('Copied');

  await page.mouse.move(760, 380);
  await page.mouse.click(860, 320);
  await page.waitForTimeout(200);
  expect(errors).toEqual([]);
});

test('tapping open hero background on 375px mobile works with zero page errors', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (err) => errors.push(err.message));

  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto('/');
  await page.waitForLoadState('domcontentloaded');

  await expect(page.locator('#hero [data-hero-drop]')).toHaveCount(0);
  const canvasBox = await page.locator('#hero canvas.hero__canvas').boundingBox();
  expect(canvasBox).not.toBeNull();

  const emailBox = await page.locator('#hero a[href="mailto:hi@bynoor.io"]').boundingBox();
  const copyBox = await page.locator('#hero button[data-copy-email="hi@bynoor.io"]').boundingBox();
  expect(emailBox.width).toBeGreaterThanOrEqual(44);
  expect(emailBox.height).toBeGreaterThanOrEqual(44);
  expect(copyBox.width).toBeGreaterThanOrEqual(44);
  expect(copyBox.height).toBeGreaterThanOrEqual(44);

  await page.mouse.click(310, 420);
  await page.waitForTimeout(200);
  expect(errors).toEqual([]);
});

test('header transitions from pine green over hero to warm parchment after scrolling past hero', async ({ page }) => {
  await page.setViewportSize({ width: 1200, height: 900 });
  await page.goto('/');
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(300);

  const header = page.locator('.header');
  await expect(header).toHaveClass(/header--hero-dark/);
  await expect(header).not.toHaveClass(/header--past-hero/);

  await page.evaluate(() => {
    const highlights = document.getElementById('highlights');
    const headerEl = document.querySelector('.header');
    if (highlights) {
      const top = highlights.getBoundingClientRect().top + window.scrollY - (headerEl?.offsetHeight || 64);
      window.scrollTo({ top, behavior: 'instant' });
    }
  });
  await page.waitForTimeout(300);

  await expect(header).toHaveClass(/header--past-hero/);
});

test('axe audit scoped to #hero passes with color-contrast enabled at 1200px', async ({ page }) => {
  await page.setViewportSize({ width: 1200, height: 900 });
  await page.goto('/');
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(800);

  const results = await new AxeBuilder({ page })
    .include('#hero')
    .withTags(['wcag2a', 'wcag2aa'])
    .analyze();

  const violations = results.violations.map((v) => ({
    id: v.id,
    impact: v.impact,
    description: v.description,
    nodes: v.nodes.length,
    targets: v.nodes.map((n) => n.target),
  }));

  expect(violations, `Hero accessibility violations at 1200px: ${JSON.stringify(violations, null, 2)}`).toHaveLength(0);
});

test('axe audit scoped to #hero passes with color-contrast enabled at 375px', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto('/');
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(800);

  const results = await new AxeBuilder({ page })
    .include('#hero')
    .withTags(['wcag2a', 'wcag2aa'])
    .analyze();

  const violations = results.violations.map((v) => ({
    id: v.id,
    impact: v.impact,
    description: v.description,
    nodes: v.nodes.length,
    targets: v.nodes.map((n) => n.target),
  }));

  expect(violations, `Hero accessibility violations at 375px: ${JSON.stringify(violations, null, 2)}`).toHaveLength(0);
});
