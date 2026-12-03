/**
 * Industry intelligence for /AIinfra.
 *
 * Review rule: an entry is shown only when `reviewed` is true. New entries,
 * including any drafted with AI help, go in with `reviewed: false` and stay
 * hidden until Pricilla approves them. Nothing here is published automatically.
 *
 * Each entry keeps the evidence label of its sources: an announcement stays a
 * company claim (CC) until something independent shows it.
 */
import type { Evidence, Stage } from "./claims";

export interface IntelEntry {
  id: string;
  date: string;
  dateLabel: string;
  program: string;
  title: string;
  evidence: Evidence;
  stage: Stage;
  summary: string;
  why: string;
  sources: string[];
  reviewed: boolean;
}

/** The featured entry, shown in full. */
export const KYBER = {
  date: "2026-12-01",
  dateLabel: "December 1, 2026",
  program: "NVIDIA Space Computing",
  name: "Kyber Galaxy",
  evidence: "CC" as Evidence,
  stage: "announced" as Stage,
  headline: "NVIDIA announces a rack-scale AI system for orbit, co-designed with SpaceX.",
  summary:
    "NVIDIA announced NVIDIA Space Computing, a full-stack accelerated computing platform for orbital data centers. Its hardware, Kyber Galaxy, is a space-qualified version of the Vera Rubin NVL72 system, co-designed with SpaceX for its Starmind satellites.",
  announced: [
    { k: "Architecture", v: "Vera Rubin NVL72, in a space-qualified design" },
    { k: "Compute", v: "72 Rubin GPUs and 36 Vera CPUs working as one system over NVLink, on a cableless midplane with 18 compute blades" },
    { k: "Size", v: "Targeted at one-third the mass and volume of the ground NVL72. No absolute mass or power figure published" },
    { k: "Power", v: "Solar power from the host satellite. NVIDIA says many customers are looking at dawn-dusk sun-synchronous orbits" },
    { k: "Cooling", v: "Liquid cooling loops from cold plates to deployable radiators, which reject heat as infrared" },
    { k: "Space qualification", v: "Radiation-tolerant components and a watchdog that recovers from single-event upsets. No dose rating or test results published" },
    { k: "Applications", v: "Agentic inference, and processing satellite and Earth-observation data closer to the sensors" },
    { k: "Performance claim", v: "Up to 3.6 exaflops of NVFP4 inference per satellite" },
  ],
  notEstablished:
    "Nothing has flown. There is no availability date, mass, power draw or radiator size, and no published test of the radiation claims. Training models, and links between satellites, are not part of the announcement.",
  why: [
    "The largest AI chip supplier now offers orbit as a product category, with a design co-developed by the operator that holds the largest FCC approval for orbital compute. The question shifts from whether rack-scale compute will be put in orbit to how well it works once it is.",
    "It puts a whole NVLink domain inside one satellite. Workloads that fit in one rack, such as inference and serving, would not need fast links between satellites. That strengthens the single-satellite path.",
    "It leaves the layer this research studies untouched. Training a model across many such satellites would still need links between them far faster than any flown between free-flying spacecraft, and the announcement does not address them.",
  ],
  sources: ["nvidia-kyber-release", "nvidia-kyber-blog", "spacecom-kyber"],
};

