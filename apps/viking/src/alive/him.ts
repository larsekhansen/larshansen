// Him, drawn as frames: the kit's since order 36 (`packages/pixelkit/src/him.ts`), so the maze draws the same man.
export * from "@larshansen/pixelkit/him";
import { view } from "@larshansen/pixelkit/paint";
import { frame, turned, type Frame, type Piece } from "@larshansen/pixelkit/frames";
import { HIM, HIM_INK, LAND_STEPS, STRIDE, dressed as kitDressed, type HimState } from "@larshansen/pixelkit/him";
import type { Body } from "@larshansen/pixelkit/physics";
import { PLAYER } from "@larshansen/pixelkit/config";

// Him in motion (order 73): the poses the kit's sheet has no frame for, and when each shows, for the viking page alone. The kit's
// table (`HIM`) is the maze's man and stays as it is (ADR 0056); the front page has its own person. His box (10 x 14), his hit box and
// the room the page keeps round him (`MARGIN`) are as they were; only his cape, his pompom and an arm reach outside the box, as they did.
// Every pose is picked from what the rules keep and the body's own numbers (its speed, its run, how far he has walked), so one drawing
// serves both bodies where that is so (ADR 0059); the snappy body alone leans into its run.

/** A piece of a frame: its rows, put `dx` right and `dy` down of his box's top left. */
const at = (rows: readonly string[], dx = 0, dy = 0): Piece => [rows, dx, dy];
const make = (name: string, ...pieces: Piece[]) => frame(name, HIM_INK, ...pieces);
/** The same pieces mirrored about his box (a pose seen from his other side: the turn's skid). */
const mirror = (pieces: Piece[]): Piece[] => pieces.map(([rows, dx = 0, dy = 0]) => [rows.map((r) => [...r].reverse().join("")), 10 - dx - rows[0].length, dy]);

// The kit's pieces, as `packages/pixelkit/src/him.ts` lays them (his top: pompom, helmet, face; the tunic; the belt; the legs).
const TOP = ["....Ww....", "...jiII...", "..rIrRRIr.", "..zsSSiS..", "..zsSeSe..", "..zssSSS..", ".cxPbPBP..", "cCxbPbPBb.", "cCxbbbBbB.", ".cxyynyy.."];
const HIPS = ["..dDDDDd.."];
const RUN = [
  ["..dDDDDd..", "..qq..dD..", ".qq....dD.", ".kk....KL."],
  ["...qdD....", "..qqdD....", "..kkdD....", "....KL...."],
  ["..dDDDDd..", "..dD..qq..", ".dD....qq.", ".KL....kk."],
  ["...dqq....", "..dDqq....", "..KLqq....", "....kk...."]
];
const FALL_LEGS = ["..dDDDDd..", ".qq....dD.", ".qq....dD.", ".kk....KL."];
/** The helmet and face without the pompom, which a pose may put elsewhere. */
const HELM = ["..........", ...TOP.slice(1, 6)];
/** The tunic and belt with no cape over them, for a pose that puts the cape elsewhere (streaming, lifted, blown about). */
const BARE = ["..xPbPBP..", "..xbPbPBb.", "..xbbbBbB.", "..xyynyy.."];
/** Where a run frame's hand is: back behind him, swinging past, forward. */
const RUN_HAND: Piece[] = [[["S"], 0, 9], [["S"], 8, 8], [["bS"], 8, 8], [["S"], 8, 8]];

// --- The run, leaning (the snappy body's): his head a pixel forward, the pompom swept back off the crown, the cape streaming two
// pixels further back than it hangs. The legs are the kit's run, foot for foot, so a planted foot holds as before; the cape is the same in
// all four, so nothing moves in the cycle but his legs and arm.
const CAPE_STREAM = ["..cCc.", "cCCCx.", ".ccC..", "...c.."];
const lean = (k: number) => {
  const up = k % 2 ? -1 : 0;
  return make(`running, leaning ${k + 1}`, at(BARE, 0, 6 + up), at(CAPE_STREAM, -2, 6 + up), at(HELM, 1, up), at(["Ww"], 3, up), ...(up ? [at(HIPS, 0, 9)] : []), at(RUN[k], 0, 10), k % 2 ? [["S"], 9, 8] : RUN_HAND[k]);
};

