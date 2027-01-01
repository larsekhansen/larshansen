import { LINE, PAPER, plumage } from "../page/colours";
import { frame } from "../page/frame";
import { Pen, Plate, cut, dither, hex, mix, rnd, wander, type Ink } from "../page/ink";
import { OURS, front, head, type Face } from "../page/ravens";
import { lokiHead, sweater, type Eyes } from "../page/loki";
import { MIENS, hisHead, hisShoulders, type Lit, type Mien } from "../page/viking";
import { balloon, letters, lines, outline } from "../page/words";
import { width } from "../render/letters";
import { overEars } from "./ears";
import { Sitter, UNLIT, byFire, unlit, wood } from "./firelight";
import { deck, edge, hall, park, slope } from "./near";
import { cranes, lake, market } from "./places";
import type { Set } from "./set";

// The two faces of a talk in a level (order 150, ADR 0137): what each of them does while a line stands, and how a face is painted. Nothing here knows
// the page: it is run in a worker of its own (`painter.ts`), and by the tests and the sheets in Bun.
//
// A face is a set of numbers (`Face` and `Mien` of the pages), so what is between two of them can be drawn too. When which face is shown: `acts.ts`.

type Two = readonly [number, number];
export interface RavenLook {
  face: Face;
  turn?: number;
  at?: Two;
  /** He looks straight at one (`AHEAD` in `acts.ts` names these). */
  both?: boolean;
  /** He has his back to whoever he says it to, and his bill out over what lies before them (order 156). */
  away?: boolean;
  /** On the lake behind him a ring has spread so far, 0 to 1 (order 156). */
  ring?: number;
}
/** Loki, when he has nothing on (order 157): his eyes, how far his head is bent, and where it is. */
export interface LokiLook {
  eyes: Eyes;
  nod: number;
  at: Two;
}
const f = (of: Face, more: Partial<Face>): Face => ({ ...of, ...more });
const m = (of: Mien, more: Partial<Mien>): Mien => ({ ...of, ...more });