export const INTEL: IntelEntry[] = [
  {
    id: "kyber",
    date: "2026-12-01",
    dateLabel: "Dec 1, 2026",
    program: "NVIDIA Space Computing",
    title: "Kyber Galaxy announced: a space-qualified Vera Rubin NVL72, co-designed with SpaceX",
    evidence: "CC",
    stage: "announced",
    summary: "72 GPUs and 36 CPUs as one system inside one satellite. Not flown; no mass, power or date.",
    why: "Strengthens the single-satellite path; says nothing about links between satellites.",
    sources: ["nvidia-kyber-release", "nvidia-kyber-blog"],
    reviewed: true,
  },
  {
    id: "starmind-fcc",
    date: "2026-11-25",
    dateLabel: "Nov 25, 2026",
    program: "SpaceX Starmind",
    title: "FCC approves up to 1,000,000 optically linked satellites for orbital compute",
    evidence: "VF",
    stage: "filed",
    summary: "Altitudes of 500 to 1,002 km, first launch required by Nov 25, 2033.",
    why: "An approval sets the possible scale, not a deployment. Kyber Galaxy is designed for these satellites.",
    sources: ["sattoday-starmind"],
    reviewed: true,
  },
  {
    id: "google-blue-origin",
    date: "2026-11-19",
    dateLabel: "Nov 19, 2026",
    program: "Google Suncatcher",
    title: "Launch of rack-capacity satellites on New Glenn targeted for early 2029",
    evidence: "CC",
    stage: "announced",
    summary: "Google and Blue Origin partner on launch for the next stage of Suncatcher.",
    why: "A second large program planning rack-scale compute per satellite.",
    sources: ["google-blue-origin"],
    reviewed: true,
  },
  {
    id: "google-pair",
    date: "2026-10-30",
    dateLabel: "Oct 30, 2026",
    program: "Google Suncatcher",
    title: "Two satellites with optical links between them planned for 2027",
    evidence: "CC",
    stage: "announced",
    summary: "The first public plan to test links between compute satellites in orbit.",
    why: "The most direct planned test of the layer this research studies.",
    sources: ["techcrunch-suncatcher"],
    reviewed: true,
  },
  {
    id: "google-prototype",
    date: "2026-10-01",
    dateLabel: "Oct 1, 2026",
    program: "Google Suncatcher",
    title: "Prototype satellite launched; runs a Gemma model in orbit",
    evidence: "CC",
    stage: "demonstrated",
    summary: "Four TPUs, one powered at a time for about 20 minutes. Links between satellites not tested.",
    why: "Inference in one satellite, at small scale.",
    sources: ["google-prototype-blog", "techcrunch-suncatcher"],
    reviewed: true,
  },
  {
    id: "starcloud-lasers",
    date: "2026-05-26",
    dateLabel: "May 26, 2026",
    program: "Starcloud",
    title: "Optical terminals ordered from SpaceX",
    evidence: "CC",
    stage: "announced",
    summary: "Quantity and data rate not stated.",
    why: "An operator buying links rather than building them.",
    sources: ["spacenews-starcloud-lasers"],
    reviewed: true,
  },
  {
    id: "sunrise",
    date: "2026-03-19",
    dateLabel: "Mar 19, 2026",
    program: "Blue Origin Project Sunrise",
    title: "FCC application for up to 51,600 satellites with optical links",
    evidence: "CC",
    stage: "filed",
    summary: "Sun-synchronous orbits at 500 to 1,800 km. No power or compute figures reported.",
    why: "A requested scope, not a deployment plan.",
    sources: ["register-sunrise"],
    reviewed: true,
  },
  {
    id: "kepler",
    date: "2026-03",
    dateLabel: "Mar 2026",
    program: "Kepler Communications",
    title: "Distributed computing commissioned across 10 satellites",
    evidence: "CC",
    stage: "demonstrated",
    summary: "40 NVIDIA Jetson Orin modules.",
    why: "The only public example found of compute spread across satellites, at edge scale rather than GPU-cluster scale.",
    sources: ["newspace-projects"],
    reviewed: true,
  },
  {
    id: "starcloud-1",
    date: "2025-11",
    dateLabel: "Nov 2025",
    program: "Starcloud",
    title: "One NVIDIA H100 flown on Starcloud-1",
    evidence: "CC",
    stage: "demonstrated",
    summary: "The company reports inference, a small training run and fine-tuning on flight hardware.",
    why: "First data-center-class GPU in orbit, self-reported.",
    sources: ["pulse2-starcloud", "newspace-projects"],
    reviewed: true,
  },
];

export const PUBLISHED_INTEL = INTEL.filter((e) => e.reviewed);

/* ── Competitive landscape ─────────────────────────────────────────── */

export interface LandscapeRow {
  program: string;
  role: string;
  furthest: string;
  compute: string;
  links: string;
  sources: string[];
}

export const LANDSCAPE: LandscapeRow[] = [
  {
    program: "NVIDIA Space Computing",
    role: "Compute supplier",
    furthest: "Announced, Dec 2026",
    compute: "Rack-scale system per satellite (72 GPUs), not flown",
    links: "Not described",
    sources: ["nvidia-kyber-release"],
  },
  {
    program: "SpaceX Starmind",
    role: "Operator and launch provider",
    furthest: "FCC approval, Nov 2026",
    compute: "175 kW average, up to 250 kW per satellite, as described",
    links: "Optical links in the approval",
    sources: ["sattoday-starmind"],
  },
  {
    program: "Google Suncatcher",
    role: "Operator, prototype built with Planet",
    furthest: "Prototype in orbit, Oct 2026",
    compute: "Four TPUs, one powered at a time",
    links: "Two-satellite test planned for 2027",
    sources: ["techcrunch-suncatcher"],
  },
  {
    program: "Starcloud",
    role: "Operator",
    furthest: "One H100 flown, Nov 2025",
    compute: "Single GPU",
    links: "Terminals ordered from SpaceX",
    sources: ["pulse2-starcloud", "spacenews-starcloud-lasers"],
  },
  {
    program: "Blue Origin Project Sunrise",
    role: "Operator",
    furthest: "FCC application, Mar 2026",
    compute: "No figures reported",
    links: "Optical links in the application",
    sources: ["register-sunrise"],
  },
  {
    program: "Kepler Communications",
    role: "Operator",
    furthest: "Demonstrated, Mar 2026",
    compute: "40 Jetson Orin modules across 10 satellites",
    links: "Edge-class distributed compute",
    sources: ["newspace-projects"],
  },
];

