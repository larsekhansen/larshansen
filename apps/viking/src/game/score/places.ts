import { placePan } from "./pan";
import type { Part, Voice } from "@larshansen/pixelkit/sfx";
import { louder } from "./beds";
import { soundsFor } from "./notes";

// A sound of place in every level (order 80, ADR 0062, G67): one or two things the player can see call now and then (gulls on the
// jetty, a train in its tunnel, a fall's roar, a crowd, a ship's horn far out), louder as he comes near, panned to their side. Over
// the bed, under the music; through a layer of the bus, so a card, the mound, the pause and the duck do to them what they do to the
// bed. Each level names its own in its definition (`places`, with its x in the world); the kinds are here.
//
// Rules (held by `score.test.ts`):
// - sparse: a call now and then (`every`, seconds, a random wait between the two), never a loop;
// - bounded: at most `CAP` sound at once, in any level; a call that would make more waits for its next turn;
// - stated: where each is, in its level's definition, as data (since order 93 its height too, `y`: what is heard is that far from
//   him across and up or down, so a sparrow on the square is out of reach from the top of a tower);
// - heard on the way (order 93, #236): a place he comes near that has not called since he was last out of its reach calls soon
//   (`SOON`, once he is within `COME` of its reach), never sooner than its least wait after its last call; its later calls wait;
// - no meaning: nothing that sounds like what the rules do. No bell (the ledges on a beat ring bells), no quack where ducks are
//   enemies, no splash (falling in), no cheer (the rune's hurra), no rattle of three low knocks (a ledge about to go), no rumble where
//   a train is a carrier's arrival (the tunnel's sound is far down the tunnel, long and soft). Where a gull is an enemy (Langkaia,
//   Rådhuset) the cries are placed more than a reach away from it.

export type PlaceKind = "gull" | "eider" | "sparrow" | "flag" | "crowd" | "fall" | "loon" | "train" | "horn" | "tram" | "creak" | "fountain" | "brook" | "tit" | "reeds" | "torch" | "fire";

/**
 * A thing in a level that is heard: its kind and its x in the world (pixels), and since order 93 its height (`y`, world pixels down
 * from the map's top): where it is heard from, the ground or water under it as its level's map has it, raised by what it is (a gull
 * over the quay, a flag on its pole). Without one (Korketrekkeren's, on a run of ramps) it is at his height, as before.
 */
export interface Place {
  kind: PlaceKind;
  x: number;
  y?: number;
}

export interface PlaceSound {
  words: { nb: string; en: string };
  /** The wait between two calls, seconds: the least and the most. */
  every: readonly [number, number];
  /** How far it is heard, pixels: at its x as loud as it is written, nothing at `reach`. */
  reach: number;
  /** One call, `r` a number in [0, 1) that varies it. */
  make: (r: number) => Part[];
}

/** At most this many places' sounds at once, in any level. */
export const CAP = 2;
/**
 * How loud a call is, near him, against its parts as written: 6 dB up, so a gull at arm's length reads about 7 LU under the music
 * while it calls rather than 13 (`o80/sounds.md`); still under the bed's own swells at the edge of its reach.
 */
export const NEAR = 2;

const k = (r: number, spread = 0.06) => 1 + (r * 2 - 1) * spread;

/** A small fire (order 152): two or three dry ticks, and now and then a stick that gives. */
type Tick = Extract<Part, readonly ["n", ...unknown[]]>;
export const crackle = (r: number): Tick[] => [0, 0.09 + r * 0.2, 0.42 + r * 0.3].map((d, i): Tick => ["n", 4200 - i * 700, 2300, 0.01, 0.022 - i * 0.004, d]).concat(r > 0.6 ? [["n", 900, 300, 0.05, 0.03, 0.8]] : []);

/** The lake against its bank (order 156), from somebody who sits by it: two soft strokes, the second back out again. `plip`: something has been up for air. */
export const laps = (r: number): Tick[] => [["n", 420 + r * 160, 900, 0.34, 0.016, 0], ["n", 820, 300, 0.5, 0.013, 0.26 + r * 0.2]];
export const PLIP: readonly Voice[] = [["t", "sine", 300, 620, 0.07, 0.03], ["n", 1400, 500, 0.09, 0.012, 0.03]];

