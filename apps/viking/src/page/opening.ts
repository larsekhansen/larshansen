// The first page (order 158, ADR 0160): what happens on it, step by step, with no page in it, so the tests can walk all of it. Four pictures. Three of them wait for a
// press. The second goes by itself, and so does the one who goes; a press meanwhile does not cut it off and is not kept waiting either: what is left goes by in a blink.

export const BEATS = ["board", "lights", "says", "dive", "morning"] as const;
export type BeatId = (typeof BEATS)[number];

/** What its two buttons say: the way in's word, and the way home's (`SKIP` in `render/wayin.ts`, `ON` in `said.ts`; both come with files of the game's own). */
export const SKIP = { nb: "Hopp over", en: "Skip" } as const;
export const ON = { nb: "Videre", en: "Next" } as const;

/** What stands behind the two of them: the night, the same with its lights coming on, near him, and the morning. */
export type Ground = "night" | "lights" | "near" | "morning";
/** The pieces that are laid over it, by name. In the order they are wanted in: the first three are the first picture. */
export const CELS = [
  "king.from", "ours.thinks", "his.plays",
  "ours.blinks", "his.blinks", "his.bored",
  "his.glances", "his.looks", "his.takes", "his.lifts", "his.puts", "king.to", "ours.lit", "ours.litBlinks", "ours.sees", "his.leans", "his.leansBlinks",
  "near.says",
  "away.0", "away.1", "away.2", "away.3", "away.4", "away.5", "away.6", "away.7", "away.8", "away.9", "away.10", "away.11", "away.12", "away.13", "away.14", "away.15", "ours.asks", "ours.after",
  "king.day", "ours.waits", "ours.waitsBlinks", "ours.looksOut"
] as const;
export type Cel = (typeof CELS)[number];

type Track = readonly (readonly [at: number, cel: Cel | null])[];
interface Beat {
  ground: Ground;
  by: "press" | "itself";
  /** Steps till it has played through; what is pressed before that is for when it has. */
  lasts: number;
  tracks: readonly Track[];
  /** And what goes on for as long as it waits. */
  waits?: { lasts: number; tracks: readonly Track[] };
  sounds?: readonly (readonly [at: number, sound: Sound])[];
}
export type Sound = "jump" | "street" | "near" | "king" | "says" | "wings" | "day";

/** The steps from the first light till all of it is lit. */
export const COMES = 226;
/** The night gives way to the morning in so many. */
export const DAWNS = 54;

const TAKES = 100;
const PUTS = TAKES + 52;
/** He goes in so many pictures. */
export const AWAY = 16;
const still = (cel: Cel): Track => [[0, cel]];

export const PLAYS: Readonly<Record<BeatId, Beat>> = {
  // He thinks about his move. The other has been waiting for it, and has been through all there is to look at.
  board: {
    ground: "night",
    by: "press",
    lasts: 14,
    tracks: [still("king.from"), still("ours.thinks"), still("his.plays")],
    waits: {
      lasts: 420,
      tracks: [still("king.from"), [[0, "ours.thinks"], [150, "ours.blinks"], [156, "ours.thinks"], [322, "ours.blinks"], [328, "ours.thinks"]], [[0, "his.plays"], [64, "his.bored"], [112, "his.blinks"], [117, "his.bored"], [140, "his.plays"], [236, "his.blinks"], [241, "his.plays"], [262, "his.blinks"], [267, "his.bored"], [380, "his.plays"]]]
    }
  },
  lights: {
    ground: "lights",
    by: "press",
    lasts: COMES,
    tracks: [
      [[0, "king.from"], [TAKES, null], [PUTS + 14, "king.to"]],
      [[0, "ours.thinks"], [92, "ours.blinks"], [97, "ours.thinks"], [124, "ours.lit"], [PUTS + 30, "ours.litBlinks"], [PUTS + 35, "ours.sees"]],
      [[0, "his.plays"], [18, "his.glances"], [50, "his.looks"], [TAKES, "his.takes"], [TAKES + 24, "his.lifts"], [PUTS, "his.puts"], [PUTS + 14, "his.looks"], [PUTS + 26, "his.leans"]]
    ],
    waits: { lasts: 300, tracks: [still("king.to"), [[0, "ours.sees"], [170, "ours.litBlinks"], [175, "ours.sees"]], [[0, "his.leans"], [88, "his.leansBlinks"], [92, "his.leans"]]] },
    sounds: [[9, "jump"], [24, "street"], [50, "street"], [76, "street"], [104, "near"], [134, "near"], [PUTS + 2, "king"]]
  },
  says: { ground: "near", by: "press", lasts: 42, tracks: [[[0, null], [26, "near.says"]]], sounds: [[26, "says"]] },
  // And there is nobody there.
  dive: {
    ground: "lights",
    by: "itself",
    lasts: 96,
    tracks: [
      still("king.to"),
      [[0, "ours.sees"], [16, "ours.asks"], [44, "ours.after"]],
      [...Array.from({ length: AWAY }, (_, k) => [Math.round(k * 3.4 + k * k * 0.04), `away.${k}` as Cel] as const), [62, null]]
    ],
    sounds: [[1, "wings"]]
  },
  morning: {
    ground: "morning",
    by: "press",
    lasts: DAWNS,
    tracks: [[[0, "king.to"], [30, "king.day"]], [[0, "ours.after"], [30, "ours.waits"]]],
    waits: { lasts: 400, tracks: [still("king.day"), [[0, "ours.waits"], [40, "ours.waitsBlinks"], [46, "ours.waits"], [120, "ours.looksOut"], [262, "ours.waitsBlinks"], [268, "ours.waits"]]] },
    sounds: [[DAWNS - 10, "day"]]
  }
};
/** The pictures before it, and how large the king is on the way, are baked into what he holds: these have the brass one in them. */
export const CARRIES: readonly Cel[] = ["his.takes", "his.lifts", "his.puts"];

