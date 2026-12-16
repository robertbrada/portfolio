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

To add a project page, add the project to `src/types/index.ts`. TypeScript then lists every file that needs an entry for it.

**App previews** are cut at the edges of the app window, just below a full line of text. The card adds the corners and the shadow. The Mac windows all have the same proportions (height = 0.638 × width).

**Work pictures** are 480 × 300 and show the product's logo on its own colour. EigenBeat has no logo, so it uses the EigenLayer one, as the app itself did.

## Decisions

- **Satoshi loads from Fontshare.** Its licence does not allow the font files in a public repository.
- **No prices on the app cards.** They change, and each app's own site shows them.
- **Klavi has a "Get" button before its launch.** It opens klaviapp.com, so nothing here has to change on launch day.
- **Work dates follow LinkedIn.** The ETHOnline date comes from ETHGlobal.
- **No links to Observatory, StakeBar, Smart Delegation App and EigenBeat.** Those sites are offline. Their demo videos are linked instead.
- **New components use CSS modules with BEM names.** Older ones (`A`, `Gallery`, `References`) still use Tailwind.

## Next steps

- Add a CV section or a downloadable CV.
- Replace the link preview image and the favicon. Both still show the old pixel avatar.
- Prerender the project pages. GitHub Pages returns a 404 status for direct links to them, which hurts search results and link previews. The pages still load, thanks to `public/404.html`.
- Compress the older gallery pictures. Some are over 1 MB.
- Choose one analytics tool. PostHog, Plausible and Google Analytics all run now.
