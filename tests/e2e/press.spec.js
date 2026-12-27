import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

for (const [width, height] of [[320, 568], [390, 844], [820, 1100], [1440, 900]]) {
  test(`/press/ fits and passes WCAG AA contrast at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/press/');

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflow).toBeLessThanOrEqual(0);

    const { violations } = await new AxeBuilder({ page })
      .include('main')
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
  });
}

test('all visible interactive targets inside /press/ main are at least 44x44px at 375px', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto('/press/');

  const tooSmall = await page.evaluate(() => {
    const controls = document.querySelectorAll('main a, main button');
    const failures = [];
    for (const el of controls) {
      const style = window.getComputedStyle(el);
      if (style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0') continue;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 && rect.height === 0) continue;
      if (rect.width < 44 || rect.height < 44) {
        failures.push({
          tag: el.tagName,
          text: el.textContent?.trim().slice(0, 40) || el.getAttribute('aria-label') || '',
          width: Math.round(rect.width),
          height: Math.round(rect.height),
        });
      }
    }
    return failures;
  });

  expect(tooSmall, `Tap targets smaller than 44x44px: ${JSON.stringify(tooSmall, null, 2)}`).toEqual([]);
});

test('copies bios and details, and serves downloadable images', async ({
  page,
  context,
  request,
}) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/press/');

  // Copy the short bio
  const shortBio = page.locator('[data-bio-card="short"]');
  await shortBio.locator('[data-copy-bio-card]').click();
  const expected = (await shortBio.locator('[data-bio-text] p').first().textContent()).trim();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(expected);
  await expect(page.locator('#clipboard-toast')).toContainText('Copied Short bio');

  // Copy an official detail handle
  await page.getByRole('button', { name: 'Copy Instagram (add as a collaborator)' }).click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('@bynoor.io');

  // Verify every download link resolves with HTTP 200
  const hrefs = await page
    .locator('.photo-card a[download]')
    .evaluateAll((links) => links.map((a) => ({ href: a.getAttribute('href'), name: a.getAttribute('download') })));
  expect(hrefs.length).toBeGreaterThanOrEqual(4);
  for (const { href, name } of hrefs) {
    expect(name).toBeTruthy();
    const res = await request.get(href);
    expect(res.status(), href).toBe(200);
  }
});
