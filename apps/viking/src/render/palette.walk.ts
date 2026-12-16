import { ctx, target, view } from "@larshansen/pixelkit/paint";
import { ENEMY, ROLES } from "@larshansen/pixelkit/palette";
import { skyFor, type Phase } from "@larshansen/pixelkit/oslo";
import { drawSky } from "@larshansen/pixelkit/sky";
import { KIND, leap, windingUp, type Enemy } from "../game/enemies";
import { newPlay, type Play } from "../game/play";
import { playMoves, type Move } from "../game/bot";
import { SHIELD_RULES } from "../game/shield";
import { loadLevel } from "../levels/index";
import * as ROUTES from "../levels/routes";
import type { View } from "../levels/types";
import { areaRecorder, levelPaint, parseColour, skyPainter, type Painted } from "./fields";
import { drawEnemy, drawShot } from "./pickups";
import { eyes, forgetShapes, freshRings, invaders, lastShape, outlined, type Sprite } from "./sprite";
import { hueOf, leanFor } from "../alive/glamour";
import { clock, moving } from "../alive/parts";
import { drawnLook } from "../alive/natural";
import { DRAWN, EDGE, piece } from "../alive/ground";
// As the page draws once feel's file has come (the looks it registers, the textured set's and the props kit's hooks), as the suite's
// thread had it when this drawing was done there (the test file imports feel's file).
import "./feel";
import "../alive/props";

// For tests only, never imported by the page: the drawing of `render/palette.test.ts` (orders 18 to 50), moved here from the test's own
// file in order 68 so that it runs in workers (`palette.worker.ts`, `workers.ts`) and not on the suite's thread, where a walk through
// stand-in canvases leaves every file after it slower (orders 56, 65). What it draws is as it was; the test asserts on what comes back:
// one level's enemies along its route, and what it paints by layer by day (with its textured set's materials and how quiet each is).

const POLE = new Set(["akerselva", "nordmarka", "stortinget", "ekeberg", "nabolaget", "bygdoy", "vigelandsparken", "korketrekkeren", "ostensjovannet", "bjorvika", "gamlebyen"]);
const routeOf = (id: string) => (ROUTES as unknown as Record<string, Move[]>)[`${id.toUpperCase()}_ROUTE`];
const viewOf = (p: Play): View => ({ sky: skyFor(new Date(2026, 5, 15, 12), "day"), t: p.t, alpha: 1, doors: new Map(), now: new Date(2026, 5, 15, 12), him: { x: p.body.x, y: p.body.y }, flourish: null, facing: p.body.facing, troll: p.troll, flags: [], enemies: p.enemies, boss: p.boss?.state ?? null, cleared: [], runeAt: p.runeAt, grounds: p.grounds?.state ?? null });

/** A canvas context that draws nothing: `outlined` paints its sprites on these, and the walk reads what it noted. */
const fakeCtx = () => ({ fillStyle: "", globalCompositeOperation: "source-over", globalAlpha: 1, fillRect() {}, drawImage() {} });

/** Every shape `outlined` makes while drawing: its body rectangles (world pixels) and colours, and its outline's colour. */
interface Shape {
  rim: string;
  rects: { x: number; y: number; w: number; h: number; c: string }[];
}

/** Each sprite's glow after dark, as `glows` works it out (order 50), worked out once a sprite. */
const HUES = new WeakMap<Sprite, string>();
const hueOfSprite = (s: Sprite) => HUES.get(s) ?? (HUES.set(s, hueOf(s)), HUES.get(s)!);
/** The glow of the largest shape outlined since `freshRings` that glows (one in the warning red), or null. */
function glowDrawn(): string | null {
  let best: Sprite | null = null;
  invaders((s) => {
    if (!best || s.shape.width * s.shape.height > best.shape.width * best.shape.height) best = s;
  });
  return best ? hueOfSprite(best) : null;
}

