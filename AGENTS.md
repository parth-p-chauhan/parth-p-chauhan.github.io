# parth-p-chauhan.github.io

One-page portfolio for Parth Chauhan, statically exported and deployed to
GitHub Pages on every push to `main`.

## Stack

- Next.js 16.4.2 **Pages Router** (`src/pages`), React 19.3, TypeScript strict
- Vite+ (`vp`) for lint, format, checks, and task running; pnpm 12.8.1 behind
  it (`packageManager`), Node 22 in CI
- oxlint + oxfmt, not ESLint/Prettier
- Tailwind CSS v4 for component styling; no CSS Modules
- Vite+ Git hooks (`.vite-hooks/pre-commit` + `vp staged`)

## Commands

| Command                                 | Purpose                                |
| --------------------------------------- | -------------------------------------- |
| `vp install`                            | Install dependencies                   |
| `vp run dev`                            | Next.js dev server                     |
| `vp check`                              | Format check + lint + type-aware check |
| `vp run typecheck`                      | `tsc --noEmit`                         |
| `vp run build`                          | Static export into `out/`              |
| `vp lint` / `vp lint --fix`             | oxlint                                 |
| `vp fmt --write .` / `vp fmt --check .` | oxfmt across the repo                  |

This is a Next.js app, so use `vp run dev` and `vp run build`; bare `vp dev`
and `vp build` run Vite, not Next.js.

There is no test framework. Before declaring work done, run `vp check`,
`vp run typecheck`, and `vp run build`. CI runs the check and build steps on
every PR and push to `main`.

## Content pipeline

All page copy lives in `content/`; components do not hardcode prose.

- `content/site.json` — structured content, including the `profile.bio` paragraphs;
  array order is display order.
- `src/lib/content.ts` — validates content in `getStaticProps` through
  `loadContent()`. Invalid content fails `vp run build` with a
  `content/site.json: <field>` error.
- `public/resume.pdf`, `public/og.png` — assets referenced from content.

Validation rules:

- `profile.facts[]` entries need exactly one of `value` or `link`.
- `networking`, `experience`, and `stack` entries need unique IDs and
  non-empty arrays.
- Hrefs must start with `https://`, `http://`, `mailto:`, or a root-relative
  `/` (not `//`).
- Local asset hrefs must exist under `public/`.
- `profile.bio` must be a non-empty array of non-empty strings.

`content/README.md` tracks placeholder copy that still needs replacing.
Content is read at build time, so production changes require a rebuild.

## Layout

- `src/pages/index.tsx` — the single page; loads content in `getStaticProps`
- `src/pages/_app.tsx` — global CSS import and app shell (`AppProps`)
- `src/pages/_document.tsx` — HTML document and theme bootstrap script
- `src/components/` — section components styled with Tailwind utilities
- `src/hooks/` — `useReveal` scroll reveal and `useTheme` theme toggle
- `src/lib/content.ts` — content types, validation, and loader
- `src/styles/globals.css` — Tailwind import, theme tokens, base elements, and
  reveal/theme behavior CSS
- `content/` — page copy and structured data
- `@/*` maps to `src/*` (use `@/styles/globals.css`, not relative hops)

## Static export

`next.config.ts` sets `output: "export"`, `images.unoptimized`, and
`trailingSlash`; deploy uploads `out/`. Keep the site buildable as plain static
files:

- No API routes, middleware, ISR, or `getServerSideProps`.
- Fetch data at build time with `getStaticProps` / `getStaticPaths`.
- Do not re-enable image optimization without a loader.
- `vp run build` must pass locally before pushing.

## Formatting and lint

Config lives in the `fmt` and `lint` blocks of `vite.config.ts`. oxfmt is the
source of truth: double quotes, semicolons, 2-space indent, 80 columns,
trailing commas, sorted imports. oxfmt also sorts Tailwind classes against
`src/styles/globals.css` via `fmt.sortTailwindcss`. Do not hand-format against
it.

oxlint sets `correctness` to error and `suspicious` to warning, with
`typescript`, `unicorn`, `oxc`, `react`, `nextjs`, and `jsx-a11y` plugins.
`.agents/**` and `skills-lock.json` are excluded in `fmt.ignorePatterns`.

The pre-commit hook runs `vp staged`, which applies the `staged` block from
`vite.config.ts` (`vp lint --fix` and `vp fmt --write`) to staged files and
re-stages them, so a commit may modify your files. `vp config --no-agent` in
the `prepare` script installs the hook dispatcher; `vp hooks disable` turns
hooks off for one clone.

## Gotchas

- Do not create `src/app/` or React Server Components; this is the Pages Router
  on purpose.
- Do not edit `next-env.d.ts` or `*.tsbuildinfo`; both are generated and
  gitignored.
- Commit `pnpm-lock.yaml` with dependency changes; CI installs with
  `--frozen-lockfile`.
- Tailwind runs through `@tailwindcss/turbopack` via `turbopack.rules` in
  `next.config.ts`. Do not add a `tailwind.config.*`; theme tokens live in
  `src/styles/globals.css`. Switching to `next build --webpack` would require
  `@tailwindcss/postcss` instead.
- Deployment is direct: pushing to `main` publishes the site. There is no
  staging environment or release step.
- The `nextjs-agent-rules` block below is generated by `next dev`. Leave its
  markers in place and include it in commits; Next rewrites it in place.
- `vp toolchain` lists tool versions; `vp env doctor` diagnoses setup. Vite+
  docs live in `node_modules/vite-plus/docs`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
