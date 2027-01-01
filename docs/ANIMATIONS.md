# Animation Guide

## Triggers
- Envelope flap and letter: opening invitation
- Invitation: direct transition into January
- Chapter wrapper: scene changes and chapter index changes
- Polaroids: hover/focus and lightbox opening
- Cinematic lines/photos: sequential recap timer
- Gift lid/ribbon/envelope: gift activation
- Letter and closing: stage transitions

## Timings
Microinteractions use roughly 150–300ms. Scene and chapter transitions use roughly 400–800ms. Envelope, book, and gift sequences use roughly 800–1500ms. Cinematic crossfades use 1500–3000ms.

## Implementation
Motion handles React scene and object transitions. Bespoke CSS handles envelope, Polaroids, 3D book, gift, and cinematic effects. Animations primarily use transform and opacity.

## Reduced motion
`prefers-reduced-motion: reduce` disables decorative CSS durations and removes recap slow zoom. The recap target duration switches to the configured 20-second reduced-motion value.

Timers and interval listeners are cleaned up when components unmount or playback pauses. Gift opening uses one bounded transition timer.
