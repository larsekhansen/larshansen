import type { Bus, Layer, Part, Rank, Sfx } from "@larshansen/pixelkit/sfx";
import { BEDS, bedId, bedLoop, bedOf, type BedKind } from "./beds";
import { ENDING } from "./ending";
import { FIGHTS, fightOf, type FightKind } from "./fights";
import { LINE1, LINE1_MOODS, LINE1_MOOD_OF, type Line1Mood } from "./line1";
import { LINE2, LINE2_LEVELS, MOODS, MOOD_OF, type Mood } from "./line2";
import { notesOf, type Loop, type Note, type Piece } from "./notes";
import { STING, fellOf, stingOf, type StingKind } from "./stings";
import { hearPlaces, type Place, type Placing } from "./places";
import { MAP } from "./theme";

// The score as the page plays it (orders 79 and 80, ADR 0062): which music and which bed a scene has, how loud each is under a card,
// and the playing itself, on the audio clock. The page asks once a frame (`heard`, from `render` in `main.ts`), the way it asks the
// encore's tune; this file comes in a chunk of its own as the page starts, never in the first script.
//
// What plays where (the ADR has the reasons):
//   the line map            the theme (`theme.ts`), no bed
//   line 1's ten levels     line 1's piece (`line1.ts`) in the level's mood (order 120: the harbour's, the city's, the snow's, the
//                           river's), over the level's bed
//   line 2's six levels     line 2's piece (`line2.ts`, order 80) in the level's mood (the sledge's run, Gamlebyen's night, else
//                           the day's), over the level's bed
//   the three bosses        a layer over the piece (`fights.ts`, order 80): in on the next bar as the boss wakes, out on the next
//                           beat with a fall as it is beaten, down at once if it goes back to sleep (he lost a life)
//   a line complete         the ending (`ending.ts`, order 80): the theme once, resolved, from the card that says so, across the map
//                           it goes to; once for each line, ever (`ENDED` in the page's storage)
//   the encore              its own glam tune (`game/tune.ts`), unchanged, through the same bus; under it its bed
//   the maze                nothing (ADR 0007): the music and the bed go down as he goes in; coming out, the piece goes on from
//                           where it was (order 80), not from its start
//   every level             its sounds of place (`places.ts`, order 80) over the bed, on a layer that follows the bed's level
// Under a card the music goes down rather than stopping: under the card after a rune (`UNDER`), out under Game over and a broken or
// missing file (silence, the card's own notes alone); the bed goes under for the first two and out for the others; the pause holds
// everything where it is (the kit's `hold`: down over `FADE`, then the context held). A lost life dips the music for `DIP` seconds.
// A new scene starts its music from the beginning, coming up over `FADE`; the one it left goes down over `FADE`. A layer at nothing is
// not scheduled (order 80: under Game over). Muted, nothing is scheduled at all; the page hidden, everything goes down.
//
// Order 120 (ADR 0100): a level's piece plays as two stems, its floor (the drone and the pulse, `FLOOR`) and its top (the tune and what
// fills under it) on a layer of its own; the top goes down over a bar when he has stood still for `STILL` seconds and comes back over a
// bar as he moves on, or at once as a boss wakes; never sooner than a bar after it went, and never down again within `AGAIN` bars of
// coming back. Three rare good moments have a stinger (`stings.ts`) on the piece's next beat.
//
// Order 121 (A1.4-3): a lost life heard as music. The dip lands on the piece's next beat with a fall of the motif's notes (`FELL` in
// `stings.ts`), as a beaten boss's layer falls; never later than the screen's own sign of it, the beat's dark or a beat cut short
// (`lost`, set by `alive/moments.ts`): if the dark comes first, it falls then, at once.
//
// Time is the audio clock's, scheduled `AHEAD` of it, not the game's steps: the hold after a stomp or a hit (ADR 0061) stops the game,
// not the music, and stays on while it plays. (The encore's tune keeps its own clock, the level's steps; its hold rule is order 78's.)

/** How far ahead of the audio clock it schedules, seconds. */
export const AHEAD = 0.5;
/**
 * The music's level on the bus (the score's pieces and layers; not the beds, not the encore's tune). Order 79 put it 4 dB under the
 * pieces as written, so the game's sounds stood over it; since order 80 the bus ducks under the key sounds (the kit's `DUCK`), and the
 * music is at its written level (`o80/sounds.md`: a minute of play 2.3 to 2.6 LU louder, a stomp further over it than before).
 * Undo: `10 ** (-4 / 20)`, order 79's.
 */
export const MUSIC = 1;
/** The music under the card after a rune, and in a dip after a lost life. */
export const UNDER = 0.25;
/** The bed under the card after a rune or Game over. */
export const BED_UNDER = 0.5;
/** How long a lost life dips the music, seconds (since order 121 from its fall, on the piece's next beat or at the dark). */
export const DIP = 1.6;
/**
 * Order 121: how near its beat a lost life's fall is given to the audio clock, seconds: two frames at 60 a second, so a dark that comes
 * before its beat can still take it at once (it can come at most this much after a dark that comes in the last frame before its beat).
 */
