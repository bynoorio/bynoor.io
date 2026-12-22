import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const violations = async (page, selector) =>
  (await new AxeBuilder({ page }).include(selector).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()).violations.map(
    ({ id, nodes }) => `${id}: ${nodes.map((n) => n.target).join(', ')}`
  );

// Jumps there like a reader would arrive, without waiting for smooth scrolling
const goTo = (page, id) =>
  page.evaluate((id) => {
    document.documentElement.style.scrollBehavior = 'auto';
    const top = () => document.getElementById(id).getBoundingClientRect().top + scrollY - 64;
    scrollTo(0, top());
    return new Promise((done) => setTimeout(() => (scrollTo(0, top()), setTimeout(done, 200)), 300));
  }, id);

// A tap, without Playwright first scrolling the page to reach the sticky header
const tapMenu = (page) => page.locator('.nav__hamburger').evaluate((el) => el.click());

for (const width of [320, 390, 768, 899]) {
  test(`phone menu fits at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    await expect(page.locator('.nav__links')).toBeHidden();
    await expect(page.locator('#mobile-menu')).toBeHidden();

    await tapMenu(page);
    await expect(page.getByRole('button', { name: 'Close' })).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('.mobile-menu__cta')).toBeVisible();
    await page.waitForTimeout(700);
    expect(await page.locator('#mobile-menu').evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
    expect(await violations(page, '#mobile-menu')).toEqual([]);

    await tapMenu(page);
    await expect(page.locator('#mobile-menu')).toBeHidden();
  });
}

for (const width of [900, 1024, 1440]) {
  test(`header and More panel fit at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    await expect(page.locator('.nav__hamburger')).toBeHidden();
    await page.locator('.nav__dropdown-trigger').click();
    await page.waitForTimeout(400);

    const panel = await page.locator('.nav__dropdown-menu').boundingBox();
    expect(panel.x).toBeGreaterThanOrEqual(0);
    expect(panel.x + panel.width).toBeLessThanOrEqual(width);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect(await violations(page, '.nav__dropdown-menu')).toEqual([]);

    await page.locator('.nav__dropdown-menu a[href="/technical-interview-preparation-kit/"]').click();
    await expect(page).toHaveURL(/\/technical-interview-preparation-kit\/$/);
  });
}

test('the light reaches each link when its section arrives, however tall the section', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  for (const id of ['highlights', 'projects', 'journey', 'teach', 'work-with-me']) {
    await goTo(page, id);
    const link = page.locator(`.nav__link[href="#${id}"]`);
    await expect(link).toHaveClass(/nav__link--active/);
    const box = await link.boundingBox();
    const lamp = await page.locator('.nav__lamp').boundingBox();
    const next = await page.evaluate((id) => {
      const links = [...document.querySelectorAll('.nav__link')];
      const at = links.findIndex((a) => a.getAttribute('href') === `#${id}`);
      return links[at + 1]?.getBoundingClientRect().left ?? innerWidth;
    }, id);
    expect(lamp.x + 4, id).toBeGreaterThanOrEqual(box.x);
    expect(lamp.x + 4, id).toBeLessThan(next);
  }
});

test('the phone menu marks where you are, and takes you elsewhere', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await goTo(page, 'projects');
  await tapMenu(page);
  await expect(page.locator('.mobile-menu__link[aria-current]')).toHaveText('Projects');
  await page.waitForTimeout(700);

  await page.locator('.mobile-menu__link[href="#teach"]').click();
  await expect(page.locator('#mobile-menu')).toBeHidden();
  await expect(page.locator('#teach-heading')).toBeInViewport();
});

test('the light crosses the page on phones and on inner pages', async ({ page }) => {
  for (const [width, path] of [
    [390, '/'],
    [1200, '/technical-interview-preparation-kit/'],
  ]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto(path);
    await page.evaluate(() => {
      document.documentElement.style.scrollBehavior = 'auto';
      scrollTo(0, document.documentElement.scrollHeight);
    });
    if (path !== '/') await expect.poll(async () => (await page.locator('.nav__lamp').boundingBox()).x).toBeGreaterThan(width - 12);
    else await expect.poll(async () => (await page.locator('.nav__lamp').boundingBox()).x).toBeGreaterThan(width * 0.7);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});

test('published pages keep their styles, whichever stylesheet loads first', async ({ page }) => {
  await page.setViewportSize({ width: 1200, height: 800 });
  for (const [path, main] of [
    ['/', '.prep-kit__heading'],
    ['/speaking/', '#speaking-heading'],
    ['/connect/', '#workwith-heading'],
    ['/technical-interview-preparation-kit/', '.resources__title'],
  ]) {
    await page.goto(path);
    await expect(page.locator('.nav__cta'), path).not.toHaveCSS('padding-left', '0px');
    expect((await page.locator(main).boundingBox()).x, path).toBeGreaterThan(16);
    expect(await violations(page, '.header'), path).toEqual([]);
  }
});
