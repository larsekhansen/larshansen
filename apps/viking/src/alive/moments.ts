import { PLAYER } from "@larshansen/pixelkit/config";
import type { Frame } from "@larshansen/pixelkit/frames";
import { view } from "@larshansen/pixelkit/paint";
import { FONT, fontPx, safeSides, textCtx } from "@larshansen/pixelkit/text";
import { bossPlate, drawBossPlate, lettered } from "../render/lettering";
import { hushed, lost } from "../game/score/heard";
import type { Events, Play } from "../game/play";
import { DOWN, FLAT_AT, HIM } from "./him";
import { GIFT, GIFT_BUTTON, GIFT_WORDS, asked, drawGift, falling, given, mark, wordsOf, type Box, type Device, type GiftKind } from "./gifts";

// The moments (order 83, ADR 0065): a life lost, and a boss met, staged by the page. Each is a hold of the page's loop (ADR 0061's: the
// game is not stepped, presses wait), longer than a stomp's and drawn as it goes on its own clock, never the game's; the rules, every box,
// timing and move, the put-back place and the run files are as they were. Any key or touch cuts one short once its first few steps are
// over, and the press is kept for his first step after it, as every hold keeps it.
//
// A life lost: the blow is held a few steps, his helmet flies off, he goes up and back and lands flat on his back where he was hit (the
// rules have already put him back at the flag: the page draws the beat where he was the step before), the view goes dark, the camera cuts
// to him at the flag under the dark, and the view comes back with the ring that has always closed on him there. The last life: the same
// beat, then the Game over card over him lying there. With reduced motion: a short still beat, a fade, the cut, nothing thrown. A beat
// cut short by a press (order 115) cuts to the flag under the dark too, and the dark lifts over the beat's own last steps as he plays.
//
// A boss met, the first time it wakes in a visit: a second held, the camera easing on to its arena (`alive/arena.ts`), the sound falling
// away (the score's `hushed`) and then the headliner's sting, its name on a plate. The boss's layer of the music comes in on its next bar
// after, as before. After a lost life it wakes again with no plate and no hold. The encore's Loki has no plate: his band's intro and his
// own line in the talk panel are his entrance, and nothing is held while the band plays (its notes go by the level's clock): the loop
// refuses the hold there, and a moment just begun is dropped (`unheld`).
//
// A gift (order 109, ADR 0091, `alive/gifts.ts`): the ski pole, the shield, the raven's feather (gold or not), each once per browser: the
// world held two and a half seconds, the sound fallen away and the gift's sting, the thing large over the darkened world, its plate with
// how to use it in the device's words. A press ends it from half a second on, and the press is swallowed: it does not also jump or dash.

/** A life lost: the steps held, the fewest before a press cuts it, the flash, the blow, the landing, the dark coming, the cut to the flag. */
export const BEAT = { steps: 30, least: 8, flash: 3, impact: 5, land: 15, dark: 16, cut: 22 };
/** With reduced motion: a still beat (no flash, nothing thrown), the fade, the cut, the fade back. */
export const STILL_BEAT = { steps: 18, least: 6, flash: 0, impact: 18, land: 18, dark: 6, cut: 12 };
/**
 * A boss met: the steps held, the fewest before a press cuts it, when the plate begins to come and how long it takes, the sting, the
 * plate going after, and how long the camera shows the boss where it and he do not fit one view (`alive/arena.ts`).
 */
export const ENTRANCE = { steps: 60, least: 12, plate: 6, in: 10, sting: 18, out: 24, reveal: 36 };
/** How far the blow throws him (art pixels back and up), and his helmet. */
export const THROW = { back: 12, up: 10, helmetBack: 22, helmetUp: 20, helmetAt: 5, helmetLands: 21 };
/** The Game over's dim, under its card, over him lying there. */
export const OVER_DIM = 0.45;
/** The actions a press of which cuts a moment short (the kit's, as the page's keys and pad give them; a game pad's, read in a gift's). */
const ACTIONS = ["left", "right", "jump", "up", "down", "dash", "enter"] as const;

export type Beat = typeof BEAT;

