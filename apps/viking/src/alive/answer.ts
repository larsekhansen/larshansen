import { view } from "@larshansen/pixelkit/paint";
import type { Enemy } from "../game/enemies";
import { FOE_INK, GULL, HEELS, PIGEON, RAT, SHADES, mark } from "./foes";
import { frame, type Frame, type Piece } from "./frames";
import { part } from "./notice";

// What they look like while they answer him (order 149, ADR 0134; the rules are `game/answer.ts`). Each frame is drawn at its own size,
// its feet at the enemy's feet, facing right; the outline is what is read at a phone's size, so each thing an enemy does has another one
// than it walks or flies in. Glam marks as in every look: gone from the natural self, and what flies off when it is landed on.
//
// They come with the levels that have such enemies, not with the first script: `acts` is put on the looks here.

/** Which of `n` frames it is at, `per` steps to each: with reduced motion the first, held still. */
const beats = (age: number, per: number, n: number) => (view.reduced ? 0 : Math.floor(age / per) % n);
const fig = (name: string, rows: readonly string[], ...more: Piece[]): Frame => frame(name, FOE_INK, part(rows), ...more);
const HEADBAND = (x: number, y: number) => mark(["NNN"], x, y);

// --- The pigeon: down on its belly; up, wings clapping over its back; and down again with its wings held up -------------------------------
export const PIGEON_ACTS = {
  duck: [
    fig("pigeon, ducking", [
      "..l..........", //
      "..mMl........",
      "...mMM..MMm..",
      ".mMMMMMmWWWm.",
      "mmmddmmmWlWOa",
      "dmmmmddmWWWO.",
      ".dddddddmoo..",
      "...pp..pp...."
    ], HEADBAND(8, 2)),
    fig("pigeon, about to go", [
      ".............", //
      ".lmM.....MMm.",
      "..mMMM..mWWWm",
      ".mMMMMMmmWlWOa",
      "mmmddmmmgWWWO",
      "dmmmmddmmoo..",
      ".ddddddd.....",
      "...pp..pp...."
    ], HEADBAND(9, 1))
  ],
  up: [
    fig("pigeon, clapping up", [
      ".lm.....lm.......", //
      ".mMM...mMM.......",
      "..mMMm.mMMM.MMM..",
      "...dmMMmMMmmeelm.",
      "....dmMMMMmmWWlOa",
      "..mMMMMMMMmmmmmO.",
      "dmmMMMMMMMmmgo...",
      "ddmmmMMMMMMgGOo..",
      ".ddmmmmmmmmOOoo..",
      "....dddddddoo....",
      "......p..p.......",
      ".....p..p........"
    ], HEADBAND(12, 2)),
    fig("pigeon, wings level", [
      ".................", //
      ".................",
      "............MMM..",
      "...........meelm.",
      "lmmMMMMMMM.mWWlOa",
      ".ddmMMMMMMMmmmmO.",
      "dmmddmmMMMmmgo...",
      "ddmmmMMMMMMgGOo..",
      ".ddmmmmmmmmOOoo..",
      "....dddddddoo....",
      "......p..p.......",
      ".....p..p........"
    ], HEADBAND(12, 2)),
    fig("pigeon, wings down", [
      ".................", //
      ".................",
      "............MMM..",
      "...........meelm.",
      "...........mWWlOa",
      "...MMMMMMMmmmmmO.",
      "dmmMMMMMMMmmgo...",
      "ddmmMMMmMMMgGOo..",
      ".dddMMMmmMMMOoo..",
      "...dmMM.dmMM.....",
      "..dmMm...dmMm....",
      "..lmm.....lmm....",
      "...l........l...."
    ], HEADBAND(12, 2))
  ],
  fall: [
    fig("pigeon, coming down", [
      ".lm.........ml.", //
      ".mMM.......MMm.",
      ".dmMMm...mMMMd.",
      "..dmMMMMMMMmd..",
      "....mMMMMMMMM..",
      "....mMMMMmeelm.",
      "....mmMMMmWWlOa",
      "...dmmMMMmmmmO.",
      "...dmmmmmmgGo..",
      "..ddmmmmmOOo...",
      ".ddd.mmmmoo....",
      ".dd..p...p.....",
      "....pp..pp....."
    ], HEADBAND(10, 4)),
    fig("pigeon, coming down, wings out", [
      "...............", //
      "...............",
      "lmMMm.....mMMml",
      ".ddmMMMMMMMmdd.",
      "....mMMMMMMMM..",
      "....mMMMMmeelm.",
      "....mmMMMmWWlOa",
      "...dmmMMMmmmmO.",
      "...dmmmmmmgGo..",
      "..ddmmmmmOOo...",
      ".ddd.mmmmoo....",
      ".dd..p...p.....",
      "....pp..pp....."
    ], HEADBAND(10, 4))
  ]
};
PIGEON.acts = (e, t) => {
  const age = t - e.act!.at;
  switch (e.act!.as) {
    case "duck":
      return { f: PIGEON_ACTS.duck[age < 6 ? 0 : 1], w: 13, h: 8 };
    case "rise":
    case "hover":
    case "cross":
      // Two beats a third of a second going up, its legs hanging under it.
      return { f: PIGEON_ACTS.up[[0, 1, 2, 1][beats(age, e.act!.as === "rise" ? 3 : 4, 4)]], w: 17, h: 11 };
    case "fall":
      return { f: PIGEON_ACTS.fall[beats(age, 5, 2)], w: 15, h: 13 };
    default:
      // Its wings folded, its feathers shaken into place.
      return age < 5 ? { f: PIGEON_ACTS.fall[1], w: 15, h: 13 } : age < 14 ? { f: PIGEON_ACTS.duck[1], w: 13, h: 8 } : null;
  }
};

