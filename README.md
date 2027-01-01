# Our 2026

A polished, romantic twelve-month memory recap built as a static React experience.

## Features
- Interactive invitation envelope leading into the monthly memories
- Twelve ordered, editable monthly chapters
- Accessible photo lightbox with keyboard controls
- Cinematic recap, gift box, final letter, and 2027 promise
- Mobile-first layouts and reduced-motion support

## Prerequisites
- Node.js 20 or newer
- npm 10 or newer

## Run locally
```bash
npm install
npm run dev
```

Open the URL printed by Vite, normally `http://localhost:5173`.

## Build and test
```bash
npm run test
npm run build
npm run test:e2e
npm run preview
```

For a first Playwright run, install Chromium with `npx playwright install chromium`.

## Project structure
- `src/scenes` — invitation, monthly chapters, and finale scenes
- `src/components` — envelope, book, memory, finale, and common components
- `src/data` — editable memories, letters, and site settings
- `src/utils` — validation and recap selection
- `public/memories/{month}` — optional personal photo assets
- `docs` — architecture, design, content, animation, testing, and deployment guides

## Personal content
All personal text lives in `src/data/messages.ts`; twelve monthly entries live in `src/data/memories.ts`; recap duration and limits live in `src/data/siteConfig.ts`.
Place photos in the matching `public/memories/<month>/` directory and add typed entries to that month's `photos` array. See `docs/CONTENT_MANAGEMENT.md`.

## Privacy
This is a static, public-by-default experience. Any deployed photo or text is publicly retrievable. A client-side password does not protect hosted assets. Use server-side authentication or private hosting to restrict genuine access.

## Documentation
See the guides in `docs/` for architecture, design, visitor controls, content editing, animation, testing, deployment, and customization.
