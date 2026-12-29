import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('work with me section renders cleanly and passes WCAG AA with color-contrast at 1200px and 375px', async ({ page }) => {
  for (const vp of [
    { width: 1200, height: 900 },
    { width: 375, height: 667 },
  ]) {
    await page.setViewportSize(vp);
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(1500);

    const section = page.locator('#work-with-me');
    await section.scrollIntoViewIfNeeded();
    await page.waitForTimeout(800);
    await expect(section).toBeVisible();
    await expect(section.locator('.need')).toHaveCount(6);

    const results = await new AxeBuilder({ page })
      .include('#work-with-me')
      .withTags(['wcag2a', 'wcag2aa'])
      .analyze();

    const violations = results.violations.map((v) => ({
      id: v.id,
      impact: v.impact,
      description: v.description,
      nodes: v.nodes.length,
    }));

    expect(violations, `Accessibility violations in #work-with-me at ${vp.width}px: ${JSON.stringify(violations, null, 2)}`).toHaveLength(0);
  }
});

test('picking a need finishes the sentence and starts the email; picking it again clears it', async ({ page }) => {
  await page.setViewportSize({ width: 1200, height: 900 });
  await page.goto('/');
  const phrase = page.locator('[data-phrase]');
  const email = page.locator('[data-email]');
  const talk = page.getByRole('button', { name: 'A talk or workshop' });

  await talk.focus();
  await page.keyboard.press('Enter');
  await expect(talk).toHaveAttribute('aria-pressed', 'true');
  await expect(phrase).toHaveText('a talk or workshop');
  await expect(email).toHaveAttribute('href', /talk%20about%20a%20talk%20or%20workshop/);

  // A mouse passing over another need tries it on, without picking it
  await page.locator('.need').first().hover();
  await expect(phrase).toHaveText('a website');
  await expect(email).toHaveAttribute('href', /a%20talk%20or%20workshop/);
  await page.locator('#workwith-heading').hover();
  await expect(phrase).toHaveText('a talk or workshop');

  await talk.focus();
  await page.keyboard.press('Enter');
  await expect(talk).toHaveAttribute('aria-pressed', 'false');
  await expect(phrase).toHaveText('your idea');
});

