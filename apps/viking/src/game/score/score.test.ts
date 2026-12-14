import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import type { Bus, Layer, Part, Sfx } from "@larshansen/pixelkit/sfx";
import { ENCORE_STOP, LINE, LINE_2, loadLevel } from "../../levels/index";
import { ITEMS, WORDS } from "../../listen";
import { BEDS, bedLoop, type BedKind } from "./beds";
import { ENDING } from "./ending";
import { FIGHTS, fightOf, type FightKind } from "./fights";
import { AHEAD, BED_UNDER, CHOICES, ENDED, FALL, MUSIC, MUSIC_KEY, TAKEN_UP, UNDER, choice, heard, hushed, loopOf, pieceOf, resumed, schedule, start, type Heard, type Scored, type Seen } from "./heard";
import { LINE1 } from "./line1";
import { LINE2, LINE2_CHORDS, LINE2_LEVELS, MOODS, MOOD_OF } from "./line2";
import { D_AEOLIAN, D_DORIAN, nameOf, namesOf, notesOf, soundsFor, type Loop, type Note, type Piece } from "./notes";
import { CAP, COME, SOON, SOUNDS, hearPlaces, type PlaceKind, type Placing } from "./places";
import { MAP, MOTIF, REGISTERS, THEME, TRIADS, type Chord } from "./theme";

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

  test("the map plays the theme, line 1's levels line 1's piece, line 2's line 2's in its mood, the encore none of the score's (its own tune)", () => {
    expect(pieceOf({ id: "kart" }, true)).toBe("theme");
    expect(pieceOf({ id: "langkaia" }, false)).toBe("line1");
    expect(pieceOf({ id: "nabolaget" }, false)).toBe("line1");
    expect(pieceOf({ id: "bygdoy" }, false)).toBe("line2");
    expect(pieceOf({ id: "korketrekkeren" }, false)).toBe("line2-run");
    expect(pieceOf({ id: "gamlebyen" }, false)).toBe("line2-night");
    expect(pieceOf({ id: "encore", music: {} }, false)).toBeNull();
    // The score's list of line 2 is the game's.
    expect(LINE2_LEVELS).toEqual(LINE_2);
  });
});

describe("the listening page (order 79)", () => {
  test("it lists the theme, line 1's piece, every bed, the encore's tune and each piece over its bed, in both languages", () => {
    const ids = ITEMS.map((i) => i.id);
    expect(ids).toContain("theme");
    expect(ids).toContain("line1");
    expect(ids).toContain("encore");
    // Order 80: line 2's piece in its moods, each boss's layer, the ending, the places.
    for (const id of ["line2", "line2-run", "line2-night", "fight-troll", "fight-plough", "fight-serpent", "ending", "places"]) expect(ids).toContain(id);
    for (const k of Object.keys(BEDS)) {
      expect(ids).toContain(`bed-${k}`);
      expect(ids).toContain(`line1-${k}`);
    }
    for (const i of ITEMS) expect(i.words.nb.length * i.words.en.length).toBeGreaterThan(0);
    expect(Object.keys(WORDS.nb).sort()).toEqual(Object.keys(WORDS.en).sort());
  });
});

// --- Order 80 ---------------------------------------------------------------------------------------------------------------------

const pitchedOf = (l: Loop) => l.notes.filter((n): n is Note & { midi: number } => n.midi !== null);
/** Line 2's voices' registers: the low drone two octaves under the call, the harp between them, the echo and the answer over it. */
const REGISTERS2: Record<string, readonly [number, number]> = { low: [38, 45], harp: [48, 58], run: [48, 58], call: [62, 69], echo: [74, 81], answer: [72, 82] };
const pc = (m: number, tonic = 2) => (((m - tonic) % 12) + 12) % 12;

