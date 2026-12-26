import type { Voice } from "@larshansen/pixelkit/sfx";
import { PLAYER } from "@larshansen/pixelkit/config";
import { R, view } from "@larshansen/pixelkit/paint";
import type { Play } from "../game/play";
import { frame, stamp, type Frame } from "./frames";

// What he may play with (order 134, ADR 0113): along the rides, where he stands still for seconds, things of the place hang so that he
// brushes them, and each sounds a note of its own: the order they hang in is the game's own theme. Nothing is won by it.
//
//   a ride    what carries him takes him through them at his chest, soft: standing still he hears the tune. His own feet are the second
//             layer: a step ahead meets the next sooner, louder and swinging wider, a step back rings the last again, a run plays the row.
//             No jump is ever asked for on what moves sideways: a jump leaves the ground at no speed, and the ride is gone from under him.
//   a hop     where the ground stands still a few hang one over the other: a hop rings one, a jump two, a leap three, and they ring again
//             more softly on the way down.
//
// The rules never read any of it. `stepChimes` reads the play after each step of the rules (feel's `step`, beside `stepAnswers`) and
// writes nothing of it; the drawing is a function of what it remembers. No random stream. A touch is his body coming to a thing: standing
// in it is one touch. Each has its note, seen in its size and how high it hangs (large and low is deep). With reduced motion a thing
// rung hangs tipped for a moment and then straight again: one change, no swinging.

/** `?debug&unplayed` (order 134): none of them, drawn or heard. */
export const CHIMES = { on: typeof location === "undefined" || !/[?&]debug\b/.test(location.search) || !/[?&]unplayed\b/.test(location.search) };

/** The notes there are: those both of the score's modes share (D Dorian and D Aeolian), from the theme's D up to the D over it, Hz. */
export const NOTES = { D5: 587.33, E5: 659.26, F5: 698.46, G5: 783.99, A5: 880, C6: 1046.5, D6: 1174.66 } as const;
export type Note = keyof typeof NOTES;

// --- How they sound ------------------------------------------------------------------------------------------------------------------------
// Each a few of the kit's oscillators, in three strengths: rung by his own feet, brushed as he is carried by, and from far away (the
// place's answer). Effects, so they obey "effects only" and "off" and the effects' volume; lowest of all in the voice cap (feel's `rank`).

type Strength = "rung" | "brushed" | "far";
type Make = (hz: number) => Record<Strength, readonly Voice[]>;

