import { R, ctx, view } from "@larshansen/pixelkit/paint";
import { ENEMY } from "@larshansen/pixelkit/palette";
import { PLAIN, dresser, glow, hangs, heard, type Worn } from "./dressed";
import { frame, stamp, type Frame } from "./frames";
import { lamp } from "./props";
import { Shelf } from "./shelf";
import { fill, flipped, framed, pix, put, rows, turn, wig, type Pix } from "./wig";

// Loki's wardrobe (order 129, ADR 0107): what he has hung on Oslo, each thing in the hand he was drawn in (`show/loki.ts`), and the joke it
// comes off by. A kit for any level: the boa round a lamp post, the wig with the shades, the empty boots that tap, the leopard tights, the
// lips; the gulls, the splash and the star every level's own pieces use too. A level's own large piece is in its own file (`Art.dressed`),
// which is handed all of this (`Wardrobe`), so no level fetches anything for it.
//
// `age`: less than nought, dressed; from 0, coming off; `PLAIN`, itself again and still (`alive/dressed.ts`).

const E = ENEMY;
const INK: Record<string, string> = {
  k: E.line, H: E.hotPink, h: E.magenta, P: E.plumLight, p: E.plum, d: E.plumDark, L: E.lime, l: E.poison, Y: E.amber, y: E.orange, W: E.white, w: E.whiteShade, u: E.purple, U: E.purpleDark,
  S: "#d6dce8", s: "#9aa3b4", t: "#5f6878"
};

const kept = new Shelf<string, Frame>();
/** A picture made once, by its name. */
export const once = (name: string, make: () => Pix, rim?: string | null): Frame => {
  let f = kept.get(name);
  if (!f) kept.set(name, (f = framed(make(), name, rim)));
  return f;
};
export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const smooth = (v: number) => ((v = clamp(v)), v * v * (3 - 2 * v));
const rnd = (i: number, k: number) => {
  const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return v - Math.floor(v);
};

// --- What falls, lands and glints ------------------------------------------------------------------------------------------------------------

const FOAM = ["#e4f2f4", "#b9d9e2", "#8fbccb"] as const;
/** Something has gone into the water at (x, y): a crown of drops and a ring, `k` steps ago; `big` the drops' height in pixels. */
export function splash(x: number, y: number, k: number, big: number) {
  if (k < 0 || k > 40) return;
  const n = Math.round(big * 0.8);
  for (let i = 0; i < n; i++) {
    const out = ((i + 0.5) / n - 0.5) * 2;
    const vy = big * 0.11 * (1 - Math.abs(out) * 0.45) * (0.75 + rnd(i, 1) * 0.5);
    const py = -vy * k + 0.09 * k * k;
    if (py > 0) continue;
    R(Math.round(x + out * big * (0.3 + k * 0.022)), Math.round(y + py), i % 3 ? 1 : 2, i % 4 === 0 && k < 14 ? 2 : 1, FOAM[i % 2]);
  }
  for (let j = 0; j < 2; j++) {
    const q = k - j * 8;
    if (q < 0) continue;
    const r = Math.round(big * 0.3 + q * 0.6);
    const c = FOAM[Math.min(2, Math.floor(q / 11))];
    R(Math.round(x - r), Math.round(y), Math.max(1, Math.round(r * 0.6)), 1, c);
    R(Math.round(x + r * 0.4), Math.round(y), Math.max(1, Math.round(r * 0.6)), 1, c);
  }
}

/** A star of four points, swelling and going, in his white. */
export function star(x: number, y: number, k: number, most: number, c: string = E.white) {
  const r = Math.round(most * Math.sin(clamp(k / (most + 5)) * Math.PI));
  if (k < 0 || r <= 0) return;
  R(x - r, y, r * 2 + 1, 1, c);
  R(x, y - r, 1, r * 2 + 1, c);
  const h = Math.floor(r / 3);
  if (h) R(x - h, y - h, h * 2 + 1, h * 2 + 1, c);
}

