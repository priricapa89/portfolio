export interface GalleryEvent {
  to: string;
  year: string;
  gradient: string;
  image: string;
  /** Describes the photo for people who cannot see it. Required with an image. */
  imageAlt: string;
  label: string;
  title: string;
  sub: string;
  count: string;
}

/** Set to true to bring back the photo diary at /gallery and the links to it. */
export const GALLERY_VISIBLE: boolean = false;

export const galleryEvents: GalleryEvent[] = [
  {
    to: "/gallery",
    year: "2026",
    gradient: "linear-gradient(135deg,#dcae86,#c68f71,#9c5b4e)",
    image: "/IIA-04-15-2025-V2.JPG",
    imageAlt: "Pricilla seated on a stage in front of an Imagination in Action sign",
    label: "2026 · Cambridge, MA",
    title: "MIT Imagination in Action",
    sub: "Leading in an Intelligent World",
    count: "Forbes · MIT · Akamai",
  },
  {
    to: "/gallery#wef2025",
    year: "2025",
    gradient: "linear-gradient(135deg,#211e1c,#3c2c26)",
    image: "/WEF-01-01-2025-Profilepic.JPG",
    imageAlt: "Pricilla in front of an Architects of the Global Future backdrop in Davos",
    label: "Jan 2025 · Davos, Switzerland",
    title: "World Economic Forum: Davos 2025",
    sub: "WSJ House · MIT House · AI House · Saudi House · Imperial College AI Dinner",
    count: "January 2025",
  },
  {
    to: "/gallery#tedxboston2025",
    year: "2025",
    gradient: "linear-gradient(135deg,#a8624f,#c68f71)",
    image: "/TEDxBoston 11-16-2025.JPG",
    imageAlt: "Pricilla smiling beside a large handmade globe",
    label: "2025 · Boston, MA",
    title: "TEDxBoston: Planet Action",
    sub: "MIT CSAIL · MIT Museum · New England Aquarium",
    count: "3-day event",
  },
  {
    to: "/gallery#dassault2025",
    year: "2025",
    gradient: "linear-gradient(135deg,#9c5b4e,#dcae86)",
    image: "",
    imageAlt: "",
    label: "2025 · Boston, MA",
    title: "Dassault Systèmes Science Week",
    sub: "AI, digital twins, human longevity",
    count: "October 2025",
  },
  {
    to: "/gallery#tedxmit2024",
    year: "2024",
    gradient: "linear-gradient(135deg,#c68f71,#dcae86)",
    image: "",
    imageAlt: "",
    label: "2024 · Cambridge, MA",
    title: "TEDxMIT · MIT Sloan",
    sub: "Quantum vs. supercomputing · Google Willow",
    count: "MIT Sloan School of Management",
  },
];
