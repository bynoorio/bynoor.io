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

    // Safari cuts off the open panel if the header clips anything, even sideways
    await expect(page.locator('.header')).toHaveCSS('overflow', 'visible');

    const panel = await page.locator('.nav__dropdown-menu').boundingBox();
    expect(panel.x).toBeGreaterThanOrEqual(0);
    expect(panel.x + panel.width).toBeLessThanOrEqual(width);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect(await violations(page, '.nav__dropdown-menu')).toEqual([]);

    await page.locator('.nav__dropdown-menu a[href="/technical-interview-preparation-kit/"]').click();
    await expect(page).toHaveURL(/\/technical-interview-preparation-kit\/$/);
  });
}

test('More stays lit from choosing a guide until its page arrives', async ({ page }) => {
  const kit = '/technical-interview-preparation-kit/';
  const lit = 'rgb(236, 212, 149)';
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');
  const trigger = page.locator('.nav__dropdown-trigger');
  await trigger.click();
  await expect(trigger).toHaveCSS('color', lit);

  // The page notes its own colours, as Playwright can't look while it is leaving
  await trigger.evaluate((el) => {
    const seen = new Set();
    const look = () => {
      seen.add(getComputedStyle(el).color);
      sessionStorage.setItem('seen', JSON.stringify([...seen]));
      requestAnimationFrame(look);
    };
    el.closest('.nav__item--dropdown').addEventListener('click', look);
  });
  // A slow page, long enough for any fade to show
  await page.route(`**${kit}`, async (route) => {
    await new Promise((done) => setTimeout(done, 800));
    await route.continue();
  });
  await page.locator(`.nav__dropdown-menu a[href="${kit}"]`).click({ noWaitAfter: true });

  await expect(page).toHaveURL(new RegExp(`${kit}$`));
  await expect(trigger).toHaveCSS('color', lit);
  expect(await page.evaluate(() => JSON.parse(sessionStorage.getItem('seen')))).toEqual([lit]);

  await page.goBack();
  await expect(trigger).not.toHaveClass(/nav__dropdown-trigger--active/);
});

test('the light rests under each link when its section arrives, however tall the section', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  for (const id of ['highlights', 'projects', 'journey', 'teach', 'work-with-me']) {
    await goTo(page, id);
    const link = page.locator(`.nav__link[href="#${id}"]`);
    await expect(link).toHaveClass(/nav__link--active/);
    const box = await link.boundingBox();
    // Glides there, and ends up exactly as wide as the link
    await expect
      .poll(async () => {
        const lamp = await page.locator('.nav__lamp').boundingBox();
        return Math.max(Math.abs(lamp.x - box.x), Math.abs(lamp.width - box.width));
      }, id)
      .toBeLessThan(2);
    await expect(page.locator('.nav__lamp')).toHaveCSS('opacity', '1');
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
    await expect
      .poll(async () => {
        const lamp = await page.locator('.nav__lamp').boundingBox();
        return lamp.x + lamp.width;
      })
      .toBeGreaterThan(width - 4);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});

test('published pages keep their styles, whichever stylesheet loads first', async ({ page }) => {
  await page.setViewportSize({ width: 1200, height: 800 });
  for (const [path, main] of [
    ['/', '.prep-kit__heading'],
    ['/speaking/', '#speaking-heading'],
    ['/writing/', '.writing-hero__title'],
    ['/writing/build-your-first-website-with-ai/', '.essay-hero__title'],
    ['/connect/', '#workwith-heading'],
    ['/technical-interview-preparation-kit/', '.resources__title'],
  ]) {
    await page.goto(path);
    await expect(page.locator('.nav__cta'), path).not.toHaveCSS('padding-left', '0px');
    expect((await page.locator(main).boundingBox()).x, path).toBeGreaterThan(16);
    expect(await violations(page, '.header'), path).toEqual([]);
  }
});