const BIRD = { W: "#eef0ea", w: "#c6ccd0", G: "#8b939e", g: "#6b7480", T: "#2e323a", e: "#1c1c20", Y: "#d0b048" };
const SIT = [
  frame("a gull sitting", BIRD, [["......WW..", ".....WWeW.", ".....WWWYY", "..GGGWWW..", ".GGGGGWW..", "TTgGGWWw..", "...wwww...", "....Y.Y..."]]),
  frame("a gull sitting, looking round", BIRD, [["......WW..", ".....WeWW.", "....YYWWW.", "..GGGWWW..", ".GGGGGWW..", "TTgGGWWw..", "...wwww...", "....Y.Y..."]])
];
const FLY = [
  frame("a gull, its wings up", BIRD, [["T..........T.", "gG........Gg.", ".GGG....GGG..", "...GWWWWG.WW.", "..wWWWWWWWWeY", "....wwwww...."]]),
  frame("a gull, its wings down", BIRD, [[".............", ".............", "..........WW.", "..wWWWWWWWWeY", "..GGwwwwGG...", ".Gg......gG.."]])
];
const SITTING_L = SIT.map((f) => mirrored(f, 10));
const FLYING_L = FLY.map((f) => mirrored(f, 13));
function mirrored(f: Frame, w: number): Frame {
  const runs = Int16Array.from(f.runs);
  for (let i = 0; i < runs.length; i += 4) runs[i] = w - f.runs[i] - f.runs[i + 2];
  return { ...f, name: `${f.name}, turned`, runs, x0: w - f.x1, x1: w - f.x0 };
}
const HERON_WINGS = [
  frame("a heron, its wings up", { ...BIRD, B: "#7ea3b8", M: "#6b707b", n: "#3a3e46", y: "#b89a5a" }, [["..M.......M......", "..MM.....MM......", "...MBB..MBB......", "....BBBBBBB.WW...", "GGGGBBBBBBWWWWyyy", "......BBB........"]]),
  frame("a heron, its wings down", { ...BIRD, B: "#7ea3b8", M: "#6b707b", n: "#3a3e46", y: "#b89a5a" }, [[".................", ".................", "............WW...", "....BBBBBBBWWWyyy", "GGGGBBBBBBB......", "...MB...MBB......"]])
];
/** A heron coming in on slow wings, its middle's rest at (x, y), `k` steps after it set out. */
export function heronIn(x: number, y: number, k: number) {
  const q = 1 - k / LANDS;
  stamp(HERON_WINGS[Math.floor(k / 9) % 2], Math.round(x - q * q * 90 - q * 14) - 8, Math.round(y - Math.sin(q * 1.6) * 46 * q) - 4);
}
/** The steps a gull takes to come in. */
export const LANDS = 50;
/** A gull that comes in and settles with its feet at (x, y), `k` steps after it set out; long since: it sits there, and looks about. */
export function gull(x: number, y: number, facing: 1 | -1, k: number, t: number) {
  if (k < 0) return;
  if (k < LANDS) {
    const q = 1 - k / LANDS;
    const fx = x - facing * (q * q * 95 + q * 18);
    const fy = y - 4 - Math.sin(q * 1.7) * 52 * q - (k > LANDS - 10 ? 2 : 0);
    const beat = k > LANDS - 12 ? Math.floor(k / 3) % 2 : q > 0.45 ? 0 : Math.floor(k / 5) % 2;
    return stamp((facing > 0 ? FLY : FLYING_L)[beat], Math.round(fx) - 6, Math.round(fy) - 4);
  }
  const looking = !view.reduced && Math.floor(t / 70 + x) % 5 === 0 ? 1 : 0;
  stamp((facing > 0 ? SIT : SITTING_L)[looking], x - 5, y - 8);
}

// --- The wig, the shades, the lips --------------------------------------------------------------------------------------------------------

/** His shades, `w` wide and `h` tall: one dark frame, purple running to pink in the glass, a white glint on each. */
export function shades(w: number, h: number): Pix {
  const p = pix(w, h);
  const mid = (w - 1) / 2;
  const gap = Math.max(1, Math.round(w * 0.07));
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const d = Math.abs(x - mid);
      // Each glass: straight along its top, its outer foot swept up, its inner one rounded off.
      const foot = h - 1 - Math.max(0, d - mid * 0.66) * 0.5 - (d < gap + 2 ? gap + 3 - d : 0);
      if (y > foot && y > 1) continue;
      const rim = y === 0 || (y === 1 && h > 6) || d < gap || d > mid - 1 || y > foot - 1;
      put(p, x, y, rim ? E.line : (y - 1) / h > 0.55 ? E.hotPink : (y - 1) / h > 0.3 ? E.magenta : E.purple);
    }
  for (const s of [-1, 1])
    for (let i = 0; i < Math.max(2, h * 0.5); i++) put(p, mid + s * mid * 0.5 + (h > 5 ? 2 : 1) - i, 1 + (h > 6 ? 1 : 0) + i, i < h ? E.white : null);
  return p;
}
/** A head's wig for a post or a tower `face` wide under it: his hair with the face left open from its brow down, and his headband. */
export function hairOn(w: number, h: number, cx: number, brow: number, face: number, hair: Parameters<typeof wig>[3], band = 2): Pix {
  const p = pix(w, h);
  wig(p, cx, brow + 1, hair);
  const half = face / 2;
  for (let y = brow + band; y < h; y++)
    for (let x = Math.floor(cx - half - 1); x <= cx + half; x++) {
      const d = Math.abs(x + 0.5 - cx);
      // The fringe: a few locks hang over the brow, longest at the sides.
      const fringe = 2 + ((x * 7) % 3) + (d > half - 3 ? 4 : 0);
      if (d <= half && y > brow + band + fringe) put(p, x, y, null);
    }
  fill(p, Math.floor(cx - half) - 2, brow, face + 4, band, E.lime);
  fill(p, Math.floor(cx - half) - 2, brow + band, face + 4, 1, E.poison);
  return p;
}
export const LIPS = {
  grin: ["..HHH.HHH..", ".HPHHHHHHH.", "HHkkkkkkkHH", ".HWWWWWWWH.", "..HHWWWHH..", "...hhhhh..."],
  oh: ["...HHHHH...", "..HPHHHHH..", "..HHkkkHH..", "..HHkkkHH..", "..HhkkkhH..", "...hhhhh..."],
  kiss: ["...........", "....HHH....", "...HPHHH...", "...HHkHh...", "....hhh....", "..........."]
} as const;
export const lips = (k: keyof typeof LIPS): Pix => {
  const p = pix(13, 8);
  rows(p, 1, 1, LIPS[k], INK);
  return p;
};
/** An empty wig, turned `deg`, stretched: what is left when the head has gone from under it. */
export function looseWig(size: number, hair: Parameters<typeof wig>[3], deg: number, sx = 1, sy = 1): Pix {
  const p = pix(size, size);
  const c = size / 2;
  wig(p, c, c, hair);
  // Where his head was: its dark lining, and the band.
  const s = (hair.big ?? 1) * 4;
  for (let y = -s; y <= s * 1.5; y++) for (let x = -s * 1.2; x <= s * 1.2; x++) if ((x * x) / (1.5 * s * s) + (y * y) / (2 * s * s) < 1) put(p, c + x, c + y + s * 0.6, y < -s * 0.2 ? E.lime : E.plumDark);
  return deg || sx !== 1 || sy !== 1 ? turn(p, deg, c, c, size, size, c, c, sx, sy) : p;
}

