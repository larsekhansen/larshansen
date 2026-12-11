import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import type { Bus, Layer, Part, Sfx } from "@larshansen/pixelkit/sfx";
import { ENCORE_STOP, LINE } from "../../levels/index";
import { ITEMS, WORDS } from "../../listen";
import { BEDS, bedLoop, type BedKind } from "./beds";
import { AHEAD, BED_UNDER, MUSIC, UNDER, heard, loopOf, pieceOf, schedule, start, type Heard, type Seen } from "./heard";
import { LINE1 } from "./line1";
import { D_DORIAN, namesOf, notesOf, soundsFor, type Loop, type Note, type Piece } from "./notes";
import { MAP, MOTIF, REGISTERS, THEME } from "./theme";

// Order 79 (ADR 0062): the score is written to be safe without hearing it, and these hold what can be held without an ear. Every note
// in its mode; every loop the length it says, nothing sounding across its seam; the motif in the theme, in line 1's piece and in the
// ADR's list; no two voices in one register at once; a melody that moves by step; the bus's layers only ever moving by ramps; muted,
// nothing scheduled.

const PIECES: Piece[] = [MAP, LINE1];
const pitched = (l: Loop) => l.notes.filter((n): n is Note & { midi: number } => n.midi !== null);
const melodyOf = (p: Piece) => (p.id === "theme" ? ["melody", "whistle"] : ["melody"]);
/** How long a note is heard within 30 dB of its peak: a struck tone's exponential fall reaches that at a share of its length. */
function audible(parts: readonly Part[]) {
  let end = 0;
  for (const q of parts) {
    if (q[0] === "t") end = Math.max(end, (q[6] ?? 0) + (q[4] * 1.5) / (Math.log10(q[5]) + 4));
    else if (q[0] === "h") end = Math.max(end, q[5] + Math.max(q[6], q[3]) + q[7] / 2);
    else end = Math.max(end, soundsFor([q]));
  }
  return end;
}

