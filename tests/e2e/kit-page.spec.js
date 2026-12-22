import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const KIT = '/technical-interview-preparation-kit/';
const jump = (page, id) => page.evaluate((to) => document.getElementById(to).scrollIntoView({ behavior: 'instant' }), id);

test('the light in the contents follows the sheet being read', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(KIT);
  const current = page.locator('.toc__list a[aria-current]');

  for (const [id, name] of [['keep-in-mind', 'Keep in Mind'], ['graphs', 'Graphs'], ['introduction', 'Introduction']]) {
    await jump(page, id);
    await expect(current).toHaveText(name);
    // The light stops level with the name
    await expect
      .poll(() =>
        page.evaluate(() => {
          const list = document.querySelector('.toc__list');
          const link = list.querySelector('[aria-current]').getBoundingClientRect();
          const light = new DOMMatrix(getComputedStyle(list, '::after').transform).m42;
          return Math.abs(list.getBoundingClientRect().top + light - (link.top + link.height / 2)) < 2;
        })
      )
      .toBe(true);
  }
  await page.evaluate(() => document.querySelector('.resources__updated').scrollIntoView({ behavior: 'instant', block: 'end' }));
  await expect(current).toHaveText('Sources and References');
});

test('on phones the contents fold into a bar that names the sheet', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(KIT);
  const list = page.locator('.toc__list');
  await expect(list).toBeHidden();
  await jump(page, 'trees');
  await expect(page.locator('.toc__now')).toHaveText('Trees');

  await page.locator('.toc__summary').click();
  await expect(list).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(list).toBeHidden();

  await page.locator('.toc__summary').click();
  await list.getByRole('link', { name: 'Sort Algorithms' }).click();
  await expect(list).toBeHidden();
  const heading = page.locator('#sort-algorithms');
  await expect(heading).toBeInViewport();
  // and not tucked under the bar
  await expect
    .poll(async () => (await heading.boundingBox()).y - (await page.locator('.toc').boundingBox()).y - (await page.locator('.toc').boundingBox()).height)
    .toBeGreaterThan(0);
});

test('back to top appears once there is somewhere to go back from', async ({ page }) => {
  await page.goto(KIT);
  const button = page.getByRole('button', { name: 'Back to top' });
  await expect(button).toBeHidden();
  await jump(page, 'graphs');
  await button.click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await expect(button).toBeHidden();
});

for (const [width, height] of [[320, 568], [390, 844], [820, 1100], [1440, 900]]) {
  test(`kit page fits and is readable at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(KIT);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
    // Tables fit without sideways scrolling, sheets hold their content
    const wide = await page.locator('.resources__table-wrapper, .kit-sheet').evaluateAll((boxes) =>
      boxes.filter((box) => box.scrollWidth > box.clientWidth + 1).map((box) => box.dataset.kit ?? 'table')
    );
    expect(wide).toEqual([]);

    const { violations } = await new AxeBuilder({ page }).include('#main-content').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
  });
}
