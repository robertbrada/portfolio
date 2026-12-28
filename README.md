# Robert Brada - Portfolio

My personal website: https://robertbrada.github.io/portfolio

Built with React, TypeScript, Vite and TanStack Router. Hosted on GitHub Pages.

## Run locally

1. Install dependencies: `pnpm install`
2. Start the site: `pnpm run dev`, then open http://localhost:5173/portfolio/

Analytics (PostHog) are off in `pnpm run dev`. To test them, add the keys from `src/vite-env.d.ts` to `.env` and run `pnpm run build && pnpm run preview`.

## Deploy

1. Merge your changes into `master`.
2. Run `pnpm run deploy`. It builds `master` and publishes it to the `gh-pages` branch.

Merging alone does not update the live site.

## Update the content

| What | Where |
| --- | --- |
| App cards and the Dock | `src/apps.ts` |
| Work timeline | `src/work.ts` |
| Text on a project page | `src/descriptions.tsx` |
| Pictures on a project page | `src/images.ts` |
| Links on a project page | `src/references.ts` |
| Page titles and descriptions for search engines | `src/pageMeta.ts` |
| Link preview picture and tab icon | `public/link-preview.png`, `public/favicon.png`, `public/apple-touch-icon.png` |

To add a project page, add the project to `src/types/index.ts`. TypeScript then lists every file that needs an entry for it.

**App previews** are cut at the edges of the app window, just below a full line of text. The card adds the corners and the shadow. The Mac windows all have the same proportions (height = 0.638 × width).

**Work pictures** are 480 × 300 and show the product's logo on its own colour. EigenBeat has no logo, so it uses the EigenLayer one, as the app itself did.

**The link preview picture** is 1200 × 630 and shows the app icons. Make a new one when you add or remove an app.

## Decisions

- **Satoshi loads from Fontshare.** Its licence does not allow the font files in a public repository.
- **No prices on the app cards.** They change, and each app's own site shows them.
- **Klavi's "Get" button opens Google Play.** The App Store version is not out yet, so the card lists only Android. Klavi's page here also links to klaviapp.com.
- **Work dates follow LinkedIn.** The ETHOnline date comes from ETHGlobal.
- **No links to Observatory, StakeBar, Smart Delegation App and EigenBeat.** Those sites are offline. Their demo videos are linked instead.
- **Every project page has its own HTML file.** `vite/staticPages.ts` creates them during the build, together with `sitemap.xml`. Without them GitHub Pages returns a 404 status for direct links, so search engines skip the pages. The files only differ in the title, description and address. React still draws the content.
- **No `robots.txt`.** Search engines only read it at the root of a domain, and this site lives in `/portfolio/`.
- **New components use CSS modules with BEM names.** Older ones (`A`, `Gallery`, `References`) still use Tailwind.

## Next steps

- Add a CV section or a downloadable CV.
- Submit `https://robertbrada.github.io/portfolio/sitemap.xml` in Google Search Console, so Google finds every page.
- Choose one analytics tool. PostHog, Plausible and Google Analytics all run now.
