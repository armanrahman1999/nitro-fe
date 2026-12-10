# NITRO frontend

Next.js App Router with TypeScript, Tailwind CSS v4 and shadcn/ui. Use the Bun version in `package.json`.

## Local development

```sh
bun install --frozen-lockfile
bun run dev
```

Open [localhost:3000](http://localhost:3000). The home route is a brand placeholder. The custom 404 page uses the shared Button to return home.

## Project structure

- `src/app` holds routes, metadata, the root layout and global design tokens. Put route-specific components in a nearby `_components` folder as needed.
- `src/components/ui` holds shadcn primitives. Add shared sections under `src/components` when multiple routes need them.
- `src/lib` holds shared helpers such as `cn`. The `@/` alias resolves to `src/`.
- `public` holds static assets served from the site root.

Use `bunx shadcn@latest add <component>` for a new primitive. Check `components.json` and review the generated diff to preserve NITRO styling. The theme uses Exo 2 for headings and Inter for text. Next.js downloads these fonts at build time and serves them locally.

## Codex

[AGENTS.md](AGENTS.md) describes the project workflow. Use `$ux-design-thinking` to plan or review a screen and `$senior-frontend` to build it. The corresponding project agents are `nitro_ux` and `nitro_frontend`.

## Checks

```sh
bun run lint
bun run typecheck
bun run build
```

Type checking generates the App Router types first. For visual changes, check the affected pages at 375, 768, 1280 and 1536px and test keyboard navigation and reduced motion.
