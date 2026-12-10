import { PhotoReel, type ReelShot } from "~/components/ui/PhotoReel/PhotoReel";
import "./CCBReel.css";

// Photos from the events, crowd first. The alt text says only what the photo shows and names no one.
const SHOTS: ReelShot[] = [
  {
    src: "/events/ccb-room-group.webp",
    alt: "A large group of attendees standing in rows in a bookstore event room, most wearing orange lanyards, looking at the camera",
    pos: "50% 55%",
    lift: 0,
    float: 7.4,
    delay: -1,
    turn: -3,
    ratio: "16 / 9",
  },
  {
    src: "/events/ccb-room-applause.webp",
    alt: "A packed room of seated attendees, several of them clapping",
    pos: "50% 45%",
    lift: 30,
    float: 8.6,
    delay: -4,
    turn: 3,
    ratio: "3 / 2",
  },
  {
    src: "/events/ccb-workshop-audience.webp",
    alt: "A seated audience at a Claude Community workshop, with a slide about who is in the room on the screen at the front",
    pos: "50% 35%",
    lift: -8,
    float: 6.8,
    delay: -2.5,
    turn: -4,
  },
  {
    src: "/events/ccb-workshop-stage.webp",
    alt: "A speaker at the front of a bookstore event room, next to a screen that shows a Boston title slide",
    pos: "45% 40%",
    lift: 22,
    float: 9.2,
    delay: -6,
    turn: 4,
  },
];

/** The moving photos at the top of the Claude Community Boston page. */
export function CCBReel() {
  return (
    <PhotoReel
      shots={SHOTS}
      label="Photos from Claude Community Boston events"
    />
  );
}
