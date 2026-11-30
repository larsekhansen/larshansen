import { afterAll, describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { PLAYER, TILE } from "@larshansen/pixelkit/config";
import { ctx, lights, target, view } from "@larshansen/pixelkit/paint";
import { ENEMY, ROLES, STAND } from "@larshansen/pixelkit/palette";
import { skyFor, type Phase } from "@larshansen/pixelkit/oslo";
import { autopilot, type Move } from "../game/bot";
import { newPlay, stepPlay, type Play } from "../game/play";
import { SHIELD_RULES } from "../game/shield";
import { BUILT, ORDER, loadLevel } from "../levels/index";
import * as ROUTES from "../levels/routes";
import type { LevelDef, View } from "../levels/types";
import { ANY_METHOD, deltaE, parseColour, skyOf, tinted, type Rgb } from "../render/fields";
import { drawTiles } from "../render/tiles";
import "./langkaiaanswers";
import { FLIGHT_STEPS, BACK_STEPS, RING_STEPS, SWING_STEPS, AWAY_STEPS, CHEER_STEPS, answersOf, drawAnswers, forgetAnswers, resetAnswers, stepAnswers, type Answer } from "./answers";

// What answers him (order 54, `alive/answers.ts`). For every answer of every level:
// 1. it fires on its cause (he comes by, walks through it, lands by it) and on nothing else, and it stops (comes to rest, or its
//    flakes, birds, rings or swing are gone) once he has gone;
// 2. along each level's scripted route, the play's state after every step of the rules is the same after the answers have been
//    stepped (and drawn) as before: an answer reads the play and never writes it, so a run with them is a run without them, step for
//    step, the rules being deterministic; and nothing they do draws a random number;
// 3. its colours keep off the warning red, the paint, what he takes, what he uses, the bosses' violet, the calm pale and his own by
//    day, off the warning red, the paint and what he takes under the level's own sky too, and off the glamour's neons (ADR 0044, 0050);
//    where it is in the place's own colour there (snow off a spruce), it is held off his and the calm pale as the place is.
// With reduced motion each is held by `render/reduced.test.ts` (part 8): still, or a single change of state, never flickering.

/**
 * The levels that have answers, and none other: order 54's eight and order 55's six (Østensjøvannet, Ekeberg, Akerselva, Slottet, and
 * Langkaia's gulls, which live in feel's file: it is the first script's level, and what its own file draws costs every visitor).
 */
const WITH = ["akershus", "radhuset", "holmenkollen", "nordmarka", "bygdoy", "vigelandsparken", "korketrekkeren", "gamlebyen", "ostensjovannet", "ekeberg", "akerselva", "slottet", "langkaia"];

const optsFor = (def: LevelDef) => ({ pole: ORDER.indexOf(def.id) > ORDER.indexOf("holmenkollen"), shield: SHIELD_RULES, hasShield: def.rune > 10 });
const routeOf = (id: string): Move[] => (ROUTES as unknown as Record<string, Move[]>)[`${id.toUpperCase()}_ROUTE`];

/** A play stood where an answer's cause is: his middle at x, his feet at y; on the ground or not. The rules are not stepped. */
function standAt(p: Play, x: number, feet: number, ground: boolean, t: number) {
  p.t = t;
  p.body.x = x - PLAYER.w / 2;
  p.body.y = feet - PLAYER.h;
  p.body.onGround = ground;
  stepAnswers(p);
}

/** Where an answer's cause is: a place on its ground he walks through, and whether he must land there (a ring on the water). */
function causeOf(a: Answer, p: Play): { x: number; feet: number; land: boolean } {
  if (a.kind === "shed") return { x: a.x + a.w / 2, feet: a.kick > 0 ? a.y + 3 : a.ground, land: false };
  if (a.kind === "flock") return { x: a.at[0].x, feet: a.at[0].y, land: false };
  if (a.kind === "stems") return { x: a.at[0].x, feet: a.at[0].y, land: false };
  if (a.kind === "ripple") return { x: a.spans[0].x0 - 4, feet: a.spans[0].y, land: true };
  if (a.kind === "rope") return { x: (a.spans[0].x0 + a.spans[0].x1) / 2, feet: a.spans[0].y + 12, land: false };
  if (a.kind === "paddle") return { x: a.at[0].x, feet: a.at[0].y, land: false };
  if (a.kind === "cheer") {
    for (let i = 0; i < a.n; i++) {
      const s = a.spot(i);
      if (s) return { x: s.x, feet: s.ground, land: false };
    }
    throw new Error(`${a.name}: no flag`);
  }
  // Prints: the first column of the stretch whose ground takes a print, its top.
  for (let c = Math.floor(a.x0 / TILE); c < Math.floor(a.x1 / TILE); c++)
    for (let r = 1; r < p.map.rows; r++) if (a.on.includes(p.map.tileAt(c, r)) && p.map.tileAt(c, r - 1) === ".") return { x: c * TILE + 8, feet: r * TILE, land: false };
  throw new Error(`${a.name}: no ground that takes a print`);
}

/** What an answer remembers, as one string: whether it has fired and how. */
const memory = (a: Answer): string =>
  a.kind === "shed"
    ? String(a.at)
    : a.kind === "flock"
      ? String(a.lifted)
      : a.kind === "stems"
        ? Array.from(a.lean).join()
        : a.kind === "prints"
          ? `${a.n}`
          : a.kind === "paddle"
            ? `${a.out}|${Array.from(a.off).join()}`
            : Array.from(a.at).join();
/** At rest at step t: nothing falling, the flock sitting, every stem upright, no ring spreading, no rope swinging (prints stay: that is their answer). */
const atRest = (a: Answer, t: number) =>
  a.kind === "shed"
    ? a.at < 0 || t - a.at >= a.life
    : a.kind === "flock"
      ? a.lifted < 0
      : a.kind === "stems"
        ? a.lean.every((l) => l === 0) && a.speed.every((s) => s === 0)
        : a.kind === "prints"
          ? true
          : a.kind === "paddle"
            ? !a.out && a.off.every((o) => o === 0)
            : a.at.every((at) => at < 0 || t - at >= (a.kind === "ripple" ? RING_STEPS : a.kind === "cheer" ? CHEER_STEPS : SWING_STEPS));

/** A recorder of what a drawing does: every rectangle and copy, with its colour; a stand-in canvas that draws nothing. */
function recording(draw: () => void): string {
  const calls: string[] = [];
  let style = "";
  const base: Record<string, unknown> = {
    globalAlpha: 1,
    get fillStyle() {
      return style;
    },
    set fillStyle(v: string) {
      style = v;
    },
    fillRect: (x: number, y: number, w: number, h: number) => calls.push(`r${x},${y},${w},${h},${style}`),
    drawImage: (_c: unknown, x: number, y: number) => calls.push(`d${x},${y}`)
  };
  Object.setPrototypeOf(base, ANY_METHOD);
  const was = ctx();
  target(base as unknown as CanvasRenderingContext2D);
  try {
    draw();
  } finally {
    target(was);
    lights.length = 0;
  }
  return calls.join(";");
}
/** Every colour a drawing paints (where there is no page a piece is drawn as rectangles, so its colours show). */
function colours(draw: () => void): Set<string> {
  const out = new Set<string>();
  for (const c of recording(draw).split(";")) {
    const m = /^r[-\d.]+,[-\d.]+,[-\d.]+,[-\d.]+,(.+)$/.exec(c);
    if (m) out.add(m[1]);
  }
  return out;
}

/** A colour as #rrggbb, or "" for what is not one. */
const hexOf = (rgb: Rgb | undefined) => (rgb ? "#" + rgb.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("") : "");

/** A view of the place, the camera on (x, y), the clock at t. */
function viewAt(def: LevelDef, x: number, y: number, t: number): View {
  Object.assign(view, { w: 320, h: 200, k: 1, camX: Math.round(x - 160), camXf: Math.round(x - 160), camY: Math.round(y - 120), camYf: Math.round(y - 120) });
  return { sky: skyOf(def, "day"), t, alpha: 1, doors: new Map(), now: new Date(2026, 5, 15, 12), him: { x, y }, flourish: null, facing: 1, troll: null, flags: [], enemies: [], boss: null, cleared: [], runeAt: null, grounds: null };
}

const levels: { def: LevelDef; p: Play }[] = [];
async function every() {
  if (!levels.length) for (const id of WITH) {
    const def = await loadLevel(id);
    levels.push({ def, p: newPlay(def, optsFor(def)) });
  }
  return levels;
}

const was = { ...view };
afterAll(() => {
  // Every answer at rest again, and the view as it was: the next file draws as it would have.
  forgetAnswers();
  Object.assign(view, was);
});

describe("what answers him (order 54)", () => {
  test("the levels that have answers are these, and every answer has a name; Langkaia's are feel's file's, its own file has none", async () => {
    for (const st of BUILT) await loadLevel(st.id);
    const have = BUILT.map((s) => s.id).filter((id) => answersOf(id).length);
    expect(have.sort()).toEqual([...WITH].sort());
    expect(readFileSync(new URL("../levels/langkaia.ts", import.meta.url), "utf8")).not.toContain("alive/answers");
    for (const id of WITH) for (const a of answersOf(id)) expect(a.name.length).toBeGreaterThan(5);
  });

  test("each fires on its cause and not before it, and stops once he has gone", async () => {
    const found: string[] = [];
    for (const { def, p } of await every())
      for (const a of answersOf(def.id)) {
        resetAnswers(def.id);
        const c = causeOf(a, p);
        let t = 10;
        // Far away a while: nothing fires.
        for (let k = 0; k < 40; k++) standAt(p, c.x - 2000, c.feet, true, t++);
        if (!atRest(a, t) || memory(a) !== memory((resetAnswers(def.id), a))) found.push(`${def.id}: ${a.name} fired with him far away`);
        const before = memory(a);
        let fired = false;
        const at = (x: number, feet: number, ground: boolean) => {
          standAt(p, x, feet, ground, t++);
          fired ||= memory(a) !== before;
        };
        // He comes by: walking through its place on its ground, a step and a half a step; or a hop that lands by it.
        if (c.land) {
          for (let k = 0; k < 10; k++) at(c.x - 30 + k * 3, c.feet - 8, false);
          at(c.x, c.feet, true);
        } else for (let x = c.x - 80; x <= c.x + 80; x += 1.5) at(x, c.feet, true);
        if (!fired) found.push(`${def.id}: ${a.name} did not fire on its cause`);
        // Gone, long enough for all of it to be over: it is at rest, and draws as at rest (its flakes, rings and birds gone or home).
        const prints = memory(a);
        for (let k = 0; k < Math.max(FLIGHT_STEPS + BACK_STEPS, RING_STEPS, SWING_STEPS, AWAY_STEPS) + 360; k++) standAt(p, c.x - 2000, c.feet, true, t++);
        if (!atRest(a, t)) found.push(`${def.id}: ${a.name} did not stop`);
        if (a.kind === "prints" && memory(a) !== prints) found.push(`${def.id}: ${a.name} went on printing with him gone`);
        const v = viewAt(def, c.x, c.feet, t);
        const now = recording(() => (drawAnswers([a], v, "back"), drawAnswers([a], v, "front")));
        if (a.kind !== "prints") {
          resetAnswers(def.id);
          const rest = recording(() => (drawAnswers([a], v, "back"), drawAnswers([a], v, "front")));
          if (now !== rest) found.push(`${def.id}: ${a.name} draws otherwise than at rest after it stopped`);
        }
      }
    expect(found).toEqual([]);
  }, 60_000);

  test("a run of each level's route with every answer stepped and drawn plays as a run without them, step for step, and they draw no random number", async () => {
    const found: string[] = [];
    const random = Math.random;
    let drawn = 0;
    /** The play's state at a step, as a number: his body, hearts, lives, skilling, the events, the sheep, the enemies. */
    const print = (p: Play, ev: object) => {
      let h = 0x811c9dc5;
      const mix = (n: number) => (h = Math.imul(h ^ (Math.round(n * 4096) | 0), 16777619));
      const b = p.body;
      [p.t, b.x, b.y, b.vx, b.vy, b.onGround ? 1 : 0, p.hearts, p.lives, p.found].forEach(mix);
      for (const [k, v] of Object.entries(ev)) mix(k.length), mix(typeof v === "number" ? v : v === null ? -1 : v === true ? 1 : Array.isArray(v) ? v.length : 0);
      for (const sh of p.sheep) mix(sh.x), mix(sh.bottom), mix(sh.dir);
      for (const e of p.enemies) mix(e.x), mix(e.y), mix(e.alive ? 1 : 0);
      return h >>> 0;
    };
    try {
      // One run a level: after every step of the rules the answers are stepped (and every eighth step drawn), and the play's state
      // must be the same after them as before. The rules being deterministic, a run with them is then a run without them.
      for (const { def } of await every()) {
        const p = newPlay(def, optsFor(def));
        const pilot = autopilot(routeOf(def.id));
        resetAnswers(def.id);
        for (let s = 0; s < 60 * 300 && p.runeAt === null; s++) {
          const keys = pilot(p);
          if (!keys) break;
          const ev = stepPlay(p, keys);
          const before = print(p, ev);
          Math.random = () => {
            drawn++;
            return random();
          };
          stepAnswers(p);
          // Drawn every eighth step (every fourth until order 55, which doubled the levels with answers: the suite's time).
          if (s % 8 === 0) {
            const v = viewAt(def, p.body.x + 5, p.body.y + 7, p.t);
            recording(() => (drawAnswers(answersOf(def.id), v, "back"), drawAnswers(answersOf(def.id), v, "front")));
          }
          Math.random = random;
          if (print(p, ev) !== before) {
            found.push(`${def.id}: the play changed at step ${s}`);
            break;
          }
        }
      }
    } finally {
      Math.random = random;
    }
    expect(found).toEqual([]);
    expect(drawn).toBe(0);
  }, 120_000);

  test("their colours keep off every role's by day, off the warning red, the paint and what he takes under the level's own sky too, and off the glamour's neons (off his and the calm pale only where the place does not already paint them: snow off a spruce is the snow's own)", async () => {
    const roles: [string, string][] = [["the warning red", ENEMY.warning], ["the paint", STAND.top], ...["him", "take", "now", "use", "calm"].flatMap((r) => ROLES.COLOURS[r].map((c) => [r, c] as [string, string]))];
    /** After dusk what must still stand out from anything harmless: what hurts, where he stands, what he takes (his rim tells him apart, ADR 0040). */
    const dusk = new Set(["the warning red", "the paint", "take"]);
    const found: string[] = [];
    let checked = 0;
    for (const { def, p } of await every()) {
      // By day, and under the level's own sky where it has one pinned (a level pinned to the day is never seen at night: lessons, order 39).
      const pinned = def.sky === "winterday" ? "day" : def.sky ? skyFor(new Date(2026, 0, 15, 12), def.sky).phase : null;
      const phases: Phase[] = pinned ? [...new Set<Phase>(["day", pinned])] : ["day", "evening", "twilight", "night"];
      for (const a of answersOf(def.id)) {
        resetAnswers(def.id);
        const c = causeOf(a, p);
        let t = 10;
        // The place's own colours there: what the level paints behind the lane, its tiles and what is in front, round the answer.
        // (Worked out only when a colour of its own comes near his or the calm pale: most never do.)
        let own: Set<string> | null = null;
        const ownColours = () => {
          if (own) return own;
          const v0 = viewAt(def, c.x, c.feet, 10);
          own = new Set([...colours(() => (def.art.back(v0), drawTiles(p.map, def.art, v0.sky, def.underground), def.art.front?.(v0)))].map((k) => hexOf(parseColour(k)?.rgb)));
          return own;
        };
        // Drawn at rest, and every few steps while it answers, so every colour it uses is drawn.
        const inks = new Set<string>();
        const draw = () => {
          const v = viewAt(def, c.x, c.feet, t);
          for (const k of colours(() => (drawAnswers([a], v, "back"), drawAnswers([a], v, "front")))) inks.add(k);
        };
        draw();
        if (c.land) {
          for (let k = 0; k < 10; k++) standAt(p, c.x - 30 + k * 3, c.feet - 8, false, t++);
          standAt(p, c.x, c.feet, true, t++);
        }
        for (let x = c.x - 80; x <= c.x + 80; x += 1.5) {
          standAt(p, x, c.feet, true, t++);
          if (t % 4 === 0) draw();
        }
        for (let k = 0; k < 40; k++) standAt(p, c.x, c.feet, true, t++), k % 2 || draw();
        for (const ink of inks) {
          const rgb = parseColour(ink)?.rgb as Rgb | undefined;
          if (!rgb) continue;
          checked++;
          const hex = hexOf(rgb);
          for (const phase of phases)
            for (const [role, rc] of roles) {
              if (phase !== "day" && !dusk.has(role)) continue;
              // The place's own colour (its snow, its bog) is held off his and the calm pale as the place is, by the palette test;
              // never off the warning red, the paint or what he takes.
              const d = deltaE(tinted(rgb, phase), tinted(parseColour(rc)!.rgb, phase));
              if (d < 10 && !dusk.has(role) && ownColours().has(hex)) continue;
              if (d < 10) found.push(`${def.id}: ${a.name}'s ${ink} is ${d.toFixed(1)} from ${role} ${rc} (${phase})`);
            }
          for (const n of ROLES.glamour) {
            const d = deltaE(rgb, parseColour(n)!.rgb);
            if (d < 8) found.push(`${def.id}: ${a.name}'s ${ink} is ${d.toFixed(1)} from the glamour's ${n}`);
          }
        }
      }
    }
    expect([...new Set(found)]).toEqual([]);
    expect(checked).toBeGreaterThan(60);
  }, 60_000);
});
