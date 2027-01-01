// The way home (order 157, ADR 0156): what happens on the last page, step by step, with no page in it, so the tests can walk all of it. Some of its pictures are
// turned by a press, as everywhere. Some go by themselves, and no press hurries them. And two wait for a button that says what it does, for as long as he likes:
// *Call*, when the raven cannot; and *Sit*.

/** The pictures, in their order; a reader of the screen is told one thing for each (`heard.ts`). */
export const BEATS = ["beak", "call", "silence", "answer", "typisk", "wind", "worked", "what", "forget", "board", "sits", "important", "nei", "again", "cap"] as const;
export type BeatId = (typeof BEATS)[number];

/** What is painted, by name: what stands before the point is one picture, whose first is the whole of it and the others what is different in it. */
export const CELS = [
  "beak.shut", "beak.in", "beak.half", "beak.open", "beak.shake", "beak.swallow", "beak.blink", "beak.you",
  "call.breath", "call.out", "call.last",
  "row.listens", "row.blinks", "row.strains", "row.there", "row.tilts", "row.brother", "row.low", "row.away", "row.awayblinks", "row.hears", "row.down",
  "typisk.one", "typisk.both", "typisk.blinks",
  "hip.still", "hip.stirs", "hip.lifts", "hip.flies", "hip.crown", "hip.crowns", "hip.opens", "hip.wakes",
  "pair.worked", "pair.what", "pair.forget",
  "board.both", "board.blinks", "board.glances",
  "bench.sits", "bench.blinks", "bench.important", "bench.nei", "bench.again",
  "last.takes", "last.puts"
] as const;
export type Cel = (typeof CELS)[number];

type Track = readonly (readonly [at: number, cel: Cel])[];
interface Beat {
  /**
   * How it is left: by itself, when it has lasted so long; by a press, when it has stood so long (one before that is remembered); by the button, which has its word
   * when it has lasted so long, and by nothing else.
   */
  by: "itself" | "press" | "button";
  lasts: number;
  plays: Track;
  /** And what moves in another place of the same picture, by a time of its own. */
  too?: Track;
  /** What the button says, where it is the button that does it. */
  does?: Does;
  /** When it has played through: what goes on for as long as it waits, and how long that is. */
  waits?: { plays: Track; lasts: number };
  /** What is heard, and when. */
  sounds?: readonly (readonly [at: number, sound: Sound])[];
  /** Back does not go behind this one. */
  floor?: true;
}
export type Sound = "breath" | "click" | "call" | "answer" | "says" | "typisk" | "wind" | "quill" | "ruffle" | "worked" | "forget" | "bends" | "sits" | "asks" | "again" | "cap";
/** What the button says (`said.ts`). */
export type Does = "call" | "sit";

/** He draws his breath, opens his bill, and nothing comes: from step `t`, open for `n`. */
const tries = (t: number, n: number): Track => [
  [t, "beak.in"], [t + 22, "beak.half"], [t + 28, "beak.open"],
  ...Array.from({ length: Math.floor(n / 14) }, (_, k) => [t + 40 + k * 14, k % 2 ? "beak.open" : "beak.shake"] as const),
  [t + 28 + n, "beak.half"], [t + 36 + n, "beak.swallow"], [t + 70 + n, "beak.shut"]
];

/** Held steps of nothing, from the word being gone till somebody answers. */
export const NOTHING = 420;