export const SOUNDS: Readonly<Record<PlaceKind, PlaceSound>> = {
  gull: {
    words: { nb: "Måker", en: "Gulls" },
    every: [7, 15],
    reach: 520,
    make: (r) => {
      const f = k(r);
      return [0, 0.32, ...(r > 0.5 ? [0.6] : [])].flatMap((d, i) => [
        ["t", "sawtooth", 1650 * f * (1 - i * 0.04), 1200 * f, 0.24, 0.016, d] as Part,
        ["t", "square", 1650 * f * (1 - i * 0.04), 1250 * f, 0.2, 0.005, d] as Part
      ]);
    }
  },
  eider: {
    words: { nb: "Ærfugl på vannet", en: "Eiders on the water" },
    every: [9, 18],
    reach: 420,
    make: (r) => {
      const f = k(r);
      return [
        ["t", "sine", 330 * f, 300 * f, 0.14, 0.03],
        ["t", "sine", 300 * f, 450 * f, 0.32, 0.03, 0.17],
        ["t", "triangle", 300 * f, 450 * f, 0.32, 0.01, 0.17]
      ];
    }
  },
  sparrow: {
    words: { nb: "Spurver", en: "Sparrows" },
    every: [5, 11],
    reach: 380,
    make: (r) => [0, 0.09, 0.2, ...(r > 0.4 ? [0.29] : [])].map((d, i) => ["t", "sine", (4300 - i * 120) * k(r), 3700 * k(r), 0.05, 0.01, d] as Part)
  },
  flag: {
    words: { nb: "Flagget i vinden", en: "The flag in the wind" },
    every: [6, 12],
    reach: 400,
    make: (r) => [
      ["s", 1500, 3500 * k(r, 0.15), 1.2, 0.014, 0, 0.35],
      ["s", 1800, 4200 * k(r, 0.15), 0.8, 0.008, 0.5, 0.25]
    ]
  },
  crowd: {
    words: { nb: "Folk som prater", en: "A crowd talking" },
    every: [6, 12],
    reach: 560,
    make: (r) => [
      ["s", 400, 1300 * k(r, 0.1), 3, 0.022, 0, 1.2],
      ["s", 700, 2000 * k(r, 0.1), 2.5, 0.012, 0.4, 1]
    ]
  },
  fall: {
    words: { nb: "Fossen", en: "The falls" },
    every: [5, 9],
    reach: 480,
    make: (r) => [
      ["s", 300, 2400 * k(r, 0.1), 4, 0.03, 0, 1.6],
      ["s", 2000, 5000, 3, 0.012, 0.5, 1.2]
    ]
  },
  loon: {
    words: { nb: "En lom på Sognsvann", en: "A loon on Sognsvann" },
    every: [14, 24],
    reach: 700,
    make: (r) => {
      const f = k(r, 0.03);
      return [
        ["h", "sine", 680 * f, 0.5, 0.014, 0, 0.25, 0.3, 0],
        ["h", "sine", 900 * f, 0.8, 0.016, 0.6, 0.2, 0.4, 0],
        ["h", "sine", 800 * f, 0.6, 0.012, 1.55, 0.15, 0.5, 0]
      ];
    }
  },
  train: {
    words: { nb: "T-banen langt inne i tunnelen", en: "The T-bane far down its tunnel" },
    every: [12, 22],
    reach: 640,
    make: (r) => [
      ["s", 90, 520 * k(r, 0.1), 6, 0.05, 0, 2.5],
      ["s", 250, 950, 5, 0.016, 0.6, 2.2]
    ]
  },
  horn: {
    words: { nb: "Et skip langt ute på fjorden", en: "A ship far out on the fjord" },
    every: [16, 28],
    reach: 900,
    make: () => [
      ["h", "sawtooth", 110, 1.4, 0.012, 0, 0.15, 0.6, 500],
      ["h", "sawtooth", 146.8, 1.4, 0.007, 0, 0.15, 0.6, 500]
    ]
  },
  tram: {
    words: { nb: "Trikken i svingen", en: "The tram in the curve" },
    every: [12, 20],
    reach: 520,
    make: (r) => [
      ["s", 150, 700, 2.5, 0.03, 0, 1],
      ["h", "sine", 2950 * k(r, 0.03), 0.6, 0.005, 0.3, 0.15, 0.3, 0]
    ]
  },
  creak: {
    words: { nb: "Vikingskipet som knirker", en: "The Viking ship creaking" },
    every: [8, 15],
    reach: 520,
    make: (r) => [
      ["t", "triangle", 150 * k(r), 125 * k(r), 0.6, 0.012],
      ...[0, 0.05, 0.09, 0.12, 0.14, 0.16, 0.18, 0.2].map((d) => ["n", 1500, 700, 0.025, 0.012, d * 2.5] as Part)
    ]
  },
  fountain: {
    words: { nb: "Fontenen", en: "The fountain" },
    every: [6, 11],
    reach: 420,
    make: (r) => [["s", 2500, 6000 * k(r, 0.1), 2.5, 0.015, 0, 0.8]]
  },
  brook: {
    words: { nb: "Bekken i juvet", en: "The brook in the gap" },
    every: [4, 8],
    reach: 420,
    make: (r) => [["s", 800, 3000 * k(r, 0.1), 3, 0.025, 0, 1]]
  },
  tit: {
    words: { nb: "Svartmeis", en: "Coal tits" },
    every: [6, 12],
    reach: 380,
    make: (r) => [0, 0.12, 0.24].map((d) => ["t", "sine", 7000 * k(r, 0.03), 6700 * k(r, 0.03), 0.04, 0.006, d] as Part)
  },
  reeds: {
    words: { nb: "Sivet som rasler", en: "The reeds rustling" },
    every: [6, 12],
    reach: 400,
    make: (r) => [["s", 3000, 7000 * k(r, 0.1), 1.5, 0.012, 0, 0.5]]
  },
  torch: {
    words: { nb: "Fakler som spraker", en: "Torches crackling" },
    every: [4, 9],
    reach: 360,
    make: (r) => [0, 0.13, 0.31, 0.38, 0.62, 0.8].filter((_, i) => i < 4 + Math.floor(r * 3)).map((d) => ["n", 5000, 2500, 0.012, 0.03, d + r * 0.05] as Part)
  },
  fire: { words: { nb: "Et lite bål", en: "A small fire" }, every: [2, 4], reach: 320, make: (r) => crackle(r) }
};

