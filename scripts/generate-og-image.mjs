/**
 * Draws the picture that shows up when a link to the site is shared.
 *
 * One card per page, each a still of that page's own light: the lamp in the
 * name, the stage beam, the finished message, the lit tree. They are built from
 * the site's real fonts, styles and hero shader, so they cannot drift from it.
 *
 * Run `npm run generate-og` after changing one of those openings.
 */
import { chromium } from '@playwright/test';
import sharp from 'sharp';
import { readFileSync } from 'node:fs';
import { mkdir, readFile } from 'node:fs/promises';
import { extname, join, resolve } from 'node:path';
import { tree } from '../src/data/kit-page.js';

const ROOT = resolve(import.meta.dirname, '..');
const OUT = join(ROOT, 'public/og');
const WIDTH = 1200;
const HEIGHT = 630;
const HOST = 'http://cards.test';

/** The drawings of /writing/, taken from their components, so a card never drifts from its page */
const drawing = (file, start) => {
  const source = readFileSync(join(ROOT, 'src/components/writing', file), 'utf8');
  const from = source.indexOf('<svg', source.indexOf(start));
  return source.slice(from, source.indexOf(`\n${file === 'Cast.astro' ? '' : ')}'}`, source.indexOf('</svg>', from)));
};
const cast = drawing('Cast.astro', '{defs ?').replace(/<\/svg>[^]*/, '</svg>').replace(/\{\/\*[^]*?\*\/\}/g, '');
const art = (name) => cast + drawing('Room.astro', `art === '${name}'`);
/** /writing/ is a building, so its card is three of its floors */
const floors = () => cast + Object.entries({ door: 205, signs: 88, call: 232 }).map(([name, top]) =>
  drawing('Room.astro', `art === '${name}'`).replace('viewBox="0 0 760 560"', `viewBox="0 ${top} 760 232"`)).join('');
const cover = (picture, title, sub, css = '') => ({
  styles: ['writing.css'],
  quality: 74, // flat drawings hold up, and the whole site has a size budget
  css: `
    .writing { position: absolute; inset: 0; color: var(--ink-on-pine); background: var(--surface-pine-abyss); }
    .writing .room { position: absolute; right: 0; top: 0; width: 664px; height: ${HEIGHT}px; border-left: 12px solid #d9cba6; }
    .og-title { position: absolute; left: 56px; top: 56px; width: 470px; margin: 0; font: 600 72px/0.98 var(--font-display); letter-spacing: -0.045em; }
    .og-sub { position: absolute; left: 56px; bottom: 118px; width: 440px; margin: 0; font-size: 30px; line-height: 1.3; color: #ecd495; }
    .writing .foot { inset: auto auto 46px 56px; gap: 24px; font-size: 25px; }
    .writing .foot b { order: -1; font-size: 34px; }${css}`,
  body: `<div class="writing">${picture}<h1 class="og-title">${title}</h1><p class="og-sub">${sub}</p>${foot('Noor Abu Khlaif')}</div>`,
});

const foot = (left = 'Mohammad Noor Abu Khlaif') =>
  `<footer class="foot"><span>${left}</span><b>bynoor.io</b></footer>`;

const portrait = (className) => `<img class="${className}" src="/public/profile-pic.png" alt="">`;