export const LEAD = 0.035;
/** Order 121: the screen's own sign of a lost life has come (the beat's dark, or the beat cut short by a press): `alive/moments.ts`. */
export const lost = { dark: false };
/** Order 121: how the lost lives' falls fell since the page began, on the piece's beat or at once at the dark (`tools/hear.ts --minute`). */
export const falls = { beat: 0, dark: 0 };

/** How the score reads a boss: its rules' own words, awake and beaten. */
interface Boss {
  rules: { awake(s: never): boolean; beaten(s: never): boolean };
  state: unknown;
}
/** What the score reads of a scene: its definition's id, bed, boss's layer, places and music, its play's lives, boss and his x, and whether it is the map. */
export interface Heard {
  def: { id: string; bed?: BedKind; fight?: FightKind; places?: readonly Place[]; music?: { woke?: () => number | null }; looks?: Partial<Record<string, { rain?: string }>> };
  /** The scene's sky (order 119: its bed by the hour and the weather), as `main.ts`'s scene has it; none, the bed as written. */
  skies?: { readonly sky: { phase: string; snow: boolean } };
  play: {
    lives: number;
    troll?: { phase: string } | null;
    boss?: Boss | null;
    body?: { x: number; y?: number };
    /** Order 120 (the stingers): the bench he sits on, and when the cheese was taken. */
    sitting?: { i: number } | null;
    cheese?: { at: number | null } | null;
  };
  map: boolean;
}
/** What it reads of the page's state; `ending` (order 80): the card says line 1 (1) or line 2 (2) is complete. */
export interface Seen {
  mode: string;
  finished: boolean;
  card: string | null;
  ending?: number;
  /** Order 120: how many bracteates he has found for the first time on this page (the gold stinger's; one found before is quiet). */
  gold?: number;
}

/** What the score plays: a piece (line 2's in a mood), a boss's layer over a piece (`line1+troll`), or a bed. */
export type PieceId = "theme" | "line1" | "line1-city" | "line1-snow" | "line1-river" | "line2" | "line2-run" | "line2-night" | "ending";
export type Scored = PieceId | `${"line1" | "line2"}+${FightKind}` | BedKind | `${BedKind}@${string}`;

const PIECES: Readonly<Record<string, Piece>> = { theme: MAP, line1: LINE1, line2: LINE2, ending: ENDING };
/** The pieces and beds, as loops of notes: worked out once. */
const LOOPS = new Map<string, Loop>();
function made(id: Scored): Loop {
  if (id.split("@")[0] in BEDS) return bedLoop(bedOf(id));
  const [base, fight] = id.split("+");
  if (fight) return notesOf(fightOf(PIECES[base], fight as FightKind));
  const [name, mood] = base.split("-");
  const loop = notesOf(PIECES[name]);
  // Line 1's piece in a mood (order 120): only that mood's voices; the harbour's as `line1`.
  if (name === "line1") {
    const voices = LINE1_MOODS[(mood ?? "harbour") as Line1Mood];
    return { ...loop, id, notes: loop.notes.filter((n) => voices.includes(n.voice)) };
  }
  if (name !== "line2") return loop;
  // Line 2's piece in a mood: only that mood's voices.
  const voices = MOODS[(mood ?? "day") as Mood];
  return { ...loop, id, notes: loop.notes.filter((n) => voices.includes(n.voice)) };
}
export function loopOf(id: Scored): Loop {
  let l = LOOPS.get(id);
  if (!l) LOOPS.set(id, (l = made(id)));
  return l;
}
/** Whether a loop is music (at `MUSIC`) or a bed. */
const isPiece = (id: Scored) => !(id.split("@")[0] in BEDS);
/**
 * The bed's rank for the kit's cap (order 93, `RANK.bed` of the kit, written here so this chunk takes nothing of the kit's but its
 * types): a bed's and the places' notes give way first when the cap is full.
 */
export const BED_RANK = 0 as Rank;

/** The music a scene plays (null: none of the score's; the encore has its own): the map's theme, line 1's or line 2's piece in its mood. */
export function pieceOf(def: Heard["def"], map: boolean): PieceId | null {
  if (map) return "theme";
  if (def.music) return null;
  if (!LINE2_LEVELS.includes(def.id)) {
    const m = LINE1_MOOD_OF[def.id];
    return m ? (`line1-${m}` as PieceId) : "line1";
  }
  const mood = MOOD_OF[def.id];
  return mood ? (`line2-${mood}` as PieceId) : "line2";
}

/** How loud the music and the bed are under the page's card (1 as written). */
export function levelsUnder(card: string | null): { music: number; bed: number } {
  if (card === "clear") return { music: UNDER, bed: BED_UNDER };
  if (card === "over") return { music: 0, bed: BED_UNDER };
  if (card === "broken" || card === "failed") return { music: 0, bed: 0 };
  return { music: 1, bed: 1 };
}

