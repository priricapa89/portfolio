import type { Pair } from "~/data/legal";
import { IG_POSTS, INSTAGRAM_PROFILE } from "~/data/instagram";

/**
 * Extra photos for "More from the room" on the home page.
 * Every picture needs alt text in both languages. Captions use only what is visible in the photo.
 */
export interface RoomPhoto {
  src: string;
  alt: Pair;
  title: string;
  place?: string;
  /** CSS object-position, so a crop keeps her in frame. */
  pos?: string;
  /** Her Instagram post for this photo, or her profile when no post matches. */
  href: string;
  /** True when href is her profile, not a post. */
  profile?: boolean;
}

export const ROOM_PHOTOS: RoomPhoto[] = [
  {
    src: "/events/mit-future-fest.webp",
    alt: [
      "Pricilla smiling in front of an MIT Future Fest backdrop, wearing a festival badge",
      "Pricilla sonriendo frente a un panel de MIT Future Fest, con la credencial del festival",
    ],
    title: "MIT Future Fest",
    place: "Cambridge, MA",
    pos: "60% 30%",
    href: IG_POSTS.mitFutureFest,
  },
  {
    src: "/events/massrobotics.webp",
    alt: [
      "Pricilla seated on a sofa beside a small humanoid robot, under a MassRobotics sign",
      "Pricilla sentada en un sofá junto a un pequeño robot humanoide, bajo el letrero de MassRobotics",
    ],
    title: "MassRobotics",
    place: "Boston, MA",
    pos: "60% 55%",
    href: INSTAGRAM_PROFILE,
    profile: true,
  },
  {
    src: "/events/gai-world.webp",
    alt: [
      "Pricilla wearing a conference badge in front of a GAI World backdrop",
      "Pricilla con la credencial de la conferencia frente a un panel de GAI World",
    ],
    title: "GAI World",
    pos: "50% 45%",
    href: IG_POSTS.gaiWorld,
  },
  {
    src: "/events/nembc-podium.webp",
    alt: [
      "Pricilla speaking at a wooden podium at the New England Mortgage Bankers Conference",
      "Pricilla hablando en un podio de madera en la New England Mortgage Bankers Conference",
    ],
    title: "NEMBC",
    place: "Newport, RI",
    pos: "40% 35%",
    href: IG_POSTS.nembc,
  },
  {
    src: "/events/nembc-stage.webp",
    alt: [
      "Pricilla presenting from a podium on stage at the New England Mortgage Bankers Conference",
      "Pricilla presentando desde un podio en el escenario de la New England Mortgage Bankers Conference",
    ],
    title: "NEMBC",
    place: "Newport, RI",
    pos: "70% 45%",
    href: IG_POSTS.nembc,
  },
  {
    src: "/events/boston-rooftop.webp",
    alt: [
      "Pricilla on a Boston rooftop with the Citgo sign and the city skyline behind her",
      "Pricilla en una azotea de Boston, con el letrero de Citgo y el horizonte de la ciudad detrás",
    ],
    title: "Above Boston",
    place: "Boston, MA",
    pos: "50% 55%",
    href: INSTAGRAM_PROFILE,
    profile: true,
  },
];
