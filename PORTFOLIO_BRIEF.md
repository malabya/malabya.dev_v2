# Portfolio website: build brief

Build my personal portfolio in this existing codebase using Astro.

- **Content and page structure come from:** https://malabya.dev/ (my current site, on Drupal)
- **Design reference:** https://getdharmeshonbuild617.com/
- **Main goal:** a small set of reusable components that work across every page, with only the content changing. Adding a page later should mean composing existing components, not writing new markup.

## Before writing code

1. Inspect this codebase: Astro version, package manager, styling setup, integrations, conventions. Keep what is there unless there is a reason to change it, and ask before replacing anything.
2. Check the Astro docs for the installed version. Content collection and image APIs differ between major versions.
3. Study the reference site in a browser at desktop and mobile widths. Record its colors, type, spacing, layout patterns and motion. Text extraction is not enough: it misses all the styling.
4. Crawl malabya.dev and list every URL. The page list below is from its navigation and has not been checked against a full sitemap.
5. Show me a short plan (design tokens, component list, URL list) and wait for my approval before building.

## Pages

Keep these URLs exactly the same.

| URL | Content |
| --- | --- |
| `/` | Hero, technology lists, services, tools, latest 3 posts, contact call to action |
| `/about` | Bio, resume download, experience timeline, technology stack, skills and book note, personal section, recommendations, contact call to action |
| `/work` | Intro and 7 projects, contact call to action |
| `/blog` | List of posts |
| `/blog/drupals-shift-toward-object-oriented-hooks` | Drupal, May 12, 2026 |
| `/blog/storybook-drupal-building-reusable-components-sdc` | Frontend & Theming, May 6, 2026 |
| `/blog/set-storybook-tailwindcss-4-twig-vite` | Frontend & Theming, April 22, 2026 |
| `/contact` | Contact form: name, email, subject, message |

Also add a 404 page. Match the current URLs' trailing-slash behavior, and redirect any old URL that changes.

Projects, in current order: Partnership for Peace Consortium, myStipendium, National Grid, Curtiss-Wright Defense Solutions, Wadsworth Center, CPE Online, Nestlé Waters.

## Content rules

- Copy my wording from malabya.dev exactly. Do not summarize, rewrite or invent text, figures, clients or testimonials.
- If something can't be retrieved, leave a visible `TODO` and list it for me at the end.
- Download images and the resume into this project. Do not hotlink to the Drupal site. Use the original images, not the resized thumbnails, where available.
- In blog posts, preserve headings, code blocks with their language, links, images and alt text.
- Replace the "Powered by Drupal" footer line.

## Design

Use the reference for layout, rhythm, typography style, spacing and interaction feel. Do not copy its text, logo, images or source code. The result should be recognizably my site.

The reference is a single-page campaign site, so adapt its patterns to a multi-page portfolio:

| Reference pattern | Possible use here |
| --- | --- |
| Hero with two calls to action | Home hero: "More about Me", "Get in Touch" |
| Stats strip under the hero | Real facts from my site only, otherwise omit |
| Three-step block | Services (there are four, so adjust the layout) |
| Labeled feature blocks | Technology stack, skills |
| List with one-line commentary | Projects or blog posts |
| Comparison table, FAQ, joke and word-game widgets | Omit unless I ask for them |
| Form section | Contact page |

## Components

Suggested starting point. Adapt names to the codebase and merge any that turn out nearly identical.

```text
src/
  components/
    ui/         Button, Tag, Card, Heading, Container, Icon
    sections/   Hero, FeatureGrid, TechList, Timeline, Testimonials,
                ProjectList, PostList, CallToAction, ContactForm
    layout/     Header, Footer, Breadcrumbs, SEO
  layouts/      BaseLayout, PageLayout, PostLayout
  content/      blog, projects, experience, testimonials, services
  data/         site settings, navigation, social links
  styles/       tokens and global styles
  pages/        thin files that fetch content and compose sections
```

- Give every component a typed `Props` interface. Components receive content through props or slots, with no hardcoded copy.
- Only pages and layouts query collections. Sections receive the results as props.
- Prefer a few clear variants over many boolean props.
- Don't create an abstraction for something used once, unless it is a page section.
- Navigation, social links and site metadata each live in one place.

## Technical standards

- **Content:** content collections with validated schemas. Publishing a post or project should only need a new content file.
- **TypeScript:** strict mode, no `any`.
- **Styling:** colors, type, spacing and radii defined once as tokens. No one-off values in components.
- **JavaScript:** static HTML by default. Use a small script for simple interactions, and a framework island only where one is truly needed.
- **Images:** Astro's image tools, with explicit dimensions and useful alt text. Don't lazy-load the main above-the-fold image.
- **Fonts:** self-hosted, limited weights.
- **Accessibility:** WCAG 2.2 AA. Semantic landmarks, one `h1` per page, logical heading order, full keyboard use, visible focus, skip link, reduced motion respected.
- **SEO:** unique title and description per page, canonical URLs, Open Graph tags, sitemap, RSS feed, robots.txt, and structured data for the person and blog posts.
- **Secrets:** environment variables only, never committed.

## Build order

1. Tokens, base layout, header and footer
2. UI components, then sections
3. Content collections and content migration
4. Home page, then stop for my design review
5. Remaining pages
6. SEO, redirects, accessibility and performance checks

## Done when

- `astro check` and the production build pass with no errors.
- Every current URL works or redirects, and there are no broken links.
- Layouts work at 360, 768, 1280 and 1536 px, compared visually with the reference.
- Lighthouse mobile scores are 95 or higher in all four categories, or you explain what prevents it.
- The remaining `TODO` items are listed for me.

## Decisions I need to make

Ask me about these when they become relevant:

- Hosting provider
- Where contact form submissions go, and spam protection. A static site needs a form service or a server function.
- Whether to have dark mode
- Whether to have analytics
