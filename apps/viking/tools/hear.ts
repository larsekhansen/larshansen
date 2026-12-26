// Every sound the games make, rendered without a speaker and measured (order 70). Nobody has heard the game: headless Firefox on
// the Pi plays nothing. The sounds are synthesised (the kit's `packages/pixelkit/src/sfx.ts`; the page's own `VOICES` in
// `src/render/feel.ts`; the encore's tune in `src/game/tune.ts`), so what they do in a speaker can be worked out by arithmetic. This
// gives the real code a pretended Web Audio, renders what it asks for (`hear/audio.ts`, which says what is modelled and what is
// not), measures it (`hear/measure.ts`) and writes files to listen to. It does not judge whether a sound is good.
//
// Run from apps/viking (nothing of it is in any page: no page imports it):
//   bun tools/hear.ts --wav <dir>                 each sound and each state of the tune as a 16-bit mono WAV at 44.1 kHz, and
//                                                 tour.wav (every sound in the order he meets them, a second apart, the tune last)
//   bun tools/hear.ts --runs <dir> [levels=a,b] [seeds=201-210] [ks=2,4]
//                                                 the sloppy player's runs, each with its record of what sounded when (`hear/runs.ts`)
//   bun tools/hear.ts --table <file> [--logs <dir>]
//                                                 the table of every sound; with the runs' records, how often each repeated and
//                                                 the loudest moment of each level (sounds.md in `tools/review/o70/`)
//   bun tools/hear.ts --shots <dir>               a sheet a family: each sound's waveform and spectrogram (PNG)
//   bun tools/hear.ts --check                     the worst cases (`hear/worst.json`) rendered again, none at -1 dBFS or over (`hear.test.ts`)
//   bun tools/hear.ts --minute <runs> [levels=a,b] [secs=60] [runs=N] [score=0]
//                                                 the loudness of a minute of play (BS.1770, LUFS) from the runs' records (order 78),
//                                                 since order 79 with the level's music and bed under it (`score=0`: without); `kart`
//                                                 is the line map's theme alone (the runs have no map)
//                                                 (order 121: `lives=1` plays the runs' lives, a lost life's dip and fall with its
//                                                 dark `dark=` steps after, 16; and counts the falls on the beat and at the dark)
//   bun tools/hear.ts --score <dir> [--align]     the score (order 79): the theme, line 1's piece, each bed, and line 1's piece over
//                                                 each bed, as WAVs and measured; `--align` writes where each is loudest into worst.json
// Since order 116 `volumes=<music>,<effects>` (each 0 to 10) plays any of them at the settings card's two volumes.
//   bun tools/hear.ts --margins [levels=a,b] [secs=60] [every=1] [json=<file>]
//                                                 order 93: the coin over every level's music, the bosses' voices and the swan's hiss
//                                                 over theirs, by loudness and in their own band
// Since order 93 `--minute` also gives the true peak, what a phone's speaker plays of it, what the limiter took and how far the
// music swings (`json=<file>` appends a line a level).
// Since order 78 the synth is measured as the viking page makes it (its level, its clicks; `--front` as the front page and the maze
// make it), its variation off unless `--vary`; `HEAR_LEVEL=<dB>` tries the page's level that many dB over the kit's 0.14.
// The WAVs are at the game's own level, not raised: turn the volume up as for the game. None of them is committed.

import { readFileSync } from "node:fs";
import type { Voice } from "@larshansen/pixelkit/sfx";
import { Biquad, BufferSrc, Comp, Ctx, Gain, Node, Osc, SR, busChain, compress, limited, masterOf, pitchRange, render, renderNode, span, synth as kitSynth, through, voices, type Synth, type SynthOpts } from "./hear/audio.ts";
import { bandMargin, db, edges, loudness, measure, shortLoudness, speaker, speakerLoudness, stepAt, swing, truePeak, type Measures } from "./hear/measure.ts";
import { Sheet, spectrogram, waveform } from "./hear/picture.ts";
import type { Call, Log } from "./hear/runs.ts";
import { fightIn, fightInto, heardInto, lives as LIVES, scoreInto, scoreOf, voicesAtOnce, type Scored } from "./hear/score.ts";

const HERE = import.meta.dir;
const KIT = `${HERE}/../../../packages/pixelkit/src`;
const FEEL = await import(`${HERE}/../src/render/feel.ts`);
const { VOICES } = FEEL;

/**
 * The synth as a page makes it (order 78): the viking page's options (`SFX_OPTS` in `render/feel.ts`: its level and its brighter low
 * sounds), with its voices' variation off so every number is exact (`--vary` leaves it on); `--front` measures the synth as the front
 * page and the maze make it (no options). Before order 78 every page made it alike.
 */
const ARGS = process.argv.slice(2);
export const PAGE: SynthOpts = ARGS.includes("--front") ? {} : { ...(FEEL.SFX_OPTS ?? {}), vary: ARGS.includes("--vary") && (FEEL.SFX_OPTS?.vary ?? false) };
// `HEAR_LEVEL=<dB>`: the page's level tried at that many dB over the kit's 0.14 (for choosing one; order 78).
if (process.env.HEAR_LEVEL && PAGE) PAGE.level = 0.14 * 10 ** (Number(process.env.HEAR_LEVEL) / 20);
// `volumes=<music>,<effects>` (order 116): the settings card's two volumes, each a step from 0 to 10 (10 the game as it was).
const VOLS = ARGS.find((a) => a.startsWith("volumes="))?.slice(8).split(",").map(Number);
if (VOLS && PAGE && "volumes" in PAGE) PAGE.volumes = { music: (VOLS[0] / 10) ** 2, effects: (VOLS[1] / 10) ** 2 };
const synth = (seed = 1, opts: SynthOpts = PAGE) => kitSynth(seed, opts);
/** A taken source's fade (the kit's `STEAL`, order 93; a kit before it took none). */
const STEAL = (KIT as { STEAL?: number }).STEAL ?? 0.01;
const TUNE = await import(`${HERE}/../src/game/tune.ts`);
const { STINGS, fellOf, stingOf } = (await import(`${HERE}/../src/game/score/stings.ts`)) as typeof import("../src/game/score/stings");
type StingKind = import("../src/game/score/stings").StingKind;
const { SOUNDS: CHIMES } = (await import(`${HERE}/../src/alive/chimes.ts`)) as typeof import("../src/alive/chimes");
/** The score's count of its top stem's turns (order 120). */
const { stems: STEMS, falls: FALLS } = (await import(`${HERE}/../src/game/score/heard.ts`)) as { stems: { turns: number }; falls: { beat: number; dark: number } };

/** Every name of the kit's `SfxName`, read from its source, so a new one is in the table without being added here. */
export const SFX_NAMES: string[] = [...readFileSync(`${KIT}/sfx.ts`, "utf8").match(/export type SfxName =([^;]*);/)![1].matchAll(/"(\w+)"/g)].map((m) => m[1]);

export type Family = "he does" | "done to him" | "world" | "stings" | "voices" | "tune";
/** Since order 107 the voices (his, the talk blips, the interface's) are a family of their own: a sheet, and a middle, of their own. */
export const FAMILIES: Family[] = ["he does", "done to him", "world", "stings", "voices", "tune"];

export interface Sound {
  id: string;
  family: Family;
  /** Where it is asked for: the file, and what he does to cause it. */
  where: string;
  /** How often it can repeat, by the code. */
  repeat: string;
  /** Asks the real code for it, at the synth's time 0. */
  make: (s: Synth) => void;
}

// --- The catalogue: what asks for each sound, read from the code ------------------------------------------------------------

/** The kit's named sounds: who asks for each (`sfx.play`), and how often it can come. Families as he meets them. */
const KIT_ROWS: Record<string, [Family, string, string]> = {
  step: ["he does", "viking levels: seven steps into a walk, then every 22.4 px he walks (by his stride, order 72: the kit's `afterStep` from `main.ts`); the front page and the maze (`packages/maze/src/scene.ts`): every 14th step he walks on the ground", "every 14 steps (0.23 s) at the classic body's run, every 11.2 at the snappy body's"],
  jump: ["he does", "each jump: viking levels (`afterStep`), the front page", "each jump"],
  land: ["he does", "viking: his helmet landing as he arrives in a level (`main.ts`, `stepArrival`); the front page: a hard landing (`hardLanding`); the maze: he falls", "once a level (viking); each hard landing"],
  door: ["he does", "viking: through a door, and into a cannon (`ev.loaded`, `main.ts`); the front page's doors; the maze: a level cleared", "each door or cannon"],
  pickup: ["he does", "viking: the rune, its note the rune's place (`main.ts`); the maze: the key", "once a level"],
  splash: ["done to him", "asked for by no page: the viking page's fall into water is `feel`'s `splash`, the same parts", "never"],
  bleat: ["world", "viking: he lands on a sheep (`ev.bleat`, `main.ts`)", "each landing on a sheep"],
  fanfare: ["world", "viking: the shield given at Bygdøy's prow, the troll turned to stone, a boss beaten (`main.ts`; the troll's and the bosses' `bossHeard` in feel's file since order 98); the maze: the mound's prize", "a few times a game"],
  curse: ["done to him", "the maze: a curse (`packages/maze/src/scene.ts`)", "each curse"],
  stone: ["world", "the maze: a stone lit", "each stone"],
  gate: ["world", "viking: the troll or a boss wakes (`bossHeard`, feel's file); the maze: its gate opens, 14 steps after the key", "once a fight; once a maze level"],
  hiss: ["world", "the maze: a snake within 40 px of him", "at most every 90 steps (1.5 s)"],
  teleport: ["he does", "the maze: a teleport stone", "each stone"],
  flag: ["world", "viking: a flag raised as he passes it (`main.ts`)", "each flag, once"],
  cannon: ["world", "viking: a cannon fires him (`ev.fired`); the troll's or a boss's slam (`bossHeard`, feel's file)", "each cannon; each slam"],
  bell: ["world", "viking: a ledge on a beat with a note that he lands on (Rådhuset's bells), and Rådhuset's chime after its rune (`main.ts`)", "each landing on a bell; the chime every 14 steps"],
  clear: ["world", "viking: the card at a level's end (`showCard`, `main.ts`)", "once a level"],
  gold: ["he does", "viking: the bracteate, the first time (`main.ts`)", "once a level"],
  coin: ["he does", "viking: a skilling taken (`main.ts`); its note climbs the pentatonic set with each taken close together", "each skilling"],
  stomp: ["he does", "viking: a drum he bounces on (`ev.drum`), the plough's clothesline (`main.ts`)", "each bounce"],
  hurt: ["done to him", "asked for by no page: the viking page's heart lost is `feel`'s `hurt`, the same parts", "never"],
  life: ["he does", "viking: the cheese, a life (`main.ts`)", "once a level"],
  dash: ["he does", "viking: the ski pole's dash with the classic body (`feel`'s `react` since order 72, `main.ts` before; the snappy body's is `feel`'s `quickDash`)", "each dash"],
  bench: ["he does", "viking: he sits on a bench (`main.ts`)", "each sitting"],
  over: ["done to him", "viking: Game over (`showOver`, `main.ts`)", "once a game over"],
  hurra: ["world", "viking: the rune in a level with a flourish and no chime (Langkaia, Akershus, Slottet, Holmenkollen, Akerselva, Stortinget, Ekeberg, Gamle Oslo; `main.ts`)", "once a level"]
};