/* ── One satellite or many ─────────────────────────────────────────── */

export interface ArchRow {
  aspect: string;
  single: string;
  distributed: string;
  sources: string[];
}

export const ARCH_COMPARE: ArchRow[] = [
  {
    aspect: "Where the fastest connections are",
    single: "Inside the spacecraft. In Kyber Galaxy, NVLink across a midplane joins all 72 GPUs.",
    distributed: "Between spacecraft, over free-space laser links.",
    sources: ["nvidia-kyber-blog"],
  },
  {
    aspect: "What it suits",
    single: "Inference and serving for models that fit in one system.",
    distributed: "Training, or serving models larger than one satellite can hold.",
    sources: ["bain"],
  },
  {
    aspect: "What has been shown",
    single: "Single accelerators have run models in orbit. A rack-scale version is announced, not flown.",
    distributed: "Edge-class compute across 10 satellites, and 1.6 Tbps on a lab bench. No terabit link between free-flying compute satellites.",
    sources: ["pulse2-starcloud", "techcrunch-suncatcher", "newspace-projects", "google-suncatcher-paper"],
  },
  {
    aspect: "Main engineering constraint",
    single: "Power and heat concentrated in one spacecraft: arrays and radiators grow with the rack.",
    distributed: "Link bandwidth, distance and stability between satellites flying close together.",
    sources: ["gao", "google-suncatcher-paper"],
  },
  {
    aspect: "What could change the picture",
    single: "Measured mass, power and radiator data once a system flies.",
    distributed: "Low-communication training cutting bandwidth needs about a hundredfold, if results at 4B to 10B parameters hold at frontier scale.",
    sources: ["diloco"],
  },
];

export const ARCH_CONCLUSION =
  "Kyber Galaxy is evidence of intent for the single-satellite column: announced, not demonstrated. It is not evidence that the distributed column works. Whether anyone needs the distributed column depends on whether models will be trained in orbit, which is the open question this research tracks.";

/* ── Independent validation ────────────────────────────────────────── */

export type ValidationStatus = "not-started" | "in-progress" | "under-review" | "validated";

export const VALIDATION_LABEL: Record<ValidationStatus, string> = {
  "not-started": "Not started",
  "in-progress": "In progress",
  "under-review": "Under independent review",
  validated: "Validated",
};

/** Never set "validated" unless an outside specialist has actually reviewed and signed off. */
export const VALIDATION: { title: string; scope: string; reviewer: string; status: ValidationStatus }[] = [
  {
    title: "Orbital mechanics",
    scope: "Sun-synchronous inclination, beta angle, eclipse seasons and time in shadow.",
    reviewer: "Orbital mechanics or mission design specialist",
    status: "not-started",
  },
  {
    title: "Optical interconnect model",
    scope: "The beam-spread model and the analysis of what links between satellites must carry.",
    reviewer: "Free-space optical communications engineer",
    status: "not-started",
  },
  {
    title: "Thermal management feasibility",
    scope: "Radiator performance assumptions and rejecting rack-scale heat in orbit.",
    reviewer: "Spacecraft thermal engineer",
    status: "not-started",
  },
  {
    title: "Radiation and hardware reliability",
    scope: "Dose and upset assumptions for commercial accelerators, failure rates and spares.",
    reviewer: "Radiation effects or space hardware reliability specialist",
    status: "not-started",
  },
  {
    title: "Economic model",
    scope: "Inputs, logic and scenarios of the time-to-first-megawatt model.",
    reviewer: "Infrastructure or energy economist",
    status: "not-started",
  },
  {
    title: "Environmental lifecycle assessment",
    scope: "Study boundaries, launch and re-entry effects, and comparison with ground facilities.",
    reviewer: "Lifecycle assessment researcher",
    status: "not-started",
  },
];

/* ── Collaboration ─────────────────────────────────────────────────── */

export const COLLAB_PEOPLE = [
  "Aerospace and spacecraft engineers",
  "Optical networking and photonics specialists",
  "AI infrastructure architects",
  "Distributed computing researchers",
  "Energy economists",
  "Infrastructure investors and venture capitalists",
];

export const COLLAB_AREAS = [
  "Technical research and validation",
  "Orbital computing architectures",
  "Optical interconnect feasibility",
  "Infrastructure economics",
  "Environmental lifecycle assessment",
];
