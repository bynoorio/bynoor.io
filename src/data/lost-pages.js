import { RESUME_HREF } from './work-with-me.js';

/**
 * Where a mistyped address was probably going. `words` are what people write in
 * the address, and `go` is the button that takes them there. The ones with a
 * `star` are always on the 404 page's map.
 */
export const lostPages = [
  { name: 'Speaking', star: true, go: 'See my speaking page', href: '/speaking/', words: ['speaking', 'speaker', 'speak', 'talks', 'talk', 'workshop', 'keynote', 'event'] },
  { name: 'Interview prep kit', star: true, go: 'Open the interview prep kit', href: '/technical-interview-preparation-kit/', words: ['interview', 'preparation', 'prep', 'technical', 'coding', 'cheatsheet', 'leetcode', 'kit', 'dsa'] },
  { name: 'Work with me', star: true, go: 'Work with me', href: '/connect/', words: ['connect', 'contact', 'booking', 'book', 'hire', 'email', 'meeting', 'consulting'] },
  { name: 'Projects', star: true, go: 'See my projects', href: '/#projects', words: ['projects', 'project', 'portfolio'] },
  { name: 'Resume', star: true, go: 'Open my resume', href: RESUME_HREF, words: ['resume', 'cv'] },
  { name: 'Press kit', go: 'Open the press kit', href: '/press/', words: ['press', 'media', 'bio', 'headshot', 'photos'] },
  { name: 'Journey', go: 'See my journey', href: '/#journey', words: ['journey', 'about', 'career', 'experience'] },
  { name: 'Learn with me', go: 'Learn with me', href: '/#teach', words: ['learn', 'teach', 'courses', 'course', 'youtube'] },
];

export const arabicPage = { name: 'Arabic talks', go: 'See my Arabic speaking page', href: '/ar/speaking/' };

/** The real pages on the map, in order. The missing one comes after them */
export const stars = [{ name: 'Home', href: '/' }, ...lostPages.filter(({ star }) => star)];

/**
 * How far each star sits off a straight line, in px: down when the map runs
 * across the page, in from the left when it runs down a phone. The last is the
 * missing page's.
 */
export const drift = { across: [52, 34, 58, 40, 60, 44, 26], down: [26, 16, 34, 20, 36, 22, 40] };
export const ROW = 48; // height of a row on a phone

/** A star's place in either drawing: one unit is a column, or a pixel */
export const place = (i, run) => (run === 'across' ? [i, drift.across[i]] : [drift.down[i], (i + 0.5) * ROW]);
