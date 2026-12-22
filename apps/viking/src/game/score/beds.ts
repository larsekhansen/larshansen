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

// --- By the hour and the weather (order 119, #218, ADR 0099) --------------------------------------------------------------------
//
// Oslo at night does not sound like Oslo at noon. Each bed above is as written by day (the forest's, at night); at another hour, or in
// snow or rain, it is the same bed changed by the choices below, per kind, as data: at night quieter (`level`), darker (its filters'
// pitch times `dark`) and sparser (of its comings and goings, the share `keep`), its day birds gone (`birds`), an owl where a wood has
// one; at dusk between; in a light summer night (`twilight`) between dusk and night, with a bird or two still about. In snow muffled
// (`SNOWED`: less high end, softer comings and goings); rain, which the game has only far off in Rådhuset's day, a hiss in place of its
// highest floor. Nothing in any of them can be taken for something in the game (the rule above): birds are chirps, the owl a hoot.

/** The hours of the kit's sky (`pixelkit/oslo.ts`): day, dusk (`evening`), a summer night that stays light (`twilight`), night. */
export type Hour = "day" | "evening" | "twilight" | "night";
export const HOURS: readonly Hour[] = ["day", "evening", "twilight", "night"];

/** How a bed is changed: each a factor on the bed as written (1 is as written). */
export interface Mood {
  /** Every volume times this. */
  level: number;
  /** Every filter's pitch (its floors', its swells', its bursts') times this: under 1 darker. */
  dark: number;
  /** Of its comings and goings (swells and bursts), the share kept, evenly through the cycle. */
  keep: number;
  /** Of its birds (its chirps), the share kept. */
  birds: number;
  /** Its owl (a hoot) heard: as written unless said. */
  owl?: boolean;
  /** What comes in at this hour that the bed has not: [seconds into its cycle, the parts]. */
  add?: readonly (readonly [number, readonly Part[]])[];
}

const WRITTEN: Mood = { level: 1, dark: 1, keep: 1, birds: 1 };
const DUSK: Mood = { level: 0.85, dark: 0.8, keep: 0.75, birds: 0.5 };
const LIGHT_NIGHT: Mood = { level: 0.75, dark: 0.7, keep: 0.6, birds: 0.5 };
const NIGHT: Mood = { level: 0.65, dark: 0.6, keep: 0.5, birds: 0 };
/** An owl far off in a wood by night (the forest's own, a little apart in time). */
const OWL = [[19, [hoot(392, 0.3, 0.012), hoot(370, 0.14, 0.009, 0.7), hoot(392, 0.36, 0.01, 1)]]] as const;
/** The forest by day: a few small birds in the spruces, as quiet as the park's. */
const WOOD_BIRDS = [
  [5, [chirp(3900, 3600, 0.08, 0.01), chirp(3100, 2900, 0.1, 0.008, 0.14)]],
  [21, [0, 1, 2].map((k) => chirp(3500, 3250, 0.05, 0.007, k * 0.07))],
  [30, [chirp(2700, 3100, 0.12, 0.008)]]
] as const;

/** Each kind at each hour, chosen per place. */
export const AT_HOUR: Readonly<Record<BedKind, Readonly<Record<Hour, Mood>>>> = {
  // The harbour: the sea and the wind quieter and darker after dark, fewer slaps on the hulls.
  harbour: { day: WRITTEN, evening: DUSK, twilight: LIGHT_NIGHT, night: NIGHT },
  // The street: the hum goes down and darker; at night few cars (a third of them).
  street: { day: WRITTEN, evening: DUSK, twilight: LIGHT_NIGHT, night: { ...NIGHT, keep: 0.34 } },
  // Under the city the hour is not heard.
  tunnel: { day: WRITTEN, evening: WRITTEN, twilight: WRITTEN, night: WRITTEN },
  // The snow: wind in snowy trees, quieter and darker after dark.
  snow: { day: WRITTEN, evening: DUSK, twilight: LIGHT_NIGHT, night: NIGHT },
  // The forest, written at night with its owl: by day the owl is gone, the air a little brighter, small birds in the trees; at dusk
  // between, a bird or two.
  forest: {
    day: { level: 1, dark: 1.2, keep: 1, birds: 1, owl: false, add: WOOD_BIRDS },
    evening: { level: 1, dark: 1.1, keep: 1, birds: 0.34, owl: false, add: WOOD_BIRDS },
    twilight: WRITTEN,
    night: WRITTEN
  },
  // The river runs all night: quieter and darker, every burble kept.
  river: { day: WRITTEN, evening: { ...DUSK, keep: 1 }, twilight: { ...LIGHT_NIGHT, keep: 1 }, night: { ...NIGHT, keep: 1 } },
  // The park: its birds fewer at dusk and gone by night, an owl in its trees.
  park: { day: WRITTEN, evening: DUSK, twilight: LIGHT_NIGHT, night: { ...NIGHT, add: OWL } },
  // The lake: the small waves quieter and darker; a bird in the reeds still at a summer's light night, none at night.
  lake: { day: WRITTEN, evening: DUSK, twilight: LIGHT_NIGHT, night: NIGHT }
};