/**
 * What he wears once it is on the move: its darks and its lights drawn in, less than a tenth in luminance from his pink and from each other. Every lock
 * and every spot flashed as it went by (ADR 0098, order 131).
 */
const DRAWN_IN: Record<string, string> = { [E.line]: "#d726a4", [E.plumDark]: "#d726a4", [E.plum]: "#d726a4", [E.plumLight]: "#fb45a5" };
export const soft = (p: Pix): Pix => ({ ...p, c: p.c.map((c) => (c && DRAWN_IN[c]) ?? c) });

// --- The boa round a lamp post --------------------------------------------------------------------------------------------------------------

/** Its down, a tuft at a time: a ragged star, light and dark by turns, so it is feathers and never a hose. */
const PUFFS = [0, 1, 2, 3].map((k) => {
  const p = pix(11, 11);
  const most = k === 3 ? 2.6 : 3.9;
  for (let y = 0; y < 11; y++)
    for (let x = 0; x < 11; x++) {
      const dx = x - 5;
      const dy = y - 5;
      const a = Math.atan2(dy, dx) + k * 1.1;
      const d = Math.hypot(dx, dy);
      if (d > most * (0.62 + 0.38 * Math.cos(a * (k === 1 ? 6 : 7)))) continue;
      const l = -0.6 * dx - 0.8 * dy;
      const tones = k === 1 ? [E.white, E.plumLight, E.hotPink] : [E.plumLight, E.hotPink, E.magenta];
      put(p, x, y, l > 1.6 ? tones[0] : l > -1.2 ? tones[1] : tones[2]);
    }
  return { f: framed(p, `a boa's down ${k}`, null), rim: framed({ ...p, c: p.c.map((c) => (c ? E.plumDark : null)) }, `behind a boa's down ${k}`, E.plumDark) };
});
const FEATHER = [["PH.", ".PH"], ["PHh", "..."], [".HP", "HP."]].map((r, i) => frame(`a feather ${i}`, INK, [r]));
const N = 44;
/** Where the boa's `u` (0 its lower tail to 1 its upper) lies on a post `tall` high, its foot at (0, 0): and whether behind the post. */
function wound(u: number, tall: number, t: number): [number, number, boolean] {
  const sway = view.reduced ? 0 : Math.sin(t * 0.06 - u * 14);
  if (u < 0.16) {
    // Its lower tail, trailed over the ground.
    const q = u / 0.16;
    return [-17 + q * 13, -3 - q * q * 4 - Math.sin(q * 4) * 1.2, false];
  }
  if (u < 0.76) {
    const q = (u - 0.16) / 0.6;
    const a = q * Math.PI * 2 * 1.75 - 1.3;
    return [Math.sin(a) * 6.5 + 0.5, -6 - q * (tall - 15), Math.cos(a) < -0.1];
  }
  // Its other tail, out on the wind.
  const q = (u - 0.76) / 0.24;
  return [-6 - q * 15, -(tall - 9) + Math.sin(q * 2.6) * 4 + sway * q * 3.4, false];
}
export const BOA_ENDS = 190;
/**
 * His boa on a lamp whose foot is at (x, ground): it unwinds from its foot up, and swims off over the roofs. `high`: wound this far up the post,
 * over the heads of who walks there; `its`: the level draws the lamp itself. `goes` (order 136): along with him, low; where he has a jump to
 * see there, `up` over his head first; where bells hang to be read before him, `back` the way he came.
 */