/** A life lost as the page stages it: where he was hit, where he lands, which way he is thrown, and its age in held steps. */
export interface Fall {
  kind: "fall";
  age: number;
  beat: Beat;
  /** His top left as he was the step before the blow (world pixels), and the ground under it. */
  x: number;
  y: number;
  ground: number;
  /** The way he faces (toward what hit him), and the way he is thrown (away from it); how far he and his helmet go (short of a wall). */
  facing: number;
  dir: number;
  back: number;
  helmetBack: number;
  /** He fell in (water, a pit): nothing of him is drawn, the dark comes. */
  fell: boolean;
  /** The last life: no cut, the Game over card after it. */
  over: boolean;
  cut: boolean;
}
/** A boss met: its level, the plate's words, its age in held steps. */
export interface Entrance {
  kind: "entrance";
  age: number;
  id: string;
}
/** A gift given (order 109): which, the device whose words its plate says, its age in held steps. */
export interface Gift {
  kind: "gift";
  age: number;
  gift: GiftKind;
  device: Device;
}
export type Moment = Fall | Entrance | Gift;

/** Where he is drawn in a life's beat, and which of his frames; his helmet where it flies; the dust of his landing (its age). */
export interface Pose {
  frame: Frame | null;
  /** The blow's own steps: he is drawn in the hurt red. */
  flash: boolean;
  /** His box's top left, world pixels. */
  x: number;
  y: number;
  facing: number;
  helmet: { frame: Frame; x: number; y: number } | null;
  dust: number;
}

/** A throw's height at `t` (0 to 1) from `y0` to `y1`, over an arc `up` high. */
const arc = (y0: number, y1: number, up: number, t: number) => y0 + (y1 - y0) * t - 4 * up * t * (1 - t);

/** Him in the beat at its age: the blow held (the kit's "thrown back", helmet on), knocked up and back bareheaded, then flat on his back. */
export function poseOf(m: Fall): Pose {
  const b = m.beat;
  const a = m.age;
  const still = { frame: m.fell ? null : HIM.hurt, flash: a < b.flash, x: m.x, y: m.y, facing: m.facing, helmet: null, dust: -1 };
  if (m.fell || a < b.impact || b === STILL_BEAT) return still;
  const t = Math.min(1, (a - b.impact) / (b.land - b.impact));
  const landed = a >= b.land;
  const x = m.x + m.dir * m.back * t;
  const frame = landed ? DOWN.flat : DOWN.knocked;
  const at = landed ? { x: x + FLAT_AT.x * m.facing, y: m.ground - PLAYER.h + FLAT_AT.y } : { x, y: arc(m.y, m.ground - PLAYER.h, THROW.up, t) };
  // The helmet: off at the blow, higher and further than him, turning a quarter every two steps, a little bounce where it lands.
  const h = Math.min(1, Math.max(0, (a - THROW.helmetAt) / (THROW.helmetLands - THROW.helmetAt)));
  const down = a >= THROW.helmetLands;
  const bounce = down ? Math.max(0, 3 - Math.abs(a - THROW.helmetLands - 3)) : 0;
  const hx = m.x + PLAYER.w / 2 - 3 + m.dir * m.helmetBack * h;
  const hy = arc(m.y - 2, m.ground - 3, THROW.helmetUp, h) - bounce;
  const helmet = { frame: DOWN.helmet[down ? 2 : Math.floor(a / 2) % 4], x: hx, y: hy };
  return { frame, flash: false, x: at.x, y: at.y, facing: m.facing, helmet, dust: landed ? a - b.land : -1 };
}

/**
 * What struck him, nearest his middle (`x`, `y`): an enemy, the troll, the boss, or what was thrown; its x, or null when nothing is near
 * (he is thrown back, the way he did not face).
 */
export function threatNear(p: Play, x: number, y: number, thrown: readonly { x: number; y: number }[] = p.shots): number | null {
  let best: number | null = null;
  let d = 48;
  const look = (tx: number, ty: number) => {
    const k = Math.hypot(tx - x, ty - y);
    if (k < d) (d = k), (best = tx);
  };
  for (const e of p.enemies) if (e.alive && !e.calm) look(e.x, e.y - e.h / 2);
  for (const s of thrown) look(s.x, s.y);
  const t = p.troll && p.def.trollRules?.box(p.troll);
  if (t) look(Math.max(t.x, Math.min(t.x + t.w, x)), Math.max(t.y, Math.min(t.y + t.h, y)));
  if (p.boss) {
    const top = p.boss.rules.top(p.boss.state);
    const half = (top.w ?? 32) / 2;
    look(Math.max(top.x - half, Math.min(top.x + half, x)), Math.max(top.y, y));
  }
  return best;
}

