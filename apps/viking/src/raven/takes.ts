import { PLAYER } from "@larshansen/pixelkit/config";
import { frame, paint, type Frame, type Piece } from "@larshansen/pixelkit/frames";
import { ROLES } from "@larshansen/pixelkit/palette";
import type { Voice } from "@larshansen/pixelkit/sfx";
import { HIM, HIM_INK, MOTION, QUILL_INK, STRIDE, belt } from "../alive/him";
import type { Play } from "../game/play";
import { outlined } from "../render/sprite";

// He takes the feather (order 160, ADR 0168): when the card on Ekeberg is gone, and before he is on the map. He goes back the five steps, stops, gets down by it, has it in his hand, and
// puts it in his belt. It is his own doing: nobody asks him, nobody sees it, and nothing sounds but his feet. The rules know nothing of it (the level is over): he is moved and drawn from here.

const INKS = { ...HIM_INK, "1": QUILL_INK.k, "2": QUILL_INK.S, "3": QUILL_INK.q };
const at = (rows: readonly string[], dx = 0, dy = 0): Piece => [rows, dx, dy];
const make = (name: string, ...pieces: Piece[]) => frame(name, INKS, ...pieces);

const TUNIC = [".cxPbPBP..", "cCxbPbPBb.", "cCxbbbBbB.", ".cxyynyy.."];
const LEGS = ["..dDDDDd..", "..qd..dD..", "..qd..dD..", "..kk..KL.."];
const HEAD = ["....Ww....", "...jiII...", "..rIrRRIr.", "..zsSSiS..", "..zsSeSe..", "..zssSSS.."];
/** His head bent forward: the pompom gone over, his eyes on the boards before him. */
const BOWED = [".....Ww...", "....jiII..", "...rIrRRIr", "...zsSSiSS", "...zsSSeSe", "....zssSS."];
/** Gone down on his heels, his back round, his head over his knees. */
const SQUAT = [
  "......Ww....",
  ".....jiII...",
  "..ccrIrRRIr.",
  ".cCxzsSSiSS.",
  ".cCxbzsSeSe.",
  ".cxbPbzssS..",
  "..xbbPbBbb..",
  "..dyynDDDdb.",
  "..qqdDDdDD..",
  "..kkk..KLL.."
];
/** The feather in his hand, by its quill: as long as it was on the boards, narrow, its vane bent a little and split once, its quill pale. (0, 11) is between his fingers. */
export const HELD = frame("the feather, held", INKS, at(["......1", "....111", "...1121", "...1211", "..1121.", "..1211.", "..121.1", ".1121..", "..12...", "..3....", ".3.....", ".3....."]));

export const TAKES = {
  sees: make("he sees it", at(TUNIC, 0, 6), at(BOWED, 0, 1), at(LEGS, 0, 10), [["S"], 8, 10]),
  half: make("on his way down", at([
    "......Ww....",
    ".....jiII...",
    "..ccrIrRRIr.",
    ".cCxzsSSiSS.",
    ".cCxbzsSeSe.",
    ".cxbPbzssS..",
    "..xbbPbBb...",
    "..xyynyyb...",
    "..dDDDDdS...",
    "..qd.dDD....",
    "..qd..dD....",
    "..kk..KL...."], 0, 2)),
  down: make("down by it, his hand out", at(SQUAT, 0, 4), [["b.", ".S"], 10, 11]),
  takes: make("and has it", at(SQUAT, 0, 4), [["S"], 11, 10]),
  up: make("on his feet with it", at(HEAD), at(TUNIC, 0, 6), at(LEGS, 0, 10), [["bbS"], 8, 7]),
  tucks: make("he puts it in his belt", at(HEAD, 0, 1), at(TUNIC, 0, 6), at(LEGS, 0, 10), [["Sbb"], -1, 9])
} satisfies Record<string, Frame>;

/**
 * What he does when he is there: the picture; how many steps of it; that it still lies there; where he has it in his hand, from his left and under his top; that it is in his
 * belt. He gets down by it as by something that weighs nothing, gets up, turns from the chairs with it and looks at it, and puts it behind him. (Three ways were filmed and
 * shown to readers, `tools/review/o160/after.md`: bent down with straight legs he had fallen over; past it, and back again, it was a shovel.)
 */
