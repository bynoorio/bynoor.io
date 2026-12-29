import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('the lamp finds a note where the PDF would have been', async ({ page }) => {
  await page.setViewportSize({ width: 1200, height: 900 });
  await page.goto('/resume/');
  await expect(page.locator('#hero')).toHaveClass(/hero--lit/);
  const note = await page.locator('[data-hero-notes] span').first().boundingBox();
  await page.mouse.move(note.x + note.width / 2, note.y + note.height / 2);
  await expect(page.locator('[data-hero-lamp]')).toHaveCSS('opacity', '0.25');
});

for (const [width, height] of [[1440, 900], [1024, 700], [900, 700], [768, 1024], [390, 844], [320, 568]]) {
  test(`/resume/ fits, passes axe and shows the button first at ${width}x${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto('/resume/');
    await expect(page.locator('#hero')).toHaveClass(/hero--lit/);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);

    // The notes stay clear of the words
    const clash = await page.evaluate(() => {
      const box = (el) => el.getBoundingClientRect();
      const words = [...document.querySelectorAll('.hero__meaning, .hero__tagline')].map(box);
      return [...document.querySelectorAll('[data-hero-notes] span')].map(box).some((n) => n.width &&
        words.some((w) => n.left < w.right && n.right > w.left && n.top < w.bottom && n.bottom > w.top));
    });
    expect(clash).toBe(false);

    const button = await page.getByRole('link', { name: 'Ask for my resume' }).boundingBox();
    expect(button.y + button.height).toBeLessThanOrEqual(height);

    const { violations } = await new AxeBuilder({ page }).include('main').withTags(['wcag2a', 'wcag2aa']).analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target)}`)).toEqual([]);
  });
}