/**
 * A level's places as they are being heard: each one's next call (seconds on the audio clock), and when the calls sounding end; since
 * order 93 when each last called, and whether he has come near it since he was last out of its reach.
 */
export interface Placing {
  next: number[];
  ends: number[];
  last?: number[];
  near?: boolean[];
}

/** Order 93 (#236): how near is near, a share of a place's reach (there a call is NEAR × 0.16 as loud as written, 10 dB under near). */
export const COME = 0.6;
/** How soon a place he has come near calls, seconds: the least and the most (so two that he comes to at once seldom call together). */
export const SOON: readonly [number, number] = [0.4, 1.6];

/**
 * Once a frame (orders 80 and 93): each place within his reach whose time has come calls, if fewer than `CAP` are sounding: as loud as
 * it is near him (the square of how near, across and up or down), panned to its side (by how far across); then it waits again. A place
 * he comes within `COME` of its reach, out of its reach since its last call, calls `SOON`. `play` puts the parts on the clock.
 */
export function hearPlaces(places: readonly Place[], st: Placing, him: { x: number; y?: number }, now: number, play: (parts: readonly Part[], at: number, pan: number) => void, rand = Math.random) {
  st.ends = st.ends.filter((e) => e > now);
  const last = (st.last ??= []);
  const near = (st.near ??= []);
  places.forEach((pl, i) => {
    const s = SOUNDS[pl.kind];
    const across = pl.x - him.x;
    const d = Math.hypot(across, pl.y === undefined || him.y === undefined ? 0 : pl.y - him.y);
    if (d >= s.reach) return void (near[i] = false);
    if (!near[i]) {
      if (d >= s.reach * COME) return;
      near[i] = true;
      st.next[i] = Math.max(now + SOON[0] + (SOON[1] - SOON[0]) * rand(), (last[i] ?? -Infinity) + s.every[0]);
    }
    if (now < st.next[i]) return;
    st.next[i] = now + s.every[0] + (s.every[1] - s.every[0]) * rand();
    if (st.ends.length >= CAP) return;
    const parts = s.make(rand()).map((p) => louder(p, NEAR * (1 - d / s.reach) ** 2));
    const at = now + 0.05;
    // To its side, at most as far as a named sound since order 119 (0.8 before: its two sides added 1.8 dB under it in the middle).
    play(parts, at, placePan(across / s.reach));
    st.ends.push(at + soundsFor(parts));
    last[i] = at;
  });
}
