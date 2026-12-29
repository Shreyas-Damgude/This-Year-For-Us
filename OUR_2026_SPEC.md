# Our 2026 ❤️ — Product and Implementation Specification

## Purpose
Build a polished, romantic, responsive web experience that recaps the twelve months of 2026. It is a personal digital gift, not a conventional gallery. The visitor moves through an invitation, a storybook, twelve monthly chapters, and a cinematic finale.

## Technology
- React, TypeScript (strict), Vite
- Tailwind CSS plus scoped CSS for bespoke visuals
- Motion for React for animations; Lucide React for icons
- Vitest, React Testing Library, Playwright
- Static deployment, no backend by default; minimize dependencies

## Visual design
Vintage love letters plus soft pink romance. Colors: ivory `#FFF8F2`, dusty rose `#D98C9A`, blush `#F7DDE2`, champagne gold `#C6A66B`, burgundy `#633B48`, cream `#FFF1E6`. Use elegant serif headings (Playfair Display), handwritten accents (Caveat), readable UI text (Inter), warm paper textures, Polaroids, restrained petals/hearts and soft shadows. Mature, intimate, cinematic, not cartoonish or cluttered. Use subtle month-specific seasonal accents while keeping one coherent design system.

## Visitor journey
### Scene 1: The Invitation
- Centered sealed envelope against a soft romantic background.
- Heading: “A little something, just for you...”
- Click/tap/keyboard activation opens flap and reveals a sliding letter.
- Editable default letter:

> My Love,  
> Before this year becomes another beautiful memory, I wanted us to pause. To remember the laughter, little adventures, and ordinary days that became extraordinary. I made a little journey through our 2026. Every photograph has a memory, and every memory holds a little piece of my heart. Shall we begin?  
> Forever yours ❤️

- Button text: **Our 2026 ❤️**; transitions to storybook only on activation.

### Scene 2: The Journey Begins
- Vintage book in warm golden light; cover title **Our 2026**.
- Subtitle: **Twelve Months. Countless Memories. One Beautiful Story.**
- Interactive opening animation using lightweight CSS 3D transforms and Motion, with graceful reduced-motion alternative.
- Intro text: “Every year tells a story. But some years become a part of who we are. This is ours.”
- **Begin Our Story** opens January.

### Scene 3: Twelve Chapters
- January through December 2026 in order, each with chapter number, month, editable romantic title, optional intro, Polaroid gallery, optional handwritten captions, and previous/next navigation.
- Gallery: art-directed but responsive layouts, slight rotations, shadows, varied compositions, no mobile overflow.
- Clicking a photo opens accessible lightbox with caption, close, previous/next, Escape and arrow-key support, focus management.
- Smooth fade/page-turn transitions; scroll to top on chapter changes; previous/next always usable.
- Seasonal accents: Jan winter, Feb blush, Mar floral, Apr blossoms, May sunshine, Jun rain, Jul monsoon, Aug sunflower, Sep autumn, Oct candlelight, Nov golden glow, Dec festive.
- Empty months remain navigable and show: “Some memories are still waiting to be added...” Never render broken images.
- December's next action: **One Last Surprise ❤️**.

### Scene 4: The Grand Finale
**Stage A: Cinematic recap**
- Burgundy/gold atmosphere; sequential lines: “And just like that...” / “Another year became a beautiful memory.” / “But what made it special...” / “Was sharing it with you.”
- Crossfading/slow-zoom slideshow drawn from real configured photos across months, skipping empty months. Configurable target duration 45–60 seconds if enough photos exist; graceful text-only state otherwise. Working play, pause, replay and skip controls; clean up timers.

**Stage B: Virtual gift box**
- “Wait... There's one more thing.” Pink box, gold ribbon, subtle glow. **Open Your Gift ❤️** triggers lid/ribbon animation, rising envelope/letter; keyboard/touch accessible.

**Stage C: Final letter**
- Vintage-paper letter, heading **To My Favorite Person ❤️**. Editable default:

> My Love,  
> I could keep one thing from 2026, it would be the feeling of having you beside me through it all. The laughter we shared, the bike rides we had, and the little things that meant everything. Not every day was perfect, but every beautiful moment reminded me how lucky I am to have you in my life. Thank you for making ordinary moments extraordinary.  
> With all my love, forever yours ❤️