// --- The run of order 94 (the snappy body's, ADR 0076): eight frames, contact, down, pass and up for each foot, a frame every
// `LEAN_STRIDE` pixels he walks himself, so at his full run (2 px a step) a frame a step. A foot on the ground goes back exactly
// `LEAN_STRIDE` pixels a frame (its boot at columns 7-8, 5-6, 3-4, 1-2 on four frames running), so it stays where it was planted while
// he goes on; then it lifts and swings through while the other one is down. Order 73's lean stays (his head a pixel forward, the pompom
// back, the cape streaming); his body rises and falls with the stride (down on the frame after a foot lands, up as it pushes off), and
// his cape's tail, his pompom and his arm follow a frame behind his body: lifted while it drops, trailing low while it rises.

/** Pixels he walks in a frame of the snappy body's run: its full run in a step, so a planted foot holds. */
export const LEAN_STRIDE = 2;
/** His body's rise and fall over the eight frames (rows down): down a row after a foot lands, up a row as it pushes off. */
export const LEAN_BOB = [0, 1, 0, -1, 0, 1, 0, -1] as const;
/** The legs from his hips down, a frame each; the near leg lit (d D, its boot K L), the far one dark (q, its boot k). */
const STRIDES = [
  // 0: the near foot lands in front; the far foot has just left the ground behind.
  ["..dDDDDd..", ".qq...dD..", "kk.....dD.", ".......KL."],
  // 1: down: his weight on the near leg, its knee over the foot; the far heel kicked up behind.
  [".qdDDDDd..", "kk....dD..", ".....KL..."],
  // 2: pass: the near foot under him; the far knee comes through, its foot tucked.
  ["..dDDDDd..", "....dDqq..", "...dDkk...", "...KL....."],
  // 3: up: the near leg pushes off behind him, straight; the far foot reaches forward, about to land.
  ["..dDDDDd..", "..dD..qq..", "..dD...qq.", ".dD....kk.", ".KL......."],
  // 4 to 7: the same with the feet changed over.
  ["..dDDDDd..", ".dD...qq..", "KL.....qq.", ".......kk."],
  [".ddDDDDd..", "KL....qq..", ".....kk..."],
  ["..dDDDDd..", "....qqdD..", "...qqKL...", "...kk....."],
  ["..dDDDDd..", "..qq..dD..", "..qq...dD.", ".qq....KL.", ".kk......."]
];
/** The cape streaming, its tail lifted a row (his body dropping) or trailing a row low (his body rising): a frame behind him. */
const CAPE_LIFTED = ["c.....", ".CcCc.", ".cCCx.", "..cC..", "...c.."];
const CAPE_LOW = ["..cCc.", ".CCCx.", "cccC..", "...c.."];
/** His arm, swinging against his legs a frame behind them: back behind him, by his side, forward, high in front. */
const ARM: Record<string, Piece> = { back: [["S"], 0, 9], side: [["S"], 8, 9], fwd: [["bS"], 8, 8], high: [[".S", "b."], 8, 7] };
const LEAN_ARM = ["back", "back", "back", "side", "high", "high", "fwd", "side"];
/** The upper body of frame `k` with his body `d` rows lower still (a landing's dip): helmet, face, tunic, cape, pompom and arm. */
const upper = (k: number, d = 0): Piece[] => {
  const y = LEAN_BOB[k] + d;
  const lifted = k % 4 < 2;
  return [
    at(BARE, 0, 6 + y),
    lifted ? at(CAPE_LIFTED, -2, 5 + y) : at(CAPE_LOW, -2, 6 + y),
    at(HELM, 1, y),
    // The pompom a frame behind his head: tossed up off the crown as he drops, flopped back against the helmet as he rises.
    lifted ? at(["W.", "ww"], 3, y - 1) : at(["Ww"], 3, y + 1),
    [ARM[LEAN_ARM[k]][0], ARM[LEAN_ARM[k]][1], (ARM[LEAN_ARM[k]][2] ?? 0) + y]
  ];
};
const stride = (k: number) => make(`running ${k + 1} of 8`, at(STRIDES[k], 0, 10 + LEAN_BOB[k]), ...upper(k));
/** A landing at a run on the eight frames' legs (they hold where they are), his body `d` rows lower: a dip, two for a long drop. */
const strideDip = (k: number, d: number) => make(`landing at a run ${k + 1} of 8${d > 1 ? ", from high" : ""}`, at(STRIDES[k], 0, 10 + LEAN_BOB[k]), ...upper(k, d));