/** The page's own sounds (`VOICES`, `src/render/feel.ts`): what asks for each. */
const VOICE_ROWS: Record<string, [Family, string, string]> = {
  hurt: ["done to him", "a heart lost to a touch or a fall (`react`)", "each heart lost"],
  stomp: ["he does", "an enemy stomped, with `unglam` at once (`react`)", "each stomp"],
  block: ["he does", "the shield stops a throw, an enemy or a boss (`react`)", "each block"],
  dud: ["he does", "a stomp on a boss that cannot be hurt just then (`react`)", "each dud"],
  bossHit: ["he does", "the troll or a boss hit (`react`)", "three a fight"],
  throw: ["world", "a thrower throws (`react`; one sound a step however many throw)", "each throw"],
  land: ["he does", "a landing from a fall under three tiles, 4 steps in the air or more, not on a sheep, drum or enemy (`react`)", "each such landing"],
  thud: ["he does", "a landing from more than three tiles (`react`)", "each such landing"],
  splash: ["done to him", "a fall into water (`react`)", "each fall"],
  quickDash: ["he does", "the ski pole's dash with the snappy body, in its eight steps (`react`, order 72)", "each dash"],
  pit: ["done to him", "a fall into a pit (`react`)", "each fall"],
  lifeLost: ["done to him", "a life lost, not the last (`react`)", "each life lost"],
  heart: ["he does", "the header's hearts filling one by one after a bench or a lost life (`hud`)", "one a heart"],
  rise: ["world", "the map: line 2 opens, 60 steps after he arrives from the level that opened it (`arrive`)", "once a game"],
  tick: ["world", "a flag's tick as it reaches the top of its pole (`step`)", "each flag, once"],
  pole: ["he does", "the ski pole given with Holmenkollen's rune (`react`)", "once a game"],
  feather: ["he does", "the raven's feather falling to him after the mound (`feather`)", "once a game"],
  rattle: ["world", "a ledge on a beat near him starting its warning (`step`)", "each ledge's beat"],
  crumble: ["world", "a ledge on a beat near him going, one with a note (`step`)", "each ledge's beat"],
  glug: ["world", "a pad or bundle starting to sink (`step`)", "each pad"],
  arrive: ["world", "a lift or a train near him coming to a stop; a crane's hook within 4 px of a landing (`step`)", "each stop (but see the runs)"],
  leave: ["world", "two thirds of a second before a carrier near him leaves; a hook turning at a landing (`step`)", "at most once a second a carrier"],
  wake: ["world", "a statue or guard near him waking (one sound for a pair turned between; `step`)", "each turn"],
  freeze: ["world", "a statue or guard freezing (`step`)", "each turn"],
  hiss: ["world", "a swan turning on him, at its step 180 (`step`)", "each swan's beat"],
  rear: ["world", "the serpent's tell, and Loki's ring (`react`)", "each tell"],
  honk: ["world", "a swan coming, at its step 240 (`step`)", "each swan's beat"],
  growl: ["world", "the troll's tell, and Loki's club (`react`)", "each tell"],
  rev: ["world", "the plough's tell, and Loki's rev (`react`)", "each tell"],
  open: ["world", "the map: a station opens, 30 steps after he arrives (`arrive`)", "once a station"],
  stone: ["world", "the map: the rune's stone into its slot as he arrives (`arrive`)", "once a level cleared"],
  neon: ["stings", "an invader turning on him (`step`; one a step)", "each turn"],
  unglam: ["stings", "an enemy stomped: its glamour breaks (`react`, with `stomp`)", "each stomp"],
  headliner: ["stings", "the troll or a boss wakes, Loki too (`react`)", "once a fight"],
  gift: ["stings", "a gift's moment (order 109): the ski pole, the shield, the feather, gold or not, each once a browser (`alive/moments.ts`)", "four a game"],
  lifted: ["stings", "the card after a line's last rune: its glamour lifted (`card`)", "twice a game"],
  stab: ["stings", "Loki poses (`react`)", "each pose"],
  snap: ["stings", "the jaws come up, Loki's bite (`react`)", "each bite"],
  piece: ["stings", "a piece of Loki's glamour knocked off (`react`)", "three a fight"],
  houselights: ["stings", "the encore's stage going plain, 10 steps after he is beaten (`react`, later)", "once"],
  // Order 107 (ADR 0089): his voice in takes played in turn, the talk blips, the interface.
  ...Object.fromEntries(
    ([
      ["effort", "his breath of effort: a jump still held and rising 10 steps after it left the ground, or a dash; at most once in 300 steps (`react`)", "at most once in five seconds"],
      ["grunt", "his grunt when he is hurt, not when it costs a life (`react`, with `hurt`)", "each heart lost"],
      ["oof", "his lower grunt landing from more than five tiles (`react`, with `thud`)", "each such landing"],
      ["sigh", "his sigh on a lost life, the last too, under `lifeLost`'s notes (`react`)", "each life lost"],
      ["blipHero", "his talk blips (no line of his own in play yet)", "never yet"],
      ["blipRaven", "the raven's talk blips (the mound's raven is the maze's: not yet)", "never yet"],
      ["blipLoki", "Loki's talk blips while a line he says comes: one every 6 or 8 steps, one a 9 letters, 3 to 5 (`react`, the encore's `spoken`)", "3 to 5 a line, five lines an encore"],
      ["blipTroll", "the troll's talk blips (its lines are the narrator's: none yet)", "never yet"],
      ["blipPlough", "the plough's talk blips (its lines are the narrator's: none yet)", "never yet"],
      ["blipSerpent", "the serpent's talk blips (its lines are the narrator's: none yet)", "never yet"]
    ] as const).flatMap(([name, where, repeat]) => [1, 2, 3].map((k) => [`${name}${k}`, ["voices", where, repeat] as [Family, string, string]]))
  ),
  press: ["voices", "a button pressed: a card's, the map's Feel, Walk and Help, the pause, the sound switch; the pause by its keys or the gamepad (`interfaceSounds`)", "each press"],
  move: ["voices", "keys or the gamepad moving between a card's buttons (`interfaceSounds`)", "each move"]
};

/**
 * The sounds whose note climbs, at their lowest and their highest in the game: a skilling's place in a run of them (7, the highest in
 * the 340 runs; the code goes on climbing), a bell's note (Rådhuset's ledges and chime use 0 to 4), the rune's place (9, Gamle Oslo's,
 * the highest of the sixteen in the pentatonic set).
 */
const CLIMB: Record<string, number[]> = { coin: [0, 7], bell: [0, 4], pickup: [0, 9] };

/** Every single sound: the kit's by name (the climbing ones at their lowest and highest note), then the page's own. */
export function catalogue(): Sound[] {
  const out: Sound[] = [];
  for (const name of SFX_NAMES) {
    const [family, where, repeat] = KIT_ROWS[name] ?? (["world", "not read yet: a name added to `SfxName` since order 70", "?"] as const);
    const notes = CLIMB[name] ?? [0];
    for (const n of notes) out.push({ id: notes.length > 1 ? `kit ${name} ${n}` : `kit ${name}`, family, where, repeat, make: (s) => s.sfx.play(name as never, n) });
  }
  for (const name of Object.keys(VOICES)) {
    const [family, where, repeat] = VOICE_ROWS[name] ?? (["world", "not read yet: a voice added since order 70", "?"] as const);
    out.push({ id: `page ${name}`, family, where: `\`render/feel.ts\`: ${where}`, repeat, make: (s) => s.sfx.voice(VOICES[name]) });
  }
  return out;
}

// --- Rendering ------------------------------------------------------------------------------------------------------------

/** The end of everything a context will sound, in seconds. */
const endOf = (ctx: Ctx) => {
  let b = 0;
  for (const d of ctx.destination.inputs) b = Math.max(b, span(d)[1]);
  return b / SR;
};

/** A single sound rendered on a fresh synth with its noise from `seed`. */
export async function one(sound: Sound, seed = 1) {
  const s = await synth(seed);
  s.ctx.currentTime = 0;
  sound.make(s);
  return { ctx: s.ctx, x: render(s.ctx, 0, endOf(s.ctx) + 0.02) };
}

/** Whether a context made any noise (whose numbers then depend on the seed). */
const noisy = (ctx: Ctx) => ctx.nodes.some((n) => n instanceof BufferSrc);

/** The state the encore's music hears: Loki's phase, when it began, his hits. */
interface Performer {
  phase: string;
  since: number;
  hits: number;
}

export interface Piece {
  id: string;
  family: Family;
  where: string;
  repeat: string;
  x: Float32Array;
  ctx: Ctx;
  /** The stretch of the context's time it is, seconds. */
  from: number;
  to: number;
}

const ENCORE_WHERE = "`game/tune.ts`, asked once a frame by `main.ts` (`LevelDef.music`) while the encore is played";

/**
 * The encore's tune in each of its states, from the real music (`encoreMusic`) as the page asks it once a frame, with a pretended
 * Loki: asleep, waking (the intro), glammed (the band), one hit (the lead gone), two (the riff gone), three (the band gone), plain (the
 * plain notes). Then the audition's parts (`?debug&music=`), each alone.
 */
export async function tunePieces(seed = 1): Promise<Piece[]> {
  const { encoreMusic, INTRO, LOOP, BEAT, PLAIN_STEPS, BAR } = TUNE;
  const s = await synth(seed);
  const music = encoreMusic();
  const woke = 10;
  const marks = { intro: woke, band: woke + INTRO, one: woke + INTRO + LOOP, two: woke + INTRO + 2 * LOOP, three: woke + INTRO + 3 * LOOP };
  const plainAt = marks.three + BAR;
  const end = plainAt + BEAT + PLAIN_STEPS + 120;
  const boss: Performer = { phase: "asleep", since: 0, hits: 0 };
  for (let step = 0; step < end; step++) {
    if (step === woke) Object.assign(boss, { phase: "waking", since: woke });
    if (step === marks.band) Object.assign(boss, { phase: "strut", since: step });
    for (const [at, hits] of [[marks.one, 1], [marks.two, 2], [marks.three, 3]] as const) if (step === at) boss.hits = hits;
    if (step === plainAt) Object.assign(boss, { phase: "plain", since: plainAt });
    s.ctx.currentTime = step / 60;
    music(s.sfx, boss, step);
  }
  const whole = render(s.ctx, 0, end / 60 + 1.5);
  const cut = (id: string, a: number, b: number, where: string): Piece => ({
    id,
    family: "tune",
    where,
    repeat: "",
    x: whole.slice(Math.round((a / 60) * SR), Math.round((b / 60) * SR)),
    ctx: s.ctx,
    from: a / 60,
    to: b / 60
  });
  const out = [
    cut("tune intro", marks.intro, marks.band, `${ENCORE_WHERE}: as Loki wakes, one bar`),
    cut("tune band", marks.band, marks.one, `${ENCORE_WHERE}: glammed, all four (drums, bass, riff, lead), one loop`),
    cut("tune one hit", marks.one, marks.two, `${ENCORE_WHERE}: after the first hit (the wig): drums, bass, riff, one loop`),
    cut("tune two hits", marks.two, marks.three, `${ENCORE_WHERE}: after the second (the shades): drums and bass, one loop`),
    cut("tune plain", plainAt, end, `${ENCORE_WHERE}: after the third, a beat after the stage goes plain: the plain notes, once`)
  ];
  out[0].repeat = "once a fight";
  out[1].repeat = out[2].repeat = out[3].repeat = "over and over until the next hit (a loop is 29.9 s)";
  out[4].repeat = "once a fight";
  // The audition: the loop at once, a part at a time, as `?debug&music=<part>` plays it.
  for (const part of ["drums", "bass", "riff", "lead", "band", "intro", "plain"]) {
    const a = await synth(seed);
    const m = encoreMusic();
    m.audition = part;
    const len = part === "intro" ? 2 * BAR : part === "plain" ? PLAIN_STEPS + 2 * BEAT : LOOP;
    for (let step = 0; step < len; step++) {
      a.ctx.currentTime = step / 60;
      m(a.sfx, null, step);
    }
    const x = render(a.ctx, 0, len / 60 + 1.5);
    out.push({ id: `audition ${part}`, family: "tune", where: `\`?debug&music=${part}\` (\`game/tune.ts\`, the audition)`, repeat: "over and over", x, ctx: a.ctx, from: 0, to: len / 60 + 1.5 });
  }
  return out;
}

// --- Measuring --------------------------------------------------------------------------------------------------------------

export interface Row {
  id: string;
  family: Family;
  where: string;
  repeat: string;
  m: Measures;
  /** The peak and the Fast maximum over the seeds, when it has noise: [lowest, highest]. */
  spread: { peak: [number, number]; laf: [number, number] } | null;
  tone: [number, number] | null;
  noise: [number, number] | null;
  /** The largest step at a voice's start or end (after the master), the largest inside that voice, and whether it is a click. */
  edge: { step: number; inside: number; click: boolean; voice: string };
  /** A noise burst cut short by the end of the synth's half-second of noise: when, and its gain then against its start. */
  cut: { at: number; under: number; step: number; before: number } | null;
}

/** What a voice is, for the table: its kind and pitch. */
function voiceName(v: Node): string {
  const walk = (m: Node): string => {
    if (m instanceof Osc) return m.type;
    if (m instanceof Biquad) return "noise";
    for (const i of m.inputs) {
      const r = walk(i);
      if (r) return r;
    }
    return "";
  };
  return walk(v);
}

/** The edges of every voice in a context, and any noise cut short by the buffer's end. */
function edgesOf(ctx: Ctx, from = 0, to = Infinity): { edge: Row["edge"]; cut: Row["cut"] } {
  let edge: Row["edge"] = { step: 0, inside: 0, click: false, voice: "" };
  let cut: Row["cut"] = null;
  for (const v of voices(ctx, from, to)) {
    const e = edges(v.x);
    const step = Math.max(e.start, e.end);
    // A click: an edge larger than every step inside the voice, and larger than a 16-bit step.
    const click = step > e.body && step > 1 / 32768;
    if (click || (!edge.click && step > edge.step)) edge = { step, inside: e.body, click: edge.click || click, voice: voiceName(v.node) };
    // A burst of noise asked for longer than the noise there is.
    const src = findBuffer(v.node);
    if (src && src.stopT !== null && src.startT !== null) {
      const ends = Math.round(src.startT * SR) + src.buffer!.length;
      const asked = Math.round(src.stopT * SR);
      if (ends < asked) {
        const g = (v.node as Gain).gain;
        const at = ends - v.from;
        const gEnd = g.frames(ends, 1)[0];
        const gStart = g.frames(v.from, 1)[0];
        const s = stepAt(v.x, at);
        cut = { at: (ends - v.from) / SR, under: db(gEnd / gStart), step: s.step, before: s.before };
      }
    }
  }
  return { edge, cut };
}

