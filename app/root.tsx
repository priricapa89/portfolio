import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";

import type { Route } from "./+types/root";
import "./app.css";
import { ContactModalProvider } from "~/components/ui/ContactModal/ContactModalContext";
import { LanguageProvider } from "~/i18n/LanguageContext";
import { ConsentProvider } from "~/components/consent/ConsentContext";
import { turnstileSiteKey } from "~/utils/antispam.server";

/** Only the public Turnstile site key leaves the server; it is null until both keys are set. */
export function loader() {
  return { turnstileSiteKey: turnstileSiteKey() };
}

// The key only changes on a new deploy, so there is no need to reload it on every navigation.
export function shouldRevalidate() {
  return false;
}

export const links: Route.LinksFunction = () => [
  { rel: "icon", type: "image/png", href: "/favicon.png" },
  { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
  // Fonts are self-hosted: no request to Google before a visitor chooses anything.
  { rel: "stylesheet", href: "/fonts/fonts.css" },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta
          name="google-site-verification"
          content="yoE_40oZzcBh2JK9YvgajdSoNwE2lvOqFX4PYMAVyIM"
        />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      {/* Google Analytics is loaded from here, and only after the visitor accepts. */}
      <ConsentProvider>
        <ContactModalProvider>
          <Outlet />
        </ContactModalProvider>
      </ConsentProvider>
    </LanguageProvider>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main style={{ paddingTop: "4rem", padding: "1rem", maxWidth: "960px", margin: "0 auto" }}>
      <h1>{message}</h1>
      <p>{details}</p>
      {stack && (
        <pre style={{ width: "100%", padding: "1rem", overflowX: "auto" }}>
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