// --- The take-off (order 94): the step he leaves the ground on his own jump, already rising (no pose before the press is taken): the
// far leg still pushing off down and back, the near knee driven up, both arms flung up, his cape and pompom trailing low behind as he
// shoots up; the stretch of order 73 after it.
const TAKEOFF: Piece[] = [at(BARE, 0, 6), at(CAPE_LOW, -2, 7), at(HELM, 1, 0), at(["Ww"], 2, 1), at(["..dDDDDd..", "..qq..dD..", ".qq...KL..", "kk........"], 0, 10), [["..S", ".b.", "b.."], 8, 4], [["S", "x"], 2, 4]];

// --- A standing turn (order 94): one step half round between his two sides, his shoulders square to us, his face and both eyes, the
// cape showing at both shoulders, his hands at his sides, before the new way's stand.
const TURN: Piece[] = [
  at(["....Ww....", "...jiIIj..", "..rIRRIRr.", "..zSSiSSz.", "..zeSSSez.", "..zsSSSsz.", ".cxPbbBPxc", "cCxbPbBPxc", ".cxbbbBbxc", "..xyynyyx."]),
  at(["..dDDDDd..", "..qd..dD..", "..qd..dD..", "..kk..KL.."], 0, 10),
  [["S"], 1, 9],
  [["S"], 8, 9]
];

// --- The skid: crouched a row, heels in front (the near leg straight out ahead, heel down), body back, an arm out for balance. Seen
// from the side he slides toward; turning, it is mirrored, so his heel is planted toward where he is still going and he leans the new way.
const SKID: Piece[] = [at(BARE, -1, 7), at(["cC", "Cc", ".c"], -2, 7), at(HELM, -1, 1), at(["Ww"], 3, 1), at([".dDDDDd...", ".qd...DD..", "kk.....DKL"], 0, 11), [["bS"], 6, 7], [["S"], -2, 10]];

// --- The jump: stretched as he goes up fast, the kit's rise and top, then falling with his arms and cape up.
const STRETCH: Piece[] = [at(TOP, 0, -1), at(["..dDDDDd..", "...qdD....", "...qdD....", "...qdD....", "...k.L...."], 0, 9), [["S", "b"], 9, 3], [["S"], 0, 5]];
const FALL_UP: Piece[] = [at(BARE, 0, 6), at(["c..", "cC.", ".Cc", ".cC"], -2, 3), at(HELM), at(["Ww"], 4, -1), at(FALL_LEGS, 0, 10), [["S", "b"], 9, 4], [["S", "b"], 0, 3]];
/** The feather's jump: arms spread like a raven's wings, knees up. */
const FEATHER: Piece[] = [at(BARE, 0, 6), at(["cc", "c."], 0, 9), at(HELM), at(["Ww"], 4, 0), at(["..dDDDDd..", "..qqqDDD..", "...kk.KL.."], 0, 10), [["SbB"], -1, 6], [["bbS"], 8, 6]];

// --- A landing while he walks or runs on: the run's own legs, by the distance as ever (they never hold), his body a row lower for a
// drop, two for a long one: a dip, where the kit's landing squash stands his feet still.
const dip = (k: number, d: number) => {
  const up = k % 2 ? -1 : 0;
  return make(`landing at a run ${k + 1}${d > 1 ? ", from high" : ""}`, at(RUN[k], 0, 10), at(TOP, 0, up + d), k % 2 ? [["S"], 9, 8 + d + up] : [RUN_HAND[k][0], RUN_HAND[k][1], (RUN_HAND[k][2] ?? 0) + d]);
};

// --- The dash: low and long. Two rows down, the head a pixel ahead, the far leg stretched out behind, the near foot planted in
// front, the cape streaming out behind him to the edge of his room; the same in the air.
const DASH_LOW: Piece[] = [at(BARE, 0, 8), at(["..cCC", "cCCCx", "..cc."], -3, 8), at(HELM, 1, 2), at(["Ww"], 2, 2), at(["qqqdDDDd..", "k.....dDKL"], 0, 12), [["Sb"], -1, 10], [["bS"], 8, 9]];

// --- On ground his keys have no grip on (the inrun): crouched, riding it, his arms back.
const CROUCH: Piece[] = [at(TOP.slice(6), 0, 8), at(HELM, 1, 2), at(["Ww"], 3, 2), at(["..dDDDDd..", "...qqDDd..", "..kkk.KL.."], 0, 11), [["Sb"], -1, 10]];

