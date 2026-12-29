import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const MISSING = '/this-page-is-gone/';
const centre = (locator) =>
  locator.evaluate((el) => {
    const box = el.getBoundingClientRect();
    return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
  });
const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

test('a missing address answers 404 with a way back', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (err) => errors.push(err.message));

  const response = await page.goto(MISSING);
  expect(response.status()).toBe(404);
  await expect(page.locator('h1')).toHaveText('This page isn’t here, but the light is on.');
  await expect(page.locator('.map a')).toHaveCount(5);

  for (const link of await page.locator('.map a').all()) {
    expect((await page.request.get(await link.getAttribute('href'))).status()).toBe(200);
  }
  await page.getByRole('link', { name: 'Go to the homepage' }).click();
  await expect(page).toHaveURL('/');
  expect(errors).toEqual([]);
});

test('the zero is the lamp: it follows the mouse and goes back to being the zero', async ({ page }) => {
  await page.setViewportSize({ width: 1200, height: 900 });
  await page.goto(MISSING);
  await expect(page.locator('#hero')).toHaveClass(/hero--lit/);
  const lamp = page.locator('[data-hero-lamp]');
  const home = await centre(page.locator('[data-hero-socket]'));
  await expect.poll(async () => distance(await centre(lamp), home)).toBeLessThan(2);

  await page.mouse.move(800, 200);
  await expect.poll(async () => distance(await centre(lamp), { x: 800, y: 200 })).toBeLessThan(2);

  await page.mouse.move(800, 20); // onto the header
  await expect.poll(async () => distance(await centre(lamp), home)).toBeLessThan(2);
});

test('each ٤ throws a 4: the shadow is where the light puts it', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(MISSING);
  await expect(page.locator('#hero')).toHaveClass(/hero--lit/);
  await expect(page.locator('.lost__cast')).toBeVisible();

  // How dark the wall is outside the left digit, where only the stem of a 4 reaches
  const stem = async () => {
    const digit = await page.locator('[data-shadow]').first().boundingBox();
    const lamp = await centre(page.locator('[data-hero-socket]'));
    const x = lamp.x + (digit.x + digit.width * 0.57 - lamp.x) * 1.72;
    const at = (y) => page.screenshot({ clip: { x: x - 4, y, width: 8, height: 8 } }).then((png) =>
      page.evaluate(async (data) => {
        const image = await createImageBitmap(await (await fetch(`data:image/png;base64,${data}`)).blob());
        const pen = new OffscreenCanvas(8, 8).getContext('2d');
        pen.drawImage(image, 0, 0);
        const { data: px } = pen.getImageData(0, 0, 8, 8);
        return px.reduce((sum, v, i) => sum + (i % 4 === 3 ? 0 : v), 0) / 192;
      }, png.toString('base64')));
    // Beside the lamp's own height the ٤ is open there and the 4 is not
    return { inside: await at(lamp.y + 60), below: await at(lamp.y + 190) };
  };
  await expect.poll(async () => {
    const { inside, below } = await stem();
    return below - inside;
  }).toBeGreaterThan(8);
});

test('names the address, offers the page it was meant to be, and keeps the way home', async ({ page }) => {
  await page.goto('/speking');
  await expect(page.locator('[data-lost-message]')).toHaveText('There is no page at /speking, but I think I know the one you want.');
  await expect(page.getByRole('link', { name: 'Go to the homepage' })).toBeVisible();
  expect(decodeURIComponent(await page.locator('[data-lost-email]').getAttribute('href'))).toContain('/speking');
  // The map shows the way from the missing star to the one that was meant
  await expect(page.locator('[data-map-lost]')).toHaveText('/speking');
  await expect(page.locator('.map a.is-meant')).toHaveText('Speaking');
  const ends = await page.locator('.map__sky--across').evaluate((sky) => {
    const way = sky.querySelector('[data-map-way]');
    const spots = [0, way.getTotalLength()].map((at) => way.getPointAtLength(at).matrixTransform(way.getScreenCTM()));
    const stars = ['.map__star--lost', '.is-meant'].map((star) => document.querySelector(`${star} .map__light`).getBoundingClientRect());
    return spots.map((spot, i) => Math.hypot(spot.x - stars[i].x - stars[i].width / 2, spot.y - stars[i].y - stars[i].height / 2));
  });
  ends.forEach((off) => expect(off).toBeLessThan(2));
  await page.getByRole('link', { name: 'See my speaking page' }).click();
  await expect(page).toHaveURL('/speaking/');
});