function findBuffer(n: Node): BufferSrc | null {
  if (n instanceof BufferSrc) return n;
  for (const i of n.inputs) {
    const b = findBuffer(i);
    if (b) return b;
  }
  return null;
}

/** The pitches of every voice in a context (or between two times). */
function pitches(ctx: Ctx, from = 0, to = Infinity) {
  let tone: [number, number] | null = null;
  let noise: [number, number] | null = null;
  for (const d of ctx.destination.inputs)
    for (const v of d.inputs) {
      const t0 = span(v)[0] / SR;
      if (t0 < from || t0 >= to) continue;
      const p = pitchRange(v);
      if (p.tone) tone = tone ? [Math.min(tone[0], p.tone[0]), Math.max(tone[1], p.tone[1])] : p.tone;
      if (p.noise) noise = noise ? [Math.min(noise[0], p.noise[0]), Math.max(noise[1], p.noise[1])] : p.noise;
    }
  return { tone, noise };
}

/** Every single sound measured; one with noise over `seeds` seeds (its row the first seed's, with the spread). */
export async function rows(seeds = 8): Promise<Row[]> {
  const out: Row[] = [];
  for (const sound of catalogue()) {
    const first = await one(sound, 1);
    const m = measure(first.x);
    let spread: Row["spread"] = null;
    if (noisy(first.ctx)) {
      const peaks = [m.peak];
      const lafs = [m.lafmax];
      for (let s = 2; s <= seeds; s++) {
        const r = measure((await one(sound, s)).x);
        peaks.push(r.peak);
        lafs.push(r.lafmax);
      }
      spread = { peak: [Math.min(...peaks), Math.max(...peaks)], laf: [Math.min(...lafs), Math.max(...lafs)] };
    }
    const { tone, noise } = pitches(first.ctx);
    out.push({ id: sound.id, family: sound.family, where: sound.where, repeat: sound.repeat, m, spread, tone, noise, ...edgesOf(first.ctx) });
  }
  return out;
}

/** The tune's states measured. */
export async function tuneRows(): Promise<Row[]> {
  const out: Row[] = [];
  for (const p of await tunePieces(1)) {
    const m = measure(p.x);
    const { tone, noise } = pitches(p.ctx, p.from, p.to);
    out.push({ id: p.id, family: "tune", where: p.where, repeat: p.repeat, m, spread: null, tone, noise, ...edgesOf(p.ctx, p.from, p.to) });
  }
  return out;
}

// --- The runs: what sounded when, and the loudest moments ------------------------------------------------------------------

/** A run's record played into the real synth: each sound asked for at its step's time. Which call made which voice is kept. */
export async function replay(log: { calls: Call[] }, seed: number, from = 0, to = Infinity, into?: Synth) {
  const s = into ?? (await synth(seed));
  const { play, owner } = player(s);
  log.calls.forEach((c, i) => {
    const t = c.n / 60;
    if (t < from || t > to) return;
    play(c, i);
  });
  return { ctx: s.ctx, owner };
}

/** A run's calls played into a synth one at a time, each at its step's time; which call made which voice kept. */
export function player(s: Synth) {
  const owner = new Map<Node, number>();
  // The encore's tune goes through a layer of the music bus, as the page plays it since order 79 (`heard.ts`): so it is ducked by the
  // effects and does not duck (order 80). A synth with no bus (`--front`) plays it straight, as before.
  let tune: import("@larshansen/pixelkit/sfx").Layer | null | undefined;
  const play = (c: Call, i: number) => {
    const t = c.n / 60;
    s.ctx.currentTime = t;
    const before = new Set(master(s.ctx)?.inputs ?? []);
    if (c.kit) s.sfx.play(c.kit as never, c.note ?? 0, c.at);
    else if (c.voice) s.sfx.voice(VOICES[c.voice] as Voice[], false, c.at);
    else if (c.parts && c.by === "tune" && s.sfx.bus && (tune ??= s.sfx.bus.layer(1))) tune.play(c.parts, t);
    else if (c.parts) s.sfx.voice(c.parts, false, c.at);
    for (const v of master(s.ctx)?.inputs ?? []) if (!before.has(v)) owner.set(v, i);
  };
  return { play, owner };
}

/**
 * A run's calls and the score as the page plays them (order 93): frame by frame, the step's sounds and then the score, so the kit's
 * cap sees the music and the effects together (played one after the other, the effects found none of the music's sources live: they
 * had ended on the clock of the first pass, and the cap could not take from them or count them).
 */
export async function playedWith(s: Synth, id: string, log: Log, from: number, end: number) {
  const { play } = player(s);
  const at = new Map<number, [Call, number][]>();
  log.calls.forEach((c, i) => {
    const t = c.n / 60;
    if (t < from || t > end) return;
    if (!at.has(c.n)) at.set(c.n, []);
    at.get(c.n)!.push([c, i]);
  });
  await heardInto(s, id, log, end, log.seed, (n) => {
    for (const [c, i] of at.get(n) ?? []) play(c, i);
    at.delete(n);
  });
  // A call on the very last step (the frame loop stops short of `end`): after the score's end, as before.
  for (const [n, cs] of [...at].sort((a, b) => a[0] - b[0])) for (const [c, i] of cs) (void n, play(c, i));
}
const master = masterOf;

/** A call's name, for the tables. */
export const callName = (c: Call) => (c.kit ? `kit ${c.kit}${c.note !== undefined && ["coin", "bell", "pickup"].includes(c.kit) ? ` ${c.note}` : ""}` : c.voice ? `page ${c.voice}` : `tune`);

export interface Moment {
  level: string;
  seed: number;
  k: number;
  /** Seconds into the run. */
  at: number;
  peak: number;
  /** What sounds at that sample: each call's name and its share of the sample there. */
  parts: { name: string; at: number; value: number; peak: number }[];
  /** The sum of the peaks of everything sounding then, each alone: no phase can make the moment louder. */
  bound: number;
}

/** The loudest moment of a run, as rendered with its noise from `seed`. */
export async function loudest(log: Log, seed = log.seed): Promise<Moment> {
  const { ctx, owner } = await replay(log, seed);
  const x = render(ctx, 0, endOf(ctx) + 0.05);
  let at = 0;
  for (let i = 1; i < x.length; i++) if (Math.abs(x[i]) > Math.abs(x[at])) at = i;
  const parts: Moment["parts"] = [];
  const g = master(ctx)!.gain;
  const sum = new Map<number, { value: number; peak: number }>();
  for (const v of master(ctx)?.inputs ?? []) {
    const [s0, s1] = span(v);
    if (at < s0 || at >= s1) continue;
    const y = renderNode(v, s0, s1 - s0);
    const k = g.frames(s0, 1)[0];
    const i = owner.get(v)!;
    const e = sum.get(i) ?? { value: 0, peak: 0 };
    e.value += y[at - s0] * k;
    let p = 0;
    for (const q of y) p = Math.max(p, Math.abs(q));
    e.peak += p * k;
    sum.set(i, e);
  }
  for (const [i, e] of sum) parts.push({ name: callName(log.calls[i]), at: log.calls[i].n / 60, value: e.value, peak: e.peak });
  parts.sort((a, b) => Math.abs(b.value) - Math.abs(a.value));
  return { level: log.level, seed: log.seed, k: log.k, at: at / SR, peak: Math.abs(x[at]), parts, bound: parts.reduce((a, p) => a + p.peak, 0) };
}

// --- The worst cases --------------------------------------------------------------------------------------------------------

/** How long before the loudest moment a window of the record reaches back: past the longest sound (the plain notes, 1.2 s). */
const BACK = 150;

export interface Worst {
  level: string;
  /** Runs looked at. */
  runs: number;
  moment: Moment;
  /** The moment's peak with the synth's noise from seeds 1 to 8: the lowest and the highest. */
  seeds: [number, number];
  /** The record from `BACK` steps before the moment to it, steps counted from the window's start. */
  window: Call[];
  /** Seconds into the window the moment is. */
  inWindow: number;
}

/** The calls of a record from `BACK` steps before step `n` to it, counted from the window's start. */
function windowOf(calls: Call[], n: number): Call[] {
  return calls.filter((c) => c.n >= n - BACK && c.n <= n).map((c) => ({ ...c, n: c.n - (n - BACK) }));
}

/**
 * The music and the bed under a window (order 79): `ids` played so that their score time `at` falls at the window's `inWindow`, the
 * window's moment: the score's loudest sample under the effects' loudest.
 */
export interface Under {
  ids: Scored[];
  at: number;
  inWindow: number;
}
/** How far back of a window the score is played from, seconds: past the longest note that can still sound in it (a drone, 10.6 s). */
const SCORE_BACK = 12;

/**
 * The last commit to touch what makes a sound: the page's code, the kit and the maze (the tool itself aside); "unknown" where there is
 * no git checkout to ask (order 121, #384 item 5: `--table` stopped there).
 */
export function revOf(cwd: string, run: (cmd: string, cwd: string) => string): string {
  try {
    return run("git log -1 --format=%h -- ../src ../../../packages/pixelkit/src ../../../packages/maze/src", cwd).trim() || "unknown";
  } catch {
    return "unknown";
  }
}

/** The highest sample of a record's window, its noise from `seed`; `plant` makes the master eight times louder (a planted fault). */
export async function windowPeak(calls: Call[], seed: number, plant = false, under: Under | null = null, sting: StingKind | "fell" | null = null, chime: readonly Voice[] | null = null): Promise<number> {
  // With the score under it, the window is moved to where the score's moment falls (its calls `shift` steps later).
  const shift = under ? Math.max(0, Math.round((under.at - under.inWindow) * 60)) : 0;
  const s = await synth(seed);
  const first = shift / 60;
  const last = (Math.max(...calls.map((c) => c.n)) + shift) / 60;
  if (under) scoreInto(s, under.ids, Math.max(0, first - SCORE_BACK), last + 0.1, seed);
  // Order 120: a stinger on the music's bus, its first notes on the window's loudest moment (its last call).
  if (sting) {
    s.ctx.currentTime = Math.max(0, last - 0.3);
    const l = s.sfx.bus?.layer(1);
    // Order 121: the lost life's fall the same way (its music not dipped: the loud case).
    for (const n of sting === "fell" ? fellOf(100) : stingOf(sting, 100)) l?.play(n.parts, last - 0.3 + n.at);
  }
  const { ctx } = await replay({ calls: calls.map((c) => ({ ...c, n: c.n + shift })) }, seed, 0, Infinity, s);
  if (chime) (s.ctx.currentTime = last), s.sfx.voice(chime, false);
  if (plant) master(ctx)!.gain.base *= 8;
  const x = render(ctx, first, (under ? last + 1.3 : endOf(ctx)) + 0.02);
  let p = 0;
  for (const v of x) p = Math.max(p, Math.abs(v));
  return p;
}

/** A level's loudest moment over its runs, and its spread over noise seeds. */
export async function worstOf(logs: Log[]): Promise<Worst> {
  let best: { m: Moment; log: Log } | null = null;
  for (const log of logs) {
    const m = await loudest(log);
    if (!best || m.peak > best.m.peak) best = { m, log };
  }
  const { m, log } = best!;
  const step = Math.round(m.at * 60 - 0.5);
  const window = windowOf(log.calls, step);
  const peaks: number[] = [];
  for (let s = 1; s <= 8; s++) peaks.push(await windowPeak(window, s));
  return { level: m.level, runs: logs.length, moment: m, seeds: [Math.min(...peaks), Math.max(...peaks)], window, inWindow: m.at - (step - BACK) / 60 };
}

/** The encore's effects (not the tune) at their loudest together in the runs: the calls sounding then, from the first of them. */
export async function loudestEffects(logs: Log[]): Promise<{ group: Call[]; peak: number; level: string; seed: number; k: number }> {
  let best: { group: Call[]; peak: number; seed: number; k: number } | null = null;
  for (const log of logs) {
    const fx = { ...log, calls: log.calls.filter((c) => c.by !== "tune") };
    const m = await loudest(fx);
    if (best && m.peak <= best.peak) continue;
    const step = Math.round(m.at * 60 - 0.5);
    const near = fx.calls.filter((c) => c.n >= step - BACK && c.n <= step);
    // Only those sounding at the moment: what `loudest` named.
    const names = new Set(m.parts.map((p) => `${p.name}@${p.at.toFixed(4)}`));
    const group = near.filter((c) => names.has(`${callName(c)}@${(c.n / 60).toFixed(4)}`));
    const first = Math.min(...group.map((c) => c.n));
    best = { group: group.map((c) => ({ ...c, n: c.n - first })), peak: m.peak, seed: log.seed, k: log.k };
  }
  return { ...best!, level: "encore" };
}