const STAND_LEGS = ["..dDDDDd..", "..qd..dD..", "..qd..dD..", "..kk..KL.."];
// --- Looking up (order 137): his head tipped back, his face to the sky, the helmet slid to the back of his head and the pompom hanging
// behind it. Drawn at a level's end where the sky is what he won, and nowhere else.
const UP = ["....rSS...", "...iRSeS..", "..iIrsSSS.", "WjiIRsSeS.", "ww.jrssS..", "...zzsS..."];
const lookingUp = (name: string, d: number) => make(name, at(TOP.slice(6), 0, 6), at(UP, 0, d), at(STAND_LEGS, 0, 10), [["S"], 8, 9]);

// --- On the ground with his back against the end of a bench (order 155, `rests.ts`): his legs out along it, a hand on his knee. And his head turned
// right round, to what is on the bench behind him.
const OUT = ["..dDDDDDKL", "..qqqqqqkk"];
const onGround = (name: string, d: number, head: readonly string[], dx = 0) => make(name, at(TOP.slice(6), 0, 9), at(head, dx, 3 + d), at(OUT, 0, 12), [["bS"], 7, 10]);

/** His frames in motion, by name: the sheet, the tests and the page use this table (the kit's `HIM` has the rest). */
export const MOTION = {
  /** The snappy body's run (order 94): eight frames, a frame every `LEAN_STRIDE` pixels. */
  lean: [0, 1, 2, 3, 4, 5, 6, 7].map(stride),
  /** Order 73's run of four, leaning on the kit's legs: drawn now only under `?debug&motion=0`. */
  lean4: [0, 1, 2, 3].map(lean),
  leanDip: [0, 1, 2, 3, 4, 5, 6, 7].map((k) => strideDip(k, 1)),
  leanDipDeep: [0, 1, 2, 3, 4, 5, 6, 7].map((k) => strideDip(k, 2)),
  takeoff: make("taking off", ...TAKEOFF),
  turn: make("turning on the spot", ...TURN),
  skid: make("skidding", ...SKID),
  skidBack: make("skidding, turning", ...mirror(SKID)),
  stretch: make("rising, stretched", ...STRETCH),
  fallUp: make("falling, arms and cape up", ...FALL_UP),
  feather: make("the feather's jump", ...FEATHER),
  dip: [0, 1, 2, 3].map((k) => dip(k, 1)),
  dipDeep: [0, 1, 2, 3].map((k) => dip(k, 2)),
  dashLow: make("dashing, low", ...DASH_LOW),
  crouch: make("crouched, riding the inrun", ...CROUCH),
  lookUp: lookingUp("looking up", 0),
  lookUpBreath: lookingUp("looking up, breath", 1),
  ground: onGround("on the ground", 0, TOP.slice(0, 6)),
  groundBreath: onGround("on the ground, breath", 1, TOP.slice(0, 6)),
  groundGlance: onGround("on the ground, a look over his shoulder", 0, TOP.slice(0, 6).map((r) => [...r].reverse().join("")), -1)
} satisfies Record<string, Frame | Frame[]>;

/** Every frame of the table, with its name (for the sheet and the tests). */
export const MOTION_FRAMES: Frame[] = Object.values(MOTION).flat();

// --- A life lost (order 83): the blow knocks his helmet off, he goes up and back, and lands flat on his back --------------------------

/** His hair, fair, as his portrait has it under the helmet (`render/faces.ts`): lit and shaded. Seen only when the helmet is off. */
export const HAIR = { H: "#b08a52", h: "#8a6a3c" };
const BARE_INK = { ...HIM_INK, ...HAIR };
/** His head with the helmet off: fair hair on the crown and at the back, his face as ever. */
const BARE_HEAD = ["..........", "...hHHh...", "..hHHHHh..", "..hsSSSS..", "..zsSeSe..", "..zssSSS.."];
const bare = (name: string, ...pieces: Piece[]) => frame(name, BARE_INK, ...pieces);
/** Thrown up and back, the helmet gone: the kit's "thrown back" (`HIM.hurt`) bareheaded, his eyes shut. */
const KNOCKED = bare("knocked off his feet", at(TOP.slice(6), 0, 6), at(BARE_HEAD, -1, 0), at(FALL_LEGS, 0, 10), [["S", "b"], 9, 5], [["S", "b"], -1, 4], [["z.z"], 4, 4]);
/** Standing bareheaded with his eyes shut: what is turned a quarter onto his back for him lying flat. */
const LAID = bare("bareheaded, eyes shut", at(TOP.slice(6), 0, 6), at(BARE_HEAD), at(STAND_LEGS, 0, 10), [["S"], 8, 9], [["z.z"], 5, 4]);
/** His helmet alone, its pompom on top (the kit's top rows): flying off him, turning over. */
const HELMET = frame("his helmet", HIM_INK, at(["..Ww...", ".jiII..", "rIrRRIr"]));