// --- The gull: its long call hanging in the air, wings out as far as they go; and its dive ------------------------------------------------
export const GULL_ACTS = {
  cry: [
    fig("gull, bowing to its call", [
      "........................", //
      ".llWM..............MWll.",
      "..ddMMMMM......MMMMMdd..",
      "....ddmmMMMWWMMMmmdd....",
      ".......dmWWWWWWmd.......",
      ".........WWWWWWWW.......",
      ".........wWWWWWWlW......",
      ".........wwWWWWWlleO....",
      "..........wwww.WWWOO....",
      "...........ww.....O....."
    ], mark(["NNN.n"], 13, 4)),
    fig("gull, crying", [
      "................OO..OO..", //
      "ll..............WOppO.ll",
      "lWMM...........WWWpO.MWl",
      ".dMMMM........WWelWMMMd.",
      "..ddmMMMMM...WWWWMMMdd..",
      ".....ddmmMMMWWWWMmdd....",
      "........ddmWWWWWd.......",
      ".........wWWWWWW........",
      ".........wwWWWw.........",
      "..........wwww..........",
      "...........ww..........."
    ], mark(["Nn", "NN"], 12, 2)),
    fig("gull, crying, wings pressed", [
      "..................O.....", //
      ".................OOpOO..",
      "................WOpOO...",
      "ll.............WelW....l",
      "lWMMMM........WWWWMMMMWl",
      ".ddmmMMMMMM..WWWWMMMmdd.",
      "....dddmmmMMWWWWMmdd....",
      ".........wWWWWWW........",
      ".........wwWWWw.........",
      "..........wwww..........",
      "...........ww..........."
    ], mark(["Nn", "NN"], 12, 3))
  ],
  dive: [
    fig("gull, stooping", [
      "ll...............", //
      "lWMl.............",
      ".dMMM..ll........",
      ".wdMMMMMl........",
      "..wwMMMMm........",
      "..wWWMMMMm.......",
      "...wWWWWWmW......",
      "....wWWWWWWW.....",
      "......wWWWWWW....",
      ".......wwWWWlWO..",
      ".........wWWWeOO.",
      "............W.oo."
    ], mark(["NNn"], 11, 7)),
    fig("gull, stooping, flatter", [
      ".................", //
      ".................",
      ".ll..............",
      ".lWMMM...........",
      "...dMMMMMml......",
      "w..wdMMMMMMWWW...",
      "wwwWWWMMMMWWWWW..",
      "..wwWWWWWWWWWelO.",
      "....wwwWWWWWWWoO.",
      ".......wwwwww..o."
    ], mark(["NNn"], 11, 4)),
    fig("gull, skimming", [
      "............WWW..", //
      "w....WWWWWWWWWelO",
      "wwwwMMMMMMMWWWWoO",
      "llWMMMMMMMMWWWw..",
      ".lldddmmmmwww....",
      ".....ddd........."
    ], mark(["n.N", ".NN"], 10, -1))
  ]
};
GULL.acts = (e, t) => {
  const a = e.act!;
  const age = t - a.at;
  if (a.as === "cry") return { f: GULL_ACTS.cry[age < 10 ? 0 : 1 + beats(age - 10, 7, 2)], w: 24, h: 9 };
  // How steep it goes now, and not how long it has: nose down, flatter, flat over the ground.
  if (a.as === "dive") {
    const left = (a.y1 - e.y) / Math.max(1, a.y1 - a.y0);
    return left > 0.45 ? { f: GULL_ACTS.dive[0], w: 17, h: 10 } : left > 0.12 ? { f: GULL_ACTS.dive[1], w: 17, h: 9 } : { f: GULL_ACTS.dive[2], w: 17, h: 7 };
  }
  return a.as === "climb" && age < 9 ? { f: GULL_ACTS.dive[2], w: 17, h: 7 } : null;
};