export function boa(x: number, ground: number, tall: number, age: number, t: number, high = 0, its = false, goes: "along" | "up" | "back" = "along") {
  const gone = age >= BOA_ENDS;
  const foot = ground - high;
  const long = tall - high;
  // Alive while he has it: at the ring it starts, and every bit of down stands on end.
  const at = (u: number): [number, number, boolean, number] => {
    const [wx, wy, back] = wound(u, long, t);
    if (age < 0) return [wx, wy, back, 0];
    if (goes === "back") {
      const q = smooth((age - 3 - (1 - u) * 16) / 14);
      const a = Math.max(0, age - 8);
      const fx = -a * 1.5 - (0.5 - u) * -62;
      const fy = -long * 0.55 - a * 0.3 + Math.sin(u * 8 - age * 0.15) * 6;
      return [wx + (fx - wx) * q, wy + (fy - wy) * q, back && q < 0.3, q];
    }
    if (goes === "up") {
      const q = smooth((age - 2 - u * 10) / 14);
      const a = Math.max(0, age - 6);
      const fx = 10 + a * 1.1 + (0.5 - u) * 58;
      // And away, quickly: a second after the flag is up the raven calls from it, and then nothing may move (order 150).
      const fy = -long * 0.62 - 66 * smooth(a / 26) - a * 0.35 - Math.max(0, a - 20) ** 2 * 0.07 + Math.sin(u * 8 + age * 0.13) * 6 - (0.5 - u) * 10;
      return [wx + (fx - wx) * q, wy + (fy - wy) * q, back && q < 0.3, q];
    }
    const q = smooth((age - 5 - u * 24) / 20);
    const shake = age < 8 ? Math.round(Math.sin(age * 2 + u * 20)) : 0;
    // Away along the quay with him, low over the water, and then up over the roofs.
    const a = age - 22;
    const fx = 14 + a * 1.75 + (0.5 - u) * 66;
    const fy = -long * 0.62 - a * 0.16 - Math.max(0, a - 34) ** 2 * 0.012 + Math.sin(u * 8 + age * 0.15) * 7 - (0.5 - u) * 12;
    return [wx + shake + (fx - wx) * q, wy + (fy - wy) * q, back && q < 0.3, q];
  };
  const puffs = (back: boolean) => {
    if (gone) return;
    const list: [number, number, number][] = [];
    for (let i = 0; i < N; i++) {
      const u = i / (N - 1);
      const [px, py, b] = at(u);
      if (b === back) list.push([Math.round(x + px) - 5, Math.round(foot + py) - 5, u < 0.04 || u > 0.96 ? 3 : i % 3]);
    }
    for (const [a, b, k] of list) stamp(PUFFS[k].rim, a, b);
    for (const [a, b, k] of list) stamp(PUFFS[k].f, a, b);
  };
  puffs(true);
  // His lamp burns pink; a lamp again, it burns warm.
  const lit = age > 32;
  if (!its) lamp("harbour", x, ground, tall, lit);
  if (!its) glow(x + 5, ground - tall + 1, 3, 1, "window", lit ? undefined : age < 0 ? E.hotPink : "#4a4e58");
  puffs(false);
  if (age < 0 || age > 130) return;
  // A few feathers do not go with it. (Fewer and quicker where it goes `up`: they lie before the raven listens.)
  const [few, fall] = goes === "up" ? [5, 0.6] : [7, 0.42];
  for (let i = 0; i < few; i++) {
    const k = age - 12 - i * 5;
    if (k < 0) continue;
    const fy = -tall * (0.25 + 0.1 * i) + k * fall;
    if (fy < -1) stamp(FEATHER[(Math.floor(k / 7) + i) % 3], Math.round(x + 4 + (i % 2 ? -1 : 1) * (4 + i) + Math.sin(k * 0.12 + i) * 5), Math.round(ground + fy));
  }
}

// --- The boots nobody is in ------------------------------------------------------------------------------------------------------------------

