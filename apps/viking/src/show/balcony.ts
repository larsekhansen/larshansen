import { R, ctx, view } from "@larshansen/pixelkit/paint";
import { ENEMY as E } from "@larshansen/pixelkit/palette";
import { stamp, type Frame } from "../alive/frames";
import { clamp, looseWig, once, shades, smooth, star, under } from "../alive/wardrobe";
import { pix, put as put9, turn } from "../alive/wig";
import { FOOT, MID, POSES, SIZE, draw as pose, type Pose } from "./loki";

// He waves from the balcony (order 131, ADR 0110): 17 May, the crowd before the palace, and on the balcony the wrong man, waving as if it had come
// for him. He sees who is coming along the terrace; a held moment; and he goes in backwards behind his curtain, still waving, the wig last. When the
// viking gets up there, there is a curtain that still sways and a pair of shades on the rail.
//
// It is a picture: nothing waits for it and nothing asks it anything. It is once a visit, and always over well before he can be reached: the
// show's own clock (`a`) runs as fast as whoever is coming (`paceOf`). A file of its own, asked for as the level begins.

/** Where he stands from the balcony's left, and where his curtain hangs. Clear of the rune on its right, and of the coin before it. */
export const HE = 13;
const DRAPE = { x: 1, w: 30, h: 46 } as const;
/** The show by its own clock: he sees; he goes backwards; his wig is caught in the curtain; it is pulled in; the curtain hangs still again. */
export const AT = { back: 26, stuck: 46, yank: 60, gone: 68, still: 130 } as const;
/** He is seen waving this long first; unmoved by one who only stands and looks, this long. Nearer than `NEAR` px he sees who it is. */
export const WAVES = 12;
export const PATIENCE = 170;
export const NEAR = 142;
/** The dark behind the curtain, and in its folds. */
const DARK = "#1c0f2a";
/** Gone before whoever comes is this near him. */
export const CLEAR = 34;
/** With reduced motion: he stands and waves before the drawn curtain, and fades. */
export const FADES = 30;

/** How much faster than its own time the show must go, for him to be gone in time: `left` px to go at `v` a step. */
export const paceOf = (a: number, left: number, v: number) => Math.max(1, Math.min(5, (AT.gone - a) / Math.max(1, left / Math.max(1.9, v))));

const HAIR = { up: 14, side: 13, down: 13 } as const;
const STAND = { legL: [[-1, 6], [-2, 12]], legR: [[1, 6], [2, 12]] } as const;
const HIP = [[6, 5], [0, 8]] as const;
/** The wave of someone who has practised: from the wrist, slow, the head going a little with it. */
const WAVE: readonly Pose[] = [
  { face: "front", hip: 1, head: 0, hair: { ...HAIR, turn: 0.1 }, left: [[-7, -5], [-11, -16]], right: HIP, ...STAND, mouth: "grin" },
  { face: "front", hip: 1, head: -1, hair: { ...HAIR, turn: 0.15, lean: -1 }, left: [[-7, -5], [-14, -13]], right: HIP, ...STAND, mouth: "grin" },
  { face: "front", hip: 1, head: 0, hair: { ...HAIR, turn: 0.05, lean: 1 }, left: [[-6, -6], [-8, -17]], right: HIP, ...STAND, mouth: "grin" }
];
/** Going backwards: the grin has stuck, the shades have not, and two fingers are still at it. */
const BACK: readonly Pose[] = [
  { face: "front", hip: 0, head: 0, hair: { ...HAIR, lean: -1 }, left: [[-6, 1], [-7, -7]], right: HIP, ...STAND, shades: "down", mouth: "grin" },
  { face: "front", hip: 0, head: 1, hair: { ...HAIR, lean: 1 }, left: [[-6, 1], [-9, -5]], right: HIP, legL: [[-1, 6], [-1, 12]], legR: [[2, 5], [3, 10]], shades: "down", mouth: "grin" }
];

export interface Seen {
  x: number;
  y: number;
}
/**
 * The show as it stands: its clock (less than nought, he has not seen him), how long he has been in view, and the last step it was asked for; and the
 * steps till somebody else is on him (order 151): the raven, who is quicker than the viking.
 */
export const state = { t: -1, a: -1, vis: 0, x: 0, v: 0, soon: Infinity };
export function begin() {
  Object.assign(state, { t: -1, a: -1, vis: 0, x: 0, v: 0, soon: Infinity });
}

