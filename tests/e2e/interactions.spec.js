import { test, expect } from '@playwright/test';

const toCenter = (locator) => locator.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));

async function pointAt(page, locator, fx = 0.5, fy = 0.5) {
  const box = await locator.boundingBox();
  await page.mouse.move(box.x + box.width * fx - 12, box.y + box.height * fy);
  await page.mouse.move(box.x + box.width * fx, box.y + box.height * fy, { steps: 4 });
}

/** How many marks are away from their resting place or size */
const moved = (svg) =>
  svg.evaluate((el) => Array.from(el.children).filter((mark) => {
    if (mark.tagName === 'circle') return Number(mark.getAttribute('r')) !== 3.4;
    const [, x, y] = mark.getAttribute('transform')?.match(/translate\((\S+) (\S+)\)/) ?? [0, 0, 0];
    return Number(x) !== 0 || Number(y) !== 0;
  }).length);

test.beforeEach(async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
});

for (const [name, count] of [['time', 50], ['running', 60], ['people', 374]]) {
  test(`the ${name} picture answers the pointer, keeps its count and comes to rest`, async ({ page }) => {
    await page.goto('/');
    const svg = page.locator(`[data-marks="${name}"]`);
    await toCenter(svg);
    await pointAt(page, svg, 0.4, 0.3);
    await expect.poll(() => moved(svg)).toBeGreaterThan(3);
    await expect(svg.locator('> *')).toHaveCount(count);

    await page.mouse.move(2, 450);
    await expect.poll(() => moved(svg), { timeout: 8000 }).toBe(0);
  });
}

test('pointing at an explanation lights that part of the Wizard diagram', async ({ page }) => {
  await page.goto('/');
  const orbit = page.locator('.orbit');
  const hooks = page.locator('[data-explains="hooks"]');
  await toCenter(hooks);
  await pointAt(page, hooks);
  await expect(orbit).toHaveAttribute('data-stage', '4');
  await expect(orbit).toHaveAttribute('data-focus', 'hooks');
  await expect(orbit.locator('.orbit__part.is-focus')).toHaveText('Hooks');

  await page.mouse.move(2, 450);
  await expect(orbit).not.toHaveAttribute('data-focus');
  await expect(orbit.locator('.is-focus')).toHaveCount(0);
});

test('pointing at a stage shows it', async ({ page }) => {
  await page.goto('/');
  const stage = page.locator('[data-stage-button="2"]');
  await toCenter(stage);
  await pointAt(page, stage);
  await expect(page.locator('.orbit')).toHaveAttribute('data-stage', '2');
  await expect(stage).toHaveAttribute('aria-pressed', 'true');
});

test('moving down a product picture looks through its page, and leaving lets go', async ({ page }) => {
  await page.goto('/');
  const view = page.locator('.room--aura .room__screen');
  await toCenter(view);
  await expect(page.locator('.room--aura .room__address')).toHaveText('aura.bynoor.io');
  await pointAt(page, view, 0.3, 0.92);
  const gapAtEnd = () => view.evaluate((el) =>
    Math.abs(el.querySelector('img').getBoundingClientRect().bottom - el.getBoundingClientRect().bottom));
  await expect.poll(gapAtEnd, { timeout: 8000 }).toBeLessThan(4);

  await page.mouse.move(2, 450);
  await expect.poll(() => view.locator('img').evaluate((img) => img.style.translate), { timeout: 8000 }).toBe('');
});

for (const [device, width, height] of [['desktop', 1440, 900], ['phone', 390, 844]]) {
  test(`a product page opens at its top and scrolls with the visitor on ${device}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto('/');
    const view = page.locator('.room--aura .room__screen');
    const scrolled = () => view.evaluate((el) =>
      el.getBoundingClientRect().top - el.querySelector('img').getBoundingClientRect().top);
    const putAt = (share) => view.evaluate((el, s) => {
      window.scrollBy({ top: el.getBoundingClientRect().top - window.innerHeight * s, behavior: 'instant' });
    }, share);

    await putAt(0.7); // just coming into view
    await expect.poll(scrolled).toBeLessThan(2);
    await putAt(-0.1); // on its way out
    await expect.poll(scrolled).toBeGreaterThan(60);
  });
}

test('reduced motion keeps every picture still', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const svg = page.locator('[data-marks="time"]');
  await toCenter(svg);
  await pointAt(page, svg);
  await page.waitForTimeout(400);
  expect(await moved(svg)).toBe(0);
});
