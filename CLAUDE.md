# Portfolio website (Astro)

Personal portfolio site with these pages: Home, About, Work, Blog and Contact.

For the initial build, follow `PORTFOLIO_BRIEF.md`. If that file no longer exists, the build is finished and the rules below are enough.

## Commands

npm project (`package-lock.json`), Astro 7.5, Node >= 22.23.4.

- Dev server: `npm run dev` (agents: `npx astro dev --background`, then `npx astro dev stop` / `status` / `logs`, per `AGENTS.md`)
- Type check: `npx astro check` (needs `@astrojs/check` and `typescript`, which are not installed yet)
- Production build: `npm run build`
- Preview build: `npm run preview`

## Components

- Build pages from the existing components in `src/components`. Check for one to reuse or extend before creating another.
- `src/components/ui/` holds small building blocks, `src/components/sections/` holds page sections, and `src/components/layout/` holds the header, footer and SEO. Page layouts (`BaseLayout`, `PostLayout`) live in `src/layouts/`.
- Give every component a typed `Props` interface.
- Pass content in through props or slots. No hardcoded copy in components.
- Only pages and layouts query content collections. Sections receive the results as props.

## Content

- Blog posts and projects live in content collections under `src/content/`, with schemas in `src/content.config.ts`. Adding one should only need a new content file.
- Navigation, social links and site metadata each live in one place under `src/data`.
- Never invent content about me, my clients or my work. Leave a `TODO` and tell me.
- Don't change existing URLs without adding a redirect.

## Styling

- Use the design tokens in `src/styles` for color, type, spacing and radii. No one-off values.
- Check layouts at mobile and desktop widths.

## Code

- TypeScript strict mode, no `any`.
- Ship static HTML by default. Add client-side JavaScript only when an interaction needs it.
- Use Astro's image tools, with useful alt text.
- Check the Astro docs for the installed version before using content collection or image APIs.
- Ask before adding a dependency.
- Keep secrets in environment variables and never commit them.

## Accessibility and SEO

- Meet WCAG 2.2 AA: semantic HTML, one `h1` per page, keyboard access, visible focus, reduced motion respected.
- Every page needs a unique title and description.

## Before calling work finished

- The type check and production build pass with no errors.
- You have looked at the changed pages in a browser, or told me that you couldn't.
