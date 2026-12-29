import { FEATHERS } from "@larshansen/pixelkit/feather";
import { stamp } from "@larshansen/pixelkit/frames";
import { ctx, target as setTarget, view } from "@larshansen/pixelkit/paint";
import { COIN, ROLES } from "@larshansen/pixelkit/palette";
import { FONT, fontPx, safeSides } from "@larshansen/pixelkit/text";
import { drawGiftPlate, giftPlate, lettered, rowsOf } from "../render/lettering";
import { skiPole } from "./things";
import { Shelf, letGo } from "./shelf";

// The gifts (order 109, ADR 0091, G101): the three things that change his hands, each staged as a moment of its own on order 83's
// machinery (`alive/moments.ts`, ADR 0065). The world stops for a beat, the music and the bed fall away and a sting rises from the theme's
// notes (`gift` in `render/feel.ts`'s voices, the same for every gift, so it is learned as "you got something"); the thing is drawn large
// over the darkened world in its own light, and its name stands on a plate in the game's letters with how to use it in the device's
// words under it (the pad's button lit as it is named). Any press ends it, and does nothing else; or it ends by itself. Once each per
// browser. The rules never wait for it: it is the page's, as a boss's waking is.
//
// - The ski pole: at Holmenkollen's end, between the rune's flight and the card (`toCard` in feel's file), whose line it then says.
// - The shield: at Bygdøy's prow, as he takes it (`ev.gift`); his bubble that said the same is not shown after it.
// - The raven's feather, gold where the bracteate made it gold: as it reaches him outside the mound (`feather` in feel's file); his
//   bubble comes after it, not while the feather falls.

export type GiftKind = "pole" | "shield" | "feather" | "gold";
/** The last thing he played with, as the help line has it (`useDevice` in main.ts): the keys, the touch pad or a game pad. */
export type Device = "key" | "touch" | "pad";

/**
 * A gift's moment, in the page's steps: held two and a half seconds, cut short by a press from half a second; the veil, the thing and its
 * plate coming in over the first `veil` steps, the sting once the music has gone; after the hold the world comes back over `out` steps.
 */
export const GIFT = { steps: 150, least: 30, veil: 8, sting: 12, out: 16 };
/** How dark the world is under a gift (all of it); the boss's Game over dim is 0.45. */
export const VEIL = 0.6;
/** A gift's own light, warm (the golden feather's, its gold). */
const WARM = "#fff1c8";
/** Where each gift is remembered as given (once each per browser): its kinds, a space between. */
export const GIFTS_KEY = "viking.gifts";

/**
 * The plates' words: the name (new, in the voice of the bosses' plates; the feathers' as `levels/kartArt.ts`'s `featherLine` names
 * them) and how to use it on each device, the game's own lines where they are: the pole's the card's (`finishPole`, `finishPoleTouch`
 * in `render/finish.ts`) and the game pad's help (`game/gamepad.ts`); the shield's his words as it is given (`SHIELD_WORDS` in
 * `game/shield.ts`, held to them by `gifts.test.ts`); the feather's `featherLine`'s own ("jump once more in mid-air"), with the key,
 * the pad's button or the game pad's.
 */
export const GIFT_WORDS = {
  nb: {
    pole: { name: "Skistaven", key: "Shift eller X for et kort rykk, også i lufta.", touch: "Rykk-knappen gir et kort rykk, også i lufta.", pad: "B eller RB for et kort rykk, også i lufta." },
    shield: { name: "Skjoldet", key: "Hold pil ned for å løfte det.", touch: "Hold Skjold-knappen for å løfte det.", pad: "Hold ned for å løfte det." },
    feather: { name: "Ravnefjæra", key: "Hopp en gang til i lufta: mellomrom eller pil opp igjen.", touch: "Hopp en gang til i lufta: Hopp igjen.", pad: "Hopp en gang til i lufta: A igjen." },
    gold: { name: "Gullfjæra", key: "Hopp en gang til i lufta: mellomrom eller pil opp igjen.", touch: "Hopp en gang til i lufta: Hopp igjen.", pad: "Hopp en gang til i lufta: A igjen." }
  },
  en: {
    pole: { name: "The ski pole", key: "Shift or X for a short dash, in the air too.", touch: "The Dash button for a short dash, in the air too.", pad: "B or RB for a short dash, in the air too." },
    shield: { name: "The shield", key: "Hold down to raise it.", touch: "Hold the Shield button to raise it.", pad: "Hold down to raise it." },
    feather: { name: "The raven's feather", key: "Jump once more in mid-air: Space or up again.", touch: "Jump once more in mid-air: Jump again.", pad: "Jump once more in mid-air: A again." },
    gold: { name: "The golden feather", key: "Jump once more in mid-air: Space or up again.", touch: "Jump once more in mid-air: Jump again.", pad: "Jump once more in mid-air: A again." }
  }
} satisfies Record<"nb" | "en", Record<GiftKind, { name: string } & Record<Device, string>>>;

