import { Link, NavLink, Outlet, useLoaderData } from "react-router";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "@fontsource/ibm-plex-mono/latin-600.css";
import { Clock, CommandBar } from "~/capital/components/CommandBar";
import { LegalLinks } from "~/components/legal/LegalLinks";
import { Ticker } from "~/capital/components/Market";
import { COMMANDS } from "~/capital/data/commands";
import { formatRetrieved } from "~/capital/lib/format";
import { getSnapshot } from "~/capital/lib/market.server";
import type { Snapshot } from "~/capital/lib/types";
import "~/capital/capital.css";

export async function loader() {
  return { snapshot: await getSnapshot() };
}

// CDN cache keeps upstream request volume low. Retrieval time is shown on screen.
export function headers() {
  return {
    "Cache-Control": "public, max-age=0, must-revalidate",
    "Netlify-CDN-Cache-Control": "public, durable, s-maxage=900, stale-while-revalidate=3600",
  };
}

export interface CapitalContext {
  snapshot: Snapshot;
}

export default function CapitalLayout() {
  const { snapshot } = useLoaderData<typeof loader>();
  return (
    <div className="pcx">
      <a href="#pcx-main" className="pcx-skip">Skip to content</a>
      <header className="pcx-top">
        <div className="pcx-bar">
          <Link to="/capital" className="pcx-brand">
            PRICAPA <b>CAPITAL</b>
          </Link>
          <CommandBar />
          <Clock />
          <a href="/" className="pcx-home">PRICAPA.COM</a>
        </div>
        <nav aria-label="Pricapa Capital" className="pcx-nav">
          {COMMANDS.filter((c) => c.key).map((c) => (
            <NavLink key={c.to} to={c.to} end={c.key === 1} title={c.label}>
              <i>{c.key}</i>
              {c.code}
            </NavLink>
          ))}
        </nav>
        <Ticker snapshot={snapshot} />
      </header>
      {snapshot.fixtures && (
        <>
          <p className="pcx-banner" role="alert">SAMPLE DATA FOR DESIGN REVIEW. Figures and charts are randomly generated, not market data.</p>
          <div className="pcx-watermark" aria-hidden="true" />
        </>
      )}
      <main id="pcx-main" className="pcx-main">
        <Outlet context={{ snapshot } satisfies CapitalContext} />
      </main>
      <footer className="pcx-foot">
        <div className="pcx-status">
          <b>FEEDS</b>
          {snapshot.providers.map((p) => (
            <span key={p.id} className={p.ok ? "pcx-up" : "pcx-down"} title={`Last retrieved: ${formatRetrieved(p.retrievedAt)}`}>
              ■ {p.name.toUpperCase()} {p.ok ? "OK" : "DOWN"}
            </span>
          ))}
          {snapshot.fixtures && <span>■ OFF (SAMPLE MODE)</span>}
          <span>ASSEMBLED {formatRetrieved(snapshot.generatedAt).toUpperCase()}</span>
        </div>
        <p className="pcx-legend">
          EOD daily close · MTH monthly · OLD stale · N/A source unavailable · LIC license needed · PEND not connected · P preliminary · * computed by PRICAPA
        </p>
        <p>Capital moves before consensus. Research and information only. Not investment advice, and not an offer to buy or sell any security.</p>
        <p>BLS.gov cannot vouch for the data or analyses derived from these data after the data have been retrieved from BLS.gov.</p>
        <p>
          The effective federal funds rate is subject to the Terms of Use at newyorkfed.org. The New York Fed is not responsible for its publication by Pricapa Capital, does not sanction or endorse any particular republication, and has no liability for your use.
        </p>
        <LegalLinks />
      </footer>
    </div>
  );
}
