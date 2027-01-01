import { CELS, type Cel } from "./homeward";
import { Plate, Shape } from "./ink";
import type { Job, Painted } from "./painter";
import { besideThere, caller, CALLED, CALLS, near, row, type Sits } from "./park";
import { MIENS, type Mien } from "./viking";
import { beside, bench, pair, wide } from "./where";
import { over, seat, sits, stirs, talks, two, hip, whole } from "./board";
import { BROTHERS, OURS, type Face } from "./ravens";
import { HOME, type Lang } from "./said";
import { SPRITES } from "./live";
import { balloon, letters, outline } from "./words";
import { inkRows, width } from "../render/letters";
import { LINE, PAPER } from "./colours";

// Who paints the way home (order 157, ADR 0156), in a worker of its own. What stands still in a picture is painted once; and of the others that belong to it only
// what is different is sent, so that a beak that opens is a beak and not a screen.

/** What a picture's first is, whole, before the one who moves is in it; and then each of them with him. */
interface Scene {
  there(p: Plate): void;
  cel(p: Plate, cel: Cel, lang: Lang): void;
}
const all = (p: Plate) => ({ x: 0, y: 0, w: p.w, h: p.h });

const F = OURS;
/** He means to, and cannot: how he holds himself. */
const BEAK: Readonly<Record<string, Sits>> = {
  shut: { face: { ...F.worried, look: [0.5, 0.35] } },
  blink: { face: { ...F.worried, look: [0.5, 0.35], open: 0.06 } },
  in: { face: { ...F.worried, open: 1.2, throat: 0.5, gape: 0.06, look: [0.5, 0.1] }, turn: -0.07, at: [-2, -3] },
  half: { face: { ...F.worried, open: 1.2, throat: 0.1, gape: 0.3, crown: 0.3, look: [0.6, 0] }, turn: -0.11, at: [0, -5] },
  open: { face: { ...F.worried, open: 1.3, throat: -0.5, gape: 0.62, crown: 0.6, look: [0.6, -0.1] }, turn: -0.16, at: [2, -7] },
  shake: { face: { ...F.worried, open: 1.3, throat: -0.2, gape: 0.52, crown: 0.75, look: [0.6, -0.1] }, turn: -0.13, at: [1, -6] },
  swallow: { face: { ...F.empty, white: 0, open: 0.5, throat: -0.6, look: [0.3, 0.7] }, turn: 0.12, at: [-2, 5] },
  you: { face: { ...F.worried, open: 1.15, look: [-0.05, 0.05] }, turn: 0.03, at: [0, 2] }
};
const ROW: Readonly<Record<string, Sits>> = {
  listens: { face: { ...F.worried, open: 1.25, look: [0.6, -0.5] }, turn: -0.2, at: [0, -3] },
  blinks: { face: { ...F.worried, open: 0.06 }, turn: -0.2, at: [0, -3] },
  strains: { face: { ...F.worried, open: 1.35, look: [0.7, -0.35], crown: 0.9 }, turn: -0.02, at: [-13, -15] },
  there: { face: { ...F.worried, open: 1.3, look: [0.6, -0.5], crown: 0.5 }, turn: -0.3, at: [0, -6], away: true },
  tilts: { face: { ...F.worried, open: 1.2, look: [0.3, -0.6], crown: 0.3 }, turn: -0.56, at: [6, -2] },
  brother: { face: { ...F.worried, open: 0.9, look: [0.7, 0.7] }, turn: 0.3, at: [-4, 6] },
  low: { face: { ...F.empty, white: 0, open: 0.5, look: [0.4, 0.9] }, turn: 0.5, at: [-6, 14] },
  away: { face: { ...F.empty, white: 0, open: 0.5, look: [0.4, 0.8] }, turn: 0.34, at: [-2, 12], away: true },
  awayblinks: { face: { ...F.empty, white: 0, open: 0.05 }, turn: 0.34, at: [-2, 12], away: true },
  hears: { face: { ...F.afraid, open: 1.35, white: 0, crown: 1, look: [0.2, 0.1], gape: 0.12 }, turn: -0.06, at: [0, -6], away: true },
  down: { face: { ...F.worried, open: 1.3, white: 0, crown: 0.7, look: [0.3, 1], gape: 0.14 }, turn: 0.86, at: [-10, 16] }
};
const DRY: Face = { ...F.dry, look: [0.35, 0.85], open: 0.68 };

