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
  /** One picture of the two of them in place of the faces (order 155, `near.ts`): which look of it from which step. */
  near?: Track;
  /** Its words go at this step. */
  gone?: number;
  /** And then nothing turns it, and at this step it goes on by itself. */
  goes?: number;
  /** The raven's look (of its one picture, or of his own face) for whoever presses in that silence, or in the one before its words, for `HUSH` steps: a press is seen, and shortens nothing. */
  hushes?: string;
  /** A breath before its words: the step they come. */
  late?: number;
  /** So many of its steps are without music, and without the place's own sounds. */
  hush?: number;
  /** By the lake (order 156): in so many of its first steps the water is heard, and at `plip` something has been up for air. */
  laps?: number;
  plip?: number;
}

/** The looks that are straight at one: there is nothing between them and a face from the side, so it is a cut. */
export const AHEAD: ReadonlySet<string> = new Set(["asks", "asked", "whoelse", "whoat"]);
/** The looks with his back to the other (order 156; `cast.ts` paints them so): between one of them and any other it is a cut too. */
export const AWAY: ReadonlySet<string> = new Set(["kept", "overtown", "breathes", "streets", "would", "wouldnt", "swallows", "swallowed", "notnow", "lightly", "water0", "still0", "no", "notyet", ...Array.from({ length: 10 }, (_, k) => `ring${k}`)]);
/** Which way he looks out of the picture's three: at the other, at whoever plays, or out. */
const side = (look: string) => (AHEAD.has(look) ? 0 : AWAY.has(look) ? 1 : 2);
const rnd = (a: number, b: number) => {
  const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return v - Math.floor(v);
};

/** Before he answers Loki (order 157): he looks at the one beside him, and up again; nobody hurries that. */
export const LIES = 168;
/**
 * Middelalderparken, when Loki has nothing left to take off (order 157, ADR 0157). His face is where the viking's is in every other talk; the looks with `l_` are his
 * (`cast.ts`). The first line is for the chair. The second is the only time in the story that he asks to be told something, and he looks at the one who would know.
 */
export const QUESTION: readonly Acted[] = [
  { who: "viking", raven: [[0, "front"], [150, "aside"], [190, "front"]], viking: [[0, "l_chair"], [26, "l_came"], [84, "l_chair"]], back: 190, round: 420, hush: 1e9 },
  { who: "viking", raven: [[0, "front"], [34, "upat"]], viking: [[0, "l_chair"], [16, "l_up"], [36, "l_asks"], [92, "l_waits"], [210, "l_chairs"], [244, "l_waits"]], back: 92, round: 420, hush: 1e9 },
  { who: "raven", raven: [[0, "upat"], [26, "beside"], [118, "upat"], [LIES, "tellshim"], [LIES + 54, "upat"], [LIES + 150, "beside"]], viking: [[0, "l_waits"], [LIES + 30, "l_heard"], [LIES + 96, "l_lets"]], back: LIES + 150, round: LIES + 420, late: LIES, hushes: "asideat", hush: 1e9 }
];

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

/** Bygdøy, by the board on the bench (order 155): all three lines are said to the board. The viking looks at it too, and then at him; he would have liked to sit there. */
export const BOARD: readonly Acted[] = [
  { who: "raven", raven: [[0, "tellsit"], [40, "atboard"], [118, "along"], [160, "atboard"]], viking: [[0, "sits"], [46, "board"], [120, "heeds"], [172, "board"]], back: 160, round: 330 },
  { who: "raven", raven: [[0, "corner"], [52, "atboard"], [74, "edgeof"], [126, "atboard"], [188, "edgeof"]], viking: [[0, "board"], [70, "rules"], [132, "heeds"], [176, "rules"]], back: 126, round: 320 },
  { who: "raven", raven: [[0, "idiot"], [34, "fondly"], [140, "atboard"], [190, "fondly"]], viking: [[0, "rules"], [18, "looked"], [64, "soft"], [150, "board"]], back: 64, round: 330 }
];
/** Without the music, for as long as the line stands. */
const ALL = 1e9;
/** How long he listens after he has called into the feather: two seconds and a half. He blinks once in it: a picture where nothing at all stirs was taken for one that had stuck. */
export const LISTENS = 150;
/** How long he looks at whoever presses while he listens, and how long he leaves it at least before he does it again. */
export const HUSH = { looks: 42, again: 40 } as const;
/** How long his word is up before that: one has to find it in a picture that has only just come. */
const SAID = 76;
/**
 * Bygdøy, by the ship that was dug out of a grave (order 155, ADR 0149). He calls into the feather, and listens, and nobody can hurry it. Then his face
 * again, and it is as if nothing had been; only that he looks once more.
 */
