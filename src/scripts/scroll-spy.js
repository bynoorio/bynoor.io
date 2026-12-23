/**
 * Lights up the link of the section being read, in the header and in the
 * phone menu. A section is being read once it is a third of the way up the
 * screen, however tall it is. nav-light.js puts its light under that link.
 */
export function initScrollSpy() {
  const sections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = document.querySelectorAll('.nav__link');
  const menuLinks = document.querySelectorAll('.mobile-menu__link');
  const logo = document.querySelector('.nav__logo');
  if (!sections.length || !navLinks.length) return;

  let current = null;
  let ticking = false;

  function reading() {
    if (window.scrollY < 100) return 'hero';
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 50) return sections.at(-1).id;
    const line = window.innerHeight / 3 + 1;
    return sections.findLast((section) => section.getBoundingClientRect().top <= line)?.id ?? 'hero';
  }

  function update() {
    ticking = false;
    const id = reading();
    if (id === current) return;
    current = id;
    logo?.classList.toggle('nav__link--active', id === 'hero');
    navLinks.forEach((link) => link.classList.toggle('nav__link--active', link.getAttribute('href') === `#${id}`));
    menuLinks.forEach((link) => {
      if (link.getAttribute('href') === `#${id}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  // Reading positions is slow work: once per frame, not once per event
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