/** On to step `t`: `inView`, his face is in the picture; `me`, who is coming; `x`, `y`, where he stands. */
export function step(t: number, inView: boolean, me: Seen, x: number, y: number) {
  const s = state;
  if (s.t < 0 || t < s.t) begin();
  const dt = s.t < 0 ? 0 : t - s.t;
  if (dt > 0) s.v = s.v * 0.5 + (Math.abs(me.x - s.x) / dt) * 0.5;
  s.t = t;
  s.x = me.x;
  if (s.a >= AT.still) return;
  // Out of the picture a while: what was going on is over, and what had not begun begins again.
  if (dt > 40) return void (s.a >= 0 ? (s.a = AT.still) : (s.vis = 0));
  const left = Math.max(0, Math.abs(x - me.x) - CLEAR);
  // Already up there, or on the roof over him: there is nobody.
  if (s.a < 0 && left === 0 && Math.abs(me.y - y) < 60) return void (s.a = AT.still);
  if (s.a < 0) {
    if (inView) s.vis += dt;
    if (s.vis >= (x - me.x < NEAR ? WAVES : PATIENCE)) s.a = 0;
    return;
  }
  s.a += dt * (view.reduced ? 1 : s.a < AT.gone ? Math.max(paceOf(s.a, left, s.v), Math.min(5, (AT.gone - s.a) / Math.max(1, s.soon))) : 1);
}

