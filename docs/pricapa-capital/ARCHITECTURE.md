# Pricapa Capital: assessment, architecture and plan

Dec 3, 2026. Phase 1 is built on a local branch (`capital-terminal-mvp`). It is not committed, pushed, deployed or linked from pricapa.com, and every page is set to noindex.

## Read this first

Check these before anything goes public. I am not a lawyer.

- **Investment adviser rules.** Federal law excludes publishers of genuine, impersonal publications with general and regular circulation (Lowe v. SEC, 1985). Custom reports and institutional briefings could fall outside that. State rules apply separately, and I did not research Massachusetts. Talk to a securities lawyer before publishing a thesis or selling anything.
- **The name.** "Capital" can read as a fund or investment firm.
- **"We" and "institutional".** The tagline says "we", but this is a solo project. I show no team. I would not call anything institutional until there are institutional clients.
- **Lumentum.** PC-001 covers photonics and networking. Use only public information there, and disclose the past employment and any holdings in companies you cover.
- **Bloomberg.** The look follows common terminal conventions (black, amber, dense grid, command line). It uses no Bloomberg name, logo, screen or image of yours. Keep their name out of public copy.
- **One label to check.** The research wire shows your `/AIinfra` entry on the FCC and 1,000,000 satellites as "VF" (verified). Your claims ledger note says the FCC docket was not read. Read it or relabel it before this goes public.

## 1. Repository assessment

`priricapa89/portfolio` at `8c4281a` (Dec 3, 2026).

- React Router 7 with server rendering, React 19, Vite, TypeScript, Netlify.
- Hand-written CSS. Tailwind is installed and unused. No database, login or tests.
- Worth reusing: `/AIinfra` already labels claims by evidence, lists sources by kind and hides unreviewed entries. Pricapa Capital follows the same rules.
- Global CSS styles bare `nav`, `section`, `h1` and `h2`, so new pages must override them.
- **Existing bug on your live contact form code, not fixed here.** `api.contact.ts` passes `reply_to`, but the installed email library (Resend 6.12.3) only reads `replyTo`, so the visitor's address is dropped. Pressing Reply on a form email would not go to them. Their address is still shown in the email body. The same file also puts visitor text into the email HTML without escaping it. Both are small fixes.
- The research wire lists items already on `/AIinfra`. I did not re-check them.
- **Design, revised Dec 3 after your feedback.** The look is now a black and amber market terminal. This replaces the navy palette in your brief and differs from your rose gold PRICAPA brand. One dependency added: `@fontsource/ibm-plex-mono`, served from your own site.

## 2. Architecture

```
Agency APIs -> provider adapters -> Snapshot (types.ts) -> route loaders -> UI
                (market.server.ts)
Phase 2:    adapters -> scheduled ingestion -> Postgres -> loaders
Phase 4:    Python workers -> Claude agents -> drafts -> human review -> publish
```

| Your brief | Decision | Why |
|---|---|---|
| Next.js | Keep React Router 7 | It already renders on the server. A second app means two deploys and two codebases. |
| Tailwind | CSS scoped to `.pcx` | Turning Tailwind on would reset styles on your other pages. |
| FastAPI | Add in Phase 4 | Nothing needs Python until agents and heavy ingestion. |
| Supabase, TimescaleDB | Supabase in Phase 2, no TimescaleDB yet | Daily and monthly series are small. |
| Lightweight Charts, ECharts | Own SVG charts with range buttons and a crosshair | Enough for daily and monthly lines and bars. Revisit for intraday or candles. |
| FRED | Go to the agencies directly | See section 5. |

Agents (Phase 4): seven analysts plus a Research Critic, orchestrated in Python on the Claude API. Each writes structured statements with a claim class and source ids. The critic runs against every draft. Agents get no right to approve or publish.

## 3. Component hierarchy

```
routes/capital/layout          command line, function bar (1-8), ticker, feed status
  home                         Terminal: tiled grid
    Monitor                    nine series tiles with sparklines
    RatesChart                 10Y vs 2Y with 2s10s bars
    YieldCurve                 curve plus tenor table (1D, 1M, YTD changes)
    Board                      rates, prices, labor, risk signals
    MacroCharts, Wire          BLS charts, research feed
    SectorMap, thesis, world markets, capital flows
  series (series/:id)          one series: chart, source, method, observations
  section (:section)           macro, sectors, equities, flows, risk
  research, thesis, about
capital/components             Chart, Market, Panels, CommandBar, Wire, SectorMap, Blocks
capital/data                   instruments, commands, sections, desks, sectors, theses, publications
capital/lib                    types, parsers, series, cache, market.server, fixtures.server, access, format
```

Command line: type a code (`10Y`, `CPI`, `RISK`, `PC-001`) and press Enter. `/` jumps to it.