const BOOT = [
  "....PHHHHh.......",
  "...PPHHHHhh......",
  "....WWWWWw.......",
  "....PHHLHh.......",
  "....PHLLLh.......",
  "....PLLLLL.......",
  "....PHLLLh.......",
  "....PHLHLh.......",
  "....PHHHHh.......",
  "....PHHHHh.......",
  "....PHHHHHh......",
  "....PPHHHHHhh....",
  "....PHHHHHHHHh...",
  "...PPHHHHHHHHHh..",
  "...SSSSSSSSSSSSs.",
  "...SWWSSSSSSSSSt.",
  "...SSSSSSSSSSSss.",
  "...sss..ssssssst.",
  "...sst...ssssst.."
];
export const BOOT_W = 17;
export const BOOT_H = BOOT.length;
/** The boot turned `deg` about its heel, in a picture 52 x 52 with the heel's foot at (26, 30). */
const boot = (deg: number) => {
  const p = pix(BOOT_W, BOOT_H);
  rows(p, 0, 0, BOOT, INK);
  return turn(p, deg, 5, BOOT_H - 1, 52, 52, 25, 30);
};
const bootAt = (deg: number) => once(`his boot ${deg}`, () => boot(deg));
const TIMBER = ["#8a7a66", "#6e6152", "#51473d", "#3a332d"] as const;
/** A mooring post out of the water: rough timber, an iron band, its foot dark with the wet. */
export function pile(x: number, foot: number, h: number) {
  R(x - 3, foot - h, 7, h, TIMBER[1]);
  R(x - 3, foot - h, 2, h, TIMBER[0]);
  R(x + 2, foot - h, 2, h, TIMBER[2]);
  R(x - 3, foot - h, 7, 1, "#a39480");
  R(x - 3, foot - h + 6, 7, 2, "#4a4e58");
  R(x - 2, foot - h + 6, 1, 1, "#8b8f9c");
  for (let i = 10; i < h - 7; i += 5) R(x - 1 + ((i * 3) % 3), foot - h + i, 1, 3, TIMBER[2]);
  R(x - 3, foot - 7, 7, 7, TIMBER[3]);
  R(x - 3, foot - 7, 7, 1, "#5c6a4a");
}
export const BOOTS_ENDS = 150;
/** Two mooring posts `gap` apart, and his platform boots left standing on them, tapping a foot; at the ring they take fright and jump in. */
export function boots(x: number, foot: number, age: number, t: number, gap = 24, tall = [30, 34]) {
  const tops = [
    [x - gap / 2, foot - tall[0]],
    [x + gap / 2, foot - tall[1]]
  ] as const;
  const boot1 = (i: 0 | 1) => {
    const [px, py] = tops[i];
    const place = (deg: number, dx: number, dy: number) => stamp(bootAt(deg), Math.round(px + dx) - 26, Math.round(py + dy) - 30);
    if (age < 0) {
      // The right one keeps time, twice and a rest; the left one waits.
      const beat = view.reduced ? 99 : t % 74;
      const up = i === 1 && ((beat > 4 && beat < 12) || (beat > 18 && beat < 26));
      return place(up ? -14 : 0, 0, 0);
    }
    const off = 26 + i * 16;
    if (age < 8) return place(0, 0, -Math.round(Math.sin((age / 8) * Math.PI) * 7));
    // On the spot, as fast as they can.
    if (age < off) return place(Math.floor(age / 3 + i) % 2 ? -28 : 0, 0, Math.floor(age / 3 + i) % 2 ? -4 : 0);
    const k = age - off;
    const fall = -2.9 * k + 0.13 * k * k;
    const side = i ? 1 : -1;
    const water = -py + foot - 3;
    if (fall < water) return place(side * Math.min(6, Math.floor(k / 4)) * 15 * (i ? 1 : 1), side * k * 0.75, fall);
    // In, and up again once, on its back like a small boat; then it fills.
    const hit = Math.ceil((2.9 + Math.sqrt(2.9 * 2.9 + 4 * 0.13 * water)) / 0.26);
    const q = k - hit;
    splash(Math.round(px + side * hit * 0.75), foot - 1, q, 17);
    if (q < 0 || q > 58) return;
    const done = under(foot - 1);
    const bob = q < 8 ? 12 - q * 1.6 : q < 34 ? -Math.sin(q / 4) * 1 : (q - 34) * 0.8;
    stamp(bootAt(side * -76), Math.round(px + side * (hit * 0.75 + q * 0.2)) - 26, foot - 28 + Math.round(bob));
    done();
  };
  // Whoever sat here before them.
  tops.forEach(([px], i) => pile(px, foot, tall[i]));
  if (age < 130) boot1(0), boot1(1);
  gull(tops[1][0], tops[1][1], -1, age >= PLAIN ? PLAIN : age - 78, t);
  gull(tops[0][0], tops[0][1], 1, age >= PLAIN ? PLAIN : age - 96, t);
}
export const BOOT_PICTURES = [0, -14, -28, ...[1, 2, 3, 4, 5, 6].flatMap((k) => [15 * k, -15 * k]), 76, -76].map((d) => () => bootAt(d));

// --- A bollard that thinks it is him -------------------------------------------------------------------------------------------------------

const IRON: Record<string, string> = { a: "#8d949c", b: "#646b74", c: "#444a53", e: "#2b2f36", r: "#b9a27c", q: "#8f7b5a" };
const BOLLARD = frame("a mooring bollard, a rope round it", IRON, [["...aabbbbc...", "..aabbbbbbcc.", ".aabbbbbbbcce", ".bbccccccccee", "...abbbbce...", "...abbbbce...", "...abbbbce...", "...abbbbce...", "...abbbbce...", "..rrqrrqrrq..", "..qrrqrrqrq..", "..rrqrrqrrq..", "...abbbbce...", "..aabbbbcce..", ".abbbbbbbccce"]]);
const SMALL: Parameters<typeof wig>[3] = { up: 13, side: 13, down: 11 };
const onBollard = (k: number) => once(`a wig for a bollard ${k}`, () => hairOn(44, 40, 22, 21, 11, { ...SMALL, turn: k * 0.25, lean: k ? 1.5 : 0 }));
const tumbling = (k: number) => once(`a wig blown over ${k}`, () => looseWig(40, { ...SMALL, down: 13 }, k * 45, 1, 0.9));
const smallShades = (deg: number) => once(`his small shades ${deg}`, () => turn(shades(15, 6), deg, 1, 1, 34, 34, 17, 17));
export const BOLLARD_ENDS = 150;
/** The bollard with its foot at (x, ground), in his hair and his shades: a gust takes the hair, the shades find out a moment later. */
export function bollard(x: number, ground: number, age: number, t: number) {
  const top = ground - 15;
  stamp(BOLLARD, x - 6, top);
  if (age < 0) {
    stamp(onBollard(!view.reduced && t % 90 < 14 ? 1 : 0), x - 22, top - 20);
    return stamp(smallShades(0), x - 23, top - 14);
  }
  if (age > BOLLARD_ENDS && age < PLAIN) age = PLAIN;
  // The hair: up, over, twice along the quay, and in behind it.
  if (age < 74) {
    const k = age;
    const hop = k < 26 ? Math.sin((k / 26) * Math.PI) * 14 : k < 46 ? Math.sin(((k - 26) / 20) * Math.PI) * 9 : -((k - 46) ** 2) * 0.09 + (k - 46) * 0.7;
    if (k < 3) stamp(onBollard(1), x - 22, top - 21 - k);
    else stamp(tumbling(Math.floor(k / 5) % 8), Math.round(x + k * 1.05) - 20, Math.round(ground - 13 - hop) - 20 - (k < 26 ? Math.round(8 * (1 - k / 26)) : 0));
  }
  // The shades: still there; a look down; and down, by one arm, and gone.
  if (age < 96) {
    const y = top - 14;
    if (age < 30) stamp(smallShades(0), x - 23, y);
    else if (age < 78) {
      const q = age - 30;
      const deg = Math.round((62 + 34 * Math.cos(q / 5) * Math.exp(-q / 26)) / 8) * 8;
      stamp(smallShades(q < 5 ? Math.round((q * 12) / 8) * 8 : deg), x - 23, y + Math.min(4, Math.round(q * q * 0.2)));
    } else stamp(smallShades(64), x - 23, y + 4 + Math.round((age - 78) ** 2 * 0.16));
    if (age > 12 && age < 24) star(x + 4, y + 4, age - 12, 4);
  }
  gull(x, top, -1, age >= PLAIN ? PLAIN : age - 84, t);
}
export const BOLLARD_PICTURES = [() => onBollard(0), () => onBollard(1), ...Array.from({ length: 8 }, (_, k) => () => tumbling(k)), ...[0, 8, 16, 24, 32, 40, 48, 56, 64, 72, 80, 88, 96].map((d) => () => smallShades(d))];

