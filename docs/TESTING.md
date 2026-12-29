# Testing

## Automated commands
```bash
npm run test
npm run build
npm run test:e2e
```

## Unit/component coverage
Vitest and Testing Library currently cover chronological months, content validation, empty-month selection, configured recap selection, and invitation-to-story navigation.

## End-to-end coverage
Playwright covers the complete visitor flow, all twelve month controls, recap skip, gift, letter, promise, and closing actions.

Install Chromium once before running:
```bash
npx playwright install chromium
npm run test:e2e
```

## Manual checklist
- 320, 375, 768, 1024, and 1440px widths
- No horizontal overflow
- Keyboard activation and visible focus
- Lightbox Escape and arrow navigation
- Empty months
- Reduced-motion mode
- Play, pause, replay, and skip recap controls
- Restart and Back to Memories actions

## Limitations
The default data intentionally has no personal photos or invented memories. Browser end-to-end execution depends on Playwright Chromium being installed. No backend or private asset storage is provided.