describe("line 2's piece (order 80)", () => {
  test("D Aeolian, the lean only in a mordent; 80 s, in the order's range; nothing across its seam; it starts at once", () => {
    expect(LINE2.mode).toBe(D_AEOLIAN);
    const loop = notesOf(LINE2);
    for (const n of pitchedOf(loop)) {
      if (n.leaning) expect(pc(n.midi)).toBe(D_AEOLIAN.lean!);
      else expect({ at: n.at, voice: n.voice, inMode: D_AEOLIAN.steps.includes(pc(n.midi)) }).toEqual({ at: n.at, voice: n.voice, inMode: true });
    }
    expect(loop.loop).toBeCloseTo(32 * 4 * (60 / 96), 9);
    expect(loop.loop).toBeGreaterThanOrEqual(60);
    expect(loop.loop).toBeLessThanOrEqual(100);
    for (const id of ["line2", "line2-run", "line2-night"] as const) {
      const l = loopOf(id);
      expect(l.notes.filter((n) => n.at + soundsFor(n.parts) > l.loop).map((n) => `${id} ${n.voice}`)).toEqual([]);
      expect(l.notes[0].at).toBe(0);
    }
  });

  test("the motif is its call, at twice its length, and comes back an octave up as its echo; its drone is an octave under line 1's", () => {
    const motif = namesOf(MOTIF);
    const voice = (v: string) => pitchedOf(notesOf(LINE2)).filter((n) => n.voice === v && n.len > 0.1);
    const call = voice("call");
    expect(call.slice(0, 7).map((n) => nameOf(n.midi))).toEqual(motif.map((m) => m.replace("5", "4")));
    expect(voice("echo").slice(0, 7).map((n) => nameOf(n.midi))).toEqual(motif);
    // Twice as long as the theme's: its first D a half note at 96 (the theme's a quarter).
    expect(call[0].len).toBeCloseTo(4 * (60 / 96) * 0.5, 9);
    expect(Math.min(...voice("low").map((n) => n.midi))).toBe(38);
    expect(Math.min(...pitchedOf(notesOf(LINE1)).filter((n) => n.voice === "drone").map((n) => n.midi))).toBe(50);
  });

  test("every voice in its register; in each mood, no two voices within a minor third at once; the drone never under a Bb with its A", () => {
    for (const id of ["line2", "line2-run", "line2-night"] as const) {
      const notes = pitchedOf(loopOf(id));
      for (const n of notes) {
        const [lo, hi] = REGISTERS2[n.voice];
        expect({ id, voice: n.voice, at: n.at, ok: n.midi >= lo && n.midi <= hi }).toEqual({ id, voice: n.voice, at: n.at, ok: true });
      }
      const near: string[] = [];
      for (let i = 0; i < notes.length; i++)
        for (let j = i + 1; j < notes.length && notes[j].at < notes[i].at + Math.min(audible(notes[i].parts), notes[i].len); j++)
          if (notes[i].voice !== notes[j].voice && Math.abs(notes[i].midi - notes[j].midi) < 3) near.push(`${id}: ${notes[i].voice} and ${notes[j].voice} at ${notes[j].at.toFixed(2)}`);
      expect(near).toEqual([]);
    }
    const bar = 4 * (60 / 96);
    for (const n of pitchedOf(notesOf(LINE2)).filter((n) => n.voice === "low" && pc(n.midi) === 7)) {
      const c = LINE2_CHORDS[Math.round(n.at / bar)];
      expect({ at: n.at, chord: c, ok: c !== "Bb" && c !== "Gm" }).toEqual({ at: n.at, chord: c, ok: true });
    }
  });

  test("its moods are read from the levels: the sledge run's has the running figure and no harp, the night's neither, the day's the harp", () => {
    expect(MOOD_OF).toEqual({ korketrekkeren: "run", gamlebyen: "night" });
    expect(MOODS.run).toContain("run");
    expect(MOODS.run).not.toContain("harp");
    expect(MOODS.night.filter((v) => v === "harp" || v === "run" || v === "edge")).toEqual([]);
    expect(MOODS.day).toContain("harp");
    for (const m of Object.values(MOODS)) for (const v of ["low", "deep", "call", "echo", "answer"]) expect(m).toContain(v);
  });
});

