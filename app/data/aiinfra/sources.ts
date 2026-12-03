/**
 * Sources cited on /AIinfra.
 *
 * Rule: a source goes in this list only if its page was opened and read while
 * preparing the research. `kind` says what sort of evidence the page is, not
 * whether we agree with it. Company publications stay company claims even when
 * they report measurements.
 */

export type SourceKind =
  | "government"
  | "regulatory-report"
  | "company"
  | "company-research"
  | "independent-research"
  | "preprint"
  | "press"
  | "analysis";

export interface Source {
  id: string;
  title: string;
  publisher: string;
  /** ISO date or partial date as shown by the page. "n.d." when the page shows none. */
  date: string;
  url: string;
  kind: SourceKind;
}

export const SOURCE_KIND_LABEL: Record<SourceKind, string> = {
  government: "Government report",
  "regulatory-report": "Press report of a regulatory action",
  company: "Company publication",
  "company-research": "Company research paper",
  "independent-research": "Independent research",
  preprint: "Preprint, not peer reviewed",
  press: "Press report",
  analysis: "Independent analysis",
};

export const SOURCES: Source[] = [
  {
    id: "google-suncatcher-paper",
    title: "Towards a future space-based, highly scalable AI infrastructure system design (arXiv 2511.19468)",
    publisher: "Google",
    date: "2025-11",
    url: "https://arxiv.org/pdf/2511.19468",
    kind: "company-research",
  },
  {
    id: "google-prototype-blog",
    title: "Project Suncatcher prototype",
    publisher: "Google",
    date: "2026-10",
    url: "https://blog.google/innovation-and-ai/models-and-research/google-research/project-suncatcher-prototype/",
    kind: "company",
  },
  {
    id: "techcrunch-suncatcher",
    title: "Google's first data center satellite is online",
    publisher: "TechCrunch",
    date: "2026-10-30",
    url: "https://techcrunch.com/2026/10/30/googles-first-data-center-satellite-is-online-and-writing-poetry/",
    kind: "press",
  },
  {
    id: "google-blue-origin",
    title: "Blue Origin partnership for Project Suncatcher",
    publisher: "Google",
    date: "2026-11-19",
    url: "https://blog.google/innovation-and-ai/models-and-research/google-research/blue-origin-project-suncatcher-partnership/",
    kind: "company",
  },
  {
    id: "sattoday-starmind",
    title: "FCC approves SpaceX's 1 million satellite orbital data center constellation",
    publisher: "Via Satellite / Satellite Today",
    date: "2026-11-25",
    url: "https://www.satellitetoday.com/connectivity/2026/11/25/fcc-approves-spacexs-1-million-satellite-orbital-data-center-constellation/",
    kind: "regulatory-report",
  },
  {
    id: "teslanorth-gen3",
    title: "Starlink Gen3 satellites will deliver 10 Tbps each, Musk says",
    publisher: "Tesla North",
    date: "2026-09-20",
    url: "https://teslanorth.com/2026/09/20/starlink-gen3-satellites-will-deliver-10-tbps-each-musk-says/",
    kind: "press",
  },
  {
    id: "pulse2-starcloud",
    title: "Starcloud raises $250 million at $2.3 billion valuation",
    publisher: "Pulse 2.0",
    date: "2026-08-21",
    url: "https://pulse2.com/starcloud-raises-250-million-at-2-3-billion-valuation-to-build-20-gigawatt-orbital-ai-data-center-network/",
    kind: "press",
  },
  {
    id: "spacenews-starcloud-lasers",
    title: "Starcloud orders Starlink lasers for orbital data center network (SpaceNews, republished)",
    publisher: "Space Launch Schedule",
    date: "2026-05-26",
    url: "https://www.spacelaunchschedule.com/space-news/starcloud-orders-starlink-lasers-for-orbital-data-center-network/",
    kind: "press",
  },
  {
    id: "starcloud-whitepaper",
    title: "Why we should train AI in space (white paper v1.03)",
    publisher: "Lumen Orbit, now Starcloud",
    date: "2024-09",
    url: "https://starcloudinc.github.io/wp.pdf",
    kind: "company",
  },
  {
    id: "register-sunrise",
    title: "Blue Origin applies to launch 51,000 datacenter satellites",
    publisher: "The Register",
    date: "2026-03-20",
    url: "https://www.theregister.com/2026/03/20/blue_origin_project_sunrise_orbital_datacenter/",
    kind: "press",
  },
  {
    id: "pulse-nasa-sunrise",
    title: "NASA raises safety objections to Project Sunrise",
    publisher: "Pulse",
    date: "2026-05-06",
    url: "https://www.pulse.bot/spacetech/news/nasa-raises-safety-objections-to-blue-origins-51600satellite-project-sunrise-leo-constellation-001a8263-3150-43fb-b220-b4e133467365/",
    kind: "press",
  },
  {
    id: "newspace-projects",
    title: "Active orbital data center projects and the emerging space computing industry",
    publisher: "New Space Economy",
    date: "2026-11-28",
    url: "https://newspaceeconomy.ca/2026/11/28/active-orbital-data-center-projects-and-the-emerging-space-computing-industry",
    kind: "analysis",
  },
  {
    id: "tbird",
    title: "TBIRD: 200 Gbps CubeSat laser downlink results",
    publisher: "MIT Lincoln Laboratory, NASA (NTRS)",
    date: "2023",
    url: "https://ntrs.nasa.gov/api/citations/20230007959/downloads/TBIRD-smallsat-2023.pdf",
    kind: "government",
  },
  {
    id: "diloco",
    title: "Communication-Efficient Language Model Training Scales Reliably and Robustly: Scaling Laws for DiLoCo",
    publisher: "Google Research and Google DeepMind (arXiv 2503.09799)",
    date: "2025-03-12",
    url: "https://arxiv.org/html/2503.09799v1",
    kind: "company-research",
  },
  {
    id: "gao",
    title: "Science & Tech Spotlight: Data Centers in Space (GAO-26-109012)",
    publisher: "US Government Accountability Office",
    date: "2026-04-28",
    url: "https://www.gao.gov/products/gao-26-109012",
    kind: "government",
  },
  {
    id: "bcg",
    title: "Space-based data centers: cost outlook",
    publisher: "BCG",
    date: "2026",
    url: "https://web-assets.bcg.com/pdf-src/prod-live/space-based-data-centers-cost-outlook.pdf",
    kind: "analysis",
  },
  {
    id: "bain",
    title: "Orbital data centers: beyond the grid",
    publisher: "Bain & Company",
    date: "n.d.",
    url: "https://www.bain.com/insights/orbital-data-centers-beyond-the-grid",
    kind: "analysis",
  },
  {
    id: "forethought",
    title: "Will we really put data centers in space?",
    publisher: "Forethought",
    date: "n.d.",
    url: "https://www.forethought.org/research/will-we-really-put-data-centers-in-space",
    kind: "analysis",
  },
  {
    id: "icef",
    title: "Space-Based Data Centers Roadmap: The Case for Caution (working paper)",
    publisher: "ICEF",
    date: "2026-11",
    url: "https://icef.go.jp/wp-content/themes/icef_new/pdf/roadmap/2026/ICEF%20Space-Based%20Data%20Centers%20Roadmap%20Nov%202026.pdf",
    kind: "analysis",
  },
  {
    id: "saarland",
    title: "Dirty Bits in Low-Earth Orbit: The Carbon Footprint of Launching Computers (arXiv 2508.06250)",
    publisher: "Saarland University and Inria",
    date: "2025",
    url: "https://arxiv.org/pdf/2508.06250",
    kind: "independent-research",
  },
  {
    id: "indiana",
    title: "Orbital AI Computing: Carbon Tradeoffs Across Satellite Scale (arXiv 2608.14557)",
    publisher: "Indiana University",
    date: "2026",
    url: "https://arxiv.org/pdf/2608.14557",
    kind: "independent-research",
  },
  {
    id: "researchsquare",
    title: "Orbital vs. Terrestrial AI Computing: Lifecycle Carbon Break-Even Analysis",
    publisher: "Research Square",
    date: "2026",
    url: "https://www.researchsquare.com/article/rs-11815555/v1",
    kind: "preprint",
  },
  {
    id: "iea",
    title: "Data centre electricity use surged in 2025",
    publisher: "International Energy Agency",
    date: "2026",
    url: "https://iea.org/news/data-centre-electricity-use-surged-in-2025-even-with-tightening-bottlenecks-driving-a-scramble-for-solutions",
    kind: "analysis",
  },
  {
    id: "allianz",
    title: "The energy cost of the US AI boom",
    publisher: "Allianz Research",
    date: "2026-05-12",
    url: "https://www.allianz.com/en/economic_research/insights/publications/specials_fmo/260512-energy-US-ai.html",
    kind: "analysis",
  },
  {
    id: "utilitydive",
    title: "The data center boom continues apace, but projects face mounting obstacles",
    publisher: "Utility Dive",
    date: "2026-09-29",
    url: "https://www.utilitydive.com/news/the-data-center-boom-continues-apace-but-projects-face-mounting-obstacles/830496/",
    kind: "press",
  },
  {
    id: "itif",
    title: "The data center water problem is soluble",
    publisher: "ITIF",
    date: "2026-07-06",
    url: "https://itif.org/publications/2026/07/06/the-data-center-water-problem-is-soluble/",
    kind: "analysis",
  },
  {
    id: "tomshw",
    title: "A deeper look at the tightened chipmaking supply chain",
    publisher: "Tom's Hardware",
    date: "2026-01-02",
    url: "https://www.tomshardware.com/tech-industry/a-deeper-look-at-the-tightened-chipmaking-supply-chain-and-where-it-may-be-headed-in-2026-nobodys-scaling-up-says-analyst-as-industry-remains-conservative-on-capacity",
    kind: "press",
  },
  {
    id: "nvidia-kyber-release",
    title: "NVIDIA Launches Vera Rubin NVL72 Space Computing Platform in Partnership With SpaceX",
    publisher: "NVIDIA",
    date: "2026-12-01",
    url: "https://nvidianews.nvidia.com/news/nvidia-launches-vera-rubin-nvl72-space-computing-platform-in-partnership-with-spacex",
    kind: "company",
  },
  {
    id: "nvidia-kyber-blog",
    title: "NVIDIA Space Computing Platform Expands Computing in Orbit and Accelerates Geospatial Agents",
    publisher: "NVIDIA Technical Blog",
    date: "2026-12-01",
    url: "https://developer.nvidia.com/blog/nvidia-space-computing-platform-expands-computing-in-orbit-and-accelerates-geospatial-agents/",
    kind: "company",
  },
  {
    id: "spacecom-kyber",
    title: "The heart of Starmind: NVIDIA announces new computing platform for SpaceX AI satellites",
    publisher: "Space.com",
    date: "2026-12-01",
    url: "https://www.space.com/space-exploration/satellites/the-heart-of-starmind-nvidia-announces-new-computing-platform-for-spacex-ai-satellites",
    kind: "press",
  },
  {
    id: "bloomberg-dominion",
    title: "Data Centers Face Seven-Year Wait for Dominion Power Hookups",
    publisher: "Bloomberg",
    date: "2024-08-29",
    url: "https://www.bloomberg.com/news/articles/2024-08-29/data-centers-face-seven-year-wait-for-power-hookups-in-virginia",
    kind: "press",
  },
  {
    id: "fortune-depreciation",
    title: "Hyperscalers are spending billions on hardware that's worthless in 3 years",
    publisher: "Fortune",
    date: "2026-04-15",
    url: "https://fortune.com/2026/04/15/data-centers-hyperscalers-spending-billions-on-hardware-thats-worthless-in-3-years/",
    kind: "press",
  },
];

const BY_ID = new Map(SOURCES.map((s) => [s.id, s]));

export function getSource(id: string): Source {
  const s = BY_ID.get(id);
  if (!s) throw new Error(`Unknown source id: ${id}`);
  return s;
}