/** The touch pad's button each gift names, lit while its plate is up (the dash shown for it, though he has not had it before). */
export const GIFT_BUTTON: Record<GiftKind, "dash" | "down" | "jump"> = { pole: "dash", shield: "down", feather: "jump", gold: "jump" };

// --- Once each per browser --------------------------------------------------------------------------------------------------------

/** Given in this page, where the browser keeps nothing. */
const seen = new Set<string>();
const kept = (): string[] => {
  try {
    return (localStorage.getItem(GIFTS_KEY) ?? "").split(" ").filter(Boolean);
  } catch {
    return [];
  }
};
/** This gift has had its moment in this browser. */
export const given = (k: GiftKind) => seen.has(k) || kept().includes(k);
/** Remembers that this gift has had its moment. */
export function mark(k: GiftKind) {
  seen.add(k);
  try {
    localStorage.setItem(GIFTS_KEY, [...new Set([...kept(), k])].join(" "));
  } catch {
    /* A browser that keeps nothing has it once a page. */
  }
}
/** For the tests: nothing given (written empty, not removed: a stand-in storage another test left may have no `removeItem`). */
export function forget() {
  seen.clear();
  try {
    localStorage.setItem(GIFTS_KEY, "");
  } catch {
    /* nothing kept */
  }
}

/** `?debug&gift=<kind>` (`debug.ts`): a gift's moment asked for, on its own, staged at the loop's next step whatever was given before. */
export const asked: { kind: GiftKind | null } = { kind: null };
export const KINDS: readonly GiftKind[] = ["pole", "shield", "feather", "gold"];

/**
 * The raven's feather is falling to him this frame (`LOOKS.feather`, drawn only while it falls): his bubble waits for its moment. Set as
 * the page draws the feather, read (and cleared) as it places the bubble, later in the same frame.
 */
export const falling: { kind: GiftKind | null } = { kind: null };

// --- The thing large ----------------------------------------------------------------------------------------------------------------

/** The shield's face, from its own file (`game/shield.ts`, fetched with the shield; here when its gift comes). */
let shieldFace: ((x: number, y: number, size?: number) => void) | null = null;
/** Fetches what a gift's drawing needs that is not in this file's chunk (the shield's face); resolved once it is here. */
export function ready(k: GiftKind): Promise<void> {
  if (k !== "shield" || shieldFace) return Promise.resolve();
  return import("../game/shield").then((m) => void (shieldFace = m.drawShieldFace));
}

/** Each gift's figure, art pixels: its size, and how it is drawn with its top left at (0, 0). The game's own figures, unchanged. */
const FIGURES: Record<GiftKind, { w: number; h: number; draw: () => void }> = {
  // The ski pole as he carries it (`skiPole`, `alive/things.ts`): its grip and strap, the shaft, the basket; 3 across, 22 tall.
  pole: { w: 3, h: 22, draw: () => skiPole(1, 1, 20) },
  // The shield seen face on (`drawShieldFace`), 12 across, as it leans at the prow.
  shield: { w: 12, h: 12, draw: () => shieldFace?.(0, 0) },
  // The raven's feather (the kit's `FEATHERS`), 5 x 9, black or gold.
  feather: { w: 5, h: 9, draw: () => stamp(FEATHERS.black, 0, 0) },
  gold: { w: 5, h: 9, draw: () => stamp(FEATHERS.gold, 0, 0) }
};
const drawn = new Shelf<GiftKind, HTMLCanvasElement>(letGo);
/** The ink a figure is outlined in, large (the kit's outline ink): the pole's grey shaft reads against its light. */
const OUTLINE = "#14121a";
/**
 * A gift's figure on a canvas of its own, one pixel an art pixel (drawn by the game's own figure, into it), with a pixel of room round it
 * and an outline of ink in that room wherever the figure has no edge of its own.
 */
function figure(k: GiftKind): HTMLCanvasElement | null {
  const hit = drawn.get(k);
  if (hit) return hit;
  if (k === "shield" && !shieldFace) return void ready(k), null;
  const f = FIGURES[k];
  const c = document.createElement("canvas");
  c.width = f.w + 2;
  c.height = f.h + 2;
  const g = c.getContext("2d")!;
  const was = { g: ctx(), x: view.camX, y: view.camY };
  setTarget(g);
  view.camX = view.camY = -1;
  try {
    f.draw();
  } finally {
    setTarget(was.g);
    view.camX = was.x;
    view.camY = was.y;
  }
  const px = g.getImageData(0, 0, c.width, c.height).data;
  const on = (x: number, y: number) => x >= 0 && y >= 0 && x < c.width && y < c.height && px[(y * c.width + x) * 4 + 3] > 0;
  g.fillStyle = OUTLINE;
  for (let y = 0; y < c.height; y++) for (let x = 0; x < c.width; x++) if (!on(x, y) && (on(x - 1, y) || on(x + 1, y) || on(x, y - 1) || on(x, y + 1))) g.fillRect(x, y, 1, 1);
  drawn.set(k, c);
  return c;
}