## 4. Database schema

Full SQL: `db/migrations/0001_capital_core.sql`. Checks: `db/test_0001.sql`.

| Group | Tables |
|---|---|
| Data and provenance | data_providers, instruments, observations (every vintage), ingestion_runs, sources |
| Research | desks, research_reports, sectors, companies |
| Theses | theses, thesis_revisions, scenarios, statements, statement_sources, revision_sectors, revision_companies, thesis_updates |
| Judgment | reviews, thesis_assessments (was it right), trade_records (did it make money) |
| Operations | agent_runs, profiles, audit_log |

Tested on a local Postgres: publishing without approval is blocked, and published revisions cannot be edited or deleted. Limit: `reviewer` is a text field until accounts exist, so the database cannot yet prove a person approved.

## 5. Data and licensing

Terms were read on Dec 3, 2026 through a page summarizer. This is not a legal review.

| Data | Source | State | Condition |
|---|---|---|---|
| 2Y, 10Y, curve | US Treasury XML | Connector built | Terms not separately checked |
| CPI, jobs | BLS | Connector built | Cite source and date, show BLS notice. 25 requests a day without a free key, 500 with |
| Fed funds rate | New York Fed | Connector built | Show their notice (in footer) |
| Public debt | Treasury Fiscal Data | Connector built | Terms not separately checked |
| GDP | BEA | Not built | Needs a key |
| S&P 500, Dow | S&P DJI | Not connected | S&P DJI licenses website display |
| Nasdaq, Russell, VIX, DXY, gold, bitcoin | Various | Not connected | Treated as licensed until each is checked |

FRED is not used. Its current terms bar storing or caching its content, bar use for training AI systems, and require written consent for commercial use.

History for the charts comes from the same calls: this year and last year from Treasury, three years from BLS, 250 observations from the New York Fed and Fiscal Data. The history is held in memory, not stored yet.

**Not yet verified:** none of the four connectors has run against the real agency servers, because the build sandbox cannot reach them. Parsers and data assembly pass with synthetic responses. Check every figure against the source on the first preview deploy.

The BLS cache lasts 12 hours but lives inside each server instance, so busy days could pass the 25 request limit. Get the free key before launch. Scheduled ingestion in Phase 2 solves it properly.

Built: server-side caching with stale fallback, 4-second timeouts, retry cool-down, error logging, CDN cache headers, timestamps and status on every row. Not built: login, inbound rate limiting, scheduled ingestion. Feature flags exist but enforce nothing yet.

## 6. PC-001 draft framework (unreviewed, hidden on the site)

These are my proposals for you to rewrite or reject. No evidence is attached.

**Hypothesis:** Returns on AI infrastructure spending depend on paid demand growing fast enough to cover depreciation and financing costs. Technical progress alone does not settle that.

| Case | Assumption | Measure | Invalidated if |
|---|---|---|---|
| Bull | Paid AI demand grows faster than depreciation | AI revenue vs depreciation growth; free cash flow margin | Free cash flow falls for several quarters while capex rises |
| Base | Demand grows, returns split unevenly | Return on invested capital by layer; contract length and concentration | Returns converge across layers |
| Bear | Capacity outruns paid demand as obligations rise | Compute rental prices; debt and leases vs operating cash flow | Utilization and pricing hold as capacity arrives |

Before publishing, "several quarters" and "converge" need numbers.

## 7. Implementation plan

| Stage | Work | Done when |
|---|---|---|
| 1 (done) | Terminal design, navigation, command line, data layer with chart history, schema, PC-001 skeleton | Builds, tests pass |
| 1b | Preview deploy, verify live figures, BLS key, your copy review | Every figure matches its source |
| 2 | Supabase, scheduled ingestion, stored history, SEC EDGAR company pages starting with the largest AI spenders, BEA | PC-001 has sourced capex, cash flow and debt |
| 3 | Authoring and review screens, publish PC-001 | A revision goes through review end to end |
| 4 | Agents, critic, briefings, risk alerts | Nothing publishes without approval |
| 5 | Login, tiers, institutional features | Access enforced on the server |

## 8. Decisions for you

1. Address: `pricapa.com/capital` (my recommendation) or a subdomain.
2. Index prices at launch: show "License needed", pay for a license, or evaluate third-party embed widgets (not checked).
3. PC-001: edit the hypothesis and scenarios above.
4. Language: Capital is English only for now, while the main site has English and Spanish.

## Run it

```
npm ci && npm run dev                                   # http://localhost:5173/capital
CAPITAL_FIXTURES=1 CAPITAL_SHOW_DRAFTS=1 npm run dev    # watermarked sample data and drafts
node --test tests/capital/data.test.mjs
```
