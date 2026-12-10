# NITRO frontend

Use Bun with the checked-in `bun.lock`. The app uses Next.js App Router, React, strict TypeScript, Tailwind CSS v4 and shadcn/ui. Read the relevant installed Next.js guide before writing code, as described below.

## How to work

- For UI decisions, read [.agents/skills/ux-design-thinking/SKILL.md](.agents/skills/ux-design-thinking/SKILL.md). Plan the hierarchy, responsive layout, states and motion before building a new section.
- For implementation, follow [.agents/skills/senior-frontend/SKILL.md](.agents/skills/senior-frontend/SKILL.md) and its relevant references. The project agents `nitro_ux` and `nitro_frontend` cover those roles when delegation is requested.
- Use the actual brief and supplied assets. Verify product claims, prices, external links and nutrition data. Keep proposed sections separate from requested work.

## Organization

- `src/app` owns routing, layouts, metadata and global styles. Keep pages and layouts as Server Components. Add client boundaries close to browser APIs, state and event handlers.
- Put reusable shadcn primitives in `src/components/ui`. Keep route-specific components beside their route in `_components` when useful. Extract shared layout or sections into `src/components` as reuse emerges.
- Use `@/*` for imports from `src`. Keep shared helpers in `src/lib` and static assets in `public`. Add folders only when they have a consumer.
- Extend `src/app/globals.css` for shared tokens. Use neon lime for primary actions and focus, white for text and secondary actions, and dark surfaces. Use Exo 2 for display and Inter for reading.

## Verification

Run `bun run lint`, `bun run typecheck` and `bun run build` for app changes. Check changed UI at 375, 768, 1280 and 1536px, including keyboard focus, overflow and reduced motion. Report any checks that could not run.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
