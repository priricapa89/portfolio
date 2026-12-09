import { Link } from "react-router";
import "./Legal.css";
import { Nav } from "~/components/layout/Nav/Nav";
import { Footer } from "~/components/layout/Footer/Footer";
import { CookieSettingsButton } from "~/components/consent/ConsentContext";
import { useLang } from "~/i18n/LanguageContext";
import type { Block, LegalDoc, Pair } from "~/data/legal";

/** Turns [label](address) into links. */
function rich(text: string) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!match) return part;
    const [, label, href] = match;
    return href.startsWith("/") ? (
      <Link key={i} to={href}>{label}</Link>
    ) : (
      <a key={i} href={href}>{label}</a>
    );
  });
}

export function LegalPage({ doc }: { doc: LegalDoc }) {
  const { t } = useLang();
  const say = (pair: Pair) => t(...pair);

  function render(block: Block, key: number) {
    if ("p" in block) return <p key={key}>{rich(say(block.p))}</p>;
    if ("list" in block) {
      return (
        <ul key={key}>
          {block.list.map((item) => (
            <li key={item[0]}>{rich(say(item))}</li>
          ))}
        </ul>
      );
    }
    if ("cookieButton" in block) {
      return <CookieSettingsButton key={key} className="legal-button" />;
    }
    const { caption, head, rows } = block.table;
    return (
      <div className="legal-table" key={key} role="region" aria-label={say(caption)} tabIndex={0}>
        <table>
          <caption>{say(caption)}</caption>
          <thead>
            <tr>
              {head.map((cell) => (
                <th key={cell[0]} scope="col">{say(cell)}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row[0][0]}>
                <th scope="row">{say(row[0])}</th>
                {row.slice(1).map((cell, i) => (
                  <td key={i}>{say(cell)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <>
      <Nav />
      <main id="main" className="legal">
        <article>
          <h1>{say(doc.title)}</h1>
          <p className="legal-date">
            {t("Effective", "Vigente desde")}: {say(doc.updated)}
          </p>
          <p>{rich(say(doc.intro))}</p>
          {doc.sections.length > 6 && (
            <details className="legal-toc">
              <summary>
                {t("Contents", "Contenido")} ({doc.sections.length})
              </summary>
              <ol>
                {doc.sections.map((s, i) => (
                  <li key={s.heading[0]}>
                    <a href={`#${doc.slug}-${i + 1}`}>{say(s.heading)}</a>
                  </li>
                ))}
              </ol>
            </details>
          )}
          {doc.sections.map((s, i) => (
            <div key={s.heading[0]}>
              <h2 id={`${doc.slug}-${i + 1}`}>
                {i + 1}. {say(s.heading)}
              </h2>
              {s.blocks.map(render)}
            </div>
          ))}
        </article>
      </main>
      <Footer />
    </>
  );
}

export function legalMeta(doc: LegalDoc) {
  const url = `https://pricapa.com/${doc.slug}`;
  return [
    { title: `${doc.title[0]} | PRICAPA` },
    { name: "description", content: doc.description },
    { tagName: "link", rel: "canonical", href: url },
  ];
}