/** Draws one enemy (or a shot) through `outlined`, as the page does (with the outline the page gives it), and returns the shape it made. */
function drawn(draw: () => void, who?: object, rim?: string): Shape | null {
  target(fakeCtx() as unknown as CanvasRenderingContext2D);
  freshRings();
  outlined(draw, who, rim);
  const s = lastShape();
  if (!s.colours.length) return null;
  return { rim: s.rim, rects: s.colours.map((c, i) => ({ x: s.rects[i * 4] + view.camX, y: s.rects[i * 4 + 1] + view.camY, w: s.rects[i * 4 + 2], h: s.rects[i * 4 + 3], c })) };
}

/** What one level's walk found (lists, so a worker can hand it back). */
export interface EnemyWalk {
  seen: [string, string[], { top: number; box: number; level: string; t: number }[]][];
  shots: [string, string[]][];
  withEyes: string[];
  wrongRim: string[];
  calmSeen: string[];
  accent: [string, number][];
  glows: [string, [string, string[]][]][];
}

/** The neons near a role: the purple, its dark, the electric blue, the magenta. */
const NEAR_ROLE_COLOURS = new Set<string>([ENEMY.purple, ENEMY.purpleDark, ENEMY.blue, ENEMY.magenta]);

/** One level's enemies, the troll, the bosses and what they throw, as its route finds them every seventh step, drawn as the page draws them. */
export async function enemyWalk(id: string): Promise<EnemyWalk> {
  const seen = new Map<string, { colours: Set<string>; tops: { top: number; box: number; level: string; t: number }[] }>();
  const shotColours = new Map<string, Set<string>>();
  const withEyes = new Set<string>();
  const wrongRim: string[] = [];
  const calmSeen = new Set<string>();
  const accentShare = new Map<string, number>();
  const glowsSeen = new Map<string, Map<string, Set<string>>>();
  const glowSeen = (thing: string, state: string, hue: string | null) => {
    if (!hue) return;
    const st = glowsSeen.get(thing) ?? glowsSeen.set(thing, new Map()).get(thing)!;
    (st.get(state) ?? st.set(state, new Set()).get(state)!).add(hue);
  };
  const g = globalThis as Record<string, unknown>;
  const before = { document: g.document, view: { ...view }, target: ctx(), clock: clock.t };
  // A document whose canvases draw nothing.
  g.document = {
    createElement() {
      const c = { width: 0, height: 0, ctx: fakeCtx(), getContext: () => c.ctx };
      return c;
    }
  };
  Object.assign(view, { camX: 0, camY: 0, camXf: 0, camYf: 0, w: 4000, h: 4000, reduced: false });
  try {
    const def = await loadLevel(id);
    const p = newPlay(def, { pole: POLE.has(def.id), shield: SHIELD_RULES, hasShield: def.rune > 10 });
    // As the page draws it: in its level's lean (order 27).
    leanFor(def.id);
    const look = (e: Enemy) => {
      if (!e.alive) return;
      // As the page draws it (`foe` in main.ts): the calm pale while it cannot hurt him, the warning red while it can.
      const shape = drawn(() => void (def.art.enemy?.(e, viewOf(p)) || drawEnemy(e, p.t)), e, e.calm ? ROLES.calm : ENEMY.warning);
      // As it is drawn: a figure of its place's own under its own name (order 47, `drawAs`).
      const name = `${drawnLook(e.def)}${e.def.kind === "thrower" && e.def.look === "gull" ? " (thrower)" : ""}`;
      const s = seen.get(name) ?? { colours: new Set<string>(), tops: [] };
      seen.set(name, s);
      if (!shape) return;
      // Calm: as the rules say, or (a guard still a statue before the first step) as its drawing says.
      const isCalm = !!e.calm || (def.id === "gamlebyen" && e.def.look === "guard" && !e.n);
      if (shape.rim !== (isCalm ? ROLES.calm : ENEMY.warning)) wrongRim.push(`${name} in ${def.id} at step ${p.t}: ${shape.rim} while ${isCalm ? "calm" : "not calm"}`);
      // What is calm (a statue as stone, a guard still a statue, a sledger pulled off) is drawn in its own colours.
      if (isCalm) {
        calmSeen.add(name);
        return;
      }
      for (const r of shape.rects) s.colours.add(r.c);
      // Its glow after dark in the state it is in (order 50): winding up, in its leap or under the water, moving or still.
      const state = windingUp(e, p.t) ? "winding up" : e.def.kind === "jumper" ? (leap(e, p.t).up > 0 ? "leaping" : "under") : moving(e) ? "moving" : "still";
      glowSeen(`${name} #${p.enemies.indexOf(e)} in ${def.id}`, state, glowDrawn());
      // How much of it is a neon that sits near a role (order 27): an accent only.
      let near = 0;
      let all = 0;
      for (const r of shape.rects) {
        all += r.w * r.h;
        if (NEAR_ROLE_COLOURS.has(r.c)) near += r.w * r.h;
      }
      if (all) accentShare.set(`${name} (${def.id})`, Math.max(accentShare.get(`${name} (${def.id})`) ?? 0, near / all));
      if (eyes(e).length) withEyes.add(name);
      // Where the picture's head is, over the box, against the box's top (where he lands): not while a
      // thrower's arm is up (its arm and what it throws are over its head then).
      const box = { x: e.x - e.w / 2, y: e.y - e.h, w: e.w };
      const over = shape.rects.filter((r) => r.x < box.x + box.w && r.x + r.w > box.x);
      if (KIND[e.def.kind].stomp && !windingUp(e, p.t) && over.length) s.tops.push({ top: Math.min(...over.map((r) => r.y)), box: box.y, level: def.id, t: p.t });
    };
    playMoves(p, routeOf(def.id), {
      max: 60 * 300,
      until: (q) => {
        if (q.t % 7 === 0) {
          // The frames' clock as the page sets it each frame (`shadows` in `render/feel.ts`): a flyer beats its wings by it.
          clock.t = q.t;
          q.enemies.forEach(look);
          // The troll and the bosses (order 50: their glow after dark in each phase, the largest shape they outline).
          target(fakeCtx() as unknown as CanvasRenderingContext2D);
          if (q.troll) {
            freshRings();
            def.art.troll?.(q.troll, viewOf(q));
            glowSeen(`the troll in ${def.id}`, `${q.troll.phase}, ${q.troll.hits} hits`, glowDrawn());
          }
          if (q.boss) {
            freshRings();
            def.art.boss?.(q.boss.state, viewOf(q));
            const b = q.boss.state as { phase?: string; hits?: number };
            glowSeen(`the boss of ${def.id}`, `${b.phase}, ${b.hits} hits`, glowDrawn());
          }
          for (const sh of q.shots) {
            const name = q.enemies[sh.by]?.def.look ?? "?";
            const shape = drawn(() => void (def.art.shot?.(sh, viewOf(q)) || drawShot(sh)));
            const set = shotColours.get(name) ?? new Set<string>();
            shotColours.set(name, set);
            for (const r of shape?.rects ?? []) set.add(r.c);
            if (shape && shape.rim !== ENEMY.warning) wrongRim.push(`${name}'s shot in ${def.id}: ${shape.rim}`);
          }
        }
        return false;
      }
    });
  } finally {
    // What was noted and kept goes with the stand-in, and the view, the target and the clock are put back (order 50).
    freshRings();
    forgetShapes();
    clock.t = before.clock;
    if (before.document === undefined) delete g.document;
    else g.document = before.document;
    leanFor("");
    Object.assign(view, before.view);
    target(before.target);
  }
  return {
    seen: [...seen].map(([n, s]) => [n, [...s.colours], s.tops]),
    shots: [...shotColours].map(([n, s]) => [n, [...s]]),
    withEyes: [...withEyes],
    wrongRim,
    calmSeen: [...calmSeen],
    accent: [...accentShare],
    glows: [...glowsSeen].map(([t, st]) => [t, [...st].map(([s, h]) => [s, [...h]] as [string, string[]])])
  };
}