const G = BROTHERS;
/** The feather in his belt, how far it has gone over; and what the other one does meanwhile. */
const HIP: Readonly<Record<string, readonly [number, { lifts?: number; wakes?: number }]>> = {
  still: [0, {}], stirs: [0.16, {}], lifts: [0.34, {}], flies: [0.56, {}], crown: [0, { lifts: 1.1 }], crowns: [0, { lifts: 2.3 }], opens: [0, { wakes: 1 }], wakes: [0, { wakes: 2 }]
};
/** One who has slept in a chair, and one who will not say what he has been doing. */
const SLEPT: Face = { ...G.tipped, open: 0.72, low: 0.2, brow: 0.5, crown: 1.9, look: [0.5, -0.1] };
const PAIR: Readonly<Record<string, readonly [brother: Sits, ours: Sits, who: "brother" | "ours" | null, said: keyof typeof HOME | null]>> = {
  worked: [{ face: { ...SLEPT, gape: 0.16 }, turn: -0.04 }, { face: { ...F.worried, open: 1.3, look: [0.55, 0.15] }, turn: 0.03, at: [-5, 2] }, "brother", "worked"],
  what: [{ face: { ...G.tipped, crown: 1.6, look: [0.45, -0.1] }, turn: 0.1, at: [0, 2] }, { face: { ...F.dry, look: [-0.55, -0.35], gape: 0.1 }, turn: -0.12, at: [0, -3] }, "ours", "what"],
  forget: [{ face: { ...G.glad, crown: 1.4, look: [-0.5, -0.35], gape: 0.12 }, turn: -0.16, at: [-3, -2] }, { face: { ...F.dry, look: [0.5, 0.05], open: 0.5 }, turn: 0.02 }, "brother", "forget"]
};
const BOARD: Readonly<Record<string, readonly [Sits, Sits]>> = {
  both: [{ face: { ...G.glad, look: [0.5, 0.55], open: 0.92, low: 0.1, crown: 1 }, turn: 0.62 }, { face: { ...F.dry, look: [0.5, 0.6], open: 0.72 }, turn: 0.66 }],
  blinks: [{ face: { ...G.glad, look: [0.5, 0.55], open: 0.92, low: 0.1, crown: 1 }, turn: 0.62 }, { face: { ...F.dry, open: 0.04 }, turn: 0.66 }],
  glances: [{ face: { ...G.glad, look: [0.75, -0.3], open: 1, low: 0.05, crown: 1.3 }, turn: 0.5 }, { face: { ...F.dry, look: [0.5, 0.6], open: 0.72 }, turn: 0.72 }]
};
/** He sits, and has wanted to since the first day. They look at him. */
const WELL: Mien = { open: 0.6, brow: 0.35, tilt: 0.2, look: [0.1, -0.35], curve: 0.62, gape: 0, wide: 0.92, nod: -0.05 };
const AT_HIM: Sits = { face: { ...G.tipped, open: 1.3, look: [0.6, -0.4], crown: 1.5 }, turn: -0.3, at: [0, -2] };
const NOT_HIM: Sits = { face: { ...F.worried, open: 1.3, brow: 0.4, tilt: -0.1, look: [0.6, -0.4], crown: 0.3 }, turn: -0.28, at: [0, -2] };
const BENCH: Readonly<Record<string, readonly [Mien, Sits, Sits, said?: readonly [keyof typeof HOME, "brother" | "ours" | "viking"]]>> = {
  sits: [WELL, AT_HIM, NOT_HIM],
  blinks: [WELL, { ...AT_HIM, face: { ...AT_HIM.face, open: 0.05 } }, NOT_HIM],
  important: [{ ...MIENS.hm, look: [0.7, 0.45], brow: 0.8, tilt: 0.5, gape: 0.42, curve: 0 }, AT_HIM, NOT_HIM, ["important", "viking"]],
  nei: [{ ...MIENS.hm, gape: 0, look: [0.7, 0.4], brow: 0.5, tilt: 0.3 }, { ...AT_HIM, face: { ...AT_HIM.face, look: [0.6, 0.1] }, turn: 0 }, { face: { ...F.dry, gape: 0.1 }, turn: 0.02 }, ["nei", "ours"]],
  again: [{ ...MIENS.hm, gape: 0, look: [-0.5, 0.4], brow: 0.5, tilt: 0.3 }, { face: { ...G.glad, open: 1, low: 0.1, crown: 1.7, look: [0.6, 0], gape: 0.22 }, turn: -0.06, at: [3, -2] }, { face: F.dry, turn: 0.02 }, ["again", "brother"]],
};

