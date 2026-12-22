import { test, expect } from '@playwright/test';

test('animations not applied when prefers-reduced-motion is set', async ({ browser }) => {
  const context = await browser.newContext({
    reducedMotion: 'reduce',
  });
  const page = await context.newPage();
  await page.goto('/');
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(1500); // settle entrance animations (YouTube embeds keep network alive, so networkidle never settles)

  // Scroll to trigger animation observer
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(500);

  // Check that elements with data-animate don't have transform-based animations
  const hasTransformAnimations = await page.evaluate(() => {
    const animatedElements = document.querySelectorAll('[data-animate]');
    for (const el of animatedElements) {
      const style = window.getComputedStyle(el);
      const transform = style.transform;
      // 'none' or matrix identity means no visual transform applied
      if (transform && transform !== 'none' && transform !== 'matrix(1, 0, 0, 1, 0, 0)') {
        return true;
      }
    }
    return false;
  });

  expect(hasTransformAnimations).toBe(false);

  // Also verify hover transforms are disabled on interactive elements
  const hoverSelectors = [
    '.hero__btn--primary',
    '.hero__social-link',
    '.value__proof',
    '.workwith__item',
    '.workwith__cta',
    '.links__world',
    '.room__btn',
  ];

  for (const selector of hoverSelectors) {
    const el = page.locator(selector).first();
    if (await el.isVisible()) {
      await el.hover();
      const transform = await el.evaluate((node) => {
        return window.getComputedStyle(node).transform;
      });
      expect(
        transform === 'none' || transform === 'matrix(1, 0, 0, 1, 0, 0)',
        `${selector} should not have transform on hover with reduced motion, got: ${transform}`
      ).toBe(true);
    }
  }

  await context.close();
});

test('the Journey light steps between chapters under reduced motion', async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.goto('/');
  const amazon = page.locator('#journey-2019');
  await amazon.evaluate((el) => el.scrollIntoView({ block: 'start', behavior: 'instant' }));

  const link = page.locator('.timeline__chapter[href="#journey-2019"]');
  await expect(link).toHaveAttribute('aria-current', 'true');
  const start = await link.getAttribute('data-start');
  await expect(page.locator('[data-timeline-lamp]')).toHaveAttribute('style', new RegExp(`translateX\\(${start}%\\)`));

  await context.close();
});