export const SHIP: readonly Acted[] = [
  { who: "raven", raven: [[0, "usual"]], viking: [[0, "feather"]], near: [[0, "calls"], [SAID, "listens"], [SAID + 82, "shuts"], [SAID + 90, "listens"]], hushes: "hushes", gone: SAID, goes: SAID + LISTENS, hush: ALL, back: 0, round: SAID + LISTENS },
  { who: "raven", raven: [[0, "usually"], [44, "usual"], [110, "notes"], [140, "usual"]], viking: [[0, "feather"], [34, "sees"], [124, "feather"], [176, "sees"]], back: 140, round: 320, hush: ALL },
  { who: "raven", raven: [[0, "usual"], [40, "deaf"], [82, "flat"], [150, "atfeather"], [210, "usual"]], viking: [[0, "sees"], [58, "wall"], [104, "crooked"], [176, "feather"]], back: 104, round: 340, late: 40, hush: 40 }
];

/** Korketrekkeren, on the sledge (order 155). The viking waits for the rest of it; there is no more. Then he looks down the hill, and that is where it is left. */
export const SLEDGE: readonly Acted[] = [
  { who: "raven", raven: [[0, "askedhim"], [44, "once"], [112, "heeds"], [160, "once"]], viking: [[0, "heeds"], [56, "rest"]], back: 112, round: 300 },
  { who: "raven", raven: [[0, "onsdag"], [38, "flatter"], [96, "well"]], viking: [[0, "rest"], [30, "blank"], [112, "hill"], [188, "looked"], [226, "hill"]], back: 188, round: 400 }
];
/** Vigelandsparken (order 155): it sounds nice, and the viking thinks so too, till he sees how the raven says it. */
export const STONE: readonly Acted[] = [
  { who: "raven", raven: [[0, "wrong"], [44, "wronged"], [120, "heeds"], [160, "wronged"]], viking: [[0, "heeds"], [52, "hears"], [130, "heeds"]], back: 120, round: 320 },
  { who: "raven", raven: [[0, "careful"], [30, "pleasant"], [52, "careful"], [84, "pleasant"]], viking: [[0, "heeds"], [34, "nice"], [112, "stays"], [150, "goes"]], back: 150, round: 360 },
  { who: "raven", raven: [[0, "again"], [42, "anew"], [136, "wronged"], [190, "anew"]], viking: [[0, "goes"], [60, "starts"], [92, "leaves"], [150, "goes"]], back: 92, round: 340 }
];

/** Østensjøvannet: how long the viking holds his hands over his ears before the raven answers; the silence after that, nearly four seconds; and when a ring begins to spread in it. */
export const EARS = 104;
export const LAKE = 228;
const RING = { at: 42, each: 11, of: 10 } as const;
/**
 * Østensjøvannet, by the water (order 156, ADR 0154). The viking asks without a word: it was loud, and he does as the raven did on the railing. The raven answers
 * lightly, and looks out over the water before he has quite said it. Then it is quiet, and a ring spreads and is gone. What he says then is to nobody, and nobody looks at anybody.
 */
export const LAKESIDE: readonly Acted[] = [
  {
    who: "raven",
    raven: [[0, "water0"], [34, "ohsees"], [EARS, "ohthat"], [EARS + 42, "lightly"], [EARS + 66, "water0"]],
    viking: [[0, "earshut"], [44, "ears"], [EARS + 58, "heeds"], [EARS + 150, "outtoo"]],
    back: EARS + 150, round: EARS + 360, late: EARS, laps: 1e9
  },
  {
    who: "raven",
    raven: [[0, "water0"], ...Array.from({ length: RING.of }, (_, k) => [RING.at + k * RING.each, `ring${k}`] as const), [RING.at + RING.of * RING.each, "still0"], [LAKE, "no"], [LAKE + 22, "still0"]],
    viking: [[0, "outtoo"], [RING.at + 26, "ringtoo"], [LAKE - 54, "outtoo"]],
    back: LAKE + 22, round: LAKE + 300, late: LAKE, hushes: "notyet", hush: 1e9, laps: 1e9, plip: RING.at
  }
];