const MAKES = {
  /** A cowbell of sheet iron: a dull ring, a fifth over it that dies at once, the clapper's click. */
  cowbell: (hz) => ({
    rung: [["t", "triangle", hz, hz, 0.5, 0.17], ["t", "square", 1.5 * hz, 1.5 * hz, 0.07, 0.03], ["t", "sine", 2.7 * hz, 2.7 * hz, 0.16, 0.05], ["n", 5200, 2600, 0.02, 0.05]],
    brushed: [["t", "triangle", hz, hz, 0.42, 0.13], ["t", "sine", 1.5 * hz, 1.5 * hz, 0.1, 0.03], ["n", 3800, 2200, 0.012, 0.02]],
    far: [["t", "sine", hz, hz, 0.7, 0.1], ["t", "sine", 1.5 * hz, 1.5 * hz, 0.1, 0.012]]
  }),
  /** A wooden bobbin: a marimba's bar, struck: short, its fourth partial for the wood, a knock. */
  bobbin: (hz) => ({
    rung: [["t", "sine", hz, hz, 0.34, 0.2], ["t", "triangle", hz, hz, 0.12, 0.06], ["t", "sine", 3.9 * hz, 3.9 * hz, 0.05, 0.07], ["n", 1900, 700, 0.022, 0.09]],
    brushed: [["t", "sine", hz, hz, 0.3, 0.16], ["t", "sine", 3.9 * hz, 3.9 * hz, 0.03, 0.02], ["n", 1300, 600, 0.018, 0.04]],
    far: [["t", "sine", hz, hz, 0.45, 0.1]]
  }),
  /** A length of steel pipe, hung: a tubular bell, long, its octave and its twelfth over it. */
  pipe: (hz) => ({
    rung: [["t", "sine", hz, hz, 1, 0.14], ["t", "sine", 2 * hz, 2 * hz, 0.5, 0.05], ["t", "triangle", 3 * hz, 3 * hz, 0.12, 0.03], ["n", 6000, 3000, 0.015, 0.04]],
    brushed: [["t", "sine", hz, hz, 0.9, 0.12], ["t", "sine", 2 * hz, 2 * hz, 0.3, 0.025], ["n", 4200, 2400, 0.01, 0.015]],
    far: [["t", "sine", hz, hz, 1.1, 0.09], ["t", "sine", 2 * hz, 2 * hz, 0.4, 0.015]]
  }),
  /** An enamel mug: tin, short and bright, a little out of true. */
  mug: (hz) => ({
    rung: [["t", "triangle", hz, hz, 0.36, 0.16], ["t", "sine", 3.1 * hz, 3.1 * hz, 0.12, 0.05], ["n", 7000, 3500, 0.014, 0.05]],
    brushed: [["t", "triangle", hz, hz, 0.3, 0.12], ["t", "sine", 3.1 * hz, 3.1 * hz, 0.07, 0.025], ["n", 5000, 3000, 0.01, 0.02]],
    far: [["t", "sine", hz, hz, 0.5, 0.1]]
  }),
  /** A glass float: a clear, thin ring, two partials off the harmonic that are gone at once. */
  float: (hz) => ({
    rung: [["t", "sine", hz, hz, 0.8, 0.17], ["t", "sine", 2.3 * hz, 2.3 * hz, 0.16, 0.05], ["t", "sine", 4.2 * hz, 4.2 * hz, 0.05, 0.035], ["n", 8000, 5000, 0.01, 0.03]],
    brushed: [["t", "sine", hz, hz, 0.7, 0.14], ["t", "sine", 2.3 * hz, 2.3 * hz, 0.09, 0.02]],
    far: [["t", "sine", hz, hz, 0.9, 0.1]]
  })
} satisfies Record<string, Make>;
export type Instrument = keyof typeof MAKES;

/**
 * Each instrument's three strengths brought to their place in the mix, dB (`o134/after.md`): rung, about as loud as a stomp and four
 * under the coin (by the loudest twentieth of a second); brushed three under that; the place's answer two under it again.
 */
const TRIM: Record<Instrument, Record<Strength, number>> = {
  cowbell: { rung: -9.5, brushed: -9.5, far: -12 },
  bobbin: { rung: -12.5, brushed: -12, far: -11 },
  pipe: { rung: -11, brushed: -12, far: -12 },
  mug: { rung: -8.5, brushed: -8, far: -11.5 },
  float: { rung: -11.5, brushed: -13, far: -12 }
};
const trimmed = (l: readonly Voice[], db: number) =>
  l.map((v) => (v[0] === "t" ? (["t", v[1], v[2], v[3], v[4], v[5] * 10 ** (db / 20)] as const) : (["n", v[1], v[2], v[3], v[4] * 10 ** (db / 20)] as const)));

/** Every sound there is, made once: the synth knows a sound's place in the cap and its duck by the very list it plays. */
export const SOUNDS = Object.fromEntries(
  Object.entries(MAKES).map(([k, make]) => [k, Object.fromEntries(Object.entries(NOTES).map(([n, hz]) => [n, Object.fromEntries(Object.entries((make as Make)(hz)).map(([s, l]) => [s, trimmed(l, TRIM[k as Instrument][s as Strength])]))]))])
) as unknown as Record<Instrument, Record<Note, Record<Strength, readonly Voice[]>>>;
/** All of them in one list, for feel's `rank` and `depth`. */
export const SOUND_LISTS: readonly (readonly Voice[])[] = Object.values(SOUNDS).flatMap((n) => Object.values(n).flatMap((s) => Object.values(s)));

