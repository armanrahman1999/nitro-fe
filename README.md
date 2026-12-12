# NITRO frontend

Next.js App Router with TypeScript, Tailwind CSS v4 and shadcn/ui. Use the Bun version in `package.json`.

## Local development

```sh
bun install --frozen-lockfile
bun run dev
```

Open [localhost:3000](http://localhost:3000). Checkout is a demo. It does not collect payments or submit orders.

## Vercel production

Use the Next.js preset and the repository root. Keep `bun.lock` in the deployment. The app reads the following optional values at build time. Redeploy after changing them.

| Variable | Purpose |
| --- | --- |
| `SITE_URL` | Full public origin, including `https://`, for canonical URLs, sharing and the sitemap. Defaults to the Vercel production hostname and falls back to localhost in development. |
| `NITRO_CONTACT_EMAIL` | Public recipient for the Contact page’s email draft. Without it the visitor must add a recipient. |
| `NITRO_FACEBOOK_URL`, `NITRO_INSTAGRAM_URL`, `NITRO_X_URL`, `NITRO_LINKEDIN_URL` | Full HTTPS profile links. Icons without a valid link stay disabled. |

After deployment check `/robots.txt` and `/sitemap.xml` for the public hostname. Preview builds request that search engines skip indexing.

## Project structure

- `src/app/(page)` holds the page routes. The root layout, metadata routes and global design tokens live in `src/app`. Put route-specific components in a nearby `_components` folder as needed.
- `src/components/ui` holds shadcn controls, shared form styling, the quantity stepper and the scroll reveal component.
- `src/components/layout` holds the topbar, navigation, footer and their styles.
- `src/components/cart` holds the cart provider and shopping cart popover.
- `src/lib` holds shared helpers such as `cn`. The `@/` alias resolves to `src/`.
- `public` holds static assets served from the site root.

The shadcn CLI copies the components you choose into the repository. Check `src/components/ui` first. Preview a missing primitive with `bun run shadcn add <component> --dry-run` and omit `--dry-run` to add it. Review the generated diff to preserve NITRO styling. The theme uses Exo 2 for headings and Inter for text. Next.js downloads these fonts at build time and serves them locally.

## Codex

[AGENTS.md](AGENTS.md) describes the project workflow. Use `$ux-design-thinking` to plan or review a screen and `$senior-frontend` to build it. The corresponding project agents are `nitro_ux` and `nitro_frontend`.

## Checks

```sh
bun run lint
bun run typecheck
bun run build
```

Type checking generates the App Router types first. For visual changes, check the affected pages at 375, 768, 1280 and 1536px and test keyboard navigation and reduced motion.