/** How far from `x` the way `dir` a box `w` wide at `y` (its top) to `y + h` goes, up to `most`, before solid ground stops it. */
function clear(p: Play, x: number, y: number, w: number, h: number, dir: number, most: number): number {
  const T = 16;
  for (let k = most; k > 0; k -= 2) {
    const x0 = x + dir * k;
    let hit = false;
    for (let c = Math.floor(x0 / T); c <= Math.floor((x0 + w - 1) / T) && !hit; c++) for (let r = Math.floor(y / T); r <= Math.floor((y + h - 1) / T) && !hit; r++) hit = p.map.isSolid(c, r);
    if (!hit) return k;
  }
  return 0;
}

/** How dark the view is at the beat's age (0 to 1): coming as he lies there, all dark at the cut, lifting at the flag. The last life: a dim under its card. */
export function darkness(m: Fall): number {
  const b = m.beat;
  const a = m.age;
  if (a < b.dark) return 0;
  if (m.over) return Math.min(OVER_DIM, (OVER_DIM * (a - b.dark)) / (b.steps - b.dark));
  if (a < b.cut) return (a - b.dark) / (b.cut - b.dark);
  return Math.max(0, 1 - (a - b.cut) / (b.steps - b.cut));
}

/** The plate's words: its name, the line under it, the line's colour. */
export interface Plate {
  name: string;
  line: string;
  glam: string;
}

/** Where a plate stands on a screen (CSS pixels): its box, its name's and its line's middles, their sizes. Pure, so the words test lays it out. */
export interface PlateBox {
  x: number;
  y: number;
  w: number;
  h: number;
  nameY: number;
  lineY: number;
  namePx: number;
  linePx: number;
}

/**
 * A plate on a screen `w` wide with its bar `bar` CSS pixels tall and `safe` sides: just under the bar, across the middle, its name in
 * large type (2.2 of the words' size, `px`) and the line under it (1.15 of it); `measure` gives a text's width at a size, bold or not. The
 * name is set smaller until it fits between the safe sides with its room (a long name on a narrow phone).
 */
export function plateBox(words: { name: string; line: string }, sw: number, bar: number, safe: { left: number; right: number }, px: number, measure: (t: string, px: number, bold: boolean) => number): PlateBox {
  const room = sw - safe.left - safe.right - 12;
  const pad = Math.round(px * 1.3);
  let namePx = Math.round(px * 2.2);
  while (namePx > px && measure(words.name, namePx, true) + 2 * pad > room) namePx--;
  let linePx = Math.round(px * 1.15);
  while (linePx > 11 && measure(words.line, linePx, false) + 2 * pad > room) linePx--;
  const w = Math.min(room, Math.max(measure(words.name, namePx, true), measure(words.line, linePx, false)) + 2 * pad);
  const y = bar + 10;
  const nameY = y + pad * 0.6 + namePx * 0.6;
  const lineY = nameY + namePx * 0.6 + px * 0.6 + linePx * 0.6;
  const h = lineY + linePx * 0.6 + pad * 0.6 - y;
  const mid = safe.left + (sw - safe.left - safe.right) / 2;
  return { x: mid - w / 2, y, w, h, nameY, lineY, namePx, linePx };
}

const fontOf = (px: number, bold: boolean) => `${bold ? 700 : 600} ${px}px ${FONT}`;

/**
 * The moments of one page (feel's file holds it): what is going on, what was met in this visit, and what waits for the end of a beat
 * (the Game over card). `sting` plays the headliner's chord.
 */
