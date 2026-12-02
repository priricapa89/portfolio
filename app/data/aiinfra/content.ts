/**
 * Editorial content for /AIinfra, kept apart from components so it can be
 * revised without touching layout code. Every factual sentence carries source
 * ids from ./sources.ts. Labels follow ./claims.ts (VF, CC, IA, H).
 *
 * Disclosure rules (do not relax without Pricilla's approval):
 * no pointing, acquisition or tracking method; no terminal prices; no market
 * scenarios or funding plans; no private conversations or contact names;
 * no non-public Lumentum information; no unverified claim presented as a finding.
 */
import type { Evidence } from "./claims";

export const STATUS_LINE =
  "Independent research initiative in development. No orbital hardware prototype exists.";

export const CONCEPT_CAPTION =
  "Conceptual illustration. No such system has been built or tested.";

export const VIZ_CAPTION =
  "Conceptual scientific visualization. Not a depiction of an operating orbital interconnect.";

/* ── Section 01: the layers ─────────────────────────────────────────── */

export interface Layer {
  id: string;
  n: string;
  name: string;
  role: string;
  constraint: string;
  fact?: { text: string; evidence: Evidence; sources: string[] };
  economics: string;
}

export const LAYERS: Layer[] = [
  {
    id: "energy",
    n: "01",
    name: "Energy generation",
    role: "Every model runs on electricity. Generation and transmission set where compute can be built and how fast.",
    constraint: "New generation and grid connections take years; demand moves in months.",
    fact: {
      text: "Data centre electricity demand rose 17% in 2025, against 3% for global electricity demand.",
      evidence: "IA",
      sources: ["iea"],
    },
    economics: "Power is becoming a gating input, so its price and its timing both enter the cost of compute.",
  },
  {
    id: "datacenter",
    n: "02",
    name: "Data center infrastructure",
    role: "Buildings, power distribution, backup and network that turn electricity into usable compute capacity.",
    constraint: "A building can go up in under two years. Its grid connection may take much longer.",
    fact: {
      text: "Grid connections can take up to seven years in congested markets such as Northern Virginia.",
      evidence: "IA",
      sources: ["allianz"],
    },
    economics: "A delayed connection is idle capital. Time to power is a cost, even when it does not appear on an invoice.",
  },
  {
    id: "semis",
    n: "03",
    name: "Semiconductors and GPUs",
    role: "Accelerators and the memory beside them do the computing. They are the most expensive part of a cluster.",
    constraint: "Memory and advanced packaging capacity grow slowly because suppliers fear stranded capacity.",
    fact: {
      text: "A gigabyte of high-bandwidth memory takes three to four times as many wafers as standard DRAM, according to a Bernstein analyst.",
      evidence: "IA",
      sources: ["tomshw"],
    },
    economics: "Chips cost the same wherever they run. Moving compute elsewhere does not move this constraint.",
  },
  {
    id: "optical",
    n: "04",
    name: "Optical networking and photonics",
    role: "Light carries data between chips, racks, buildings and, potentially, satellites. Training at scale depends on it.",
    constraint: "Bandwidth between machines, not inside them, limits how large one training job can grow.",
    fact: {
      text: "A 6U CubeSat with commercial coherent transceivers delivered 200 Gbps to a ground station.",
      evidence: "VF",
      sources: ["tbird"],
    },
    economics: "When links are slow, the most expensive asset, the accelerator, waits. Link speed shows up as utilization.",
  },
  {
    id: "cooling",
    n: "05",
    name: "Cooling and thermal management",
    role: "Nearly every watt a chip consumes leaves as heat that must be carried away.",
    constraint: "Denser racks push cooling from air to liquid; water use is a local issue in dry regions.",
    fact: {
      text: "Direct cooling water at US data centers was under 1% of US consumptive water use in 2023; the constraint is local.",
      evidence: "IA",
      sources: ["itif"],
    },
    economics: "Cooling choices trade water against energy, and both against siting options.",
  },
  {
    id: "architecture",
    n: "06",
    name: "Computing architectures",
    role: "How work is split across chips decides how much they must talk to each other.",
    constraint: "Synchronous training needs fast, frequent exchange; inference can often run on one machine.",
    fact: {
      text: "A low-communication training method reduced total communication by more than 100 times at 4B and 10B parameters.",
      evidence: "CC",
      sources: ["diloco"],
    },
    economics: "Software can substitute for bandwidth. That changes what infrastructure is worth building.",
  },
  {
    id: "capital",
    n: "07",
    name: "Capital allocation and investment",
    role: "Every layer above is financed. Who pays, at what cost of capital and over what lifetime, decides what gets built.",
    constraint: "Assets with long lives (grids) finance assets with short lives (chips), and forecasts are uncertain.",
    fact: {
      text: "Goldman Sachs estimated that only 50% to 60% of planned data center capacity would come online as expected over two years.",
      evidence: "IA",
      sources: ["utilitydive"],
    },
    economics: "This is where the physical system and the economics of AI meet: the return on compute depends on every layer arriving on time.",
  },
];