/** Gamlebyen, by the board on the bench in the market street (order 156): the same game. The viking asks with his eye on the piece at the edge; and the raven looks at it as at somebody he knows. */
export const TRIED: readonly Acted[] = [
  { who: "raven", raven: [[0, "tellsit"], [46, "atboard"], [104, "edgeof"], [168, "atboard"]], viking: [[0, "heeds"], [30, "board"], [100, "rules"], [176, "board"]], back: 104, round: 330 },
  { who: "viking", raven: [[0, "atboard"], [26, "edgeof"], [110, "heeds"], [142, "edgeof"]], viking: [[0, "hmedge"], [38, "rules"], [112, "heeds"], [150, "rules"]], back: 110, round: 270 },
  { who: "raven", raven: [[0, "itdid"], [42, "atpiece"], [170, "fondly"], [226, "atpiece"]], viking: [[0, "rules"], [24, "looked"], [66, "soft"], [112, "smiles"]], back: 112, round: 340 }
];

/** How long it is quiet in Bjørvika between what he says and what he asks: four seconds and a half, and in it he begins to say something and does not. */
export const THINKS = 270;
/**
 * Bjørvika, high over the town (order 156, ADR 0154). He says it with his back to the viking, and then it is quiet. In it he breathes, is about to say something,
 * and swallows it. Then he turns round and asks; and the viking has the answer on his tongue, and keeps it.
 */
export const CRANES: readonly Acted[] = [
  { who: "raven", raven: [[0, "kept"], [44, "overtown"], [104, "breathes"], [156, "overtown"], [212, "breathes"]], viking: [[0, "hears"], [30, "behind"]], back: 104, round: 320, hush: ALL },
  {
    who: "raven",
    raven: [[0, "overtown"], [34, "breathes"], [78, "would"], [104, "wouldnt"], [132, "would"], [144, "wouldnt"], [158, "swallows"], [178, "swallowed"], [214, "streets"], [THINKS, "whoelse"], [THINKS + 120, "whoat"], [THINKS + 200, "whoelse"]],
    // He sees it, and looks out where the other looks, and lets him be; so he is looked at before he looks.
    viking: [[0, "behind"], [84, "minds"], [176, "outtoo"], [THINKS + 14, "isasked"], [THINKS + 62, "wouldsay"], [THINKS + 92, "keepsit"]],
    back: THINKS + 120, round: THINKS + 320, late: THINKS, hushes: "notnow", hush: ALL
  }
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
  if (before && before !== now && since < TWEEN && !calm && side(before) === side(now)) return `${before}>${now}:${since < TWEEN / 2 ? 0 : 1}`;
  return blinksAt(who, t) ? `${now}~` : now;
}
/** The raven's cel `k` steps after somebody has pressed in a silence, where he would have had `cel`: his eye goes to them, and back to what it was at. */
export function hushAt(hushes: string, cel: string, k: number, calm: boolean): string {
  const was = cel.replace(/~$/, "").replace(/^.*>(.*):\d$/, "$1");
  if (calm || (k >= TWEEN && k < HUSH.looks - TWEEN)) return hushes;
  const [a, b, u] = k < TWEEN ? [was, hushes, k] : [hushes, was, k - HUSH.looks + TWEEN];
  return `${a}>${b}:${u < TWEEN / 2 ? 0 : 1}`;
}
/** The look of its one picture at step `t`: a cut, and nobody blinks in it. */
export const nearAt = (near: Track, t: number) => near.reduce((now, [from, look]) => (from <= t ? look : now), near[0][1]);
/** Every cel a line can show, the ones it begins with first. */
export function celsOf(act: Acted, calm: boolean): { who: "raven" | "viking" | "near"; cel: string }[] {
  if (act.near) return [...new Set([...act.near.map(([, look]) => look), ...(act.hushes ? [act.hushes] : [])])].map((cel) => ({ who: "near", cel }));
  const out: { who: "raven" | "viking"; cel: string }[] = [];
  const add = (who: "raven" | "viking", cel: string) => void (out.some((o) => o.who === who && o.cel === cel) || out.push({ who, cel }));
  for (const who of ["raven", "viking"] as const) add(who, act[who][0][1]);
  for (const who of ["raven", "viking"] as const) for (const [, look] of act[who]) add(who, look);
  for (let t = 0; t < act.round + 2 * 173 * 8; t++) for (const who of ["raven", "viking"] as const) add(who, celAt(act, who, t, calm));
  if (act.hushes) for (let t = 0; t < (act.late ?? 0); t++) for (const k of [0, TWEEN / 2, TWEEN, HUSH.looks - TWEEN, HUSH.looks - 1]) add("raven", hushAt(act.hushes, celAt(act, "raven", t, calm), k, calm));
  return out;
}

