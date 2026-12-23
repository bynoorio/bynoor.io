/**
 * The kit's list of contents: a light moves down it to the sheet being read.
 * On phones the list folds into a bar that names that sheet.
 */
export function initKitContents() {
  const details = document.querySelector('.toc__details');
  const list = document.querySelector('[data-toc-list]');
  const now = document.querySelector('[data-toc-now]');
  const toTop = document.getElementById('back-to-top');
  const end = document.querySelector('.resources__updated');
  if (!details || !list) return;

  const links = Array.from(list.querySelectorAll('a'));
  const stops = links.map((link) => ({ link, heading: document.getElementById(link.hash.slice(1)) })).filter(({ heading }) => heading);
  const wide = window.matchMedia('(min-width: 1000px)');
  let current;
  let ticking = false;

  /** Put the light next to the current link, and keep it in view in a short window */
  function moveLight() {
    if (!details.open) return;
    const link = current ?? links[0];
    const y = link.getBoundingClientRect().top - list.getBoundingClientRect().top + link.offsetHeight / 2;
    list.style.setProperty('--light-y', `${y.toFixed(1)}px`);
    list.classList.toggle('is-lit', Boolean(current));
    const box = details.parentElement;
    if (!wide.matches) list.scrollTop = link.offsetTop - list.clientHeight / 2;
    else if (box.scrollHeight > box.clientHeight) box.scrollTop = link.offsetTop - box.clientHeight / 2;
  }

  function update() {
    ticking = false;
    toTop?.classList.toggle('visible', window.scrollY > window.innerHeight * 1.5);
    // The last part is short: it is being read once its end is on the screen
    const atEnd = end.getBoundingClientRect().bottom <= window.innerHeight + 1;
    const line = window.innerHeight / 3;
    const reading = atEnd ? stops.at(-1) : stops.findLast(({ heading }) => heading.getBoundingClientRect().top <= line);
    if (reading?.link === current) return;
    current = reading?.link;
    links.forEach((link) => (link === current ? link.setAttribute('aria-current', 'location') : link.removeAttribute('aria-current')));
    if (now) now.textContent = current?.textContent ?? '';
    moveLight();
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
  window.addEventListener('resize', moveLight);
  details.addEventListener('toggle', moveLight);
  wide.addEventListener('change', () => (details.open = wide.matches));

  // Folded again once it has done its job, or when they look elsewhere
  const fold = () => {
    if (!wide.matches) details.open = false;
  };
  list.addEventListener('click', (event) => event.target.closest('a') && fold());
  document.addEventListener('click', (event) => !details.contains(event.target) && fold());
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || wide.matches || !details.open) return;
    fold();
    details.querySelector('summary').focus();
  });

  toTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0 });
    document.querySelector('.resources__back')?.focus({ preventScroll: true });
  });

  document.fonts?.ready.then(moveLight);
  update();
}