/** Ours, in the first talk of them all: he has a brother who is away all night, and he has said for a hundred years that it is nothing. */
export const RAVEN = {
  // «Broren min kom ikke hjem i går.» He says it out over the water, and looks quickly to see who heard.
  over: { face: f(OURS.far, { open: 0.74, look: [0.55, -0.2], gape: 0.02 }), turn: -0.06 },
  tells: { face: f(OURS.far, { open: 0.8, look: [0.6, -0.12], gape: 0.3, throat: 0.35 }), turn: -0.03, at: [2, 0] },
  glances: { face: f(OURS.dry, { open: 0.72, brow: 0.12, tilt: 0.15, look: [0.66, 0.16] }), turn: 0.04, at: [2, 2] },
  // «Hm?»: he has to say it again, then? He does not.
  waits: { face: f(OURS.dry, { open: 0.5, look: [0.6, 0.1] }), turn: 0.02 },
  lid: { face: f(OURS.dry, { open: 0.26, low: 0.18, brow: -0.2, look: [0.6, 0.1] }), turn: 0.05, at: [0, 2] },
  // «Det hender.»: every feather up, and down again: what he does for a shrug. Then whether it was believed.
  shrugs: { face: f(OURS.dry, { open: 0.34, brow: 0.35, tilt: 0.05, look: [-0.2, -0.35], gape: 0.2, throat: 1, crown: 0.95 }), turn: -0.17, at: [-3, -7] },
  settles: { face: f(OURS.dry, { open: 0.44, brow: 0.08, look: [-0.35, -0.12], throat: 0.05, crown: -0.1 }), turn: -0.1, at: [-2, 1] },
  checks: { face: f(OURS.dry, { open: 0.6, brow: 0.25, tilt: 0.3, look: [0.72, 0.1], throat: -0.05 }), turn: -0.07 },
  // «Men nå er Loke i byen.»
  sharp: { face: f(OURS.bitter, { open: 0.72, low: 0.2, brow: -0.55, tilt: -0.8, pupil: 0.34, look: [0.1, -0.5], gape: 0.34, throat: 0.75, crown: 0.45 }), turn: -0.14, at: [3, -3] },
  town: { face: f(OURS.annoyed, { open: 0.86, low: 0.2, brow: -0.5, tilt: -0.7, pupil: 0.3, look: [-0.55, -0.3], gape: 0.02, throat: 0.6, crown: 0.3 }), turn: -0.2, at: [0, -2] },
  // «Broren min elsker sånt.»: it is out before he has thought, and all of it shows; then he has never said it.
  fond: { face: f(OURS.quiet, { open: 0.92, low: 0.3, brow: 0.5, tilt: 0.35, pupil: 0.72, look: [0.35, 0.05], gape: 0.14, throat: 0.5, crown: 0.25 }), turn: 0.13, at: [-2, 5] },
  fonder: { face: f(OURS.quiet, { open: 0.78, low: 0.42, brow: 0.6, tilt: 0.4, pupil: 0.76, look: [0.15, 0.1], gape: 0.04, throat: 0.4, crown: 0.2 }), turn: 0.2, at: [-4, 8] },
  caught: { face: f(OURS.dry, { open: 1.05, low: 0, brow: 0.3, tilt: 0.1, pupil: 0.42, look: [0.75, 0], throat: -0.6, crown: -0.5 }), turn: 0.02 },
  never: { face: f(OURS.dry, { open: 0.44, low: 0.2, brow: -0.25, tilt: -0.3, look: [-0.6, -0.3], throat: 0.2 }), turn: -0.16, at: [-2, -2] },
  // «Vi må hente ham.»: at last straight at him.
  asks: { face: f(OURS.empty, { open: 0.98, low: 0, brow: 0.5, tilt: 0.42, pupil: 0.62, look: [0, 0.05], white: 0, glint: true, throat: 0, crown: 0 }), both: true },
  asked: { face: f(OURS.empty, { open: 0.9, low: 0.06, brow: 0.25, tilt: 0.15, pupil: 0.56, look: [0, 0.12], white: 0, glint: true, throat: 0, crown: 0.1 }), both: true },
  // Slottet (order 151). «Vindr!», said again for one who ran past it: out over the town, and then he listens, a little too long.
  calls: { face: f(OURS.loud, { open: 0.9, low: 0, brow: 0.3, tilt: 0.2, pupil: 0.4, look: [0.3, -0.5], gape: 0.62, throat: 0.9, crown: 0.2 }), turn: -0.26, at: [2, -8] },
  listens: { face: f(OURS.far, { open: 1.08, low: 0, brow: 0.45, tilt: 0.3, pupil: 0.6, look: [0.6, -0.3], throat: -0.5, crown: -0.5 }), turn: 0.12, at: [4, -4] },
  // «Da skal han svare»: that is how it is done. He says it as one says when the tram goes; and looks where the answer should have come from.
  rule: { face: f(OURS.dry, { open: 0.66, brow: 0.1, tilt: 0.05, look: [0.62, 0.06], gape: 0.24, throat: 0.3 }), turn: -0.02, at: [1, 0] },
  due: { face: f(OURS.far, { open: 0.84, brow: 0.3, tilt: 0.25, look: [-0.5, -0.32], throat: -0.1 }), turn: -0.14, at: [-1, -3] },
  // «Samme vind.» flat; «Finere ord.» with his brother's own bill in the air.
  same: { face: f(OURS.dry, { open: 0.4, low: 0.16, brow: -0.15, tilt: -0.1, look: [0.6, 0.1], gape: 0.1, throat: 0.1 }), turn: 0.05, at: [0, 2] },
  posher: { face: f(OURS.annoyed, { open: 0.3, low: 0.05, brow: 0.75, tilt: 0.15, pupil: 0.44, look: [0.3, 0.55], gape: 0.2, throat: 1, crown: 0.9 }), turn: -0.32, at: [-2, -7] },
  // And when nobody looks: out there, for as long as it lasts.
  misses: { face: f(OURS.quiet, { open: 0.86, low: 0.08, brow: 0.75, tilt: 0.7, pupil: 0.76, look: [-0.42, -0.16], throat: -0.7, crown: -0.55 }), turn: 0.1, at: [-3, 6] },
  // Stortinget (order 152): he has flown at it, and it was not. It is nobody's business that he did; and he does say what it was.
  nei: { face: f(OURS.annoyed, { open: 0.62, low: 0.28, brow: -0.35, tilt: -0.2, pupil: 0.5, look: [0.1, -0.35], gape: 0.2, throat: 0.2, crown: 0.1 }), turn: -0.06, at: [-2, -1] },
  shut: { face: f(OURS.annoyed, { open: 0.5, low: 0.3, brow: -0.4, tilt: -0.2, pupil: 0.52, look: [0.05, -0.2], throat: 0, crown: 0 }), turn: 0, at: [-2, 1] },
  jotner: { face: f(OURS.dry, { open: 0.36, low: 0.22, brow: -0.2, tilt: -0.1, pupil: 0.52, look: [0.62, 0.1], gape: 0.26, throat: 0.35, crown: 0.2 }), turn: -0.1, at: [2, -2] },
  sour: { face: f(OURS.dry, { open: 0.42, low: 0.24, brow: -0.25, tilt: -0.15, pupil: 0.54, look: [-0.35, 0.05], throat: -0.1, crown: -0.2 }), turn: 0.06, at: [-3, 3] },
  // Middelalderparken (order 157). He sits in the front row, and what he looks at is not the stage. Then up, at the one who asks; and it costs him nothing to say
  // it but that it is not so: he remembers where his brother looked.
  front: { face: f(OURS.far, { open: 0.6, low: 0.16, brow: 0.05, tilt: 0.1, pupil: 0.6, look: [-0.5, 0.1], throat: -0.1, crown: -0.2 }), turn: 0.02, at: [-2, 3] },
  aside: { face: f(OURS.far, { open: 0.62, low: 0.16, brow: 0.1, tilt: 0.15, pupil: 0.6, look: [-0.72, 0.32], throat: -0.1, crown: -0.2 }), turn: 0.06, at: [-2, 4] },
  upat: { face: f(OURS.dry, { open: 0.84, low: 0.04, brow: 0.2, tilt: 0.2, pupil: 0.58, look: [0.6, -0.45], throat: 0, crown: -0.1 }), turn: -0.14, at: [0, -1] },
  asideat: { face: f(OURS.dry, { open: 0.6, low: 0.1, brow: 0.05, tilt: 0.05, pupil: 0.56, look: [0.15, -0.1], throat: 0, crown: -0.1 }), turn: 0.06, at: [-1, 3] },
  beside: { face: f(OURS.quiet, { open: 0.66, low: 0.12, brow: 0.6, tilt: 0.5, pupil: 0.72, look: [-0.7, 0.45], throat: -0.3, crown: -0.3 }), turn: 0.14, at: [-4, 6] },
  tellshim: { face: f(OURS.quiet, { open: 0.86, low: 0.04, brow: 0.35, tilt: 0.3, pupil: 0.66, look: [0.62, -0.42], gape: 0.2, throat: 0.15, crown: 0 }), turn: -0.12, at: [1, -1] },
  // Nordmarka, by the fire (order 152). He is warm, he has somebody to tell it to, and it is his best story. All of him goes with it but at the end.
  embers: { face: f(OURS.dry, { open: 0.6, low: 0.1, brow: 0.05, tilt: 0, pupil: 0.6, look: [0.5, 0.52], throat: 0, crown: 0 }), turn: 0.07, at: [1, 3] },
  boasts: { face: f(OURS.dry, { open: 0.76, brow: 0.2, tilt: 0.05, pupil: 0.52, look: [0.45, -0.2], gape: 0.22, throat: 0.5, crown: 0.2 }), turn: -0.12, at: [0, -2] },
  heeds: { face: f(OURS.dry, { open: 0.68, low: 0.16, brow: 0.15, tilt: 0.1, pupil: 0.54, look: [0.74, 0], throat: 0.15, crown: 0.1 }), turn: -0.03, at: [1, 0] },
  // «som regel en vegg»: with the lid down and not a feather moving; and then whether it got there.
  flat: { face: f(OURS.dry, { open: 0.38, low: 0.18, brow: -0.1, tilt: -0.05, pupil: 0.54, look: [0.6, 0.12], gape: 0.14, throat: 0.1, crown: -0.1 }), turn: 0.05, at: [1, 3] },
  flatter: { face: f(OURS.dry, { open: 0.36, low: 0.2, brow: -0.1, tilt: -0.05, pupil: 0.54, look: [0.74, 0.05], throat: 0, crown: -0.1 }), turn: 0.05, at: [1, 3] },
  // «Hm?»: that is what he was waiting for.
  keen: { face: f(OURS.dry, { open: 0.9, low: 0.28, brow: 0.45, tilt: 0.05, pupil: 0.5, look: [0.72, -0.02], throat: 0.45, crown: 0.6 }), turn: -0.12, at: [4, -4] },
  // «Følg med», as his brother says it: everything up, and an eye like a needle. Off he goes. And there is the wall.
  brother: { face: f(OURS.dry, { open: 1.12, low: 0.25, brow: 0.5, tilt: -0.15, pupil: 0.38, look: [0.4, -0.62], gape: 0.24, throat: 0.1, crown: 1.25 }), turn: -0.34, at: [3, -9] },
  flies: { face: f(OURS.dry, { open: 1.1, low: 0.12, brow: 0.3, tilt: -0.05, pupil: 0.36, look: [0.95, -0.1], gape: 0.36, throat: 0.6, crown: 0.8 }), turn: -0.08, at: [8, -2] },
  thud: { face: f(OURS.dry, { open: 0.24, low: 0.55, brow: -0.35, tilt: -0.1, pupil: 0.5, look: [0.5, 0.2], throat: -0.4, crown: -0.7 }), turn: 0.15, at: [-6, 5] },
  // He laughs as ravens do: with his throat, and nothing comes out.
  holds: { face: f(OURS.dry, { open: 0.44, low: 0.6, brow: 0.35, tilt: 0.12, pupil: 0.5, look: [0.72, 0], gape: 0.05, throat: 0.95, crown: 0.55 }), turn: -0.05, at: [0, -2] },
  held: { face: f(OURS.dry, { open: 0.44, low: 0.6, brow: 0.35, tilt: 0.12, pupil: 0.5, look: [0.72, 0], gape: 0.05, throat: 0.6, crown: 0.4 }), turn: -0.03, at: [0, 1] },
  laughs: { face: f(OURS.dry, { open: 0.4, low: 0.68, brow: 0.5, tilt: 0.15, pupil: 0.5, look: [0.4, -0.2], gape: 0.46, throat: 1, crown: 0.9 }), turn: -0.24, at: [0, -6] },
  laughed: { face: f(OURS.dry, { open: 0.46, low: 0.6, brow: 0.4, tilt: 0.15, pupil: 0.52, look: [0.5, 0], gape: 0.16, throat: 0.75, crown: 0.6 }), turn: -0.12, at: [0, -2] },
  still: { face: f(OURS.dry, { open: 0.58, low: 0.38, brow: 0.2, tilt: 0.1, pupil: 0.58, look: [0.5, 0.45], throat: 0.2, crown: 0.2 }), turn: 0.05, at: [1, 2] },
  // «Jeg bar ham.» Into the fire, and not to anybody. Nothing of him is raised and nothing hangs: he has only stopped doing the rest.
  bore: { face: f(OURS.dry, { open: 0.64, low: 0, brow: 0.12, tilt: 0.14, pupil: 0.68, look: [0.42, 0.55], gape: 0.1, throat: -0.1, crown: -0.2 }), turn: 0.09, at: [0, 4] },
  carried: { face: f(OURS.dry, { open: 0.62, low: 0, brow: 0.12, tilt: 0.16, pupil: 0.7, look: [0.42, 0.58], throat: -0.15, crown: -0.25 }), turn: 0.1, at: [0, 5] },
  // Bygdøy, over the board on the bench (order 155). He says it to the board, and his eye is on the one piece; only the edge gets a brow.
  tellsit: { face: f(OURS.dry, { open: 0.72, low: 0.06, brow: 0.1, tilt: 0.05, pupil: 0.56, look: [0.5, 0.62], gape: 0.2, throat: 0.2 }), turn: 0.15, at: [2, 3] },
  atboard: { face: f(OURS.dry, { open: 0.68, low: 0.08, brow: 0.1, tilt: 0.05, pupil: 0.56, look: [0.5, 0.64], throat: 0.1 }), turn: 0.17, at: [2, 4] },
  along: { face: f(OURS.dry, { open: 0.7, low: 0.1, brow: 0.2, tilt: 0.08, pupil: 0.54, look: [0.86, 0.34], throat: 0.1 }), turn: 0.13, at: [4, 3] },
  corner: { face: f(OURS.dry, { open: 0.74, low: 0.1, brow: 0.15, tilt: 0, pupil: 0.52, look: [0.8, 0.4], gape: 0.24, throat: 0.35 }), turn: 0.09, at: [4, 2] },
  edgeof: { face: f(OURS.dry, { open: 0.52, low: 0.34, brow: 0.3, tilt: -0.1, pupil: 0.5, look: [0.62, 0.58], throat: 0.25, crown: 0.15 }), turn: 0.18, at: [3, 4] },
  // «Idiot.», as one says it of somebody one has said it of for a very long time.
  idiot: { face: f(OURS.dry, { open: 0.5, low: 0.5, brow: 0.45, tilt: 0.25, pupil: 0.6, look: [0.45, 0.55], gape: 0.17, throat: 0.5, crown: 0.3 }), turn: 0.1, at: [1, 3] },
  // (Gamlebyen, order 156: it worked once. He was there.)
  itdid: { face: f(OURS.dry, { open: 0.74, low: 0.26, brow: 0.5, tilt: 0.34, pupil: 0.68, look: [0.52, 0.5], gape: 0.2, throat: 0.35, crown: 0.3 }), turn: 0.1, at: [2, 2] },
  atpiece: { face: f(OURS.dry, { open: 0.72, low: 0.28, brow: 0.55, tilt: 0.4, pupil: 0.72, look: [0.55, 0.54], throat: 0.35, crown: 0.3 }), turn: 0.15, at: [3, 4] },
  fondly: { face: f(OURS.dry, { open: 0.5, low: 0.52, brow: 0.45, tilt: 0.28, pupil: 0.62, look: [0.45, 0.58], throat: 0.35, crown: 0.25 }), turn: 0.13, at: [1, 5] },
  // By the ship (order 155): nothing has happened. He says it out in front of him, and then he sees whether it was noticed.
  usually: { face: f(OURS.dry, { open: 0.6, low: 0.12, brow: 0.05, tilt: 0.02, pupil: 0.54, look: [0.32, 0.02], gape: 0.17, throat: 0.15 }), turn: -0.02, at: [0, 1] },
  usual: { face: f(OURS.dry, { open: 0.58, low: 0.12, brow: 0.05, tilt: 0.04, pupil: 0.54, look: [0.3, 0.04], throat: 0.05 }), turn: 0.01, at: [0, 2] },
  notes: { face: f(OURS.dry, { open: 0.68, low: 0.14, brow: 0.15, tilt: 0.05, pupil: 0.5, look: [0.82, 0.04], throat: 0.1 }), turn: 0.01, at: [1, 2] },
  deaf: { face: f(OURS.dry, { open: 0.5, low: 0.16, brow: -0.05, tilt: 0, pupil: 0.54, look: [0.66, 0.04], gape: 0.19, throat: 0.15 }), turn: -0.02, at: [2, 1] },
  atfeather: { face: f(OURS.dry, { open: 0.7, low: 0, brow: 0.28, tilt: 0.24, pupil: 0.62, look: [0.52, 0.66], throat: -0.15, crown: -0.15 }), turn: 0.13, at: [1, 5] },
  // Korketrekkeren, on the sledge (order 155). He did ask. He says what he was told as one reads out a label; and then he waits to hear what the other makes of it.
  askedhim: { face: f(OURS.dry, { open: 0.66, low: 0.06, brow: 0.12, tilt: 0.02, pupil: 0.54, look: [0.3, -0.3], gape: 0.2, throat: 0.2, crown: 0.05 }), turn: -0.08, at: [0, -1] },
  once: { face: f(OURS.dry, { open: 0.6, low: 0.1, brow: 0.05, tilt: 0, pupil: 0.54, look: [0.34, -0.22], throat: 0.1 }), turn: -0.05, at: [0, 0] },
  onsdag: { face: f(OURS.dry, { open: 0.44, low: 0.16, brow: -0.05, tilt: -0.05, pupil: 0.54, look: [0.6, 0.04], gape: 0.2, throat: 0.15 }), turn: 0.02, at: [1, 2] },
  well: { face: f(OURS.dry, { open: 0.66, low: 0.12, brow: 0.28, tilt: 0.06, pupil: 0.52, look: [0.78, 0], throat: 0.1, crown: 0.1 }), turn: -0.01, at: [2, 1] },
  // Vigelandsparken, on one of the bronzes (order 155). It was a mistake, and it was polite. He has never got over how polite it was.
  wrong: { face: f(OURS.dry, { open: 0.66, low: 0.1, brow: 0.15, tilt: 0.1, pupil: 0.56, look: [0.28, 0.18], gape: 0.19, throat: 0.1 }), turn: 0.03, at: [0, 1] },
  wronged: { face: f(OURS.dry, { open: 0.62, low: 0.12, brow: 0.12, tilt: 0.1, pupil: 0.56, look: [0.3, 0.24], throat: 0 }), turn: 0.06, at: [0, 2] },
  careful: { face: f(OURS.dry, { open: 0.92, low: 0, brow: 0.35, tilt: 0.05, pupil: 0.42, look: [0.56, -0.02], gape: 0.17, throat: -0.45, crown: -0.55 }), turn: -0.03, at: [-1, 0] },
  pleasant: { face: f(OURS.dry, { open: 0.98, low: 0, brow: 0.4, tilt: 0.05, pupil: 0.38, look: [0.66, -0.02], throat: -0.6, crown: -0.7 }), turn: -0.01, at: [-2, 1] },
  again: { face: f(OURS.dry, { open: 0.48, low: 0.2, brow: 0.02, tilt: 0.1, pupil: 0.58, look: [0.42, 0.42], gape: 0.16, throat: 0.1, crown: -0.1 }), turn: 0.07, at: [0, 3] },
  anew: { face: f(OURS.dry, { open: 0.46, low: 0.22, brow: 0.05, tilt: 0.14, pupil: 0.6, look: [0.4, 0.5], throat: 0, crown: -0.15 }), turn: 0.1, at: [0, 4] },
  // Østensjøvannet (order 156). Oh, that; he has it ready, and lightly. He is looking out over the water before he has quite said it. Then a ring spreads on the
  // water, and his eye is on it. «Nei.» is to nobody.
  ohthat: { face: f(OURS.dry, { open: 0.72, low: 0.18, brow: 0.3, tilt: 0.08, pupil: 0.52, look: [0.72, 0], gape: 0.24, throat: 0.45, crown: 0.25 }), turn: -0.08, at: [1, -2] },
  ohsees: { face: f(OURS.dry, { open: 0.86, low: 0.06, brow: 0.2, tilt: 0.1, pupil: 0.52, look: [0.74, 0], throat: 0.05, crown: 0 }), turn: -0.02, at: [1, 0] },
  lightly: { face: f(OURS.dry, { open: 0.58, low: 0.12, brow: 0.2, tilt: 0.06, pupil: 0.54, look: [0.6, -0.12], gape: 0.18, throat: 0.3, crown: 0.1 }), turn: -0.05, at: [1, -1], away: true },
  water0: { face: f(OURS.dry, { open: 0.66, low: 0.08, brow: 0.14, tilt: 0.1, pupil: 0.56, look: [0.6, 0.02], throat: 0.05, crown: 0 }), turn: 0, at: [0, 1], away: true },
  still0: { face: f(OURS.dry, { open: 0.66, low: 0.1, brow: 0.4, tilt: 0.5, pupil: 0.72, look: [0.44, 0.34], throat: -0.15, crown: -0.3 }), turn: 0.07, at: [0, 5], away: true },
  no: { face: f(OURS.dry, { open: 0.6, low: 0.12, brow: 0.46, tilt: 0.56, pupil: 0.74, look: [0.42, 0.4], gape: 0.08, throat: -0.05, crown: -0.3 }), turn: 0.07, at: [0, 5], away: true },
  notyet: { face: f(OURS.dry, { open: 0.66, low: 0.06, brow: -0.1, tilt: -0.05, pupil: 0.52, look: [-0.2, 0.08], throat: -0.15, crown: -0.2 }), turn: 0.06, at: [0, 5], away: true },
  // Bjørvika, high over the town (order 156). He says it to the town, with his back to the viking. Then he is about to say something more, and his bill is
  // open, and there is nothing; he swallows it. And then he turns round.
  kept: { face: f(OURS.dry, { open: 0.66, low: 0.06, brow: 0.16, tilt: 0.16, pupil: 0.58, look: [0.5, 0.06], gape: 0.2, throat: 0.15, crown: -0.1 }), turn: 0, at: [0, 1], away: true },
  overtown: { face: f(OURS.dry, { open: 0.7, low: 0.04, brow: 0.18, tilt: 0.2, pupil: 0.6, look: [0.55, 0.02], throat: 0, crown: -0.15 }), turn: 0.02, at: [0, 2], away: true },
  breathes: { face: f(OURS.dry, { open: 0.68, low: 0.05, brow: 0.2, tilt: 0.22, pupil: 0.6, look: [0.52, 0.08], throat: 0.12, crown: -0.1 }), turn: 0.035, at: [0, 4], away: true },
  streets: { face: f(OURS.quiet, { open: 0.5, low: 0.06, brow: 0.3, tilt: 0.34, pupil: 0.64, look: [0.5, 0.55], throat: 0, crown: -0.25 }), turn: 0.12, at: [-1, 7], away: true },
  would: { face: f(OURS.quiet, { open: 0.92, low: 0, brow: 0.5, tilt: 0.45, pupil: 0.54, look: [0.45, -0.18], gape: 0.24, throat: 0.5, crown: 0.05 }), turn: -0.05, at: [2, -2], away: true },
  wouldnt: { face: f(OURS.quiet, { open: 0.84, low: 0, brow: 0.55, tilt: 0.55, pupil: 0.58, look: [0.4, -0.05], gape: 0.11, throat: 0.65, crown: 0 }), turn: -0.02, at: [1, 0], away: true },
  swallows: { face: f(OURS.quiet, { open: 0.3, low: 0.1, brow: 0.45, tilt: 0.5, pupil: 0.62, look: [0.3, 0.35], throat: 1, crown: -0.2 }), turn: 0.1, at: [-1, 5], away: true },
  swallowed: { face: f(OURS.quiet, { open: 0.56, low: 0.06, brow: 0.5, tilt: 0.55, pupil: 0.66, look: [0.4, 0.3], throat: -0.5, crown: -0.4 }), turn: 0.09, at: [-1, 6], away: true },
  // Somebody has pressed: his eye alone.
  notnow: { face: f(OURS.dry, { open: 0.66, low: 0.06, brow: -0.15, tilt: -0.1, pupil: 0.52, look: [-0.2, 0.08], throat: -0.2, crown: -0.2 }), turn: 0.05, at: [0, 4], away: true },
  // «Og hvem skulle ha hentet meg?»: at him, as at «Vi må hente ham.»
  whoelse: { face: f(OURS.empty, { open: 0.8, low: 0.07, brow: 0.42, tilt: 0.62, pupil: 0.72, look: [0, 0.05], white: 0, glint: true, throat: 0, crown: -0.2 }), both: true },
  whoat: { face: f(OURS.empty, { open: 0.72, low: 0.1, brow: 0.38, tilt: 0.66, pupil: 0.72, look: [0, 0.12], white: 0, glint: true, throat: 0, crown: -0.2 }), both: true }
} as const satisfies Record<string, RavenLook>;