/** A press in the picture's first steps was for the one before. */
export const HIS = 12;
/** How many steps go by in one while somebody has pressed who will not wait. */
export const HURRY = 5;

const now = (track: Track, t: number): Cel | null => {
  let cel = track[0][1];
  for (const [at, c] of track) if (at <= t) cel = c;
  return cel;
};
export type Went = "turned" | "itself" | "over" | null;

/** `calm`: nothing flies and nothing comes creeping; the lights are on, he has moved the king, he has gone. */
export function createOpening(calm = false) {
  let n = 0;
  let t = 0;
  let kept = false;
  let heard: Sound[] = [];
  const beat = () => PLAYS[BEATS[n]];
  const to = (k: number, went: Went): Went => {
    if (k >= BEATS.length) return "over";
    (n = k), (t = 0), (kept = false);
    // What moves is gone over: one looks at how it was, and then at how it is.
    if (calm) t = { board: 0, lights: COMES, says: 26, dive: 62, morning: DAWNS }[BEATS[n]];
    return went;
  };
  return {
    get at() {
      return n;
    },
    get id(): BeatId {
      return BEATS[n];
    },
    get t() {
      return t;
    },
    get ground() {
      return beat().ground;
    },
    /** How far the lights have come, in steps; all of them, where he has gone. */
    get lit() {
      return BEATS[n] === "lights" ? Math.min(COMES, t) : n > 1 ? COMES : 0;
    },
    /** How far the morning has. */
    get dawn() {
      return BEATS[n] === "morning" ? Math.min(DAWNS, t) : 0;
    },
    /** One step; `there`, whether what it would show is painted: till it is, the time stands still. */
    step(there: (b: BeatId) => boolean): Went {
      heard = [];
      for (let k = kept ? HURRY : 1; k > 0; k--) {
        if (!there(BEATS[n])) return null;
        t++;
        const b = beat();
        for (const [at, s] of b.sounds ?? []) if (at === t) heard.push(s);
        if (t < b.lasts) continue;
        if (b.by === "itself") return to(n + 1, "itself");
        if (kept) return to(n + 1, "turned");
      }
      return null;
    },
    press(): Went {
      const b = beat();
      if (t < HIS && !calm) return null;
      if (b.by === "press" && t >= b.lasts) return to(n + 1, "turned");
      kept = true;
      return null;
    },
    get cels(): readonly Cel[] {
      const b = beat();
      const on = b.waits && t >= b.lasts ? b.waits.tracks.map((k) => now(k, calm ? 0 : (t - b.lasts) % b.waits!.lasts)) : b.tracks.map((k) => now(k, t));
      return on.filter((c): c is Cel => !!c);
    },
    /** What is heard in this very step. */
    get sounds(): readonly Sound[] {
      return heard;
    },
  };
}
export type Opening = ReturnType<typeof createOpening>;
/** Everything that is laid down in a picture, for whoever asks whether it is painted. */
export const wants = (b: BeatId): readonly Cel[] => [...new Set([...PLAYS[b].tracks, ...(PLAYS[b].waits?.tracks ?? [])].flatMap((k) => k.map(([, c]) => c)).filter((c): c is Cel => !!c))];
/** What has to be there before a picture can begin: of the first, only what stands in it as it begins. */
export const first = (b: BeatId): readonly Cel[] => PLAYS[b].tracks.map((k) => k[0][1]).filter((c): c is Cel => !!c);