export function createMoments(sting: () => void, chime: () => void = () => undefined) {
  let m: Moment | null = null;
  /** Steps to hold, given to the page once as the moment begins (`hold`). */
  let fresh = 0;
  /** Bosses met in this visit (their levels): no plate and no hold when they wake again. */
  const met = new Set<string>();
  /** What waits for the beat's end (the Game over card). */
  let then: (() => void)[] = [];
  /** A key or a touch since the moment began (a held key's repeats are not presses). */
  let poked = false;
  /** The camera jumps to him now (the cut, or a beat cut short). */
  let jump = false;
  /**
   * A beat cut short (order 115, #266): the camera cuts to the flag under the beat's own dark, which lifts as the game goes on (the press
   * ends the hold at once, as before): how dark it was at the cut, the page's step then, and the steps it lifts over.
   */
  let lift: { from: number; at: number; steps: number } | null = null;
  /** The plate up: its words, the steps it was held, the step it began to go. */
  let plate: { words: Plate; held: number; gone: number | null } | null = null;
  let stung = false;
  /** He lies there under the Game over card: where, and which way. */
  let lying: Pose | null = null;
  /** The troll and the boss as they were before the step (the beat draws them so: the rules have already sent them back). */
  const before: { troll: unknown; boss: unknown } = { troll: null, boss: null };
  /** The page's steps now (feel's clock). */
  let now = 0;
  /** The page's loop asks after each step: it holds the game, so the moments are staged (a stepped page asks nothing, and has none). */
  let looped = false;
  let lang: "nb" | "en" = "en";
  /** The last thing he played with (feel's file is told every step): a gift's plate names its control. */
  let device: Device = "key";
  /** A gift's moment as it shows (order 109): which, its words, the steps it was held, the step it began to go; and its sting rung. */
  let shown: { gift: GiftKind; words: { name: string; use: string }; held: number; gone: number | null } | null = null;
  let rung = false;
  /** The gift whose moment was staged in this scene (its bubble and the card's line need not say it again). */
  let told: GiftKind | null = null;
  /** The pad's button a gift lit, and whether the page had it hidden. */
  let lit: { el: HTMLElement; hidden: boolean } | null = null;

  if (typeof window !== "undefined") {
    const poke = (e: Event) => void ((e as KeyboardEvent).repeat || (poked = true));
    window.addEventListener("keydown", poke, true);
    window.addEventListener("pointerdown", poke, true);
  }

  const end = () => {
    const was = m;
    m = null;
    if (was?.kind === "fall") {
      if (!was.cut) jump = true;
      if (was.over) lying = poseOf({ ...was, age: was.beat.steps });
    }
    if (was?.kind === "entrance") {
      if (!stung) sting();
      if (plate) plate.gone = now;
    }
    if (was?.kind === "gift") {
      if (!rung) chime();
      // The ski pole's goes at once: the finish card waits for it and comes up in its place (a plate fading under a card is two things).
      if (shown) shown.gone = shown.gift === "pole" && then.length ? now - GIFT.out : now;
      light(null);
      veil(false);
    }
    const run = then;
    then = [];
    for (const f of run) f();
  };

  /** How dark the view is drawn now (0 to 1): the beat's dark, the dim under Game over's card, or the lift after a beat cut short. */
  const shade = (): number => {
    if (m?.kind === "fall") return darkness(m);
    if (lying) return OVER_DIM;
    return lift ? Math.max(0, lift.from * (1 - (now - lift.at) / lift.steps)) : 0;
  };

  return {
    /** A new visit to a level: nothing met yet. */
    visit(l: "nb" | "en") {
      lang = l;
      met.clear();
    },
    /** A new scene, or the same again after Game over (at the boss's bench): nothing going on; what was met stays met. */
    reset() {
      m = null;
      fresh = 0;
      then = [];
      plate = null;
      lying = null;
      jump = false;
      lift = null;
      shown = null;
      told = null;
      light(null);
      veil(false);
    },
    /** Before the rules' step: the bosses as they are, for a beat to draw (a copy of their few numbers, a step at a time). */
    before(p: Play, steps: number) {
      now = steps;
      before.troll = p.troll ? { ...p.troll } : null;
      before.boss = p.boss ? { ...(p.boss.state as object) } : null;
    },
    /** The page's clock as it draws. */
    at(steps: number) {
      now = steps;
    },
    /** After the rules' step: a life lost begins its beat; a boss's first waking in the visit, its entrance (`was`: his place before). */
    react(p: Play, ev: Events, was: { x: number; y: number; facing: number }, toward: number | null): boolean {
      // Only where the page's loop holds the game (it asks `hold` after every step): a stepped page, the tests' and the pictures', is as before.
      if (!looped) return false;
      if (ev.lifeLost) {
        const beat = view.reduced ? STILL_BEAT : BEAT;
        const facing = toward === null ? was.facing : toward >= was.x + PLAYER.w / 2 ? 1 : -1;
        const x = Math.round(was.x);
        const y = Math.round(was.y);
        // He lands on what is under him there (if he was hit in the air, on the ground below, if any near), never below the view's sense of it.
        const back = clear(p, x, y - THROW.up, PLAYER.w, PLAYER.h, -facing, THROW.back);
        const under = p.map.surfaceBelow(x + PLAYER.w / 2 - facing * back, y + PLAYER.h - 1);
        const ground = under !== null && under - (y + PLAYER.h) <= 3 * 16 ? under : y + PLAYER.h;
        const helmetBack = clear(p, x + PLAYER.w / 2 - 3, y - THROW.helmetUp, 7, 3, -facing, THROW.helmetBack);
        m = { kind: "fall", age: 0, beat, x, y, ground, facing, dir: -facing, back, helmetBack, fell: !!ev.splash, over: !!ev.over, cut: false };
        fresh = beat.steps;
        poked = false;
        plate = null;
        lift = null;
        return false;
      }
      const woke = ev.troll === "wake" || ev.boss === "wake";
      const words = p.def.plate;
      if (!woke || !words || met.has(p.def.id)) return false;
      met.add(p.def.id);
      stung = false;
      plate = { words: { name: words.name[lang], line: words.line[lang], glam: words.glam }, held: 0, gone: null };
      m = { kind: "entrance", age: 0, id: p.def.id };
      fresh = ENTRANCE.steps;
      poked = false;
      hushed(0.3);
      return true;
    },
    /** Steps to hold the game for the moment that has just begun (once; then nought). */
    hold(): number {
      looped = true;
      // `?debug&gift=<kind>`: asked for on its own, at the loop's next step.
      if (asked.kind && !m) (begin(asked.kind), (asked.kind = null));
      const n = fresh;
      fresh = 0;
      if (!n && !m && then.length) end();
      return n;
    },
    /**
     * One held step of the page's loop (`left` steps were left): the moment's own clock on; a key or a touch once its first steps are
     * over cuts it short. The steps left after this one (0: the game goes on).
     */
    wait(left: number, input: { pressed(a: (typeof ACTIONS)[number]): boolean; endStep?(): void; pollPad?(): void }): number {
      if (!m) return Math.max(0, left - 1);
      m.age++;
      // The screen's own sign of a lost life, its dark, tells the score (order 121): the music's fall comes no later.
      if (m.kind === "fall" && darkness(m) > 0) lost.dark = true;
      if (m.kind === "entrance") {
        if (plate) plate.held = m.age;
        hushed(0.2);
        if (m.age >= ENTRANCE.sting && !stung) (stung = true), sting();
      }
      if (m.kind === "gift") {
        if (shown) shown.held = m.age;
        hushed(0.2);
        if (m.age >= GIFT.sting && !rung) (rung = true), chime();
      }
      // A game pad's button cuts any moment short too, a gift's (order 109), a boss's entrance and a lost life's beat (order 121, #391
      // item 1): read here, as the game, which reads it each step, is not stepped while it holds.
      input.pollPad?.();
      const steps = m.kind === "fall" ? m.beat.steps : m.kind === "gift" ? GIFT.steps : ENTRANCE.steps;
      const least = m.kind === "fall" ? m.beat.least : m.kind === "gift" ? GIFT.least : ENTRANCE.least;
      const pressed = poked || ACTIONS.some((a) => input.pressed(a));
      if (m.age < steps && !(pressed && m.age >= least)) return steps - m.age;
      // A gift's press does nothing else (order 109): it is not kept for his first step, as a beat's or an entrance's is.
      if (m.kind === "gift" && pressed) input.endStep?.();
      // A beat cut short goes to the flag through the beat's own dark (order 115, #266): all dark at the cut, as the full beat's is, lifting
      // over the beat's own last steps while he plays; cut short after the cut, its lift goes on from where it was. Not under Game over's card.
      if (m.kind === "fall") lost.dark = true;
      if (m.kind === "fall" && !m.over && m.age < m.beat.steps) {
        const b = m.beat;
        lift = m.age < b.cut ? { from: 1, at: now, steps: b.steps - b.cut } : { from: darkness(m), at: now, steps: b.steps - m.age };
      }
      end();
      return 0;
    },
    /**
     * The loop gave no hold for what has just begun (the encore's band plays: its notes keep the level's clock): no beat and no entrance,
     * the jump cut as before order 83; what waited for it (the Game over card) now. Nought, the steps to hold.
     */
    unheld(): number {
      fresh = 0;
      if (m?.kind === "entrance" && plate) plate = null;
      m = null;
      const run = then;
      then = [];
      for (const f of run) f();
      return 0;
    },
    /** Run `f` when the beat now beginning ends (at once if there is none): the Game over card waits for it. */
    after(f: () => void): true {
      if (looped) then.push(f);
      else f();
      return true;
    },
    /**
     * As the page draws while it holds the game (`aimed` in main.ts): him where the beat has him (`shown`), and how far the camera eases
     * (none in a beat, nor in a stop or the pause; on to the arena in an entrance).
     */
    held(shown: { x: number; y: number; facing: number }, elapsed: number, halt: boolean): number {
      if (halt || !m || m.kind === "gift") return 0;
      if (m.kind === "entrance") return elapsed;
      if (m.age >= m.beat.cut && !m.over) {
        if (!m.cut) (m.cut = true), (jump = true);
        return 0;
      }
      if (!m.fell) Object.assign(shown, { x: m.x, y: m.y, facing: m.facing });
      return 0;
    },
    /** The camera jumps to him now: under the beat's dark at the flag, or a beat cut short. Asked once a frame; true once. */
    jumps(): boolean {
      const j = jump;
      jump = false;
      return j;
    },
    /** A boss's state as the page draws it: in a beat, as it was before the blow (the rules have sent it back already). */
    was<S>(s: S, troll: boolean): S {
      return m?.kind === "fall" && !m.cut && (troll ? before.troll : before.boss) ? ((troll ? before.troll : before.boss) as S) : s;
    },
    /** The boss's entrance is held and the camera is to show it (its first 36 steps). */
    revealing(): boolean {
      return m?.kind === "entrance" && m.age < ENTRANCE.reveal;
    },
    /** Him in the beat now (null: as the rules have him). */
    pose(): Pose | null {
      if (m?.kind === "fall" && !m.cut) return poseOf(m);
      return lying;
    },
    /** The words are kept back while a plate is up: the boss's own words come after it. */
    quiet(): boolean {
      return m?.kind === "entrance" || m?.kind === "gift" || (!!plate && plateAlpha() > 0) || giftAlpha() > 0;
    },
    /**
     * A gift given (order 109): staged where the loop holds the game, the first time in this browser (`force`: `?debug&gift`, whatever
     * was given before; then it is not remembered). True when it is staged. Nothing else may be going on.
     */
    gift(k: GiftKind, force = false): boolean {
      if (m || (!force && (!looped || given(k)))) return false;
      if (!force) mark(k);
      begin(k);
      return true;
    },
    /** The device whose words a gift's plate says: the last thing he played with (feel's file is told it every step). */
    use(d: Device | undefined) {
      if (d) device = d;
    },
    /** The gift whose moment was staged in this scene, if any. */
    get told(): GiftKind | null {
      return told;
    },
    /**
     * A bubble that only says again what a gift's moment just said (order 109): the shield's, his words as it is given (their last line,
     * how to raise it, is the plate's on some device); and his words at the mound while the feather falls to him, before its moment.
     */
    said(lines: readonly string[]): boolean {
      const f = falling.kind;
      falling.kind = null;
      if (f && looped && !given(f)) return true;
      if (told !== "shield") return false;
      const words = GIFT_WORDS[lang].shield;
      return [words.key, words.touch, words.pad].includes(lines[lines.length - 1]);
    },
    /** Over everything on the text canvas: the beat's dark, and the plate. `bar`: the bar's height, CSS pixels. */
    draw(bar: number, pad: () => readonly Box[] = () => []) {
      const u = textCtx();
      const g = giftAlpha();
      if (shown && g > 0) drawGift(u, shown.gift, shown.words, bar, pad(), g, shown.held);
      const dark = shade();
      if (dark > 0) {
        u.fillStyle = `rgba(5, 5, 12, ${dark.toFixed(3)})`;
        u.fillRect(0, 0, view.cssW, view.cssH);
      }
      const a = plateAlpha();
      if (plate && a > 0) drawPlate(u, plate.words, bar, a, view.reduced ? 0 : 1 - Math.min(1, a));
    },
    shade,
    /** A boss's entrance held now: its held steps (the "!" over it goes by them, order 115); else null. */
    entering(): number | null {
      return m?.kind === "entrance" ? m.age : null;
    },
    /** What is going on (for the tests and `?debug`). */
    get moment(): Moment | null {
      return m;
    },
    get plate() {
      return plate;
    }
  };

  /** A gift's moment begins: the hold, the sound falling away, the pad's button lit, what a screen reader is told. */
  function begin(k: GiftKind) {
    m = { kind: "gift", age: 0, gift: k, device };
    fresh = GIFT.steps;
    poked = false;
    rung = false;
    told = k;
    shown = { gift: k, words: wordsOf(k, device, lang), held: 0, gone: null };
    hushed(0.3);
    if (device === "touch") light(GIFT_BUTTON[k]);
    veil(true);
    if (typeof document !== "undefined") {
      const say = document.getElementById?.("announce");
      if (say) say.textContent = `${shown.words.name}. ${shown.words.use}`;
    }
  }

  /** How much of a gift's moment shows (0 to 1): coming over its first steps, all there, going after the hold (at once with reduced motion). */
  function giftAlpha(): number {
    if (!shown) return 0;
    const coming = view.reduced ? 1 : Math.max(0, Math.min(1, shown.held / GIFT.veil));
    if (shown.gone === null) return coming;
    if (view.reduced) return 0;
    return Math.max(0, coming * (1 - (now - shown.gone) / GIFT.out));
  }

  /** The page's own controls over the stage (the map's buttons, the help line) out of the way while a gift's moment shows (`.gifting`). */
  function veil(on: boolean) {
    if (typeof document !== "undefined") document.body?.classList.toggle("gifting", on);
  }

  /** The touch pad's button a gift names, lit (shown, if the page had it hidden: the dash before the pole); or none. */
  function light(button: string | null) {
    if (lit) {
      lit.el.classList.remove("named");
      lit.el.hidden = lit.hidden;
      lit = null;
    }
    const el = button && typeof document !== "undefined" ? document.querySelector?.<HTMLElement>(`#pad [data-action="${button}"]`) : null;
    if (!el) return;
    lit = { el, hidden: el.hidden };
    el.hidden = false;
    el.classList.add("named");
  }

  /** How much of the plate shows: coming in a few steps into the entrance, all there, going after it. */
  function plateAlpha(): number {
    if (!plate) return 0;
    const coming = Math.max(0, Math.min(1, (plate.held - ENTRANCE.plate) / ENTRANCE.in));
    if (plate.gone === null) return coming;
    return Math.max(0, coming * (1 - (now - plate.gone) / ENTRANCE.out));
  }
}

