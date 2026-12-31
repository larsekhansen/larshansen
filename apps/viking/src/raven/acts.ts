// What the two faces of a talk do, and when (order 150, ADR 0137): names and steps alone, so the page can play a talk without the code that paints it
// (`cast.ts` has the faces behind the names, and is run in a worker). A picture of a face is called a cel.
//
// Each line has a track for each of the two: which face from which step, and where the track goes back to while the line is left standing.

export type Track = readonly (readonly [step: number, look: string])[];
export interface Acted {
  who: "raven" | "viking" | "speaker";
  raven: Track;
  viking: Track;
  /** While the line stands, each track goes back from `round` to `back`. */
  back: number;
  round: number;
}

/** The looks that are straight at one: there is nothing between them and a face from the side, so it is a cut. */
export const AHEAD: ReadonlySet<string> = new Set(["asks", "asked"]);
const rnd = (a: number, b: number) => {
  const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return v - Math.floor(v);
};

/** What each does while each line stands, in the order of the script (`words.ts`). */
export const LANGKAIA: readonly Acted[] = [
  { who: "raven", raven: [[0, "over"], [10, "tells"], [46, "over"], [84, "glances"], [122, "over"]], viking: [[0, "bird"], [56, "talks"], [150, "round"], [186, "talks"]], back: 122, round: 300 },
  { who: "viking", raven: [[0, "glances"], [30, "waits"], [74, "lid"], [112, "waits"]], viking: [[0, "hm"], [40, "hears"]], back: 112, round: 260 },
  { who: "raven", raven: [[0, "shrugs"], [30, "settles"], [82, "checks"], [128, "settles"]], viking: [[0, "hears"], [36, "doubt"], [96, "doubts"], [150, "doubt"]], back: 128, round: 320 },
  { who: "raven", raven: [[0, "sharp"], [40, "town"], [110, "checks"], [146, "town"]], viking: [[0, "doubt"], [18, "that"], [92, "him"]], back: 146, round: 330 },
  { who: "raven", raven: [[0, "fond"], [42, "fonder"], [112, "caught"], [134, "never"]], viking: [[0, "him"], [34, "soft"], [78, "smiles"]], back: 134, round: 330 },
  { who: "raven", raven: [[0, "asks"], [90, "asked"], [150, "asks"]], viking: [[0, "smiles"], [16, "looked"], [92, "nods"], [116, "comes"]], back: 150, round: 330 }
];

/** Slottet, at the first flag (order 151): the first line is his call, which whoever stands there has heard already. While the last one stands he misses him, but only as long as the viking looks the other way. */
export const SLOTTET: readonly Acted[] = [
  { who: "raven", raven: [[0, "calls"], [40, "listens"], [150, "checks"], [196, "listens"]], viking: [[0, "bird"], [44, "out"], [150, "hears"], [204, "out"]], back: 196, round: 420 },
  { who: "raven", raven: [[0, "rule"], [58, "due"], [128, "checks"], [176, "due"]], viking: [[0, "hears"], [40, "tries"], [104, "tried"], [150, "hears"], [210, "tries"]], back: 176, round: 380 },
  { who: "raven", raven: [[0, "same"], [48, "posher"], [104, "settles"], [146, "misses"], [232, "caught"], [252, "never"], [330, "misses"]], viking: [[0, "tried"], [52, "smiles"], [128, "out"], [238, "sees"], [316, "out"]], back: 330, round: 520 }
];