/**
 * The encore's tune with the loudest effects over it: the band (all four, the real music's audition of the whole loop, or only bar
 * `bar`) and `group` laid over it starting at every step in turn; the highest sum, and where.
 */
export async function tuneWithEffects(group: Call[], seed: number, bar: number | null = null, plant = false, bed: Scored[] = []): Promise<{ peak: number; bar: number; step: number; tune: number }> {
  const { encoreMusic, LOOP, BAR } = TUNE;
  const s = await synth(seed);
  const m = encoreMusic();
  m.audition = "band";
  const from = bar === null ? 0 : bar * BAR;
  const to = bar === null ? LOOP : (bar + 1) * BAR;
  // Since order 79 its bed under it (the lake), from the start of the loop.
  if (bed.length) scoreInto(s, bed, Math.max(0, from / 60 - SCORE_BACK), (to + 16) / 60 + 1.5, seed);
  // Through a layer of the bus, as the page plays it (order 80: so its notes do not duck the lake under it); straight where none.
  const lay = s.sfx.bus?.layer(1) ?? null;
  const sound = lay ? { muted: false, voice: (parts: Voice[]) => lay.play(parts, s.ctx.currentTime) } : s.sfx;
  for (let step = 0; step < to + 16; step++) {
    s.ctx.currentTime = step / 60;
    m(sound, null, step);
  }
  if (plant) master(s.ctx)!.gain.base *= 8;
  // Since order 78 the two meet at the limiter: summed before it (`unlimited`), at every step; the worst steps then through it, whole.
  const band = unlimited(s.ctx, from / 60, to / 60 + 1.5);
  const fx = await replay({ calls: group }, seed);
  if (plant) master(fx.ctx)!.gain.base *= 8;
  const y = unlimited(fx.ctx, 0, endOf(fx.ctx) + 0.02);
  const lim = limiterOf(s.ctx);
  let tune = 0;
  for (const v of lim ? compress(band, lim) : band) tune = Math.max(tune, Math.abs(v));
  const per = SR / 60;
  const sums: { o: number; p: number }[] = [];
  for (let o = 0; o < to - from; o++) {
    const a = Math.round(o * per);
    let p = 0;
    for (let i = 0; i < y.length && a + i < band.length; i++) p = Math.max(p, Math.abs(band[a + i] + y[i]));
    sums.push({ o, p });
  }
  let best = { peak: 0, bar: 0, step: 0, tune };
  // Without a limiter the sum is the answer; with one, the eight loudest sums before it, each through it from the band's start.
  for (const { o, p } of lim ? sums.sort((a, b) => b.p - a.p).slice(0, 8) : sums) {
    let q = p;
    if (lim) {
      const a = Math.round(o * per);
      const x = Float32Array.from(band);
      for (let i = 0; i < y.length && a + i < x.length; i++) x[a + i] += y[i];
      q = 0;
      for (const v of compress(x, lim)) q = Math.max(q, Math.abs(v));
    }
    if (q > best.peak) best = { peak: q, bar: Math.floor((from + o) / BAR), step: from + o, tune };
  }
  return best;
}

/** The limiter at a context's destination, if the synth made one (order 78). */
const limiterOf = (ctx: Ctx) => (ctx.destination.inputs[0] instanceof Comp ? (ctx.destination.inputs[0] as Comp) : null);
/** What reaches the limiter (or the speaker, where there is none), summed: the master's voices, before the limiter. */
function unlimited(ctx: Ctx, from: number, to: number): Float32Array {
  const lim = limiterOf(ctx);
  return render(lim ? ({ destination: { inputs: lim.inputs } } as unknown as Ctx) : ctx, from, to);
}

/** What `--check` and the test hold: the worst cases found, written down by `--table`. */
export interface WorstFile {
  /** Written by, from what. */
  note: string;
  levels: { level: string; window: Call[]; peak: number; inWindow?: number }[];
  encore: { group: Call[]; bar: number; peak: number; effects?: number; tune?: number; seed?: number; k?: number };
  /** Since order 79: where each level's score (its piece and bed, `ids` joined by +) is loudest, seconds into it (`--score --align`). */
  score?: Record<string, number>;
}
export const WORST_FILE = `${HERE}/hear/worst.json`;

/** Every worst case rendered again from the real code, on noise seeds 1 to 4: the highest of each. */
export async function check(file: WorstFile, plant = false, seeds = [1, 2, 3, 4]): Promise<{ name: string; peak: number }[]> {
  const out: { name: string; peak: number }[] = [];
  for (const l of file.levels) {
    // Since order 79 the level's music and bed under it, their loudest moment under the window's (where `--score --align` found it).
    const ids = await scoreOf(l.level);
    const at = file.score?.[ids.join("+")];
    const under = at !== undefined && ids.length ? { ids, at, inWindow: l.inWindow ?? BACK / 60 } : null;
    let p = 0;
    for (const s of seeds) p = Math.max(p, await windowPeak(l.window, s, plant, under));
    out.push({ name: under ? `${l.level}, over ${ids.join(" and ")}` : l.level, peak: p });
  }
  // Order 120: each stinger laid over the loudest of the levels' moments, its music and bed under it.
  const top = file.levels.map((l, i) => ({ l, peak: out[i].peak })).sort((a, b) => b.peak - a.peak)[0]?.l;
  if (top && file.score)
    for (const k of Object.keys(STINGS) as StingKind[]) {
      const ids = await scoreOf(top.level);
      const at = file.score[ids.join("+")];
      const under = at !== undefined ? { ids, at, inWindow: top.inWindow ?? BACK / 60 } : null;
      let q = 0;
      for (const sd of seeds) q = Math.max(q, await windowPeak(top.window, sd, plant, under, k));
      out.push({ name: `the ${k} stinger over ${top.level}'s loudest moment, over ${ids.join(" and ")}`, peak: q });
    }
  // Order 121: the lost life's fall over the same moment, the music under it not dipped (louder than the page plays it).
  if (top && file.score) {
    const ids = await scoreOf(top.level);
    const at = file.score[ids.join("+")];
    const under = at !== undefined ? { ids, at, inWindow: top.inWindow ?? BACK / 60 } : null;
    let q = 0;
    for (const sd of seeds) q = Math.max(q, await windowPeak(top.window, sd, plant, under, "fell"));
    out.push({ name: `the lost life's fall over ${top.level}'s loudest moment, over ${ids.join(" and ")}`, peak: q });
  }
  // Order 134: what he plays with, each instrument's loudest note (rung, its highest) in the same step as the loudest of all moments; on
  // one seed (the suite's) only the one with the highest peak, the cowbell.
  if (top && file.score) {
    const ids = await scoreOf(top.level);
    const at = file.score[ids.join("+")];
    const under = at !== undefined ? { ids, at, inWindow: top.inWindow ?? BACK / 60 } : null;
    let q = 0;
    for (const notes of seeds.length > 1 ? Object.values(CHIMES) : [CHIMES.cowbell]) for (const sd of seeds.slice(0, 2)) q = Math.max(q, await windowPeak(top.window, sd, plant, under, null, notes.A5.rung));
    out.push({ name: `what he plays with, over ${top.level}'s loudest moment, over ${ids.join(" and ")}`, peak: q });
  }
  let p = 0;
  const bed = file.score ? await scoreOf("encore") : [];
  for (const s of seeds) p = Math.max(p, (await tuneWithEffects(file.encore.group, s, file.encore.bar, plant, bed)).peak);
  out.push({ name: `the encore's tune with its loudest effects over it${bed.length ? `, over ${bed.join(" and ")}` : ""}`, peak: p });
  return out;
}

// --- Files to listen to -----------------------------------------------------------------------------------------------------

/** A 16-bit mono WAV at 44.1 kHz of `x` (clipped at 1.0, as a converter would). */
export function wav(x: Float32Array): Uint8Array {
  const bytes = new Uint8Array(44 + x.length * 2);
  const dv = new DataView(bytes.buffer);
  const str = (at: number, s: string) => [...s].forEach((ch, i) => dv.setUint8(at + i, ch.charCodeAt(0)));
  str(0, "RIFF");
  dv.setUint32(4, 36 + x.length * 2, true);
  str(8, "WAVE");
  str(12, "fmt ");
  dv.setUint32(16, 16, true);
  dv.setUint16(20, 1, true);
  dv.setUint16(22, 1, true);
  dv.setUint32(24, SR, true);
  dv.setUint32(28, SR * 2, true);
  dv.setUint16(32, 2, true);
  dv.setUint16(34, 16, true);
  str(36, "data");
  dv.setUint32(40, x.length * 2, true);
  for (let i = 0; i < x.length; i++) dv.setInt16(44 + i * 2, Math.round(Math.max(-1, Math.min(1, x[i])) * 32767), true);
  return bytes;
}

/**
 * The order he meets them in: the first sounds of each level in the sloppy runs (seeds 201 to 210, in play order), with the map's,
 * Game over, the mound's and the bracteate's (which the runs do not reach) where he meets them. A sound not named here comes last,
 * before the tune; the two kit sounds no page asks for (`hurt`, `splash`) are not in it.
 */
export const TOUR = [
  // The line map, into Langkaia: his steps, a jump, the door, his helmet landing.
  "page press", "page move", "kit step", "kit jump", "page effort1", "page effort2", "page effort3", "kit door", "kit land",
  // Langkaia.
  "kit coin 0", "kit coin 7", "page land", "page stomp", "page unglam", "kit bench", "page heart", "kit flag", "page tick", "page hurt", "page grunt1", "page grunt2", "page grunt3", "page splash", "page thud", "page oof1", "page oof2", "page oof3", "page arrive", "page leave", "kit life", "kit pickup 0", "kit hurra", "kit clear",
  // Back on the map: the stone in its slot, the next station open.
  "page stone", "page open",
  // Akershus, Rådhuset, Slottet, Holmenkollen, Akerselva.
  "kit cannon", "kit bell 0", "kit bell 4", "page rattle", "page crumble", "kit stomp", "page throw", "page neon", "page pole", "page gift", "kit dash",
  // Nordmarka's troll, Stortinget, Game over.
  "page pit", "page headliner", "kit gate", "page growl", "page bossHit", "kit fanfare", "page lifeLost", "page sigh1", "page sigh2", "kit over",
  // Ekeberg's sheep, Gamle Oslo's plough, line 1 lifted, line 2 open.
  "kit bleat", "page rev", "page dud", "page lifted", "page rise", "kit pickup 9",
  // Line 2: Bygdøy's shield, Vigelandsparken's statues, Østensjøvannet's swans and pads, Gamlebyen's serpent.
  "page block", "page wake", "page freeze", "page hiss", "page honk", "page glug", "page rear",
  // The mound, and what it gives.
  "kit curse", "kit hiss", "kit stone", "kit teleport", "page feather", "kit gold",
  // The encore's stings.
  "page blipLoki1", "page blipLoki2", "page stab", "page snap", "page piece", "page houselights",
  // The blips of those with no line of their own in play yet (order 107).
  "page blipHero1", "page blipHero2", "page blipRaven1", "page blipRaven2", "page blipTroll1", "page blipTroll2", "page blipPlough1", "page blipPlough2", "page blipSerpent1", "page blipSerpent2"
];

/** Writes each sound and each state of the tune as a WAV, `tour.wav` and `tour.txt` (what plays when). */
export async function writeWavs(dir: string) {
  const { mkdirSync } = await import("node:fs");
  mkdirSync(dir, { recursive: true });
  const name = (id: string) => `${id.replace(/\s+/g, "-")}.wav`;
  const made = new Map<string, Float32Array>();
  for (const s of catalogue()) {
    const { x } = await one(s, 1);
    made.set(s.id, x);
    await Bun.write(`${dir}/${name(s.id)}`, wav(x));
  }
  const tune = await tunePieces(1);
  for (const p of tune) await Bun.write(`${dir}/${name(p.id)}`, wav(p.x));
  const quiet = new Float32Array(SR);
  const order = [...TOUR.filter((id) => made.has(id)), ...[...made.keys()].filter((id) => !TOUR.includes(id) && !["kit hurt", "kit splash"].includes(id))];
  const parts: Float32Array[] = [];
  const lines: string[] = [];
  let t = 0;
  const add = (id: string, x: Float32Array) => {
    lines.push(`${String(Math.floor(t / 60)).padStart(2, "0")}:${(t % 60).toFixed(1).padStart(4, "0")}  ${id}`);
    parts.push(x, quiet);
    t += x.length / SR + 1;
  };
  for (const id of order) add(id, made.get(id)!);
  for (const p of tune.filter((p) => p.id.startsWith("tune "))) add(p.id, p.x);
  const all = new Float32Array(parts.reduce((n, p) => n + p.length, 0));
  let at = 0;
  for (const p of parts) all.set(p, (at += p.length) - p.length);
  await Bun.write(`${dir}/tour.wav`, wav(all));
  await Bun.write(`${dir}/tour.txt`, `tour.wav, ${(all.length / SR / 60).toFixed(1)} minutes: every sound in the order he meets them, a second apart, the tune last.\nAt the game's own level (not raised).\n\n${lines.join("\n")}\n`);
  return { files: made.size + tune.length + 1, minutes: all.length / SR / 60 };
}