describe("the bosses' layers (order 80, G12)", () => {
  const HARMONY = new Set(["bass", "drone", "open", "pluck", "low", "harp", "run"]);
  const FIGHT_OF: Record<string, FightKind> = { nordmarka: "troll", nabolaget: "plough", gamlebyen: "serpent" };
  const BASE: Record<FightKind, "line1" | "line2"> = { troll: "line1", plough: "line1", serpent: "line2" };

  test("the three levels with a boss name its layer, and no other level does", async () => {
    for (const s of LINE) {
      const def = await loadLevel(s.id);
      expect({ id: s.id, fight: def.fight }).toEqual({ id: s.id, fight: FIGHT_OF[s.id] });
    }
  });

  test("each layer is its piece's length and tempo; its notes are its bar's chord (the motif, changed, where the piece is the drone alone); never a semitone on the piece's harmony", () => {
    for (const kind of Object.keys(FIGHTS) as FightKind[]) {
      const piece = BASE[kind] === "line1" ? LINE1 : LINE2;
      const f = fightOf(piece, kind);
      expect([f.bpm, f.bars.length, f.mode]).toEqual([piece.bpm, piece.bars.length, piece.mode]);
      const layer = loopOf(`${BASE[kind]}+${kind}` as Scored);
      const under = pitchedOf(loopOf(BASE[kind] === "line1" ? "line1" : "line2-night")).filter((n) => HARMONY.has(n.voice));
      const all = pitchedOf(notesOf(piece)).filter((n) => HARMONY.has(n.voice));
      const bar = 4 * (60 / piece.bpm);
      const bad: string[] = [];
      for (const n of pitchedOf(layer)) {
        const i = Math.floor(n.at / bar + 1e-9);
        const c = piece.chords![i] as Chord;
        // The bars where the piece is the drone alone (its preludes): the motif, in the mode.
        const bare = i < 4 || (i >= 20 && i < 24);
        const ok = bare ? piece.mode.steps.includes(pc(n.midi)) : TRIADS[c].includes(n.midi % 12);
        if (!ok) bad.push(`${kind} ${n.voice} ${nameOf(n.midi)} over ${c} at ${n.at.toFixed(2)}`);
        for (const m of [...under, ...all])
          if (m.at < n.at + n.len - 0.05 && n.at < m.at + m.len - 0.05 && [1, 11].includes(Math.abs(m.midi - n.midi) % 12)) bad.push(`${kind} ${nameOf(n.midi)} on ${m.voice} ${nameOf(m.midi)} at ${n.at.toFixed(2)}`);
      }
      expect(bad).toEqual([]);
      // Its fall is short, and over before its layer ends.
      expect(soundsFor(FIGHTS[kind].fall)).toBeLessThanOrEqual(FALL);
      expect(soundsFor(FIGHTS[kind].fall)).toBeGreaterThan(0.5);
      expect(FIGHTS[kind].words.nb.length * FIGHTS[kind].words.en.length).toBeGreaterThan(0);
    }
  });

  /** A level with a boss, and its troll or its rules, as the score reads them. */
  function fightLevel(kind: FightKind) {
    const phase = { phase: "asleep" };
    const rules = { awake: false, beaten: false };
    const id = kind === "troll" ? "nordmarka" : kind === "plough" ? "nabolaget" : "gamlebyen";
    const s: Heard = {
      def: { id, fight: kind },
      play: kind === "troll" ? { lives: 3, troll: phase } : { lives: 3, boss: { rules: { awake: () => rules.awake, beaten: () => rules.beaten }, state: null } },
      map: false
    };
    const wake = () => (kind === "troll" ? (phase.phase = "walk") : (rules.awake = true));
    const beat = () => (kind === "troll" ? (phase.phase = "stone") : (rules.beaten = true));
    const sleep = () => (kind === "troll" ? (phase.phase = "asleep") : (rules.awake = false));
    return { s, wake, beat, sleep };
  }

  test("a layer comes in on the piece's next bar as its boss wakes; beaten, its bars go at once, its drum on the blow, its fall on the next beat; the piece goes on", () => {
    for (const kind of Object.keys(FIGHTS) as FightKind[]) {
      const { bus, made } = fakeBus();
      const sfx = sfxOf(bus);
      const { s, wake } = fightLevel(kind);
      bus.now = 1;
      heard(sfx, s, playing);
      expect(made.length).toBe(1);
      bus.now = 9.37;
      heard(sfx, s, playing);
      expect(made.length).toBe(1);
      wake();
      heard(sfx, s, playing);
      expect(made.length).toBe(2);
      const layer = made[1];
      const piece = loopOf(pieceOf(s.def, false)!);
      const bpm = piece.id.startsWith("line1") ? 100 : 96;
      const bar = 4 * (60 / bpm);
      const origin = 1 + 0.05;
      // Nothing of it before the bar; its first note on that bar line; up from nothing.
      for (let t = 9.37; t < 20; t += 1 / 60) ((bus.now = t), heard(sfx, s, playing));
      const first = Math.min(...layer.notes.map(([, t]) => t));
      const bars = (first - origin) / bar;
      expect(Math.abs(bars - Math.round(bars))).toBeLessThan(1e-6);
      expect(first).toBeGreaterThan(9.37);
      expect(first - 9.37).toBeLessThanOrEqual(bar + 0.06);
      expect(layer.start).toBe(0);
      // Beaten (order 93, #228): its bars go under at once (their layer ended on the blow); on a layer of its own, its drum on the
      // blow and its fall on the piece's next beat (within a beat and a twentieth); then that ends. The piece plays on.
      const on = origin + Math.ceil((20 - origin) / (60 / bpm)) * (60 / bpm);
      for (const blow of [on + 0.01, on - 0.1]) {
        const { bus, made } = fakeBus();
        const sfx = sfxOf(bus);
        const { s, wake, beat } = fightLevel(kind);
        for (let t = 1; t < 9.37; t += 1 / 60) ((bus.now = t), heard(sfx, s, playing));
        wake();
        for (let t = 9.37; t < blow; t += 1 / 60) ((bus.now = t), heard(sfx, s, playing));
        const [music, layer] = made;
        bus.now = blow;
        beat();
        heard(sfx, s, playing);
        expect(layer.ended).toBe(true);
        const own = made[2];
        const fall = own.notes.filter(([p]) => p === FIGHTS[kind].fall);
        expect(fall.length).toBe(1);
        const beatAt = fall[0][1];
        const beats = (beatAt - origin) / (60 / bpm);
        expect(Math.abs(beats - Math.round(beats))).toBeLessThan(1e-6);
        expect(beatAt - blow).toBeGreaterThanOrEqual(0.05 - 1e-9);
        expect(beatAt - blow).toBeLessThanOrEqual(60 / bpm + 0.05);
        // The drum on the blow, but where the beat is within a sixteenth of it (the second blow): there the fall is soon enough.
        const sting = own.notes.filter(([p]) => p === FIGHTS[kind].sting);
        if (beatAt - blow > 15 / bpm) expect(sting.map(([, t]) => t)).toEqual([blow]);
        else expect(sting.length).toBe(0);
        for (let t = blow; t < beatAt + FALL + 0.5; t += 1 / 60) ((bus.now = t), heard(sfx, s, playing));
        expect(own.notes.length).toBe(sting.length + 1);
        expect(own.ended).toBe(true);
        expect(layer.notes.every(([, t]) => t < blow + AHEAD + 1e-9)).toBe(true);
        expect(music.ended).toBe(false);
        expect(music.notes.some(([, t]) => t > beatAt + FALL)).toBe(true);
      }
    }
  });

  test("a boss back asleep (he lost a life) takes its layer down at once; awake again, it comes in on a bar again", () => {
    const { bus, made } = fakeBus();
    const sfx = sfxOf(bus);
    const { s, wake, sleep } = fightLevel("plough");
    heard(sfx, s, playing);
    wake();
    bus.now = 2;
    heard(sfx, s, playing);
    expect(made.length).toBe(2);
    sleep();
    bus.now = 5;
    heard(sfx, s, playing);
    expect(made[1].ended).toBe(true);
    wake();
    bus.now = 8;
    heard(sfx, s, playing);
    expect(made.length).toBe(3);
    expect(made[2].start).toBe(0);
  });
});