test('a page that is not on the map takes the last star, and an unknown one lights none', async ({ page }) => {
  await page.goto('/pres');
  await expect(page.locator('.map a.is-meant')).toHaveText('Press kit');
  await expect(page.locator('.map a.is-meant')).toHaveAttribute('href', '/press/');
  await expect(page.locator('.map a')).toHaveCount(5);

  await page.goto('/awfwae');
  await expect(page.locator('[data-map-lost]')).toHaveText('/awfwae');
  await expect(page.locator('.is-meant')).toHaveCount(0);
});

for (const [width, height] of [[1440, 900], [390, 844], [320, 568]]) {
  test(`the notes on the wall are out of the resting light, and the lamp reaches them, at ${width}x${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto(MISSING);
    await expect(page.locator('#hero')).toHaveClass(/hero--lit/);
    const lamp = page.locator('[data-hero-lamp]');
    const home = await centre(page.locator('[data-hero-socket]'));
    await expect.poll(async () => distance(await centre(lamp), home)).toBeLessThan(2);
    const near = await page.locator('[data-hero-notes]').evaluate((el) => {
      const [, size, unit] = getComputedStyle(el).maskImage.match(/([\d.]+)(px|vw) at/);
      return unit === 'vw' ? (size * window.innerWidth) / 100 : Number(size);
    });

    for (const note of await page.locator('[data-hero-notes] span:visible').all()) {
      const box = await note.boundingBox();
      const closest = { x: Math.max(box.x, Math.min(home.x, box.x + box.width)), y: Math.max(box.y, Math.min(home.y, box.y + box.height)) };
      expect(distance(closest, home)).toBeGreaterThan(near * 0.9);
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(width);
    }

    const at = await centre(page.locator('[data-hero-notes] span:visible').first());
    await page.mouse.move(at.x, at.y);
    await expect.poll(async () => distance(await centre(lamp), at)).toBeLessThan(2);
    await expect(lamp).toHaveCSS('opacity', '0.25'); // the bulb does not hide what it lights
  });
}

test('an address is only ever shown as text', async ({ page }) => {
  await page.goto('/%3Cimg%20src=x%20onerror=alert(1)%3E');
  await expect(page.locator('.lost__address')).toHaveText('/<img src=x onerror=alert(1)>');
  await expect(page.locator('main img')).toHaveCount(0);
});

test('under reduced motion a still, round zero sits where the lamp would', async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1200, height: 900 } });
  const page = await context.newPage();
  await page.goto(MISSING);
  await expect(page.locator('#hero')).toHaveClass(/hero--painted/);
  await expect(page.locator('#hero')).not.toHaveClass(/hero--lit/);
  await expect(page.locator('.hero__invite--mouse')).toBeHidden();

  const off = await page.evaluate(() => {
    const stop = document.querySelector('[data-hero-stop]');
    const box = stop.getBoundingClientRect();
    const disc = getComputedStyle(stop, '::before');
    const lamp = document.querySelector('[data-hero-lamp]');
    const at = new DOMMatrix(lamp.style.transform);
    const hero = document.querySelector('#hero').getBoundingClientRect();
    const d = parseFloat(lamp.style.width);
    return {
      x: box.x + parseFloat(disc.left) - (hero.x + at.e + d / 2),
      y: box.y + parseFloat(disc.top) - (hero.y + at.f + d / 2),
      size: parseFloat(disc.width) - d,
    };
  });
  for (const [key, px] of Object.entries(off)) expect(Math.abs(px), key).toBeLessThan(2);
  await context.close();
});

for (const [width, height] of [[1440, 900], [1024, 700], [768, 1024], [375, 667], [320, 568]]) {
  test(`fits and passes the axe audit at ${width}x${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto(MISSING);
    await expect(page.locator('#hero')).toHaveClass(/hero--lit/);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);

    // Its own styles sit on top of the homepage's, not under them
    expect((await page.locator('h1').boundingBox()).x).toBeGreaterThanOrEqual(20);
    await expect(page.locator('.hero__btn--primary')).not.toHaveCSS('padding-left', '0px');

    // The way home is on the first screen
    const button = await page.getByRole('link', { name: 'Go to the homepage' }).boundingBox();
    expect(button.y + button.height).toBeLessThanOrEqual(height);

    const { violations } = await new AxeBuilder({ page }).include('main').withTags(['wcag2a', 'wcag2aa']).analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target)}`)).toEqual([]);
  });
}