// --- The rat: up on its hind legs; flat out; and small -----------------------------------------------------------------------------------
export const RAT_ACTS = {
  sit: [
    fig("rat, sitting up", [".....pp......", "....mpeWWm...", "....mmWWlmm..", "....mmmmmmmp.", ".....dmm.....", "....dMMmppp..", "....dMMmm....", "...ddMmmm....", "...ddmmmmm...", "..ddd.ppp...."], mark(["nll"], 6, 0), part([".......p", "pp.....p", "..pppppp"], -5, 7)),
    fig("rat, sitting up, paws down", ["....p........", "...pppeWWm...", "....mmWWlmm..", "....mmmmmmmp.", ".....dmm.....", "....dMMmp....", "....dMMmmpp..", "...ddMmmm....", "...ddmmmmm...", "..ddd.ppp...."], mark(["nll"], 6, 0), part(["......pp", "pp...pp.", "..ppp..."], -5, 7))
  ],
  bolt: [
    fig("rat, bolting, stretched", ["..................", "............p.....", "..dMMMMMMMmpWm....", "ddmmmmmmmmmmWlmm..", ".ddmmmmmmmmmmmmmp.", ".dddddddddddmdd...", "pp..p........p.pp."], mark(["nl"], 11, 1), part(["ppp......", "...pppppp"], -8, 2)),
    fig("rat, bolting, gathered", ["....MMMM..........", "...dMMMMMm..p.....", "..ddmmmmmmmpWm....", "..ddmmmmmmmmWlmm..", "...dddmmmmmmmmmmp.", ".....dppdpp.ddd...", "......ppp.pp......"], mark(["nl"], 11, 1), part(["......ppp", "pppppp..."], -8, 2))
  ],
  cower: [
    fig("rat, making itself small", ["...M.M.M..p..", "..MmMMmMmpWWm", ".dmMMMMmmmWlmp", ".ddmmmmmmmmmm.", ".ddmmmmmmppm..", "..ddddddd.pp.."], mark(["nl"], 9, 0), part(["pp...", "..ppp"], -4, 4)),
    // It shakes.
    fig("rat, making itself small, shaking", ["..M.M.M...p..", "..mMMmMMmpWWm", ".dmMMMMmmmWlmp", ".ddmmmmmmmmmm.", ".ddmmmmmmppm..", "..ddddddd.pp.."], mark(["nl"], 9, 0), part(["pp...", "..ppp"], -4, 4))
  ]
};
RAT.acts = (e, t) => {
  const age = t - e.act!.at;
  if (e.act!.as === "sit") return { f: RAT_ACTS.sit[beats(age, 7, 2)], w: 13, h: 10 };
  if (e.act!.as === "bolt") return { f: RAT_ACTS.bolt[beats(age, 4, 2)], w: 18, h: 7 };
  return { f: RAT_ACTS.cower[age % 90 < 40 ? beats(age, 5, 2) : 0], w: 13, h: 6 };
};