export const VIKING = {
  // There is a raven where he meant to sit, and it talks.
  bird: m(MIENS.startled, { open: 1.3, brow: 1.05, look: [0.55, 0.05], gape: 0.12 }),
  talks: m(MIENS.blank, { open: 1.22, brow: 0.85, tilt: 0.2, look: [0.5, 0.05], gape: 0, curve: -0.1, wide: 0.66 }),
  round: m(MIENS.aside, { open: 1, brow: 0.8, look: [-0.7, 0.05], curve: -0.1, wide: 0.7 }),
  hm: m(MIENS.hm, {}),
  hears: m(MIENS.hm, { gape: 0, brow: 0.4, wide: 0.6 }),
  doubt: m(MIENS.doubt, {}),
  doubts: m(MIENS.doubt, { open: 0.64, one: 1.15, curve: -0.25, nod: -0.04 }),
  // He has just seen it: the wig, and the arm.
  that: m(MIENS.aside, { open: 1.15, brow: 0.8, one: 0.2, look: [-0.6, -0.55], curve: -0.3, wide: 0.8, nod: -0.05 }),
  him: m(MIENS.set, { open: 0.86, brow: 0.1, tilt: -0.35, curve: -0.35 }),
  soft: m(MIENS.sees, { open: 0.98, brow: 0.6, tilt: 0.6, curve: 0.2 }),
  smiles: m(MIENS.coming, { open: 0.8, brow: 0.45, tilt: 0.45, curve: 0.75, look: [0.5, 0.05] }),
  looked: m(MIENS.sees, { open: 1.12, brow: 0.65, tilt: 0.5, curve: -0.05, look: [0.5, 0.05] }),
  nods: m(MIENS.set, { open: 0.7, brow: 0, tilt: -0.3, curve: 0.1, nod: 0.12 }),
  comes: m(MIENS.coming, { open: 0.94, brow: 0.15, tilt: -0.1, curve: 0.3, nod: 0 }),
  // Slottet (order 151). He tries the word without a sound, and it does not go in. Then he looks out for it too.
  tries: m(MIENS.hm, { open: 1.05, brow: 0.6, tilt: -0.1, one: 0.35, look: [-0.25, -0.7], curve: -0.1, gape: 0.3, wide: 0.4, nod: -0.04 }),
  tried: m(MIENS.hm, { open: 0.9, brow: 0.3, tilt: -0.2, one: 0.7, look: [-0.1, -0.6], curve: -0.35, gape: 0.06, wide: 0.72, nod: -0.02 }),
  out: m(MIENS.aside, { open: 1.02, brow: 0.6, tilt: 0.3, one: 0, look: [-0.8, -0.25], curve: 0.1, wide: 0.74 }),
  sees: m(MIENS.sees, { open: 1.02, brow: 0.6, tilt: 0.7, curve: 0.05, look: [0.5, 0.1] }),
  // Stortinget (order 152): what does who say? He looks up at where it came from, and is no wiser.
  blank: m(MIENS.blank, { open: 1.08, brow: 0.6, tilt: 0.1, look: [0.5, 0], curve: 0, gape: 0.03, wide: 0.56, nod: 0 }),
  up: m(MIENS.blank, { open: 1.1, brow: 0.8, tilt: 0.05, one: 0.35, look: [0.35, -0.75], curve: -0.05, gape: 0, wide: 0.56, nod: -0.06 }),
  // Nordmarka, by the fire (order 152). He sits warm, and likes to be told things.
  warm: m(MIENS.hm, { open: 0.78, brow: 0.3, tilt: 0.15, one: 0, look: [0.5, 0.62], curve: 0.25, gape: 0, wide: 0.74, nod: 0.04 }),
  heeds: m(MIENS.hm, { open: 1, brow: 0.45, tilt: 0.15, one: 0.1, look: [0.5, 0.02], curve: 0.2, gape: 0, wide: 0.7, nod: 0 }),
  counts: m(MIENS.hm, { open: 1.02, brow: 0.5, tilt: -0.05, one: 0.4, look: [0.05, -0.62], curve: 0, gape: 0, wide: 0.6, nod: -0.04 }),
  wall: m(MIENS.blank, { open: 1.14, brow: 0.75, tilt: 0.15, look: [0.5, 0], curve: -0.05, gape: 0.05, wide: 0.58, nod: 0 }),
  follows: m(MIENS.blank, { open: 1.2, brow: 0.9, tilt: 0.1, look: [0.62, -0.62], curve: 0.25, gape: 0.14, wide: 0.6, nod: -0.05 }),
  ouch: m(MIENS.set, { open: 0.2, brow: -0.45, tilt: 0.25, look: [0.5, 0], curve: -0.75, gape: 0, wide: 1.15, nod: 0.07 }),
  peeks: m(MIENS.set, { open: 0.66, brow: 0.35, tilt: 0.35, one: 0.5, look: [0.5, 0], curve: 0.1, gape: 0, wide: 1, nod: 0.03 }),
  grins: m(MIENS.coming, { open: 0.68, brow: 0.45, tilt: 0.25, look: [0.5, 0], curve: 0.95, gape: 0, wide: 1.06, nod: -0.02 }),
  laughs: m(MIENS.coming, { open: 0.34, brow: 0.6, tilt: 0.25, look: [0.5, 0], curve: 1, gape: 0.3, wide: 1.06, nod: -0.07 }),
  // «Jeg bar ham.» His smile is still there, and nobody has told it. Then he would say something; and then he looks where the raven looks.
  stays: m(MIENS.coming, { open: 0.92, brow: 0.45, tilt: 0.35, look: [0.5, 0], curve: 0.72, gape: 0, wide: 0.98, nod: 0 }),
  goes: m(MIENS.sees, { open: 1, brow: 0.5, tilt: 0.5, look: [0.5, 0.04], curve: 0.22, gape: 0, wide: 0.84, nod: 0 }),
  starts: m(MIENS.sees, { open: 0.98, brow: 0.5, tilt: 0.55, look: [0.5, 0.05], curve: 0, gape: 0.12, wide: 0.62, nod: 0 }),
  leaves: m(MIENS.sees, { open: 0.9, brow: 0.42, tilt: 0.5, look: [0.35, 0.3], curve: -0.06, gape: 0, wide: 0.7, nod: 0.02 }),
  there: m(MIENS.sees, { open: 0.76, brow: 0.3, tilt: 0.36, look: [0.5, 0.62], curve: -0.04, gape: 0, wide: 0.7, nod: 0.05 }),
  // Bygdøy (order 155): there is something on the bench where he would have sat. What it is; and what the rules may be.
  sits: m(MIENS.hm, { open: 0.96, brow: 0.55, tilt: 0.45, one: 0, look: [0.42, 0.8], curve: -0.3, gape: 0, wide: 0.7, nod: 0.05 }),
  hmedge: m(MIENS.hm, { open: 0.9, brow: 0.35, tilt: -0.1, one: 0.95, look: [0.42, 0.72], curve: 0.02, gape: 0.3, wide: 0.5, nod: 0.03 }),
  board: m(MIENS.hm, { open: 0.84, brow: 0.35, tilt: 0.1, one: 0.1, look: [0.48, 0.78], curve: 0.02, gape: 0, wide: 0.66, nod: 0.06 }),
  rules: m(MIENS.hm, { open: 0.86, brow: 0.3, tilt: -0.15, one: 0.95, look: [0.42, 0.74], curve: -0.14, gape: 0, wide: 0.62, nod: 0.03 }),
  // The feather is in his own belt: he looks down at it. And then he does not quite know whether he may smile.
  feather: m(MIENS.sees, { open: 0.78, brow: 0.5, tilt: 0.45, one: 0, look: [0.12, 0.95], curve: -0.05, gape: 0, wide: 0.64, nod: 0.09 }),
  crooked: m(MIENS.coming, { open: 0.86, brow: 0.5, tilt: 0.45, one: 0.35, look: [0.5, 0.05], curve: 0.36, gape: 0, wide: 0.78, nod: 0 }),
  // Korketrekkeren (order 155): he had waited for the rest of it. That was all. And then he looks where he is going.
  rest: m(MIENS.hm, { open: 1.02, brow: 0.62, tilt: 0.2, one: 0.3, look: [0.5, 0.02], curve: 0.1, gape: 0.05, wide: 0.66, nod: -0.02 }),
  hill: m(MIENS.blank, { open: 1.16, brow: 0.9, tilt: 0.45, look: [0.95, 0.5], curve: -0.3, gape: 0.04, wide: 0.72, nod: 0.05 }),
  // Vigelandsparken: that sounds nice. And it was not.
  nice: m(MIENS.coming, { open: 0.84, brow: 0.45, tilt: 0.35, look: [0.5, 0.03], curve: 0.62, gape: 0, wide: 0.92, nod: 0 }),
  // Østensjøvannet (order 156): his hands over his ears, as the raven had his wings. Was it like this?
  earshut: m(MIENS.set, { open: 0.02, brow: -1.1, tilt: -0.55, one: 0, look: [0.5, 0], curve: -0.8, gape: 0.09, wide: 1.35, nod: 0.1, ears: true }),
  ears: m(MIENS.hm, { open: 1.1, brow: 0.7, tilt: 0.45, one: 0.35, look: [0.5, 0.03], curve: -0.12, gape: 0, wide: 0.62, nod: 0, ears: true }),
  earsup: m(MIENS.hm, { open: 1.22, brow: 1, tilt: 0.4, one: 0.5, look: [0.5, 0.03], curve: -0.14, gape: 0, wide: 0.58, nod: -0.03, ears: true }),
  // Bjørvika (order 156): he sees what it is about, and lets him have it in peace. And then he is asked, and has the answer, and does not say it.
  behind: m(MIENS.sees, { open: 0.98, brow: 0.5, tilt: 0.5, look: [0.5, 0.02], curve: -0.06, gape: 0, wide: 0.7, nod: 0 }),
  minds: m(MIENS.sees, { open: 1.06, brow: 0.62, tilt: 0.62, look: [0.52, 0], curve: -0.1, gape: 0.02, wide: 0.66, nod: -0.01 }),
  // (And by the lake, at the ring on the water.)
  ringtoo: m(MIENS.sees, { open: 0.8, brow: 0.3, tilt: 0.38, look: [0.66, 0.6], curve: -0.03, gape: 0, wide: 0.7, nod: 0.05 }),
  outtoo: m(MIENS.sees, { open: 0.84, brow: 0.36, tilt: 0.42, look: [0.72, 0.28], curve: -0.06, gape: 0, wide: 0.7, nod: 0.03 }),
  isasked: m(MIENS.sees, { open: 1.14, brow: 0.68, tilt: 0.5, look: [0.5, 0.02], curve: 0, gape: 0, wide: 0.7, nod: 0 }),
  wouldsay: m(MIENS.sees, { open: 1.08, brow: 0.6, tilt: 0.55, look: [0.5, 0.02], curve: 0.16, gape: 0.17, wide: 0.66, nod: -0.02 }),
  keepsit: m(MIENS.held, { open: 0.96, brow: 0.48, tilt: 0.6, one: 0, look: [0.5, 0.03], curve: 0.24, gape: 0, wide: 0.82, nod: 0.02 })
} as const satisfies Record<string, Mien>;