const cards = {
  home: {
    styles: ['components/hero.css'],
    script: `import { initHeroStage } from '/src/scripts/hero-stage.js'; initHeroStage();`,
    ready: '.hero--painted',
    css: `
      #hero.hero { --word: 452px; position: absolute; inset: 0; margin: 0; padding: 0; min-height: 0; display: block; }
      .hero__mark { position: absolute; left: 72px; top: 26px; }
      #hero .hero__stop { color: transparent; }
      #hero .hero__lamp { display: block; box-shadow: 0 0 50px 8px rgba(255, 220, 140, 0.5); }
      #hero .hero__lamp::before { display: none; }
      .tagline { position: absolute; left: 64px; bottom: 116px; margin: 0; font: 400 54px/1 var(--font-display); letter-spacing: -0.024em; white-space: nowrap; }`,
    body: `
      <section id="hero" class="hero">
        <canvas class="hero__canvas" data-hero-canvas></canvas>
        <span class="hero__socket" data-hero-socket></span>
        <span class="hero__lamp" data-hero-lamp></span>
        <div class="hero__mark">
          <h1 class="hero__title"><span class="hero__word">No<span class="hero__o">o</span>r<span class="hero__stop" data-hero-stop>.</span></span></h1>
          <div class="hero__portrait" data-hero-portrait>${portrait('hero__photo')}</div>
        </div>
        <p class="tagline">I build the systems other engineers build on.</p>
        ${foot('Mohammad Noor Abu Khlaif, Software Engineer')}
      </section>`,
  },

  speaking: {
    styles: ['speaking.css'],
    css: `
      .hall { --aim: 77; --head: 84px; position: absolute; inset: 0; }
      .hall__beam { --half: 205px; }
      .speaking__title { position: absolute; left: 64px; top: 48px; max-width: none; margin: 0; font-size: 104px; line-height: 0.98; letter-spacing: -0.04em; }
      .where { position: absolute; left: 64px; top: 374px; margin: 0; font-size: 34px; color: var(--lit); }
      .speaker { position: absolute; left: calc(77% - 130px); top: 206px; width: 260px; border-radius: 50%; box-shadow: 0 0 70px rgba(255, 243, 210, 0.35); }
      .hall .foot { inset: 444px auto auto 64px; width: 680px; }`,
    body: `
      <main class="speaking"><header class="hall">
        <div class="hall__light">
          <div class="hall__beam"><span></span></div>
          <div class="hall__row"><div class="hall__spot"><span></span></div></div>
          <div class="hall__row"><div class="hall__spot"><span></span></div></div>
        </div>
        <h1 class="speaking__title">Tech Speaker<br>&amp; Workshop<br>Trainer in Jordan</h1>
        <p class="where">For student events, conferences and teams</p>
        ${portrait('speaker')}
        ${foot()}
      </header></main>`,
  },

  connect: {
    styles: ['components/work-with-me.css'],
    css: `
      #work-with-me.workwith { isolation: isolate; overflow: clip; position: absolute; inset: 0; margin: 0; padding: 0; }
      .message { position: absolute; left: 64px; top: 42px; margin: 0; max-width: none; font-size: 144px; line-height: 0.98; }
      /* A gradient, because a shadow this wide shows its seams */
      .message__lamp { position: relative; box-shadow: none; }
      .message__lamp::before { content: ''; position: absolute; z-index: -1; inset: -520px; background: radial-gradient(closest-side, rgba(255, 236, 184, 0.8) 2%, rgba(236, 212, 149, 0.36) 6%, rgba(236, 212, 149, 0.22) 12%, rgba(236, 212, 149, 0.15) 24%, rgba(236, 212, 149, 0.08) 50%, transparent); }
      .foot span { display: flex; align-items: center; gap: 20px; }
      .face { width: 76px; border-radius: 50%; }`,
    body: `
      <section id="work-with-me" class="workwith">
        <p class="message">Let’s talk about <span class="message__need"><span class="message__phrase">your idea</span><span class="message__lamp"></span></span></p>
        ${foot(`${portrait('face')}Mohammad Noor Abu Khlaif`)}
      </section>`,
  },

  'interview-kit': {
    styles: ['resources.css'],
    css: `
      .kit-hero { --lit: #ecd495; --bulb: #fff3d2; position: absolute; inset: 0; }
      .resources__title { position: absolute; left: 64px; top: 58px; margin: 0; font-size: 106px; }
      .kit-hero .kit-hero__tree { position: absolute; right: 64px; top: 150px; width: 430px; margin: 0; }
      .topics { position: absolute; left: 64px; bottom: 116px; margin: 0; font-size: 34px; line-height: 1.35; color: var(--lit); }`,
    body: `
      <div class="kit-hero">
        <h1 class="resources__title">Technical<br>Interview<br>Preparation Kit</h1>
        <p class="topics">Data structures, algorithms and system design</p>
        ${tree([4, 2, 5, 1, 6, 3, 7], { className: 'kit-tree kit-hero__tree' })}
        ${foot()}
      </div>`,
  },

  writing: cover(floors(), 'Writing', 'Guides on building with AI. Every one was a room in Amman first.', '.writing .room { height: 202px; } .writing .room--signs { top: 214px; } .writing .room--call { top: 428px; } .writing { background: linear-gradient(90deg, var(--surface-pine-abyss) 536px, #d9cba6 0); }'),
  'first-website': cover(art('door'), 'Build Your First Real Website with AI', 'An empty folder, six commits, and a live link'),
  'learn-right': cover(art('signs'), 'Are You Learning the Wrong Things?', 'What a junior engineer needs in 2026'),
  'review-ai-code': cover(art('call').replace('xMidYMax', 'xMaxYMax'), 'AI Wrote It. You Own It.', 'How to review AI-generated code'),
};

const page = ({ styles, css, body, script = '' }) => `<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8">
<style>@layer reset, tokens, chapters, components, motion;</style>
${['reset.css', 'tokens.css', 'fonts.css', ...styles].map((file) => `<link rel="stylesheet" href="/src/styles/${file}">`).join('')}
<style>
  body { margin: 0; width: ${WIDTH}px; height: ${HEIGHT}px; overflow: hidden; font-family: var(--font-body); color: var(--ink-on-pine); background: var(--surface-pine-abyss); }
  .foot { position: absolute; inset: auto 64px 48px; display: flex; justify-content: space-between; align-items: center; font-size: 32px; line-height: 1; font-weight: 500; }
  .foot b { font: 600 38px/1 var(--font-display); letter-spacing: -0.02em; color: #ffeebf; }
  ${css}
</style></head>
<body>${body}<script type="module">${script}</script></body></html>`;

const types = { '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png', '.woff2': 'font/woff2' };

/** Answers every request from the repo, so nothing has to be built or served first */
async function serve(route) {
  const { pathname } = new URL(route.request().url());
  const card = cards[pathname.slice(1)];
  if (card) return route.fulfill({ contentType: 'text/html', body: page(card) });
  const file = join(ROOT, pathname.startsWith('/fonts/') ? 'public' : '', pathname);
  return route.fulfill({ contentType: types[extname(file)], body: await readFile(file) });
}

await mkdir(OUT, { recursive: true });
const browser = await chromium.launch();
try {
  const tab = await browser.newPage({
    viewport: { width: WIDTH, height: HEIGHT },
    deviceScaleFactor: 2,
    reducedMotion: 'reduce', // every light is drawn at rest
  });
  tab.on('pageerror', (error) => { throw error; });
  await tab.route('**/*', serve);

  for (const [name, card] of Object.entries(cards)) {
    await tab.goto(`${HOST}/${name}`);
    await tab.evaluate(() => document.fonts.ready);
    if (card.ready) await tab.waitForSelector(card.ready);
    const { size } = await sharp(await tab.screenshot())
      .resize(WIDTH, HEIGHT)
      .jpeg({ quality: card.quality ?? 88, mozjpeg: true, chromaSubsampling: '4:4:4' })
      .toFile(join(OUT, `${name}.jpg`));
    console.log(`public/og/${name}.jpg  ${Math.round(size / 1024)}KB`);
  }
} finally {
  await browser.close();
}
