# /AIinfra research page

Built December 2, 2026 on branch `aiinfra-research`, from `origin/main` at 91b310d. Not merged, not deployed.

## What was added

| Area | Files |
|---|---|
| Route | `app/routes.ts` (adds `AIinfra`), `app/routes/aiinfra.tsx` (page, SEO metadata, JSON-LD) |
| Research data, kept apart from layout | `app/data/aiinfra/sources.ts`, `claims.ts`, `content.ts`, `linkBudget.ts` |
| Components | `app/components/aiinfra/OrbitalHero.tsx`, `BeamVisualizer.tsx`, `ClaimsLedger.tsx`, `ResearchBlocks.tsx` (article layout, timeline, follow CTA, source list), `Sections.tsx` (layers, Earth to orbit, diagrams, economics, environment, about), `primitives.tsx` (evidence labels, citations, scroll reveal) |
| Styles | `app/components/aiinfra/aiinfra.css` (scoped under `.aii`), `InfrastructureCard.css` |
| Homepage entry point | `app/components/aiinfra/InfrastructureCard.tsx`; `ThreadSection.tsx` renders it for the Infrastructure pillar |
| Navigation | `Nav.tsx` and `Nav.css` (featured "AI Infrastructure" link in the Research menu), `Footer.tsx` (Research column link) |
| SEO | `public/sitemap.xml`, `public/llms.txt`, `public/aiinfra/og-aiinfra.jpg` (1200 x 630) |

No new dependencies. The page chunk is about 23 KB of JavaScript and 7 KB of CSS, gzipped. All visuals are SVG and CSS, so there is no video to load.

## Rules the content follows

- Every factual sentence cites a source in `sources.ts`, and every source there was opened and read. Company publications stay labeled as company claims.
- Not published: pointing, acquisition or tracking methods; terminal prices; market scenarios; funding plans; private conversations or contact names; non-public Lumentum information. The Oct 19 white paper is summarized as a research overview; its market and build-plan sections are not used.
- The link-budget model is labeled preliminary until an optical engineer reviews it.
- Roadmap statuses: nothing is marked under review or published.

## Testing report

| Check | Result |
|---|---|
| `npm run build` | Passes |
| `npm run typecheck` | Passes for all new code. One error remains in `app/routes/api.contact.ts` (`reply_to` should be `replyTo` in Resend v6). It was there before this branch and is unchanged. |
| /AIinfra and /aiinfra | 200 (route matching is case-insensitive) |
| Existing routes: /, /about, /gallery, /claude-community-boston, /nembc, /engagements/strategy-advisory | 200 |
| Homepage Infrastructure card | Animated, clickable, reached by keyboard (Tab), Enter navigates to /AIinfra |
| Nav menu link | Shows under Research with a live dot and moving underline |
| Beam visualizer | Slider, keyboard arrows and both presets update the outputs (1 km: 9.3 cm beam, 0.8 dB; 2,000 km: 44 m beam, 50.2 dB) |
| Claims ledger | Evidence, program, stage and year filters work; labels never change under filtering |
| Reduced motion | All animations off, scroll reveals shown immediately |
| Phones | Hero becomes a scene band above the text; drift animation off, link signal kept; tables become stacked entries |
| Console | No errors (Google Fonts and Analytics are blocked in the test sandbox and were stubbed) |
| Restricted-information scan | No matches in rendered content |

## Deploy

1. Review the branch on a Netlify deploy preview (push the branch and open a pull request).
2. Merge to `main`. Netlify builds with `npm run build` and publishes `build/client`, as configured in `netlify.toml`.
3. After deploy, check https://pricapa.com/AIinfra, the homepage card, and the social preview with a card validator.

## Open items

- Authentic public-domain Earth photography and terrestrial infrastructure photos are not yet included. The sandbox could not download them; add them under `public/aiinfra/` with license notes.
- The Substack link (pricapa.substack.com) is the one already used across the site; confirm it accepts subscriptions. No email form was added, because the existing `EmailSubscribeForm` does not submit anywhere.
- The page is English only; the rest of the site has a Spanish toggle.
