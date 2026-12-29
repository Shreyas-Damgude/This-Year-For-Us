# Customization

## Colors
Change palette variables at the start of `src/styles/global.css`:

```css
:root {
  --ivory: #fff8f2;
  --dusty-rose: #d98c9a;
  --burgundy: #633b48;
}
```

## Fonts
The Google Fonts import and CSS font variables are in `src/styles/global.css`. Replace them consistently for another self-hosted or licensed font set.

## Letters
Edit `src/data/messages.ts`. Keep the invitation, final letter, promise, and closing copy out of React components.

## Chapters
Edit names, chapter titles, introductions, seasonal theme keys, and photos in `src/data/memories.ts`. Seasonal CSS classes are listed in `global.css`.

## Polaroids
Grid and rotation rules are in `.polaroid-grid` and `.polaroid-*` CSS. Adjust row spans or mobile behavior in the existing media queries.

## Effects
Scene effects and object timing are in `src/styles/global.css` and the Motion components. Prefer changing transform/opacity and keeping reduced-motion behavior synchronized.
