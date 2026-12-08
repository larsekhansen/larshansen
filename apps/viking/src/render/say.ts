// A bubble's words fitted to the screen (order 60). The kit draws each line of a bubble as a plate of its own, stacked upwards,
// centred over who speaks and slid along to stay on the screen and off its safe sides; it does not break a line, and a line wider
// than the screen ran off its right edge (Gamle Oslo's first sign at 390 wide, found by order 59; forty lines in all at a phone's
// sizes in some font). Here a line too wide for the room is broken into as few lines as fit, never inside a word: at the end of a
// sentence, a colon or a comma where it can, else where the lines come out most even. Every word stays as it is written, in the
// order it is written; a line that fits is left whole. Pure: the page measures with the bubble's font (`render/feel.ts`), the
// tests with a table of the widest font the game is seen in here.

/** A plate's padding, left and right together (the kit's `bubble`: its words' width and 18). */
export const PLATE_PAD = 18;
/** From the screen's edge (and its safe sides) to a plate (the kit's `bubble`). */
export const PLATE_EDGE = 6;

/** The words of `line` broken into as few lines as fit `room` CSS pixels each (with a plate's padding), and no breaks in words. */
export function fitLine(line: string, room: number, measure: (t: string) => number): string[] {
  const fits = (t: string) => measure(t) + PLATE_PAD <= room;
  if (fits(line)) return [line];
  const words = line.split(" ");
  const n = words.length;
  // best[i]: the least cost of breaking words[i..] into lines that fit, and where its first line ends.
  const cost: number[] = new Array(n + 1).fill(Infinity);
  const next: number[] = new Array(n + 1).fill(n);
  cost[n] = 0;
  const join = (i: number, j: number) => words.slice(i, j).join(" ");
  for (let i = n - 1; i >= 0; i--)
    for (let j = i + 1; j <= n; j++) {
      const t = join(i, j);
      // A word wider than the room stands alone on its line (it cannot be broken); otherwise a line must fit.
      if (j > i + 1 && !fits(t)) break;
      const slack = Math.max(0, room - PLATE_PAD - measure(t));
      // Fewest lines first, then lines as even as they can be (the room each leaves, squared, the last line's too); a break after
      // a sentence's end costs a quarter of that, after a colon or a semicolon less than two thirds, after a comma three quarters.
      const mark = j === n ? 1 : /[.!?]$/.test(words[j - 1]) ? 0.25 : /[:;]$/.test(words[j - 1]) ? 0.6 : /,$/.test(words[j - 1]) ? 0.75 : 1;
      const c = 1e6 + slack ** 2 * mark + cost[j];
      if (c < cost[i]) {
        cost[i] = c;
        next[i] = j;
      }
    }
  const out: string[] = [];
  for (let i = 0; i < n; i = next[i]) out.push(join(i, next[i]));
  return out;
}

/** Every line of a bubble fitted to `room` (`fitLine`), in order. */
export function fitLines(lines: readonly string[], room: number, measure: (t: string) => number): string[] {
  return lines.flatMap((l) => fitLine(l, room, measure));
}

/** The room a bubble's plate has across a screen `w` CSS pixels wide with these safe sides. */
export const roomAcross = (w: number, safe: { left: number; right: number }) => w - 2 * PLATE_EDGE - safe.left - safe.right;

/** A rectangle of the screen, CSS pixels, by its edges. */
export interface Box {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
}

/** What a stack of plates keeps to: the screen's width, its safe sides, the bar's foot and the screen's foot (CSS pixels). */
export interface Across {
  w: number;
  left: number;
  right: number;
  bar: number;
  h?: number;
}

/** A bubble's lines and where the kit puts them: their middle and the last line's foot (CSS pixels). */
export interface Placed {
  lines: string[];
  cx: number;
  foot: number;
}

const meet = (p: Box, q: Box) => p.x0 < q.x1 && q.x0 < p.x1 && p.y0 < q.y1 && q.y0 < p.y1;
const overlap = (p: Box, q: Box) => Math.max(0, Math.min(p.x1, q.x1) - Math.max(p.x0, q.x0)) * Math.max(0, Math.min(p.y1, q.y1) - Math.max(p.y0, q.y0));

