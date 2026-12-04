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
- Only published, sourced material appears on the page. The white paper is shown as a research overview.
- The interconnect analysis is labeled preliminary until an optical engineer reviews it.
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

## December 3, 2026: 3D orbital sunlight and spacecraft panels

The two flat diagrams in "From Earth to orbit" are replaced by two full-width interactive 3D panels.

| File | What it does |
|---|---|
| `app/data/aiinfra/orbit.ts` | Sun-synchronous inclination (J2), solar declination, beta angle, eclipse fraction per orbit, eclipse season and yearly shadow. Matches an independent Python check. |
| `app/components/aiinfra/OrbitalSunlight.tsx` | Date and altitude controls, live sunlight/shadow status, readouts, methodology. |
| `app/components/aiinfra/SpacecraftExplorer.tsx` | Clickable conceptual spacecraft with pins and a part list; each part separates what has been shown (with sources) from what is open. |
| `app/components/aiinfra/three/` | three.js scenes: shared Earth shader (`earth.ts`), sunlight scene, spacecraft model built from procedural textures, lazy-loading hook. |
| `public/aiinfra/textures/` | NASA Blue Marble and Black Marble imagery (public domain), 2048 px, about 490 KB total. |
| `public/aiinfra/posters/` | Rendered stills shown while the 3D loads and when WebGL is unavailable. |

New dependency: `three` (0.181). Needed for real 3D lighting, an orbit and a rotatable model; SVG cannot do it. It loads only when a visitor scrolls near the panels, as a separate 136 KB gzipped file; the page's own code grew by about 4 KB.

Corrected claim: a reference mockup gave "<1% eclipse fraction" for a dawn-dusk orbit. The calculation gives about 3.9% of the year in shadow at 650 km, in an eclipse season from about May 7 to Aug 3 (node at 18:00), with up to about 20 minutes of shadow per orbit.

Tested: typecheck and build pass; both scenes render; date, altitude, presets, part tabs and pins update correctly; reduced motion starts both scenes paused; no 3D files load before the panels approach the viewport.

## December 3, 2026: refinements for investors, researchers and collaborators

| Change | Files |
|---|---|
| Author section reframed as "Founder & Research Lead", with a separate "Research scope & limitations" block | `Sections.tsx` (`AboutResearch`), `content.ts` (`SCOPE_LIMITS`, `LIMITATIONS`) |
| New section 06, Industry intelligence: NVIDIA Kyber Galaxy (Dec 1, 2026) as a company announcement, an analysis of one satellite versus many, a developments timeline and a competitive landscape | `IndustryIntel.tsx`, `data/aiinfra/industry.ts` |
| Kyber Galaxy added to the claims ledger (three entries, all company claims) | `claims.ts` |
| Economics: ten variables for the time-to-first-megawatt question, each with a sourced public reference point; scenario names; the detailed model stays unpublished until reviewed | `Sections.tsx` (`EconomicsBlock`), `content.ts` (`ECON_VARIABLES`, `ECON_SCENARIOS`) |
| Independent validation roadmap (six reviews, statuses Not started / In progress / Under independent review / Validated) and an invitation to reviewers | `Validation.tsx`, `industry.ts` (`VALIDATION`) |
| Collaboration section with contact link | `Validation.tsx` (`Collaborate`) |
| Section numbers and the Contents menu updated (13 sections) | `routes/aiinfra.tsx` |

Review rule for industry intelligence: entries in `industry.ts` show only when `reviewed: true`. Drafts never publish automatically.

New sources (all opened and read): NVIDIA newsroom and technical blog (Dec 1, 2026), Space.com (Dec 1, 2026), Bloomberg on Dominion connection waits (Aug 2024), Fortune on accelerator depreciation (Apr 2026).

Company names appear as text. No logos are used.