describe("a boss met (order 83, ADR 0065)", () => {
  test("the sound falls away while the page holds a boss's entrance and comes back after it; the boss's layer waits for the bar after", () => {
    for (const [kind, id] of [["troll", "nordmarka"], ["plough", "nabolaget"]] as const) {
      const { bus, made } = fakeBus();
      const sfx = sfxOf(bus);
      const phase = { phase: "asleep" };
      const s: Heard = { def: { id, fight: kind, bed: "forest" }, play: { lives: 3, troll: phase }, map: false };
      if (kind === "plough") (s.play as { troll?: unknown }).troll = undefined;
      const rules = { awake: false };
      if (kind === "plough") (s.play as { boss?: unknown }).boss = { rules: { awake: () => rules.awake, beaten: () => false }, state: null };
      bus.now = 1;
      heard(sfx, s, playing);
      const [music, bed] = made;
      expect([music.level, bed.level]).toEqual([MUSIC, 1]);
      // It wakes; the page holds a second and asks for the quiet each step of it.
      if (kind === "troll") phase.phase = "walk";
      else rules.awake = true;
      hushed(0.3);
      let t = 1.02;
      for (; t < 2; t += 1 / 60) ((bus.now = t), hushed(0.2), heard(sfx, s, playing));
      expect([music.level, bed.level]).toEqual([0, 0]);
      expect(made.length).toBe(2);
      // Over: back up as ever; the layer comes in on a bar after it, never during the quiet.
      for (; t < 8; t += 1 / 60) ((bus.now = t), heard(sfx, s, playing));
      expect([music.level, bed.level, music.ended]).toEqual([MUSIC, 1, false]);
      expect(made.length).toBe(3);
      expect(Math.min(...made[2].notes.map(([, at]) => at))).toBeGreaterThan(2);
    }
  });
});