/**
 * The plates of a stack of lines as the kit's `drawOverlay` draws them: each line its own plate `widths[i]` wide, centred on `cx` and
 * slid along to stay on the screen and off its safe sides, the last line's foot at `foot`, each line `plateH` tall and four apart.
 */
export function stack(widths: readonly number[], cx: number, foot: number, plateH: number, a: Across): Box[] {
  const last = widths.length - 1;
  return widths.map((w, i) => {
    const x0 = Math.max(PLATE_EDGE + a.left, Math.min(a.w - w - PLATE_EDGE - a.right, cx - w / 2));
    const y1 = foot - (last - i) * (plateH + 4);
    return { x0, y0: y1 - plateH, x1: x0 + w, y1 };
  });
}

/** A bubble's plates where it is placed, measured. */
export const platesOf = (p: Placed, measure: (t: string) => number, plateH: number, a: Across) => stack(p.lines.map((l) => measure(l) + PLATE_PAD), p.cx, p.foot, plateH, a);

/**
 * Where a bubble's lines stand so its top line is clear of the bar (CSS pixels), from where they were asked for (`at`, its lines
 * fitted across already). Clear already: where they were. Else lowered to four pixels under the bar's foot, as far as their foot
 * stays over his head (`him`, his box on the screen). Where that is not far enough (a short phone on its side, where the pad lifts
 * him up the screen and two lines over his head reach the bar), they stand beside him from four pixels under the bar down, fitted
 * again to the room between him and the screen's edge, clear of the pad's controls (`keepOff`): on the side of who speaks where that
 * has the room (under it, behind him: `facing` the way he faces), else the other. Where neither has, as low as over his head goes.
 */
export function placed(at: Placed, measure: (t: string) => number, plateH: number, a: Across, him: Box, facing: number, keepOff: readonly Box[] = []): Placed {
  const plates = platesOf(at, measure, plateH, a);
  if (!plates.length) return at;
  const want = a.bar + 4 - Math.min(...plates.map((p) => p.y0));
  if (want <= 0) return at;
  if (him.y0 - at.foot >= want) return { ...at, foot: at.foot + want };
  const left = PLATE_EDGE + a.left;
  const right = a.w - PLATE_EDGE - a.right;
  // On the side of who speaks (the sign, the mound), so the words go with it; under it, behind him.
  const mid = (him.x0 + him.x1) / 2;
  const first = Math.abs(at.cx - mid) > 4 ? Math.sign(at.cx - mid) : facing > 0 ? -1 : 1;
  for (const side of [first, -first]) {
    let x0 = side < 0 ? left : him.x1 + 4;
    let x1 = side < 0 ? him.x0 - 4 : right;
    // Narrowed to end before a control it would reach (the pad's slot over the jump, on its side), and fitted again.
    for (let tries = 0; tries < 3 && x1 - x0 >= measure("nine lett") + PLATE_PAD; tries++) {
      const lines = fitLines(at.lines, x1 - x0, measure);
      const there = { lines, cx: (x0 + x1) / 2, foot: a.bar + lines.length * (plateH + 4) };
      // Never off the screen's foot: a narrower room only makes it taller.
      if (there.foot > (a.h ?? Infinity)) break;
      const plates = platesOf(there, measure, plateH, a);
      const hit = keepOff.find((k) => plates.some((p) => meet(p, k)));
      if (!hit && !plates.some((p) => meet(p, him))) return there;
      if (!hit) break;
      if (side > 0) x1 = Math.min(x1, hit.x0 - 4);
      else x0 = Math.max(x0, hit.x1 + 4);
    }
  }
  return { ...at, foot: at.foot + Math.max(0, him.y0 - at.foot) };
}

/**
 * Of the places a bubble could stand in (each `Placed`), the first whose plates meet nothing in `keepOff` and stand clear of the bar;
 * where every one meets something, the one that covers least of them. `prefer`: the one it stood in before, kept while it is clear.
 */
