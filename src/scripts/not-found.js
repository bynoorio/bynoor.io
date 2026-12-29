import { arabicPage, lostPages, place, stars } from '../data/lost-pages.js';

/**
 * The 404 page is one static file, so what it knows about the address it reads
 * here: it names it, offers the page it was probably meant to be, draws the way
 * there on the map, and puts it in the email about a broken link. Without JavaScript the page still reads well.
 */

const LONGEST_SHOWN = 44;

/** How many slips of the finger turn one word into the other; swapped letters are one */
function slips(a, b) {
  const rows = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j += 1) rows[0][j] = j;
  for (let i = 1; i <= a.length; i += 1) {
    for (let j = 1; j <= b.length; j += 1) {
      const same = a[i - 1] === b[j - 1] ? 0 : 1;
      rows[i][j] = Math.min(rows[i - 1][j] + 1, rows[i][j - 1] + 1, rows[i - 1][j - 1] + same);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        rows[i][j] = Math.min(rows[i][j], rows[i - 2][j - 2] + 1);
      }
    }
  }
  return rows[a.length][b.length];
}

/** Short words are one slip away from too many others, so those must match exactly */
const allowed = (word) => (word.length < 5 ? 0 : word.length < 8 ? 1 : 2);

/** The page an address was probably meant to be, or null */
export function closestPage(path) {
  const parts = path.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  if (parts[0] === 'ar') return arabicPage;

  let best = null;
  for (const page of lostPages) {
    for (const word of page.words) {
      for (const part of parts) {
        const off = slips(part, word);
        if (off <= allowed(word) && (!best || off < best.off)) best = { page, off };
      }
    }
  }
  return best?.page ?? null;
}

/** The address as a person would read it */
export function readable(path) {
  let text = path;
  try {
    text = decodeURIComponent(path);
  } catch {
    // Not valid encoding: show it as it came
  }
  // Both ends say more than the middle does
  return text.length > LONGEST_SHOWN ? `${text.slice(0, LONGEST_SHOWN - 16)}…${text.slice(-15)}` : text;
}

/** Lights the page that was meant, and draws the way to it from the missing star */
function drawWay(root, page) {
  const links = [...root.querySelectorAll('[data-map-star]')];
  if (!links.length) return;
  let to = links.findIndex((link) => link.getAttribute('href') === page.href);
  if (to < 0) {
    // Not on the map: it takes the last star's place
    to = links.length - 1;
    links[to].setAttribute('href', page.href);
    links[to].querySelector('.map__name').textContent = page.name;
  }
  links[to].classList.add('is-meant');

  for (const way of root.querySelectorAll('[data-map-way]')) {
    const run = way.dataset.mapWay;
    const [x1, y1] = place(stars.length, run);
    const [x2, y2] = place(to, run);
    // Over the other stars, or round the left of them
    const bend = run === 'across' ? `${(x1 + x2) / 2} -30` : `-16 ${(y1 + y2) / 2}`;
    way.setAttribute('d', `M${x1} ${y1}Q${bend} ${x2} ${y2}`);
  }
}

export function initNotFound(root = document, { pathname, href } = window.location) {
  const message = root.querySelector('[data-lost-message]');
  const home = root.querySelector('[data-lost-home]');
  const email = root.querySelector('[data-lost-email]');
  if (!message || !home || !email || /^\/404(\.html)?\/?$/.test(pathname)) return;

  const page = closestPage(pathname);
  const address = root.createElement('bdi');
  address.className = 'lost__address';
  address.textContent = readable(pathname);
  message.replaceChildren(
    'There is no page at ',
    address,
    page ? ', but I think I know the one you want.' : '. It may have a typo, or the page may have moved.',
  );

  const lost = root.querySelector('[data-map-lost]');
  if (lost) lost.textContent = address.textContent;

  if (page) {
    drawWay(root, page);
    const link = home.cloneNode();
    link.removeAttribute('data-lost-home');
    link.href = page.href;
    link.textContent = page.go;
    home.before(link, ' ');
    home.classList.replace('hero__btn--primary', 'hero__btn--secondary');
  }

  email.href += `&body=${encodeURIComponent(`This address doesn’t work: ${href}`)}`;
}