/** And the last: the cap in his bill, and the cap on its first square. */
const LAST: Readonly<Record<string, readonly [Mien, Sits, Sits, 1 | 2]>> = {
  takes: [{ ...MIENS.down, curve: 0.15, look: [0.8, 0.6], open: 0.85, nod: 0.05 }, { face: { ...G.glad, open: 1, low: 0.1, crown: 1.3, look: [0.5, 0.5] }, turn: 0.4, at: [0, 4] }, { face: { ...F.dry, look: [0.5, 0.5] }, turn: 0.28, at: [0, -26] }, 1],
  puts: [{ ...MIENS.down, curve: 0.36, look: [0.8, 0.7], open: 0.8, nod: 0.06 }, { face: { ...G.glad, open: 1, low: 0.3, crown: 1.5, look: [0.5, 0.7] }, turn: 0.62, at: [0, 8] }, { face: { ...F.dry, look: [0.5, 0.6], open: 0.66 }, turn: 0.6, at: [0, -6] }, 2]
};

const SCENES: Record<string, Scene> = {
  beak: {
    there: (p) => besideThere(p, all(p), beside(all(p)), 0, true),
    cel: (p, c) => near(p, beside(all(p)), BEAK[c.slice(5)])
  },
  call: {
    there: (p) => besideThere(p, all(p), beside(all(p)), 0, false, false),
    cel(p, c) {
      const at = beside(all(p));
      caller(p, at, c === "call.out" ? CALLS : c === "call.breath" ? { ...CALLED, gape: 0.16, nod: -0.1 } : CALLED, c === "call.out");
      if (c !== "call.out") return;
      const [x, y] = at.side ? [330, 62] : [236, 250];
      balloon(p, { text: HOME.call.nb, x: at.X(x), y: at.Y(y), cell: at.side ? 3 : 4, most: 300 * at.u, to: at.side ? [at.X(112), at.Y(196)] : [at.X(244), at.Y(512)] });
    }
  },
  row: {
    there: () => undefined,
    cel: (p, c) => row(p, all(p), wide(all(p)), 0, { propped: true, sits: ROW[c.slice(4)], up: c === "row.hears" ? 16 : c === "row.down" ? 6 : 0 })
  },
  typisk: {
    there: (p) => besideThere(p, all(p), beside(all(p)), 0, true),
    cel(p, c, lang) {
      const at = beside(all(p));
      near(p, at, { face: c === "typisk.blinks" ? { ...DRY, open: 0.05 } : { ...DRY, gape: c === "typisk.one" ? 0.12 : 0.05 }, turn: 0.26, at: [-2, 8] });
      // What he thinks of it comes after what it is: a second balloon hung in the tail of the first, so that there is one string from both of them to one bill.
      const line = HOME.typisk[lang];
      const stop = line.indexOf(". ") + 1;
      const most = (at.side ? 345 : 300) * at.u;
      const to = at.side ? ([at.X(212), at.Y(158)] as const) : ([at.X(148), at.Y(408)] as const);
      balloon(p, { text: line.slice(0, stop), x: at.X(at.side ? 110 : 142), y: at.Y(at.side ? 42 : 236), cell: 2, most, to });
      if (c !== "typisk.one") balloon(p, { text: line.slice(stop + 1), x: at.X(at.side ? 162 : 145), y: at.Y(at.side ? 100 : 300), cell: 2, most, to });
    }
  }
};