export function clearest(choices: readonly Placed[], measure: (t: string) => number, plateH: number, keepOff: readonly Box[], a: Across, prefer = -1): number {
  let best = 0;
  let least = Infinity;
  const hits = choices.map((c) => {
    let hit = 0;
    for (const p of platesOf(c, measure, plateH, a)) {
      for (const k of keepOff) hit += overlap(p, k);
      if (p.y0 < a.bar) hit += (Math.min(a.bar, p.y1) - p.y0) * (p.x1 - p.x0);
    }
    return hit;
  });
  // The place it stood in the frame before, while that is still clear: words do not jump about as he moves.
  if (prefer >= 0 && prefer < choices.length && hits[prefer] === 0) return prefer;
  hits.forEach((hit, i) => {
    // Clear beats any overlap; between two that both meet something, the earlier unless the later covers half a pixel less.
    if (hit === 0 ? least > 0 : hit < least - 0.5) {
      least = hit;
      best = i;
    }
  });
  return best;
}

/** A boss's top as the page reads it (world pixels): its middle, its top, its width. */
export interface Top {
  x: number;
  y: number;
  w: number;
}

/** How a boss's words are measured and put on the screen: the bubble's measure, the kit's board width, world to screen. */
export interface Measures {
  measure: (t: string) => number;
  /** The kit's `boardWidth` (art pixels): what the page has always stood a boss's words beside it by. */
  board: (t: string) => number;
  x: (wx: number) => number;
  y: (wy: number) => number;
  plateH: number;
  a: Across;
}

/**
 * Where a boss's words stand (world pixels, the anchor the kit's bubble takes, and the lines): beside its head on the side away from
 * him (the page's rule since order 13), on his side, over its head, and high over it just under the bar; first as the lines came
 * (fitted across the screen), then each line broken to half the screen's room. The first of these whose plates meet neither him
 * (`him`, his top left, and `body`, his size), its head (a tile deep), the pad's controls (`pad`) nor the bar; else the one that
 * covers least (`clearest`). Where the first is clear, it is where the page has always put them.
 */
export function besideBoss(lines: readonly string[], top: Top, him: { x: number; y: number }, body: { w: number; h: number }, m: Measures, pad: readonly Box[], prefer = -1): { x: number; y: number; lines: string[]; at: number } {
  const half = fitLines(lines, (m.a.w - m.a.left - m.a.right) / 2, m.measure);
  const keep = [
    { x: him.x - 2, y: him.y - 4, w: body.w + 4, h: body.h + 4 },
    { x: top.x - top.w / 2, y: top.y, w: top.w, h: 16 }
  ].map((r) => ({ x0: m.x(r.x), y0: m.y(r.y), x1: m.x(r.x + r.w), y1: m.y(r.y + r.h) }));
  const side = him.x + body.w / 2 <= top.x ? 1 : -1;
  const away = m.x(him.x + body.w / 2) < m.a.w / 2 ? 1 : -1;
  // The world's y for a foot on the screen (the screen's y is the world's, moved and scaled).
  const world = (foot: number) => (foot + 8 - m.y(0)) / (m.y(1) - m.y(0));
  const worldX = (x: number) => (x - m.x(0)) / (m.x(1) - m.x(0));
  const spots: { x: number; y: number; lines: string[] }[] = [lines, half].flatMap((ls) => {
    const wide = Math.max(...ls.map(m.board)) + 6;
    // High, just under the bar, over its head.
    const high = { x: top.x, y: world(m.a.bar + ls.length * (m.plateH + 4)), lines: [...ls] };
    return [...[side, -side, 0].map((s) => ({ x: top.x + s * (top.w / 2 + 6 + wide / 2), y: s ? top.y + 2 : top.y, lines: [...ls] })), high];
  });
  // Last, high beside him, in the room between him and the screen's side, away from him first, the lines fitted to it.
  const hx0 = m.x(him.x - 2) - 4;
  const hx1 = m.x(him.x + body.w + 2) + 4;
  for (const s of [away, -away]) {
    const x0 = s < 0 ? PLATE_EDGE + m.a.left : hx1;
    const x1 = s < 0 ? hx0 : m.a.w - PLATE_EDGE - m.a.right;
    if (x1 - x0 < m.measure("nine lett") + PLATE_PAD) continue;
    const ls = fitLines(lines, x1 - x0, m.measure);
    spots.push({ x: worldX((x0 + x1) / 2), y: world(m.a.bar + ls.length * (m.plateH + 4)), lines: ls });
  }
  const i = clearest(spots.map((p) => ({ lines: p.lines, cx: m.x(p.x), foot: m.y(p.y) - 8 })), m.measure, m.plateH, [...keep, ...pad], m.a, prefer);
  return { ...spots[i], at: i };
}