/* ── Section 02: Earth to orbit ─────────────────────────────────────── */

export interface Factor {
  name: string;
  text: string;
  status: string;
  evidence: Evidence;
  sources: string[];
}

export const GROUND_CONSTRAINTS: Factor[] = [
  {
    name: "Grid connection delays",
    text: "Up to seven years in congested markets. US interconnection requests exceed installed generating capacity.",
    status: "Documented",
    evidence: "IA",
    sources: ["allianz"],
  },
  {
    name: "Energy availability",
    text: "The grid can connect about 10 GW of new data center demand a year, near the US record, per BloombergNEF.",
    status: "Documented",
    evidence: "IA",
    sources: ["utilitydive"],
  },
  {
    name: "Land and permitting",
    text: "A May 2026 poll found 71% of Americans would oppose a nearby data center; at least 20 projects were stopped by local opposition in one quarter.",
    status: "Documented",
    evidence: "IA",
    sources: ["utilitydive"],
  },
  {
    name: "Cooling",
    text: "Water is a local constraint in arid regions rather than a national one.",
    status: "Documented",
    evidence: "IA",
    sources: ["itif"],
  },
  {
    name: "Power infrastructure",
    text: "Customers wait two to three years for standard power transformers; gas turbine backlogs run into the early 2030s.",
    status: "Documented",
    evidence: "IA",
    sources: ["utilitydive"],
  },
  {
    name: "Semiconductor supply",
    text: "Memory makers report supplying about half to two thirds of key customers' expected demand.",
    status: "Documented",
    evidence: "CC",
    sources: ["tomshw"],
  },
];

export const ORBITAL_FACTORS: Factor[] = [
  {
    name: "Solar power",
    text: "A dawn-dusk orbit gives near-continuous sunlight, up to about 8 times the yearly energy of a mid-latitude panel. Arrays of the size needed have never been assembled in space.",
    status: "Physics established, scale not shown",
    evidence: "IA",
    sources: ["google-suncatcher-paper", "gao"],
  },
  {
    name: "Orbital computing",
    text: "Single satellites have run AI models in orbit at small scale. No cluster of compute satellites has operated.",
    status: "Small-scale demonstrations",
    evidence: "CC",
    sources: ["techcrunch-suncatcher", "pulse2-starcloud"],
  },
  {
    name: "Thermal radiation",
    text: "All heat must leave as infrared radiation. GAO calls it a major engineering challenge, unproven at scale.",
    status: "Not demonstrated at scale",
    evidence: "IA",
    sources: ["gao"],
  },
  {
    name: "Satellite networking",
    text: "Laser links between satellites operate today at constellation distances. Filings describe optical links for compute constellations.",
    status: "Operating for communications",
    evidence: "CC",
    sources: ["sattoday-starmind", "register-sunrise"],
  },
  {
    name: "Optical interconnects",
    text: "A 1.6 Tbps link has run on a bench. No terabit link between free-flying satellites has been demonstrated.",
    status: "Laboratory only",
    evidence: "CC",
    sources: ["google-suncatcher-paper"],
  },
  {
    name: "Launch economics",
    text: "Independent estimates put competitiveness near $50 to $100 per kg; today's prices are several times to tens of times higher, depending on definition.",
    status: "Depends on future launch costs",
    evidence: "IA",
    sources: ["bain", "forethought", "bcg"],
  },
  {
    name: "Reliability and maintenance",
    text: "In-orbit servicing is immature; failed chips cannot be swapped, so spares must fly from the start.",
    status: "Unsolved",
    evidence: "IA",
    sources: ["bcg", "gao", "forethought"],
  },
];

/* ── Section 03: research questions ─────────────────────────────────── */

export const CENTRAL_QUESTION =
  "When does orbital training, rather than just orbital inference, become economically and technically viable, and what would the infrastructure require?";

export const RESEARCH_QUESTIONS = [
  {
    n: "01",
    title: "Economics",
    question:
      "When does orbital computing become economically competitive, particularly when terrestrial grid connection delays are included?",
  },
  {
    n: "02",
    title: "Computing architecture",
    question:
      "Which workloads can realistically operate in orbit? What are the implications for training, inference and distributed computing?",
  },
  {
    n: "03",
    title: "Optical interconnects",
    question:
      "What would neighboring satellites require to communicate efficiently? Which bandwidth, distance and topology requirements matter?",
  },
  {
    n: "04",
    title: "Environmental economics",
    question:
      "Does orbital computing reduce environmental impact, or does it relocate the burden from local communities to the global environment?",
  },
];