/**
 * A loop being played on a layer: from `origin` on the audio clock, scheduled up to `until`; nothing at or after `stop` (a boss's
 * layer going); `once` (the ending) only its first time round.
 */
export interface Playing {
  loop: Loop;
  layer: Layer;
  origin: number;
  until: number;
  stop?: number;
  once?: boolean;
  /** Order 120: a level's piece's top stem (the tune and its fills) on a layer of its own; `layer` has the floor. */
  top?: Layer;
  /** From when the top's notes are not scheduled (it has gone down to nothing); none, they are. */
  off?: number;
}

/** Order 120 (ADR 0100): the voices of a piece's floor, the drone and the pulse; every other voice of a level's piece is its top. */
export const FLOOR: ReadonlySet<string> = new Set(["drone", "bass", "tick", "rim", "low", "deep", "edge", "drive"]);
/** Whether a loop plays as two stems: a level's piece (line 1's moods, line 2's), not the map's theme, the ending, a layer or a bed. */
export const stemmed = (id: Scored) => /^line[12](-[a-z]+)?$/.test(id);
/** Which of a playing loop's layers a note is on. */
const onto = (p: Playing, n: Note) => (p.top && !FLOOR.has(n.voice) ? p.top : p.layer);

/**
 * Starts a loop on a new layer of the bus, coming up to `level` over the fade; a bed's floors with it. `at`: from that far into the
 * loop (order 80: the piece going on after the mound; since order 93 the bed too, and what was held there goes on from its place in
 * the note, `resumed`), else from its start.
 */
export function start(bus: Bus, id: Scored, level: number, now: number, at = 0, secs?: number): Playing | null {
  const layer = bus.layer(0, isPiece(id) ? undefined : BED_RANK);
  if (!layer) return null;
  const b = isPiece(id) ? null : bedOf(id);
  if (b) for (const [type, hz, q, vol] of b.floors) layer.floor(type, hz, q, vol * b.level);
  layer.fade(isPiece(id) ? level * MUSIC : level, secs);
  const top = stemmed(id) ? bus.layer(0) : null;
  top?.fade(level * MUSIC, secs);
  // A little after now, so its first notes are not late.
  const p: Playing = { loop: loopOf(id), layer, origin: now + 0.05 - at, until: now + 0.05, ...(top ? { top } : {}) };
  if (at > 0)
    for (const n of p.loop.notes)
      for (const k of [0, 1]) {
        const parts = n.parts.map((q) => resumed(q, at - n.at + k * p.loop.loop)).filter((q): q is Part => q !== null);
        if (parts.length) onto(p, n).play(parts, p.until);
      }
  return p;
}

/** How fast a note taken up in its middle comes in, seconds (order 93): quick, under the layer's own fade up. */
export const TAKEN_UP = 0.05;
/**
 * A part as heard from `o` seconds into its note (order 93, #229), or null: not begun (`o` not past 0), struck (a tone, a hiss: what
 * is left of a struck note is its decay, and a new attack there would be a note that is not in the score), or as good as over. A held
 * note goes on from its place: its rise what is left of it (or `TAKEN_UP`), its hold and fall what are left; in its fall, from where
 * its fall is. A swell the same (in its fall, its filter opened quickly to where its sweep was and closing from there).
 */
export function resumed(q: Part, o: number): Part | null {
  if (o <= 0) return null;
  if (q[0] === "h") {
    const [, type, f, dur, vol, delay, rise, fall, cut] = q;
    if (o < delay) return ["h", type, f, dur, vol, delay - o, rise, fall, cut];
    const u = o - delay;
    const top = Math.max(rise, dur);
    if (u < top) return ["h", type, f, Math.max(dur - u, TAKEN_UP), vol, 0, Math.max(rise - u, TAKEN_UP), fall, cut];
    const left = top + fall - u;
    if (left < 2 * TAKEN_UP) return null;
    return ["h", type, f, TAKEN_UP, (vol * left) / fall, 0, TAKEN_UP, left - TAKEN_UP, cut];
  }
  if (q[0] === "s") {
    const [, f0, f1, dur, vol, delay, rise] = q;
    if (o < delay) return ["s", f0, f1, dur, vol, delay - o, rise];
    const u = o - delay;
    const up = Math.min(rise, dur / 2);
    const left = dur - u;
    if (left < 2 * TAKEN_UP) return null;
    if (u < up) return ["s", f0, f1, left, vol, 0, Math.max(up - u, TAKEN_UP)];
    // Past its top: from where it is, down to nothing at its end (the kit's swell goes up over `rise`, then down).
    return ["s", f0, f1 * (f0 / f1) ** ((u - up) / (dur - up)), left, (vol * left) / (dur - up), 0, TAKEN_UP];
  }
  return null;
}

/**
 * Plays what is due of a loop up to `now + AHEAD` (and not past its `stop`). Time it lost (a slow frame, a hidden page) is skipped,
 * never played late in a burst: it goes on from where the clock is.
 */