export const PLAYS: Readonly<Record<BeatId, Beat>> = {
  beak: {
    by: "button",
    does: "call",
    lasts: 390,
    plays: [[0, "beak.shut"], ...tries(50, 84), ...tries(228, 42), [350, "beak.you"]],
    waits: { lasts: 420, plays: [[0, "beak.you"], [96, "beak.blink"], [101, "beak.you"], [150, "beak.shut"], ...tries(190, 28), [330, "beak.you"]] },
    sounds: [[50, "breath"], [134 + 36, "click"], [228, "breath"], [270 + 36, "click"]]
  },
  call: { by: "itself", lasts: 96, plays: [[0, "call.breath"], [22, "call.out"], [84, "call.last"]], sounds: [[22, "call"]], floor: true },
  silence: {
    by: "itself",
    lasts: 120 + NOTHING,
    plays: [
      [0, "row.listens"], [110, "row.blinks"], [115, "row.listens"], [144, "row.strains"], [204, "row.there"], [272, "row.tilts"], [318, "row.blinks"], [323, "row.listens"],
      [340, "row.brother"], [398, "row.low"], [452, "row.away"], [500, "row.awayblinks"], [505, "row.away"]
    ]
  },
  answer: { by: "itself", lasts: 178, plays: [[0, "row.away"], [16, "row.hears"], [84, "row.down"]], sounds: [[1, "answer"]] },
  typisk: { by: "press", lasts: 124, plays: [[0, "typisk.one"], [78, "typisk.both"]], waits: { lasts: 260, plays: [[0, "typisk.both"], [180, "typisk.blinks"], [185, "typisk.both"]] }, sounds: [[1, "says"], [78, "typisk"]] },
  // It is the leaves first, then the feather in the belt, for the first time; and then his crown, and he has not moved.
  wind: {
    by: "itself",
    lasts: 352,
    plays: [[0, "hip.still"], [186, "hip.crown"], [196, "hip.crowns"], [212, "hip.crown"], [222, "hip.crowns"], [240, "hip.crown"], [250, "hip.crowns"], [286, "hip.opens"], [318, "hip.wakes"]],
    too: [[0, "hip.still"], ...Array.from({ length: 22 }, (_, k) => [96 + k * 11 + (k % 3) * 2, (["hip.stirs", "hip.lifts", "hip.stirs", "hip.flies", "hip.lifts"] as const)[k % 5]] as const)],
    sounds: [[20, "wind"], [96, "quill"], [140, "wind"], [186, "ruffle"], [262, "wind"]]
  },
  worked: { by: "press", lasts: 50, plays: [[0, "pair.worked"]], sounds: [[1, "worked"]] },
  what: { by: "press", lasts: 26, plays: [[0, "pair.what"]], sounds: [[1, "says"]] },
  forget: { by: "press", lasts: 26, plays: [[0, "pair.forget"]], sounds: [[1, "forget"]] },
  // And then there is the other thing. It waits as the first did.
  board: {
    by: "button",
    does: "sit",
    lasts: 130,
    plays: [[0, "board.both"], [84, "board.glances"], [118, "board.both"]],
    waits: { lasts: 340, plays: [[0, "board.both"], [120, "board.blinks"], [125, "board.both"], [214, "board.glances"], [262, "board.both"]] },
    sounds: [[1, "bends"]]
  },
  sits: { by: "press", lasts: 84, plays: [[0, "bench.sits"]], waits: { lasts: 200, plays: [[0, "bench.sits"], [70, "bench.blinks"], [75, "bench.sits"]] }, sounds: [[1, "sits"]], floor: true },
  important: { by: "press", lasts: 26, plays: [[0, "bench.important"]], sounds: [[1, "asks"]] },
  nei: { by: "press", lasts: 26, plays: [[0, "bench.nei"]], sounds: [[1, "says"]] },
  again: { by: "press", lasts: 26, plays: [[0, "bench.again"]], sounds: [[1, "again"]] },
  cap: { by: "press", lasts: 120, plays: [[0, "last.takes"], [64, "last.puts"]], sounds: [[64, "cap"]] }
};

/** The button's word has stood this long before a press is for it; and a finger that hammers has to have rested this long. */
export const MEANT = { stood: 24, rested: 20 } as const;
/** A press turns no line before it has been up this long: it was for the one before. */
const HIS = 14;
/** How long one sees that he has pressed, where it does nothing. */
export const SEEN = 16;
/** A line that waits has stood this long: the small mark comes (the talk's own, `READ` in `raven/talk.ts`). */
const TELLS = 150;