describe("the notes (order 79)", () => {
  test("every note is in its piece's mode: D Dorian, the raised fourth only under the fifth in a mordent", () => {
    for (const p of PIECES) {
      expect(p.mode).toBe(D_DORIAN);
      for (const n of pitched(notesOf(p))) {
        const pc = (((n.midi - D_DORIAN.tonic) % 12) + 12) % 12;
        if (n.leaning) expect({ piece: p.id, at: n.at, pc }).toEqual({ piece: p.id, at: n.at, pc: D_DORIAN.lean! });
        else expect({ piece: p.id, at: n.at, voice: n.voice, inMode: D_DORIAN.steps.includes(pc) }).toEqual({ piece: p.id, at: n.at, voice: n.voice, inMode: true });
      }
    }
    // The lean is there, and only where it says: G# between two A's.
    const leaning = pitched(notesOf(MAP)).filter((n) => n.leaning);
    expect(leaning.length).toBeGreaterThan(0);
    for (const n of leaning) expect(n.midi % 12).toBe(8);
  });

  test("every loop is the length it says, inside the order's range, and nothing sounds across its seam", () => {
    const map = notesOf(MAP);
    const line1 = notesOf(LINE1);
    expect(map.loop).toBeCloseTo(20 * 4 * (60 / 72), 9);
    expect(line1.loop).toBeCloseTo(32 * 4 * (60 / 100), 9);
    expect(map.loop).toBeGreaterThanOrEqual(40);
    expect(map.loop).toBeLessThanOrEqual(70);
    expect(line1.loop).toBeGreaterThanOrEqual(60);
    expect(line1.loop).toBeLessThanOrEqual(100);
    const late = (l: Loop) => l.notes.filter((n) => n.at + soundsFor(n.parts) > l.loop).map((n) => `${l.id} ${n.voice} at ${n.at.toFixed(2)}`);
    expect([...late(map), ...late(line1)]).toEqual([]);
    // The beds' cycles too: every event ends inside its cycle, so only the floor goes across.
    for (const k of Object.keys(BEDS) as BedKind[]) expect(late(bedLoop(BEDS[k]))).toEqual([]);
    // And something does sound near each seam's other side: the loop starts at once (no silence longer than its breath).
    for (const l of [map, line1]) expect(l.notes[0].at).toBe(0);
  });

  test("the motif is in the theme, in line 1's piece and in ADR 0062's list", () => {
    const motif = namesOf(MOTIF).join(" ");
    expect(motif).toBe("D5 A5 G5 A5 F5 E5 D5");
    const line = (p: Piece) =>
      pitched(notesOf(p))
        .filter((n) => n.voice === "melody")
        .map((n) => n.midi);
    const names = (ms: number[]) => ms.map((m) => `${["C", "C#", "D", "Eb", "E", "F", "F#", "G", "G#", "A", "Bb", "B"][m % 12]}${Math.floor(m / 12) - 1}`).join(" ");
    expect(names(line(MAP))).toContain(motif);
    expect(names(line(LINE1))).toContain(motif);
    // Line 1's A section opens with it: the first thing its melody plays.
    expect(names(line(LINE1)).startsWith(motif)).toBe(true);
    const adr = readFileSync(`${import.meta.dir}/../../../../../docs/adr/0062-the-score.md`, "utf8");
    expect(adr).toContain(`**The motif**: \`${motif}\``);
  });

  test("no two voices in one register at once: every note in its voice's register, sounding notes of two voices a minor third apart or more", () => {
    for (const p of PIECES) {
      const notes = pitched(notesOf(p));
      for (const n of notes) {
        const [lo, hi] = REGISTERS[n.voice];
        expect({ piece: p.id, voice: n.voice, at: n.at, ok: n.midi >= lo && n.midi <= hi }).toEqual({ piece: p.id, voice: n.voice, at: n.at, ok: true });
      }
      // Heard while it is within 30 dB of its peak: a plucked note's tail far under that, or a held note's last half of its fall, is
      // not a voice in the way. The drone opening up is the same drone (one string bowed anew, its timbre brighter).
      const near: string[] = [];
      const family = (v: string) => (v === "open" ? "drone" : v);
      for (let i = 0; i < notes.length; i++)
        for (let j = i + 1; j < notes.length && notes[j].at < notes[i].at + audible(notes[i].parts); j++) {
          const a = notes[i];
          const b = notes[j];
          if (family(a.voice) !== family(b.voice) && Math.abs(a.midi - b.midi) < 3) near.push(`${p.id}: ${a.voice} ${a.midi} and ${b.voice} ${b.midi} at ${b.at.toFixed(2)}`);
        }
      expect(near).toEqual([]);
    }
  });

  test("the melody moves by step: no leap over a fifth, and leaps of more than a third are few; phrases end where the ear expects", () => {
    for (const p of PIECES)
      for (const v of melodyOf(p)) {
        // The written notes (a mordent's quick notes are its ornament, not the line).
        const line = pitched(notesOf(p)).filter((n) => n.voice === v && n.len > 0.1);
        const steps = line.slice(1).map((n, i) => Math.abs(n.midi - line[i].midi));
        expect(Math.max(...steps)).toBeLessThanOrEqual(7);
        // The theme's are its motif's own (up a fifth, up a fifth a step higher, up a fourth from the fifth) and one between phrases.
        expect(steps.filter((s) => s > 4).length / steps.length).toBeLessThan(0.2);
      }
    // The theme: the question ends away from home (on E), the answer at home (on D).
    expect(namesOf(THEME.slice(0, 4)).at(-1)).toBe("E5");
    expect(namesOf(THEME).at(-1)).toBe("D5");
  });
});