export function schedule(p: Playing, now: number) {
  if (p.until < now) p.until = now;
  const to = Math.min(now + AHEAD, p.stop ?? Infinity);
  if (p.until >= to) return;
  const { loop, notes } = p.loop;
  const a = p.until - p.origin;
  const b = to - p.origin;
  for (let k = Math.max(0, Math.floor(a / loop)); k * loop < b && !(p.once && k > 0); k++)
    for (const n of notes) {
      const t = k * loop + n.at;
      if (t < a || t >= b || (few && stemmed(p.loop.id as Scored) && !few.has(n.voice))) continue;
      const l = onto(p, n);
      if (l === p.layer || p.origin + t < (p.off ?? Infinity)) l.play(n.parts, p.origin + t);
    }
  p.until = to;
}

/** The time of the next bar (`beats` 4) or beat (1) of a piece playing, at least a twentieth of a second from now. */
export function nextOf(p: Playing, bpm: number, now: number, beats: number) {
  const len = (60 / bpm) * beats;
  return p.origin + Math.ceil((now + 0.05 - p.origin) / len) * len;
}

/** A boss's layer over the piece playing, in from its next bar: one loop with the piece (the same origin, length and chords). */
export function startFight(bus: Bus, piece: Playing, base: "line1" | "line2", kind: FightKind, level: number, now: number): Playing | null {
  const layer = bus.layer(0);
  if (!layer) return null;
  const bar = nextOf(piece, PIECES[base].bpm, now, 4);
  // Up as its first bar comes: nothing of it sounds before.
  layer.fade(level * MUSIC, Math.max(0.01, bar - now));
  return { loop: loopOf(`${base}+${kind}`), layer, origin: piece.origin, until: bar };
}

/**
 * The boss beaten (order 93, #228): the layer's bars go under at once, faded over a sixteenth (what was scheduled ahead with them), and
 * a layer of its own takes the end: the boss's drum struck on the blow (`sting`), then its fall on the piece's next beat; with that
 * beat within a sixteenth of the blow, the fall alone. Returns when the fall has sounded. (Until order 93 the fall went on the first
 * beat not yet scheduled: up to `AHEAD` and a beat after the blow.)
 */
export function beatFight(bus: Bus, p: Playing, bpm: number, kind: FightKind, now: number): number {
  const beat = nextOf(p, bpm, now, 1);
  const sixteenth = 15 / bpm;
  const own = bus.layer(p.layer.level);
  if (own) (p.layer.end(sixteenth), (p.layer = own));
  p.stop = 0;
  if (beat - now > sixteenth) p.layer.play(FIGHTS[kind].sting, now);
  p.layer.play(FIGHTS[kind].fall, beat);
  return beat + FALL;
}
/** How long a fall is given before its layer ends, seconds: past the longest (the serpent's sea, 2.6 s). */
export const FALL = 2.8;

/** The page's storage of the endings heard (order 80): "1", "2" or "12". */
export const ENDED = "viking.ended";
/**
 * The endings heard in this visit too (order 121, #238): where the page's storage is refused (a private window), the ending sounds once
 * a visit, not at every card that says a line is complete. Starting over loads the page again, so it begins empty there too.
 */
export const endedHere = { was: "" };
const kept = () => {
  try {
    return localStorage.getItem(ENDED) ?? "";
  } catch {
    return "";
  }
};
export const store = {
  get: () => kept() + endedHere.was,
  add: (n: number) => {
    endedHere.was += n;
    try {
      localStorage.setItem(ENDED, `${kept()}${n}`);
    } catch {
      // Not kept: it may play again on a later visit (not in this one).
    }
  }
};

// --- The page's hook ------------------------------------------------------------------------------------------------------------