/* ── Section 04: white paper overview ───────────────────────────────── */

export const WHITE_PAPER = {
  title: "Orbital AI Infrastructure: The Economics and Engineering of Computing Beyond Earth",
  subtitle:
    "An investigation into the economic viability of orbital computing, distributed AI workloads, and the optical infrastructure connecting future compute systems.",
  author: "Pricilla Ricapa",
  status: "Working draft. Not yet published.",
  version: "Draft of October 19, 2026. Public overview updated December 2, 2026.",
  review: "Technical review has not started. Findings marked preliminary may change.",
  abstract:
    "Orbital data centers can already run small AI workloads inside a single satellite. Training a model across many satellites is a different problem: the satellites must exchange data far faster than any link flying today between free-flying spacecraft. This research asks whether that exchange is feasible, what it would cost, which workloads would ever need it, and whether moving compute to orbit reduces environmental impact or relocates it. It combines published engineering results, independent economic assessments and first-principles estimates, and labels each claim by the kind of evidence behind it.",
  thesis:
    "The link between neighboring satellites is the least demonstrated layer of orbital AI infrastructure. Whether it matters depends on one open question: whether anyone will train models across satellites rather than only serve them from single satellites.",
};

export interface Finding {
  text: string;
  evidence: Evidence;
  preliminary?: boolean;
  sources: string[];
}

export const KEY_FINDINGS: Finding[] = [
  {
    text: "Short range changes the physics of a laser link. With 10 cm optics at 1550 nm, a receiver 1 km away collects most of the light; at 2,000 km it collects roughly one hundred-thousandth of it.",
    evidence: "VF",
    preliminary: true,
    sources: ["google-suncatcher-paper"],
  },
  {
    text: "Inference can live inside one satellite. Training across satellites is what would require fast links between them, and no public source shows it has been done.",
    evidence: "H",
    sources: ["bain", "techcrunch-suncatcher"],
  },
  {
    text: "Required link speed for synchronous training grows with the number of satellites in the cluster. The full derivation will be published after technical review.",
    evidence: "H",
    preliminary: true,
    sources: ["google-suncatcher-paper"],
  },
  {
    text: "Low-communication training could cut the bandwidth need by about two orders of magnitude, if results at 4B to 10B parameters hold at frontier scale.",
    evidence: "CC",
    sources: ["diloco"],
  },
  {
    text: "Independent assessments find orbital compute costs more than ground compute today and disagree by decades on when that could change.",
    evidence: "IA",
    sources: ["bcg", "bain", "forethought", "icef"],
  },
  {
    text: "The lifecycle studies read report higher carbon intensity in orbit than on the ground, under their assumptions.",
    evidence: "IA",
    sources: ["saarland", "indiana"],
  },
];

export const LIMITATIONS = [
  "The author is an economist and strategist, not an optical or aerospace engineer. Engineering estimates are first-principles approximations awaiting review.",
  "The interconnect derivation and the link-budget model have been checked by independent calculation, not yet by an outside specialist.",
  "Regulatory details come from press reports of FCC filings; the dockets themselves have not yet been read.",
  "Most results about orbital hardware are reported by the companies involved and have not been replicated.",
  "Lifecycle data for orbital systems is scarce; atmospheric effects of launch and re-entry are not yet quantified in the studies read.",
];

/* ── Section 07: economics ──────────────────────────────────────────── */

export const COST_VIEWS = [
  {
    who: "BCG",
    view: "Orbital data centers carry a 2.5 to 3 times cost premium today; parity is unlikely this decade in its base case.",
    sources: ["bcg"],
  },
  {
    who: "Bain",
    view: "About 50% more per kW than a comparable ground facility today; competitiveness likely needs launch near $50 to $100 per kg.",
    sources: ["bain"],
  },
  {
    who: "Forethought",
    view: "Rough parity near $100 per kg and savings near $50 per kg, possibly within years if Starship development stays on track. The authors call the estimate provisional.",
    sources: ["forethought"],
  },
  {
    who: "Google",
    view: "Launch stops being the limiting cost near $200 per kg, which its learning-rate projection reaches around 2035.",
    sources: ["google-suncatcher-paper"],
  },
  {
    who: "ICEF",
    view: "At historical learning rates, launch reaches about $300 per kg by 2040; $200 per kg would take about four decades.",
    sources: ["icef"],
  },
];

