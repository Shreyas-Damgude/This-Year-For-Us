# Content Management

No backend or CMS is used. Edit typed TypeScript files and static image files.

## Months
In `src/data/memories.ts`, each entry has this shape:

```ts
interface MonthMemory {
  month: number
  name: string
  chapterTitle: string
  introduction?: string
  season: string
  photos: MemoryPhoto[]
}
```

Keep the 12 entries ordered from month 1 to 12. Chapter names and captions may be edited directly.

## Photos
Create a folder for the month under `public/memories/`, for example `public/memories/july/`.

```ts
photos: [
  {
    id: 'july-bike-ride',
    src: '/memories/july/bike-ride.webp',
    alt: 'The two of us beside our bikes at sunset',
    caption: 'Our favorite little ride',
    date: 'July 14, 2026',
  },
]
```

- Reorder by changing array order.
- Remove by deleting the entry.
- Add by adding a new entry and copying a WebP/AVIF/JPEG file into the folder.
- Keep alt text descriptive; do not include personal information unless intentional.
- Keep the same public-path format shown above.

## Letters and labels
Edit `src/data/messages.ts`. Preserve `\n\n` to separate paragraphs.

## Recap
Edit `src/data/siteConfig.ts`:
- `recapDurationSeconds`: target duration, 45–60
- `recapPhotoLimit`: maximum photos selected
- `reducedMotionRecapDurationSeconds`: shorter recap duration

Empty photo arrays are skipped. With no photos, the recap remains readable and text-only.
