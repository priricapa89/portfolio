import { useEffect, useState } from "react";
import type { Route } from "./+types/aiinfra";
import { Nav } from "~/components/layout/Nav/Nav";
import { Footer } from "~/components/layout/Footer/Footer";
import { OrbitalHero } from "~/components/aiinfra/OrbitalHero";
import { BeamVisualizer } from "~/components/aiinfra/BeamVisualizer";
import { ClaimsLedger } from "~/components/aiinfra/ClaimsLedger";
import { FollowCTA, ResearchArticle, ResearchTimeline, SourceList } from "~/components/aiinfra/ResearchBlocks";
import {
  AboutResearch,
  OrbitalSunlight,
  SpacecraftExplorer,
  EarthToOrbit,
  EconomicsBlock,
  EnvironmentBlock,
  InfrastructureLayers,
  ResearchQuestions,
} from "~/components/aiinfra/Sections";
import { ArchitectureCompare, IntelTimeline, KyberFeature, Landscape } from "~/components/aiinfra/IndustryIntel";
import { Collaborate, ValidationRoadmap } from "~/components/aiinfra/Validation";
import { Eyebrow, Reveal } from "~/components/aiinfra/primitives";
import { SectionMenu, type SectionLink } from "~/components/aiinfra/SectionMenu";
import { CENTRAL_QUESTION, STATUS_LINE, WHITE_PAPER } from "~/data/aiinfra/content";
import "~/components/aiinfra/aiinfra.css";

const PAGE_URL = "https://pricapa.com/AIinfra";
const PAGE_TITLE = "AI Infrastructure: The Economics of Intelligence | PRICAPA";
const PAGE_DESCRIPTION =
  "Explore the economics and technologies shaping AI infrastructure, from data centers, semiconductors and photonics to the emerging frontier of orbital computing. Independent research by Pricilla Ricapa.";
const PAGE_IMAGE = "https://pricapa.com/aiinfra/og-aiinfra.jpg";

const SECTIONS: SectionLink[] = [
  { id: "economy", n: "01", label: "The infrastructure economy" },
  { id: "earth-to-orbit", n: "02", label: "From Earth to orbit" },
  { id: "orbital-systems", n: "02", label: "Orbital sunlight and spacecraft", sub: "Interactive 3D" },
  { id: "research", n: "03", label: "The research project" },
  { id: "white-paper", n: "04", label: "Featured white paper" },
  { id: "ledger", n: "05", label: "Claims ledger" },
  { id: "industry", n: "06", label: "Industry intelligence", sub: "NVIDIA Kyber Galaxy, landscape" },
  { id: "explainer", n: "07", label: "Beam explainer", sub: "Interactive" },
  { id: "economics", n: "08", label: "Economics" },
  { id: "environment", n: "09", label: "Reduction or relocation?" },
  { id: "roadmap", n: "10", label: "Roadmap and validation" },
  { id: "about-research", n: "11", label: "About the research", sub: "Scope and limitations" },
  { id: "collaborate", n: "12", label: "Collaborate" },
  { id: "follow", n: "13", label: "Follow the research" },
  { id: "sources", n: "·", label: "Sources" },
];

export function meta({}: Route.MetaArgs) {
  return [
    { title: PAGE_TITLE },
    { name: "description", content: PAGE_DESCRIPTION },
    { tagName: "link", rel: "canonical", href: PAGE_URL },
    { name: "author", content: "Pricilla Ricapa" },

    { property: "og:type", content: "article" },
    { property: "og:site_name", content: "PRICAPA" },
    { property: "og:title", content: PAGE_TITLE },
    { property: "og:description", content: PAGE_DESCRIPTION },
    { property: "og:url", content: PAGE_URL },
    { property: "og:image", content: PAGE_IMAGE },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: "Conceptual illustration of Earth's edge at the day-night line with a few satellites in orbit. PRICAPA Research, AI Infrastructure." },
    { property: "article:author", content: "Pricilla Ricapa" },
    { property: "article:section", content: "Research" },

    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: PAGE_TITLE },
    { name: "twitter:description", content: PAGE_DESCRIPTION },
    { name: "twitter:image", content: PAGE_IMAGE },

    {
      "script:ld+json": {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebPage",
            "@id": `${PAGE_URL}#page`,
            url: PAGE_URL,
            name: PAGE_TITLE,
            description: PAGE_DESCRIPTION,
            isPartOf: { "@type": "WebSite", name: "PRICAPA", url: "https://pricapa.com/" },
            author: { "@id": "https://pricapa.com/#pricilla" },
            breadcrumb: {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://pricapa.com/" },
                { "@type": "ListItem", position: 2, name: "AI Infrastructure", item: PAGE_URL },
              ],
            },
          },
          {
            "@type": "ResearchProject",
            "@id": `${PAGE_URL}#project`,
            name: "Orbital AI Infrastructure",
            description: CENTRAL_QUESTION,
            url: PAGE_URL,
            founder: {
              "@type": "Person",
              "@id": "https://pricapa.com/#pricilla",
              name: "Pricilla Ricapa",
              url: "https://pricapa.com/",
            },
          },
          {
            "@type": "Article",
            "@id": `${PAGE_URL}#overview`,
            headline: WHITE_PAPER.title,
            description: WHITE_PAPER.subtitle,
            author: { "@type": "Person", name: "Pricilla Ricapa", url: "https://pricapa.com/" },
            dateModified: "2026-12-03",
            creativeWorkStatus: "Draft",
            isAccessibleForFree: true,
            mainEntityOfPage: PAGE_URL,
            image: PAGE_IMAGE,
          },
        ],
      },
    },
  ];
}

