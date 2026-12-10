# NITRO motion

Ship a usable static layout first. Prefer CSS for simple interactions. If orchestration needs Motion, check the dependency first and import from `motion/react` in a narrow client component. Avoid adding a scroll provider for ordinary navigation.

## Timing and choreography

- Use 150ms for hover or press, 250ms for panels and 600ms for entrances. Use the theme’s snap and exit curves. Reserve spring settling for the can (stiffness 140, damping 14, mass 0.9).
- For the full product hero, aim for one entrance under 1.4s. Fade navigation at 0ms, raise masked wordmark letters from 100ms with a 60ms stagger, settle the can at about 450ms, fade a static glow at 700ms and reveal supporting content at 900ms. Keep important content usable before hydration.
- When the can floats, use up to 12px over a four-second cycle. Pause when offscreen or hidden. Provide a way to pause prolonged motion. Keep other loops limited to relevant loading feedback.
- Use hover and press feedback sparingly. A button can move 1px on press. A product image can lift and tilt using CSS on group hover. Scroll reveals should run once and never hide content when scripts fail.

## Implementation

- Animate transform and opacity. Keep one transform owner per layer. For the can, put pointer parallax outside the entrance wrapper and the float inside it. Use the actual asset ratio and the image loading guidance in the frontend skill.
- Use motion values for pointer updates, with passive listeners and cleanup on unmount. Limit parallax to fine pointers. Keep layout, filters and large shadows static. Apply `will-change` only during an expensive animation.
- For menus and overlays, preserve the shadcn primitive’s focus behavior and dismissal lifecycle. A closing transition must never trap focus or delay navigation.
- Use `motion-safe:` for CSS displacement and `useReducedMotion()` for scripted effects. When reduced motion is requested, skip entrances, smooth scrolling, parallax, floating and animated offsets. Render content in its final position.
- Check with reduced motion enabled, keyboard navigation, slow image loading and a narrow viewport. Watch for layout shift, clipping, scroll jank and orphaned listeners.