/** The plate drawn: a dark plate, its name in white, a thin rule, the line in the boss's glamour; sliding down `slide` of its rise as it comes. */
function drawPlate(u: CanvasRenderingContext2D, w: Plate, bar: number, alpha: number, slide: number) {
  const px = fontPx();
  if (lettered()) {
    // In the game's own letters (order 91): the night plate with a pixel edge, the name and the line in them.
    const b = bossPlate(w, view.cssW, bar, safeSides, px, view.dpr);
    u.save();
    u.globalAlpha = Math.min(1, alpha);
    drawBossPlate(u, w, b, -Math.round(8 * slide), 1 - slide);
    u.restore();
    return;
  }
  const measure = (t: string, size: number, bold: boolean) => ((u.font = fontOf(size, bold)), u.measureText(t).width);
  const b = plateBox(w, view.cssW, bar, safeSides, px, measure);
  const dy = -Math.round(8 * slide);
  u.save();
  u.globalAlpha = Math.min(1, alpha);
  u.fillStyle = "rgba(20, 22, 34, 0.8)";
  u.beginPath();
  if (u.roundRect) u.roundRect(b.x, b.y + dy, b.w, b.h, 10);
  else u.rect(b.x, b.y + dy, b.w, b.h);
  u.fill();
  u.textAlign = "center";
  u.textBaseline = "middle";
  const cx = b.x + b.w / 2;
  u.font = fontOf(b.namePx, true);
  u.fillStyle = "#ffffff";
  u.fillText(w.name, cx, b.nameY + dy);
  // The rule under the name: drawn out from the middle as the plate comes.
  const rule = Math.min(b.w - 2 * px, u.measureText(w.name).width) * (1 - slide);
  u.fillStyle = "rgba(255, 255, 255, 0.45)";
  u.fillRect(cx - rule / 2, Math.round((b.nameY + b.lineY) / 2 + dy), rule, 1);
  u.font = fontOf(b.linePx, false);
  u.fillStyle = w.glam;
  u.fillText(w.line, cx, b.lineY + dy);
  u.restore();
}