/** A rectangle on the screen, CSS pixels. */
export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

/**
 * Where a gift's moment stands on a screen `sw` x `sh` (CSS pixels) with its bar `bar` tall and the touch pad's controls `pad`: the thing
 * at `n` device pixels an art pixel (a whole number of the art pixel `k`, so it is the game's figure scaled by whole pixels, about a
 * quarter of the room's height), and the plate under it; the two together in the middle of the room between the bar and the pad, the
 * plate's width kept between the pad's controls beside it. `plateOf` gives the plate for a room across. Pure, for the tests.
 */
export function giftLayout(
  k: GiftKind,
  sw: number,
  sh: number,
  bar: number,
  pad: readonly Box[],
  safe: { left: number; right: number },
  art: number,
  dpr: number,
  plateOf: (room: number) => { w: number; h: number }
) {
  const top = bar + 8;
  // Upright, the pad is under the picture: the moment stands above it. On its side its controls are at the sides: kept between them.
  const under = sw <= sh ? Math.min(sh - 8, ...pad.map((r) => r.y - 8)) : sh - 8;
  const room = Math.max(40, under - top);
  // The figure with its outline's pixel of room round it.
  const f = { w: FIGURES[k].w + 2, h: FIGURES[k].h + 2 };
  // A whole number of art pixels a figure's pixel, the figure about a quarter of the room's height, no wider than a third of the screen.
  const tall = Math.min(room * 0.28, sh * 0.24) * dpr;
  const n = Math.max(2, Math.min(Math.floor(tall / (f.h * art)), Math.floor((sw * dpr) / 3 / (f.w * art))));
  const thing = { w: (f.w * n * art) / dpr, h: (f.h * n * art) / dpr };
  const across = (y0: number, y1: number) => {
    let x0 = safe.left + 6;
    let x1 = sw - safe.right - 6;
    for (const r of pad) {
      if (r.y > y1 || r.y + r.h < y0) continue;
      if (r.x + r.w / 2 < sw / 2) x0 = Math.max(x0, r.x + r.w + 8);
      else x1 = Math.min(x1, r.x - 8);
    }
    return { x0, x1 };
  };
  const gap = Math.max(10, Math.round(thing.h * 0.18));
  // First as if the whole width were free; then again between the controls beside where the plate came to stand.
  let lane = across(-Infinity, -Infinity);
  let plate = plateOf(lane.x1 - lane.x0);
  for (let i = 0; i < 2; i++) {
    const y = top + Math.max(0, (room - thing.h - gap - plate.h) / 2) + thing.h + gap;
    lane = across(y, y + plate.h);
    plate = plateOf(lane.x1 - lane.x0);
  }
  const y0 = top + Math.max(0, (room - thing.h - gap - plate.h) / 2);
  const mid = (lane.x0 + lane.x1) / 2;
  const px = (v: number) => Math.round(v * dpr) / dpr;
  return {
    n,
    thing: { x: px(mid - thing.w / 2), y: px(y0), w: thing.w, h: thing.h },
    plate: { x: px(mid - plate.w / 2), y: px(y0 + thing.h + gap), w: plate.w, h: plate.h },
    room: lane.x1 - lane.x0
  };
}

/** The words of a gift on a device, in a language. */
export const wordsOf = (k: GiftKind, device: Device, lang: "nb" | "en") => ({ name: GIFT_WORDS[lang][k].name, use: GIFT_WORDS[lang][k][device] });

/**
 * A gift's moment drawn on the text canvas `u` (left at its ratio's scale), `a` its share shown (0 to 1: coming, held, going), `t` its
 * age in steps (the thing's slow float and its glint; none with reduced motion): the veil, the light, the thing, the plate.
 */
