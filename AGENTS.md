# Qblox website

Next.js (App Router), Tailwind and shadcn. Deployed by Vercel from `main`.
Run `pnpm lint` and `pnpm build` before finishing; the build needs
`RESEND_API_KEY` (any value works locally).

## Where things go

| Folder | What belongs there |
| --- | --- |
| `app/` | Pages and API routes only. `app/_old` is the previous homepage, kept for reference and never served. |
| `components/ui/` | shadcn components only, added with `pnpm dlx shadcn@latest add <name>`. |
| `components/layout/` | `Section`, `PageShell`, `CardGrid`, navbar and footer. |
| `components/home/` | Homepage sections, one file each. |
| `components/typography.tsx` | Every text style. |
| `components/` | Anything else used in more than one place, such as `contact-form.tsx`. |
| `content/` | The site's text, as JSON. `content/home/x.json` belongs to `components/home/x.tsx`. |
| `lib/` | Code that renders nothing. |
| `public/images/` | Images the site uses, by subject: `brand/`, `product/`, `lifestyle/`, `guides/<slug>/`. |
| `archive/` | Images the site doesn't use. Never served. |

## Rules

- Text uses `Heading` and `Text`. If a size is missing, add it in
  `typography.tsx`; don't style text inside a section. (Linted: no raw `<h1>`.)
- Homepage sections start with `Section`, other pages with `PageShell`. They own
  width, side padding and vertical spacing. (Linted: no `container`.)
- Grids of cards use `CardGrid`.
- Make a component when a design decision repeats, not for a single use. Plain
  `flex` and `gap` classes are fine; don't wrap them in stack components.
- Use theme colors (`text-primary`, `text-muted-foreground`), not raw ones such
  as `text-sky-800`. Brand colors in `Wordmark` are the exception.
- Visible text goes in `content/`, not in components. Buttons and form labels
  may stay in the component.
- Components are named exports in kebab-case files; only pages use default
  exports. Import with `@/`.
- Images: lowercase kebab-case names, `.jpg` for photos, at most 2000px wide.
  With `fill`, always set `sizes`.
- Delete dead code instead of commenting or hiding it. Git remembers it.

## Adding a guide

Create `content/guides/<slug>.json` and list it in `lib/guides.ts`. It can have a
video, steps or both. Its page and its card on `/guides` are made from the file.

## Printed links

Links under `/go/` in `next.config.ts` are printed on product booklets. Never
rename or remove one, and never make it permanent; only its destination may
change.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
