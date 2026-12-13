import { R, ctx, lights } from "@larshansen/pixelkit/paint";
import { PALETTE } from "@larshansen/pixelkit/palette";
import type { Enemy, Shot } from "../game/enemies";
import type { Play } from "../game/play";
import { runeCells } from "../game/runecells";
import { RUNE_CHARS, type RuneChar } from "../game/runes";
import type { View } from "../levels/types";
import { glows } from "../alive/glamour";
import { runeRim, takeLines } from "../alive/things";
import { drawCheese, drawSkilling } from "./pickups";
import { eyes, ringCount, rings, ringsTo } from "./sprite";
import { hazardEdge } from "./stand";
import { standTops } from "./tiles";

// The page's own drawing after dusk and of the rune's flight, which `main.ts` drew until order 33: here, in `feel`'s file (the
// first scene waits for it), they leave the first script room and the reduced-motion test can draw them. Without `feel`'s file
// (ADR 0053, amended) nothing of this is drawn: the level still starts and every solid thing is drawn plainly.

/** Eye-shine: the one bright pixel that answers a light in the dark. */
export const EYE_SHINE = "#fff1c2";

/** What the page draws for these: an enemy in its look and outline, something thrown, the paint on what he stands on; and whether the level's bracteate was found on an earlier visit (only its pale ring hangs there). */
export interface PageDrawing {
  foe(e: Enemy, v: View): void;
  thrown(s: Shot, v: View): void;
  standing(v: View): void;
  owned?(): boolean;
}

/**
 * Something thrown that has just struck him (order 76): the rules take it away on the step it hits him, so the picture of the hit
 * (held four steps, ADR 0040) showed him hurt by nothing, the snowball or the bolt gone a step before it met him. It is drawn where
 * it struck him on that step and the two after (feel's `react` notes it), and then is gone. Drawing only.
 */
export const struck: { s: Shot | null; at: number } = { s: null, at: -99 };
/** How many steps it is drawn where it struck him. */
export const STRUCK_STEPS = 3;
/** What is thrown, as the page draws it: what is in flight, and what has just struck him. */
export function shotsOf(p: Play): readonly Shot[] {
  return struck.s && p.t - struck.at >= 0 && p.t - struck.at < STRUCK_STEPS ? [...p.shots, struck.s] : p.shots;
}

/**
 * After dusk the street layer has the night's tint over it, and a pigeon on dark planks is a dark shape on dark.
 * So what moves keeps the light of its outline (order 22: the warning red round what can hurt him, the calm pale
 * round what cannot), what can hurt him is a little lighter than its tinted self, with eye-shine where it has
 * eyes; the hazards get a lit edge; what he takes has a line of the level's dark round it (order 40) and the skilling and the
 * cheese shine nearly as by day; what he can stand on keeps the light of its paint. In a level under the trees, the dark that
 * comes after covers all of it but the lamp's circle.
 */
export function afterDark(p: Play, v: View, page: PageDrawing) {
  const street = ctx();
  // A little of their own light back: the shapes drawn again, faint, over their tinted selves.
  street.globalAlpha = 0.25;
  const noted = ringCount();
  for (const e of p.enemies) if (e.alive) page.foe(e, v);
  for (const s of shotsOf(p)) page.thrown(s, v);
  ringsTo(noted);
  // What he takes keeps a line of the level's dark round it (order 40): against an evening sky it was warm on warm.
  street.globalAlpha = 1;
  takeLines(p, v.sky.phase, !!page.owned?.());
  // The rune's stone a pale rim on its lit side (order 41): its own edge is dark, and on the night's dark ground it was lost.
  // (Where the page draws it: free of its troll or its boss, not yet taken. `runeFree` is the first script's; not imported, so it exports no more.)
  if (p.rune && p.runeAt === null && p.def.rune >= 0 && (!p.troll || p.troll.phase === "stone") && (!p.boss || p.boss.rules.beaten(p.boss.state))) runeRim(p.rune.x, p.rune.y, p.t, p.def.rune);
  street.globalAlpha = 0.8;
  p.skilling.forEach((s, i) => s.at === null && drawSkilling(s.box.x + 1, s.box.y + 1, p.t, i));
  if (p.cheese && p.cheese.at === null) drawCheese(p.cheese.box.x, p.cheese.box.y - 2, p.t);
  street.globalAlpha = 0.85;
  for (const h of p.def.hazards ?? []) hazardEdge(h, p.t);
  // What he can stand on keeps the light of its paint.
  page.standing(v);
  standTops(p.map, p.def.art);
  // Every outline drawn on the street this frame, again, alone, over the tint.
  street.globalAlpha = v.sky.phase === "night" ? 0.9 : 0.8;
  // Each invader's glow of its own neon (order 27), under its outline.
  glows(street);
  rings(street);
  street.globalAlpha = 1;
  for (const e of p.enemies) if (e.alive) for (const [x, y] of eyes(e)) R(x, y, 1, 1, EYE_SHINE);
  // What these drew of their own lights (a brazier's glow) has had its turn: it is not drawn twice.
  lights.length = 0;
}

/**
 * The bar's runes in pixels (order 85, ADR 0067; they were strokes): each slot's rune as one path of cells, 7 by 11, as `runeCells` draws
 * it on its stone. With feel's file, which the first scene waits for; without it the slots are drawn plain, lit or not (ADR 0053).
 */
export function barRunes(slots: Element[]) {
  const SVG = "http://www.w3.org/2000/svg";
  slots.forEach((li, i) => {
    if (li.querySelector("svg")) return;
    const svg = document.createElementNS(SVG, "svg");
    svg.setAttribute("viewBox", "0 0 7 11");
    svg.setAttribute("aria-hidden", "true");
    svg.appendChild(document.createElementNS(SVG, "path")).setAttribute("d", runeCells(RUNE_CHARS[i] as RuneChar, 7, 11).flatMap((row, y) => row.map((on, x) => (on ? `M${x} ${y}h1v1h-1z` : ""))).join(""));
    li.appendChild(svg);
  });
}

/**
 * The rune on its way from the level to its slot in the header, on the text canvas `u`: `k` of the way (0 to 1) from `from` to
 * `to` (CSS pixels of the stage), eased, in an arc, shrinking to half its size; `unit` CSS pixels an art pixel.
 */
export function runeFlight(u: CanvasRenderingContext2D, k: number, from: { x: number; y: number }, to: { x: number; y: number }, rune: number, unit: number) {
  const e = k * k * (3 - 2 * k);
  const x = from.x + (to.x - from.x) * e;
  const y = from.y + (to.y - from.y) * e - Math.sin(e * Math.PI) * 60;
  const n = unit * (1 - 0.5 * e);
  u.fillStyle = PALETTE.runeGlow;
  runeCells(RUNE_CHARS[rune] as RuneChar, 9, 11).forEach((row, ry) => row.forEach((on, rx) => on && u.fillRect(x + (rx - 4.5) * n, y + (ry - 5.5) * n, Math.ceil(n), Math.ceil(n))));
}
