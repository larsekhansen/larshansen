import { ENEMY as E } from "@larshansen/pixelkit/palette";
import { view } from "@larshansen/pixelkit/paint";
import { stamp } from "../alive/frames";
import { once, under } from "../alive/wardrobe";
import { pix, rows } from "../alive/wig";
import { FOOT, MID, draw as pose, type Pose } from "./loki";

// The one they scream for (order 136): Loki on a roof on Ekeberg, small and far off, his back to us, waving to the town below as if it had asked. The
// flag goes up; it is quiet; he turns to see why, and now it is he who screams, his hands to his cheeks, under that sky. A second and a half, no words,
// and he is gone behind the edge of the roof, his hair last. He sees nobody and does nothing to anybody. A file of its own, as the balcony's (ADR 0110).

/** The show, in steps from the flag's ring: his arm comes down; it is quiet; he turns; he screams; he goes; he is gone. */
export const AT = { sinks: 4, quiet: 12, turns: 22, screams: 28, goes: 92, gone: 108 } as const;
const STAND = { legL: [[-1, 6], [-2, 12]], legR: [[1, 6], [2, 12]] } as const;
const BEHIND = { up: 14, side: 14, down: 15, back: true } as const;
const ON_RAIL = [[-6, 5], [-9, 9]] as const;
const WAVE: readonly Pose[] = [
  { face: "back", hip: 1, hair: { ...BEHIND, turn: 0.1 }, left: ON_RAIL, right: [[7, -6], [11, -17]], ...STAND, over: "right" },
  { face: "back", hip: 2, head: 1, hair: { ...BEHIND, turn: 0.15, lean: 1 }, left: ON_RAIL, right: [[7, -6], [15, -14]], ...STAND, over: "right" },
  { face: "back", hip: 0, head: -1, hair: { ...BEHIND, turn: 0.05, lean: -1 }, left: ON_RAIL, right: [[6, -7], [6, -18]], ...STAND, over: "right" }
];
const SINKS: Pose = { face: "back", hip: 1, hair: BEHIND, left: ON_RAIL, right: [[8, -1], [12, -5]], ...STAND, over: "right" };
const QUIET: Pose = { face: "back", hip: 0, hair: BEHIND, left: ON_RAIL, right: [[6, 5], [9, 9]], ...STAND };
const TURNS: Pose = { face: "side", hip: 0, head: 1, hair: { up: 14, side: 14, down: 14, lean: -2 }, left: [[-5, 5], [-7, 9]], right: [[6, 4], [7, 9]], ...STAND, mouth: "oh" };
/** His hair stands on end. */
const SCREAMS: Pose = { face: "front", hip: 0, hair: { up: 19, side: 17, down: 13 }, left: [[-6, 2], [-1, -3]], right: [[7, 2], [2, -3]], legL: [[-2, 6], [-4, 12]], legR: [[2, 6], [4, 12]], over: "both" };
/** His face drawn out, and the two white gloves on it: over the picture's own, which is for a grin. */
const FACE = [
  "...LLLLLLLLL...", "...fffffffff...", "..kkkkkkkkkkk..", "..kkHkkfkkHkk..", "...kkkffkkkf...", "...fffffffff...", ".W.fffkkkfff.W.", "WWWffkkkkkffWWW", "WWWffkkkkkffWWW", "WWWffkhhhkffWWW", "WWw.fkhhhkf.wWW", ".Ww.ffkkkff.wW.", ".w...fffff...w.",
  "......fff......"
];
const INK = { L: E.lime, f: E.pale, k: E.line, H: E.hotPink, h: E.magenta, W: E.white, w: E.whiteShade };

export function onRailing() {
  const wave = (k: number) => pose(WAVE[k], `he waves to the town ${k}`);
  const made = new Map<string, ReturnType<typeof pose>>();
  const kept = (name: string, make: () => ReturnType<typeof pose>) => made.get(name) ?? (made.set(name, make()), made.get(name)!);
  const pictures = {
    wave: (k: number) => kept(`wave ${k}`, () => wave(k)),
    sinks: () => kept("sinks", () => pose(SINKS, "his arm comes down")),
    quiet: () => kept("quiet", () => pose(QUIET, "it is quiet")),
    turns: () => kept("turns", () => pose(TURNS, "he turns to see")),
    screams: () => kept("screams", () => pose(SCREAMS, "he screams"))
  };
  const face = () =>
    once("his face as he screams", () => {
      const p = pix(17, 16);
      rows(p, 1, 1, FACE, INK);
      return p;
    });
  /** A white glove on the hand he waves with, as on the balcony. */
  const glove = () =>
    once("a white glove, waving to the town", () => {
      const p = pix(7, 8);
      rows(p, 1, 1, ["W.W.W", "W.W.W", "WWWWW", "WWWWw", ".WWw.", ".LLL."], INK);
      return p;
    });
  return {
    ahead: [() => pictures.wave(0), () => pictures.wave(1), () => pictures.wave(2), pictures.sinks, pictures.quiet, pictures.turns, pictures.screams, face, glove],
    /** He stands behind the roof's edge at (x, y), `age` steps after the ring. */
    draw(x: number, y: number, age: number, t: number) {
      const gone = view.reduced ? AT.sinks : AT.gone;
      if (age >= gone) return;
      const done = under(y);
      // (His boots are behind the edge.)
      const [cx, cy] = [Math.round(x) - MID, Math.round(y) + 5 - FOOT];
      const at = (f: ReturnType<typeof pose>, dx = 0, dy = 0) => stamp(f, cx + dx, cy + dy);
      if (age < AT.sinks) {
        const k = view.reduced || age >= 0 ? 0 : [0, 1, 0, 2][Math.floor(t / 11) % 4];
        at(pictures.wave(k));
        const [hx, hy] = WAVE[k].right[1];
        stamp(glove(), cx + MID + 5 + hx - 2, cy + FOOT - 21 + hy - 6);
      } else if (age < AT.quiet) at(pictures.sinks());
      else if (age < AT.turns) at(pictures.quiet());
      else if (age < AT.screams) at(pictures.turns(), 0, -1);
      else {
        // He goes down behind the edge as one who has remembered that he is seen.
        const k = age - AT.goes;
        const down = k < 0 ? 0 : k < 6 ? -k * 0.5 : (k - 6) ** 1.9 * 0.7;
        const shake = k < 0 && Math.floor(age / 5) % 2 ? 1 : 0;
        at(pictures.screams(), 0, down - shake);
        stamp(face(), cx + MID - 8, Math.round(cy + FOOT - 32 + down) - shake);
      }
      done();
    }
  };
}