/** Snow (as weather, on any bed but the snow's own and the tunnel's): muffled, less high end, its comings and goings softer. */
export const SNOWED = { level: 0.85, dark: 0.55, events: 0.7, birds: 0.5 } as const;
/** Rain far off (Rådhuset's day): a soft hiss in place of the bed's highest floor. */
export const RAIN: readonly [BiquadFilterType, number, number, number] = ["bandpass", 5200, 0.5, 0.008];

/** Where a bed is heard: its hour, and whether it snows, and whether it rains far off. */
export interface Weather {
  hour: Hour;
  snow: boolean;
  rain: boolean;
}

/** The kinds the hour does not change and snow does not muffle. */
const SNOWLESS: ReadonlySet<BedKind> = new Set<BedKind>(["tunnel", "snow"]);

/** A bed's id at an hour and in a weather: the kind itself where that is the bed as written, else `kind@hour[+snow][+rain]`. */
export function bedId(kind: BedKind, w?: Partial<Weather>): string {
  const hour = HOURS.includes(w?.hour as Hour) ? (w!.hour as Hour) : "day";
  const snow = !!w?.snow && !SNOWLESS.has(kind);
  const rain = !!w?.rain && kind !== "tunnel";
  if (AT_HOUR[kind][hour] === WRITTEN && !snow && !rain) return kind;
  return `${kind}@${hour}${snow ? "+snow" : ""}${rain ? "+rain" : ""}`;
}

/** What `bedId` names, back: the kind and where. */
export function weatherOf(id: string): { kind: BedKind; w: Weather } {
  const [kind, rest = "day"] = id.split("@") as [BedKind, string?];
  const [hour, ...more] = rest.split("+");
  return { kind, w: { hour: hour as Hour, snow: more.includes("snow"), rain: more.includes("rain") } };
}

/** Takes `share` of `n` things, evenly: the i-th is kept where the running count steps over a whole number. */
const kept = (i: number, share: number) => share >= 1 || Math.floor((i + 1) * share) > Math.floor(i * share);

/** A part's filter pitches times `dark`, and its volume times `vol` (a bird's and an owl's pitch kept: they are not filters). */
function changed(p: Part, dark: number, vol: number): Part {
  const q = [...louder(p, vol)] as unknown as (string | number)[];
  if (p[0] === "s" || p[0] === "n") (q[1] = (q[1] as number) * dark), (q[2] = (q[2] as number) * dark);
  return q as unknown as Part;
}

/** The bed of `id` (`bedId`): as written, or changed by its hour's and its weather's choices. */
export function bedOf(id: string): Bed {
  if (id in BEDS) return BEDS[id as BedKind];
  const { kind, w } = weatherOf(id);
  const b = BEDS[kind];
  const m = AT_HOUR[kind][w.hour] ?? WRITTEN;
  const snow = w.snow && !SNOWLESS.has(kind);
  const dark = m.dark * (snow ? SNOWED.dark : 1);
  const level = m.level * (snow ? SNOWED.level : 1);
  const bird = (parts: readonly Part[]) => parts.every((p) => p[0] === "t");
  const owl = (parts: readonly Part[]) => parts.some((p) => p[0] === "h");
  let comings = 0;
  let birds = 0;
  const events: (readonly [number, readonly Part[]])[] = [];
  for (const [t, parts] of [...b.events, ...(m.add ?? [])].sort((x, y) => x[0] - y[0])) {
    if (owl(parts)) {
      if (m.owl !== false) events.push([t, parts.map((p) => changed(p, 1, level))]);
    } else if (bird(parts)) {
      if (kept(birds++, m.birds * (snow ? SNOWED.birds : 1))) events.push([t, parts.map((p) => changed(p, 1, level))]);
    } else if (kept(comings++, m.keep)) events.push([t, parts.map((p) => changed(p, dark, level * (snow ? SNOWED.events : 1)))]);
  }
  const floors = b.floors.map(([type, hz, q, vol]) => [type, hz * dark, q, vol * level] as const);
  if (w.rain && kind !== "tunnel") {
    // The highest floor gives way to the rain's hiss, so a bed keeps its two floors at the most.
    const top = floors.reduce((k, f, i) => (f[1] > floors[k][1] ? i : k), 0);
    floors.splice(floors.length > 1 ? top : floors.length, floors.length > 1 ? 1 : 0, RAIN);
  }
  return { ...b, floors, events };
}

/** The hours and the weather each kind can be heard in (item 0 of order 119): every hour; snow at night (the T key's winter), at any hour
 * where the real sky is played (the harbour, Langkaia), and by day where a level snows (the snow's own); the harbour's far rain by day. */
export function heardIn(kind: BedKind): Weather[] {
  if (kind === "tunnel") return [{ hour: "day", snow: false, rain: false }];
  const out: Weather[] = HOURS.map((hour) => ({ hour, snow: false, rain: false }));
  if (kind === "snow") return out;
  for (const hour of HOURS) if (kind === "harbour" || hour === "night") out.push({ hour, snow: true, rain: false });
  if (kind === "harbour") out.push({ hour: "day", snow: false, rain: true });
  return out;
}

/** The words for an hour and a weather, after a bed's own (the listening page's). */
export const WEATHER_WORDS = {
  nb: { day: "om dagen", evening: "i skumringen", twilight: "en lys sommernatt", night: "om natta", snow: "i snø", rain: "med regn langt borte" },
  en: { day: "by day", evening: "at dusk", twilight: "on a light summer night", night: "at night", snow: "in snow", rain: "with rain far off" }
} as const;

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