/** Loki with nothing left to take off (order 157). He is looking down into the front row, and not at anybody who can look back. */
export const LOKI: Readonly<Record<string, LokiLook>> = {
  l_chair: { eyes: { open: 0.5, look: [0.35, 1.35], worry: 0.35, gape: 0 }, nod: 0.2, at: [1, 6] },
  l_came: { eyes: { open: 0.54, look: [0.35, 1.3], worry: 0.5, gape: 0.3 }, nod: 0.17, at: [1, 5] },
  l_up: { eyes: { open: 0.9, look: [0.85, 0.5], worry: 0.4, gape: 0 }, nod: 0.02, at: [0, 0] },
  // It is asked quickly, and he would like to have it back.
  l_asks: { eyes: { open: 1.02, look: [0.9, 0.45], worry: 0.95, gape: 0.4 }, nod: -0.02, at: [2, -1] },
  l_waits: { eyes: { open: 1, look: [0.9, 0.45], worry: 1, gape: 0 }, nod: 0, at: [2, 0] },
  l_chairs: { eyes: { open: 0.58, look: [0.35, 1.3], worry: 0.8, gape: 0 }, nod: 0.12, at: [1, 3] },
  l_heard: { eyes: { open: 1.04, look: [0.9, 0.4], worry: 0.6, gape: 0.12 }, nod: -0.03, at: [1, -2] },
  // And then all of it goes down a little, as in one who has put something heavy on the floor.
  l_lets: { eyes: { open: 0.4, look: [0.35, 1.35], worry: 0.15, gape: 0 }, nod: 0.2, at: [1, 8] }
};
const ease = [0.36, 0.78] as const;
const between = <T extends object>(a: T, b: T, t: number): T => {
  const out: Record<string, unknown> = {};
  for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
    const [p, q] = [(a as Record<string, unknown>)[k], (b as Record<string, unknown>)[k]];
    if (Array.isArray(p) && Array.isArray(q)) out[k] = p.map((v, i) => v + (q[i] - v) * t);
    else if (typeof p === "boolean" || typeof q === "boolean") out[k] = t < 0.5 ? p : q;
    else out[k] = ((p as number) ?? 0) + (((q as number) ?? 0) - ((p as number) ?? 0)) * t;
  }
  return out as T;
};
/** While the ring spreads on the water his eye follows it, and his head goes down a little (`ring0` to `ring9`). */
const ringing = (k: number): RavenLook => {
  const u = k / 9;
  const e = Math.min(1, u * 2.5);
  return { face: f(OURS.dry, { open: 0.74 - 0.06 * u, low: 0.05 + 0.04 * u, brow: 0.2 + 0.18 * u, tilt: 0.12 + 0.36 * u, pupil: 0.58 + 0.13 * u, look: [0.6 - 0.17 * u, 0.02 + 0.42 * e - 0.1 * u], throat: 0.05 - 0.2 * u, crown: -0.25 * u }), turn: 0.07 * Math.min(1, u * 1.6), at: [0, 1 + 4 * u], away: true, ring: 0.08 + 0.1 * k };
};
const NO_TURN = { turn: 0, at: [0, 0] as Two };
/** The numbers behind a cel's name. */
export function lookOf(who: "raven" | "viking", cel: string): RavenLook | Mien | LokiLook {
  const blink = cel.endsWith("~");
  const [names, k] = (blink ? cel.slice(0, -1) : cel).split(":");
  const [a, b] = names.split(">");
  if (who === "raven") {
    const of = (n: string): RavenLook => ({ ...NO_TURN, ...(n.startsWith("ring") ? ringing(Number(n[4])) : RAVEN[n as keyof typeof RAVEN]) });
    const [p, q] = [of(a), of(b ?? a)];
    const l: RavenLook = b ? { away: p.away && q.away, both: p.both && q.both, ...between({ turn: p.turn!, at: p.at!, ring: p.ring ?? q.ring ?? 0 }, { turn: q.turn!, at: q.at!, ring: q.ring ?? p.ring ?? 0 }, ease[Number(k)]), face: between(p.face, q.face, ease[Number(k)]) } : p;
    return blink ? { ...l, face: { ...l.face, open: 0, low: 0.1, glint: false } } : l;
  }
  if (a.startsWith("l_")) {
    const [p, q] = [LOKI[a], LOKI[b ?? a]];
    const l: LokiLook = b ? { ...between({ nod: p.nod, at: p.at }, { nod: q.nod, at: q.at }, ease[Number(k)]), eyes: between(p.eyes, q.eyes, ease[Number(k)]) } : p;
    return blink ? { ...l, eyes: { ...l.eyes, open: 0.04 } } : l;
  }
  const of = (n: string): Mien => VIKING[n as keyof typeof VIKING];
  const l = b ? between({ one: 0, nod: 0, ...of(a) }, { one: 0, nod: 0, ...of(b) }, ease[Number(k)]) : of(a);
  return blink ? { ...l, open: 0 } : l;
}

