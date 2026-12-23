/**
 * Navigation: the desktop "More" panel, the full-screen phone menu, and the
 * header turning solid once the page has scrolled.
 */
export function initNavigation() {
  initMorePanel();
  initPhoneMenu();
  initSolidHeader();
}

function initMorePanel() {
  const item = document.querySelector('.nav__item--dropdown');
  const trigger = item?.querySelector('.nav__dropdown-trigger');
  if (!trigger) return;

  const isOpen = () => item.classList.contains('is-open');
  function toggle(open) {
    item.classList.toggle('is-open', open);
    trigger.setAttribute('aria-expanded', String(open));
  }

  trigger.addEventListener('click', () => toggle(!isOpen()));

  // The chosen page arrives with "More" lit: stay lit on the way there, so it
  // doesn't go dark and light up again. Undone on leaving, for the back button.
  const LIT = 'nav__dropdown-trigger--active';
  if (!trigger.classList.contains(LIT)) {
    item.addEventListener('click', (event) => {
      const link = event.target.closest('.nav__dropdown-menu a');
      if (!link || link.target === '_blank') return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      trigger.classList.add(LIT);
    });
    window.addEventListener('pagehide', () => trigger.classList.remove(LIT));
  }

  document.addEventListener('click', (event) => {
    if (!item.contains(event.target) || event.target.closest('.nav__dropdown-menu a')) toggle(false);
  });
  item.addEventListener('focusout', (event) => {
    if (event.relatedTarget && !item.contains(event.relatedTarget)) toggle(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !isOpen()) return;
    toggle(false);
    trigger.focus();
  });
}

function initPhoneMenu() {
  const button = document.querySelector('.nav__hamburger');
  const menu = document.getElementById('mobile-menu');
  if (!button || !menu) return;

  const label = button.querySelector('[data-menu-label]');
  const isOpen = () => button.getAttribute('aria-expanded') === 'true';

  function toggle(open) {
    button.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('menu-open', open);
    if (label) label.textContent = open ? 'Close' : 'Menu';
  }

  button.addEventListener('click', () => toggle(!isOpen()));
  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) toggle(false);
  });
  document.addEventListener('keydown', (event) => {
    if (!isOpen()) return;
    if (event.key === 'Escape') {
      toggle(false);
      button.focus();
    }
    if (event.key !== 'Tab') return;

    // Keyboard focus goes round the button and the menu, never behind it
    const stops = [button, ...menu.querySelectorAll('a[href]')];
    const at = stops.indexOf(document.activeElement);
    const next = event.shiftKey ? at - 1 : at + 1;
    event.preventDefault();
    stops[(next + stops.length) % stops.length].focus();
  });

  // Turning a phone or widening the window can take the button away
  window.matchMedia?.('(min-width: 900px)').addEventListener?.('change', (event) => {
    if (event.matches && isOpen()) toggle(false);
  });
}

function initSolidHeader() {
  const header = document.querySelector('.header');
  if (!header) return;

  // Two thresholds, so the header never flickers around one
  const DOWN = 16;
  const UP = 8;
  let ticking = false;

  function update() {
    ticking = false;
    if (window.scrollY > DOWN) header.classList.add('nav--scrolled');
    else if (window.scrollY <= UP) header.classList.remove('nav--scrolled');
  }

  window.addEventListener(
    'scroll',
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    },
    { passive: true }
  );
  update();
}