describe("the ending (order 80)", () => {
  test("the theme's eight bars, slower, on the map's voices; its last chord D major, the only F# of the score", () => {
    expect(ENDING.voices).toBe(MAP.voices);
    expect(ENDING.bpm).toBeLessThan(MAP.bpm);
    const l = notesOf(ENDING);
    const melody = pitchedOf(l).filter((n) => n.voice === "melody" && n.len > 0.1);
    expect(namesOf(THEME.slice(0, 7)).join(" ")).toBe(melody.slice(0, -1).map((n) => nameOf(n.midi)).join(" "));
    expect(nameOf(melody.at(-1)!.midi)).toBe("D5");
    const bar = 4 * (60 / ENDING.bpm);
    const last = pitchedOf(l).filter((n) => n.at >= 7 * bar - 1e-9 && n.at < 8 * bar);
    expect([...new Set(last.map((n) => n.midi % 12))].sort((a, b) => a - b)).toEqual([2, 6, 9]);
    // F# (the major third) only there; nowhere in the other pieces.
    for (const n of pitchedOf(l).filter((n) => n.midi % 12 === 6)) expect(n.at).toBeGreaterThanOrEqual(7 * bar - 1e-9);
    for (const id of ["theme", "line1", "line2", "line2-run", "line2-night"] as const) expect(pitchedOf(loopOf(id)).filter((n) => n.midi % 12 === 6 && !n.leaning)).toEqual([]);
    expect(l.notes.filter((n) => n.at + soundsFor(n.parts) > l.loop)).toEqual([]);
  });

  test("it sounds once where the card says a line is complete, across the map it goes to, and never again on a later visit", () => {
    const store = new Map<string, string>();
    const g = globalThis as Record<string, unknown>;
    const had = g.localStorage;
    g.localStorage = { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v) };
    try {
      const { bus, made } = fakeBus();
      const sfx = sfxOf(bus);
      const lvl = level("ekeberg", "street");
      heard(sfx, lvl, playing);
      expect(made.length).toBe(2);
      // A card that says nothing of a line: no ending.
      bus.now = 3;
      heard(sfx, lvl, { ...playing, finished: true, card: "clear", ending: 0 });
      expect(made.length).toBe(2);
      // The tenth rune's card: the ending, once; the level's music out under it.
      const ring = { ...playing, finished: true, card: "clear", ending: 1 };
      heard(sfx, lvl, ring);
      expect(made.length).toBe(3);
      const end = made[2];
      expect(store.get(ENDED)).toBe("1");
      expect(made[0].level).toBe(0);
      heard(sfx, lvl, ring);
      expect(made.length).toBe(3);
      // On to the map: it goes on; the theme waits until it is over, then comes up.
      const map = level("kart");
      const loop = loopOf("ending").loop;
      for (let t = 3; t < 3 + loop + 1; t += 1 / 30) ((bus.now = t), heard(sfx, t < 9 ? lvl : map, t < 9 ? ring : playing));
      expect(end.notes.length).toBe(loopOf("ending").notes.length);
      expect(end.ended).toBe(true);
      const theme = made.find((l, i) => i > 2 && l.notes.length > 0)!;
      expect(Math.min(...theme.notes.map(([, t]) => t))).toBeGreaterThan(3 + loop);
      // Another visit, the same card: nothing.
      const { bus: bus2, made: made2 } = fakeBus();
      heard(sfxOf(bus2), level("ekeberg", "street"), playing);
      heard(sfxOf(bus2), level("ekeberg", "street"), ring);
      expect(made2.some((l) => l.notes.length > 30)).toBe(false);
      // Line 2's is its own: once too.
      heard(sfxOf(bus2), level("gamlebyen", "street"), { ...ring, ending: 2 });
      expect(store.get(ENDED)).toBe("12");
    } finally {
      if (had === undefined) delete g.localStorage;
      else g.localStorage = had;
    }
  });
});

describe("the fixes (order 80)", () => {
  test("under Game over the silent music is not scheduled; it goes on from where the clock is when it comes back", () => {
    const { bus, made } = fakeBus();
    const sfx = sfxOf(bus);
    const lvl = level("langkaia", "harbour");
    heard(sfx, lvl, playing);
    bus.now = 2;
    heard(sfx, lvl, { ...playing, finished: true, card: "over" });
    const n = made[0].notes.length;
    for (let t = 2; t < 30; t += 1 / 60) ((bus.now = t), heard(sfx, lvl, { ...playing, finished: true, card: "over" }));
    expect(made[0].notes.length).toBe(n);
    bus.now = 30;
    heard(sfx, lvl, playing);
    expect(made[0].notes.length).toBeGreaterThan(n);
    expect(Math.min(...made[0].notes.slice(n).map(([, t]) => t))).toBeGreaterThanOrEqual(30);
  });

  test("after the mound the level's piece goes on from where it was, not from its start", () => {
    const { bus, made } = fakeBus();
    const sfx = sfxOf(bus);
    const lvl = level("langkaia", "harbour");
    for (let t = 1; t < 21; t += 1 / 60) ((bus.now = t), heard(sfx, lvl, playing));
    const was = bus.now! - (1 + 0.05);
    heard(sfx, lvl, { ...playing, mode: "away" });
    expect(made[0].ended).toBe(true);
    for (let t = 21; t < 60; t += 1 / 60) ((bus.now = t), heard(sfx, lvl, { ...playing, mode: "away" }));
    bus.now = 60;
    heard(sfx, lvl, playing);
    const back = made.slice(2).find((l) => l.notes.length)!;
    const loop = loopOf("line1");
    // Its first notes are the ones after where it was, not the loop's first.
    const first = Math.min(...back.notes.map(([, t]) => t));
    const into = loop.notes.find((n) => n.at >= was - 0.05)!;
    expect(first - 60).toBeLessThan(AHEAD);
    expect(back.notes.some(([p]) => p === into.parts)).toBe(true);
    expect(back.notes.some(([p]) => p === loop.notes[0].parts)).toBe(false);
  });
});