// --- His tights, run up a flagstaff ------------------------------------------------------------------------------------------------------------

/** Leopard, by the cloth's own place: ground, or a spot. */
export const leopard = (u: number, v: number) => ((u * 5 + v * 7) % 11 < 2 || (u * 3 + v * 5) % 17 === 0 ? E.line : null);
type Leg = readonly [hip: number, knee: number];
/** His tights with nobody in them, the waist's middle at (32, 32) of 64 x 64: turned `lie`, each leg swung from the hip and bent at the knee (degrees). */
function tights(lie: number, a: Leg, b: Leg): Pix {
  const p = pix(64, 64);
  const D = Math.PI / 180;
  const legs = [b, a].map(([hip, knee], i) => {
    const h = (lie + hip) * D;
    const k = (lie + hip + knee) * D;
    const side = i ? 2.4 : -2.4;
    const x0 = 32 + Math.cos(lie * D) * side - Math.sin(lie * D) * 3;
    const y0 = 32 + Math.sin(lie * D) * side + Math.cos(lie * D) * 3;
    const x1 = x0 - Math.sin(h) * 11;
    const y1 = y0 + Math.cos(h) * 11;
    return { near: !!i, s: [[x0, y0, x1, y1, 0], [x1, y1, x1 - Math.sin(k) * 11, y1 + Math.cos(k) * 11, 11]] as const };
  });
  for (const { near, s } of legs)
    for (const [x0, y0, x1, y1, from] of s)
      // (Only where this half of the leg can reach: 7 is its width and what the boot's end adds.)
      for (let y = Math.max(0, Math.floor(Math.min(y0, y1) - 7)); y < Math.min(64, Math.max(y0, y1) + 7); y++)
        for (let x = Math.max(0, Math.floor(Math.min(x0, x1) - 7)); x < Math.min(64, Math.max(x0, x1) + 7); x++) {
          const q = clamp(((x - x0) * (x1 - x0) + (y - y0) * (y1 - y0)) / 121, 0, from ? 1.18 : 1);
          const d = Math.hypot(x - x0 - (x1 - x0) * q, y - y0 - (y1 - y0) * q);
          const u = Math.round(from + q * 11);
          const across = Math.round(((x - x0) * (y1 - y0) - (y - y0) * (x1 - x0)) / 11) + 20;
          if (d > (from && q > 0.62 ? 4 : 3.4 - u * 0.03)) continue;
          put(p, x, y, from && q > 1 ? E.white : from && q > 0.62 ? (u % 2 ? E.hotPink : E.plumLight) : (leopard(u, across) ?? (near ? E.amber : E.orange)));
        }
  for (let y = 0; y < 64; y++)
    for (let x = 0; x < 64; x++) {
      const u = (x - 32) * Math.cos(lie * D) + (y - 32) * Math.sin(lie * D);
      const v = -(x - 32) * Math.sin(lie * D) + (y - 32) * Math.cos(lie * D);
      if (Math.abs(u) > 6 || v < -3 || v > 4) continue;
      put(p, x, y, v < 0 ? (Math.abs(u) < 2 ? E.lime : Math.round(u) % 3 === 0 && v < -0.9 && v > -2 ? E.white : E.line) : (leopard(Math.round(v), Math.round(u) + 20) ?? E.amber));
    }
  return p;
}
/** Out on the wind from the staff, to the right: six pictures of it. */
const flown = (k: number, dir: 1 | -1) =>
  once(`his tights on the wind ${k} ${dir}`, () => {
    const w = (k / 6) * Math.PI * 2;
    const p = tights(-90, [6 + Math.sin(w) * 9, -10 + Math.cos(w) * 16], [22 + Math.sin(w + 1.6) * 9, -12 + Math.cos(w + 1.6) * 18]);
    return dir > 0 ? p : flipped(p);
  });
/** Running, on nothing: four pictures. */
const ran = (k: number, dir: 1 | -1) =>
  once(`his tights running ${k} ${dir}`, () => {
    const p = [tights(8, [-52, 18], [34, 62]), tights(4, [-14, 8], [6, 96]), tights(8, [34, 62], [-52, 18]), tights(4, [6, 96], [-14, 8])][k];
    return dir > 0 ? p : flipped(p);
  });
