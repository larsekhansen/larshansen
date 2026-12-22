import type { Bus, Layer, Part, Rank, Sfx } from "@larshansen/pixelkit/sfx";
import { BEDS, bedId, bedLoop, bedOf, type BedKind } from "./beds";
import { ENDING } from "./ending";
import { FIGHTS, fightOf, type FightKind } from "./fights";
import { LINE1 } from "./line1";
import { LINE2, LINE2_LEVELS, MOODS, MOOD_OF, type Mood } from "./line2";
import { notesOf, type Loop, type Piece } from "./notes";
import { hearPlaces, type Place, type Placing } from "./places";
import { MAP } from "./theme";

// The score as the page plays it (orders 79 and 80, ADR 0062): which music and which bed a scene has, how loud each is under a card,
// and the playing itself, on the audio clock. The page asks once a frame (`heard`, from `render` in `main.ts`), the way it asks the
// encore's tune; this file comes in a chunk of its own as the page starts, never in the first script.
//
// What plays where (the ADR has the reasons):
//   the line map            the theme (`theme.ts`), no bed
//   line 1's ten levels     line 1's piece (`line1.ts`) over the level's bed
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
/** How long a lost life dips the music, seconds. */
export const DIP = 1.6;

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
  play: { lives: number; troll?: { phase: string } | null; boss?: Boss | null; body?: { x: number; y?: number } };
  map: boolean;
}
/** What it reads of the page's state; `ending` (order 80): the card says line 1 (1) or line 2 (2) is complete. */
export interface Seen {
  mode: string;
  finished: boolean;
  card: string | null;
  ending?: number;
}

/** What the score plays: a piece (line 2's in a mood), a boss's layer over a piece (`line1+troll`), or a bed. */
export type PieceId = "theme" | "line1" | "line2" | "line2-run" | "line2-night" | "ending";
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

/** The music a scene plays (null: none of the score's; the encore has its own): the map's theme, line 1's piece, line 2's in its mood. */
export function pieceOf(def: Heard["def"], map: boolean): PieceId | null {
  if (map) return "theme";
  if (def.music) return null;
  if (!LINE2_LEVELS.includes(def.id)) return "line1";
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
}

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
  // A little after now, so its first notes are not late.
  const p = { loop: loopOf(id), layer, origin: now + 0.05 - at, until: now + 0.05 };
  if (at > 0)
    for (const n of p.loop.notes)
      for (const k of [0, 1]) {
        const parts = n.parts.map((q) => resumed(q, at - n.at + k * p.loop.loop)).filter((q): q is Part => q !== null);
        if (parts.length) layer.play(parts, p.until);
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
      if (t >= a && t < b) p.layer.play(n.parts, p.origin + t);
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
const store = {
  get: () => {
    try {
      return localStorage.getItem(ENDED) ?? "";
    } catch {
      return "";
    }
  },
  add: (n: number) => {
    try {
      localStorage.setItem(ENDED, `${store.get()}${n}`);
    } catch {
      // Not kept: it may play again on a later visit.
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

const end = (p: Playing | Layer | null | undefined) => (p ? ("layer" in p ? p.layer : p).end() : undefined);
function endAll(keepEnding = false) {
  end(music);
  end(bed);
  end(tune);
  end(fight?.p);
  end(places);
  if (!keepEnding) end(ending?.p);
  music = bed = tune = places = fight = null;
  if (!keepEnding) ending = null;
}
// The page hidden (the map has no pause to hold it): everything goes down; the next frame after it is seen again brings it back.
if (typeof document !== "undefined")
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) return;
    for (const l of [music?.layer, bed?.layer, fight?.p.layer, places, ending?.p.layer]) l?.fade(0);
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
 * The pause card's button (order 93): it names the choice and moves it on, everything to effects only to nothing and round. Nothing is
 * the bar's own switch (`mute`) pressed, so the bar, M and the card say the same. Returns what names it, for the page's card to call.
 */
export function choice(sfx: Pick<Sfx, "muted">, button: HTMLButtonElement, mute: HTMLButtonElement, lang: "en" | "nb") {
  const named = () => (button.textContent = CHOICES[lang][choiceOf(sfx.muted)]);
  renamed = named;
  const to = (c: number, keep = true) => {
    if ((c === 2) !== sfx.muted) mute.click();
    if (c < 2) musicTo(c === 1, keep);
    named();
  };
  button.onclick = () => to((choiceOf(sfx.muted) + 1) % 3);
  const q = new URLSearchParams(location.search);
  const asked = q.has("debug") ? ["all", "effects", "none"].indexOf(q.get("sound") ?? "") : -1;
  if (asked >= 0) to(asked, false);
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
  }
  const away = state.mode === "away";
  const playing = state.mode === "play" && !state.finished;
  // The duck: not where the scene's music is its own fight (the encore's band, mixed under its effects by order 55; ducked under each
  // of Loki's blows it pumped: 41 dips of 3 dB a minute).
  bus.ducks = !s.def.music;
  if (s.play.lives < lives) dipUntil = now + DIP;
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
  const want = { music: away || ending || quiet ? 0 : now < dipUntil ? Math.min(UNDER, under.music) : under.music, bed: away || quiet ? 0 : under.bed };
  /** How fast the layers go where they should: the score's own fade, or quickly as the sound falls away for a boss (order 83). */
  const fade = quiet ? FALL_AWAY : undefined;
  const piece = pieceOf(s.def, s.map);
  // The music: started where it should sound and is not, faded where it should change, ended where it should go. Into the mound it
  // ends, and where it was is kept: coming out, it goes on from there.
  if (piece && away && music) left = (now - music.origin) % music.loop.loop;
  if (!piece || (away && music)) (end(music), (music = null));
  else if (!music && want.music > 0) (music = start(bus, piece, want.music, now, left ?? 0)), (left = null);
  else music?.layer.fade(want.music * MUSIC, fade);
  // The boss's layer, over the piece, while the piece plays.
  const kind = s.def.fight;
  const base = piece === "line1" ? "line1" : piece?.startsWith("line2") ? "line2" : null;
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