export default function AIInfra() {
  // Opt in to scroll reveals only once JavaScript runs, so content is never hidden without it.
  const [motion, setMotion] = useState(false);
  useEffect(() => setMotion(true), []);

  return (
    <>
      <Nav mainId="aii-main" />
      <div className="aii" data-motion={motion ? "on" : "off"}>
        <SectionMenu sections={SECTIONS} />
        <p className="aii-status-strip" role="note">
          <span className="aii-dot" aria-hidden="true" />
          {STATUS_LINE}
        </p>

        <OrbitalHero
          eyebrow="PRICAPA Research / AI Infrastructure"
          title={
            <>
              The next frontier of intelligence is <em>infrastructure.</em>
            </>
          }
          body={
            <>
              <p>Artificial intelligence is becoming one of the most infrastructure-intensive industries in history.</p>
              <p>
                From energy and data centers to semiconductors, photonics and potentially computing beyond Earth, we investigate the economics and technologies shaping the next generation of intelligence.
              </p>
            </>
          }
          primary={{ label: "Explore the research", href: "#research" }}
          secondary={{ label: "Read the orbital AI thesis", href: "#white-paper" }}
          status="Independent research initiative · In development"
        />

        <main id="aii-main">
          <section className="aii-sec aii-light aii-intro-q" aria-labelledby="aii-q-title">
            <Reveal className="aii-wrap">
              <Eyebrow>The overarching question</Eyebrow>
              <p id="aii-q-title" className="aii-big-q">
                What happens when the infrastructure powering artificial intelligence becomes a global economic and technological challenge, and eventually extends beyond Earth?
              </p>
            </Reveal>
          </section>

          <section className="aii-sec aii-light" id="economy" aria-labelledby="aii-s1-title">
            <div className="aii-wrap">
              <Reveal className="aii-sec-head">
                <Eyebrow>01 · The infrastructure economy</Eyebrow>
                <h2 id="aii-s1-title">
                  Intelligence does not exist in isolation. <em>It depends on infrastructure.</em>
                </h2>
                <p className="aii-lede">
                  Seven layers sit beneath every model. Select one to see what it does, what constrains it, and why it shows up in the economics of AI.
                </p>
              </Reveal>
              <InfrastructureLayers />
            </div>
          </section>

          <section className="aii-sec aii-transition" id="earth-to-orbit" aria-labelledby="aii-s2-title">
            <div className="aii-wrap">
              <Reveal className="aii-sec-head">
                <Eyebrow>02 · From Earth to orbit</Eyebrow>
                <h2 id="aii-s2-title">
                  Could the next generation of AI infrastructure <em>extend beyond Earth?</em>
                </h2>
                <p className="aii-lede aii-lede-q">{CENTRAL_QUESTION}</p>
                <p className="aii-lede">
                  The case for orbit starts with constraints on the ground. The case against starts with how little has been demonstrated in orbit. Neither side is settled, and orbital computing is not shown to be cheaper or cleaner today.
                </p>
              </Reveal>
              <EarthToOrbit />
            </div>
          </section>

          <section className="aii-sec aii-viz-sec" id="orbital-systems" aria-label="Orbital sunlight and spacecraft architecture">
            <OrbitalSunlight />
            <SpacecraftExplorer />
          </section>

          <section className="aii-sec aii-dark" id="research" aria-labelledby="aii-s3-title">
            <div className="aii-wrap">
              <Reveal className="aii-sec-head">
                <Eyebrow>03 · The orbital AI research project</Eyebrow>
                <h2 id="aii-s3-title">
                  The economics of computing <em>beyond Earth.</em>
                </h2>
                <p className="aii-lede">
                  An independent research initiative investigating whether AI compute can move beyond terrestrial infrastructure, and what technical, economic and environmental conditions would make that transition viable. It investigates four connected questions.
                </p>
              </Reveal>
              <ResearchQuestions />
            </div>
          </section>

          <section className="aii-sec aii-paper-sec" id="white-paper" aria-labelledby="aii-s4-title">
            <div className="aii-wrap">
              <Reveal className="aii-sec-head">
                <Eyebrow>04 · Featured white paper</Eyebrow>
                <h2 id="aii-s4-title">Research overview</h2>
              </Reveal>
              <ResearchArticle />
            </div>
          </section>

          <section className="aii-sec aii-light2" id="ledger" aria-labelledby="aii-s5-title">
            <div className="aii-wrap">
              <Reveal className="aii-sec-head">
                <Eyebrow>05 · The claims ledger · Preview</Eyebrow>
                <h2 id="aii-s5-title">
                  What do we <em>actually know?</em>
                </h2>
                <p className="aii-lede">
                  Every claim about orbital computing, labeled by the kind of evidence behind it and dated. A claim keeps its label when it is repeated; a company statement does not become a fact because many outlets report it.
                </p>
              </Reveal>
              <ClaimsLedger />
            </div>
          </section>

          <section className="aii-sec aii-dark aii-intel-sec" id="industry" aria-labelledby="aii-si-title">
            <div className="aii-wrap">
              <Reveal className="aii-sec-head">
                <Eyebrow>06 · Industry intelligence</Eyebrow>
                <h2 id="aii-si-title">
                  What the industry announced, <em>and what it shows.</em>
                </h2>
                <p className="aii-lede">
                  Major developments, dated and labeled the same way as the ledger. An announcement stays an announcement until something independent shows it working. Each entry is reviewed before it appears here.
                </p>
              </Reveal>
              <KyberFeature />
              <ArchitectureCompare />
              <div className="aii-intel-lower">
                <IntelTimeline />
                <Landscape />
              </div>
            </div>
          </section>

          <section className="aii-sec aii-dark" id="explainer" aria-labelledby="aii-s6-title">
            <div className="aii-wrap">
              <Reveal className="aii-sec-head">
                <Eyebrow>07 · Visual explainer</Eyebrow>
                <h2 id="aii-s6-title">
                  Why optical interconnects matter <em>in orbital computing.</em>
                </h2>
                <p className="aii-lede">
                  Two satellites, one laser link. Move them apart and watch the beam spread. At constellation distances a receiver catches a tiny fraction of the light; between close neighbors it catches most of it. That difference is why the spacing between compute satellites is a design and economic choice.
                </p>
              </Reveal>
              <BeamVisualizer />
            </div>
          </section>

          <section className="aii-sec aii-light" id="economics" aria-labelledby="aii-s7-title">
            <div className="aii-wrap">
              <Reveal className="aii-sec-head">
                <Eyebrow>08 · The economics</Eyebrow>
                <h2 id="aii-s7-title">
                  The question is not only whether it works. <em>It is whether it makes economic sense.</em>
                </h2>
              </Reveal>
              <EconomicsBlock />
            </div>
          </section>

          <section className="aii-sec aii-light2" id="environment" aria-labelledby="aii-s8-title">
            <div className="aii-wrap">
              <Reveal className="aii-sec-head">
                <Eyebrow>09 · Environmental impact</Eyebrow>
                <h2 id="aii-s8-title">
                  Reduction <em>or relocation?</em>
                </h2>
                <p className="aii-lede">
                  Orbit removes land, water, noise and power-bill burdens from the communities that host data centers. It adds launch emissions, re-entry and debris, some of which nobody has measured yet. On the evidence read so far, orbital computing relocates environmental impact; it is not shown to reduce it.
                </p>
              </Reveal>
              <EnvironmentBlock />
            </div>
          </section>

          <section className="aii-sec aii-light" id="roadmap" aria-labelledby="aii-s9-title">
            <div className="aii-wrap aii-wrap-narrow">
              <Reveal className="aii-sec-head">
                <Eyebrow>10 · Research roadmap</Eyebrow>
                <h2 id="aii-s9-title">
                  What is done, <em>and what is next.</em>
                </h2>
                <p className="aii-lede">Statuses are kept honest: nothing is marked under review until a reviewer has it, and nothing is marked published until it is on this page.</p>
              </Reveal>
              <ResearchTimeline />
              <ValidationRoadmap />
            </div>
          </section>

          <section className="aii-sec aii-light2" id="about-research" aria-labelledby="aii-about-title">
            <div className="aii-wrap">
              <AboutResearch />
            </div>
          </section>

          <section className="aii-sec aii-light aii-collab-sec" id="collaborate" aria-labelledby="aii-collab-title">
            <div className="aii-wrap">
              <Collaborate />
            </div>
          </section>

          <section className="aii-sec aii-dark aii-follow-sec" id="follow" aria-labelledby="aii-follow-title">
            <div className="aii-wrap aii-wrap-narrow">
              <FollowCTA />
            </div>
          </section>

          <section className="aii-sec aii-light aii-sources-sec" id="sources" aria-labelledby="aii-sources-title">
            <div className="aii-wrap">
              <Eyebrow>Sources</Eyebrow>
              <h2 id="aii-sources-title">Every source cited on this page</h2>
              <p className="aii-lede">
                Grouped by what kind of evidence each one is. Company publications remain company claims even when they report measurements.
              </p>
              <SourceList />
            </div>
          </section>
        </main>
      </div>
      <Footer />
    </>
  );
}