/**
 * His frames as a life is lost (order 83, ADR 0065): knocked up and back with the helmet off, lying flat on his back (the bareheaded
 * stand turned a quarter, his head the way he was thrown), and the helmet turning over in four quarters as it flies. His box and the
 * rules are untouched: the page draws these where he was the step before, while it holds the game (`alive/moments.ts`).
 */
export const DOWN = {
  knocked: KNOCKED,
  flat: turned(LAID, "lying flat on his back", "up"),
  helmet: [HELMET, turned(HELMET, "his helmet, a quarter over", "down"), turned(HELMET, "his helmet, upside down", "over"), turned(HELMET, "his helmet, three quarters over", "up")]
} satisfies Record<string, Frame | Frame[]>;
/** Where the flat frame lies in his box: across it, its foot on his box's foot. */
export const FLAT_AT = { x: -2, y: PLAYER.h - DOWN.flat.y1 };
export const DOWN_FRAMES: Frame[] = Object.values(DOWN).flat();

// --- What of him reaches into a wall (order 74) ------------------------------------------------------------------------------------

/**
 * His frame without what of it, outside his box, would be drawn inside solid ground (`solid`, world pixels): the cape streaming up
 * behind him as he drops down a shaft by a wall, the pompom or a raised arm under a ceiling. His box is the rules' and is never in it
 * (only a foot on a slope's last pixel, inside his box, which is left); what reaches out of it is drawn as far as the wall, as a cape
 * pressed against it is. The frame drawn at world (`ox`, `oy`), its top left, facing `facing`. The same frame when nothing reaches in.
 */
export function outOfWalls(f: Frame, facing: number, ox: number, oy: number, solid: (x: number, y: number) => boolean): Frame {
  const out = (c: number, r: number) => (c < 0 || c >= PLAYER.w || r < 0 || r >= PLAYER.h) && solid(ox + c, oy + r);
  const r = f.runs;
  let any = false;
  for (let i = 0; i < r.length && !any; i += 4)
    for (let k = 0; k < r[i + 2]; k++) {
      const c = facing > 0 ? r[i] + k : PLAYER.w - 1 - r[i] - k;
      if (out(c, r[i + 1])) {
        any = true;
        break;
      }
    }
  if (!any) return f;
  // Each run cut where it goes into the wall, as runs of the pixels left (drawn the same way, mirrored by the page as before).
  const runs: number[] = [];
  for (let i = 0; i < r.length; i += 4) {
    let start = -1;
    for (let k = 0; k <= r[i + 2]; k++) {
      const keep = k < r[i + 2] && !out(facing > 0 ? r[i] + k : PLAYER.w - 1 - r[i] - k, r[i + 1]);
      if (keep && start < 0) start = k;
      else if (!keep && start >= 0) {
        runs.push(r[i] + start, r[i + 1], k - start, r[i + 3]);
        start = -1;
      }
    }
  }
  return { ...f, runs: Int16Array.from(runs) };
}

// --- His look with the gold feather (order 74) -------------------------------------------------------------------------------------

/**
 * The ink of a frame's pompom: of its white inks (the pompom's `W` and the knit's `P` are the same white, each its own ink), the one
 * drawn highest, for the pompom sits on his helmet and the knit's band across his yoke under his face, in every pose.
 */
export function pompomInk(f: Frame): number {
  let best = -1;
  let top = Infinity;
  for (let i = 0; i < f.runs.length; i += 4)
    if (f.ink[f.runs[i + 3]] === HIM_INK.W && f.runs[i + 1] < top) {
      top = f.runs[i + 1];
      best = f.runs[i + 3];
    }
  return best;
}

const gilt = new Map<string, Map<Frame, Frame>>();
/**
 * A frame in his look (the kit's `dressed`: the helmet gold for a finished run, dimmed for the phase), with the gold feather's pompom
 * gold and the knit's white kept. The kit recolours by colour, so its gold pompom turned his knit gold too (order 73 found it; the
 * knit has been the pompom's white since order 48): here the pompom's ink alone takes the gold. Without the feather, the kit's own.
 */