export function onBalcony() {
  const frames = new Map<string, Frame>();
  const kept = (name: string, make: () => Frame) => {
    let f = frames.get(name);
    if (!f) frames.set(name, (f = make()));
    return f;
  };
  const wave = (k: number) => kept(`wave ${k}`, () => pose(WAVE[k], `he waves ${k}`));
  const back = (k: number) => kept(`back ${k}`, () => pose(BACK[k], `he goes backwards ${k}`));
  /** A white glove on the hand he waves with: who is on a balcony has gloves. */
  const hand = once.bind(null, "a white glove, waving", () => {
    const p = pix(9, 10);
    ["..W.W....", "W.W.W....", "W.W.W.W..", "WWWWW.W..", "WWWWWWw..", ".WWWWw...", ".wWWw....", ".LLLL...."].forEach((r, j) => [...r].forEach((c, i) => c !== "." && put9(p, i + 1, j + 1, { W: E.white, w: E.whiteShade, L: E.lime }[c]!)));
    return p;
  });
  const glove = (k: number, dx: number, dy: number) => {
    const [hx, hy] = WAVE[k].left[1];
    stamp(hand(), Math.round(dx) + MID - 6 + hx - 4, Math.round(dy) + FOOT - 21 + hy - 8);
  };
  const waving = (k: number, dy = 0) => {
    put(wave(k), 0, dy);
    glove(k, corner.x, corner.y + dy);
  };
  /** Where his picture's corner is, this frame. */
  const corner = { x: 0, y: 0 };
  const put = (f: Frame, dx = 0, dy = 0) => stamp(f, Math.round(corner.x + dx), Math.round(corner.y + dy));
  /** He sees him: Langkaia's own, the other way round, for whoever comes comes from the left. */
  const sees = () =>
    kept("sees", () => {
      const f = pose({ ...POSES.sees, hip: -3, head: 5 }, "he sees who it is");
      const runs = Int16Array.from(f.runs);
      for (let i = 0; i < runs.length; i += 4) runs[i] = SIZE.w - f.runs[i] - f.runs[i + 2];
      return { ...f, name: `${f.name}, turned`, runs, x0: SIZE.w - f.x1, x1: SIZE.w - f.x0 };
    });
  const wigIn = (k: number) => once(`a wig, going in ${k}`, () => looseWig(44, { ...HAIR, up: 13 + k * 2, down: 12 }, 0, [1.05, 0.72, 0.42, 0.2][k], [1, 1.06, 1.12, 1.1][k]));
  const glasses = (deg: number) => once(`his shades on the rail ${deg}`, () => turn(shades(13, 5), deg, 1, 1, 30, 30, 15, 15));

  /** Half his curtain from `x`, `w` wide of the fifteen it is: its folds closer the less of it is drawn; `sway` leans its hem. */
  const VELVET = [DARK, E.plumDark, E.plum, E.plumLight, E.plum, E.plumDark] as const;
  function half(x: number, top: number, w: number, side: 1 | -1, sway: number) {
    for (let i = 0; i < w; i++) {
      const u = side > 0 ? i : w - 1 - i;
      const fold = Math.floor((u / w) * 15 + 0.5) % 6;
      const lean = (y0: number) => Math.round((sway * (y0 / DRAPE.h) ** 2 * (u + 4)) / 12) * side;
      const h = DRAPE.h - 3;
      for (const [a, b] of [[0, 18], [18, 32], [32, h]] as const) R(x + i + lean((a + b) / 2), top + a, 1, b - a, VELVET[fold]);
      R(x + i + lean(h), top + h, 1, 2, fold === 0 ? E.poison : E.lime);
    }
  }
  /** The rail he has hung it from, its valance in scallops, a cord with a tassel at each end. */
  function pelmet(x: number, top: number) {
    R(x - 2, top - 2, DRAPE.w + 4, 2, "#c9a03c");
    R(x - 3, top - 3, 2, 4, "#ecd28a"), R(x + DRAPE.w + 1, top - 3, 2, 4, "#c9a03c");
    for (let i = 0; i < DRAPE.w; i++) {
      const d = Math.round(Math.sin(((i % 10) / 9) * Math.PI) * 3);
      R(x + i, top, 1, 4 + d, i % 10 === 0 ? DARK : i % 10 < 4 ? E.plum : E.plumDark);
      R(x + i, top + 4 + d, 1, 1, E.lime);
    }
  }
  const drape = (x: number, top: number, shut: number, sway: number) => {
    const w = Math.round(6 + shut * (DRAPE.w / 2 - 6));
    half(x, top, w, 1, sway), half(x + DRAPE.w - w, top, w, -1, sway);
  };
  const breath = (t: number) => (view.reduced ? 0 : Math.sin(t * 0.045) * 0.8);

  return {
    ahead: [() => wave(0), () => wave(1), () => wave(2), () => sees(), () => back(0), () => back(1), ...[0, 1, 2, 3].map((k) => () => wigIn(k)), ...[0, 15, 30, -15, -30].map((d) => () => glasses(d))],
    /** `x`, `y` the balcony's left and its floor; `age` the rune's ring's; `rail` puts the balusters back before him; true as his wig goes in, once. */
    draw(x: number, y: number, age: number, t: number, me: Seen, rail: () => void): boolean {
      const hx = x + HE;
      const top = y - DRAPE.h;
      const left = x + DRAPE.x;
      const was = state.a;
      const face = y - 26;
      if (age < 0) step(t, hx + 6 < view.camX + view.w && hx - 6 > view.camX && face > view.camY + 8, me, hx, y);
      const a = state.a;
      corner.x = hx - MID;
      corner.y = y + 4 - FOOT;
      const railShades = (fall: number) => {
        // Over the rail by both arms, so that both glasses look at whoever comes (order 152: on their edge they were taken for somebody); they rock a little.
        const k = a - AT.yank;
        const q = clamp(k / 16);
        const deg = view.reduced || k < 16 ? 0 : Math.round((44 * Math.sin((k - 12) / 4) * Math.exp(-(k - 16) / 14)) / 15) * 15;
        stamp(glasses(clamp(deg, -30, 30)), Math.round(hx - 7 + (view.reduced ? 0 : (1 - q) * 3)) - 15, Math.round(y - 10 - (view.reduced ? 0 : Math.sin(q * Math.PI) * 15 + (1 - q) * 13) + fall) - 15);
      };
      if (age >= 0) {
        // The rune's ring: the rail lets go, and curtain, shades and all go down behind the balcony.
        const f = age * age * 0.16;
        if (f > DRAPE.h + 8) return false;
        const done = under(y);
        drape(left, top + f, 1, Math.sin(age * 0.4) * 3);
        pelmet(left, top + f);
        done();
        rail();
        if (a >= AT.yank) railShades(f * 0.8);
        return false;
      }
      if (view.reduced) {
        drape(left, top, 1, 0);
        pelmet(left, top);
        if (a < FADES) {
          const g = ctx();
          const was01 = g.globalAlpha;
          g.globalAlpha = was01 * (a < 0 ? 1 : 1 - a / FADES);
          const done = under(y + 3);
          waving(0);
          done();
          g.globalAlpha = was01;
        }
        rail();
        if (a >= FADES) railShades(0);
        return false;
      }
      const shut = a < AT.back ? 0 : smooth((a - AT.back - 4) / (AT.stuck - AT.back - 4));
      const after = a - AT.gone;
      const sway = a < AT.stuck ? breath(t) : after < 0 ? 2 : Math.sin(after * 0.24) * 4 * Math.exp(-after / 26) + breath(t) * clamp(after / 40);
      if (shut < 1) R(left + 5, top + 3, DRAPE.w - 10, DRAPE.h - 3, DARK);
      if (a < AT.back) {
        drape(left, top, 0, sway);
        pelmet(left, top);
        // In the middle of a wave; and in the middle of a wave he stops. (His boots are behind the balcony's edge.)
        const done = under(y + 3);
        if (a < 0) waving([0, 1, 0, 2][Math.floor(t / 9) % 4]);
        else if (a < 5) waving(0, -1);
        else put(sees(), 0, a < 8 ? -1 : 0);
        done();
      } else if (a < AT.gone) {
        const k = a - AT.back;
        const done = under(y + 3);
        if (a < AT.stuck) put(back(Math.floor(k / 5) % 2), Math.min(3, k * 0.2), -Math.min(2, Math.floor(k / 7)));
        done();
        drape(left, top, shut, sway);
        pelmet(left, top);
        // What will not go in: caught between the halves; a tug, another; in.
        if (a >= AT.stuck - 6) {
          const tug = a < AT.stuck + 6 ? 0 : a < AT.yank ? (Math.floor(a / 3) % 2 ? 1 : 0) : a < AT.yank + 4 ? 2 : 3;
          stamp(wigIn(tug), hx + 3 - 22, y - 26 - 22 + (tug === 1 ? 1 : 0));
        }
      } else {
        drape(left, top, 1, sway);
        pelmet(left, top);
        if (after < 12) star(hx + 3, y - 26, Math.floor(after) + 2, 5);
      }
      rail();
      if (a >= AT.yank) railShades(0);
      return was < AT.yank && a >= AT.yank;
    }
  };
}