// --- How long a sign's words stay (order 75) ----------------------------------------------------------------------------------------

/**
 * A sign speaks while he stands within 28 px of it (`render` in `main.ts`); at a full run that was 35 steps with the classic body and 28
 * with the snappy one, under half a second (order 74's walk). Once it has begun to speak its words stay up, though he runs on, for a
 * time that fits their length: 90 steps (a second and a half) at least, and 3.6 steps (60 ms) a character beyond 20, at most 240 (four
 * seconds). Steps of the page (60 a second), counted from the step it began to speak.
 */
export const STAY = { least: 90, from: 20, each: 3.6, most: 240 };
/** The steps a sign's words stay up from when it began to speak, by their characters (every line's, as shown). */
export const stayOf = (lines: readonly string[]) => Math.round(Math.min(STAY.most, STAY.least + STAY.each * Math.max(0, lines.join("").length - STAY.from)));

/** A bubble as the page hands it to the kit (world pixels: its anchor's middle and foot), for `lingering`. */
interface Said {
  x: number;
  y: number;
  lines: string[];
}

/**
 * Whether a bubble's words stand clear where they were said (order 75: a sign's words kept up after he has passed it): its plates as
 * the kit stacks them there, unmoved (`placed` would move them only to clear the bar), none under the bar, none over a control of the
 * pad (`keepOff`), none past the screen's foot. (Over him they may be: he is drawn in front of a bubble's plates.)
 */
export function standsClear(at: Placed, measure: (t: string) => number, plateH: number, a: Across, keepOff: readonly Box[] = []): boolean {
  return platesOf(at, measure, plateH, a).every((p) => p.y0 >= a.bar + 4 && p.y1 <= (a.h ?? Infinity) && !keepOff.some((k) => meet(p, k)));
}

/**
 * The words of the sign he last stood at, kept up after he has passed it (order 75): `said` is what the page would show this frame,
 * `sign` the sign's bubble it made this frame if he stands at one (null if not), `steps` the page's step, `other` true when something
 * else has the words (a talk panel, a hint, a door, a card), and `clear` whether the kept words still stand clear where they were said
 * (`standsClear`: of the bar, the pad and the screen's foot). While nothing else speaks and they stand clear, the sign's words stay where
 * they were said (on the sign, not on him) until `stayOf` has run from the step it began to speak; then they go at once, as a sign's
 * always went (no bubble fades). Anything else that speaks (the next sign, a boss, a talk panel, the shield given, a card) takes the
 * words at once and the kept ones are forgotten, as they are once the bar or the pad would cover them or the screen's foot cut them:
 * never two texts at once, never words under the bar or a button. If he jumps up into them he is drawn in front of them, as in front of
 * any bubble. The same with reduced motion. Undo: the page's one line that asks it.
 */
export function lingering() {
  let kept: { b: Said; until: number } | null = null;
  return <B extends Said>(said: B | null, sign: B | null, steps: number, other: boolean, clear: (b: B) => boolean = () => true): B | null => {
    if (other || (said && said !== sign)) {
      kept = null;
      return said;
    }
    if (said) {
      // The same sign speaking on keeps the step it began; another starts its own time.
      if (!kept || kept.b.x !== said.x || kept.b.y !== said.y) kept = { b: said, until: steps + stayOf(said.lines) };
      else kept.b = said;
      return said;
    }
    if (kept && steps < kept.until && clear(kept.b as B)) return kept.b as B;
    kept = null;
    return null;
  };
}