export function dressed(f: Frame, phase: string, gold: boolean, pompom?: string): Frame {
  if (!pompom) return kitDressed(f, phase, gold);
  const key = `${phase}${gold ? "g" : ""}${pompom}`;
  let m = gilt.get(key);
  if (!m) gilt.set(key, (m = new Map()));
  let d = m.get(f);
  if (!d) {
    const all = kitDressed(f, phase, gold, pompom);
    const plain = kitDressed(f, phase, gold);
    const top = pompomInk(f);
    d = { ...all, ink: all.ink.map((c, i) => (f.ink[i] === HIM_INK.W && i !== top ? plain.ink[i] : c)) };
    m.set(f, d);
  }
  return d;
}
// --- The feather in his belt (order 154, ADR 0146) ---------------------------------------------------------------------------------

/** Whether he has it: from Ekeberg on, in every level (`feathered` in `raven/story.ts`); asked as a level begins, so it never comes or goes while he plays. */
export const belt = { feather: false, /** The wind is back (order 157): it stirs. */ stirs: false };
/**
 * The other raven's, tucked in at his back: a pale quill and a black vane, up and out behind him past the cape, five pixels. It sits by his belt and
 * nowhere else, the same in every pose: it does not stir, whatever he does and whatever blows, till the brother is home; then it goes with the wind as anything
 * does that is light, over (1) and up again (2). From the buckle, in pixels; where a pose hides the buckle, from
 * where it would be.
 */
const QUILL: readonly (readonly (readonly [x: number, y: number, ink: keyof typeof QUILL_INK])[])[] = [
  [[-6, -1, "q"], [-7, -2, "k"], [-8, -3, "k"], [-7, -3, "S"], [-8, -4, "k"]],
  [[-6, -1, "q"], [-7, -1, "k"], [-8, -2, "k"], [-7, -2, "S"], [-8, -3, "k"]],
  [[-6, -1, "q"], [-7, -2, "k"], [-7, -3, "k"], [-6, -3, "S"], [-7, -4, "k"]]
];
/** A breath of wind now and then: of four seconds the feather stirs in a little more than one, and never in two alike. */
const BREATH = { every: 240, blows: 76, beat: 9 } as const;
export function stirsAt(t: number): 0 | 1 | 2 {
  const k = (t + 40 * Math.sin(Math.floor(t / BREATH.every) * 2.3)) % BREATH.every;
  return !belt.stirs || view.reduced || k < 0 || k >= BREATH.blows ? 0 : ([1, 0, 1, 2, 1, 0, 2, 1, 0] as const)[Math.floor(k / BREATH.beat) % 9];
}
/** Its vane, the light in it, and the bare quill: as on the boards of the deck (`raven/once.ts`). */
export const QUILL_INK = { k: "#14121a", S: "#8f97c4", q: "#e6e0ee" } as const;
const HID = new Map<Frame, readonly [number, number]>([[HIM.sit, [6, 13]], [HIM.sitBack, [6, 13]], [HIM.sitForward, [6, 13]], [MOTION.crouch, [5, 11]], ...[MOTION.ground, MOTION.groundBreath, MOTION.groundGlance].map((f) => [f, [6, 13]] as const)]);
const quills = [new Map<Frame, Frame>(), new Map<Frame, Frame>(), new Map<Frame, Frame>()] as const;
export function quilled(f: Frame, how: 0 | 1 | 2 = 0): Frame {
  let d = quills[how].get(f);
  // (Flat on his back he lies on it.)
  if (!d) quills[how].set(f, (d = f === DOWN.flat ? f : tuck(f, how)));
  return d;
}
/** A frame as he wears it now. */
export const worn = (f: Frame, t = 0) => (belt.feather ? quilled(f, stirsAt(t)) : f);
function tuck(f: Frame, how: 0 | 1 | 2): Frame {
  let at = HID.get(f) ?? null;
  for (let i = 0; i < f.runs.length && !at; i += 4) if (f.ink[f.runs[i + 3]] === HIM_INK.n) at = [f.runs[i], f.runs[i + 1]];
  if (!at) return f;
  const of = Object.keys(QUILL_INK);
  const ink = [...f.ink, ...Object.values(QUILL_INK)];
  // (Inside the room the page keeps round him, `MARGIN`: a skid leans his belt back a pixel.)
  const [x, y] = [Math.max(at[0], 5), at[1]];
  const runs = [...f.runs, ...QUILL[how].flatMap(([dx, dy, k]) => [x + dx, y + dy, 1, f.ink.length + of.indexOf(k)])];
  return { ...f, ink, runs: Int16Array.from(runs), x0: Math.min(f.x0, x - 8), y0: Math.min(f.y0, y - 4) };
}
/** Both tables as one, for his sheet on the page of every figure (`HIM_ROWS` names its rows). */
export const SHEET = { ...HIM, ...MOTION, ...DOWN };

