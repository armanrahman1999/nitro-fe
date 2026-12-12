# NITRO frontend

Use Bun with the checked-in `bun.lock`. The app uses Next.js App Router, React, strict TypeScript, Tailwind CSS v4 and shadcn/ui. Read the relevant installed Next.js guide before writing code, as described below.

## How to work

- For UI decisions, read [.agents/skills/ux-design-thinking/SKILL.md](.agents/skills/ux-design-thinking/SKILL.md). Plan the hierarchy, responsive layout, states and motion before building a new section.
- For implementation, follow [.agents/skills/senior-frontend/SKILL.md](.agents/skills/senior-frontend/SKILL.md) and its relevant references. The project agents `nitro_ux` and `nitro_frontend` cover those roles when delegation is requested.
- Start from the brief and the current screen. Preserve approved artwork, animation sequences and tuned spacing unless the requested change or a demonstrated usability issue calls for an adjustment.

## UI decisions

1. Identify the visitor's next decision. Home introduces the cans, Shop handles selection and demo checkout, Gallery shows print details, About tells the story and Contact helps prepare an enquiry. Each section should answer a distinct question or enable a useful action.
2. Establish the reading order on a narrow phone first. Keep product, edition, price and action together. Check portrait tablets independently from landscape screens. Use the shared gutters and type scale on content sections, reserving full-width layouts for artwork.
3. Lead with the supplied NITRO mark and can artwork. Use italic Exo 2 for headings, Inter for reading and controls, and the existing Outfit hero caption. Use lime for the primary choice and focus on dark backgrounds. Use dark ink on lime. Edition colours belong to the artwork and related swatches. Keep surfaces flat and corners sharp.
4. Make interaction visible. Pair colour with a check, label, underline or shape. Give an image and its label the same target when both suggest a link. Keep hover effects optional, give keyboard focus clear contrast on every surface and aim for 44px touch targets. Check 4.5:1 contrast for ordinary text and 3:1 for large type and essential controls.
5. Drive names, prices and edition links from `src/lib/products.ts`. Use `formatPrice` at every purchase decision. Confirm claims and destinations before publishing. Keep demo checkout and email drafts explicit. Give unavailable actions a useful fallback and preserve the visitor's input on failure.
6. Use motion to explain a selection, hierarchy or navigation. Keep the first frame readable, reserve space for artwork and prefer transforms and opacity. Support touch and keyboard without hover. Honour reduced motion in both CSS and JavaScript.

## shadcn/ui first

- Start in `src/components/ui`. Reuse an existing primitive or compose it with props, `asChild` and variants before creating a new control. Use `Button asChild` with Next.js `Link` for a button-shaped link. Keep native semantics for bespoke interactions such as the product wheel.
- For a missing primitive, check `components.json` and preview `bun run shadcn add <component> --dry-run`. Review the files and dependencies, then add only what the screen uses. Preserve the configured Radix Nova style, aliases, local variants and theme. Avoid bulk installs and overwriting customized files.
- Keep Radix imports inside `ui`. Use named exports and direct imports such as `@/components/ui/popover`. Forward native props, refs and accessible names. Merge classes with `cn` from `@/lib/utils`. Keep product data, routes and cart state outside the primitives.
- Use shared tokens from `src/app/globals.css`. Preserve native validation, focus return and Escape handling when composing controls. Keep focus and dismissal independent of animation duration.

## Where code belongs

- `src/app/(page)` holds page routes. Keep route-specific sections and behavior in the nearest `_components` folder, with their CSS modules beside them. The root layout, metadata routes and global styles stay in `src/app`.
- `src/components/ui` holds the shared shadcn primitives and reusable UI compositions. `src/components/layout` owns the topbar, navigation and footer. `src/components/cart` owns cart state and the cart panel.
- Keep pages and layouts as Server Components. Put client boundaries close to browser APIs, state and event handlers. Import shared modules via `@/*`, keep helpers and data in `src/lib`, and store assets in `public`. Add folders only when they have a consumer.

## Verification

Run `bun run lint`, `bun run typecheck` and `bun run build` for app changes. Check changed UI at 375, 768, 1280 and 1536px. Include a short phone and portrait tablet when layout changes. Inspect wrapping, overflow, image loading, sticky header clearance, focus and reduced motion.

Exercise the affected path from entry to completion. Follow an edition from the wheel through Gallery to Shop, adjust a mix, remove the last item and try demo checkout. For Contact test invalid input, draft preparation and recovery. For navigation test menu dismissal, deep links and Back to top. Report any checks that could not run.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
