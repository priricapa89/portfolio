import type { GalleryFullEvent, EventNavItem } from "./types";

// Only add a photo here once you have the picture, the right to publish it,
// and the agreement of anyone recognisable or quoted in it.
export const EVENTS: GalleryFullEvent[] = [
  {
    id: "wef2025",
    date: "January 2025 · Davos, Switzerland",
    title: "World Economic Forum: Davos 2025",
    desc: "Five days at the crossroads of global capital, technology, and policy. I moved between the houses, each with its own distinct energy: the WSJ's calculated optimism, MIT's intellectual density, the AI House's excitement, the Saudi House and CNBC's media pulse.",
    photos: [
      {
        imgSrc: "/davos.jpg",
        imgAlt: "Pricilla Ricapa smiling in front of a dark backdrop that reads Architects of the Global Future, Davos 2025",
        label: "Davos 2025",
        cap: "Davos, January 2025",
        ctx: "In front of the Architects of the Global Future backdrop.",
      },
    ],
  },
  {
    id: "tedxboston2025",
    date: "2025 · Boston, MA",
    title: "TEDxBoston: Planet Action",
    desc: "Three days spanning MIT CSAIL, the MIT Museum, and the New England Aquarium. Planet Action brought together scientists, technologists, and policymakers working on climate, biodiversity, and the role of AI in Earth systems. I attended as a participant.",
  },
  {
    id: "dassault2025",
    date: "2025 · Boston, MA",
    title: "Dassault Systèmes Science Week",
    desc: "A week at the intersection of AI, digital twins, and human longevity, hosted by Dassault Systèmes. The central thesis: virtual human models combined with AI could transform medicine. I was there for the conversations on the business, capital, and ethical implications of that claim.",
  },
  {
    id: "harvardq2026",
    date: "2025 · Cambridge, MA",
    title: "Quantum & AI Impact Series",
    desc: "A day inside the quantum research conversation, with panels featuring Qblox, QuEra Computing, and IBM Quantum. The central question: are we at the quantum ENIAC moment? The researchers in the room were cautious. The investors were not. That tension is the most interesting signal to track right now.",
  },
  {
    id: "tedxmit2024",
    date: "2024 · Cambridge, MA",
    title: "TEDxMIT · MIT Sloan School of Management",
    desc: "The event that coincided with Google's announcement of the Willow quantum chip. The talks covered AI autonomy and human collaboration. Being in that room, with people who could decode what Willow meant, was the kind of signal I try to translate into language everyone else can act on.",
  },
  {
    id: "mitai2023",
    date: "2023 · Cambridge, MA",
    title: "MIT Generative AI Week: Imagination in Action",
    desc: "The week that crystallized the shift. Researchers, founders and investors in the same rooms, debating the same question: what happens when intelligence scales? I left with more questions than answers, which felt right.",
  },
];

export const EVENT_NAV: EventNavItem[] = [
  { id: "wef2025", label: "WEF Davos 2025", color: "#e2c3af" },
  { id: "tedxboston2025", label: "TEDxBoston 2025", color: "#a8624f" },
  { id: "dassault2025", label: "Dassault 2025", color: "#9c5b4e" },
  { id: "harvardq2026", label: "Quantum & AI 2025", color: "#dcae86" },
  { id: "tedxmit2024", label: "TEDxMIT 2024", color: "#c68f71" },
  { id: "mitai2023", label: "MIT AI Week 2023", color: "#c68f71" },
];
