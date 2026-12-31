import { lies, mouthful, myBrother, noAnswer, onlyTheWig, secondChair, theBow, theCall, theFeather, theHand, theScream, together, type Box, type Place } from "./ekeberg";
import { frame } from "./frame";
import type { Plate } from "./ink";
import { paper } from "./paper";
import { box } from "./place";
import type { Lang } from "./said";

export { OVER_LEVEL } from "./turns";

// How the frames stand on the screen (order 147, ADR 0133). Size is time: a picture that fills the screen stops the one who reads, two on one screen
// make him go on. The dark round them is part of the page, and there is more and more of it.

/** One turn of the page: what is painted, on a screen of any size. */
export interface Turn {
  id: string;
  /** Another frame on the same screen: it is painted over a copy of the turn before it. */
  over?: true;
  paint(plate: Plate, lang: Lang): void;
}

const full = (p: Plate): Box => ({ x: 0, y: 0, w: p.w, h: p.h });
/** The two of them, in the first frame and in the sixth. */
function meet(p: Plate): Place {
  if (lies(p)) return { cx: p.w / 2, cy: p.h * 0.42 - (22 * p.h) / 360, u: p.h / 360 };
  return { cx: p.w / 2, cy: p.h / 2, u: Math.min(p.w / 360, p.h / 780) };
}
const M = 12;

/** The second and the third frame, on one screen: the smile, and the same smile gone. */
function two(p: Plate): readonly [Box, Box] {
  const [w, h] = [p.w - 2 * M, p.h - 2 * M];
  if (lies(p)) {
    const a = Math.round((w - 10) * 0.53);
    return [{ x: M, y: M, w: a, h }, { x: M + a + 10, y: M, w: w - 10 - a, h }];
  }
  const a = Math.round((h - 10) * 0.55);
  return [{ x: M, y: M, w, h: a }, { x: M, y: M + a + 10, w, h: h - 10 - a }];
}

export const EKEBERG: readonly Turn[] = [
  { id: "call", paint: (p, lang) => void theCall(p, full(p), lang, false) },
  { id: "answer", paint: (p, lang) => void theCall(p, full(p), lang, true) },
  {
    id: "together",
    paint(p) {
      paper(p, 1, 0);
      frame(p, { x: M, y: M + 2, w: p.w - 2 * M, h: p.h - 2 * M - 4 }, 1, (b) => together(p, b, meet(p)));
    }
  },
  {
    id: "seat",
    paint(p, lang) {
      paper(p, 2, 0.1);
      frame(p, two(p)[0], 2, (b) => secondChair(p, b, lang));
    }
  },
  { id: "wig", over: true, paint: (p, lang) => frame(p, two(p)[1], 3, (b) => onlyTheWig(p, b, lang)) },
  {
    id: "mouthful",
    paint(p, lang) {
      paper(p, 4, 0.25);
      const b = lies(p) ? { x: Math.round(p.w * 0.17), y: M, w: Math.round(p.w * 0.66), h: p.h - 2 * M } : { x: M, y: M, w: p.w - 2 * M, h: Math.round(p.h * 0.79) };
      frame(p, b, 4, (q) => mouthful(p, q, lang));
    }
  },
  {
    id: "hand",
    paint(p) {
      paper(p, 5, 0.5);
      const side = lies(p);
      const w = side ? Math.round(p.h * 0.84) : p.w - 60;
      const h = side ? p.h - 60 : Math.round(Math.min(w * 1.12, p.h * 0.6));
      const b = { x: Math.round((p.w - w) / 2) + (side ? 0 : 4), y: Math.round((p.h - h) / 2) - (side ? 6 : 30), w, h };
      // The one time a picture does not keep within its border.
      frame(p, b, 5, (q) => theHand(p, q, box(0, b.y + 20, b.x + b.w - 20, p.h)));
    }
  },
  {
    id: "stillness",
    paint(p, lang) {
      paper(p, 6, 0.75);
      const at = meet(p);
      const b = lies(p) ? { x: at.cx - 215 * at.u, y: 34, w: 430 * at.u, h: p.h - 68 } : { x: M, y: at.cy - 186 * at.u, w: p.w - 2 * M, h: 384 * at.u };
      frame(p, b, 6, (q) => noAnswer(p, q, at, lang));
    }
  },
  { id: "scream", paint: (p) => theScream(p, full(p)) },
  { id: "brother", paint: (p, lang) => myBrother(p, full(p), lang) },
  {
    id: "bow",
    paint(p, lang) {
      paper(p, 8, 0.95);
      const b = lies(p) ? { x: Math.round(p.w * 0.14), y: 20, w: Math.round(p.w * 0.72), h: p.h - 40 } : { x: M, y: Math.round(p.h * 0.1), w: p.w - 2 * M, h: Math.round(Math.min(p.h * 0.7, p.w * 1.5)) };
      frame(p, b, 8, (q) => theBow(p, q, lang));
    }
  },
  { id: "feather", paint: (p) => theFeather(p, full(p)) }
];
