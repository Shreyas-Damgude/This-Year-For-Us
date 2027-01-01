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
Put photos in the matching folder under `public/memories/`. The month folders are:

| Month | Folder |
| --- | --- |
| January | `public/memories/january/` |
| February | `public/memories/february/` |
| March | `public/memories/march/` |
| April | `public/memories/april/` |
| May | `public/memories/may/` |
| June | `public/memories/june/` |
| July | `public/memories/july/` |
| August | `public/memories/august/` |
| September | `public/memories/september/` |
| October | `public/memories/october/` |
| November | `public/memories/november/` |
| December | `public/memories/december/` |

For each photo, copy its image file into that month's folder, then add an entry to the matching month's `photos` array in `src/data/memories.ts`. For example, after copying `bike-ride.webp` into `public/memories/july/`:

```ts
// In July's entry in src/data/memories.ts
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

- Use the same steps for every month, changing the folder, filename, and unique `id` to match that photo. The `src` starts with `/memories/` and uses the month folder and exact filename, including its extension.
- The app automatically prefixes photo paths with the deployment base path, so the same entries work locally and on GitHub Pages.
- Add multiple photos by adding more objects to that month's `photos` array.
- Reorder by changing array order; remove a photo by deleting its entry.
- WebP, AVIF, and JPEG files are suitable. Keep alt text descriptive; do not include personal information unless intentional.

Each month's array starts empty (`photos: []`), so months without entries show the empty-month message. Add photos to each month separately; files placed in a folder do not appear automatically.

## Letters and labels
Edit `src/data/messages.ts`. Preserve `\n\n` to separate paragraphs.

## Recap
Edit `src/data/siteConfig.ts`:
- `recapDurationSeconds`: target duration, 45–60
- `recapPhotoLimit`: maximum photos selected
- `reducedMotionRecapDurationSeconds`: shorter recap duration

Empty photo arrays are skipped. With no photos, the recap remains readable and text-only.