type Does = { pose: keyof typeof TAKES | "stands" | "turn"; n: number; lies?: true; faces?: 1; held?: readonly [x: number, y: number]; worn?: true };
export const DOES: readonly Does[] = [
  { pose: "sees", n: 14, lies: true },
  { pose: "half", n: 4, lies: true },
  { pose: "down", n: 12, lies: true },
  { pose: "takes", n: 8, held: [11, 10] },
  { pose: "half", n: 4, held: [9, 10] },
  { pose: "turn", n: 3, faces: 1 },
  { pose: "up", n: 28, held: [10, 7] },
  { pose: "tucks", n: 12, held: [-4, 9] },
  { pose: "stands", n: 18, worn: true }
];
/** Where he stops: so far past it, on the side he comes from; and how fast he goes there, a step. It is no run. */
const [BY, GOES] = [4, 1.5];
/**
 * So long he stands there when the card is gone, before he turns; and how long no press passes it: three quarters of a second. The first of them is the one that took the
 * card away, pressed twice; the next is from somebody who thinks the game is back and wants to walk, till they see that he walks by himself.
 */
export const [WAITS, GRACE] = [10, 45];
/** A boot on a plank, and no more than that. */
const STEP: readonly Voice[] = [["t", "triangle", 130, 78, 0.05, 0.03], ["n", 700, 300, 0.03, 0.008]];

export function createTakes(o: { sound(parts: readonly Voice[], x: number): void }) {
  let out: (() => void) | null = null;
  let feather = 0;
  let age = 0;
  /** What of `DOES` he is at, or -1 on his way to it; and since when. */
  let n = -1;
  let since = 0;
  let trod = 0;
  let over = false;
  const him = { x: 0, y: 0, dir: 1 };
  return {
    /** The card is to go: he goes first, and `then` is run when he is done. True while there is anything of it left; a press in the middle passes it, and he has it all the same. */
    begins(x: number, then: () => void): boolean {
      if (over) return false;
      if (out) return age < GRACE || ((belt.feather = over = true), false);
      out = then;
      feather = x;
      const card = document.getElementById("finish")!;
      card.hidden = true;
      card.classList.remove("auto");
      return true;
    },
    step(p: Play) {
      if (!out || over) return;
      age++;
      const b = p.body;
      // (He may be in the air yet, down from where the rune was.)
      if (age >= WAITS + 2 && b.onGround) {
        if (n < 0) {
          const x = b.x + PLAYER.w / 2;
          const left = feather + BY - x;
          const by = Math.sign(left) * Math.min(Math.abs(left), GOES);
          if (Math.abs(left) < 0.01) (n = 0), (since = age);
          else {
            b.facing = left < 0 ? -1 : 1;
            b.x += by;
            if (Math.floor((trod + Math.abs(by)) / (2 * STRIDE)) > Math.floor(trod / (2 * STRIDE))) o.sound(STEP, x);
            trod += Math.abs(by);
          }
        } else if (age - since >= DOES[n].n) {
          since = age;
          if (++n === DOES.length) return (over = true), out();
          if (DOES[n].worn) belt.feather = true;
          if (DOES[n].faces) b.facing = 1;
        }
      }
      Object.assign(him, { x: b.x, y: b.y, dir: b.facing });
    },
    /** It lies there. */
    get lies() {
      return !over && (n < 0 || !!DOES[n].lies);
    },
    /** What he has in his hand. */
    draw() {
      const held = over ? null : DOES[n]?.held;
      if (held) outlined(() => paint(HELD, Math.round(him.x) + (him.dir > 0 ? held[0] - 1 : PLAYER.w - held[0] - HELD.x1 + 1), Math.round(him.y) + held[1] - 11, him.dir, HELD.x1), undefined, ROLES.calm);
    },
    /** Him, while it goes on. */
    get pose(): Frame | null {
      if (!out || over || age < WAITS) return null;
      if (age < WAITS + 2) return MOTION.turn;
      if (n < 0) return HIM.run[Math.floor(trod / STRIDE) % 4];
      const { pose } = DOES[n];
      return pose === "stands" ? HIM.stand : pose === "turn" ? MOTION.turn : TAKES[pose];
    },
    /** The picture stays where it lay: the chairs to the left of him, the town to the right, however he turns. */
    get middle() {
      return out && !over ? feather : null;
    },
    get state() {
      return { age, n };
    }
  };
}
