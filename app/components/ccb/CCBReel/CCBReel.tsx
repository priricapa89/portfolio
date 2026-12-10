import { PhotoReel, type ReelShot } from "~/components/ui/PhotoReel/PhotoReel";
import "./CCBReel.css";

// Photos from the events. The alt text says only what the photo shows.
const SHOTS: ReelShot[] = [
  {
    src: "/events/ccb-workshop-audience.webp",
    alt: "Pricilla standing in front of a seated audience at a Claude Community workshop, with a slide about who is in the room on the screen behind her",
    pos: "50% 35%",
    lift: 0,
    float: 7.4,
    delay: -1,
    turn: -6,
  },
  {
    src: "/events/ccb-workshop-workflow.webp",
    alt: "Pricilla speaking and gesturing beside a screen that shows a workflow slide",
    pos: "55% 30%",
    lift: 34,
    float: 8.6,
    delay: -4,
    turn: 4,
  },
  {
    src: "/events/ccb-workshop-stage.webp",
    alt: "Pricilla smiling as she speaks next to a screen that shows a Boston title slide",
    pos: "45% 40%",
    lift: -10,
    float: 6.8,
    delay: -2.5,
    turn: -3,
  },
  {
    src: "/events/ccb-banner.webp",
    alt: "Pricilla smiling beside a red Claude Community Boston banner in a bookstore",
    pos: "45% 40%",
    lift: 26,
    float: 9.2,
    delay: -6,
    turn: 6,
  },
  {
    src: "/events/ccb-ambassador-kit.webp",
    alt: "Pricilla holding a Claude Community Ambassador welcome box on a sunny rooftop, with a cap, laptops and a notebook on the table",
    pos: "55% 35%",
    lift: 6,
    float: 7.9,
    delay: -3,
    turn: -4,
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