/** How much quieter, dB, a thing is within `soon` steps of the last time it rang. */
export const QUIETER = { soon: 70, again: -5 };
/** Two touches of one thing are never nearer than this (steps): no rattle. */
export const LEAST = 9;

// --- What hangs where ------------------------------------------------------------------------------------------------------------------------

/** A thing's picture for its note: painted once straight and once tipped to each side, plain and lit (as it rings). */
export interface Look {
  name: string;
  /** Its colours, and those of them that are lighter while it rings. */
  ink: Record<string, string>;
  lit: Record<string, string>;
  /** Its rows for a note: the deeper the larger. */
  rows: Partial<Record<Note, readonly string[]>>;
  /** What it hangs by. */
  cord: string;
  /** The little dashes at its sides as it rings. */
  ring: string;
}

export interface Thing {
  /** Its middle, and its body's top. */
  x: number;
  y: number;
  note: Note;
}

export interface Row {
  name: string;
  kind: "ride" | "hop" | "lift";
  /** The carriers that take him through it (a ride's, a lift's), by their index in the level. */
  by: readonly number[];
  sound: Instrument;
  look: Look;
  things: readonly Thing[];
  /** The cord they hang from: its ends, and how far it sags; what holds it up is the level's own drawing. */
  cord: { x0: number; x1: number; y: number; y1?: number; sag: number; ink: string };
  /** The posts that hold the cord: each its middle, its top and how far down it goes. */
  posts?: readonly { x: number; y: number; h: number }[];
  /** Their colours, dark and light, where they are not of weathered wood. */
  post?: readonly [string, string];
  /** The phrase, each note's thing and its beat; and how long a beat is as the place answers it (steps). */
  tune: readonly { i: number; beat: number }[];
  beat: number;
  /** Too few to be a phrase: the place does not answer it. */
  few?: boolean;
}

/** What a row remembers. */
interface Mind {
  at: Int32Array;
  on: Uint8Array;
  /** The swing's size and way, and whether his own feet did it. */
  amp: Float32Array;
  dir: Int8Array;
  /** Which of them have sounded (a bit each), whether any was his own doing, when it was whole, and when the place began to answer. */
  seen: number;
  own: boolean;
  whole: number;
  back: number;
  /** Where he was then (his left, his feet): what carried him is what shows the answer, where the row itself is out of sight by then. */
  from: number;
  feet: number;
  /** Has answered in this visit. */
  answered: boolean;
}

const LEVELS = new Map<string, readonly Row[]>();
const minds = new Map<Row, Mind>();
const NEVER = -9999;
const fresh = (r: Row): Mind => ({
  at: new Int32Array(r.things.length).fill(NEVER),
  on: new Uint8Array(r.things.length),
  amp: new Float32Array(r.things.length),
  dir: new Int8Array(r.things.length).fill(1),
  seen: 0,
  own: false,
  whole: NEVER,
  back: NEVER,
  from: 0,
  feet: 0,
  answered: false
});

/** A level's rows, registered by its file as it loads. */
export function chimes(level: string, rows: readonly Row[]): readonly Row[] {
  LEVELS.set(level, rows);
  return rows;
}
export const chimesOf = (level: string): readonly Row[] => LEVELS.get(level) ?? [];
export const allChimes = (): ReadonlyMap<string, readonly Row[]> => LEVELS;
export const mindOf = (r: Row): Readonly<Mind> => {
  let m = minds.get(r);
  if (!m) minds.set(r, (m = fresh(r)));
  return m;
};

/** A thing's box: what his body has to come to. */
export function boxOf(r: Row, i: number) {
  const t = r.things[i];
  const rows = r.look.rows[t.note]!;
  const w = rows[0].length;
  return { x: t.x - (w >> 1), y: t.y, w, h: rows.length };
}

// --- The step ------------------------------------------------------------------------------------------------------------------------------

