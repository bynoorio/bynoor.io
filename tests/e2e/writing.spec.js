import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const ROUTES = [
  '/writing/',
  '/writing/build-your-first-website-with-ai/',
  '/writing/are-you-learning-the-wrong-things/',
  '/writing/ai-augmented-software-engineer/',
];

for (const route of ROUTES) {
  for (const [width, height] of [
    [320, 568],
    [390, 844],
    [820, 1100],
    [1440, 900],
  ]) {
    test(`${route} fits without overflow and passes axe AA at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(route);

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth
      );
      expect(overflow, `${route} at ${width}px overflowed by ${overflow}px`).toBeLessThanOrEqual(0);

      const results = await new AxeBuilder({ page })
        .include('#main-content')
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();
      expect(
        results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`),
        `${route} at ${width}px`
      ).toEqual([]);
    });
  }

  test(`${route} has 44px+ interactive tap targets at 375px`, async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(route);

    const tooSmall = await page.evaluate(() => {
      const els = document.querySelectorAll('#main-content a, #main-content button');
      const failures = [];
      for (const el of els) {
        const style = getComputedStyle(el);
        if (style.display === 'none' || style.visibility === 'hidden' || style.display === 'inline') {
          continue;
        }
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 && rect.height === 0) continue;
        if (rect.width < 44 || rect.height < 44) {
          failures.push({
            text: el.textContent?.trim().slice(0, 32),
            w: Math.round(rect.width),
            h: Math.round(rect.height),
          });
        }
      }
      return failures;
    });
    expect(tooSmall, JSON.stringify(tooSmall, null, 2)).toEqual([]);
  });
}

test('Post 1 interactive 3-file diagnostic and copy button work', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/writing/build-your-first-website-with-ai/');

  const jsBtn = page.getByRole('button', { name: 'I click a button and nothing happens' });
  await jsBtn.click();
  await expect(jsBtn).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('[data-file-card="js"]')).toHaveAttribute('data-active', 'true');
  await expect(page.locator('[data-file-card="html"]')).toHaveAttribute('data-active', 'false');

  const copyBtn = page.locator('[data-copy-block]').first();
  await copyBtn.click();
  await expect(copyBtn).toHaveText('Copied');
});

test('Post 2 grade bug reveal and 10-habit checkpoint vote work', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/writing/are-you-learning-the-wrong-things/');

  const reveal = page.getByRole('button', { name: 'Reveal the bug' });
  await expect(page.locator('[data-diff-note="bug"]')).toBeHidden();
  await reveal.click();
  await expect(page.locator('[data-diff-note="bug"]')).toBeVisible();
  await expect(page.locator('[data-trap="bug"]')).toHaveAttribute('data-active', 'true');

  const cards = page.locator('[data-writing-vote] .habit-card');
  await expect(cards).toHaveCount(10);
  for (let i = 0; i < 10; i++) {
    const card = cards.nth(i);
    const isRight = (await card.getAttribute('data-right')) === 'true';
    await expect(card.locator('[data-why]')).toBeHidden();
    // Answer every habit accurately except the first one -> 9 of 10
    const label = (i === 0 ? !isRight : isRight) ? 'Right thing' : 'Wrong thing';
    await card.getByRole('button', { name: label }).click();
    await expect(card.locator('[data-why]')).toBeVisible();
  }
  await expect(page.locator('[data-writing-score]')).toHaveText('You got 9 of 10.');
});

test('Post 3 PR #12 diff inspector toggles bugs and fix', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/writing/ai-augmented-software-engineer/');

  await expect(page.locator('[data-diff-note="bug1"]')).toBeHidden();
  await page.getByRole('button', { name: 'Bug 1: Ownership' }).click();
  await expect(page.locator('[data-diff-note="bug1"]')).toBeVisible();
  await expect(page.locator('[data-trap="bug1"]')).toHaveAttribute('data-active', 'true');

  await page.getByRole('button', { name: 'Bug 2: Double refund' }).click();
  await expect(page.locator('[data-diff-note="bug2"]')).toBeVisible();

  await page.getByRole('button', { name: 'Show the fix' }).click();
  await expect(page.locator('[data-diff-note="fix"]')).toBeVisible();
});

test('TOC tracks active section on desktop and folds on phone', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/writing/build-your-first-website-with-ai/');
  await page.evaluate(() =>
    document.getElementById('step-4-design').scrollIntoView({ behavior: 'instant' })
  );
  await expect(page.locator('.toc__list a[aria-current]')).toHaveText('4. Design, skills, and switching AI');

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/writing/build-your-first-website-with-ai/');
  const list = page.locator('.toc__list');
  await expect(list).toBeHidden();
  await page.locator('.toc__summary').click();
  await expect(list).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(list).toBeHidden();
});
