import { PLAYER, TILE } from "@larshansen/pixelkit/config";
import { extraGround, type Play } from "../game/play";
import { PLATE_EDGE, PLATE_PAD, fitLines, type Box } from "./say";

// Where a sign's words stand while he plays, how long, and whose turn it is (order 135, ADR 0114). A sign speaks as he runs by; until this
// order its words hung thirty pixels over its foot, where he jumps, so he stood in front of them and they in front of his coins. They have a
// place of their own now, still on the screen while the street goes by under it: the sky under the bar, where the place's name stands; or,
// where a screen has no sky to spare over his highest jump (a phone on its side), the foot of the screen between the thumbs, as a film's.
// A sign whose way goes up into that sky has its words at the foot (`LOW`). Pure: feel's file asks it every frame, `game/readwalk.ts`
// along every route on every phone.

/** The two places. */
export type Place = "sky" | "foot";

/** The screen as the words need it, CSS pixels: its size, its safe sides, the bar's foot, the pad's controls shown (none with keys), and an art pixel's size. */
export interface Room {
  w: number;
  h: number;
  left: number;
  right: number;
  bar: number;
  unit: number;
  pad: readonly Box[];
}

/** How the words are set: a line's width (without its plate's sides, `PLATE_PAD`), a block's height by its rows; `key`, the size it is at. */
export interface Type {
  key: string;
  measure: (t: string) => number;
  tall: (rows: number) => number;
  /** How far the tail that points to its sign stands out from the block. */
  tail: number;
}

/** From the bar's foot to the words in the sky, and from the pad, the screen's foot or a control to the words at the foot. */
export const OFF = 8;
/** What the help line takes at the screen's foot when he plays with keys. */
const HELP = 52;

/**
 * Whether this screen's sky is its place: room for three rows between the bar and his head at the top of a jump (46 art pixels), standing where the camera rests
 * him, two thirds down what is over the pad's bottom row (ADR 0021, `roomy` in `game/frame.ts`). Every phone held upright, a tablet and a
 * desktop have it; a phone on its side has a quarter of it.
 */
export function homeOf(r: Room, type: Type): Place {
  const row = Math.min(r.h, ...r.pad.filter((b) => b.y1 >= Math.max(...r.pad.map((q) => q.y1)) - 30).map((b) => b.y0));
  const head = (2 / 3) * row - (46 + 10) * r.unit;
  return head - r.bar >= type.tall(3) + 2 * OFF ? "sky" : "foot";
}

const fits = new Map<string, { out: string[]; w: number }>();
/** The words fitted to a place, the box they stand in there, and that box with its tail, toward him (`all`: what may lie over nothing). */
export function blockAt(place: Place, lines: readonly string[], r: Room, type: Type): { lines: string[]; box: Box; all: Box } {
  let x0 = PLATE_EDGE + r.left;
  let x1 = r.w - PLATE_EDGE - r.right;
  // The pad's lowest control stands its margin over the screen's safe foot (`padLayout`): the words a little lower than it.
  let foot = r.pad.length ? Math.max(...r.pad.map((b) => b.y1)) + OFF : r.h - HELP;
  if (place === "foot" && r.pad.length) {
    // Upright, over the pad whole; on its side, between its columns.
    if (r.h > r.w) foot = Math.min(...r.pad.map((b) => b.y0)) - OFF;
    else for (const b of r.pad) (b.x0 + b.x1) / 2 < r.w / 2 ? (x0 = Math.max(x0, b.x1 + OFF)) : (x1 = Math.min(x1, b.x0 - OFF));
  }
  // Fitted once for a room and a size, and kept: the page and the walk ask every step.
  const key = `${type.key}|${Math.round(x1 - x0)}|${lines.join("\n")}`;
  let set = fits.get(key);
  if (!set) {
    const out = fitLines(lines, x1 - x0, type.measure);
    if (fits.size > 400) fits.clear();
    fits.set(key, (set = { out, w: Math.max(...out.map(type.measure)) + PLATE_PAD }));
  }
  const { out, w } = set;
  const h = type.tall(out.length);
  const x = (x0 + x1 - w) / 2;
  const y = place === "sky" ? r.bar + OFF : foot - h;
  const box = { x0: x, y0: y, x1: x + w, y1: y + h };
  return { lines: out, box, all: place === "sky" ? { ...box, y1: box.y1 + type.tail } : { ...box, y0: box.y0 - type.tail } };
}

