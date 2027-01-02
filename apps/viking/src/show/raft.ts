import { ENEMY as E, ROLES } from "@larshansen/pixelkit/palette";
import { R, mix, view } from "@larshansen/pixelkit/paint";
import { paint, stamp, type Frame } from "@larshansen/pixelkit/frames";
import { SEAT, drawChair } from "../alive/chair";
import { BROTHER, BROTHER_MID, FEET } from "../raven/brother";
import { outlined } from "../render/sprite";
import { FOOT, MID, draw as pose, type Pose } from "./loki";

// Loki on his day off (order 160, ADR 0169): out on the fjord at Bjørvika, on a raft of a few planks, with the chair and the one he has in it. He sees nobody. He
// stands and looks at how the chair stands; he takes hold of it and turns it, so the one in it looks out over the water; and he leans over its back and points: there.
// (What he points at is the statue of himself.) No show, no light on him, no crowd. It is the way he is with him when nobody is looking, and it costs nothing to run past.

/** By the steps since he came in view: he takes hold; it is round; he points; he stands back; then from `points` again. */
export const AT = { grips: 58, lifts: 70, round: 78, down: 86, points: 100, stands: 262, again: 340 } as const;
const STAND = { legL: [[-1, 6], [-2, 12]], legR: [[1, 6], [2, 12]] } as const;
/** (Less of it than at a show: the arm that points is to be seen.) */
const HAIR = { up: 12, side: 10, down: 12 } as const;
const HIPS_L = [[-6, 5], [-1, 8]] as const;
const HIPS_R = [[6, 5], [0, 8]] as const;
const POSES: Record<"regards" | "grips" | "points" | "glad", Pose> = {
  regards: { face: "side", hip: -1, head: 0, hair: { ...HAIR, lean: -1 }, left: HIPS_L, right: [[4, 5], [5, -2]], ...STAND, over: "right" },
  grips: { face: "side", hip: -3, head: 4, dip: 3, hair: { ...HAIR, lean: -2 }, left: [[3, 5], [12, 5]], right: [[4, 5], [9, 7]], legL: [[-2, 5], [-5, 9]], legR: [[3, 5], [3, 9]], over: "both" },
  points: { face: "side", hip: -1, head: 4, dip: 1, hair: { ...HAIR, lean: -2 }, left: [[2, 5], [8, 6]], right: [[8, -2], [16, -8]], legL: [[-2, 6], [-4, 11]], legR: [[2, 6], [2, 11]], mouth: "grin", over: "right" },
  glad: { face: "side", hip: 1, head: 1, hair: { ...HAIR, lean: -1, turn: 0.1 }, left: HIPS_L, right: HIPS_R, ...STAND, mouth: "grin" }
};
const made = new Map<keyof typeof POSES, Frame>();
const him = (k: keyof typeof POSES) => made.get(k) ?? (made.set(k, pose(POSES[k], `Loki on the raft: he ${k}`)), made.get(k)!);

const WOOD = ["#5a3c44", "#8a6058", "#b08468", "#d9ad84"] as const;
const WATER = "#c9a9b0";
/** Half the raft's length; where on it he stands, and the chair. */
const HALF = 34;
const [HE, SEATED] = [-16, 13];
/** The glove he points with, over the pose's hand. */
const GLOVE = ["...WW", "WWWw.", "WWWw.", ".ww.."];

function raft(x: number, y: number, t: number) {
  // Two barrels, and planks across them, a pale edge to the light.
  for (const b of [-22, 20]) R(x + b - 7, y + 3, 14, 5, WOOD[0]), R(x + b - 7, y + 4, 14, 1, mix(WOOD[0], E.amber, 0.25));
  R(x - HALF, y, HALF * 2, 1, WOOD[3]);
  R(x - HALF, y + 1, HALF * 2, 2, WOOD[1]);
  for (let k = -HALF + 9; k < HALF; k += 11) R(x + k, y + 1, 1, 2, WOOD[0]);
  R(x - HALF, y + 3, HALF * 2, 1, WOOD[0]);
  // The water round it: a line of light along its foot that is never quite the same.
  const q = view.reduced ? 0 : Math.floor(t / 20);
  for (let k = -HALF - 4; k < HALF + 4; k += 5) R(x + k + ((q + k) & 1), y + 8, ((k * 7 + q) & 3) + 1, 1, WATER);
  // And what hangs upside down in it, in strokes.
  for (let j = 0; j < 11; j += 2) {
    const s = ((q + j) & 2) - 1;
    R(x - HALF + 4 + j + s, y + 10 + j, HALF * 2 - 8 - 2 * j, 1, mix(WOOD[0], "#7b6584", 0.35 + j * 0.05));
    if (j > 1) R(x + HE - 5 + s, y + 10 + j, 9, 1, mix(E.magenta, "#7b6584", 0.5 + j * 0.03));
  }
}

const rim = {};
export function onRaft() {
  let since = -1;
  let last = 0;
  return {
    /** The next of his pictures is made. */
    ahead() {
      for (const k of Object.keys(POSES) as (keyof typeof POSES)[]) if (!made.has(k)) return void him(k);
    },
    /** `x`, `y`: the raft's middle and its boards, in the world. */
    draw(x: number, y: number, t: number) {
      if (x + HALF + 14 < view.camX || x - HALF - 14 > view.camX + view.w || y - 50 > view.camY + view.h) return;
      // (Begun when he is well inside the picture; begun again if the level is.)
      if (t < last) since = -1;
      last = t;
      if (since < 0 && x + HE > view.camX + 6 && x + 6 < view.camX + view.w) since = t;
      const a = view.reduced ? AT.points : since < 0 ? 0 : t - since < AT.again ? t - since : AT.points + ((t - since - AT.again) % (AT.again - AT.points));
      const bob = view.reduced ? 0 : Math.round(Math.sin(t / 34));
      const [cx, cy] = [Math.round(x), Math.round(y) + bob];
      raft(cx, cy, t);
      const faces = a < AT.round ? -1 : 1;
      const lifted = a >= AT.lifts && a < AT.down ? 3 : 0;
      drawChair(cx + SEATED, cy - lifted, faces, false);
      const how = a >= AT.grips && a < AT.points ? BROTHER.up : a >= AT.points + 60 && a < AT.stands ? BROTHER.tips : BROTHER.sits;
      outlined(() => paint(how, cx + SEATED - 3 * faces - BROTHER_MID, cy - lifted - SEAT.y - FEET, faces, 2 * BROTHER_MID + 1), rim, ROLES.calm);
      const k = a < AT.grips ? "regards" : a < AT.points ? "grips" : a < AT.stands ? "points" : "glad";
      stamp(him(k), cx + HE - MID, cy - FOOT);
      if (k === "points") GLOVE.forEach((row, j) => [...row].forEach((c, i) => c !== "." && R(cx + HE + 19 + i, cy - 30 + j, 1, 1, c === "W" ? E.white : E.whiteShade)));
    },
    get age() {
      return since < 0 ? -1 : last - since;
    }
  };
}
