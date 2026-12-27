# bynoor.io

Source for [bynoor.io](https://bynoor.io/), the personal site of Mohammad Noor Abu Khlaif.

## Live Pages & AI Context

- **Home:** https://bynoor.io/
- **Speaking & Workshops (EN):** https://bynoor.io/speaking/
- **Speaking & Workshops (AR):** https://bynoor.io/ar/speaking/
- **Connect & Booking:** https://bynoor.io/connect/
- **Technical Interview Preparation Kit:** https://bynoor.io/technical-interview-preparation-kit/
- **LLM Summary (`llms.txt`):** https://bynoor.io/llms.txt
- **Full AI Context (`llms-full.txt`):** https://bynoor.io/llms-full.txt

## Stack

Astro 7 (static output) with vanilla CSS and JS (no UI framework). Shared `BaseLayout` and components live in `src/`; the interview preparation kit lives in the `guide` Markdown content collection (`src/content/guide/`).

## Commands

- `npm run dev`: local dev server
- `npm run build`: static build to `dist/` (run before tests)
- `npm test`: Vitest unit and integration suite (asserts against `dist/`)
- `npm run test:e2e`: Playwright browser suite (starts `astro preview` itself)