let scene: Heard | null = null;
let music: Playing | null = null;
let bed: Playing | null = null;
/** Which bed is playing (order 119: `bedId`, the kind at an hour and in a weather). */
let bedIs: string | null = null;
/** How long a bed takes to turn to another hour's or weather's, seconds (order 119). */
export const TURN = 4;
/** The encore's tune's own layer, while it plays (it starts at once: its intro is its entrance). */
let tune: Layer | null = null;
/** The boss's layer, while it plays; `ends` once it is beaten (when its fall has sounded). */
let fight: { p: Playing; ends: number | null } | null = null;
/** The ending, while it plays, and when it is over. */
let ending: { p: Playing; ends: number } | null = null;
/** The places' layer and their calls. */
let places: Layer | null = null;
let placing: Placing = { next: [], ends: [] };
/** Where the level's piece was as he went into the mound (seconds into its loop), to go on from there; since order 93 its bed's too. */
let left: number | null = null;
let bedLeft: number | null = null;
let lives = 0;
let dipUntil = 0;
/** Order 121: a lost life's fall waiting for its beat (on the audio clock), and its layer while it sounds. */
let falling: number | null = null;
let fell: { layer: Layer; ends: number } | null = null;
/** Order 120, the stems: where he was when he last moved and when (on the audio clock); whether the top is down; when it last turned. */
let still = { x: 0, y: 0, since: 0 };
let thin = false;
let turned = -Infinity;
/** How long he stands still before the top goes down, seconds (order 120). */
export const STILL = 4;
/** How far he goes, in world pixels across or up and down, to have moved on. */
export const MOVED = 6;
/** Bars after the top comes back before it may go down again: at most three times down and up a minute. */
export const AGAIN = 8;
/** How often the top has turned since the page began (counted by `tools/hear.ts --minute`). */
export const stems = { turns: 0 };
/** Order 120, the stingers playing, each until its layer ends; the bench he sits on, the benches sat on in this visit, the cheese's step, the bracteates found. */
let stung: { layer: Layer; ends: number }[] = [];
/** Whether a stinger or a lost life's fall sounds now (order 134: the place does not answer his playing over one). */
export const stinging = () => stung.length > 0 || fell !== null;
let sat: number | null = null;
let benches = new Set<number>();
let cheese: number | null = null;
let gold = 0;
/** The page's sound, as last given (for the listening page). */
export let given: Sfx | null = null;
/** While the listening page plays (`?listen`), the game's own score is silent. */
export const hush = { on: false };
/** Until when the sound has fallen away for a boss coming on (order 83), on the audio clock. */
let quietUntil = 0;
/** How fast it falls away, seconds (the score's own fade, `FADE` of the kit, brings it back). */
export const FALL_AWAY = 0.12;
/**
 * Order 83 (ADR 0065): the sound falls away as a boss comes on. The music, the bed and the places go down to nothing for `secs` from now
 * (or longer, if already asked), and come back up after; the boss's layer comes in on its next bar after that, as ever. The page's moment
 * asks it again each step its entrance is held (`alive/moments.ts`), so it lasts as long as the entrance and no longer.
 */
export function hushed(secs: number) {
  const now = given?.bus?.now;
  if (now != null) quietUntil = Math.max(quietUntil, now + secs);
}

/**
 * Order 154: how many of the snow's own voices play, its ground first (the drone; its fill; its tune): null, all of them, in any piece; 0, none, and the music
 * goes down as it does for a card. What a voice has begun it plays out, and it comes in again with its next note.
 */
let few: ReadonlySet<string> | null = null;
export const voices = (n: number | null) => void (few = n === null ? null : new Set([...LINE1_MOODS.snow].reverse().slice(0, n)));

const end = (p: Playing | Layer | null | undefined) => (p ? ("layer" in p ? (p.top?.end(), p.layer) : p).end() : undefined);
function endAll(keepEnding = false) {
  end(music);
  end(bed);
  end(tune);
  end(fight?.p);
  end(places);
  for (const x of stung) x.layer.end();
  stung = [];
  end(fell?.layer);
  fell = null;
  falling = null;
  if (!keepEnding) end(ending?.p);
  music = bed = tune = places = fight = null;
  if (!keepEnding) ending = null;
}
// The page hidden (the map has no pause to hold it): everything goes down; the next frame after it is seen again brings it back.
if (typeof document !== "undefined")
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) return;
    for (const l of [music?.layer, music?.top, bed?.layer, fight?.p.layer, places, ending?.p.layer, fell?.layer, ...stung.map((x) => x.layer)]) l?.fade(0);
    end(tune);
    tune = null;
  });

/**
 * Order 93 (G73, ADR 0075): the sound is a choice of three on the pause card: everything; effects only, the music off (the score: its
 * pieces, the bosses' layers, the ending, the encore's tune, and the beds and the places' sounds, which are the music's ground and not
 * anything he does or that is done to him); and nothing, which is the site's own switch (the bar's button and M, shared with the
 * front page and the maze). The music's half is the viking page's own, kept in the browser as the switch is (`MUSIC_KEY`, "0" off).
 * `?debug&sound=all|effects|none` sets it as the card does, the music's half for that visit only (nothing is the bar's switch, kept as
 * that always is).
 */
export const MUSIC_KEY = "viking.music";
export const CHOICES = { en: ["Sound: all", "Sound: effects only", "Sound: off"], nb: ["Lyd: alt", "Lyd: bare effekter", "Lyd: av"] } as const;
/** The site's own switch as the kit keeps it (`pixelkit/mute.ts`), shared by every page. */
export const MUTED_KEY = "larshansen.muted";
/** Whether the music is off (effects only). */
export let musicOff = (() => {
  try {
    return localStorage.getItem(MUSIC_KEY) === "0";
  } catch {
    return false;
  }
})();
/** Told when the music's half changes (order 116): feel's file moves the synth's music volume with it (`render/feel.ts`). */
export const musicHook: { on: ((off: boolean) => void) | null } = { on: null };
/** The pause card's button named again (order 116), once `choice` has wired it. */
let renamed: (() => void) | null = null;
/**
 * The music's half of the choice set (order 116, ADR 0097): by the pause card's button, and by the settings card's music volume, whose
 * 0 is "effects only" (the music turned down to nothing) and whose 1 and up turn it back on. Kept unless asked not to, and the pause
 * card's button named again, so every control says the same.
 */