Object.assign(SCENES, {
  hip: { there: (p) => hip(p, all(p)), cel: (p, c) => stirs(p, all(p), ...HIP[c.slice(4)]) },
  pair: {
    there: (p) => two(p, all(p)),
    cel(p, c, lang) {
      const [brother, ours, who, said] = PAIR[c.slice(5)];
      talks(p, all(p), brother, ours);
      const at = pair(all(p));
      const where = at.side ? { brother: [64, 74, 60, 168], ours: [286, 62, 290, 142] } : { brother: [112, 332, 126, 462], ours: [226, 300, 226, 416] };
      if (who && said) says(p, HOME[said][lang], at, where[who]);
    }
  },
  board: { there: (p) => whole(p, all(p)), cel: (p, c) => over(p, all(p), ...BOARD[c.slice(6)]) },
  bench: {
    there: (p) => seat(p, all(p), bench(all(p))),
    cel(p, c, lang) {
      const [m, brother, ours, said] = BENCH[c.slice(6)];
      const at = bench(all(p));
      sits(p, at, m, { brother, ours });
      const where = at.side ? { brother: [16, 50, 46, 104], ours: [360, 50, 322, 104], viking: [296, 26, 214, 100] } : { brother: [84, 326, 74, 420], ours: [280, 348, 292, 424], viking: [232, 244, 210, 420] };
      if (said) says(p, HOME[said[0]][lang], at, where[said[1]]);
    }
  },
  last: {
    there: (p) => seat(p, all(p), bench(all(p), true)),
    cel(p, c) {
      const [m, brother, ours, puts] = LAST[c.slice(5)];
      sits(p, bench(all(p), true), m, { brother, ours, puts });
    }
  }
} satisfies Record<string, Scene>);
/** A line in its balloon, its middle and the end of its tail as the picture has them. */
function says(p: Plate, text: string, at: { u: number; X(x: number): number; Y(y: number): number }, [x, y, tx, ty]: readonly number[]) {
  balloon(p, { text, x: at.X(x), y: at.Y(y), cell: Math.max(2, Math.round(at.u * 2)), most: 300 * at.u, to: [at.X(tx), at.Y(ty)] });
}

/** What is different in `p` from `was`: its box, and its pixels. */
function different(p: Plate, was: Plate): { x: number; y: number; w: number; h: number; px: Uint32Array } | null {
  let [x0, y0, x1, y1] = [p.w, p.h, -1, -1];
  for (let y = 0, i = 0; y < p.h; y++) for (let x = 0; x < p.w; x++, i++) if (p.px[i] !== was.px[i]) (x0 = Math.min(x0, x)), (x1 = Math.max(x1, x)), (y0 = Math.min(y0, y)), (y1 = y);
  if (x1 < 0) return null;
  const [w, h] = [x1 - x0 + 1, y1 - y0 + 1];
  const px = new Uint32Array(w * h);
  for (let y = 0; y < h; y++) px.set(p.px.subarray((y0 + y) * p.w + x0, (y0 + y) * p.w + x0 + w), y * w);
  return { x: x0, y: y0, w, h, px };
}
const bytes = (a: Uint32Array) => new Uint8ClampedArray(a.slice().buffer as ArrayBuffer);

/** A word, or a letter of one, with nothing round it: cream, and the ink's line outside. */
function word(text: string, cell: number): Plate {
  const [top, end] = inkRows(text);
  const p = new Plate(width(text) * cell + 2, (end - top) * cell + 2, 0);
  letters(p, text, 1, 1 - top * cell, cell, PAPER);
  const ink = new Shape(0, 0, p.w, p.h);
  p.px.forEach((c, i) => c && (ink.a[i] = 1));
  outline(p, ink, LINE);
  return p;
}

export function* paintPage({ w, h, lang }: Job): Generator<Painted> {
  let first: Plate | null = null;
  let there: Plate | null = null;
  let scene = "";
  for (const [n, cel] of CELS.entries()) {
    const name = cel.slice(0, cel.indexOf("."));
    const p = new Plate(w, h, 0xff100a0c);
    if (name !== scene) {
      there = new Plate(w, h, 0xff100a0c);
      SCENES[name].there(there);
    }
    p.px.set(there!.px);
    SCENES[name].cel(p, cel, lang);
    if (name !== scene) {
      scene = name;
      first = p;
      yield { n, px: bytes(p.px) };
    } else {
      const d = different(p, first!) ?? { x: 0, y: 0, w: 1, h: 1, px: p.px.slice(0, 1) };
      yield { n, ...d, px: bytes(d.px) };
    }
    // What flies over the pictures, before the first of them that needs it.
    if (cel === "beak.you") for (const [i, s] of SPRITES.entries()) {
      const q = word(s.text, s.cell);
      yield { n: CELS.length + i, x: 0, y: 0, w: q.w, h: q.h, px: bytes(q.px) };
    }
  }
}

const me = globalThis as unknown as { document?: unknown; WorkerGlobalScope?: unknown; onmessage: unknown; postMessage(m: unknown, move?: Transferable[]): void };
if (typeof me.document === "undefined" && typeof me.WorkerGlobalScope !== "undefined")
  me.onmessage = (e: MessageEvent<Job>) => {
    for (const p of paintPage(e.data)) me.postMessage(p, [p.px.buffer]);
  };