const WINDY = BEATS.indexOf("wind");

export type Went = "seen" | "kept" | "turned" | "itself" | "over" | null;

const now = (track: Track, t: number): Cel => {
  let cel = track[0][1];
  for (const [at, c] of track) if (at <= t) cel = c;
  return cel;
};

export function createHomeward() {
  let n = 0;
  let t = 0;
  let kept = false;
  /** Steps since he last pressed, and since a press that did nothing. */
  let rested = Infinity;
  let seen = Infinity;
  /** Steps since the wind came back; nought before. */
  let blows = 0;
  const beat = () => PLAYS[BEATS[n]];
  const to = (k: number) => ((n = k), (t = 0), (kept = false));
  const on = (went: "turned" | "itself"): Went => {
    if (n >= BEATS.length - 1) return "over";
    to(n + 1);
    return went;
  };
  return {
    get at() {
      return n;
    },
    get id(): BeatId {
      return BEATS[n];
    },
    /** Held steps this picture has been up. */
    get t() {
      return t;
    },
    /** The number of the last of them. */
    last: BEATS.length - 1,
    /** Straight to one of them, for the tools. */
    go(k: number) {
      to(k);
    },
    begin() {
      to(0);
      rested = seen = Infinity;
      blows = 0;
    },
    /** One held step; `there`, whether what it would show is painted (till it is, the time stands still). */
    step(there: (cel: Cel) => boolean): Went {
      rested++;
      seen++;
      if (!this.cels.every(there)) return null;
      t++;
      if (n >= WINDY) blows++;
      else blows = 0;
      const b = beat();
      if (b.by === "itself" && t >= b.lasts) return on("itself");
      if (b.by === "press" && kept && t >= b.lasts) return on("turned");
      return null;
    },
    press(): Went {
      const b = beat();
      const since = rested;
      rested = 0;
      if (b.by === "press" && t >= HIS) {
        if (t >= b.lasts) return on("turned");
        kept = true;
        return "kept";
      }
      if (b.by === "button" && t >= b.lasts + MEANT.stood && since >= MEANT.rested) return on("turned");
      seen = 0;
      return "seen";
    },
    /** Back, to the picture the history names: no further than to the last that he cannot undo. */
    back(k: number): number {
      let least = 0;
      BEATS.slice(0, n + 1).forEach((id, i) => PLAYS[id].floor && (least = i));
      // What goes by itself is not gone back to either.
      while (least < n && PLAYS[BEATS[least]].by === "itself") least++;
      const want = Math.max(least, Math.min(n, k));
      if (want !== n) to(want), (t = Math.min(1, t));
      return n;
    },
    get cels(): readonly Cel[] {
      const b = beat();
      const cel = b.waits && t >= b.lasts ? now(b.waits.plays, (t - b.lasts) % b.waits.lasts) : now(b.plays, t);
      return b.too ? [cel, now(b.too, t)] : [cel];
    },
    get blows() {
      return blows;
    },
    /** What is heard in this very step. */
    get sound(): Sound | null {
      return beat().sounds?.find(([at]) => at === t)?.[1] ?? null;
    },
    /** What the button says; null, not yet. */
    get word(): Does | null {
      const b = beat();
      return t >= b.lasts ? b.does ?? null : null;
    },
    /** A press turns it, now or when it has stood its time. */
    get turns() {
      return beat().by === "press";
    },
    /** It has just been pressed, and nothing came of it. */
    get hushed() {
      return seen < SEEN;
    },
    /** He may turn it, and has not. */
    get tells() {
      return beat().by === "press" && t >= Math.max(TELLS, beat().lasts);
    }
  };
}
export type Homeward = ReturnType<typeof createHomeward>;