export const TIGHTS_ENDS = 130;
export const TIGHTS_PICTURES = (dir: 1 | -1) => [0, 1, 2, 3, 4, 5].map((k) => () => flown(k, dir)).concat([0, 1, 2, 3].map((k) => () => ran(k, dir)));
/** A flagstaff `h` tall with his leopard tights run up it: at the ring they climb down out of the wind and run off over the roofs by themselves. */
export function flagstaff(x: number, foot: number, h: number, dir: 1 | -1, age: number, t: number) {
  const top = foot - h;
  R(x - 1, top, 2, h, "#e2ded2");
  R(x + 1, top, 1, h, "#a8a496");
  R(x - 2, top - 3, 4, 3, "#c8a24a");
  R(x - 2, top - 3, 2, 1, "#ecd28a");
  if (age < 0) return stamp(flown(view.reduced ? 1 : Math.floor(t / 7) % 6, dir), x + dir * 5 - 32, top + 9 - 32);
  if (age < 110) {
    if (age < 10) stamp(flown(Math.floor(age / 2) % 6, dir), x + dir * 5 - 32, top + 9 - 32);
    else {
      // Down the staff, a look about them, and away: a hop at every stride.
      const k = age - 10;
      const down = Math.min(k, 9);
      const run = Math.max(0, k - 16);
      const hop = run ? Math.abs(Math.sin(run * 0.196)) * 6 : 0;
      stamp(ran(run ? Math.floor(run / 4) % 4 : 1, dir), Math.round(x + dir * (9 + run * 1.7 + run * run * 0.012)) - 32, Math.round(top + 9 + down * 0.8 - hop - run * 0.25) - 32);
      if (run && run < 30) for (let i = 0; i < 3; i++) R(Math.round(x + dir * (2 + run * 1.2 - i * 4)), Math.round(top + 34 - i * 3), 3 - i, 1, "#f2efe6");
    }
  }
  // The town's own pennant, white and blue, goes up the staff.
  const k = age >= PLAIN ? 60 : age - 62;
  if (k < 0) return;
  const y = top + 1 + Math.round((h * 0.6) * (1 - smooth(k / 34)));
  for (let i = 0; i < 26; i++) {
    const wave = Math.round(Math.sin(i * 0.34 - (view.reduced ? 0 : t * 0.09)) * i * 0.09);
    const tall = Math.max(1, Math.round(8 * (1 - i / 27)));
    const py = y + wave + Math.round((8 - tall) / 2);
    const px = dir > 0 ? x + 2 + i : x - 2 - i;
    R(px, py, 1, tall, i % 9 < 6 ? "#f2efe6" : "#dcd8cc");
    if (tall > 2) R(px, py + Math.floor(tall / 3), 1, Math.max(1, Math.round(tall / 3)), "#3f6fa8");
  }
}

// --- The lighthouse on the skerry ----------------------------------------------------------------------------------------------------------------