// --- How it is painted ---------------------------------------------------------------------------------------------------------------------

/** What is behind them: the fjord as it is over the quay, by day and after dusk. */
export interface Air {
  top: Ink;
  low: Ink;
  far: Ink;
  near: Ink;
  water: Ink;
  glint: Ink;
  rim: Ink;
  over: Ink;
  much: number;
}
export const DAY: Air = { top: hex("#79b1e0"), low: hex("#c4deed"), far: hex("#a4bdd2"), near: hex("#8bac97"), water: hex("#4f8fba"), glint: hex("#a8d0e4"), rim: hex("#e8f4ff"), over: hex("#c4deed"), much: 0.03 };
export const DARK_AIR: Air = { top: hex("#161c38"), low: hex("#2e3560"), far: hex("#242a4c"), near: hex("#1c2340"), water: hex("#141a34"), glint: hex("#5a689c"), rim: mix(hex("#a9b8d8"), hex("#ffd98a"), 0.3), over: hex("#1a2042"), much: 0.2 };

/** The fjord behind a face. `side`: the raven's (-1) is where the hills stand highest, the viking's (1) where they go down to the water. */
function behind(plate: Plate, w: number, h: number, side: -1 | 1, a: Air) {
  const shore = h * 0.6;
  const x0 = side < 0 ? 0 : w;
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const X = x + x0;
      const hill = shore - h * (0.12 + 0.13 * wander(X * 0.013, 5) + (side < 0 ? 0.1 * (1 - x / w) : 0.03 * (1 - x / w)));
      const low = shore - h * (0.05 + 0.05 * wander(X * 0.03, 9));
      let c: Ink;
      if (y >= shore) c = rnd(Math.floor((X + y * 3) / 9), y) < 0.13 - ((y - shore) / h) * 0.12 && y % 3 === 0 ? a.glint : mix(a.water, LINE, Math.floor(((y - shore) / h) * 9) * 0.05);
      else if (y >= low) c = a.near;
      else if (y >= hill) c = a.far;
      else c = mix(a.top, a.low, Math.min(1, Math.floor((y / shore) * 7) / 5));
      plate.set(x, y, c);
    }
}