test('changing the sentence never moves the page', async ({ page }) => {
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/connect/');
    const message = page.locator('.message');
    const before = await message.evaluate((el) => el.offsetHeight);
    for (const need of await page.locator('.need__pick').all()) {
      await need.click();
      expect(await message.evaluate((el) => el.offsetHeight), `${width}px`).toBe(before);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${width}px overflow`).toBe(true);
  }
});

test('old #links addresses still land on the channels', async ({ page }) => {
  await page.setViewportSize({ width: 1200, height: 900 });
  await page.goto('/#links');
  await expect(page.locator('#links')).toBeInViewport();
});

test('standalone /connect page renders cleanly and passes WCAG AA at 1200px and 375px', async ({ page }) => {
  for (const vp of [
    { width: 1200, height: 900 },
    { width: 375, height: 667 },
  ]) {
    await page.setViewportSize(vp);
    await page.goto('/connect/');
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(800);

    const heading = page.locator('h1#workwith-heading');
    await expect(heading).toBeVisible();
    await expect(heading).toHaveText('Work with me');
    await expect(page.locator('.workwith__back[href="/"]')).toBeVisible();
    await expect(page.locator('#work-with-me .need')).toHaveCount(6);

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])
      .analyze();

    const violations = results.violations.map((v) => ({
      id: v.id,
      impact: v.impact,
      description: v.description,
      nodes: v.nodes.length,
    }));

    expect(violations, `Accessibility violations on /connect/ at ${vp.width}px: ${JSON.stringify(violations, null, 2)}`).toHaveLength(0);
  }
});

test('standalone /speaking/ page renders cleanly with zero overflow and passes WCAG AA at 1200px and 375px', async ({ page }) => {
  for (const vp of [
    { width: 1200, height: 900 },
    { width: 375, height: 667 },
  ]) {
    await page.setViewportSize(vp);
    await page.goto('/speaking/');
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(800);

    const heading = page.locator('h1#speaking-heading');
    await expect(heading).toBeVisible();
    await expect(heading).toContainText('Jordan');
    await expect(page.locator('.speaking__back[href="/"]')).toBeVisible();
    await expect(page.locator('section[lang="ar"][dir="rtl"]')).toBeVisible();

    const docOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    );
    expect(docOverflow, `Horizontal overflow on /speaking/ at ${vp.width}px`).toBe(false);

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])
      .analyze();

    const violations = results.violations.map((v) => ({
      id: v.id,
      impact: v.impact,
      description: v.description,
      nodes: v.nodes.length,
    }));

    expect(violations, `Accessibility violations on /speaking/ at ${vp.width}px: ${JSON.stringify(violations, null, 2)}`).toHaveLength(0);
  }
});

test('on a phone, scrolling the needs finishes the sentence until one is picked', async ({ browser }) => {
  // A finger, not a mouse: a mouse left over a need tries that one on
  const context = await browser.newContext({ viewport: { width: 390, height: 760 }, hasTouch: true, isMobile: true });
  const page = await context.newPage();
  await page.goto('/connect/');
  const phrase = page.locator('[data-phrase]');
  const read = (n) => page.locator('.need').nth(n).evaluate((el) => {
    const sentence = document.querySelector('.message');
    window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - 64 - sentence.offsetHeight - 40, behavior: 'instant' });
  });

  await read(1);
  await expect(phrase).toHaveText('an AI product');
  await read(3);
  await expect(phrase).toHaveText('a talk or workshop');
  // Reading is not picking: the email still says what was chosen
  await expect(page.locator('[data-email]')).toHaveAttribute('href', /an%20idea/);
  await expect(page.locator('.need__pick[aria-pressed="true"]')).toHaveCount(0);

  await page.locator('.need__pick').nth(3).tap();
  await read(5);
  await page.waitForTimeout(200);
  await expect(phrase).toHaveText('a talk or workshop');
  await context.close();
});

const channelNames = ['LinkedIn', 'Instagram', 'YouTube', 'GitHub', 'X', 'Stack Overflow'];
const litChannel = (page) => page.locator('.channels a.is-lit');
/** How far the middle of the light is from the middle of a symbol */
const lightOff = (page, n) => page.evaluate((i) => {
  const middle = (el) => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
  const [x, y] = middle(document.querySelector('.channels__lamp'));
  const [sx, sy] = middle(document.querySelectorAll('.channels svg')[i]);
  return Math.hypot(x - sx, y - sy);
}, n);

test('the light goes to the channel pointed at or tabbed to, and back to the end of the sentence', async ({ page }) => {
  await page.setViewportSize({ width: 1200, height: 900 });
  await page.goto('/connect/');
  const links = page.locator('.channels a');
  await expect(litChannel(page)).toHaveCount(0);

  for (const n of [0, 3, 5]) {
    await links.nth(n).hover();
    await expect(litChannel(page)).toHaveAccessibleName(`${channelNames[n]} (opens in a new tab)`);
    await expect.poll(() => lightOff(page, n)).toBeLessThan(1);
  }
  await page.locator('.channels__lead').hover();
  await expect(litChannel(page)).toHaveCount(0);

  await page.locator('[data-email]').focus();
  await page.keyboard.press('Tab');
  await expect(links.first()).toBeFocused();
  await expect(litChannel(page)).toHaveAccessibleName('LinkedIn (opens in a new tab)');
  await expect.poll(() => lightOff(page, 0)).toBeLessThan(1);
});

test('on a phone, scrolling walks the light through every channel', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const page = await context.newPage();
  for (const path of ['/', '/connect/']) {
    await page.goto(path);
    for (let n = 0; n < 6; n++) {
      // On the homepage, late images above can still move the row: scroll again until it holds
      await expect(async () => {
        await page.evaluate((i) => {
          const { bottom } = document.querySelector('[data-channels]').getBoundingClientRect();
          window.scrollTo({ top: scrollY + bottom - innerHeight * (0.86 - (0.5 * (i + 0.5)) / 6), behavior: 'instant' });
        }, n);
        await expect(litChannel(page)).toHaveAccessibleName(`${channelNames[n]} (opens in a new tab)`, { timeout: 500 });
      }, path).toPass({ timeout: 8000 });
    }
  }
  await context.close();
});

test('channels fit, are easy to tap and are readable, lit and not', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const width of [320, 360, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('/connect/');
    for (const link of await page.locator('.channels a').all()) {
      const box = await link.boundingBox();
      expect(box.width, `${width}px`).toBeGreaterThanOrEqual(44);
      expect(box.height, `${width}px`).toBeGreaterThanOrEqual(44);
    }
    const dot = await page.locator('.channels__lamp').boundingBox();
    expect(dot.x + dot.width, `${width}px`).toBeLessThanOrEqual(width);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${width}px overflow`).toBe(true);

    await page.locator('.channels a').nth(3).hover();
    await expect(litChannel(page)).toHaveCount(1);
    const { violations } = await new AxeBuilder({ page }).include('.channels').withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
    expect(violations.map((v) => v.id), `${width}px`).toEqual([]);
  }
});