/** What a level paints by layer by day, as lists; and each material its tiles drew, with how quiet it is (order 28's measure). */
export interface PaintWalk {
  painted: Record<keyof Painted, [string, number][]>;
  materials: [string, number][];
}
/** CIE L* of a colour. */
const L = (c: string) => {
  const [r, g, b] = parseColour(c)!.rgb.map((v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));
  const Y = r * 0.2126 + g * 0.7152 + b * 0.0722;
  return 116 * (Y > 216 / 24389 ? Math.cbrt(Y) : ((24389 / 27) * Y + 16) / 116) - 16;
};
/** One level's paint, by day (`levelPaint`), and its tiles' materials: the mean lightness between neighbouring pixels of each. */
export async function paintWalk(id: string): Promise<PaintWalk> {
  DRAWN.grains = new Set();
  const p = levelPaint(await loadLevel(id), "day");
  const materials: [string, number][] = [];
  for (const g of DRAWN.grains) {
    let sum = 0;
    let n = 0;
    // Its four variants as a tile under the sky and as one inside.
    for (let v = 0; v < 4; v++)
      for (const m of [0, EDGE.TOP]) {
        const pc = piece(g, v * 37 + 1, v * 11 + 3, m);
        const W = 16;
        const px: (number | null)[] = new Array(W * pc.h).fill(null);
        for (let i = 0; i < pc.runs.length; i += 4) for (let k = 0; k < pc.runs[i + 2]; k++) px[pc.runs[i + 1] * W + pc.runs[i] + k] = L(pc.ink[pc.runs[i + 3]]);
        // The tile itself, not the tufts over its top.
        for (let y = 3; y < pc.h; y++)
          for (let x = 0; x < W; x++) {
            const a = px[y * W + x];
            if (a === null) continue;
            for (const b of [x + 1 < W ? px[y * W + x + 1] : null, y + 1 < pc.h ? px[(y + 1) * W + x] : null]) {
              if (b === null) continue;
              sum += Math.abs(a - b);
              n++;
            }
          }
      }
    materials.push([g.name, sum / n]);
  }
  DRAWN.grains = undefined;
  const list = (m: Map<string, number>) => [...m];
  return { painted: { sky: list(p.sky), far: list(p.far), mid: list(p.mid), near: list(p.near), lane: list(p.lane), ground: list(p.ground), things: list(p.things), midground: list(p.midground), band: list(p.band), between: list(p.between) }, materials };
}

