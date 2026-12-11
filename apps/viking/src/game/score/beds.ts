import type { Part } from "@larshansen/pixelkit/sfx";
import type { Loop, Note } from "./notes";

// A bed of sound for every place (order 79, ADR 0062, G47): what fills the silence between the game's sounds, under the music. Each is
// a floor (the bus's long noise, looped without end, through a filter or two) and a cycle of things that come and go over it (swells of
// noise for waves, gusts and passing traffic; short bursts for lapping water and a river's burbles; a sparse tone for a bird or an owl).
// Nothing in a bed can be taken for something in the game: no gull, no bell, no splash, no swan, and no gust where gusts push him
// (Ekeberg and Bjørvika have a steady wind, not a gusting one). A level names its bed in its definition (`bed` in `levels/types.ts`).
//
// Every event of a cycle ends inside it, so a bed rendered over many cycles has only its floor across each seam; the cycles are long
// (23 to 37 s) and the events placed unevenly, so the repeat is not a beat. The order of loudness is the game's sounds, the music, the
// bed: `level` sets each bed as a whole (o79/sounds.md has what each measures).

/** The kinds of bed. */
export type BedKind = "harbour" | "street" | "tunnel" | "snow" | "forest" | "river" | "park" | "lake";

export interface Bed {
  id: BedKind;
  /** What it is, in a few words (the listening page's, in both languages). */
  words: { nb: string; en: string };
  /** The floor: the long noise through a filter, each [type, Hz, Q, volume]; Q of a lowpass in decibels, of a bandpass as a ratio. */
  floors: readonly (readonly [BiquadFilterType, number, number, number])[];
  /** The cycle, seconds. */
  cycle: number;
  /** What comes and goes in a cycle: [seconds into it, the parts]. */
  events: readonly (readonly [number, readonly Part[]])[];
  /** Every volume of it times this. */
  level: number;
}

// The things that come and go, as the kit's parts.
/** A wave, a gust, a car going by: noise that swells, its lowpass rising from `lo` to `hi` and back. */
const swell = (lo: number, hi: number, secs: number, vol: number, rise: number): Part => ["s", lo, hi, secs, vol, 0, rise];
/** Water against a hull, a river's burble: a short burst of noise. */
const burst = (from: number, to: number, secs: number, vol: number, delay = 0): Part => ["n", from, to, secs, vol, delay];
/** A bird's chirp: a quick sine sliding from one pitch to another. */
const chirp = (from: number, to: number, secs: number, vol: number, delay = 0): Part => ["t", "sine", from, to, secs, vol, delay];
/** A held soft tone (an owl's hoot). */
const hoot = (hz: number, secs: number, vol: number, delay = 0): Part => ["h", "sine", hz, secs, vol, delay, 0.06, 0.18, 0];

const at = (times: readonly number[], parts: (i: number) => readonly Part[]) => times.map((t, i) => [t, parts(i)] as const);