const last = { level: "", t: -1, x: 0, y: 0 };

/** Every row as it was before he came. */
export function resetChimes(level: string) {
  last.level = level;
  last.t = -1;
  for (const r of LEVELS.get(level) ?? []) minds.set(r, fresh(r));
}

/** The phrase whole, the place waits this long to answer; it gives up if it could not within `drop` (a sting, a boss); and all of its answer is over within `shown`. */
export const REPLY = { wait: 40, drop: 240, shown: 320 };
/** How slow a body of his own still counts as standing (px a step). */
const STANDING = 0.5;

/**
 * After the rules' step: what he came to is rung at once. `play` sounds a list at an x, so many dB down; `free`: whether the place may
 * answer now (no sting, no boss).
 */
export function stepChimes(p: Play, play: (parts: readonly Voice[], x: number, db: number) => void, free: () => boolean) {
  const rows = CHIMES.on ? LEVELS.get(p.def.id) : undefined;
  if (!rows) return;
  const t = p.t;
  if (p.def.id !== last.level || t < last.t) resetChimes(p.def.id);
  if (t === last.t) return;
  const b = p.body;
  // Put somewhere by the rules (a fall, a cannon): not a touch.
  const jumped = last.t < 0 || Math.abs(b.x - last.x) + Math.abs(b.y - last.y) > 24;
  const dx = jumped ? 0 : b.x - last.x;
  const dy = jumped ? 0 : b.y - last.y;
  (last.t = t), (last.x = b.x), (last.y = b.y);
  for (const r of rows) {
    const m = mindOf(r) as Mind;
    if (m.back !== NEVER) answer(r, m, t, play);
    else if (m.whole !== NEVER && !m.answered && t - m.whole >= REPLY.wait) {
      if (free()) (m.back = t), (m.from = b.x), (m.feet = b.y + PLAYER.h), (m.answered = true), answer(r, m, t, play);
      else if (t - m.whole > REPLY.drop) m.whole = NEVER;
    }
    if (b.x > r.cord.x1 + 40 || b.x < r.cord.x0 - 40) continue;
    for (let i = 0; i < r.things.length; i++) {
      const k = boxOf(r, i);
      // He has let go of it once he is two pixels clear of it (a ride's whole pixels would ring it twice at its edge).
      const room = m.on[i] ? 2 : 0;
      const on = b.x < k.x + k.w + room && b.x + PLAYER.w > k.x - room && b.y < k.y + k.h + room && b.y + PLAYER.h > k.y - room;
      if (!on) m.on[i] = 0;
      if (!on || m.on[i]) continue;
      m.on[i] = 1;
      if (jumped || p.loaded || p.run.state === "over" || t - m.at[i] < LEAST) continue;
      touch(r, m, i, t, b.onGround ? Math.abs(b.vx) : Math.max(Math.abs(b.vx), Math.abs(b.vy)), dx, dy, play);
    }
  }
}

function touch(r: Row, m: Mind, i: number, t: number, his: number, dx: number, dy: number, play: (parts: readonly Voice[], x: number, db: number) => void) {
  const thing = r.things[i];
  const own = his > STANDING;
  const soon = t - m.at[i] < QUIETER.soon;
  // How fast he came by his own doing: a stroll 3 dB under a run; carried, a slow ride a little under a quick one.
  const db = (own ? -3 * Math.max(0, 1 - his / 2) : -2 * Math.max(0, 1 - Math.hypot(dx, dy) / 2)) + (soon ? QUIETER.again : 0);
  m.at[i] = t;
  m.amp[i] = own ? 3 + Math.min(1.5, his / 2) : 1.9;
  m.dir[i] = Math.abs(dx) > 0.2 ? (dx > 0 ? 1 : -1) : i % 2 ? 1 : -1;
  play(SOUNDS[r.sound][thing.note][own ? "rung" : "brushed"], thing.x, db);
  // The phrase is whole when each has sounded, in any order (nobody is tested). It is him the place answers, not the ride: one of them,
  // the last or any before it, must have been his own doing. In a lift they hang to the one side and the other, so all of them are his.
  m.seen |= 1 << i;
  m.own ||= own || r.kind === "lift";
  if (m.whole === NEVER && m.own && !r.few && m.seen === (1 << r.things.length) - 1) m.whole = t;
}

