import type { Bus, Layer, Sfx } from "@larshansen/pixelkit/sfx";
import { BEDS, bedLoop, type BedKind } from "./beds";
import { LINE1 } from "./line1";
import { notesOf, type Loop } from "./notes";
import { MAP } from "./theme";

// The score as the page plays it (order 79, ADR 0062): which music and which bed a scene has, how loud each is under a card, and
// the playing itself, on the audio clock. The page asks once a frame (`heard`, from `render` in `main.ts`), the way it asks the
// encore's tune; this file comes in a chunk of its own as the page starts, never in the first script.
//
// What plays where (the ADR has the reasons):
//   the line map            the theme (`theme.ts`), no bed
//   line 1's ten levels     line 1's piece (`line1.ts`) over the level's bed
//   line 2's six levels     line 1's piece too, until order 80 gives them their own, over the level's bed
//   the encore              its own glam tune (`game/tune.ts`), unchanged, through the same bus; under it its bed
//   the maze                nothing (ADR 0007): the music and the bed go down as he goes in
// Under a card the music goes down rather than stopping: under the card after a rune (`UNDER`), out under Game over and a broken or
// missing file (silence, the card's own notes alone); the bed goes under for the first two and out for the others; the pause holds
// everything where it is (the kit's `hold`: down over `FADE`, then the context held). A lost life dips the music for `DIP` seconds.
// A new scene starts its music from the beginning, coming up over `FADE`; the one it left goes down over `FADE`. Muted, nothing is
// scheduled at all; the page hidden, everything goes down.
//
// Time is the audio clock's, scheduled `AHEAD` of it, not the game's steps: the hold after a stomp or a hit (ADR 0061) stops the game,
// not the music, and stays on while it plays. (The encore's tune keeps its own clock, the level's steps; its hold rule is order 78's.)

/** How far ahead of the audio clock it schedules, seconds. */
export const AHEAD = 0.5;
/**
 * The music's level on the bus (the theme and line 1's piece; not the beds, not the encore's tune): 4 dB under the pieces as written, so
 * the game's sounds stand clearly over it while they sound (`o79/sounds.md`). The one number to raise for a louder minute of play.
 */
export const MUSIC = 10 ** (-4 / 20);
/** The music under the card after a rune, and in a dip after a lost life. */
export const UNDER = 0.25;
/** The bed under the card after a rune or Game over. */
export const BED_UNDER = 0.5;
/** How long a lost life dips the music, seconds. */
export const DIP = 1.6;

/** What the score reads of a scene: its definition's id, bed and music, its play's lives, and whether it is the map. */
export interface Heard {
  def: { id: string; bed?: BedKind; music?: { woke?: () => number | null } };
  play: { lives: number };
  map: boolean;
}
/** What it reads of the page's state. */
export interface Seen {
  mode: string;
  finished: boolean;
  card: string | null;
}

/** The pieces, as loops of notes: worked out once. */
const LOOPS = new Map<string, Loop>();
export function loopOf(id: "theme" | "line1" | BedKind): Loop {
  let l = LOOPS.get(id);
  if (!l) LOOPS.set(id, (l = id === "theme" ? notesOf(MAP) : id === "line1" ? notesOf(LINE1) : bedLoop(BEDS[id])));
  return l;
}

/** The music a scene plays (null: none of the score's; the encore has its own). */
export function pieceOf(def: Heard["def"], map: boolean): "theme" | "line1" | null {
  if (map) return "theme";
  if (def.music) return null;
  return "line1";
}

/** How loud the music and the bed are under the page's card (1 as written). */
export function levelsUnder(card: string | null): { music: number; bed: number } {
  if (card === "clear") return { music: UNDER, bed: BED_UNDER };
  if (card === "over") return { music: 0, bed: BED_UNDER };
  if (card === "broken" || card === "failed") return { music: 0, bed: 0 };
  return { music: 1, bed: 1 };
}

/** A loop being played on a layer: from `origin` on the audio clock, scheduled up to `until`. */
export interface Playing {
  loop: Loop;
  layer: Layer;
  origin: number;
  until: number;
}

