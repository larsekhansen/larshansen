import { frame, lit, shade, stamp, type Frame } from "@larshansen/pixelkit/frames";
import { PALETTE } from "@larshansen/pixelkit/palette";
import { PLAYER } from "@larshansen/pixelkit/config";
import type { Play } from "../game/play";
import { boarded } from "../raven/story";
import { HIM, MOTION } from "./him";

// The benches of line 2 (order 155, ADR 0151): for whoever has been told of Gamle Oslo there is a game on them that somebody has left, a board with
// bottle caps and small stones, and one piece far out at the edge by itself. One drawing, the same on every bench. The viking can rest there as ever
// (up at a bench fills his hearts and keeps his place: the rules know nothing of it), and there is no room for him to sit: he goes round to the end
// of the bench and sits on the ground with his back against it, and now and then he looks over his shoulder at the board.

const K = { k: "#1c1612", o: shade(PALETTE.woodDark, 0.25), c: "#ecd9a8", b: "#b5834f", R: "#ff9478", r: "#cf3f2e", S: "#98a2b2", s: "#3b4350", Y: "#fff3b0", G: "#f2b832", E: lit(PALETTE.woodDark, 0.1) };
/** The board, seen a little from above: 20 x 8 on the seat's 22. The caps red, the stones grey; the one at the edge is brass. */
export const BOARD = frame("a board with a game on it", K, [
  [
    ".kkkkkkkkkkkkkkkkkk.",
    "kcccRrbcccbbbcccbbbk",
    "kcccrrbcccbbbcccbbbk",
    "kRrbSscRrbcccbbbcYGk",
    "krrbsscrrbcccbbbcGGk",
    "kcccSsbcccSsbcccbbbk",
    "kcccssbcccssbcccbbbk",
    "oooooooooooooooooooo"
  ]
]);
/** Where it lies on a bench at `x` with its feet on `bottom` (`BENCH` in `things.ts`: its seat seven pixels up). */
export const boardAt = (x: number, bottom: number) => [x - 10, bottom - 7 - BOARD.y1] as const;

/** Whether there is one on this level's benches, asked as the level begins; and how far from where the rules have him he is drawn (`x`). */
export const rests = { board: false, x: 0 };
/** From the bench's middle to his, sitting on the ground at its end. */
const BESIDE = 16;
/** Pixels a step he goes there, and comes back from it. */
const THERE = 2;
const BACK = 1.25;
/** Steps he has sat there before he looks over his shoulder; how often after that, and for how long. */
export const GLANCE = { first: 110, every: 330, for: 84 };

export const begins = (level: string) => void ((rests.board = boarded(level)), (rests.x = 0));
export const draw = (x: number, bottom: number) => void (rests.board && stamp(BOARD, ...boardAt(x, bottom)));

/** How far he has to go yet to where he sits, in pixels; null when it is not by a board that he rests. */
const left = (p: Play) => (rests.board && p.sitting ? p.benches[p.sitting.i].x + p.body.facing * BESIDE - (p.body.x + PLAYER.w / 2) - rests.x : null);
/** After each of the rules' steps: he goes to the end of the bench, the way he faces, and back to where the rules have him when he gets up. */
export function step(p: Play, reduced: boolean) {
  const to = left(p) ?? -rests.x;
  const most = reduced ? Infinity : p.sitting ? THERE : BACK;
  rests.x += Math.max(-most, Math.min(most, to));
}
/** What he is drawn as by the board: on his way to the end of the bench, or on the ground there; null anywhere else. */
export function resting(p: Play): Frame | null {
  const to = left(p);
  if (to === null) return null;
  if (Math.abs(to) > 0.01) return HIM.run[Math.floor(Math.abs(rests.x) / 3) % 4];
  const t = p.t - p.sitting!.since - GLANCE.first;
  if (t >= 0 && t % GLANCE.every < GLANCE.for) return MOTION.groundGlance;
  return Math.floor(p.t / 30) % 2 ? MOTION.groundBreath : MOTION.ground;
}

/** What the button and the label say there, for "Sit" and "sit down": the button has room for nine letters. */
export const REST_WORDS = { nb: { sitButton: "Hvil her", sit: "sett deg ved siden av" }, en: { sitButton: "Rest here", sit: "sit down beside it" } } as const;