export function musicTo(off: boolean, keep = true) {
  musicOff = off;
  try {
    if (keep) localStorage.setItem(MUSIC_KEY, off ? "0" : "1");
  } catch {
    // storage refused: the choice lasts for this visit
  }
  musicHook.on?.(off);
  renamed?.();
}
/** The choice now, by the page's switch: 0 everything, 1 effects only, 2 nothing. */
export const choiceOf = (muted: boolean) => (muted ? 2 : musicOff ? 1 : 0);

/**
 * How long the sound is let go under the pause card when its choice or a volume is changed there, seconds (#502, ADR 0127): the music up,
 * a bar or so of it, and down again. A pause holds every sound, so until then each press was answered by silence, whatever was chosen.
 */
export const TASTE = 3;
let tasting: ReturnType<typeof setInterval> | null = null;
/** The page's last frame, to be asked again by the taste: a paused page rests, and draws no more of them. */
let last: { sfx: Sfx; s: Heard; state: Seen } | null = null;
/**
 * What was just chosen, heard (#502): a coin where the effects are what is left or what was moved, and under the pause card the score, for
 * `TASTE` seconds from the last change. Where the game goes on it sounds already. Not over the encore, whose tune is scheduled by the
 * level's own clock, which stands still.
 */
export function taste(effects = false) {
  if (tasting) clearInterval(tasting);
  tasting = null;
  if (!last) return;
  const { sfx, s, state } = last;
  const paused = state.card === "paused" && !s.def.music;
  if (sfx.muted) return void (paused && sfx.hold?.(true));
  if (paused) sfx.hold?.(false);
  if (effects) sfx.play("coin");
  if (!paused) return;
  const over = () => (clearInterval(tasting!), (tasting = null));
  let left = TASTE * 10;
  tasting = setInterval(() => {
    // Gone on: the page has let the sound go itself.
    if (state.card !== "paused") return over();
    if (--left <= 0 || (typeof document !== "undefined" && document.hidden)) return over(), void sfx.hold?.(true);
    heard(sfx, s, state);
  }, 100);
}

/**
 * The pause card's button (order 93): it names the choice and moves it on, everything to effects only to nothing and round. Nothing is
 * the bar's own switch (`mute`) pressed, so the bar, M and the card say the same. Returns what names it, for the page's card to call.
 * Since #502 a press is heard (`taste`), and the bar's switch or M turned on brings everything back, the music too: whoever has lost the
 * music without knowing how has it again in two presses of the button that shows a loudspeaker.
 */
export function choice(sfx: Pick<Sfx, "muted"> & Partial<Pick<Sfx, "toggleMute">>, button: HTMLButtonElement, mute: HTMLButtonElement, lang: "en" | "nb") {
  const named = () => (button.textContent = CHOICES[lang][choiceOf(sfx.muted)]);
  renamed = named;
  /** While the card itself presses the switch: it says the music's half too. */
  let mine = false;
  const flip = sfx.toggleMute;
  if (flip)
    sfx.toggleMute = () => {
      const off = flip.call(sfx);
      if (!off && !mine && musicOff) musicTo(false);
      return off;
    };
  const to = (c: number, keep = true) => {
    mine = true;
    if ((c === 2) !== sfx.muted) mute.click();
    mine = false;
    if (c < 2) musicTo(c === 1, keep);
    named();
  };
  button.onclick = () => (to((choiceOf(sfx.muted) + 1) % 3), taste(choiceOf(sfx.muted) === 1));
  const q = new URLSearchParams(location.search);
  const asked = q.has("debug") ? ["all", "effects", "none"].indexOf(q.get("sound") ?? "") : -1;
  if (asked >= 0) {
    // For the visit only, the switch too (order 121, #327 item 6): nothing is the bar's own switch, which the site keeps for every
    // page; its kept choice is put back as it was.
    const kept = (() => {
      try {
        return localStorage.getItem(MUTED_KEY);
      } catch {
        return null;
      }
    })();
    to(asked, false);
    try {
      if (kept === null) localStorage.removeItem(MUTED_KEY);
      else localStorage.setItem(MUTED_KEY, kept);
    } catch {
      // storage refused: nothing was kept either
    }
  }
  named();
  return named;
}
/** The encore's tune's sound with the music off: silent, its words still said. */
const NO_TUNE = { muted: true, voice: () => undefined };

/** The encore's tune's sound: through its own layer of the bus. */
const tuneSound = {
  get muted() {
    return given?.muted ?? true;
  },
  voice(parts: Parameters<Sfx["voice"]>[0]) {
    const bus = given?.bus;
    if (!bus || bus.now === null) return;
    tune ??= bus.layer(1);
    tune?.play(parts, bus.now);
  }
};

/** A boss in its fight (awake, not beaten), and beaten for good: the troll's phases, or the boss's own rules. */
export const awake = (p: Heard["play"]) => (p.troll ? p.troll.phase !== "asleep" && p.troll.phase !== "stone" : !!p.boss && p.boss.rules.awake(p.boss.state as never) && !p.boss.rules.beaten(p.boss.state as never));
export const beaten = (p: Heard["play"]) => (p.troll ? p.troll.phase === "stone" : !!p.boss && p.boss.rules.beaten(p.boss.state as never));

