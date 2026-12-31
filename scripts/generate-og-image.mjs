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
import { mkdir, readFile } from 'node:fs/promises';
import { extname, join, resolve } from 'node:path';
import { tree } from '../src/data/kit-page.js';

const ROOT = resolve(import.meta.dirname, '..');
const OUT = join(ROOT, 'public/og');
const WIDTH = 1200;
const HEIGHT = 630;
const HOST = 'http://cards.test';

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

  writing: {
    styles: ['writing.css'],
    css: `
      .og-wrap { position: absolute; inset: 0; background: radial-gradient(640px 420px at 84% 40%, rgba(236, 212, 149, 0.2), transparent 72%), var(--surface-pine-abyss); }
      .og-kicker { position: absolute; left: 64px; top: 72px; margin: 0; font-size: 26px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #ecd495; }
      .og-title { position: absolute; left: 64px; top: 122px; margin: 0; font: 600 132px/0.96 var(--font-display); letter-spacing: -0.04em; color: var(--ink-on-pine); }
      .og-sub { position: absolute; left: 64px; top: 300px; max-width: 720px; margin: 0; font-size: 36px; line-height: 1.35; color: var(--ink-on-pine-soft); }
      .og-dots { position: absolute; right: 78px; top: 148px; display: grid; gap: 28px; }
      .og-dots i { display: block; width: 22px; height: 22px; border-radius: 50%; background: #fff3d2; box-shadow: 0 0 28px rgba(236, 212, 149, 0.85); }
      .og-dots::before { content: ''; position: absolute; left: 10px; top: 11px; bottom: 11px; width: 2px; background: rgba(236, 212, 149, 0.45); }`,
    body: `
      <div class="og-wrap">
        <p class="og-kicker">Essays &amp; Guides</p>
        <h1 class="og-title">Writing</h1>
        <p class="og-sub">Practical guides on building with AI, engineering judgment, and growing a tech career.</p>
        <div class="og-dots"><i></i><i></i><i></i><i></i></div>
        ${foot()}
      </div>`,
  },

  'first-website': {
    styles: ['writing.css'],
    css: `
      .og-wrap { position: absolute; inset: 0; background: radial-gradient(620px 420px at 84% 48%, rgba(236, 212, 149, 0.2), transparent 72%), var(--surface-pine-abyss); }
      .og-kicker { position: absolute; left: 64px; top: 64px; margin: 0; font-size: 24px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #ecd495; }
      .og-title { position: absolute; left: 64px; top: 112px; max-width: 790px; margin: 0; font: 600 84px/0.98 var(--font-display); letter-spacing: -0.035em; color: var(--ink-on-pine); }
      .og-sub { position: absolute; left: 64px; top: 388px; max-width: 720px; margin: 0; font-size: 30px; line-height: 1.35; color: #ecd495; }
      .og-commits { position: absolute; right: 64px; top: 132px; display: grid; gap: 22px; font: 600 22px/1 var(--font-mono); color: var(--ink-on-pine-soft); }
      .og-commits span { display: flex; align-items: center; gap: 14px; }
      .og-commits i { width: 16px; height: 16px; border-radius: 50%; background: #fff3d2; box-shadow: 0 0 22px rgba(236, 212, 149, 0.85); }`,
    body: `
      <div class="og-wrap">
        <p class="og-kicker">Hands-On Guide</p>
        <h1 class="og-title">Build Your First<br>Real Website<br>with AI</h1>
        <p class="og-sub">From empty folder to live URL in six commits</p>
        <div class="og-commits">
          <span><i></i>start</span><span><i></i>plan</span><span><i></i>build</span><span><i></i>design</span><span><i></i>save</span><span><i></i>ship</span>
        </div>
        ${foot()}
      </div>`,
  },

  'learn-right': {
    styles: ['writing.css'],
    css: `
      .og-wrap { position: absolute; inset: 0; background: radial-gradient(620px 420px at 84% 48%, rgba(236, 212, 149, 0.2), transparent 72%), var(--surface-pine-abyss); }
      .og-kicker { position: absolute; left: 64px; top: 64px; margin: 0; font-size: 24px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #ecd495; }
      .og-title { position: absolute; left: 64px; top: 112px; max-width: 780px; margin: 0; font: 600 88px/0.98 var(--font-display); letter-spacing: -0.035em; color: var(--ink-on-pine); }
      .og-sub { position: absolute; left: 64px; top: 392px; max-width: 720px; margin: 0; font-size: 30px; line-height: 1.35; color: #ecd495; }
      .og-bars { position: absolute; right: 64px; bottom: 138px; display: flex; align-items: flex-end; gap: 20px; height: 290px; }
      .og-bars i { display: block; width: 46px; border-radius: 8px 8px 0 0; background: rgba(236, 212, 149, 0.28); }
      .og-bars i.is-top { background: #fff3d2; box-shadow: 0 0 40px rgba(236, 212, 149, 0.55); }`,
    body: `
      <div class="og-wrap">
        <p class="og-kicker">Career &amp; Learning</p>
        <h1 class="og-title">Are You<br>Learning the<br>Wrong Things?</h1>
        <p class="og-sub">The 2026 junior bar, 10 habits &amp; AI beyond code</p>
        <div class="og-bars"><i style="height: 28%;"></i><i style="height: 54%;"></i><i class="is-top" style="height: 100%;"></i></div>
        ${foot()}
      </div>`,
  },

  'ai-swe': {
    styles: ['writing.css'],
    css: `
      .og-wrap { position: absolute; inset: 0; background: radial-gradient(620px 420px at 84% 48%, rgba(236, 212, 149, 0.2), transparent 72%), var(--surface-pine-abyss); }
      .og-kicker { position: absolute; left: 64px; top: 64px; margin: 0; font-size: 24px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #ecd495; }
      .og-title { position: absolute; left: 64px; top: 112px; max-width: 780px; margin: 0; font: 600 76px/1.02 var(--font-display); letter-spacing: -0.035em; color: var(--ink-on-pine); }
      .og-sub { position: absolute; left: 64px; top: 386px; max-width: 720px; margin: 0; font-size: 30px; line-height: 1.35; color: #ecd495; }
      .og-card { position: absolute; right: 64px; top: 158px; width: 320px; padding: 24px; border-radius: 14px; background: rgba(255, 255, 255, 0.06); border: 1px solid rgba(236, 212, 149, 0.35); font: 600 22px/1.6 var(--font-mono); color: #9ae6b4; }
      .og-card b { display: block; color: #ffb8b8; }
      .og-card span { display: block; margin-top: 12px; color: #fff3d2; font-family: var(--font-body); font-size: 20px; }`,
    body: `
      <div class="og-wrap">
        <p class="og-kicker">Engineering &amp; Production AI</p>
        <h1 class="og-title">The AI-Augmented<br>Software Engineer</h1>
        <p class="og-sub">Beyond code generation: review, The Wizard &amp; judgment</p>
        <div class="og-card">+ PR #12<b>! No auth check</b><b>! Double refund</b><span>You still own it.</span></div>
        ${foot()}
      </div>`,
  },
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
      .jpeg({ quality: 88, mozjpeg: true, chromaSubsampling: '4:4:4' })
      .toFile(join(OUT, `${name}.jpg`));
    console.log(`public/og/${name}.jpg  ${Math.round(size / 1024)}KB`);
  }
} finally {
  await browser.close();
}