describe("back from the mound (order 93, #229)", () => {
  test("a held note goes on from its place in the note, a swell from where it was; a struck one is not struck again", () => {
    /** Each the same, numbers to the ninth place. */
    const same = (a: Part | null, b: Part) => {
      expect(a).not.toBeNull();
      a!.forEach((x, i) => (typeof x === "number" ? expect(x).toBeCloseTo(b[i] as number, 9) : expect(x as unknown).toBe(b[i])));
    };
    const h: Part = ["h", "triangle", 220, 2, 0.1, 0.5, 0.2, 0.4, 900];
    expect(resumed(h, 0)).toBeNull();
    same(resumed(h, 0.3), ["h", "triangle", 220, 2, 0.1, 0.2, 0.2, 0.4, 900]);
    // In its rise: what is left of it; held: what is left of its hold; in its fall: from where its fall is, to its end.
    same(resumed(h, 0.6), ["h", "triangle", 220, 1.9, 0.1, 0, 0.1, 0.4, 900]);
    same(resumed(h, 1.5), ["h", "triangle", 220, 1, 0.1, 0, TAKEN_UP, 0.4, 900]);
    const f = resumed(h, 2.7)!;
    expect(f[4]).toBeCloseTo(0.05, 9);
    expect((f[3] as number) + (f[7] as number)).toBeCloseTo(0.2, 9);
    expect(resumed(h, 2.85)).toBeNull();
    const sw: Part = ["s", 200, 1600, 4, 0.06, 0, 1];
    same(resumed(sw, 0.5), ["s", 200, 1600, 3.5, 0.06, 0, 0.5]);
    const past = resumed(sw, 2.5)!;
    expect(past[3]).toBeCloseTo(1.5, 9);
    expect(past[4]).toBeCloseTo(0.03, 9);
    expect(past[2]).toBeCloseTo(1600 * (200 / 1600) ** 0.5, 6);
    expect(resumed(["t", "sine", 440, 440, 1, 0.1], 0.2)).toBeNull();
    expect(resumed(["n", 1000, 500, 1, 0.1], 0.2)).toBeNull();
  });

  test("the piece's held notes and the bed go on where they were: the bed at its own place, not its first event", () => {
    const { bus, made } = fakeBus();
    const sfx = sfxOf(bus);
    const lvl = level("langkaia", "harbour");
    for (let t = 1; t < 21; t += 1 / 60) ((bus.now = t), heard(sfx, lvl, playing));
    const bedWas = (bus.now! - made[1].notes.length * 0 - (1 + 0.05)) % loopOf("harbour").loop;
    heard(sfx, lvl, { ...playing, mode: "away" });
    for (let t = 21; t < 60; t += 1 / 60) ((bus.now = t), heard(sfx, lvl, { ...playing, mode: "away" }));
    bus.now = 60;
    heard(sfx, lvl, playing);
    const [music, bed] = made.slice(-2);
    // The bed: its first event after where it was, not its loop's first (when that is not the same).
    const loop = loopOf("harbour");
    const next = loop.notes.find((n) => n.at >= bedWas + 0.05) ?? loop.notes[0];
    for (let t = 60; t < 61; t += 1 / 60) ((bus.now = t), heard(sfx, lvl, playing));
    if (next !== loop.notes[0]) expect(bed.notes.some(([p]) => p === loop.notes[0].parts)).toBe(false);
    expect(bed.notes.some(([p]) => p === next.parts || bed.notes[0][1] <= 60.05 + 1e-9)).toBe(true);
    // The piece: what was sounding at its place, held, given at once (at the clock), its parts taken up from their place.
    const piece = loopOf("line1");
    const was = (21 - 1 / 60 - (1 + 0.05)) % piece.loop;
    const holding = piece.notes.filter((n) => n.parts.some((q) => q[0] === "h" && resumed(q, was - n.at) !== null));
    const atOnce = music.notes.filter(([, t]) => t === 60.05);
    expect(atOnce.length).toBeGreaterThanOrEqual(holding.length > 0 ? 1 : 0);
    for (const [parts] of atOnce) expect(parts.every((q) => q[0] === "h" || q[0] === "s")).toBe(true);
  });
});