// --- Picking a frame ---------------------------------------------------------------------------------------------------------------

/** What the page knows of him in motion, beyond the kit's `HimState`: all of it read from the rules and his body's own numbers. */
export interface Motion extends HimState {
  /** His body's own full run (px a step): `feelOf(b).move.run`. */
  run: number;
  /** His own time against the classic body's in this flight: his body's (1 or K), or 1 in a flight the world sent him on (ADR 0059). */
  pace: number;
  /** His own speed across the ground under him (px a step): his speed less a belt's. */
  own: number;
  /** The grip of the ground under him (1 plain, under 1 ice, 0 the inrun), or null in the air. */
  grip: number | null;
  /** Pixels he has walked by himself since he set off (the run's frames go by it, `STRIDE` a frame). */
  trod: number;
  /** A skid: none, a stop at a run (braking the way he faces), or a turn at one (sliding the way he no longer faces). */
  skid: "" | "stop" | "turn";
  /** How far his last landing dropped (px, from the top of his flight). */
  drop: number;
  /** He went up in this flight (a jump, a bounce, a throw): only then is the top of it a top. */
  rose: boolean;
  /** Steps since the feather's jump in the air; since a dash ended; since he jumped from the ground (or the feather's jump). */
  feather: number;
  dashEnd: number;
  jumped: number;
  /** The first step he slows from a run: he holds his stride (a skid follows if he slows on). */
  braking: boolean;
  /** He has walked since he landed (his landing is a dip then, never the squash that stands his feet still). */
  walked: boolean;
  /** On his landing's own step he was going the way he faces (order 75): that landing is the dip, else the squash, never both. */
  across: boolean;
  /** The snappy body's eight (order 94): its frame, counted on by the ground he covers each step (feel's `moving`). */
  leg: number;
  /** Steps since his facing turned on the ground from a stand (order 94): the step it turns, he is half round. */
  turned: number;
  /** Steps he has stood still on the ground (order 94): his breath comes after a moment of it. */
  stood: number;
  /** Something that hurts is near him (`threatNear`, order 94): he holds his breath. */
  threat: boolean;
  /** The level is won and the sky over it is his (order 137, `LevelDef.skyEnd`): standing, he looks up at it. */
  gaze?: boolean;
}

/**
 * Order 94's drawing, on (ADR 0076): the run of eight, the take-off, the standing turn, the idle after a moment standing and the
 * shake that decays. `?debug&motion=0` turns all of it off, for comparing: order 73's run of four, the idle from the first step he
 * stands, the fixed shake. A switch of feel's file alone (read here, as the mix's is), so the first script reads nothing of it.
 */
export const MOTION94 = { on: !(typeof location !== "undefined" && ((q) => q.has("debug") && q.get("motion") === "0")(new URLSearchParams(location.search))) };

/** A landing from this high or more shows (the short hop, a stair or a dash's end show none); from `deep` it is a deep one. */
export const LAND = { least: 16, deep: 3 * 16 };
/** Steps a landing's dip lasts at a run: about three of his strides at most, so it is over long before he is a tile on. */
export const DIP_STEPS = { low: 3, high: 4 };
/** The top of a jump, for the classic body's speed up or down (px a step); a stretch while it rises faster than this. Times his pace. */
export const TOP_SPEED = 1;
export const STRETCH_SPEED = 3.5;
/** The fewest steps a pose of a moment (a skid, the stretch as a jump begins) shows: shorter, it is never seen. */
export const LEAST_STEPS = 3;

/** The run's frame by the distance he has walked himself: a frame every `STRIDE` pixels, from the stride he sets off in. */
export const strideFrame = (trod: number) => Math.floor(Math.max(0, trod) / STRIDE) % 4;
/** Steps standing before his breath begins (order 94): it was by the clock, so it could come the step he stopped. */
export const BREATH_AFTER = 30;

/**
 * The frame for his body and state (order 73; the kit's `himFrame` before it). Reduced motion keeps every pose (they say what he is
 * doing) but no squash or stretch: no landing's squash or dip, no stretch going up.
 */