export const BEDS: Readonly<Record<BedKind, Bed>> = {
  harbour: {
    id: "harbour",
    words: { nb: "Havna: sjø og vind (Langkaia, Akershus, Rådhuset, Bygdøy, Bjørvika)", en: "The harbour: sea and wind (Langkaia, Akershus, Rådhuset, Bygdøy, Bjørvika)" },
    floors: [
      ["lowpass", 420, -3, 0.075],
      ["bandpass", 2000, 0.6, 0.009]
    ],
    cycle: 29,
    events: [
      ...at([0, 4.6, 8.3, 13.4, 17.2, 22, 25.1], (i) => [swell(260, 1000, [4.2, 3.8, 4.5, 3.9, 4.6, 3.7, 3.6][i], [0.08, 0.065, 0.09, 0.07, 0.085, 0.06, 0.075][i], [1.5, 1.3, 1.8, 1.4, 1.7, 1.3, 1.4][i])]),
      ...at([2.1, 7.9, 11, 16.3, 20.8, 27], (i) => [burst(1400, 500, 0.12, [0.03, 0.025, 0.035, 0.028, 0.03, 0.025][i])])
    ],
    level: 1
  },
  street: {
    id: "street",
    words: { nb: "Gata: byen som surrer (Slottet, Gamlebyen)", en: "The street: the city's hum (Slottet, Gamlebyen)" },
    floors: [
      ["lowpass", 300, -3, 0.08],
      ["bandpass", 750, 0.7, 0.016]
    ],
    cycle: 31,
    events: [
      ...at([1, 9.5, 17, 24], (i) => [swell(350, 1400, 5.5, [0.06, 0.05, 0.065, 0.055][i], 2.6)]),
      ...at([5.5, 13.5, 20.5], (i) => [swell(300, 900, 4, [0.035, 0.03, 0.04][i], 2)])
    ],
    level: 1
  },
  tunnel: {
    id: "tunnel",
    words: { nb: "Under byen: luft i tunnelen (Stortinget)", en: "Under the city: air in the tunnels (Stortinget)" },
    floors: [
      ["lowpass", 200, -3, 0.1],
      ["bandpass", 480, 1.2, 0.02]
    ],
    cycle: 33,
    events: at([2, 13, 23], (i) => [swell(220, 650, 9, [0.05, 0.04, 0.055][i], 4.5)]),
    level: 1
  },
  snow: {
    id: "snow",
    words: { nb: "Snø: vind i trær og snø (Holmenkollen, Gamle Oslo, Korketrekkeren)", en: "Snow: wind in trees and snow (Holmenkollen, Gamle Oslo, Korketrekkeren)" },
    floors: [
      ["bandpass", 800, 0.5, 0.014],
      ["lowpass", 260, -3, 0.04]
    ],
    cycle: 34,
    events: [
      ...at([0.5, 8, 15.5, 22, 27], (i) => [swell(450, 2200, 6.5, [0.045, 0.035, 0.05, 0.04, 0.038][i], 2.8)]),
      ...at([11, 25], () => [swell(2500, 4200, 3, 0.008, 1.4)])
    ],
    level: 1
  },
  forest: {
    id: "forest",
    words: { nb: "Skogen om natta: luft i grantrærne, en ugle langt borte (Nordmarka)", en: "The forest at night: air in the spruces, an owl far off (Nordmarka)" },
    floors: [["lowpass", 600, -3, 0.03]],
    cycle: 37,
    events: [...at([1, 12, 23], (i) => [swell(350, 1300, 7, [0.035, 0.03, 0.04][i], 3.2)]), [17.5, [hoot(392, 0.32, 0.016), hoot(370, 0.14, 0.012, 0.75), hoot(392, 0.4, 0.014, 1.05)]]],
    level: 1
  },
  river: {
    id: "river",
    words: { nb: "Elva: rennende vann (Akerselva)", en: "The river: running water (Akerselva)" },
    floors: [
      ["bandpass", 550, 0.6, 0.03],
      ["bandpass", 2400, 0.8, 0.012]
    ],
    cycle: 23,
    events: [
      ...at([0.3, 1.1, 2.4, 3, 4.6, 5.9, 6.4, 7.8, 9.1, 9.7, 11.3, 12.6, 13.2, 14.8, 16, 16.9, 18.3, 19.5, 20.2, 21.7], (i) => [i % 2 ? burst(1800, 700, 0.09, 0.03) : burst(2600, 900, 0.07, 0.035)]),
      ...at([4, 15], () => [swell(500, 1400, 6, 0.03, 3)])
    ],
    level: 1
  },
  park: {
    id: "park",
    words: { nb: "Parken: stille luft og en fugl nå og da (Ekeberg, Vigelandsparken)", en: "The park: still air and a bird now and then (Ekeberg, Vigelandsparken)" },
    floors: [
      ["lowpass", 700, -3, 0.02],
      ["lowpass", 220, -3, 0.05]
    ],
    cycle: 36,
    events: [
      ...at([3, 15.4, 27.9], () => [chirp(4200, 3900, 0.08, 0.012), chirp(3300, 3000, 0.1, 0.01, 0.12)]),
      ...at([8.2, 21], () => [0, 1, 2, 3, 4].map((k) => chirp(3600, 3300, 0.04, 0.008, k * 0.06))),
      ...at([11.5, 31], () => [chirp(2800, 3200, 0.12, 0.009)]),
      ...at([0.5, 17], () => [swell(400, 1100, 6, 0.02, 2.5)])
    ],
    level: 1
  },
  lake: {
    id: "lake",
    words: { nb: "Vannet: små bølger, en fugl i sivet (Østensjøvannet, Middelalderparken)", en: "The lake: small waves, a bird in the reeds (Østensjøvannet, Middelalderparken)" },
    floors: [
      ["lowpass", 450, -3, 0.035],
      ["lowpass", 1200, -3, 0.006]
    ],
    cycle: 32,
    events: [
      ...at([0.4, 3.1, 6, 9.4, 12.2, 15.5, 18.9, 22.1, 25, 28.4], (i) => [swell(250, 800, 1.8, [0.04, 0.035, 0.045, 0.038, 0.042, 0.036, 0.044, 0.037, 0.04, 0.035][i], 0.6)]),
      ...at([7.2, 7.5, 19.8, 20.05], () => [chirp(5200, 4800, 0.03, 0.008)]),
      ...at([13, 26], () => [chirp(2600, 2400, 0.14, 0.008), chirp(2200, 2000, 0.18, 0.007, 0.2)])
    ],
    level: 1
  }
};

/** A part made louder by `k`: its volume (a tone's sixth element, the others' fifth) times it. */
export function louder(p: Part, k: number): Part {
  if (k === 1) return p;
  const q = [...p] as unknown as (string | number)[];
  const i = p[0] === "t" ? 5 : 4;
  q[i] = (q[i] as number) * k;
  return q as unknown as Part;
}

/** A bed's cycle as the player plays it: its events as notes. */
export function bedLoop(bed: Bed): Loop {
  const notes: Note[] = bed.events.map(([t, parts]) => ({ voice: "bed", at: t, len: 0, midi: null, parts: parts.map((p) => louder(p, bed.level)) }));
  notes.sort((a, b) => a.at - b.at);
  return { id: bed.id, loop: bed.cycle, notes };
}