describe("the places' sounds (order 80, G67)", () => {
  const REQUIRED: Record<string, PlaceKind> = { langkaia: "gull", stortinget: "train", akerselva: "fall", holmenkollen: "crowd", nabolaget: "tram", bygdoy: "creak" };

  test("every level has one or two kinds, stated in its definition, inside the level; the order's six are where it says", async () => {
    for (const s of [...LINE, { id: "encore" }]) {
      const def = await loadLevel(s.id);
      const places = def.places ?? [];
      const kinds = new Set(places.map((p) => p.kind));
      expect({ id: s.id, n: kinds.size >= 1 && kinds.size <= 2 }).toEqual({ id: s.id, n: true });
      for (const p of places) expect(p.x >= 0 && p.x <= def.map[0].length * 16).toBe(true);
      // Its height (order 93): inside the map, where it is given (all but the sledge run's, on its ramps).
      for (const p of places) expect(p.y === undefined ? s.id === "korketrekkeren" : p.y >= 0 && p.y <= def.map.length * 16).toBe(true);
      if (REQUIRED[s.id]) expect([...kinds]).toContain(REQUIRED[s.id]);
    }
    for (const k of Object.values(SOUNDS)) expect(k.words.nb.length * k.words.en.length).toBeGreaterThan(0);
  });

  test("sparse and bounded: each calls no oftener than its wait, and never more than CAP sound at once, wherever he stands", () => {
    // Every kind at once, all near him: the worst a level could be.
    const places = (Object.keys(SOUNDS) as (keyof typeof SOUNDS)[]).flatMap((kind) => [{ kind, x: 1000 }, { kind, x: 1050 }]);
    let seed = 7;
    const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const st: Placing = { next: [], ends: [] };
    const calls: { at: number; end: number; i: number; pan: number; vol: number }[] = [];
    for (let t = 0; t < 600; t += 1 / 60)
      hearPlaces(places, st, { x: 1020 }, t, (parts, at, pan) => calls.push({ at, end: at + soundsFor(parts), i: calls.length, pan, vol: Math.max(...parts.map((p) => (p[0] === "t" ? p[5] : p[0] === "n" ? p[4] : p[0] === "s" ? p[4] : p[4]))) }), rand);
    expect(calls.length).toBeGreaterThan(50);
    for (const c of calls) expect(calls.filter((d) => d.at <= c.at && d.end > c.at).length).toBeLessThanOrEqual(CAP);
    // Alone, a place calls no oftener than its least wait.
    for (const kind of Object.keys(SOUNDS) as (keyof typeof SOUNDS)[]) {
      const one: Placing = { next: [], ends: [] };
      const at: number[] = [];
      for (let t = 0; t < 300; t += 1 / 60) hearPlaces([{ kind, x: 0 }], one, { x: 0 }, t, (_, a) => at.push(a), rand);
      for (let i = 1; i < at.length; i++) expect(at[i] - at[i - 1]).toBeGreaterThanOrEqual(SOUNDS[kind].every[0] - 1e-9);
      expect(at.length).toBeLessThan(300 / SOUNDS[kind].every[0] + 1);
    }
  });

  test("louder as he comes near, panned to its side, silent out of reach", () => {
    const got: { pan: number; vol: number }[] = [];
    const peak = (parts: readonly Part[]) => Math.max(...parts.map((p) => (p[0] === "t" ? p[5] : p[4])));
    for (const him of [1000, 1300, 700, 1000 + SOUNDS.gull.reach + 1]) {
      const st: Placing = { next: [0], ends: [], near: [true] };
      hearPlaces([{ kind: "gull", x: 1000 }], st, { x: him }, 1, (parts, _, pan) => got.push({ pan, vol: peak(parts) }), () => 0.5);
    }
    expect(got.length).toBe(3);
    expect(got[0].vol).toBeGreaterThan(got[1].vol);
    expect(got[1].vol).toBeCloseTo(got[2].vol, 9);
    expect(got[0].pan).toBe(0);
    expect(got[1].pan).toBeLessThan(0);
    expect(got[2].pan).toBeGreaterThan(0);
  });

  test("up or down counts (order 93, #236): a place over him is farther than one beside him, and out of reach from high enough", () => {
    const peak = (parts: readonly Part[]) => Math.max(...parts.map((p) => (p[0] === "t" ? p[5] : p[4])));
    const heardFrom = (him: { x: number; y?: number }) => {
      const got: number[] = [];
      hearPlaces([{ kind: "sparrow", x: 1000, y: 760 }], { next: [0], ends: [], near: [true] }, him, 1, (parts) => got.push(peak(parts)), () => 0.5);
      return got[0];
    };
    const beside = heardFrom({ x: 1000 + 200, y: 760 });
    const over = heardFrom({ x: 1000, y: 760 - 200 });
    expect(over).toBeCloseTo(beside, 9);
    expect(heardFrom({ x: 1000 + 120, y: 760 - 160 })).toBeCloseTo(beside, 9);
    expect(heardFrom({ x: 1000, y: 760 - 100 })).toBeGreaterThan(beside);
    expect(heardFrom({ x: 1000, y: 760 - SOUNDS.sparrow.reach })).toBeUndefined();
    // Without a height (its level gives none), up or down does not count, as before.
    const got: number[] = [];
    hearPlaces([{ kind: "sparrow", x: 1000 }], { next: [0], ends: [], near: [true] }, { x: 1200, y: 0 }, 1, (parts) => got.push(peak(parts)), () => 0.5);
    expect(got[0]).toBeCloseTo(beside, 9);
  });

  test("heard on the way (order 93, #236): crossing a place fast, it calls once, soon after he comes near, whatever its wait; never sooner than its least wait after its last", () => {
    let seed = 11;
    const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (const kind of Object.keys(SOUNDS) as PlaceKind[]) {
      const s = SOUNDS[kind];
      for (let n = 0; n < 20; n++) {
        // He has been in the level a while (out of reach), then runs past it at 300 pixels a second.
        const st: Placing = { next: [], ends: [] };
        const age = 30 * rand();
        const calls: number[] = [];
        const at = (t: number) => ({ x: t < age ? -5000 : 1000 - s.reach + 300 * (t - age) });
        for (let t = 0; t < age + (2 * s.reach) / 300; t += 1 / 60) hearPlaces([{ kind, x: 1000 }], st, at(t), t, (_, a) => calls.push(a), rand);
        expect(calls.length).toBeGreaterThanOrEqual(1);
        // The first: no later than SOON after he came within COME of its reach.
        const came = age + (s.reach * (1 - COME)) / 300;
        expect(calls[0] - came).toBeLessThanOrEqual(SOON[1] + 0.05 + 1 / 60 + 1e-9);
      }
      // In and out of its reach again and again: never sooner than its least wait.
      const st: Placing = { next: [], ends: [] };
      const calls: number[] = [];
      for (let t = 0; t < 300; t += 1 / 60) hearPlaces([{ kind, x: 0 }], st, { x: ((t * 2) % 2 < 1 ? 0 : 2) * s.reach }, t, (_, a) => calls.push(a), rand);
      expect(calls.length).toBeGreaterThan(3);
      for (let i = 1; i < calls.length; i++) expect(calls[i] - calls[i - 1]).toBeGreaterThanOrEqual(s.every[0] - 1e-9);
    }
  });

  test("the places' layer follows the bed: none in the mound, none while the sound is off; calls only while he plays", () => {
    const { bus, made } = fakeBus();
    const sfx = sfxOf(bus);
    const lvl: Heard = { def: { id: "langkaia", bed: "harbour", places: [{ kind: "gull", x: 100 }] }, play: { lives: 3, body: { x: 100 } }, map: false };
    for (let t = 1; t < 120; t += 1 / 30) ((bus.now = t), heard(sfx, lvl, playing));
    const places = made[2];
    expect(places.notes.length).toBeGreaterThan(0);
    heard(sfx, lvl, { ...playing, mode: "away" });
    expect(places.ended).toBe(true);
  });
});

