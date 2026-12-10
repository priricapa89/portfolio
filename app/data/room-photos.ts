import type { Pair } from "~/data/legal";
import { LINKEDIN_PROFILE, POSTS } from "~/data/posts";

/**
 * Three photos for "More from the room" on the home page.
 * Every picture needs alt text in both languages. Captions use only what is visible in the photo.
 */
export interface RoomPhoto {
  src: string;
  alt: Pair;
  title: string;
  place?: string;
  /** CSS object-position, so a crop keeps her in frame. */
  pos?: string;
  /** Her LinkedIn post for this photo, or her profile when no post matches. */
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
    href: POSTS.mitFutureFest,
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
    href: POSTS.tedxWhoop,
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
    href: LINKEDIN_PROFILE,
    profile: true,
  },
];