describe("the beds (order 79, G47)", () => {
  test("every level and the encore name a bed; the map none; every kind is used", () => {
    const sources = [...LINE.map((l) => l.id), ENCORE_STOP.id].map((id) => [id, readFileSync(`${import.meta.dir}/../../levels/${id}.ts`, "utf8")] as const);
    const used = new Set<string>();
    for (const [id, src] of sources) {
      const m = /\n {2}bed: "(\w+)",/.exec(src);
      expect({ id, bed: m && m[1] in BEDS }).toEqual({ id, bed: true });
      used.add(m![1]);
    }
    expect([...used].sort()).toEqual(Object.keys(BEDS).sort());
    expect(readFileSync(`${import.meta.dir}/../../levels/kart.ts`, "utf8")).not.toMatch(/\n {2}bed: /);
    // Its words in both languages, for the listening page.
    for (const b of Object.values(BEDS)) expect(b.words.nb.length * b.words.en.length).toBeGreaterThan(0);
  });

  test("a bed is a few nodes: at most two floors, and few of its events at once", () => {
    for (const b of Object.values(BEDS)) {
      expect(b.floors.length).toBeLessThanOrEqual(2);
      const l = bedLoop(b);
      let most = 0;
      for (const n of l.notes) most = Math.max(most, l.notes.filter((m) => m.at <= n.at && m.at + soundsFor(m.parts) > n.at).reduce((s, m) => s + m.parts.length, 0));
      expect({ bed: b.id, most: Math.min(most, 6) }).toEqual({ bed: b.id, most });
    }
  });
});

// --- The player, with a stand-in bus --------------------------------------------------------------------------------------------

interface FakeLayer extends Layer {
  moves: [number, number][];
  notes: [readonly Part[], number][];
  floors: number;
  ended: boolean;
  start: number;
}
function fakeBus() {
  const made: FakeLayer[] = [];
  const bus = {
    now: 1 as number | null,
    layer(level: number): Layer {
      let at = level;
      const l: FakeLayer = {
        start: level,
        moves: [],
        notes: [],
        floors: 0,
        ended: false,
        play: (parts, t) => void l.notes.push([parts, t]),
        floor: () => void l.floors++,
        fade: (to) => {
          if (to !== at) l.moves.push([at, to]);
          at = to;
        },
        end: () => {
          l.moves.push([at, 0]);
          at = 0;
          l.ended = true;
        },
        get level() {
          return at;
        }
      };
      made.push(l);
      return l;
    }
  };
  return { bus: bus as Bus & { now: number | null }, made };
}
const sfxOf = (bus: Bus, muted = false) => ({ muted, bus, play: () => undefined, voice: () => undefined, toggleMute: () => muted }) as unknown as Sfx;
const level = (id: string, bed?: BedKind, music?: Heard["def"]["music"]): Heard => ({ def: { id, bed, music }, play: { lives: 3 }, map: id === "kart" });
const playing: Seen = { mode: "play", finished: false, card: null };