/**
 * How long they stand, in steps (60 a second). He is playing, and reads in glances: a second to look up, then four steps a letter, fifteen
 * letters a second, what a film's subtitles are held to. With another sign waiting they give way once they could have been read by somebody
 * who does nothing else, seventeen letters a second (`soon`), and never in under a second and a half.
 */
export const TIME = { look: 60, each: 4, soon: 3.5, least: 90 };
const letters = (lines: readonly string[]) => lines.join(" ").length;
/** The steps a sign's words stand from when they came up. */
export const stayOf = (lines: readonly string[]) => TIME.look + TIME.each * letters(lines);
/** The fewest they stand when the next sign waits: read whole. */
export const wholeOf = (lines: readonly string[]) => Math.max(TIME.least, Math.ceil(TIME.soon * letters(lines)));

/** The place's name has its place first, but gives way to a sign that waits after this many steps, and is a quarter of a second in going. */
export const NAME = { least: 75, going: 15 };

/** He reads a sign he stands at: standing still this long at the next one, its words come at once; and see `met` in the reader. */
const STANDS = 60;
/** A quiet sign's words come once he has stood by it this long, half a second: somebody who runs past has not (order 150). */
export const LINGERS = 30;
/** Between one sign's words and the next's, steps: a change is seen as one. */
const GAP = 10;
/** Words that had to step out of the way come back once it has been clear this long; and are given up after so long away. */
const BACK = 12;
const GONE = 360;
/** A sign that could not speak within eleven seconds of his passing it is let be: it is long behind him. */
const LATE = 660;

/** A sign as he runs by it: which, and its words. `turned`: they stand in the other place than this screen's own (`LOW`, `HIGH`). */
export interface Sign {
  i: number;
  lines: string[];
  turned?: boolean;
  /** It warns of what is just ahead (`SignDef.warns`): it need not wait until one that only tells has been read. */
  warns?: boolean;
  /** It speaks only to whoever stops at it, or is carried past it standing (`SignDef.quiet`, order 150). */
  quiet?: boolean;
}

/** What the page asks with every frame. */
export interface Ask {
  /** The sign he is at, or none. */
  at: Sign | null;
  steps: number;
  /** Something else has the words (a boss, a talk panel, a gift, a card, a shut door): the signs' go at once. */
  cut: boolean;
  /** Cut by the raven's call or his talk (order 151): words he has had time for do not come back after it, far from their sign. */
  raven?: boolean;
  /** The place's name is up: a sign waits for it. */
  wait: boolean;
  /** He stands still. */
  still: boolean;
  /** On something that carries him past (order 151): that is no stopping at a sign that keeps quiet. */
  rides?: boolean;
  home: Place;
  /** Whether words at a place would lie over anything he needs there; `near`, with a little to spare; `rests`, he stands reading: ledges not asked. */
  met: (place: Place, lines: readonly string[], near: boolean, rests: boolean) => boolean;
}

/** What is up: a sign's words, where, and how many steps they have been seen (`seen`), since `from`. */
export interface Up {
  sign: Sign;
  place: Place;
  from: number;
  seen: number;
  /** They have moved to the other place, once, for something that came there. */
  moved: boolean;
  /** Steps they have been away for something that came (0: they are up). */
  away: number;
  clear: number;
}

/**
 * Whose words are up. One sign at a time: the next waits until the one before could have been read (`wholeOf`), or until he stands still at
 * it. A sign's words stand while he is at it and until they have been seen for `stayOf`. Where he or anything he needs comes to them they
 * move once to the other place, if this screen has another (the sky is none on a phone on its side); else they step out of the way and
 * come back when it has gone by, and only the time they are seen counts. What a boss cuts off before it could be read comes back once,
 * when the boss has said its words. A sign that warns waits less (order 137): one that only tells gives way to it once it has been up as
 * long as any sign must be (`TIME.least`), read or not; and a warning that waits is not pushed out by one that only tells. A quiet sign (order
 * 150, ADR 0138) is as if it were not there until he has stood by it for `LINGERS`, and has done once he leaves it.
 */
