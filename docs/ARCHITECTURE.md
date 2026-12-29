# Architecture

## State and navigation
`App.tsx` owns the four scene states: invitation, journey, chapters, and finale. Chapter index is local to `ChaptersScene`. The final scene advances through recap, gift, letter, and promise stages locally. No routing or state library is used.

```mermaid
flowchart LR
  A[Invitation] --> B[Journey]
  B --> C[January to December]
  C --> D[Cinematic Recap]
  D --> E[Gift]
  E --> F[Letter]
  F --> G[Promise and Closing]
```

## Components
- `scenes/` contain top-level page composition.
- `components/envelope/` contains the invitation interaction.
- `components/storybook/` contains the opening book.
- `components/memories/` contains monthly chapters and the accessible lightbox.
- `components/finale/` contains recap and gift interactions.
- `data/` contains all configurable personal content.
- `utils/` contains chronological and validation helpers.

## Data flow
Typed month objects from `data/memories.ts` are sorted by `month`, rendered by `ChaptersScene`, and filtered for the recap. Editable letters come from `data/messages.ts`. Configuration comes from `data/siteConfig.ts`.

## Dependency decisions
React and Vite provide the static application. Motion provides transform/opacity transitions. Lucide provides accessible icon primitives. Vitest and Testing Library cover units/components. Playwright covers the visitor journey. The app has no backend or remote upload service.