/** The place answers: the phrase once more, from far away, each thing stirring as its note comes. */
function answer(r: Row, m: Mind, t: number, play: (parts: readonly Voice[], x: number, db: number) => void) {
  for (const n of r.tune)
    if (t === m.back + Math.round(n.beat * r.beat)) {
      play(SOUNDS[r.sound][r.things[n.i].note].far, r.things[n.i].x, 0);
      if (t - m.at[n.i] > LEAST) (m.at[n.i] = t), (m.amp[n.i] = 1.1);
    }
}

/**
 * The answer that a carrier of a level shows, for the level's own drawing of it: how many steps ago the place began, and the row; or null.
 * `under`: the carrier's place at a step, and its width; he was on it, or in a small hop from it.
 */
export function answered(level: string, t: number, w: number, under: (t: number) => { x: number; y: number } | null): { age: number; row: Row } | null {
  if (!CHIMES.on) return null;
  for (const row of LEVELS.get(level) ?? []) {
    const m = minds.get(row);
    if (!m || m.back === NEVER || t < m.back || t - m.back > REPLY.shown) continue;
    const c = under(m.back);
    if (c && m.from + PLAYER.w > c.x && m.from < c.x + w && m.feet < c.y + 3 && m.feet > c.y - 30) return { age: t - m.back, row };
  }
  return null;
}

// --- The drawing ------------------------------------------------------------------------------------------------------------------------------

/** How long a thing rung swings, is lit and hangs tipped with reduced motion (steps). */
export const LASTS = { swing: 130, lit: 9, dashes: 16, tipped: 45 };

/** How far a thing hangs aside `age` steps after it was rung (px at its body): at once, and back past straight, the larger the slower. */
export function leanAt(age: number, amp: number, dir: number, h: number): number {
  if (age < 0 || age >= LASTS.swing) return 0;
  if (view.reduced) return age < LASTS.tipped ? dir : 0;
  return Math.round(dir * amp * Math.exp(-age / 42) * Math.cos(Math.max(0, age - 3) * (0.27 - h * 0.008)));
}

/** The posts: weathered wood, light on their left. */
const POST = ["#5c544b", "#8a8073"] as const;

const pieces = new Map<string, Frame>();
/** A thing's piece: tipped, its lower half goes a pixel further the way it swings. */
function piece(l: Look, note: Note, tip: -1 | 0 | 1, lit: boolean): Frame {
  const key = `${l.name} ${note} ${tip} ${lit}`;
  let f = pieces.get(key);
  if (!f) {
    const rows = l.rows[note]!;
    const half = Math.ceil(rows.length / 2);
    const wide = rows.map((r, k) => (tip === 0 ? `.${r}.` : k < half ? `.${r}.` : tip > 0 ? `..${r}` : `${r}..`));
    pieces.set(key, (f = frame(key, lit ? { ...l.ink, ...l.lit } : l.ink, [wide])));
  }
  return f;
}

/** The pieces of a level's things, each once (ADR 0103): straight, tipped either way, plain and lit. */
function piecesOf(level: string): readonly (() => Frame)[] {
  const out = new Map<string, () => Frame>();
  for (const r of LEVELS.get(level) ?? [])
    for (const t of r.things) for (const lit of [false, true]) for (const tip of [0, 1, -1] as const) out.set(`${r.look.name} ${t.note} ${tip} ${lit}`, () => piece(r.look, t.note, tip, lit));
  return [...out.values()];
}
const ahead = { level: "", todo: [] as readonly (() => Frame)[], made: 0 };
/** One of them made a picture, and copied once where nobody sees it, so none is made in the step he rings it. */
function makeAhead(level: string) {
  if (ahead.level !== level) Object.assign(ahead, { level, todo: piecesOf(level), made: 0 });
  const f = ahead.todo[ahead.made++];
  if (f) stamp(f(), view.camX - 900, view.camY);
}