/** Stortinget (order 152): he has heard it. He has flown at it, before somebody, and he would like that not to have been seen; and the viking has no idea what a giant says. */
export const STORTINGET: readonly Acted[] = [
  // It says it once more. The viking looks up at it; he does not, he knows what it is now.
  { who: "speaker", raven: [[0, "sour"], [44, "glances"], [92, "sour"], [170, "lid"], [214, "sour"]], viking: [[0, "up"], [96, "sees"], [150, "up"]], back: 92, round: 330 },
  { who: "raven", raven: [[0, "nei"], [26, "shut"], [70, "jotner"], [112, "sour"], [176, "glances"], [206, "sour"]], viking: [[0, "sees"], [34, "blank"], [92, "up"], [150, "blank"]], back: 112, round: 300 }
];
/** Nordmarka, by the fire (order 152): five lines of a story he is good at, and one that he is not telling anybody. While that one stands nobody looks at anybody. */
export const NORDMARKA: readonly Acted[] = [
  { who: "raven", raven: [[0, "boasts"], [64, "heeds"], [120, "embers"], [214, "heeds"]], viking: [[0, "warm"], [16, "heeds"], [84, "counts"], [150, "heeds"]], back: 120, round: 330 },
  { who: "raven", raven: [[0, "flat"], [54, "flatter"], [138, "embers"], [230, "flatter"]], viking: [[0, "heeds"], [52, "wall"], [128, "counts"], [176, "wall"]], back: 138, round: 330 },
  { who: "viking", raven: [[0, "flatter"], [20, "keen"], [110, "heeds"], [150, "keen"]], viking: [[0, "hm"], [40, "heeds"]], back: 110, round: 260 },
  { who: "raven", raven: [[0, "brother"], [56, "flies"], [92, "thud"], [150, "holds"], [162, "held"], [174, "holds"], [186, "held"], [230, "flatter"]], viking: [[0, "heeds"], [28, "follows"], [98, "ouch"], [140, "peeks"], [176, "grins"]], back: 186, round: 380 },
  { who: "raven", raven: [[0, "laughs"], [40, "laughed"], [52, "laughs"], [70, "laughed"], [82, "holds"], [94, "held"], [130, "still"]], viking: [[0, "grins"], [14, "laughs"], [66, "grins"]], back: 130, round: 320 },
  { who: "raven", raven: [[0, "bore"], [46, "carried"]], viking: [[0, "grins"], [18, "stays"], [76, "goes"], [128, "starts"], [160, "leaves"], [204, "there"]], back: 204, round: 420 }
];

/** Steps from one face to the next: two pictures between them, three steps each. */
export const TWEEN = 6;
/** A blink: when in a track's life, and for how long. His white lid comes from the front, the viking's come down. */
export const BLINK = 5;
export const blinksAt = (who: "raven" | "viking", t: number): boolean => {
  const every = who === "raven" ? 173 : 137;
  const k = Math.floor(t / every);
  const at = 58 + Math.floor(rnd(k, who === "raven" ? 3 : 8) * (every - 70));
  const d = t - k * every - at;
  // Now and then twice, as one does.
  return (d >= 0 && d < BLINK) || (rnd(k, 15) < 0.3 && d >= 11 && d < 11 + BLINK);
};

/** The cel of `who` at step `t` of line `n`: its name, `from>to:k` between two faces, with `~` while he blinks. `calm`: nothing slides (reduced motion). */
export function celAt(act: Acted, who: "raven" | "viking", t: number, calm: boolean): string {
  const track = act[who];
  const u = t < act.round ? t : act.back + ((t - act.back) % (act.round - act.back));
  let k = 0;
  while (k + 1 < track.length && track[k + 1][0] <= u) k++;
  const now = track[k][1];
  const since = u - track[k][0];
  const before = k ? track[k - 1][1] : null;
  if (before && before !== now && since < TWEEN && !calm && AHEAD.has(before) === AHEAD.has(now)) return `${before}>${now}:${since < TWEEN / 2 ? 0 : 1}`;
  return blinksAt(who, t) ? `${now}~` : now;
}
/** Every cel a line can show, the ones it begins with first. */
export function celsOf(act: Acted, calm: boolean): { who: "raven" | "viking"; cel: string }[] {
  const out: { who: "raven" | "viking"; cel: string }[] = [];
  const add = (who: "raven" | "viking", cel: string) => void (out.some((o) => o.who === who && o.cel === cel) || out.push({ who, cel }));
  for (const who of ["raven", "viking"] as const) add(who, act[who][0][1]);
  for (const who of ["raven", "viking"] as const) for (const [, look] of act[who]) add(who, look);
  for (let t = 0; t < act.round + 2 * 173 * 8; t++) for (const who of ["raven", "viking"] as const) add(who, celAt(act, who, t, calm));
  return out;
}