/** What stands behind them (order 151): the fjord, or a street's housefronts, pale with the distance, the park's trees before them; or (order 152) the forest at night, and a small fire between the two of them; or a station under the ground, its tiles and its lamps. */
/** And (order 155) the hall the ship from the grave lies in, and the one the polar ship stands in. */
/** And (order 156) the lake early in the morning, the town from high up in the cranes, and the market street at night. */
export type Place = "fjord" | "street" | "station" | "fire" | "hall" | "deck" | "park" | "slope" | "cranes" | "lake" | "market" | "show";
/** In front of the last stage, at evening (order 157): over the raven the park and the red sky, over Loki his own curtain, with the lights out. */
const EVENING: Air = { ...DARK_AIR, rim: mix(hex("#ffd98a"), hex("#5a4868"), 0.25), over: hex("#3a2f4e"), much: 0.14 };
function show(plate: Plate, w: number, h: number, side: -1 | 1) {
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      let c: Ink;
      if (side < 0) {
        const band = (y + Math.sin(x * 0.021 + 1) * 7) / h;
        const k = Math.floor(band * 11);
        const sky = [hex("#3a2c48"), hex("#4a3048"), hex("#5c3646"), hex("#633c44"), hex("#6a4a4a"), hex("#6c5650"), hex("#5d3a44"), hex("#4c3a4c")];
        const wood = h * 0.66 - 5 * wander((x + 7) * 0.05, 4) - 3 * wander(x * 0.15, 8);
        c = y > wood ? (y > h * 0.84 ? hex("#26262e") : rnd(x >> 1, y >> 1) < 0.02 ? hex("#c8a860") : hex("#241f38")) : mix(sky[Math.min(7, Math.max(0, k))], hex("#1b1528"), 0.16);
      } else {
        const fold = (((x + 9 + Math.sin(y * 0.02) * 2) / 21) % 1 + 1) % 1;
        const [velvet, deep, lit] = [hex("#33203c"), hex("#1c1428"), hex("#4a2f4a")];
        c = fold < 0.14 ? deep : fold > 0.84 ? (dither(x, y, 0.45) ? lit : velvet) : dither(x, y, fold * 0.8) ? deep : velvet;
        // A tube of his neon along the top, with nothing in it.
        if (y > h * 0.1 && y < h * 0.1 + 6) c = y === Math.floor(h * 0.1) + 1 ? hex("#6a6478") : hex("#2a2638");
      }
      plate.set(x, y, c);
    }
}
const PLACES = { show, street, station, hall, deck, park, slope, cranes, lake, market, fjord: behind };
const FRONTS = [hex("#e6dcc0"), hex("#d3b8a8"), hex("#c9cfd6"), hex("#ddd0a8")] as const;
function street(plate: Plate, w: number, h: number, side: -1 | 1, a: Air) {
  const x0 = side < 0 ? 0 : w;
  const far = (c: Ink) => mix(c, a.over, 0.3 + a.much);
  for (let x = 0; x < w; x++) {
    const X = x + x0;
    const n = Math.floor((X + 14) / 58);
    const u = (X + 14) % 58;
    const roof = h * (0.3 + 0.13 * rnd(n, 3)) + (u < 7 ? 7 - u : u > 51 ? u - 51 : 0);
    const wall = far(FRONTS[Math.floor(rnd(n, 11) * 4)]);
    const tree = h * (0.74 - 0.1 * wander(X * 0.045, 7));
    for (let y = 0; y < h; y++) {
      const v = y - h * 0.46;
      const pane = u > 6 && u < 52 && (u - 6) % 12 > 5 && v > 0 && v % 24 < 13;
      plate.set(x, y, y >= tree ? (rnd(Math.floor(X / 3), Math.floor(y / 3)) < 0.2 ? far(hex("#9cbc84")) : far(hex("#7fa572"))) : y >= roof + 9 ? (pane ? mix(wall, LINE, 0.22) : wall) : y >= roof ? mix(wall, LINE, 0.4) : mix(a.top, a.low, Math.min(1, Math.floor((y / (h * 0.6)) * 7) / 5)));
    }
  }
}

