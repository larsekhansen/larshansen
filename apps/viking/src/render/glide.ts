import type { Stage } from "@larshansen/pixelkit/stage";
import { view } from "@larshansen/pixelkit/paint";
import { PACE } from "../alive/comes";
import { RISE } from "../alive/midground";
import type { LevelDef } from "../levels/types";
import { farDown } from "./farpass";

// The far layers between two whole pixels while the view goes up or down (order 138, ADR 0117). Each layer is drawn on whole pixels and its
// canvas moved by what is left: across, by what is left of the layer's own place; up and down it was by what is left of the *street's*. A
// layer that takes a tenth of the view's rise stood still for ten rows and was moved a pixel's worth down and up again over each of them:
// whenever the camera eased on to a ledge, all the hills shivered. While the view moves each canvas is moved by what is left of its own
// share; at rest it lies where it always has, so a still picture is as it was. From the one to the other it goes a tenth of a pixel a frame.

/** What the camera last did (`glideOn`): whether it goes up or down, for how long (sixtieths of a second), and where he and the layers stand. */
const now = { goes: false, snap: true, frames: 0, nth: 0, top: NaN, x: 0, stands: 0, def: null as LevelDef | null };
/** The view is at rest when it goes less than this (art pixels a sixtieth of a second). */
const REST = 0.02;
/** How fast a canvas goes between its own place and where it lies at rest (the same). */
const SETTLE = 0.1;

/** After each move of the camera: its top now (`top`), where he is across and the height he stands at. `snap`: put there at once, at rest. */
export function glideOn(def: LevelDef, top: number, x: number, stands: number, elapsedMs: number, snap: boolean) {
  const frames = (elapsedMs * 60) / 1000;
  (PACE.n += frames), (PACE.on = !snap && !Number.isNaN(now.top));
  Object.assign(now, { goes: Math.abs(top - now.top) > REST * frames, snap: snap || Number.isNaN(now.top), frames, nth: now.nth + 1, top, x, stands, def });
}

/** How far up the canvas of the layer at `f` (0: the sky's) lies when it is moved by what is left of its own row, art pixels. */
function own(f: number, def: LevelDef): number {
  // The sky is placed on the screen. (Its sun may hang over the far shore instead: it goes with the street then, a whole pixel at a time.)
  if (!f) return 0;
  const share = (1 - f) * RISE.now;
  const up = Math.round(share);
  const { camY, camYf } = view;
  const hangs = def.art.hangs?.[f];
  if (!hangs) return camYf - camY + share - up;
  // Where the level has it on whole pixels, as it draws, and where it would be with none: asked with the camera as the layer is drawn.
  const down = farDown(now.stands, def);
  const row = (cam: number) => ((view.camY = cam), hangs(now.x, now.stands) - cam);
  const drawn = Math.round(row(camY + down + up));
  const exact = row(camYf + down + share);
  view.camY = camY;
  return drawn - exact;
}

/** A canvas of the page's: its layer's speed, how far it lies from its own place, and the move of the camera that was reckoned in (-1: none yet). */
interface Lies {
  f: number;
  off: number;
  nth: number;
}
const lies = new Map<HTMLCanvasElement, Lies>();

/** How far up a canvas is moved, art pixels: what is left of the street's row at rest, of its own on the way. */
export function left(c: Lies | undefined): number {
  const street = view.camYf - view.camY;
  if (!c || !now.def || view.reduced || c.f >= 1) return street;
  const mine = own(c.f, now.def);
  const rest = now.goes ? 0 : street - mine;
  const most = c.nth === now.nth ? 0 : now.snap || c.nth < 0 ? Infinity : SETTLE * now.frames;
  c.nth = now.nth;
  c.off += Math.max(-most, Math.min(most, rest - c.off));
  return mine + c.off;
}

/** The kit's nudge with each far canvas's own rest up and down, put on the page's stage once. */
export function glide(kit: Stage) {
  if (kit.nudge === nudge) return;
  lies.clear();
  for (const [canvas, f] of [[kit.px, 0] as const, ...kit.depths.map((d) => [d.canvas, d.factor] as const)]) lies.set(canvas, { f, off: 0, nth: -1 });
  kit.nudge = nudge;
}
function nudge(canvas: HTMLCanvasElement, x: number) {
  const css = (art: number) => Math.round(art * view.k) / view.dpr;
  canvas.style.transform = `translate3d(${-css(x)}px, ${-css(left(lies.get(canvas)))}px, 0)`;
}