// --- Pictures ---------------------------------------------------------------------------------------------------------------

/** A sheet a family: each sound's waveform (an envelope in dB) and spectrogram, single sounds on one scale (1.2 s across). */
export async function writeSheets(dir: string) {
  const { mkdirSync } = await import("node:fs");
  mkdirSync(dir, { recursive: true });
  const W = 720;
  const ROW = 16 + 44 + 72 + 10;
  const written: string[] = [];
  for (const fam of FAMILIES) {
    const items: { id: string; x: Float32Array; note: string }[] = [];
    const note = (x: Float32Array) => {
      const m = measure(x);
      return `peak ${db(m.peak).toFixed(1)} laf ${m.lafmax.toFixed(1)}`;
    };
    if (fam === "tune") for (const p of await tunePieces(1)) items.push({ id: p.id, x: p.x, note: note(p.x) });
    else
      for (const s of catalogue().filter((s) => s.family === fam)) {
        const { x } = await one(s, 1);
        items.push({ id: s.id, x, note: note(x) });
      }
    const secs = fam === "tune" ? 32 : 1.2;
    const sheet = new Sheet(W + 20, 44 + items.length * ROW);
    sheet.text(10, 6, `${fam}: ${secs} s across. envelope in db: -90 middle, -10 edge`, [255, 220, 120]);
    sheet.text(10, 20, `(dots -70 -50 -30). spectrogram 40 hz to 20 khz, lines 250, 2000 hz`, [255, 220, 120]);
    items.forEach((it, i) => {
      const y = 44 + i * ROW;
      sheet.text(10, y, `${it.id}   ${it.note}`);
      waveform(sheet, 10, y + 14, W, 44, it.x, secs);
      spectrogram(sheet, 10, y + 60, W, 72, it.x, secs);
    });
    const file = `${dir}/sounds-${fam.replace(/\s+/g, "-")}.png`;
    await Bun.write(file, sheet.png());
    written.push(file);
  }
  return written;
}

// --- The table --------------------------------------------------------------------------------------------------------------

const f1 = (v: number) => (Number.isFinite(v) ? v.toFixed(1) : "-inf");
const hzs = (r: [number, number] | null) => (r ? (Math.round(r[0]) === Math.round(r[1]) ? `${Math.round(r[0])}` : `${Math.round(r[0])} to ${Math.round(r[1])}`) : "");

/** In how many runs each sound was asked for, and the shortest gap between two of it (steps). */
export function runStats(logs: Log[]) {
  const runs = new Map<string, number>();
  const gap = new Map<string, number>();
  for (const log of logs) {
    const last = new Map<string, number>();
    const here = new Set<string>();
    for (const c of log.calls) {
      if (c.by === "tune") continue;
      const id = c.kit ? `kit ${c.kit}` : `page ${c.voice}`;
      here.add(id);
      if (last.has(id)) gap.set(id, Math.min(gap.get(id) ?? Infinity, c.n - last.get(id)!));
      last.set(id, c.n);
    }
    for (const id of here) runs.set(id, (runs.get(id) ?? 0) + 1);
  }
  return { runs, gap, total: logs.length };
}

const median = (v: number[]) => {
  const s = [...v].sort((a, b) => a - b);
  return s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2;
};

/** Every single sound measured with naive waves against band-limited ones: the largest difference in peak and in LAFmax. */
export async function naiveDifference() {
  const { mode } = await import("./hear/audio.ts");
  let peak = { d: 0, id: "" };
  let laf = { d: 0, id: "" };
  let rms = { d: 0, id: "" };
  for (const s of catalogue()) {
    mode.naive = false;
    const a = measure((await one(s, 1)).x);
    mode.naive = true;
    const b = measure((await one(s, 1)).x);
    mode.naive = false;
    const dp = db(b.peak) - db(a.peak);
    const dl = b.lafmax - a.lafmax;
    const dr = db(b.rms) - db(a.rms);
    if (Math.abs(dp) > Math.abs(peak.d)) peak = { d: dp, id: s.id };
    if (Math.abs(dl) > Math.abs(laf.d)) laf = { d: dl, id: s.id };
    if (Math.abs(dr) > Math.abs(rms.d)) rms = { d: dr, id: s.id };
  }
  return { peak, laf, rms };
}