/** A platform's wall: the vault's dark, the tiles in their courses with the blue band along them, and the lamps' light down it in cones. */
function station(plate: Plate, w: number, h: number, side: -1 | 1, a: Air) {
  const x0 = side < 0 ? 0 : w;
  const far = (c: Ink) => mix(c, a.over, a.much);
  const [dark, slab, tile, joint, band] = [hex("#1f1d29"), hex("#4f4b46"), hex("#a9a69c"), hex("#96938b"), hex("#5b7396")];
  const top = Math.round(h * 0.17);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const X = x + x0;
    const row = Math.floor((y - top) / 9);
    const lamp = (X + 40) % 128 - 64;
    const cone = y > top && Math.abs(lamp) < 9 + (y - top) * 0.3 ? 1 : 0;
    const wall = y - top > 45 && y - top < 54 ? band : (y - top) % 9 === 0 || (X + (row % 2) * 9) % 18 === 0 ? joint : tile;
    plate.set(x, y, far(y < top - 5 ? (Math.abs(lamp) < 14 && y > top - 9 ? hex("#ffedc4") : dark) : y < top ? slab : cone ? mix(wall, hex("#fff1cf"), 0.42) : y < top + 12 ? mix(wall, dark, 0.35) : wall));
  }
}

/** One face in its frame, `w` by `h` pixels; `speaks` is in the light. */
export function paintFace(who: "raven" | "viking", look: RavenLook | Mien | LokiLook, w: number, h: number, a: Air, place: Place = "fjord"): Plate {
  if (place === "fire") return paintByFire(who, look as RavenLook | Mien, w, h).plate;
  if (place === "show") a = EVENING;
  const plate = new Plate(w, h);
  // The hand-cut frame, with a dark line round it, the same for every face of his.
  frame(plate, { x: 3, y: 3, w: w - 6, h: h - 6 }, who === "raven" ? 21 : 22, () => {
    PLACES[place](plate, w, h, who === "raven" ? -1 : 1, a, who === "raven" ? (look as RavenLook).ring : 0);
    if (who === "raven") raven(plate, w, h, look as RavenLook, a);
    else if ("eyes" in look) loki(plate, w, h, look, a);
    else viking(plate, w, h, look as Mien, a);
  });
  edge(plate);
  return plate;
}
/** How the fire burns: a little lower than it mostly does, and a little higher. */
export const BURNS = [-1, 1] as const;
/** The same face by a small fire in the dark (`firelight.ts`), as it mostly burns; and for each of `BURNS` what is then another colour: where, and which. */
export function paintByFire(who: "raven" | "viking", look: RavenLook | Mien, w: number, h: number): { plate: Plate; burns: Uint32Array<ArrayBuffer>[] } {
  const side = who === "raven" ? -1 : 1;
  const fire = [side < 0 ? w * 1.02 : -w * 0.02, h * 1.12, 62] as const;
  const sitter = new Sitter(w, h);
  const pen = side < 0 ? raven(sitter, w, h, look as RavenLook, DARK_AIR, unlit(plumage(0, [0.6, -1]))) : viking(sitter, w, h, look as Mien, DARK_AIR, UNLIT);
  const him = byFire(sitter, { who, pen, gape: side < 0 ? (look as RavenLook).face.gape : (look as Mien).gape, fire });
  const trees = wood(w, h, side, fire);
  const at = (burns: number) => {
    const plate = new Plate(w, h);
    const [front, back] = [him(burns), trees(burns)];
    frame(plate, { x: 3, y: 3, w: w - 6, h: h - 6 }, side < 0 ? 21 : 22, () => {
      for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) plate.set(x, y, front[i] || back[i]);
    });
    edge(plate);
    return plate;
  };
  const plate = at(0);
  const burns = BURNS.map((b) => {
    const { px } = at(b);
    const out: number[] = [];
    for (let i = 0; i < px.length; i++) if (px[i] !== plate.px[i]) out.push(i, px[i]);
    return new Uint32Array(out);
  });
  return { plate, burns };
}
/** How large the faces are for a frame: 1 is a frame of 166 by 170. */
const sizeOf = (w: number, h: number) => Math.min(w / 166, h / 158);