describe("the sound as a choice of three (order 93, G73)", () => {
  test("the card's button goes everything, effects only, nothing and round; effects only plays none of the score, the beds or the places; remembered; ?debug&sound sets it", () => {
    const kept = new Map<string, string>();
    const g = globalThis as unknown as { localStorage?: unknown; location?: unknown };
    const was = { storage: g.localStorage, location: g.location };
    g.localStorage = { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void kept.set(k, v) };
    g.location = { search: "" };
    try {
      const { bus, made } = fakeBus();
      const sfx = { ...sfxOf(bus), muted: false };
      const mute = { clicks: 0, click: () => ((mute.clicks += 1), (sfx.muted = !sfx.muted)) };
      const button = { textContent: "", onclick: null as null | (() => void) };
      const named = choice(sfx, button as never, mute as never, "nb");
      expect(button.textContent).toBe(CHOICES.nb[0]);
      // Effects only: the music's half off and kept; the site's switch untouched; the score plays nothing, the encore's tune silent.
      button.onclick!();
      expect([button.textContent, kept.get(MUSIC_KEY), mute.clicks]).toEqual([CHOICES.nb[1], "0", 0]);
      const lvl: Heard = { def: { id: "langkaia", bed: "harbour", places: [{ kind: "gull", x: 0 }] }, play: { lives: 3, body: { x: 0 } }, map: false };
      expect(heard(sfx, lvl, playing).muted).toBe(true);
      expect(made.length).toBe(0);
      // Nothing: the bar's switch pressed (so the bar and M say the same).
      button.onclick!();
      expect([button.textContent, mute.clicks, sfx.muted]).toEqual([CHOICES.nb[2], 1, true]);
      // Everything: the switch pressed back and the music on; the score plays (the music, the bed, the places).
      button.onclick!();
      expect([button.textContent, kept.get(MUSIC_KEY), mute.clicks, sfx.muted]).toEqual([CHOICES.nb[0], "1", 2, false]);
      expect(heard(sfx, lvl, playing).muted).toBe(false);
      expect(made.length).toBe(3);
      // The bar's switch pressed by itself (or M): the card names it when it comes.
      mute.click();
      expect(named()).toBe(CHOICES.nb[2]);
      mute.click();
      // ?debug&sound=effects sets it as the card does, for the visit only (not kept); without ?debug it is not read.
      g.location = { search: "?sound=effects" };
      choice(sfx, button as never, mute as never, "en");
      expect(button.textContent).toBe(CHOICES.en[0]);
      g.location = { search: "?debug&sound=effects" };
      choice(sfx, button as never, mute as never, "en");
      expect([button.textContent, kept.get(MUSIC_KEY)]).toEqual([CHOICES.en[1], "1"]);
      heard(sfx, lvl, playing);
      expect(made.slice(0, 3).every((l) => l.ended)).toBe(true);
      // Back to everything for the other tests.
      g.location = { search: "?debug&sound=all" };
      choice(sfx, button as never, mute as never, "en");
      expect(heard(sfx, lvl, playing).muted).toBe(false);
    } finally {
      g.localStorage = was.storage;
      g.location = was.location;
    }
  });
});