/** sounds.md: every sound a row, the tune's states, the families, a phone, edges, the mean, and the worst cases. */
export async function table(file: string, logsDir: string | null) {
  const single = await rows(8);
  const tune = await tuneRows();
  const logs: Log[] = [];
  if (logsDir) {
    const { readdirSync } = await import("node:fs");
    for (const f of readdirSync(logsDir).filter((f) => f.endsWith(".json")).sort()) logs.push(await Bun.file(`${logsDir}/${f}`).json());
  }
  const stats = runStats(logs);
  const worst: (WorstFile & { detail?: unknown }) | null = (await Bun.file(WORST_FILE).exists()) ? await Bun.file(WORST_FILE).json() : null;
  const naive = await naiveDifference();
  const { execSync } = await import("node:child_process");
  const rev = revOf(HERE, (cmd, cwd) => execSync(cmd, { cwd, stdio: ["ignore", "pipe", "ignore"] }).toString());
  const L: string[] = [];
  L.push("# Order 70: every sound, measured");
  L.push("");
  L.push(`Written by \`bun tools/hear.ts --table <this file> --logs <runs>\` (in \`apps/viking\`), of the sound code as at \`${rev}\`. Nobody has heard`);
  L.push("these sounds: they are worked out by arithmetic from what the code asks of Web Audio (`tools/hear/audio.ts` says what is");
  L.push("modelled and what is not). The numbers say how loud, how long, how high and where; not whether a sound is good.");
  L.push("");
  L.push("How to read it:");
  L.push("");
  L.push("- **dB**: of the sample value at the speaker, 0 dB being 1.0, where a converter clips. A full-scale sine's RMS is -3.0 dB on");
  L.push(`  this scale. Everything is after the synth's master${PAGE?.level ? ` (the viking page's level, ${PAGE.level.toFixed(3)} as heard)` : " gain (0.14)"} and, since order 78, its`);
  L.push("  limiter (`LIMIT` in the kit's synth, modelled by Chromium's kernel). A 16-bit file's smallest step is -90.3 dB.");
  L.push("- **Peak**: the largest sample. **RMS**: over its length (from its first sample to the last within 60 dB of its peak).");
  L.push("- **LAeq**: the A-weighted RMS over its length (IEC 61672's A-weighting, applied to its spectrum). **LAF**: its highest");
  L.push("  A-weighted level with the Fast time weighting (125 ms), what a sound level meter shows for a short sound. The families are");
  L.push("  compared by LAF. Both in dB(A) on the scale above.");
  L.push("- **Pitch**: the lowest to the highest fundamental of its tones (with the bleat's vibrato), Hz; **noise**: the range its");
  L.push("  noise's lowpass sweeps.");
  L.push("- **Energy**: its share under 250 Hz, 250 to 2,000 Hz, over 2,000 Hz, in per cent. **Phone**: a sound with most of its energy");
  L.push("  under 250 Hz (a phone's speaker gives almost nothing there), and how much quieter what is left above 250 Hz is.");
  L.push("- **Edge**: the largest step at a voice's start or end, against the largest step inside that voice. A click is an edge larger");
  L.push("  than every step inside and larger than a 16-bit step.");
  L.push("- **Mean**: its mean over everything rendered (what is left over DC).");
  L.push("- **Noise**: the synth fills its half second of noise with `Math.random` once a visit (not seeded); a sound with noise is");
  L.push("  measured on 8 seeds: its row is seed 1, the brackets the lowest and highest of the 8.");
  L.push(`- **Repeats**: the code's rule; then, in the sloppy player's runs (${stats.total} runs: seeds 201 to 210 at +-2 and +-4 steps, all`);
  L.push("  sixteen levels and the encore), in how many it sounded and the shortest gap between two of it, in steps of 1/60 s (0: two");
  L.push("  at once). A sound the runs never reach (the map's, the mound's, the bracteate's) says so.");
  L.push("");
  const fams: Record<string, number> = {};
  for (const fam of FAMILIES.filter((f) => f !== "tune")) fams[fam] = median(single.filter((r) => r.family === fam && r.repeat !== "never").map((r) => r.m.lafmax));
  for (const fam of FAMILIES.filter((f) => f !== "tune")) {
    L.push(`## ${fam[0].toUpperCase()}${fam.slice(1)} (the middle of the family: LAF ${f1(fams[fam])} dB(A))`);
    L.push("");
    L.push("| Sound | Where it is asked for | Repeats | Length s | Peak | RMS | LAeq | LAF | Pitch Hz | Energy % | Phone | Edge (inside) | Mean |");
    L.push("|---|---|---|---|---|---|---|---|---|---|---|---|---|");
    for (const r of single.filter((r) => r.family === fam)) {
      const base = r.id.replace(/ \d+$/, "");
      const ran = stats.total ? (stats.runs.get(base) ? `; in ${stats.runs.get(base)} of ${stats.total} runs, shortest gap ${stats.gap.get(base) ?? "-"}` : "; not in the runs") : "";
      const peak = r.spread ? `${f1(db(r.m.peak))} (${f1(db(r.spread.peak[0]))} to ${f1(db(r.spread.peak[1]))})` : f1(db(r.m.peak));
      const laf = r.spread ? `${f1(r.m.lafmax)} (${f1(r.spread.laf[0])} to ${f1(r.spread.laf[1])})` : f1(r.m.lafmax);
      const pitch = [r.tone ? hzs(r.tone) : "", r.noise ? `noise ${hzs(r.noise)}` : ""].filter(Boolean).join("; ");
      const phone = r.m.bands[0] > 0.5 ? `low: ${f1(10 * Math.log10(Math.max(1e-12, 1 - r.m.bands[0])))} dB left` : "";
      const edge = `${f1(db(r.edge.step))} (${f1(db(r.edge.inside))})${r.edge.click ? " CLICK" : ""}${r.cut ? `; cut at ${r.cut.at.toFixed(2)} s, ${f1(r.cut.under)} dB under its start` : ""}`;
      L.push(`| ${r.id} | ${r.where} | ${r.repeat}${ran} | ${r.m.length.toFixed(3)} | ${peak} | ${f1(db(r.m.rms))} | ${f1(r.m.laeq)} | ${laf} | ${pitch} | ${r.m.bands.map((b) => Math.round(b * 100)).join(" / ")} | ${phone} | ${edge} | ${r.m.mean.toExponential(1)} |`);
    }
    L.push("");
  }
  L.push("## The encore's tune, in each of its states");
  L.push("");
  L.push("From the real music (`encoreMusic`), asked once a step as the page asks it once a frame, with a pretended Loki: waking, glammed,");
  L.push("one hit, two, three and plain; then the audition's parts (`?debug&music=`), each alone. A state's length is its stretch of the");
  L.push("fight (a loop is 29.9 s); its numbers are over that stretch.");
  L.push("");
  L.push("| State | Where | Repeats | Length s | Peak | RMS | LAeq | LAF | Pitch Hz | Energy % | Phone | Edge (inside) | Mean |");
  L.push("|---|---|---|---|---|---|---|---|---|---|---|---|---|");
  for (const r of tune) {
    const pitch = [r.tone ? hzs(r.tone) : "", r.noise ? `noise ${hzs(r.noise)}` : ""].filter(Boolean).join("; ");
    const phone = r.m.bands[0] > 0.5 ? `low: ${f1(10 * Math.log10(Math.max(1e-12, 1 - r.m.bands[0])))} dB left` : "";
    const edge = `${f1(db(r.edge.step))} (${f1(db(r.edge.inside))})${r.edge.click ? " CLICK" : ""}${r.cut ? `; the crash cut at ${r.cut.at.toFixed(2)} s, ${f1(r.cut.under)} dB under its start` : ""}`;
    L.push(`| ${r.id} | ${r.where} | ${r.repeat} | ${r.m.length.toFixed(2)} | ${f1(db(r.m.peak))} | ${f1(db(r.m.rms))} | ${f1(r.m.laeq)} | ${f1(r.m.lafmax)} | ${pitch} | ${r.m.bands.map((b) => Math.round(b * 100)).join(" / ")} | ${phone} | ${edge} | ${r.m.mean.toExponential(1)} |`);
  }
  L.push("");
  L.push("## More than 12 dB from the middle of its family (by LAF; listed for Lars, not mended)");
  L.push("");
  const far = single.filter((r) => r.family !== "tune" && r.repeat !== "never" && Math.abs(r.m.lafmax - fams[r.family]) > 12);
  if (!far.length) L.push("None.");
  for (const r of far) L.push(`- ${r.id} (${r.family}): LAF ${f1(r.m.lafmax)} dB(A), ${f1(r.m.lafmax - fams[r.family])} dB from the middle (${f1(fams[r.family])})${r.spread ? `; over 8 noise seeds ${f1(r.spread.laf[0])} to ${f1(r.spread.laf[1])}` : ""}`);
  L.push("");
  L.push("## A phone's speaker: the sounds that live under 250 Hz");
  L.push("");
  for (const r of [...single, ...tune].filter((r) => r.m.bands[0] > 0.5 && r.repeat !== "never"))
    L.push(`- ${r.id}: ${Math.round(r.m.bands[0] * 100)} % of its energy under 250 Hz; above it, ${f1(10 * Math.log10(Math.max(1e-12, 1 - r.m.bands[0])))} dB under the whole${r.tone ? ` (tones ${hzs(r.tone)} Hz)` : ""}`);
  L.push("");
  L.push("## Edges, cuts and the mean");
  L.push("");
  const clicks = [...single, ...tune].filter((r) => r.edge.click);
  L.push(`- Clicks (an edge larger than every step inside its voice): ${clicks.length ? clicks.map((r) => r.id).join(", ") : "none"}.`);
  const worstEdge = [...single, ...tune].reduce((a, r) => (r.edge.step > a.edge.step ? r : a));
  L.push(`- The largest edge of any voice: ${worstEdge.id}'s ${worstEdge.edge.voice}, ${f1(db(worstEdge.edge.step))} dB against ${f1(db(worstEdge.edge.inside))} dB inside.`);
  for (const r of [...single, ...tune.slice(0, 1)].filter((r) => r.cut))
    L.push(`- Cut short: ${r.id}'s noise is asked for longer than the synth's half second of noise and ends at ${r.cut!.at.toFixed(2)} s, its gain then ${f1(r.cut!.under)} dB under its start; the step there ${f1(db(r.cut!.step))} dB against ${f1(db(r.cut!.before))} dB in the 10 ms before (the lowpass smooths it): not a click.`);
  const meanMax = [...single, ...tune].reduce((a, r) => (Math.abs(r.m.mean) > Math.abs(a.m.mean) ? r : a));
  L.push(`- The mean: the largest is ${meanMax.id}'s, ${meanMax.m.mean.toExponential(1)} (${f1(db(Math.abs(meanMax.m.mean)))} dB); nothing is left over DC that a speaker would show.`);
  L.push("");
  L.push("## Band-limited or naive waves");
  L.push("");
  L.push(`Rendered with naive waves (an ideal +-1 square, sawtooth and triangle, every harmonic folding back) instead of band-limited ones,`);
  L.push(`no single sound's peak moves by more than ${Math.abs(naive.peak.d).toFixed(2)} dB (${naive.peak.id}), its LAF by more than ${Math.abs(naive.laf.d).toFixed(2)} dB (${naive.laf.id}), its`);
  L.push(`RMS by more than ${Math.abs(naive.rms.d).toFixed(2)} dB (${naive.rms.id}). The renderer is band-limited, as the browsers are.`);
  L.push("");
  if (worst) {
    L.push("## The loudest moments");
    L.push("");
    L.push("By the game's own rules of what sounds together: the effects have no limit of voices and nothing cuts one short (every");
    L.push("call makes new nodes; nothing is stopped early); only the music's notes give way at the cap (`VOICES_CAP`, order 80), so");
    L.push("everything else asked for sums at the master. Each level's loudest sample in");
    L.push(`its runs (the run's record played into the real synth, its noise seeded by the run's seed), what sounded there, the sum of`);
    L.push("their peaks each alone (no phase can make the moment louder than that), and the moment again on noise seeds 1 to 8.");
    L.push("Over 1.0 (0 dB) is clipping; since order 78 the line is -1 dBFS, after the limiter.");
    L.push("");
    L.push("| Level | Run | At s | Peak | dB | Sum of peaks | Noise seeds 1 to 8 | What sounded (its share of the sample) |");
    L.push("|---|---|---|---|---|---|---|---|");
    const detail = (worst as unknown as { detail: Worst[] }).detail ?? [];
    for (const w of detail) {
      const what = w.moment.parts.slice(0, 6).map((p) => `${p.name} ${p.value >= 0 ? "+" : ""}${p.value.toFixed(4)}`).join(", ") + (w.moment.parts.length > 6 ? `, and ${w.moment.parts.length - 6} more` : "");
      L.push(`| ${w.level} | +-${w.moment.k}, seed ${w.moment.seed} | ${w.moment.at.toFixed(2)} | ${w.moment.peak.toFixed(4)} | ${f1(db(w.moment.peak))} | ${w.moment.bound.toFixed(4)} | ${w.seeds[0].toFixed(4)} to ${w.seeds[1].toFixed(4)} | ${what} |`);
    }
    const e = worst.encore;
    L.push("");
    L.push(`The encore's tune with the loudest effects over it: the effects' loudest moment in the encore's runs (${e.group.map(callName).join(", ")};`);
    L.push(`${(e.effects ?? 0).toFixed(4)} alone) laid over the band (all four, the real music's whole loop, ${(e.tune ?? 0).toFixed(4)} alone) at every step of the`);
    L.push(`loop: the highest sum is ${e.peak.toFixed(4)} (${f1(db(e.peak))} dB), in bar ${e.bar + 1}.`);
    L.push("");
    const top = Math.max(...detail.map((w) => Math.max(w.moment.peak, w.seeds[1])), e.peak);
    L.push(`${top < 10 ** (-1 / 20) ? "Nothing reaches -1 dBFS" : top < 1 ? "Something reaches -1 dBFS" : "Something clips"}: the loudest moment of all is ${top.toFixed(4)} (${f1(db(top))} dB), ${f1(-db(top))} dB under clipping.`);
    L.push("");
  }
  await Bun.write(file, L.join("\n"));
  return { single, tune, fams, far, worst };
}

/** The worst cases from the runs' records, written to `hear/worst.json` for `--check` and the test. */
export async function findWorst(logsDir: string) {
  const { readdirSync } = await import("node:fs");
  const files = readdirSync(logsDir).filter((f) => f.endsWith(".json")).sort();
  const byLevel = new Map<string, Log[]>();
  for (const f of files) {
    const log: Log = await Bun.file(`${logsDir}/${f}`).json();
    byLevel.set(log.level, [...(byLevel.get(log.level) ?? []), log]);
  }
  const detail: Worst[] = [];
  for (const [level, logs] of byLevel) {
    const w = await worstOf(logs);
    detail.push(w);
    console.error(`${level}: ${w.moment.peak.toFixed(4)} at ${w.moment.at.toFixed(2)} s (+-${w.moment.k}, seed ${w.moment.seed}); seeds ${w.seeds.map((v) => v.toFixed(4)).join(" to ")}`);
  }
  const fx = await loudestEffects(byLevel.get("encore") ?? []);
  const all = await tuneWithEffects(fx.group, 1);
  const out: WorstFile & { detail: Worst[] } = {
    note: "Written by `bun tools/hear.ts --worst <runs>` (order 70): each level's loudest moment in the sloppy runs (the record from 2.5 s before it to it), and the encore's loudest effects laid over the band; `--check` and `hear.test.ts` render them again from the real code.",
    levels: detail.map((w) => ({ level: w.level, window: w.window, peak: Math.max(w.moment.peak, w.seeds[1]) })),
    encore: { group: fx.group, bar: all.bar, peak: all.peak, effects: fx.peak, tune: all.tune, seed: fx.seed, k: fx.k },
    detail: detail.map(({ window: _w, ...rest }) => (void _w, rest)) as Worst[]
  };
  await Bun.write(WORST_FILE, JSON.stringify(out, null, 1) + "\n");
  return out;
}

// --- The score (order 79) ----------------------------------------------------------------------------------------------------

/**
 * How far an effect stands over the music where it falls (order 80): the effect laid over `ids` every `every` seconds of `secs` (far
 * enough apart that each duck is over before the next), rendered with the music and alone; the music as heard under it is the first
 * less the second (before the limiter, where the sum is exact). At each placing, the effect's loudest 50 ms (K-weighted) against the
 * music's in the same 50 ms: the median and the lowest tenth of those margins, and the music's own 50 ms there, against its median
 * unducked. `opts` the synth's (the page's by default: with its duck; `{ ...PAGE, duck: false }` without).
 */
export async function margins(ids: Scored[], fx: Sound, secs = 60, every = 0.6, opts: SynthOpts = PAGE): Promise<{ median: number; low: number; dip: number; band: number; bandLow: number; spk: number; spkLow: number }> {
  const s = await synth(1, opts);
  scoreInto(s, ids, 0, secs, 1);
  const f = await synth(1, opts);
  const at: number[] = [];
  for (let t = 0.5; t < secs - 0.5; t += every) {
    at.push(t);
    s.ctx.currentTime = f.ctx.currentTime = t;
    fx.make(s);
    fx.make(f);
  }
  const all = unlimited(s.ctx, 0, secs);
  const alone = unlimited(f.ctx, 0, secs);
  const music = Float32Array.from(all, (v, i) => v - alone[i]);
  const lf = shortLoudness(alone);
  const lm = shortLoudness(music);
  // The music with no effect over it, for how far the duck takes it down.
  const quiet = await synth(1, opts);
  scoreInto(quiet, ids, 0, secs, 1);
  const lq = shortLoudness(unlimited(quiet.ctx, 0, secs));
  // Order 93: and as a phone's speaker plays both (over 250 Hz: a frame drum's hit or a bass note is not there).
  const sf = shortLoudness(speaker(alone));
  const sm = shortLoudness(speaker(music));
  const spk: number[] = [];
  const out: number[] = [];
  const dips: number[] = [];
  // Order 93: and in its own band (`bandMargin`), over the same 50 ms.
  const bands: number[] = [];
  const blk = Math.round(0.05 * SR);
  for (const t of at) {
    const a = Math.round(t * 100);
    let b = a;
    for (let i = a; i < a + 30 && i < lf.length; i++) if (lf[i] > lf[b]) b = i;
    out.push(lf[b] - lm[b]);
    dips.push(lq[b] - lm[b]);
    let c = a;
    for (let i = a; i < a + 30 && i < sf.length; i++) if (sf[i] > sf[c]) c = i;
    spk.push(sf[c] - sm[c]);
    const f0 = b * Math.round(0.01 * SR);
    bands.push(bandMargin(alone.subarray(f0, f0 + blk), music.subarray(f0, f0 + blk)));
  }
  out.sort((x, y) => x - y);
  dips.sort((x, y) => x - y);
  bands.sort((x, y) => x - y);
  spk.sort((x, y) => x - y);
  return { median: out[out.length >> 1], low: out[Math.floor(out.length * 0.1)], dip: dips[dips.length >> 1], band: bands[bands.length >> 1], bandLow: bands[Math.floor(bands.length * 0.1)], spk: spk[spk.length >> 1], spkLow: spk[Math.floor(spk.length * 0.1)] };
}

/**
 * The duck's gain over a context's render (order 80): the gain between the bus and the master, if the synth made one; how much of
 * the time it is under -1 dB, how many dips, and the longest train of dips each less than half a second after the last (pumping).
 */
export function duckOf(ctx: Ctx, from: number, to: number, under = 10 ** (-1 / 20)): { down: number; dips: number; train: number } | null {
  // The duck is the gain on the bus's way to the master (since order 93 past the carve: bus, carve, duck).
  const d = busChain(ctx)?.chain.findLast((n) => n instanceof Gain) as Gain | undefined;
  if (!d) return null;
  const a = Math.floor(from * SR);
  const g = d.gain.frames(a, Math.ceil(to * SR) - a);
  let down = 0;
  let dips = 0;
  let train = 0;
  let start = -1;
  let last = -Infinity;
  let was = false;
  for (let i = 0; i < g.length; i++) {
    const is = g[i] < under;
    if (is) down++;
    if (is && !was) {
      dips++;
      if (i - last > 0.5 * SR) start = i;
      train = Math.max(train, (i - start) / SR);
    }
    if (!is && was) last = i;
    was = is;
  }
  return { down: down / g.length, dips, train };
}

/**
 * The score's files and measures: the theme's loop and line 1's (each twice round, to hear the seam), each bed's cycle twice, line 1's
 * piece over each bed for a minute; each one's peak, loudness and sources at once; how far a stomp's and a coin's peaks stand over the
 * music; with `align`, where each level's score is loudest, written into worst.json for `--check`.
 */
export async function scoreFiles(dir: string, align: boolean) {
  const { mkdirSync } = await import("node:fs");
  const { BEDS } = await import("../src/game/score/beds.ts");
  const { loopOf } = await import("../src/game/score/heard.ts");
  mkdirSync(dir, { recursive: true });
  const beds = Object.keys(BEDS) as Scored[];
  const { SOUNDS } = await import("../src/game/score/places.ts");
  type Item = { name: string; ids: Scored[]; secs: number; play?: (s: Synth) => void };
  // Order 80: line 2's piece in its moods; each boss's layer over its piece and bed, in at 4 s and beaten at 40 (its fall, then the
  // piece alone); the ending once; each place's call in turn, as near as can be, four seconds apart.
  const FIGHT_AT = { troll: ["line1-snow", "forest"], plough: ["line1-snow", "snow"], serpent: ["line2-night", "street"] } as const;
  const kinds = Object.keys(SOUNDS) as (keyof typeof SOUNDS)[];
  const items: Item[] = [
    { name: "theme", ids: ["theme"], secs: 2 * loopOf("theme").loop },
    { name: "line1", ids: ["line1"], secs: 2 * loopOf("line1").loop },
    // Order 120: line 1's other moods by place.
    { name: "line1-city", ids: ["line1-city"], secs: 2 * loopOf("line1").loop },
    { name: "line1-snow", ids: ["line1-snow"], secs: 2 * loopOf("line1").loop },
    { name: "line1-river", ids: ["line1-river"], secs: 2 * loopOf("line1").loop },
    { name: "line2", ids: ["line2"], secs: 2 * loopOf("line2").loop },
    { name: "line2-run", ids: ["line2-run"], secs: 2 * loopOf("line2").loop },
    { name: "line2-night", ids: ["line2-night"], secs: 2 * loopOf("line2").loop },
    ...(Object.keys(FIGHT_AT) as (keyof typeof FIGHT_AT)[]).map((k) => ({ name: `fight-${k}`, ids: [] as Scored[], secs: 60, play: (s: Synth) => fightInto(s, FIGHT_AT[k][0], FIGHT_AT[k][1], k, 4, 40, 60, 1) })),
    { name: "ending", ids: ["ending"], secs: loopOf("ending").loop },
    {
      name: "places",
      ids: [],
      secs: 4 * kinds.length,
      play: (s: Synth) => kinds.forEach((k, i) => ((s.ctx.currentTime = 4 * i), s.sfx.bus!.layer(1)!.play(SOUNDS[k].make(0.5), 4 * i + 0.05, 0)))
    },
    ...beds.map((b) => ({ name: `bed-${b}`, ids: [b], secs: 2 * loopOf(b).loop })),
    ...beds.map((b) => ({ name: `line1-over-${b}`, ids: ["line1", b] as Scored[], secs: 60 }))
  ];
  const fx = Object.fromEntries(await Promise.all(["page stomp", "kit coin 0"].map(async (id) => [id, (await one(catalogue().find((c) => c.id === id)!, 1)).x] as const)));
  const peakOf = (x: Float32Array) => x.reduce((p, v) => Math.max(p, Math.abs(v)), 0);
  const lines: string[] = [];
  const only = process.env.SCORE_ONLY?.split(",");
  for (const it of items.filter((i) => !only || only.includes(i.name))) {
    const s = await synth(1);
    if (it.play) it.play(s);
    else scoreInto(s, it.ids, 0, it.secs, 1);
    const x = render(s.ctx, 0, it.secs);
    const l = loudness(x);
    const p = peakOf(x);
    const most = voicesAtOnce(s.ctx, 0, it.secs).most;
    await Bun.write(`${dir}/${it.name}.wav`, wav(x));
    lines.push(`${it.name}: ${it.secs.toFixed(1)} s; integrated ${l.integrated.toFixed(1)} LUFS, momentary at most ${l.momentary.toFixed(1)}; peak ${db(p).toFixed(1)} dBFS; at most ${most} sources at once`);
    console.log(lines.at(-1));
  }
  // The effects over the music: a stomp's and a coin's peak alone, against the peak of line 1's piece over the harbour (Langkaia's)
  // in the 150 ms an effect sounds loudest in, wherever it falls (every 50 ms of a minute): at the median, and where the music is
  // loudest (its highest tenth, and its very peak).
  {
    const s = await synth(1);
    scoreInto(s, ["line1", "harbour"], 0, 60, 1);
    const x = render(s.ctx, 0, 60);
    const w = Math.round(0.15 * SR);
    const near: number[] = [];
    for (let a = 0; a + w < x.length; a += Math.round(0.05 * SR)) near.push(peakOf(x.subarray(a, a + w)));
    near.sort((a, b) => a - b);
    const med = near[near.length >> 1];
    const p90 = near[Math.floor(near.length * 0.9)];
    const top = near[near.length - 1];
    lines.push(`line 1's piece over the harbour, its peak in 150 ms: median ${db(med).toFixed(1)} dBFS, highest tenth ${db(p90).toFixed(1)}, highest ${db(top).toFixed(1)}`);
    for (const [id, fxx] of Object.entries(fx)) {
      const e = db(peakOf(fxx));
      lines.push(`${id}: peak ${e.toFixed(1)} dBFS: ${(e - db(med)).toFixed(1)} dB over the music around it at the median, ${(e - db(p90)).toFixed(1)} at its highest tenth, ${(e - db(top)).toFixed(1)} at its very peak`);
    }
    // And by loudness while it sounds (K-weighted, 50 ms): the effect's loudest 50 ms against the music's 50 ms blocks.
    const m50 = shortLoudness(x).sort((a, b) => a - b);
    const mMed = m50[m50.length >> 1];
    const m90 = m50[Math.floor(m50.length * 0.9)];
    lines.push(`line 1's piece over the harbour, its loudness in 50 ms: median ${mMed.toFixed(1)} LUFS, highest tenth ${m90.toFixed(1)}, highest ${m50.at(-1)!.toFixed(1)}`);
    for (const [id, fxx] of Object.entries(fx)) {
      const e = Math.max(...shortLoudness(fxx));
      lines.push(`${id}: loudest 50 ms ${e.toFixed(1)} LUFS: ${(e - mMed).toFixed(1)} LU over the music at the median, ${(e - m90).toFixed(1)} at its highest tenth`);
    }
    console.log(lines.slice(-6).join("\n"));
  }
  // Order 80: margins by loudness where each sound falls (`margins`): a stomp and a coin over Langkaia's music, ducked as the page
  // ducks; each boss's own sound over its piece, its layer and its bed (the loud case: the layer throughout).
  if (!process.env.SCORE_ONLY) {
    const page = (id: string) => catalogue().find((c) => c.id === id)!;
    const cases: [string, string, Scored[]][] = [
      ["page stomp", "Langkaia", ["line1", "harbour"]],
      ["kit coin 0", "Langkaia", ["line1", "harbour"]],
      ["page stomp", "Bygdøy", ["line2", "park"]],
      ["page growl", "the troll's fight", ["line1", "line1+troll", "forest"]],
      ["page rev", "the plough's fight", ["line1", "line1+plough", "snow"]],
      ["page rear", "the serpent's fight", ["line2-night", "line2+serpent", "street"]],
      ["page hiss", "the serpent's fight", ["line2-night", "line2+serpent", "street"]]
    ];
    for (const [id, where, ids] of cases) {
      if (!page(id)) continue;
      const m = await margins(ids, page(id), 30, 1);
      lines.push(`${id} over ${where} (${ids.join(", ")}): ${m.median.toFixed(1)} LU at the median, ${m.low.toFixed(1)} at the lowest tenth; the music ducked ${m.dip.toFixed(1)} LU under it`);
      console.log(lines.at(-1));
    }
  }
  await Bun.write(`${dir}/measures.txt`, `${lines.join("\n")}\n`);
  if (!align) return;
  // Where each level's score is loudest before the limiter (seed 1, over one loop of its piece): `--check` lays its window there.
  const file: WorstFile = await Bun.file(WORST_FILE).json();
  const score: Record<string, number> = {};
  for (const l of [...file.levels.map((l) => l.level)]) {
    const ids = await scoreOf(l);
    const key = ids.join("+");
    if (!ids.length || key in score) continue;
    const secs = ids.some((i) => i.startsWith("line1")) ? loopOf("line1").loop : ids.some((i) => i.startsWith("line2")) ? loopOf("line2").loop : 60;
    const s = await synth(1);
    scoreInto(s, ids, 0, secs, 1);
    const x = unlimited(s.ctx, 0, secs);
    let at = 0;
    for (let i = 1; i < x.length; i++) if (Math.abs(x[i]) > Math.abs(x[at])) at = i;
    score[key] = Math.round((at / SR) * 1000) / 1000;
    console.log(`${key}: loudest at ${score[key]} s (${db(Math.abs(x[at])).toFixed(1)} dBFS before the limiter)`);
  }
  file.score = score;
  await Bun.write(WORST_FILE, `${JSON.stringify(file, null, 1)}\n`);
}

// --- The command line -------------------------------------------------------------------------------------------------------

if (import.meta.main) {
  const args = process.argv.slice(2);
  const arg = (name: string) => {
    const i = args.indexOf(name);
    return i >= 0 ? args[i + 1] : null;
  };
  const kv = Object.fromEntries(args.filter((a) => a.includes("=")).map((a) => a.split("=") as [string, string]));
  if (arg("--wav")) {
    const r = await writeWavs(arg("--wav")!);
    console.log(`${r.files} files in ${arg("--wav")}; tour.wav ${r.minutes.toFixed(1)} minutes`);
  } else if (arg("--shots")) {
    for (const f of await writeSheets(arg("--shots")!)) console.log(f);
  } else if (arg("--runs")) {
    const { sloppyLog } = await import("./hear/runs.ts");
    const { ORDER } = await import(`${HERE}/../src/levels/index.ts`);
    const levels: string[] = kv.levels ? kv.levels.split(",") : [...ORDER, "encore"];
    const [a, b] = (kv.seeds ?? "201-210").split("-").map(Number);
    const ks = (kv.ks ?? "2,4").split(",").map(Number);
    const { mkdirSync } = await import("node:fs");
    mkdirSync(arg("--runs")!, { recursive: true });
    for (const id of levels)
      for (const k of ks)
        for (let s = a; s <= (b ?? a); s++) {
          const log = await sloppyLog(id, s, k);
          await Bun.write(`${arg("--runs")}/${id}-k${k}-${s}.json`, JSON.stringify(log));
          console.log(id, `+-${k}`, s, log.outcome, log.steps, "steps", log.calls.length, "sounds");
        }
  } else if (arg("--worst")) {
    await findWorst(arg("--worst")!);
    console.log(WORST_FILE);
  } else if (arg("--table")) {
    const r = await table(arg("--table")!, arg("--logs"));
    console.log(`${r.single.length} sounds, ${r.tune.length} states of the tune; ${r.far.length} more than 12 dB from their family's middle`);
  } else if (arg("--minute")) {
    // Order 78: the loudness of a minute of play (BS.1770's integrated LUFS, one channel), from the sloppy runs' records of what sounded
    // when, played into the real synth as the page makes it: each run's first `secs` seconds (or the whole run), every run of a level.
    const { readdirSync } = await import("node:fs");
    const dir = arg("--minute")!;
    const levels = (kv.levels ?? "langkaia,nordmarka,encore").split(",");
    const secs = Number(kv.secs ?? 60);
    const withScore = kv.score !== "0";
    // Order 121: `lives=1` plays each run's lives (a lost life dips the music with its fall), its dark `dark=` steps after (16).
    LIVES.on = kv.lives === "1";
    LIVES.dark = Number(kv.dark ?? 16);
    for (const id of levels) {
      const f0 = { ...FALLS };
      let fallSecs = 0;
      const rows: { turns: number; name: string; lufs: number; mom: number; peak: number; tp: number; from: number; secs: number; most: number; heardMost: number; duck: ReturnType<typeof duckOf>; deep: ReturnType<typeof duckOf>; spk: number; lim: { most: number; over1: number; over3: number }; swing: number; dry: number }[] = [];
      // The line map has no runs: its theme alone (his steps and a station's sounds are seldom there).
      const logs: { f: string; log: Log }[] =
        id === "kart"
          ? [{ f: "kart", log: { level: "kart", seed: 1, k: 0, steps: secs * 60, calls: [] } as unknown as Log }]
          : readdirSync(dir)
              .filter((f) => f.startsWith(`${id}-k`) && f.endsWith(".json"))
              .sort()
              .slice(0, Number(kv.runs ?? Infinity))
              .map((f) => ({ f, log: JSON.parse(readFileSync(`${dir}/${f}`, "utf8")) as Log }));
      for (const { f, log } of logs) {
        // Order 80: `at=fight`, the minute from a few seconds before the boss wakes (a run that never wakes it is left out).
        const woke = fightIn(log).woke;
        if (kv.at === "fight" && woke === null) continue;
        const from = kv.at === "fight" ? Math.max(0, woke! - 6) : 0;
        const end = Math.min(from + secs, log.steps / 60);
        const s = await synth(log.seed);
        // Order 120: how often the piece's top turned (down or back) in the run's minute.
        const t0 = STEMS.turns;
        if (withScore && log.track) await playedWith(s, id, log, from, end);
        else {
          if (withScore) scoreInto(s, await scoreOf(id), 0, end, log.seed);
          await replay(log, log.seed, from, end, s);
        }
        const turns = STEMS.turns - t0;
        fallSecs += end - from;
        const { ctx } = s;
        const x = render(ctx, from, end);
        const l = loudness(x);
        let peak = 0;
        for (const v of x) peak = Math.max(peak, Math.abs(v));
        // Order 93: what the limiter took (its own gain over the minute), and the music's swing as heard under the effects and as written.
        const lg = limited.gain ?? new Float32Array(0);
        let low = 1;
        let o1 = 0;
        let o3 = 0;
        for (const g of lg) {
          if (g < low) low = g;
          if (g < 10 ** (-1 / 20)) o1++;
          if (g < 10 ** (-3 / 20)) o3++;
        }
        const lim = { most: -db(low), over1: o1 / Math.max(1, lg.length), over3: o3 / Math.max(1, lg.length) };
        const bc = busChain(ctx);
        let sw = 0;
        let dry = 0;
        if (bc) {
          const a0 = Math.floor(from * SR);
          const n0 = Math.ceil(end * SR) - a0;
          const raw = renderNode(bc.bus, a0, n0);
          let heard = raw;
          for (const c of bc.chain) heard = through(c, heard, a0);
          sw = swing(Float32Array.from(heard));
          dry = swing(Float32Array.from(raw));
        }
        rows.push({ turns, name: f.replace(".json", ""), lufs: l.integrated, mom: l.momentary, peak, tp: truePeak(x), from, secs: end - from, most: voicesAtOnce(ctx, from, end).most, heardMost: voicesAtOnce(ctx, from, end, STEAL + 0.0005).most, duck: duckOf(ctx, from, end), deep: duckOf(ctx, from, end, 10 ** (-3 / 20)), spk: speakerLoudness(x), lim, swing: sw, dry });
      }
      const sorted = [...rows].sort((a, b) => a.lufs - b.lufs);
      const med = sorted[Math.floor(sorted.length / 2)];
      const lo = sorted[0];
      const hi = sorted[sorted.length - 1];
      const loudest = Math.max(...rows.map((r) => r.peak));
      const tp = Math.max(...rows.map((r) => r.tp));
      const mom = Math.max(...rows.map((r) => r.mom));
      console.log(`${id}: ${rows.length} runs, ${secs} s each: integrated ${med.lufs.toFixed(1)} LUFS (median; ${lo.lufs.toFixed(1)} to ${hi.lufs.toFixed(1)}); momentary at most ${mom.toFixed(1)} LUFS; peak at most ${db(loudest).toFixed(1)} dBFS (true peak ${db(tp).toFixed(1)}); at most ${Math.max(...rows.map((r) => r.most))} sources at once (${Math.max(...rows.map((r) => r.heardMost))} not counting a taken one's fade)`);
      // Order 93: as a phone plays it (two speakers, +3 LU), what its speaker plays (over 250 Hz), the limiter, the music's swing.
      const mid = (xs: number[]) => [...xs].sort((a, b) => a - b)[xs.length >> 1];
      const spk = mid(rows.map((r) => r.spk));
      const lims = rows.map((r) => r.lim);
      const sum = {
        level: id,
        at: kv.at ?? "start",
        runs: rows.length,
        lufs: med.lufs,
        lo: lo.lufs,
        hi: hi.lufs,
        phone: med.lufs + 3,
        speaker: spk + 3,
        momentary: mom,
        peak: db(loudest),
        truePeak: db(tp),
        most: Math.max(...rows.map((r) => r.most)),
        // Order 93: not counting a source in its last 10 ms (a taken one's fade beside the one that took it; half a millisecond more
        // for the frames' rounding of its end and the new one's start).
        mostHeard: Math.max(...rows.map((r) => r.heardMost)),
        // Order 120: the top's turns a minute, the median run's and the most.
        turns: { perMin: mid(rows.map((r) => (r.turns * 60) / r.secs)), mostPerMin: Math.max(...rows.map((r) => (r.turns * 60) / r.secs)) },
        limiter: { most: Math.max(...lims.map((m) => m.most)), over1: mid(lims.map((m) => m.over1)), over1Most: Math.max(...lims.map((m) => m.over1)), over3Most: Math.max(...lims.map((m) => m.over3)) },
        swing: { heard: mid(rows.map((r) => r.swing)), heardMost: Math.max(...rows.map((r) => r.swing)), written: mid(rows.map((r) => r.dry)), addedMost: Math.max(...rows.map((r) => r.swing - r.dry)) },
        duck3: (() => {
          const d = rows.map((r) => r.deep).filter((v): v is NonNullable<typeof v> => !!v);
          return d.length ? { down: mid(d.map((v) => v.down)), perMin: mid(d.map((v, i) => (v.dips * 60) / rows[i].secs)), mostPerMin: Math.max(...d.map((v, i) => (v.dips * 60) / rows[i].secs)), train: Math.max(...d.map((v) => v.train)) } : null;
        })()
      };
      console.log(`  the top of the piece turned ${sum.turns.perMin.toFixed(1)} times a minute (median run), at most ${sum.turns.mostPerMin.toFixed(1)}`);
      if (LIVES.on) {
        const [b, d] = [FALLS.beat - f0.beat, FALLS.dark - f0.dark];
        console.log(`  a lost life's fall (the dark ${LIVES.dark} steps after): ${b} on the piece's beat, ${d} at once at the dark, in ${(fallSecs / 60).toFixed(1)} minutes of play (${((b * 60) / fallSecs).toFixed(2)} and ${((d * 60) / fallSecs).toFixed(2)} a minute)`);
      }
      console.log(`  as a phone plays it ${sum.phone.toFixed(1)} LUFS, of which its speaker plays (over 250 Hz) ${sum.speaker.toFixed(1)}; the limiter: at most ${sum.limiter.most.toFixed(1)} dB taken, 1 dB or more ${(100 * sum.limiter.over1).toFixed(2)} % of the time (median; at most ${(100 * sum.limiter.over1Most).toFixed(2)}), 3 dB or more at most ${(100 * sum.limiter.over3Most).toFixed(2)} %; the music's swing (3 s loudness, P95 less P10) as heard ${sum.swing.heard.toFixed(1)} LU (median; at most ${sum.swing.heardMost.toFixed(1)}), as written ${sum.swing.written.toFixed(1)} (the effects add at most ${sum.swing.addedMost.toFixed(1)})`);
      if (kv.json) {
        const { appendFileSync } = await import("node:fs");
        appendFileSync(kv.json, `${JSON.stringify(sum)}\n`);
      }
      // Order 80: the duck, over the runs: the share of the time it is down, its dips a minute, its longest train (pumping).
      for (const [key, words] of [["duck", "-1"], ["deep", "-3"]] as const) {
        const ducks = rows.map((r) => r[key]).filter((d): d is NonNullable<typeof d> => !!d);
        if (!ducks.length) continue;
        const share = ducks.map((d) => d.down).sort((a, b) => a - b);
        const per = ducks.map((d, i) => (d.dips * 60) / rows[i].secs).sort((a, b) => a - b);
        console.log(`  the duck under ${words} dB: ${(100 * share[share.length >> 1]).toFixed(0)} % of the time (median; at most ${(100 * share.at(-1)!).toFixed(0)}); ${per[per.length >> 1].toFixed(0)} dips a minute (median; at most ${per.at(-1)!.toFixed(0)}); the longest train of dips each under half a second after the last ${Math.max(...ducks.map((d) => d.train)).toFixed(1)} s`);
      }
      if (kv.wav) await Bun.write(`${kv.wav}/minute-${id}${kv.at ? `-${kv.at}` : ""}.wav`, wav(await (async () => {
        const { f, log } = logs.find((l) => l.f.replace(".json", "") === med.name)!;
        void f;
        const s = await synth(log.seed);
        const end = med.from + med.secs;
        if (withScore && log.track) await playedWith(s, id, log, med.from, end);
        else {
          if (withScore) scoreInto(s, await scoreOf(id), 0, end, log.seed);
          await replay(log, log.seed, med.from, end, s);
        }
        return render(s.ctx, med.from, end);
      })()));
    }
  } else if (args.includes("--margins")) {
    // Order 93: how far the coin stands over each level's music (its piece and bed; a boss's level also with its layer), and the
    // bosses' voices and the swan's hiss over theirs, ducked as the page ducks: by loudness (50 ms, K-weighted) and in its own band,
    // at the median and the lowest tenth, each sound laid every `every` seconds of `secs` (60 and 1 unless given).
    const { ORDER } = await import(`${HERE}/../src/levels/index.ts`);
    const levels: string[] = kv.levels ? kv.levels.split(",") : [...ORDER, "encore", "kart"];
    const secs = Number(kv.secs ?? 60);
    const every = Number(kv.every ?? 1);
    const page = (id: string) => catalogue().find((c) => c.id === id)!;
    const cases: [string, string, Scored[]][] = [];
    for (const id of levels) {
      const ids = await scoreOf(id);
      const plain = ids.filter((i) => !i.includes("+"));
      if (plain.length) cases.push(["kit coin 0", id, plain]);
      if (plain.length !== ids.length) cases.push(["kit coin 0", `${id}, its boss's layer in`, ids]);
    }
    if (!kv.levels || kv.bosses) {
      cases.push(
        ["page growl", "nordmarka, the troll's fight", ["line1", "line1+troll", "forest"]],
        ["page rev", "nabolaget, the plough's fight", ["line1", "line1+plough", "snow"]],
        ["page rear", "gamlebyen, the serpent's fight", ["line2-night", "line2+serpent", "street"]],
        ["page hiss", "gamlebyen, the serpent's fight (order 80's case)", ["line2-night", "line2+serpent", "street"]],
        ["page hiss", "ostensjovannet, where the swans hiss", ["line2", "lake"]],
        ["page stomp", "langkaia", ["line1", "harbour"]],
        ["page stomp", "bygdoy", ["line2", "harbour"]]
      );
    }
    for (const [fx, where, ids] of cases) {
      const m = await margins(ids, page(fx), secs, every);
      const row = { fx, where, ids, median: m.median, low: m.low, band: m.band, bandLow: m.bandLow, dip: m.dip, spk: m.spk, spkLow: m.spkLow };
      console.log(`${fx} over ${where} (${ids.join(", ")}): ${m.median.toFixed(1)} LU at the median, ${m.low.toFixed(1)} at the lowest tenth; as a phone's speaker plays both ${m.spk.toFixed(1)} and ${m.spkLow.toFixed(1)}; in its own band ${m.band.toFixed(1)} and ${m.bandLow.toFixed(1)} dB; the music ducked ${m.dip.toFixed(1)} LU under it`);
      if (kv.json) {
        const { appendFileSync } = await import("node:fs");
        appendFileSync(kv.json, `${JSON.stringify(row)}\n`);
      }
    }
  } else if (arg("--score")) {
    await scoreFiles(arg("--score")!, args.includes("--align"));
  } else if (args.includes("--check")) {
    const file: WorstFile = await Bun.file(WORST_FILE).json();
    const res = await check(file, process.env.PLANT === "loud");
    for (const r of res) console.log(`${r.peak.toFixed(4)}  ${db(r.peak).toFixed(1)} dB  ${r.name}`);
    // Since order 78: after the limiter, none at -1 dBFS or over (a converter's true peak has a decibel's room).
    const over = res.filter((r) => r.peak >= 10 ** (-1 / 20));
    console.log(over.length ? `${over.length} at -1 dBFS or over` : "none at -1 dBFS or over");
    process.exit(over.length ? 1 : 0);
  } else {
    console.log("bun tools/hear.ts --wav <dir> | --shots <dir> | --runs <dir> [levels=a,b] [seeds=201-210] [ks=2,4] | --worst <runs> | --table <file> [--logs <runs>] | --check");
  }
}
