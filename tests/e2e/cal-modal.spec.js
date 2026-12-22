import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const STUB_EMBED_JS = `
(function() {
  function runQueue(q, state) {
    if (!Array.isArray(q)) return;
    for (var i = 0; i < q.length; i++) {
      var args = q[i];
      var method = args[0];
      if (method === 'on' && args[1] && args[1].action) {
        state.listeners[args[1].action] = state.listeners[args[1].action] || [];
        state.listeners[args[1].action].push(args[1].callback);
      } else if (method === 'inline' && args[1]) {
        var el = typeof args[1].elementOrSelector === 'string'
          ? document.querySelector(args[1].elementOrSelector)
          : args[1].elementOrSelector;
        if (el) {
          el.innerHTML = '<div data-stub style="min-height:420px;padding:16px"><p>' + args[1].calLink + '</p><p data-stub-notes>' + (args[1].config.notes || '') + '</p><button type="button" data-stub-book style="min-height:44px">Confirm</button></div>';
          el.querySelector('[data-stub-book]').addEventListener('click', function() {
            (state.listeners.bookingSuccessfulV2 || []).forEach(function(cb) { cb({ detail: { data: {} } }); });
          });
        }
        setTimeout(function() {
          var cbs = state.listeners.linkReady || [];
          cbs.forEach(function(cb) {
            cb({ detail: { type: 'linkReady', namespace: state.ns, data: {} } });
          });
        }, 20);
      }
    }
  }

  var Cal = window.Cal;
  if (!Cal) return;
  var states = {};
  var globalQ = (Cal.q || []).slice();
  Cal.q = [];

  for (var i = 0; i < globalQ.length; i++) {
    var item = globalQ[i];
    if (item[0] === 'init' && typeof item[1] === 'string') {
      var nsName = item[1];
      states[nsName] = states[nsName] || { ns: nsName, listeners: {} };
    }
  }

  Object.keys(Cal.ns || {}).forEach(function(nsName) {
    var nsObj = Cal.ns[nsName];
    var state = states[nsName] = states[nsName] || { ns: nsName, listeners: {} };
    var pending = (nsObj.q || []).slice();
    nsObj.q = [];
    Cal.ns[nsName] = function(method, arg) {
      runQueue([[method, arg]], state);
    };
    runQueue(pending, state);
  });

  window.Cal = function(method, a, b) {
    if (method === 'init' && typeof a === 'string') {
      var state = states[a] = states[a] || { ns: a, listeners: {} };
      Cal.ns[a] = function(m, arg) {
        runQueue([[m, arg]], state);
      };
    }
  };
  window.Cal.ns = Cal.ns;
  window.Cal.loaded = true;
  window.Cal.instance = {};
})();
`;

async function stubCalScript(page, { fail = false } = {}) {
  await page.route('https://app.cal.com/embed/embed.js*', async (route) => {
    if (fail) {
      await route.abort('failed');
      return;
    }
    await route.fulfill({
      status: 200,
      contentType: 'application/javascript',
      body: STUB_EMBED_JS,
    });
  });
}

const violations = async (page) =>
  (await new AxeBuilder({ page }).include('#cal-booking-modal').withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()).violations.map(
    ({ id, nodes }) => `${id}: ${nodes.map((n) => n.target).join(', ')}`
  );

test('every booking button opens the calendar on the page, and closing returns to it', async ({ page }) => {
  await stubCalScript(page);
  await page.setViewportSize({ width: 1200, height: 900 });
  await page.goto('/');
  const modal = page.locator('#cal-booking-modal');

  for (const selector of ['#hero a[href^="https://cal.com"]', '.nav__cta', '.workwith__cta']) {
    const button = page.locator(selector);
    await button.click();
    await expect(modal, selector).toHaveAttribute('data-cal-state', 'ready');
    await expect(modal.locator('.cal-modal__external')).toHaveAttribute('href', 'https://cal.com/mohammad-noor/30min');
    await expect(page).toHaveURL(/\/$/);
    await page.keyboard.press('Escape');
    await expect(modal).toBeHidden();
    await expect(button).toBeFocused();
  }

  await page.locator('.nav__cta').click();
  await expect(modal).toBeVisible();
  await page.mouse.click(8, 8);
  await expect(modal).toBeHidden();
});

test('the need picked in Work with me comes along, until it is cleared', async ({ page }) => {
  await stubCalScript(page);
  await page.goto('/connect/');
  const pick = page.getByRole('button', { name: 'Interview coaching' });
  const title = page.locator('#cal-modal-title');

  await pick.click();
  await page.locator('.workwith__cta').click();
  await expect(title).toHaveText('Let\u2019s talk about your next interview');
  await expect(page.locator('[data-stub-notes]')).toHaveText("Hi Noor, I'd like to talk about my next interview.");

  await page.getByRole('radio', { name: /15 minutes/ }).check();
  await expect(page.locator('[data-stub]')).toContainText('mohammad-noor/15min');
  await expect(title).toHaveText('Let\u2019s talk about your next interview');

  await page.locator('[data-cal-close]').click();
  await pick.click();
  await page.locator('.workwith__cta').click();
  await expect(title).toHaveText('Let\u2019s talk about your idea');
  await expect(page.locator('[data-stub-notes]')).toHaveText('');
});

test('a blocked calendar still leaves ways to book', async ({ page }) => {
  await stubCalScript(page, { fail: true });
  await page.goto('/connect/');
  await page.locator('.workwith__cta').click();
  const fallback = page.locator('[data-cal-fallback]');
  await expect(fallback).toBeVisible();
  await expect(fallback.getByRole('link', { name: 'Book on Cal.com' })).toHaveAttribute('href', 'https://cal.com/mohammad-noor/30min');
  await page.waitForTimeout(400);
  expect(await violations(page)).toEqual([]);

  await page.unroute('https://app.cal.com/embed/embed.js*');
  await stubCalScript(page);
  await page.getByRole('button', { name: 'Try again' }).click();
  await expect(page.locator('#cal-booking-modal')).toHaveAttribute('data-cal-state', 'ready');
});

for (const [width, height] of [
  [320, 568],
  [390, 844],
  [1024, 768],
  [1440, 900],
]) {
  test(`booking window fits and is readable at ${width}px`, async ({ page }) => {
    await stubCalScript(page);
    await page.setViewportSize({ width, height });
    await page.goto('/connect/');
    await page.locator('.workwith__cta').click();
    const modal = page.locator('#cal-booking-modal');
    await expect(modal).toHaveAttribute('data-cal-state', 'ready');
    await page.waitForTimeout(500);

    expect(await modal.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
    expect(await violations(page)).toEqual([]);
    const small = await modal.evaluate((el) =>
      [...el.querySelectorAll('a, button, label')]
        .filter((item) => item.offsetParent && !item.closest('[data-stub]') && getComputedStyle(item).display !== 'inline')
        .filter((item) => item.offsetHeight < 44 || item.offsetWidth < 44)
        .map((item) => item.textContent.trim())
    );
    expect(small).toEqual([]);

    await page.locator('[data-stub-book]').click();
    await expect(page.locator('#cal-modal-title')).toHaveText('It\u2019s booked');
    expect(await violations(page)).toEqual([]);
  });
}