export function motionFrame(b: Body, s: Motion): Frame {
  if (s.entering) return HIM.push;
  if (s.thrown) return HIM.hurt;
  if (s.seated) return s.slope > 0.3 ? HIM.sitBack : s.slope < -0.3 ? HIM.sitForward : HIM.sit;
  if (s.dashing) return MOTION.dashLow;
  if (s.shield) return HIM.shield;
  if (!b.onGround) {
    const vy = b.vy / s.pace;
    // The dash's last step (it ends inside it), and the step in the air a dash on the ground leaves him: still the dash.
    if (s.dashEnd < 1 || (!s.rose && s.dashEnd < 2 && vy <= TOP_SPEED)) return MOTION.dashLow;
    // The step his own jump takes him up (order 94): the take-off, already rising; never before the press, never as he rises after it.
    if (s.jumped < 1 && vy < 0 && !s.reduced && MOTION94.on) return MOTION.takeoff;
    if (s.feather < 40 && vy < -TOP_SPEED) return MOTION.feather;
    // Stretched going up fast, and for the first steps of any jump (a short hop's too), so it is seen.
    // (With order 94's take-off on the jump's own step, the stretch has the three after it.)
    if ((vy < -STRETCH_SPEED || (s.jumped < LEAST_STEPS + (MOTION94.on ? 1 : 0) && vy < -TOP_SPEED)) && !s.reduced) return MOTION.stretch;
    if (vy < -TOP_SPEED) return HIM.rise;
    // Off an edge, he never went up: no top, he falls.
    if (vy <= TOP_SPEED && s.rose) return HIM.apex;
    return MOTION.fallUp;
  }
  if (s.skid) return s.skid === "turn" ? MOTION.skidBack : MOTION.skid;
  // A turn from a stand (order 94): one step half round, then the new way's stand or run.
  if (s.turned < 1 && MOTION94.on) return MOTION.turn;
  if (s.grip === 0 && Math.abs(b.vx) > 0.2) return MOTION.crouch;
  // His stride, both feet down, on the first step he slows from a run: a skid comes on the next if it is a stop.
  const k = s.braking ? 0 : strideFrame(s.trod);
  // The snappy body's eight (order 94): the frame by the ground he covers, counted a step at a time (braking at 0.6 px it holds).
  const eight = s.pace > 1 && MOTION94.on;
  const k8 = s.leg;
  // Walking is going the way he faces: slid back the other way (a knock), his feet do not run.
  const walking = s.walking && s.own * b.facing > 0;
  if (!s.reduced && s.drop >= LAND.least) {
    const deep = s.drop >= LAND.deep;
    // Which of the two is picked on the landing's own step, by his speed across then (order 75): landing at a run, the dip while he runs
    // on; landing standing, the squash until he walks, and then his run (it showed a step or two of the squash and then the dip).
    if (s.across) {
      if (walking && s.landed < (deep ? DIP_STEPS.high : DIP_STEPS.low))
        return eight ? (deep && s.landed < 2 ? MOTION.leanDipDeep : MOTION.leanDip)[k8] : (deep && s.landed < 2 ? MOTION.dipDeep : MOTION.dip)[k];
    } else if (!s.walked && s.landed < (deep ? LAND_STEPS.high : LAND_STEPS.low)) return deep ? HIM.landDeep : HIM.land;
  }
  // The snappy body runs leaning, from its first step (a full run in two): no walk-up it has no time for, and no lean that comes and goes.
  if (walking) return eight ? MOTION.lean[k8] : s.pace > 1 ? MOTION.lean4[k] : HIM.run[k];
  if (s.gaze) return Math.floor(s.t / 30) % 2 ? MOTION.lookUpBreath : MOTION.lookUp;
  // His idle, the breath and the blink (order 94): only after a moment standing, and held while something that hurts is near; from the
  // first step he stood until then. Both still go by the clock, the blink at the breath's turn, so with reduced motion his drawing never
  // comes back to a picture it left (`render/reduced.test.ts`).
  const idle = !MOTION94.on || (s.stood >= BREATH_AFTER && !s.threat);
  const breath = idle && Math.floor(s.t / 30) % 2 === 1;
  const k2 = s.t % 360;
  const blink = idle && ((k2 >= 205 && k2 < 211) || k2 >= 354);
  return breath ? (blink ? HIM.breathBlink : HIM.breath) : blink ? HIM.blink : HIM.stand;
}

