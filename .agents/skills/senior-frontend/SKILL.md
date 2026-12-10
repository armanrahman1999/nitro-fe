---
name: senior-frontend
description: Implement and verify NITRO Next.js routes, React components, shadcn/ui primitives, Tailwind tokens, fonts, images, responsive layouts and motion.
---

# NITRO frontend implementation

Use the supplied plan or apply [UX design thinking](../ux-design-thinking/SKILL.md) first. Check the installed Next.js guides named in the root AGENTS.md before coding.

1. Inspect existing components and the global theme. Extend semantic tokens in `src/app/globals.css` before introducing new values. Prefer Tailwind utilities over repeated arbitrary values.
2. Build the static, semantic layout first. Use [spacing, grid and cards](references/spacing-grid-cards.md) for containers, sections, navigation and product layouts. Apply the [type scale](references/typography.md) for headings, numbers and body copy.
3. Compose typed components. Prefer named exports, native element props and a forwarded `className` merged with `cn` from `@/lib/utils`. Use variants for repeated visual states. Keep content data close to its consumer.
4. Reuse shadcn/ui in `@/components/ui`. Check the existing file before adding a primitive. Review registry changes for theme overrides and preserve local variants. Use a button for an action and a link for navigation. Label icon-only controls. Use accessible dialog behavior for modal menus including Escape, focus containment and focus return.
5. Keep server rendering by default. Isolate state, hooks, browser APIs and animated elements in small client components. Add [motion](references/animation.md) only after the layout works.
6. Load fonts once in the root layout. For product art use `next/image` with real dimensions or `fill` in a sized parent and accurate `sizes`. Use descriptive alt text or empty alt for decoration. Prefer optimized WebP or AVIF. Preload only a known critical image. Check the installed image guide before changing loading behavior.
7. Keep one main landmark and one clear h1. Preserve the skip target. Check heading order, visible keyboard focus, accessible names, color contrast, touch targets and reduced motion.

## Before handoff

Run the checks in AGENTS.md. Test affected routes and controls, including keyboard behavior and responsive widths. Inspect image sizing, layout shift and errors. Report what was actually checked and any missing assets or untested states.