describe("the player (order 79, G13)", () => {
  test("a scene's music and bed come up from nothing; a new scene's come up as the old ones go down; a card lowers, never cuts", () => {
    const { bus, made } = fakeBus();
    const sfx = sfxOf(bus);
    const map = level("kart");
    heard(sfx, map, playing);
    expect(made.length).toBe(1);
    expect(made[0].start).toBe(0);
    expect(made[0].moves).toEqual([[0, MUSIC]]);
    const langkaia = level("langkaia", "harbour");
    bus.now = 2;
    heard(sfx, langkaia, playing);
    expect(made[0].ended).toBe(true);
    // The level's music and its bed: each from nothing, the bed with its floors.
    expect(made.slice(1).map((l) => [l.start, l.moves, l.floors])).toEqual([
      [0, [[0, MUSIC]], 0],
      [0, [[0, 1]], 2]
    ]);
    // The card after a rune: the music under, the bed at half; Game over: the music out, the bed under; nothing ends.
    heard(sfx, langkaia, { ...playing, finished: true, card: "clear" });
    expect([made[1].level, made[2].level]).toEqual([UNDER * MUSIC, BED_UNDER]);
    heard(sfx, langkaia, { ...playing, finished: true, card: "over" });
    expect([made[1].level, made[2].level, made[1].ended]).toEqual([0, BED_UNDER, false]);
    // A lost life: a dip under, and back.
    heard(sfx, langkaia, playing);
    expect(made[1].level).toBe(MUSIC);
    langkaia.play.lives = 2;
    heard(sfx, langkaia, playing);
    expect(made[1].level).toBe(UNDER * MUSIC);
    bus.now = 10;
    heard(sfx, langkaia, playing);
    expect(made[1].level).toBe(MUSIC);
    // Going into the mound: both go down and end.
    heard(sfx, langkaia, { ...playing, mode: "away" });
    expect([made[1].ended, made[2].ended]).toEqual([true, true]);
    // Never a layer that starts loud but the encore's tune (its intro is its entrance).
    expect(made.every((l) => l.start === 0)).toBe(true);
    expect(made.flatMap((l) => l.moves).every(([a, b]) => a !== b)).toBe(true);
  });

  test("muted, nothing is scheduled: no layer, no note, no floor; and nothing before the first person's event", () => {
    const { bus, made } = fakeBus();
    heard(sfxOf(bus, true), level("langkaia", "harbour"), playing);
    expect(made.length).toBe(0);
    bus.now = null;
    heard(sfxOf(bus), level("akershus", "harbour"), playing);
    expect(made.length).toBe(0);
  });

  test("it schedules by the audio clock, each note once, ahead of it; time lost is skipped, never played late", () => {
    const { bus } = fakeBus();
    const p = start(bus, "line1", 1, 0)!;
    const layer = p.layer as FakeLayer;
    // Frames of a sixtieth for two loops and a bit: every note of the loop, twice, each at its time.
    for (let t = 0; t < 2 * p.loop.loop + 1; t += 1 / 60) schedule(p, t);
    const per = loopOf("line1").notes.length;
    const due = layer.notes.filter(([, t]) => t < p.origin + 2 * p.loop.loop);
    expect(due.length).toBe(2 * per);
    // Never later than the clock when it was asked, never more than AHEAD before.
    const q = start(bus, "theme", 1, 0)!;
    const ql = q.layer as FakeLayer;
    let clock = 0;
    for (; clock < 10; clock += 1 / 60) {
      const before = ql.notes.length;
      schedule(q, clock);
      for (const [, t] of ql.notes.slice(before)) {
        expect(t).toBeGreaterThanOrEqual(clock);
        expect(t).toBeLessThan(clock + AHEAD + 1e-9);
      }
    }
    // A page that stopped asking for three seconds (hidden): what was due then is not played now.
    const n = ql.notes.length;
    schedule(q, clock + 3);
    for (const [, t] of ql.notes.slice(n)) expect(t).toBeGreaterThanOrEqual(clock + 3);
  });

  test("the map plays the theme, a level line 1's piece, the encore none of the score's (its own tune)", () => {
    expect(pieceOf({ id: "kart" }, true)).toBe("theme");
    expect(pieceOf({ id: "bygdoy" }, false)).toBe("line1");
    expect(pieceOf({ id: "encore", music: {} }, false)).toBeNull();
  });
});

describe("the listening page (order 79)", () => {
  test("it lists the theme, line 1's piece, every bed, the encore's tune and each piece over its bed, in both languages", () => {
    const ids = ITEMS.map((i) => i.id);
    expect(ids).toContain("theme");
    expect(ids).toContain("line1");
    expect(ids).toContain("encore");
    for (const k of Object.keys(BEDS)) {
      expect(ids).toContain(`bed-${k}`);
      expect(ids).toContain(`line1-${k}`);
    }
    for (const i of ITEMS) expect(i.words.nb.length * i.words.en.length).toBeGreaterThan(0);
    expect(Object.keys(WORDS.nb).sort()).toEqual(Object.keys(WORDS.en).sort());
  });
});