**Stage D: Promise and closing**
- **One Promise for 2027 ❤️** reveals editable promise:
> Here's to another year of laughter and moments we'll never want to forget. Whatever 2027 brings, I hope we keep finding beautiful reasons to smile together.
- Closing text: “2026 was beautiful.” / “But our story is far from over.” / **Forever yours... ❤️** / “To be continued in 2027.”
- Working **Relive Our Story** and **Back to Our Memories** actions.

## Content management
All personal content must be editable without touching React UI components. Use typed data files such as `src/data/memories.ts`, `messages.ts`, `siteConfig.ts` and assets under `public/memories/{january,...,december}/`.

Suggested types:
```ts
interface MemoryPhoto { id: string; src: string; alt: string; caption?: string; date?: string }
interface MonthMemory { month: number; name: string; chapterTitle: string; introduction?: string; photos: MemoryPhoto[] }
```
Provide all twelve month entries, with empty arrays or clearly labeled placeholders. Never invent personal photos, dates, or memories. Explain how to add/reorder/remove photos, edit letters/captions/chapter names, and configure recap selection and duration.

## UX and quality requirements
- Mobile-first responsive at 320, 375, 768, 1024 and 1440px; touch-friendly and no horizontal overflow.
- Semantic HTML, visible focus, meaningful alt text, focus-managed dialogs, keyboard navigation, WCAG 2.2 AA target, `prefers-reduced-motion` support.
- Motion primarily via transform/opacity. Approximate timings: microinteractions 150–300ms; transitions 400–800ms; envelope/book/gift 800–1500ms; cinematic fades 1500–3000ms. Avoid blocking interaction.
- Lazy-load noncritical photos, optimize dimensions/formats (WebP/AVIF where practical), minimize layout shift, clean up timers/listeners, and provide fallback states.
- Static site privacy warning: assets deployed publicly are publicly retrievable. Do not pretend a client-side password protects them. Explain genuine private hosting/server-side access control alternatives. No third-party photo upload by default.
- No unnecessary routing, backend, or elaborate state library. Prefer clean, readable, reusable React components.

## Suggested organization
```text
src/
  components/{common,envelope,storybook,memories,finale}/
  scenes/{InvitationScene,JourneyScene,ChaptersScene,FinaleScene}.tsx
  data/{memories,messages,siteConfig}.ts
  hooks/ types/ utils/ styles/
public/memories/{january,...,december}/
docs/
README.md
```
Adapt if a simpler architecture is better.

## Required documentation
Write accurate documentation matching implemented behavior:
- `README.md`: purpose, features, prerequisites, install/run/build/test, structure, content editing, deployment.
- `docs/ARCHITECTURE.md`: components, navigation/state, data flow, dependency decisions, optional Mermaid diagram.
- `docs/DESIGN_SYSTEM.md`: design rationale, palette, fonts, spacing, responsive patterns, Polaroid/envelope/book/box design, accessibility.
- `docs/USER_GUIDE.md`: complete visitor journey and controls.
- `docs/CONTENT_MANAGEMENT.md`: exact paths and TypeScript examples for adding/reordering photos and editing text, themes and recap.
- `docs/ANIMATIONS.md`: triggers, sequences, timings, reduced motion, performance.
- `docs/TESTING.md`: automated commands, manual checklist, limitations.
- `docs/DEPLOYMENT.md`: Vercel/Netlify static deployment, privacy, updating and troubleshooting.
- `docs/CUSTOMIZATION.md`: colors, fonts, effects, chapter themes, letters, layouts.

## Tests and acceptance
- Unit tests: chronological month ordering, content validation, recap photo selection, empty months, scene navigation.
- Component tests: envelope, book, chapter navigation, lightbox, gift, letters.
- Playwright end-to-end: invitation → book → all 12 months → recap → gift → letter → promise → closing; also restart/back, empty months, keyboard, reduced motion.
- Verify dev server starts, TypeScript checks, production build and tests run. Report actual results, never claim unrun tests passed.
- No broken photos, dead buttons, placeholder-only functionality or inaccessible required interactions.

## Delivery workflow
1. Inspect workspace and avoid overwriting unrelated files.
2. Present concise architecture/implementation plan, then implement actual code, not just a plan.
3. Build in phases: setup → design system → invitation → book → chapters → recap → gift/letter/promise → responsive/accessibility → tests → docs.
4. Prefer polished, reliable simplifications to fragile 3D tricks; don't silently omit requirements.
5. Finish with working commands, file structure, content-edit instructions, test/build status, deployment steps, known limitations.

**Success criterion:** The visitor feels they are reliving a personal love story, not browsing a generic gallery.
