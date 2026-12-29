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

test('the slot machine takes three prompts, and then the reader opens the door', async ({ page }) => {
  await page.goto('/writing/build-your-first-website-with-ai/');
  const slot = page.locator('[data-slot]');
  for (const prompt of ['Build it for me.', 'Fix it.', 'PLEASE.']) {
    await slot.getByRole('button', { name: `Pull: “${prompt}”` }).click();
  }
  await expect(slot.locator('[data-slot-end]')).toBeVisible();
  await expect(slot.getByRole('button')).toHaveCount(0);

  const door = page.locator('[data-door]');
  await expect(door.getByText('Omar is in!')).toBeHidden();
  await door.getByRole('button', { name: 'Open the door' }).click();
  await expect(door.getByText('Omar is in!')).toBeVisible();
});

test('grades.js gives everybody 50 until it is fixed', async ({ page }) => {
  await page.goto('/writing/are-you-learning-the-wrong-things/');
  const out = page.locator('[data-grade-out]');
  await page.locator('[data-grade]').fill('98');
  await expect(out).toHaveText('Passed: 50');
  await page.getByRole('button', { name: 'Fix it' }).click();
  await expect(out).toHaveText('Passed: 98');
  await page.locator('[data-grade]').fill('12');
  await expect(out).toHaveText('See you next year.');
});

test('two fast clicks refund PR #12 twice, and once with the fix', async ({ page }) => {
  await page.goto('/writing/ai-augmented-software-engineer/');
  const refund = page.getByRole('button', { name: 'Refund', exact: true });
  await refund.dblclick();
  await expect(page.locator('[data-refund-total]')).toHaveText('200 JOD');
  await page.getByRole('button', { name: 'Run it with the fix' }).click();
  await refund.dblclick();
  await expect(page.locator('[data-refund-total]')).toHaveText('100 JOD');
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

test('a copied AI prompt keeps its line breaks', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/writing/build-your-first-website-with-ai/');
  const box = page.locator('.live-box--ai').first();
  await box.getByRole('button', { name: 'Copy' }).click();
  await expect(box.getByRole('button', { name: 'Copied' })).toBeVisible();
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied).toContain('Partner Finder.\n\nWhat:');
});

test('the reader’s own project goes on every card and into the last address', async ({ page }) => {
  await page.goto('/writing/build-your-first-website-with-ai/');
  await page.getByLabel('Your project').fill('Book Swap!');
  await page.getByLabel('It needs').selectOption('design');
  const cards = page.locator('.essay-prose .lina-card');
  await expect(cards).toHaveCount(7);
  for (const card of await cards.all()) await expect(card.locator('b')).toHaveText('Book Swap!');
  await expect(page.locator('[data-my-url]')).toHaveText('you.github.io/book-swap');
});

test('a salary number stands on its own building', async ({ page }) => {
  await page.goto('/writing/are-you-learning-the-wrong-things/');
  for (const [number, tower] of [['200', '350'], ['600', '600'], ['1700', '1500']]) {
    await page.locator('[data-city-input]').fill(number);
    await expect(page.locator('[data-city] .is-here')).toHaveAttribute('data-from', tower);
  }
});

test('the call, the fleet and the week answer the reader', async ({ page }) => {
  await page.goto('/writing/ai-augmented-software-engineer/');
  const call = page.locator('[data-call]');
  await call.getByRole('button', { name: 'Let the AI get it' }).click();
  await expect(call.locator('[data-call-bot]')).toHaveText('Not me. Bye!');
  await call.getByRole('button', { name: 'Answer' }).click();
  await expect(call.locator('[data-call-note]')).toContainText('You approved it right after lunch.');

  await page.getByRole('button', { name: 'Run The Wizard' }).click();
  await expect(page.locator('[data-fleet] .is-human')).toHaveText(/auth\s*Needs a human/);
  await expect(page.locator('[data-fleet] .is-new')).toHaveCount(15);

  await expect(page.locator('.week__side--after')).toBeHidden();
  await page.getByRole('button', { name: 'Build the machine' }).click();
  await expect(page.locator('.week__side--after')).toBeVisible();
});