/**
 * Once a frame (orders 79 and 80): the page's sound, its scene and its state. Plays the scene's music, its boss's layer, its bed and
 * its places as they should be now, and the ending where a line is complete; returns the sound the level's own music (the encore's
 * tune) is to be given while it plays.
 */
export function heard(sfx: Sfx, s: Heard, state: Seen): Pick<Sfx, "voice" | "muted"> {
  given = sfx;
  last = { sfx, s, state };
  const bus = sfx.bus;
  const now = bus?.now ?? null;
  if (!bus || now === null) return sfx;
  if (sfx.muted || hush.on || musicOff) {
    endAll();
    return musicOff && !hush.on ? NO_TUNE : sfx;
  }
  if (s !== scene) {
    // The ending goes on to the map its card goes to; into a level, it goes too.
    endAll(s.map);
    scene = s;
    lives = s.play.lives;
    dipUntil = 0;
    quietUntil = 0;
    left = bedLeft = null;
    placing = { next: [], ends: [] };
    const b = s.play.body;
    still = { x: b?.x ?? 0, y: b?.y ?? 0, since: now };
    thin = false;
    turned = -Infinity;
    sat = s.play.sitting?.i ?? null;
    benches = new Set(sat === null ? [] : [sat]);
    cheese = s.play.cheese?.at ?? null;
    gold = state.gold ?? 0;
  }
  const away = state.mode === "away";
  const playing = state.mode === "play" && !state.finished;
  // The duck: not where the scene's music is its own fight (the encore's band, mixed under its effects by order 55; ducked under each
  // of Loki's blows it pumped: 41 dips of 3 dB a minute).
  bus.ducks = !s.def.music;
  const died = s.play.lives < lives;
  lives = s.play.lives;
  // The ending: where the card says a line is complete, once for that line, ever.
  if (state.card === "clear" && state.ending && !ending && !store.get().includes(String(state.ending))) {
    const p = start(bus, "ending", 1, now + 0.3);
    if (p) {
      p.once = true;
      ending = { p, ends: p.origin + p.loop.loop };
      store.add(state.ending);
    }
  }
  if (ending) {
    schedule(ending.p, now);
    if (now >= ending.ends) (end(ending.p), (ending = null));
  }
  const under = levelsUnder(state.card);
  // While the ending plays, the scene's music is out (the level's under the card, the map's theme until it is over).
  const quiet = now < quietUntil;
  const piece = pieceOf(s.def, s.map);
  const bpm = piece ? PIECES[piece.split("-")[0]].bpm : 100;
  const bar = 240 / bpm;
  // Order 121, a lost life: its fall waits for the piece's next beat, or the screen's dark if that comes first; the dip comes with it.
  if (died && music) falling = nextOf(music, bpm, now, 1);
  const at = falling === null || !music ? null : lost.dark ? now : falling <= now + LEAD ? falling : null;
  /** How fast the music goes under for a fall given now: to its beat, and over a sixteenth from there. */
  let dip: number | undefined;
  if (at !== null) {
    (lost.dark ? falls.dark++ : falls.beat++), (falling = null), (dipUntil = at + DIP), (dip = at - now + 15 / bpm);
    // On a layer of its own at the music's level (the music's volume, the duck and the cap as the piece's), as a stinger's.
    end(fell?.layer);
    const l = under.music > 0 && !away && !quiet ? bus.layer(under.music * MUSIC) : null;
    if (l) for (const n of fellOf(bpm)) l.play(n.parts, at + n.at);
    fell = l ? { layer: l, ends: at + STING } : null;
  }
  if (falling === null || !music) (falling = null), (lost.dark = false);
  const want = { music: away || ending || quiet || few?.size === 0 ? 0 : now < dipUntil ? Math.min(UNDER, under.music) : under.music, bed: away || quiet ? 0 : under.bed };
  /** How fast the layers go where they should: the score's own fade, or quickly as the sound falls away for a boss (order 83). */
  const fade = quiet ? FALL_AWAY : undefined;
  // The music: started where it should sound and is not, faded where it should change, ended where it should go. Into the mound it
  // ends, and where it was is kept: coming out, it goes on from there.
  if (piece && away && music) left = (now - music.origin) % music.loop.loop;
  if (!piece || (away && music)) (end(music), (music = null));
  else if (!music && want.music > 0) (music = start(bus, piece, want.music, now, left ?? 0)), (left = null), (thin = false);
  else music?.layer.fade(want.music * MUSIC, dip ?? fade);
  // The fall's own layer follows a card, the mound and a boss coming on, as the music does (not the dip: it is the dip's).
  if (fell && now >= fell.ends) (end(fell.layer), (fell = null));
  else fell?.layer.fade(away || ending || quiet ? 0 : under.music * MUSIC, fade);
  // Order 120, the stems: the top down over a bar once he has stood still, back over a bar as he moves on or a boss wakes.
  if (music?.top) {
    const b = s.play.body;
    if (b && (Math.abs(b.x - still.x) > MOVED || Math.abs((b.y ?? 0) - still.y) > MOVED)) still = { x: b.x, y: b.y ?? 0, since: now };
    const woke = awake(s.play);
    const stood = !!b && playing && !woke && now - still.since >= STILL;
    const turn = stood ? !thin && now - turned >= AGAIN * bar : thin && (woke || now - turned >= bar);
    if (turn) (thin = stood), (turned = now), stems.turns++, (music.off = thin ? now + bar : undefined);
    music.top.fade(thin ? 0 : want.music * MUSIC, turn ? bar : (dip ?? fade));
  }
  // Order 120, the stingers: a bench first sat on in this visit, the cheese found, a bracteate found for the first time.
  const i = s.play.sitting?.i ?? null;
  let cue: StingKind | null = null;
  if (i !== null && i !== sat && !benches.has(i)) (benches.add(i), (cue = "rest"));
  sat = i;
  const c = s.play.cheese?.at ?? null;
  if (c !== null && cheese === null) cue = "secret";
  cheese = c;
  if ((state.gold ?? 0) > gold) cue = "gold";
  gold = state.gold ?? 0;
  const l = cue && music && want.music > 0 ? bus.layer(want.music * MUSIC) : null;
  if (l && cue && music) {
    const at = nextOf(music, bpm, now, 1);
    for (const n of stingOf(cue, bpm)) l.play(n.parts, at + n.at);
    stung.push({ layer: l, ends: at + STING });
  }
  stung = stung.filter((x) => now < x.ends || (x.layer.end(), false));
  // The boss's layer, over the piece, while the piece plays.
  const kind = s.def.fight;
  const base = piece?.startsWith("line1") ? "line1" : piece?.startsWith("line2") ? "line2" : null;
  if (fight && (!music || !kind || !base)) (end(fight.p), (fight = null));
  else if (music && kind && base) {
    if (!fight && awake(s.play) && want.music > 0) {
      const p = startFight(bus, music, base, kind, want.music, now);
      if (p) fight = { p, ends: null };
    } else if (fight && fight.ends === null) {
      if (beaten(s.play)) fight.ends = beatFight(bus, fight.p, PIECES[base].bpm, kind, now);
      else if (!awake(s.play)) (end(fight.p), (fight = null));
      else fight.p.layer.fade(want.music * MUSIC, fade);
    } else if (fight?.ends && now >= fight.ends) (end(fight.p), (fight = null));
  }
  const kindOfBed = s.def.bed;
  // The bed at the scene's hour and in its weather (order 119, #218): the real sky turns with the clock and the T key turns any.
  const sky = s.skies?.sky;
  const bedNow = kindOfBed && bedId(kindOfBed, { hour: sky?.phase as never, snow: sky?.snow, rain: !!sky && !!s.def.looks?.[sky.phase]?.rain });
  if (kindOfBed && away && bed) bedLeft = (now - bed.origin) % bed.loop.loop;
  if (!kindOfBed || !bedNow || (away && bed)) (end(bed), (bed = null));
  else if (!bed && want.bed > 0) (bed = start(bus, bedNow as Scored, want.bed, now, bedLeft ?? 0)), (bedLeft = null), (bedIs = bedNow);
  else if (bed && bedIs !== bedNow && want.bed > 0) {
    // The hour or the weather changed while he plays: the new bed comes in over `TURN` from where the old one was in its cycle as the
    // old goes down over the same, so no cut is heard.
    const at = (now - bed.origin) % bed.loop.loop;
    bed.layer.end(TURN);
    (bed = start(bus, bedNow as Scored, want.bed, now, at, TURN)), (bedIs = bedNow);
  } else bed?.layer.fade(want.bed, fade);
  // A layer at nothing is not scheduled (Game over's silence): it goes on from where the clock is when it comes back.
  for (const p of [music, bed, fight?.p]) if (p && p.layer.level > 0) schedule(p, now);
  // The places: over the bed and at its level, near him.
  const where = s.def.places;
  if (!where?.length || away) (end(places), (places = null));
  else {
    if (!places && want.bed > 0) places = bus.layer(0, BED_RANK);
    places?.fade(want.bed, fade);
    if (places && places.level > 0 && playing) {
      const l = places;
      hearPlaces(where, placing, s.play.body ?? { x: 0 }, now, (parts: readonly Part[], at: number, pan: number) => l.play(parts, at, pan));
    }
  }
  // The encore's tune stops when it is given no sound or he is back at his mark: its layer goes down, never cut.
  if (tune && (!playing || s.def.music?.woke?.() == null)) (end(tune), (tune = null));
  return tuneSound;
}

// `?listen`: the listening page (order 79), in a file of its own, fetched only then.
if (typeof location !== "undefined" && new URLSearchParams(location.search).has("listen")) void import("../../listen").then((m) => m.listen(), () => undefined);