export function drawGift(u: CanvasRenderingContext2D, k: GiftKind, words: { name: string; use: string }, bar: number, pad: readonly Box[], a: number, t: number) {
  const dpr = view.dpr;
  const own = lettered();
  const font = fontPx();
  const plateOf = (room: number) => (own ? giftPlate(words.name, words.use, room, font, dpr) : systemPlate(u, words, room, font));
  const at = giftLayout(k, view.cssW, view.cssH, bar, pad, safeSides, view.k, dpr, plateOf);
  const still = view.reduced;
  u.save();
  u.globalAlpha = 1;
  u.fillStyle = `rgba(5, 5, 12, ${(VEIL * Math.min(1, a)).toFixed(3)})`;
  u.fillRect(0, 0, view.cssW, view.cssH);
  // The thing: in its own light (three steps of a disc, whole figure pixels, warm), floating a figure pixel up and down, a glint on it.
  const s = Math.min(1, Math.max(0, a * 1.4 - 0.2));
  u.globalAlpha = s;
  u.setTransform(1, 0, 0, 1, 0, 0);
  const p = at.n * view.k;
  const bob = still ? 0 : Math.round(Math.sin(t * 0.07)) * p;
  const X = Math.round(at.thing.x * dpr);
  const Y = Math.round(at.thing.y * dpr) + bob;
  const W = Math.round(at.thing.w * dpr);
  const H = Math.round(at.thing.h * dpr);
  const light = k === "gold" ? COIN.gold : WARM;
  const cx = X + W / 2;
  const cy = Y + H / 2;
  const r0 = Math.ceil(Math.max(W, H) / 2 / p) + 2;
  for (const [r, al] of [[r0 + 3, 0.06], [r0 + 1, 0.09], [r0 - 1, 0.13]] as const) {
    u.fillStyle = light;
    u.globalAlpha = s * al;
    for (let dy = -r; dy <= r; dy++) {
      const half = Math.floor(Math.sqrt(r * r - dy * dy));
      u.fillRect(Math.round(cx - (half + 0.5) * p), Math.round(cy + (dy - 0.5) * p), (2 * half + 1) * p, p);
    }
  }
  u.globalAlpha = s;
  const img = figure(k);
  if (img) {
    u.imageSmoothingEnabled = false;
    u.drawImage(img, X, Y, W, H);
  }
  // The glint: a small star in white off its top corner, a figure pixel and its four neighbours, on and off (on, still, with reduced motion).
  if (still || (t >> 4) % 2 === 0) {
    u.fillStyle = "#ffffff";
    const gx = X + W;
    const gy = Y;
    u.fillRect(gx - p, gy, 3 * p, p);
    u.fillRect(gx, gy - p, p, 3 * p);
  }
  u.setTransform(dpr, 0, 0, dpr, 0, 0);
  // The plate, a few steps after the thing.
  u.globalAlpha = Math.min(1, Math.max(0, a * 1.6 - 0.6));
  if (u.globalAlpha > 0) {
    const dy = still ? 0 : Math.round(6 * (1 - Math.min(1, a)));
    if (own) drawGiftPlate(u, words.name, giftPlate(words.name, words.use, at.room, font, dpr), at.plate.x, at.plate.y + dy);
    else drawSystemPlate(u, words, systemPlate(u, words, at.room, font), at.plate.x, at.plate.y + dy);
  }
  u.restore();
}

/** With `?type=system` (the game's letters not installed): the plate in the system font, as the bosses' were before order 91. */
function systemPlate(u: CanvasRenderingContext2D, words: { name: string; use: string }, room: number, px: number) {
  const pad = Math.round(px * 1.3);
  const measure = (t: string, size: number, bold: boolean) => ((u.font = `${bold ? 700 : 600} ${size}px ${FONT}`), u.measureText(t).width);
  let namePx = Math.round(px * 2.2);
  while (namePx > px && measure(words.name, namePx, true) + 2 * pad > room) namePx--;
  const linePx = Math.round(px * 1.15);
  const lines = rowsOf(words.use, room - 2 * pad, (t) => measure(t, linePx, false));
  const w = Math.min(room, Math.max(measure(words.name, namePx, true), ...lines.map((l) => measure(l, linePx, false))) + 2 * pad);
  const h = pad * 1.2 + namePx * 1.2 + px * 0.6 + lines.length * linePx * 1.3 + pad * 0.6;
  return { w, h, pad, namePx, linePx, lines, gap: px * 0.6 };
}
function drawSystemPlate(u: CanvasRenderingContext2D, words: { name: string }, b: ReturnType<typeof systemPlate>, x: number, y: number) {
  u.fillStyle = "rgba(20, 22, 34, 0.85)";
  u.fillRect(x, y, b.w, b.h);
  u.textAlign = "center";
  u.textBaseline = "middle";
  const cx = x + b.w / 2;
  let yy = y + b.pad * 0.6 + b.namePx * 0.6;
  u.font = `700 ${b.namePx}px ${FONT}`;
  u.fillStyle = "#ffffff";
  u.fillText(words.name, cx, yy);
  yy += b.namePx * 0.6 + b.gap;
  u.font = `600 ${b.linePx}px ${FONT}`;
  u.fillStyle = ROLES.use;
  for (const l of b.lines) (u.fillText(l, cx, yy + b.linePx * 0.65), (yy += b.linePx * 1.3));
}