export const ECON_FACTORS = [
  { name: "Terrestrial data center costs", note: "The baseline orbit must beat, including power and cooling." },
  { name: "Grid connection delays", note: "Years of waiting that ground cost models rarely price." },
  { name: "Launch costs", note: "The dominant uncertainty; estimates of today's price differ by definition." },
  { name: "Satellite mass", note: "Mass per kilowatt sets how much launch each unit of compute needs." },
  { name: "Thermal management", note: "Radiator area and mass grow with power." },
  { name: "Reliability", note: "Failed hardware cannot be repaired, so spares fly from the start." },
  { name: "Hardware lifetime", note: "Satellites last years; accelerators depreciate faster." },
  { name: "Cost per usable unit of compute", note: "The comparison that matters, after failures and idle time." },
  { name: "Environmental externalities", note: "Costs that fall on others and are not priced." },
];

export const TIME_MODEL_INPUTS = [
  "Grid connection wait, by market",
  "Cost of capital and accelerator depreciation",
  "Launch price scenarios from published sources",
  "Satellite mass per kilowatt and expected failure rates",
  "Ground cost per MW from published assessments",
];

/* ── Section 08: environment ────────────────────────────────────────── */

export interface ImpactRow {
  impact: string;
  ground: string;
  orbit: string;
  quantified: boolean;
  sources: string[];
}

export const IMPACT_ROWS: ImpactRow[] = [
  {
    impact: "Electricity use",
    ground: "Grid electricity; demand rising fast",
    orbit: "Solar generation in orbit, no grid draw",
    quantified: true,
    sources: ["iea"],
  },
  {
    impact: "Launch emissions",
    ground: "None",
    orbit: "About 34 to 52 kg CO2e per kg of payload depending on vehicle, in one study's estimate",
    quantified: true,
    sources: ["saarland"],
  },
  {
    impact: "Satellite manufacturing",
    ground: "Building and equipment construction",
    orbit: "Spacecraft, arrays, radiators and spares; partly counted in the studies",
    quantified: true,
    sources: ["indiana", "forethought"],
  },
  {
    impact: "Re-entry and atmosphere",
    ground: "None",
    orbit: "Soot, nitrogen oxides and alumina deposited high in the atmosphere",
    quantified: false,
    sources: ["icef", "saarland"],
  },
  {
    impact: "Orbital debris",
    ground: "None",
    orbit: "Collision risk rises with the number of satellites",
    quantified: false,
    sources: ["gao", "icef"],
  },
  {
    impact: "Local land and water",
    ground: "Land, water, noise and electricity bills fall on host communities",
    orbit: "Largely absent locally",
    quantified: true,
    sources: ["itif", "allianz"],
  },
];

export interface IntensityBar {
  label: string;
  study: string;
  value: number;
  sources: string[];
}

/** Lifecycle carbon intensity, gCO2e per kWh, as reported by each study. */
export const INTENSITY: IntensityBar[] = [
  { label: "Ground baseline", study: "Both studies", value: 34, sources: ["saarland", "indiana"] },
  { label: "Orbit, Starship", study: "Saarland and Inria", value: 52.1, sources: ["saarland"] },
  { label: "Orbit, Falcon 9", study: "Saarland and Inria", value: 66.3, sources: ["saarland"] },
  { label: "Orbit, Starship, H100 system", study: "Indiana University", value: 161.9, sources: ["indiana"] },
  { label: "Orbit, Falcon 9, H100 system", study: "Indiana University", value: 197.8, sources: ["indiana"] },
];

/* ── Section 09: roadmap ────────────────────────────────────────────── */

export type MilestoneStatus = "planned" | "in-progress" | "under-review" | "published";

export const MILESTONE_LABEL: Record<MilestoneStatus, string> = {
  planned: "Planned",
  "in-progress": "In progress",
  "under-review": "Under review",
  published: "Published",
};

export const ROADMAP: { title: string; text: string; status: MilestoneStatus }[] = [
  {
    title: "Claims ledger",
    text: "Every orbital compute program, labeled by evidence type and dated. A first preview is on this page and will grow.",
    status: "in-progress",
  },
  {
    title: "Dated competitive landscape",
    text: "Filed, announced and demonstrated capabilities for each program, with sources checked against primary records.",
    status: "in-progress",
  },
  {
    title: "Optical interconnect derivation",
    text: "What links between neighboring satellites would need to carry, with sensitivities. Drafted; held until technical review.",
    status: "in-progress",
  },
  {
    title: "Technical review",
    text: "Review of the derivation and link model by people who build optical and distributed-training systems.",
    status: "planned",
  },
  {
    title: "Grid-wait-adjusted economic model",
    text: "The value of time to first usable megawatt, with every input sourced and every assumption visible.",
    status: "planned",
  },
  {
    title: "Environmental lifecycle assessment",
    text: "Who bears each impact, on the ground and in orbit, including what remains unmeasured.",
    status: "planned",
  },
  {
    title: "Future research updates",
    text: "Dated updates as programs launch, file or publish results.",
    status: "planned",
  },
];