export function reader() {
  let up: Up | null = null;
  let next: Sign | null = null;
  let stood = 0;
  /** The quiet sign he stands by, and for how many steps. */
  let by = -1;
  let lingers = 0;
  let last = -1;
  let ended = -GAP;
  /** The step he was last at the sign that waits. */
  let passed = 0;
  /** The sign whose words have come back after a boss already. */
  let again = -1;
  return {
    /** The sign that waits its turn. */
    get next() {
      return next;
    },
    /** The words whose turn it is, though they may be away. */
    get turn() {
      return up;
    },
    /** What is shown this frame: null while nothing is, or while the words are away. */
    step(q: Ask): Up | null {
      const { steps } = q;
      const went = last < 0 ? 0 : Math.max(0, steps - last);
      last = steps;
      let { at } = q;
      if (at?.quiet) {
        lingers = q.still && !q.rides ? (by === at.i ? lingers + went : 0) : by === at.i && lingers >= LINGERS ? lingers : 0;
        by = at.i;
        if (lingers < LINGERS && up?.sign.i !== at.i) at = null;
      } else by = -1;
      if (q.cut) {
        if (up && !next && up.seen < (q.raven ? TIME.least : wholeOf(up.sign.lines)) && again !== up.sign.i) (next = up.sign), (again = next.i), (passed = steps);
        return (up = null);
      }
      if (at && at.i !== up?.sign.i && !(next?.warns && !at.warns && next.i !== at.i)) (next = at), (passed = steps);
      else if (next && steps - passed > LATE) next = null;
      stood = at && q.still ? stood + went : 0;
      if (up) {
        if (up.away) up.away += went;
        else up.seen += went;
        const here = at?.i === up.sign.i;
        const due = up.sign.quiet || (next?.warns && !up.sign.warns) ? TIME.least : next ? wholeOf(up.sign.lines) : stayOf(up.sign.lines);
        if (up.away > GONE || (!here && up.seen >= due) || (next && next.i === at?.i && stood >= STANDS)) (up = null), (ended = steps);
      }
      // Standing at it a second, he is reading: what he could land on next may lie behind its words until he moves.
      const met = (p: Place, near: boolean) => q.met(p, (up?.sign ?? next)!.lines, near, stood >= STANDS && at?.i === (up?.sign ?? next)!.i);
      if (up && up.away) {
        up.clear = met(up.place, true) ? 0 : up.clear + went;
        if (up.clear >= BACK) up.away = 0;
      } else if (up && met(up.place, false)) {
        const to = up.place === "sky" ? "foot" : "sky";
        if (!up.moved && (q.home === "sky" || up.sign.turned) && !met(to, true)) Object.assign(up, { place: to, moved: true });
        else Object.assign(up, { away: 1, clear: 0 });
      }
      if (!up && next && !q.wait && steps - ended >= GAP) {
        const other: Place = q.home === "sky" ? "foot" : "sky";
        // Its own place first, then the other; on a phone on its side only the signs whose place it is go up into the sky.
        const two: Place[] = next.turned ? [other, q.home] : q.home === "sky" ? [q.home, other] : [q.home];
        const place = two.find((p) => !met(p, true));
        if (place) (up = { sign: next, place, from: steps, seen: 0, moved: false, away: 0, clear: 0 }), (next = null);
      }
      return up && !up.away ? up : null;
    }
  };
}

/** A box of the world, pixels. */
export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

/**
 * What he needs to see, world pixels: himself, every enemy and everything thrown; the rune, the bracteate, the cheese and the shield; the
 * coins within six tiles of him (one far over him may lie behind the words); and what he can land on next: every top within a jump's
 * height of his feet, as far as he gets in that jump, and what is under him as he falls, or under an edge he is about to go over.
 */