/** Starts a loop on a new layer of the bus, coming up to `level` over the fade; a bed's floors with it. */
export function start(bus: Bus, id: "theme" | "line1" | BedKind, level: number, now: number): Playing | null {
  const layer = bus.layer(0);
  if (!layer) return null;
  const piece = id === "theme" || id === "line1";
  if (!piece) for (const [type, hz, q, vol] of BEDS[id].floors) layer.floor(type, hz, q, vol * BEDS[id].level);
  layer.fade(piece ? level * MUSIC : level);
  // A little after now, so its first notes are not late.
  const origin = now + 0.05;
  return { loop: loopOf(id), layer, origin, until: origin };
}

/**
 * Plays what is due of a loop up to `now + AHEAD`. Time it lost (a slow frame, a hidden page) is skipped, never played late in a burst:
 * it goes on from where the clock is.
 */
export function schedule(p: Playing, now: number) {
  if (p.until < now) p.until = now;
  const to = now + AHEAD;
  if (p.until >= to) return;
  const { loop, notes } = p.loop;
  const a = p.until - p.origin;
  const b = to - p.origin;
  for (let k = Math.floor(a / loop); k * loop < b; k++)
    for (const n of notes) {
      const t = k * loop + n.at;
      if (t >= a && t < b) p.layer.play(n.parts, p.origin + t);
    }
  p.until = to;
}

// --- The page's hook ------------------------------------------------------------------------------------------------------------

let scene: Heard | null = null;
let music: Playing | null = null;
let bed: Playing | null = null;
/** The encore's tune's own layer, while it plays (it starts at once: its intro is its entrance). */
let tune: Layer | null = null;
let lives = 0;
let dipUntil = 0;
/** The page's sound, as last given (for the listening page). */
export let given: Sfx | null = null;
/** While the listening page plays (`?listen`), the game's own score is silent. */
export const hush = { on: false };

const end = (p: Playing | Layer | null) => (p ? ("layer" in p ? p.layer : p).end() : undefined);
function endAll() {
  end(music);
  end(bed);
  end(tune);
  music = bed = tune = null;
}
// The page hidden (the map has no pause to hold it): everything goes down; the next frame after it is seen again brings it back.
if (typeof document !== "undefined")
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) return;
    music?.layer.fade(0);
    bed?.layer.fade(0);
    end(tune);
    tune = null;
  });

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

/**
 * Once a frame (order 79): the page's sound, its scene and its state. Plays the scene's music and bed as they should be now, and returns
 * the sound the level's own music (the encore's tune) is to be given while it plays.
 */
export function heard(sfx: Sfx, s: Heard, state: Seen): Pick<Sfx, "voice" | "muted"> {
  given = sfx;
  const bus = sfx.bus;
  const now = bus?.now ?? null;
  if (!bus || now === null) return sfx;
  if (sfx.muted || hush.on) {
    endAll();
    return sfx;
  }
  if (s !== scene) {
    endAll();
    scene = s;
    lives = s.play.lives;
    dipUntil = 0;
  }
  const away = state.mode === "away";
  const playing = state.mode === "play" && !state.finished;
  if (s.play.lives < lives) dipUntil = now + DIP;
  lives = s.play.lives;
  const under = levelsUnder(state.card);
  const want = { music: away ? 0 : now < dipUntil ? Math.min(UNDER, under.music) : under.music, bed: away ? 0 : under.bed };
  const piece = pieceOf(s.def, s.map);
  // The music: started where it should sound and is not, faded where it should change, ended where it should go.
  if (!piece || (away && music)) (end(music), (music = null));
  else if (!music && want.music > 0) music = start(bus, piece, want.music, now);
  else music?.layer.fade(want.music * MUSIC);
  const kind = s.def.bed;
  if (!kind || (away && bed)) (end(bed), (bed = null));
  else if (!bed && want.bed > 0) bed = start(bus, kind, want.bed, now);
  else bed?.layer.fade(want.bed);
  if (music) schedule(music, now);
  if (bed) schedule(bed, now);
  // The encore's tune stops when it is given no sound or he is back at his mark: its layer goes down, never cut.
  if (tune && (!playing || s.def.music?.woke?.() == null)) (end(tune), (tune = null));
  return tuneSound;
}

// `?listen`: the listening page (order 79), in a file of its own, fetched only then.
if (typeof location !== "undefined" && new URLSearchParams(location.search).has("listen")) void import("../../listen").then((m) => m.listen(), () => undefined);
