import { STAMPS, type Frame } from "@larshansen/pixelkit/frames";
import { SHEETS, type Sheets } from "@larshansen/pixelkit/kept";

// What is painted once is kept and copied (ADR 0036); this is how long it is kept, and the one place that lets it go (order 145, ADR 0125).
//
// Everything painted stands on a shelf under its name, and a shelf knows where he was when it was last asked for. When he comes into another
// level, what was last asked for neither there nor in the one he comes from is let go: a level's own things go two levels on, what every level
// draws stays without anybody saying so, and what the line's map draws stays for good, because he comes back to it after every level. The
// map, a lost life, a restart and the browser's Back let nothing go, nor does going back one level.
//
// The rule for whoever paints something: keep it on a `new Shelf(...)` and never in a `Map` of canvases of your own (`shelf.test.ts` finds
// one), and ask for it by its name each time it is drawn, not once into a constant.

/** The line's map: what is asked for here is everybody's. */
const MAP = "kart";
/** How many canvases are emptied a frame: thousands at once would be a frame he feels. */
const A_FRAME = 32;

/** Where he is; and the last two levels, the one he is in or came out of first. */
let place = "";
let levels = ["", ""];
const shelves: Shelf<unknown, unknown>[] = [];
const going: HTMLCanvasElement[] = [];

/** A canvas nobody will draw again: made one pixel large, some a frame, for a browser frees its pixels then and not when it next clears up. */
export const letGo = (c: HTMLCanvasElement | null | undefined) => void (c && going.push(c));

/** Painted things by name. `empty` is told of each that goes, to let go of its canvases; without it the browser clears them up in its time. */
export class Shelf<K, V> {
  private on = new Map<K, { v: V; at: string }>();
  constructor(private empty?: (v: V) => void) {
    shelves.push(this as Shelf<unknown, unknown>);
  }
  get(k: K): V | undefined {
    const e = this.on.get(k);
    if (e && e.at !== MAP) e.at = place;
    return e?.v;
  }
  has(k: K) {
    return this.get(k) !== undefined;
  }
  set(k: K, v: V) {
    this.on.set(k, { v, at: place });
    return this;
  }
  /** Off the shelf, its canvas as it is: the oldest of a shelf that has a most of its own. */
  delete(k: K) {
    return this.on.delete(k);
  }
  clear() {
    this.on.clear();
  }
  get size() {
    return this.on.size;
  }
  keys() {
    return this.on.keys();
  }
  sweep() {
    for (const [k, e] of this.on)
      if (e.at !== MAP && !levels.includes(e.at)) {
        this.on.delete(k);
        this.empty?.(e.v);
      }
  }
}

STAMPS.kept = new Shelf<Frame, HTMLCanvasElement>(letGo);
/** The kit's sheets of small pieces, a set of them a place: one sheet holds many pieces, so they go together. */
const sets = new Shelf<string, Sheets>((s) => s.sheets.forEach((q) => letGo(q.canvas)));

/** He comes into a place (a level, the line's map), or into it again. */
export function into(id: string) {
  place = id;
  if (id !== MAP && id !== levels[0]) {
    levels = [id, levels[0]];
    for (const s of shelves) s.sweep();
  }
  let set = sets.get(id);
  if (!set) sets.set(id, (set = { sheets: [], at: new Map() }));
  SHEETS.now = set;
}

/** Once a frame, when it is drawn: some of the canvases let go are emptied. */
export function tidy() {
  for (let i = 0; i < A_FRAME && going.length; i++) {
    const c = going.pop()!;
    c.width = c.height = 1;
  }
}