const DYNA = (() => {
  const p = pix(34, 46);
  const C: Record<string, string> = { S: "#a8a296", s: "#857f74", d: "#5f5a54", W: "#f0ece0", w: "#cfcabc", R: "#9c4a3e", r: "#7a3a34", g: "#39414c", G: "#56616e", y: "#e8d9a0", Y: "#b99a52", m: "#4a4e58" };
  // The skerry and the pier it stands on; the white boarded house, its roof; the lantern on top, its glass, its cap.
  rows(p, 0, 38, ["......SSSSSSSSSSSSSSSSSSSS........", "......SsSSsSSSSsSSSSsSSSSs........", "......sSSSsSSsSSSsSSSsSSss........", "....SSssssssssssssssssssssSSS.....", "..SSSsSSssdssSSssdssSSsssdsSSSS...", ".SsssdsssdddssssddsssssddssssdsSS.", "dsdddddddddddddddddddddddddddddsds", "dddddddddddddddddddddddddddddddddd"], C);
  rows(p, 8, 25, ["WWWWWWWWWWWWWWWWww", "WWWWWWWWWWWWWWWWww", "WWggWWWWWWWWggWWww", "WWgGWWWggWWWgGWWww", "WWggWWgggWWWggWWww", "wwwwwwgggwwwwwwwww", "WWWWWWgggWWWWWWWww", "WWWWWWgggWWWWWWWww", "wwwwwwgggwwwwwwwww", "WWWWWWgggWWWWWWWww", "WWWWWWgggWWWWWWWww", "wwwwwwgggwwwwwwwww", "WWWWWWgggWWWWWWWww"], C);
  rows(p, 6, 20, ["....RRRRRRRRRRRRrr....", "...RRRRRRRRRRRRRRrr...", "..RRRRRRRRRRRRRRRRrr..", ".RRRRRRRRRRRRRRRRRRrr.", "rrrrrrrrrrrrrrrrrrrrrr"], C);
  rows(p, 10, 5, [".....RRRR.....", "...RRRRRRrr...", "..RRRRRRRRrr..", "..mmmmmmmmmm..", "..mGGmGGmGGm..", "..mGGmGGmGGm..", "..mGGmGGmGGm..", "..mGGmGGmGGm..", "..mGGmGGmGGm..", "..mmmmmmmmmm..", ".mmmmmmmmmmmm.", ".m.m.m..m.m.m.", ".mmmmmmmmmmmm.", "...WWWWWWWw...", "...WWWWWWWw..."], C);
  return framed(p, "the lighthouse on its skerry", null);
})();
const LAMPLIT = frame("the lighthouse's lamp", { y: "#ffe9b0", Y: "#ffd36b" }, [["yy.yy.yy", "yY.YY.Yy", "yY.YY.Yy", "yY.YY.Yy", "yy.yy.yy"]]);
export const DYNA_ENDS = 170;
/** The lighthouse with its foot at (x, sea), in his hair and his shades: its lamp comes on under them, and up goes the hair. */
export function lighthouse(x: number, sea: number, age: number, t: number) {
  const X = x - 17;
  const Y = sea - 45;
  stamp(DYNA, X, Y);
  if (age < 0) {
    stamp(onBollard(!view.reduced && t % 100 < 16 ? 1 : 0), x - 22, Y - 12);
    return stamp(smallShades(0), x - 23, Y - 7);
  }
  const lit = age > 10 && (age > 26 || Math.floor(age / 6) % 2 === 0);
  if (lit) {
    stamp(LAMPLIT, X + 13, Y + 9);
    glow(X + 13, Y + 9, 8, 5, "lamp");
  }
  if (age < 150) {
    // Up like a cork; then it opens, and comes down as a parachute does, this way and that, and lies on the water.
    const k = age - 14;
    if (k < 0) stamp(onBollard(age % 4 < 2 ? 1 : 0), x - 22, Y - 12 - (age > 10 ? 1 : 0));
    else {
      const rise = k < 18 ? 30 * Math.sin((k / 18) * (Math.PI / 2)) : 30 - (k - 18) * 0.82;
      const side = k < 18 ? k * 0.4 : 7 + (k - 18) * 0.42 + Math.sin((k - 18) * 0.11) * 9;
      const deg = k < 18 ? 0 : Math.round((Math.sin((k - 18) * 0.11) * 30) / 15) * 15;
      const done = under(sea);
      const wet = sea - 5;
      const wy = Math.min(wet, Y + 6 - rise);
      const sunk = wy >= wet ? Math.max(0, (Y + 6 - rise - wet) * 0.35) : 0;
      stamp(k < 18 ? tumbling(0) : drifting(deg), Math.round(x + side) - 20, Math.round(wy + sunk) - 20);
      done();
    }
  }
  if (age < 80) {
    // The shades slide down the roof, off its edge, and in.
    const k = age - 20;
    const slide = clamp(k / 14);
    const drop = Math.max(0, k - 14);
    const done = under(sea);
    stamp(smallShades(k < 0 ? 0 : k < 14 ? 24 : Math.min(96, 24 + drop * 8)), Math.round(x - 23 + slide * slide * 15 + drop * 0.6), Math.round(Y - 7 + slide * slide * 13 + drop * drop * 0.13));
    done();
    splash(x + 14, sea, k - 31, 9);
  }
  gull(x, Y + 5, -1, age >= PLAIN ? PLAIN : age - 104, t);
}
const drifting = (deg: number) => once(`a wig coming down ${deg}`, () => looseWig(40, { ...SMALL, up: 14, side: 15, down: 6 }, deg, 1, 0.9));
export const DYNA_PICTURES = [() => onBollard(0), () => onBollard(1), () => tumbling(0), ...[-30, -15, 0, 15, 30].map((d) => () => drifting(d)), ...[0, 24, 32, 40, 48, 56, 64, 72, 80, 88, 96].map((d) => () => smallShades(d))];

/** From here until the call it gives: nothing is drawn below the row `y`, the water's edge. */
export function under(y: number): () => void {
  const g = ctx();
  g.save();
  g.beginPath();
  g.rect(0, -4000, view.w, 4000 + y - view.camY);
  g.clip();
  return () => g.restore();
}

/** Loki himself on the palace's balcony (order 131, ADR 0110): a file of its own, asked for as Slottet begins. */
const upstairs = (): Promise<ReturnType<typeof import("../show/balcony").onBalcony>> => import("../show/balcony").then((m) => m.onBalcony());

/** And on a roof on Ekeberg (order 136), asked for as Ekeberg begins. */
const outside = (): Promise<ReturnType<typeof import("../show/railing").onRailing>> => import("../show/railing").then((m) => m.onRailing());

// --- What a level is handed ----------------------------------------------------------------------------------------------------------------

export const WARDROBE = {
  PLAIN, INK, once, smooth, clamp, under, splash, star, gull, LANDS, shades, hairOn, lips, looseWig, glow, stamp, R,
  soft, boa, BOA_ENDS, boots, BOOTS_ENDS, BOOT_PICTURES, bollard, BOLLARD_ENDS, BOLLARD_PICTURES, onBollard, smallShades, tumbling,
  flagstaff, TIGHTS_ENDS, TIGHTS_PICTURES, lighthouse, DYNA_ENDS, DYNA_PICTURES, leopard,
  pix, put, fill, rows, turn, flipped, framed, frame, wig, upstairs, outside, heard
};
export type Wardrobe = typeof WARDROBE;
dresser((def): readonly Worn[] => def.art.dressed?.(WARDROBE) ?? []);
hangs((def) => def.art.overhead?.(WARDROBE) ?? null);
