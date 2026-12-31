import { defineConfig, fontProviders } from 'astro/config';

// Static site (default): prerendered HTML to dist/, served as-is.
// The shared editorial styles live in src/styles (home.css + resources.css);
// vanilla client modules live in src/scripts and are bundled from BaseLayout.
export default defineConfig({
  site: 'https://bynoor.io',
  outDir: 'dist',
  // Archivo is the face of the slides on present.bynoor.io, and only /writing/
  // loads it. Astro fetches it once at build time and serves it from this site
  fonts: [
    {
      name: 'Archivo',
      cssVariable: '--font-archivo',
      provider: fontProviders.google(),
      weights: ['400 900'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['Arial', 'sans-serif'],
    },
  ],
  // Keep Markdown punctuation byte-identical to the hand-written HTML
  // (no smart quotes/dashes substitution).
  markdown: {
    smartypants: false,
  },
});