// --- The guard: a boot swung out, the heels together with a bang, a parade march, and arms presented -------------------------------------
// The outline over a pale wall is two pixels thick and fills every narrow gap, so what tells is what stands out: the bayonet over his cap,
// behind him as he marches and before his nose as he presents arms, and his legs, apart or as one.
const CAP = ["....GGGG.", ".MMMMMMG.", ".mmmmmmm.", ".ddmmmmd."];
const HEAD = { front: ["OOOOWlO..", "OOOOOOOO.", ".oOOOO..."], back: ["lWOOOOO..", "OOOOOOOO.", ".oOOOO..."] };
const COAT = ["MMmmmmMM", "MmmmmdWm", ".Mmmdmm.", ".mmmdWm.", ".llllWl.", ".mmmdmm."];
const PADS = ["NN......NN", "nN......Nn"];
/** His rifle and the hand on it, from the bayonet's tip down: at his shoulder behind him; or upright before his nose. */
const RIFLE = [..."aaammmmmmmOmm"];
const LEGS = {
  shut: [".llll..", ".llll..", ".mmmmm."],
  // A boot swung out before him, and a step.
  out: [".ll.lll...", ".ll...lll.", ".mm.....m.", "dmm......."],
  over: [".ll.ll.", "ll...ll", "mm...mm", "ddd..ddd"]
};
const guard = (name: string, legs: readonly string[], up: number, present = false, eyes: keyof typeof HEAD = "front", shades: Piece = mark(SHADES, 6, 5 - up)): Frame =>
  frame(
    name,
    FOE_INK,
    part(legs, 4, 13 + (legs.length < 4 ? 1 : 0)),
    // (The bayonet stands over his cap beside it: he is landed on where his head is drawn.)
    part(present ? RIFLE.slice(1) : RIFLE, present ? 14 : 1, -1 - up),
    part(CAP, 3, 1 - up),
    part(HEAD[eyes], 4, 5 - up),
    part(COAT, 3, 8 - up),
    // Presenting arms his hands are at the rifle; else one hangs at the seam of his trousers and one is under the butt.
    ...(present ? [part(["mmO", "...", "mmO"], 11, 8 - up)] : [part(["m", "m", "O"], 11, 9 - up), part(["OM"], 1, 10 - up)]),
    ...(up ? [part([".llll."], 4, 14 - up)] : []),
    mark(PADS, 2, 8 - up),
    shades
  );
export const GUARD_ACTS = {
  heels: [guard("guard, a boot swung out", LEGS.out, 0), guard("guard, his heels together", LEGS.shut, 0)],
  march: [guard("guard, on parade 1", LEGS.out, 0), guard("guard, on parade 2", LEGS.shut, 0), guard("guard, on parade 3", LEGS.over, 0), guard("guard, on parade 4", LEGS.shut, 0)],
  // He looks straight before him; only his eyes, over his shades, go with him.
  stand: [guard("guard, presenting arms", LEGS.shut, 0, true), guard("guard, presenting arms, his eyes back", LEGS.shut, 0, true, "back", mark(["llln"], 5, 4))]
};
/** Akershus's guard as he answers him; `him`: the middle of him, for the guard's eyes. */
export function guardActs(e: Enemy, t: number, him?: number) {
  const a = e.act!;
  const age = t - a.at;
  const G = GUARD_ACTS;
  const f = a.as === "heels" ? G.heels[age < HEELS ? 0 : 1] : a.as === "march" ? G.march[beats(age, 8, 4)] : G.stand[him !== undefined && (him - e.x) * e.dir < -4 ? 1 : 0];
  return { f, w: 15, h: 17 };
}