/** Where the cord is at an x: a sine's sag between its ends. */
export function cordAt(c: Row["cord"], x: number): number {
  const f = (x - c.x0) / (c.x1 - c.x0);
  return Math.round(c.y + ((c.y1 ?? c.y) - c.y) * f + Math.sin(f * Math.PI) * c.sag);
}

/** The level's rows, behind him and over what carries him (feel's `shadows`, before them). */
export function drawChimes(p: Play) {
  const rows = CHIMES.on ? LEVELS.get(p.def.id) : undefined;
  if (!rows) return;
  makeAhead(p.def.id);
  const t = p.t;
  for (const r of rows) {
    const c = r.cord;
    const x0 = Math.max(c.x0, Math.floor(view.camX) - 2);
    const x1 = Math.min(c.x1, Math.ceil(view.camX + view.w) + 2);
    if (x1 <= x0) continue;
    const m = mindOf(r);
    const [wood, light] = r.post ?? POST;
    for (const s of r.posts ?? []) R(s.x - 1, s.y, 2, s.h, wood), R(s.x - 1, s.y, 1, s.h, light), R(s.x - 2, s.y - 1, 4, 1, wood);
    if (r.kind !== "lift") {
      // The cord in runs of one height, so a long one costs a few rectangles.
      let from = x0;
      let y = cordAt(c, x0);
      for (let x = x0 + 1; x <= x1; x++) {
        const yy = x === x1 ? NaN : cordAt(c, x);
        if (yy !== y) R(from, y, x - from, 1, c.ink), (from = x), (y = yy);
      }
    }
    // The top one first: on one string each hangs from the one over it, wherever that has swung.
    let over = 0;
    for (let i = r.things.length - 1; i >= 0; i--) {
      const k = r.things[i];
      const b = boxOf(r, i);
      if (b.x + b.w + 8 < x0 || b.x - 8 > x1) continue;
      const age = t - m.at[i];
      const lean = leanAt(age, m.amp[i], m.dir[i], b.h);
      const string = r.kind === "hop" && i < r.things.length - 1;
      const top = string ? r.things[i + 1].y + r.look.rows[r.things[i + 1].note]!.length - 1 : r.kind === "lift" ? k.y - 5 : cordAt(c, k.x);
      // Its strap, from where it hangs to the thing's own top, a pixel aside at a time.
      const from = string ? over : 0;
      const n = Math.abs(lean - from) + 1;
      const hang = k.y - top - 1;
      for (let j = 0, y = 0; j < n && hang > 0; j++) {
        const to = Math.round(((j + 1) * hang) / n);
        if (to > y) R(k.x + from + Math.sign(lean - from) * j, top + 1 + y, 1, to - y, r.look.cord), (y = to);
      }
      over = lean;
      stamp(piece(r.look, k.note, lean > 1 ? 1 : lean < -1 ? -1 : 0, age >= 0 && age < LASTS.lit), b.x - 1 + lean, k.y);
      // Two dashes at its sides as it rings, going out: with the sound off this is the note.
      if (age >= 0 && age < LASTS.dashes) {
        const d = 3 + (view.reduced ? 1 : Math.floor(age / 5));
        const y = k.y + (b.h >> 1);
        R(b.x + lean - d, y - 1, 1, 3, r.look.ring);
        R(b.x + b.w - 1 + lean + d, y - 1, 1, 3, r.look.ring);
        if (m.amp[i] >= 3) R(b.x + lean - d - 2, y - 2, 1, 5, r.look.ring), R(b.x + b.w + 1 + lean + d, y - 2, 1, 5, r.look.ring);
      }
    }
  }
}