/**
 * Every phase's sky as `drawSky` paints it at 320 x 200: every colour and the area it covers (its sun or moon too); with a level's id, as
 * that level's sky is painted in each phase (order 82: its own, `alive/heavens.ts`, where it has one).
 */
export async function skyAreas(id = ""): Promise<Record<Phase, [string, number][]>> {
  const def = id ? await loadLevel(id) : null;
  const out = {} as Record<Phase, [string, number][]>;
  const was = { ...view, g: ctx() };
  try {
    for (const phase of ["day", "evening", "twilight", "night"] as Phase[]) {
      const rec = areaRecorder();
      target(rec.ctx);
      Object.assign(view, { w: 320, h: 200, camX: 0, camY: 0 });
      (def ? skyPainter(def, phase) : drawSky)(skyFor(new Date(2026, 5, 15, 12), phase), 0);
      out[phase] = [...rec.area];
    }
  } finally {
    target(was.g);
    Object.assign(view, { w: was.w, h: was.h, camX: was.camX, camY: was.camY });
  }
  return out;
}

export type PaletteJob = { part: "enemies" | "paint" | "skies"; id: string };
export const paletteJob = async (job: PaletteJob): Promise<EnemyWalk | PaintWalk | Record<Phase, [string, number][]>> =>
  job.part === "enemies" ? enemyWalk(job.id) : job.part === "paint" ? paintWalk(job.id) : skyAreas(job.id);