function raven(plate: Plate, w: number, h: number, o: RavenLook, a: Air, p = plumage(a.rim, [0.6, -1], a.much > 0.1 ? a.over : undefined, 0.25)): Pen {
  const u = sizeOf(w, h);
  const [x, y] = o.at ?? [0, 0];
  if (o.away) {
    // The same bird the other way round, and a little further in, so that there is something for him to look out at.
    const other = new Plate(w, h);
    const pen = raven(other, w, h, { ...o, away: false }, a, plumage(a.rim, [-0.6, -1], a.much > 0.1 ? a.over : undefined, 0.25));
    const into = Math.round(w * 0.1);
    for (let py = 0; py < h; py++) for (let px = into; px < w; px++) plate.set(px, py, other.px[py * w + w - 1 - px + into]);
    return pen;
  }
  if (o.both) {
    const ahead = new Pen(plate, w / 2 + 2 * u, h * 0.44, 1.5 * u);
    front(ahead, "ours", o.face, o.face, p, { bill: true, shoulders: 110 });
    return ahead;
  }
  // His breast and his back, still while the head moves.
  const s = 1.5 * u;
  const low = new Pen(plate, w * 0.36 + x * u * 0.4, h * 0.46, s);
  const breast = low.shape([[-34, 10], [-62, 40], [-84, 90], [-90, 180], [44, 180], [50, 120], [40, 78], [22, 44], [6, 20]]);
  plate.fill(breast, p.black);
  for (let j = 0; j < 3; j++) for (let k = 0; k < 9; k++) low.stroke([[-56 + k * 11 + (j % 2) * 5, 52 + j * 15], [-54 + k * 11 + (j % 2) * 5, 59 + j * 15], [-58 + k * 11 + (j % 2) * 5, 66 + j * 15]], [0, 1.9, 0], (j + k) % 3 ? p.dim : p.sheen, breast);
  plate.edge(breast, p.light[0], p.light[1], Math.max(1, low.s), p.rim);
  const pen = new Pen(plate, w * 0.36 + x * u, h * 0.46 + y * u, s, o.turn ?? 0);
  head(pen, "ours", o.face, p);
  return pen;
}
function loki(plate: Plate, w: number, h: number, o: LokiLook, a: Air) {
  const u = sizeOf(w, h);
  const l: Lit = { over: a.over, much: a.much, rim: a.rim, light: [1, -0.5] };
  const low = new Pen(plate, w * 0.5, h * 0.43 + o.at[1] * 0.3 * u, 1.02 * u, 0, true);
  sweater(low, l, 150);
  lokiHead(new Pen(plate, w * 0.5 - o.at[0] * u, h * 0.5 + o.at[1] * u, 1.02 * u, o.nod, true), { hair: "own", mouth: "still", brows: 0, eyes: o.eyes }, l);
}
function viking(plate: Plate, w: number, h: number, mien: Mien, a: Air, l: Lit = { over: a.over, much: a.much, rim: a.rim, light: [-1, -0.5] }): Pen {
  const u = sizeOf(w, h);
  const pen = new Pen(plate, w * 0.5, h * 0.53, 1.18 * u, 0, true);
  hisShoulders(pen, l, 150);
  if (mien.ears) overEars(pen, l, false);
  hisHead(pen, mien, l);
  if (mien.ears) overEars(pen, l, true, mien.open < 0.08);
  return pen;
}

export interface Balloon {
  plate: Plate;
  x: number;
  y: number;
  /** Its lower corner, where a small mark says that there is more. */
  mark: Two;
}
const BLARE = { edge: hex("#e0218a"), ink: hex("#8f0f58"), lit: hex("#aeb4c4"), steel: hex("#7c8397"), shade: hex("#4c5165"), mouth: hex("#262638") } as const;
/**
 * What a loudspeaker says (order 152): all points, as nothing with a mouth has it, in his pink; and beside it the horn it comes out of, as it hangs over the
 * platform. (Without the horn an untold reader gave the word to the raven.) `side`: which side of the balloon the horn is on.
 */
function blare(plate: Plate, text: string, x: number, y: number, cell: number, side: 1 | -1) {
  const w = width(text) * cell;
  const [rx, ry] = [w / 2 + 6 * cell, 9 * cell];
  const n = 26;
  const spikes = Array.from({ length: n }, (_, k): [number, number] => {
    const a = ((k + 0.5) / n) * Math.PI * 2;
    const q = (v: number) => Math.sign(v) * Math.abs(v) ** 0.6;
    const out = k % 2 ? 0 : 5 + rnd(k, 5) * 4;
    return [x + q(Math.cos(a)) * rx + Math.cos(a) * out, y + q(Math.sin(a)) * ry + Math.sin(a) * out];
  });
  // The horn: its mouth to the balloon, a little above it, and the bracket it hangs by.
  const [hx, hy] = [x + side * (rx + 24), y - 5];
  const at = (dx: number, dy: number): [number, number] => [hx + side * dx, hy + dy];
  const tail: [number, number][] = [[x + side * (rx - 8), y - 9], [hx + side * 3, hy + 2], [x + side * (rx - 8), y + 7]];
  const shape = cut([spikes, tail], plate.w, plate.h);
  plate.fill(shape, PAPER);
  outline(plate, shape, BLARE.edge);
  const horn = cut([[at(0, -14), at(5, -13), at(20, -5), at(29, -5), at(29, 5), at(20, 5), at(5, 13), at(0, 14)]], plate.w, plate.h);
  const hung = cut([[at(22, -19), at(25, -19), at(25, -4), at(22, -4)]], plate.w, plate.h);
  plate.fill(hung, BLARE.shade);
  outline(plate, hung, LINE);
  plate.fill(horn, (_, py) => (py < hy - 3 ? BLARE.lit : py < hy + 4 ? BLARE.steel : BLARE.shade));
  outline(plate, horn, LINE);
  const mouth = cut([[at(-3, -10), at(0, -14), at(3, -10), at(4, 0), at(3, 10), at(0, 14), at(-3, 10), at(-4, 0)]], plate.w, plate.h);
  plate.fill(mouth, BLARE.mouth);
  outline(plate, mouth, LINE);
  letters(plate, text, x - w / 2, y - 6.5 * cell, cell, BLARE.ink);
}
/** The balloon of a line, cut to what it covers. `turned`: the two have changed sides, as they stand in the street. `by`: in the one picture, by his bill (order 155); or he has his back to the other (order 156). */
export function paintWords(set: Set, who: "raven" | "viking" | "speaker", text: string, turned: boolean, by: "near" | "away" | null = null): Balloon {
  // On an upright screen the tail comes down over his bill, which is on the other side of him then. (On one on its side it comes to the picture's edge.)
  if (by === "away" && set.h > set.w) return paintWords({ ...set, words: { ...set.words, raven: [set.raven.x + set.raven.w * 0.4, set.raven.y + set.raven.h * 0.28] } }, who, text, turned);
  if (by === "near") {
    const { word, bill } = set.near;
    const side = (x: number) => (turned ? set.w - 1 - x : x);
    return paintWords({ ...set, words: { ...set.words, x: side(word[0]), y: word[1], cell: 2, raven: bill } }, who, text, turned);
  }
  const whole = new Plate(set.w, set.h);
  const [tx, ty] = who === "speaker" ? [0, 0] : set.words[who];
  if (who === "speaker") blare(whole, text, set.words.x, set.words.y, set.words.cell, turned ? 1 : -1);
  else balloon(whole, { text, x: set.words.x, y: set.words.y, cell: set.words.cell, most: set.words.most, to: [turned ? set.w - 1 - tx : tx, ty] });
  let [x0, y0, x1, y1] = [set.w, set.h, 0, 0];
  for (let y = 0; y < set.h; y++) for (let x = 0; x < set.w; x++) if (whole.px[y * set.w + x]) [x0, y0, x1, y1] = [Math.min(x0, x), Math.min(y0, y), Math.max(x1, x + 1), Math.max(y1, y + 1)];
  const plate = new Plate(Math.max(1, x1 - x0), Math.max(1, y1 - y0));
  for (let y = 0; y < plate.h; y++) plate.px.set(whole.px.subarray((y + y0) * set.w + x0, (y + y0) * set.w + x0 + plate.w), y * plate.w);
  const { cell, most } = set.words;
  const rows = lines(text, most / cell);
  const half = Math.max(...rows.map(width)) / 2;
  // Clear of its tail, which goes down from it on an upright screen, and out from its corners on one on its side.
  const across = set.w > set.h ? Math.max(half - 10, half / 2) : half + 2;
  return { plate, x: x0, y: y0, mark: [set.words.x + across * cell, set.words.y + (rows.length * 6 + 3) * cell] };
}