export function needs(p: Play, him: { x: number; y: number }): [what: string, box: Rect][] {
  const cx = him.x + PLAYER.w / 2;
  const feet = him.y + PLAYER.h;
  const out: [string, Rect][] = [["him", { x: him.x - 2, y: him.y - 4, w: PLAYER.w + 4, h: PLAYER.h + 4 }]];
  // An enemy is drawn a quarter larger than its box: two pixels round it is the picture (`covers` in main.ts).
  for (const e of p.enemies) if (e.alive) out.push(["an enemy", { x: e.x - e.w / 2 - 2, y: e.y - e.h - 3, w: e.w + 4, h: e.h + 3 }]);
  const boss = p.troll && p.def.trollRules ? p.def.trollRules.box(p.troll) : null;
  if (boss) out.push(["an enemy", boss]);
  else if (p.boss) {
    const t = p.boss.rules.top(p.boss.state);
    out.push(["an enemy", { x: t.x - (t.w ?? 32) / 2, y: t.y, w: t.w ?? 32, h: 2 * TILE }]);
  }
  for (const s of p.shots) out.push(["something thrown", { x: s.x - 4, y: s.y - 4, w: 8, h: 8 }]);
  for (const b of [p.runeAt === null && p.rune, p.bracteateAt === null && p.bracteate, p.cheese?.at === null && p.cheese.box, p.giftAt === null && p.gift]) if (b) out.push(["a thing to take", b]);
  for (const c of p.skilling) if (c.at === null && Math.hypot(c.box.x - him.x, c.box.y - him.y) < 6 * TILE) out.push(["a coin", c.box]);
  const tops: Omit<Rect, "h">[] = [];
  const m = p.map;
  const stands = (c: number, r: number) => (m.isSolid(c, r) || m.isOneWay(c, r)) && !m.isSolid(c, r - 1);
  const c0 = Math.max(0, Math.floor((cx - 2 * LEAP.across) / TILE));
  const c1 = Math.min(m.cols - 1, Math.floor((cx + 2 * LEAP.across) / TILE));
  for (let r = Math.max(1, Math.floor((feet - LEAP.up) / TILE)); r < Math.min(m.rows, Math.ceil((feet + FALL) / TILE)); r++)
    for (let c = c0; c <= c1; c++) {
      if (!stands(c, r)) continue;
      const from = c;
      while (c <= c1 && stands(c, r)) c++;
      tops.push({ x: from * TILE, y: r * TILE, w: (c - from) * TILE });
    }
  for (const g of extraGround(p)) tops.push({ x: g.x, y: g.y, w: g.w });
  // Where he comes down if he goes on: under him as he falls, or under the edge ahead he is about to go over.
  const dir = p.body.facing > 0 ? 1 : -1;
  const on = p.body.onGround ? tops.find((t) => Math.abs(t.y - feet) < 2 && cx > t.x - 8 && cx < t.x + t.w + 8) : undefined;
  const edge = on ? (dir > 0 ? on.x + on.w : on.x) : p.body.onGround ? NaN : cx;
  const over = (edge - cx) * dir <= LEAP.edge ? edge : NaN;
  // Two tiles on, and a third of what he falls: he goes on as he comes down. Of what is there, the first he would meet at each place.
  const under = new Set<(typeof tops)[number]>();
  if (Number.isFinite(over))
    for (let x = -TILE; x <= 2 * TILE + FALL / 3 + TILE; x += TILE / 2) {
      let first: (typeof tops)[number] | null = null;
      for (const t of tops) if (t.y > feet && (t.y - feet) / 3 >= x - 3 * TILE && over + dir * x >= t.x && over + dir * x <= t.x + t.w && (!first || t.y < first.y)) first = t;
      if (first) under.add(first);
    }
  for (const t of tops) {
    const dy = t.y - feet;
    if (Math.abs(dy) < 1 && cx > t.x && cx < t.x + t.w) continue;
    const more = Math.max(0, dy) / 2;
    const [ahead, behind] = dir > 0 ? [t.x - cx, cx - t.x - t.w] : [cx - t.x - t.w, t.x - cx];
    const jumped = dy >= -LEAP.up && dy <= LEAP.down && ahead <= LEAP.across + more && behind <= LEAP.back + more;
    if (jumped || under.has(t)) out.push(["a ledge", { x: t.x, y: t.y - 1, w: t.w, h: 5 }]);
  }
  return out;
}
/** A jump, pixels: 46 up, and at a full run 90 across; and how near an edge ahead he is about to go over it (a third of a second at a run). */
const LEAP = { up: 48, across: 90, back: 32, down: 44, edge: 32 };
/** How far under him he looks for where a fall ends. */
const FALL = 16 * TILE;
/** The little to spare round what he needs when words come up, or come back (world pixels). */
export const NEAR = 6;

/**
 * The signs whose words stand in the other place than their screen's own, by level, counted from the left. `LOW`: their way goes up into
 * the sky over them, and where a screen has its sky (`homeOf`) they stand at the foot. `HIGH`: their way goes down, or along something
 * low, and on a phone on its side they stand in the sky.
 */
export const LOW: Record<string, readonly number[]> = { langkaia: [3], akershus: [1], slottet: [0], holmenkollen: [3], stortinget: [0], ekeberg: [1, 3], vigelandsparken: [2] };
export const HIGH: Record<string, readonly number[]> = { akerselva: [0, 1, 2], bygdoy: [1], slottet: [2], ekeberg: [0], radhuset: [3] };
export const isTurned = (id: string, i: number, home: Place) => !!(home === "sky" ? LOW : HIGH)[id]?.includes(i);
/** Whether he is at a sign (his middle and his feet, world pixels): within 28 px of it, standing or in a jump over it. */
export const isAt = (cx: number, feet: number, s: { x: number; bottom: number }) => Math.abs(cx - s.x) < 28 && feet - s.bottom < 8 && feet - s.bottom > -64;
