import { afterAll, describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { PLAYER, TILE } from "@larshansen/pixelkit/config";
import { ctx, lights, target, view } from "@larshansen/pixelkit/paint";
import { ENEMY, ROLES, STAND } from "@larshansen/pixelkit/palette";
import { skyFor, type Phase } from "@larshansen/pixelkit/oslo";
import { autopilot, type Move } from "../game/bot";
import { createEnemies } from "../game/enemies";
import { leftToRight, newPlay, stepPlay, type Play } from "../game/play";
import { SHIELD_RULES } from "../game/shield";
import { BUILT, ORDER, loadLevel } from "../levels/index";
import * as ROUTES from "../levels/routes";
import { MARKS, type LevelDef, type View } from "../levels/types";
import { widest } from "../render/widest";
import { boardRowsOf, cellOf } from "../render/lettering";
import { width as letterWidth } from "../render/letters";
import { POLE } from "@larshansen/pixelkit/checkpoint";
import { viewFor } from "@larshansen/pixelkit/stage";
import { footOf } from "@larshansen/pixelkit/tilemap";
import { ANY_METHOD, areaRecorder, deltaE, parseColour, skyOf, tinted, type Rgb } from "../render/fields";
import { drawTiles } from "../render/tiles";
import "./langkaiaanswers";
import { FLIGHT_STEPS, BACK_STEPS, RING_STEPS, SWING_STEPS, AWAY_STEPS, CHEER_STEPS, answersOf, drawAnswers, forgetAnswers, resetAnswers, stepAnswers, type Answer } from "./answers";
import { closerView } from "./closer";

// What answers him (order 54, `alive/answers.ts`). For every answer of every level:
// 1. it fires on its cause (he comes by, walks through it, lands by it) and on nothing else, and it stops (comes to rest, or its
//    flakes, birds, rings or swing are gone) once he has gone;
// 2. along each level's scripted route, the play's state after every step of the rules is the same after the answers have been
//    stepped (and drawn) as before: an answer reads the play and never writes it, so a run with them is a run without them, step for
//    step, the rules being deterministic; and nothing they do draws a random number;
// 3. its colours keep off the warning red, the paint, what he takes, what he uses, the bosses' violet, the calm pale and his own by
//    day, off the warning red, the paint and what he takes under the level's own sky too, and off the glamour's neons (ADR 0044, 0050);
//    where it is in the place's own colour there (snow off a spruce), it is held off his and the calm pale as the place is;
// 4. (order 56) where it rests, a bird, a water bird afloat or a crowd's lifted flag stands a tile or more from a coin, a thing to take,
//    a door's or a bench's mark and an enemy where it starts (`CLEAR`, below, says why a tile).
// With reduced motion each is held by `render/reduced.test.ts` (part 8): still, or a single change of state, never flickering.

/**
 * The levels that have answers, and none other: order 54's eight and order 55's six (Østensjøvannet, Ekeberg, Akerselva, Slottet, and
 * Langkaia's gulls, which live in feel's file: it is the first script's level, and what its own file draws costs every visitor), and
 * order 56's Bjørvika (a gull on the site fence).
 */
const WITH = ["akershus", "radhuset", "holmenkollen", "nordmarka", "bygdoy", "vigelandsparken", "korketrekkeren", "gamlebyen", "ostensjovannet", "ekeberg", "akerselva", "slottet", "langkaia", "bjorvika"];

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

/**
 * How far from a thing to take or to fear an answer may rest (order 56): a tile, 16 pixels, between the two boxes. Measured with
 * `o56/bin/near.ts`: every bird order 55 moved for standing beside something stood 0 to 10 pixels from it (a coin at 0, 7 and 8, a guard
 * at 0, a rat's patrol at 10), and every place it judged clear was 20 or more from the nearest (its jackdaws 31 and 32, its pigeons 20 and
 * 22, its blackbird 40). A tile is the grid's own unit, and on a phone upright (293 art pixels across) two small things nearer than
 * twice a bird's width (7) read as one thing, or as a pair: a bird pecking at a coin, a bird with the guard.
 */
const CLEAR = TILE;

type Box = { x: number; y: number; w: number; h: number };
/** The gap between two boxes, in pixels (nought where they meet or overlap). */
const gap = (a: Box, b: Box) => Math.hypot(Math.max(0, b.x - (a.x + a.w), a.x - (b.x + b.w)), Math.max(0, b.y - (a.y + a.h), a.y - (b.y + b.h)));
/** A frame's box drawn at (x, y). */
const frameBox = (f: { x0: number; y0: number; x1: number; y1: number }, x: number, y: number): Box => ({ x: x + f.x0, y: y + f.y0, w: f.x1 - f.x0, h: f.y1 - f.y0 });
const union = (a: Box, b: Box): Box => {
  const x = Math.min(a.x, b.x);
  const y = Math.min(a.y, b.y);
  return { x, y, w: Math.max(a.x + a.w, b.x + b.w) - x, h: Math.max(a.y + a.h, b.y + b.h) - y };
};

/**
 * A sign's board as the page lays it out (`layoutBoards` in main.ts, the board drawn 11 pixels tall from 30 over the sign's foot): as wide
 * as its words, in either language, in the widest font the game is seen in here (`render/widest.ts`), at the phone's sizes the frame test
 * walks and a desktop's (the kit's `boardWidth`: the words' width in art pixels and 8, even), the widest of them.
 */
const SCREENS = [[390, 844, 3], [360, 640, 3], [844, 390, 3], [667, 375, 2], [1280, 800, 1]].flatMap(([w, h, d]) => [...new Set([false, true].map((closer) => viewFor(w, h, d, closerView(w, h, d, closer).min).k))].map((k) => ({ k, d })));
const UNITS = SCREENS.map(({ k, d }) => k / d);
/** The game's own letters' cell on a screen (order 91, `render/lettering.ts`). */
const cellAt = ({ k, d }: { k: number; d: number }) => cellOf(Math.max(11, Math.round((4.3 * k) / d)), d);
/**
 * Where a glyph pixel is larger than the art's (the small phone on its side at a ratio of 2: 4 device pixels to the art's 3), a sign's
 * board in the letters is wider and three rows taller than anywhere else. Held apart: `NAMED_UNDER` below.
 */
const LARGER = SCREENS.filter((sc) => cellAt(sc) > sc.k);
const AS_ART = SCREENS.filter((sc) => cellAt(sc) <= sc.k);
/** A board's width in the letters on some screens, art pixels (the kit's `boardWidth` with the page's hand). */
const lettersOf = (label: string, screens: typeof SCREENS) => Math.max(...screens.map((sc) => Math.ceil(((letterWidth(label) * cellAt(sc)) / sc.d / (sc.k / sc.d) + 8) / 2) * 2));
/** Since order 91 the words are in the game's own letters (`?type=system`: the system font): the board as wide as either makes it. */
const boardOf = (label: string, screens = AS_ART) => Math.max(...UNITS.map((u) => Math.ceil((widest(label, Math.max(11, Math.round(4.3 * u))) / u + 8) / 2) * 2), lettersOf(label, screens));
/** A board's height in the letters: as tall as the tallest screen makes it (ten art pixels, or more where the letters are larger than the art), grown up from its foot. */
const rowsOf = (screens: typeof SCREENS) => Math.max(...screens.map((sc) => boardRowsOf(cellAt(sc), sc.k)));
const BOARD_ROWS = rowsOf(AS_ART);
/**
 * On the small phone on its side at a ratio of 2 (order 91): the birds that rest partly under a sign's board's edge there, the words being
 * larger than the art (14 CSS px capitals, the least whole cell over the bar's numbers'). Each by a few pixels; elsewhere none.
 */
const NAMED_UNDER = new Set(["ekeberg: a blackbird by the steel ring, bird 1 under sign 2's board", "akerselva: pigeons on Hjula's sills, bird 2 under sign 2's board", "bjorvika: a gull on the site fence, bird 1 under sign 1's board"]);

/**
 * What a player must tell an answer from, where the level begins: every coin, the cheese, the bracteate, the rune, the shield's gift, every
 * door's and bench's mark of the use cyan (as `render/feel.ts` draws them), every enemy where it starts; and since order 65 (looked at by eye
 * in order 56) every sign's board, every checkpoint's flag (its pole and its cloth flying, `drawCheckpoint`) and every cannon (its box).
 */
function mattersIn(def: LevelDef, p: Play): { what: string; box: Box; board?: true }[] {
  const out: { what: string; box: Box; board?: true }[] = [];
  p.skilling.forEach((s, i) => out.push({ what: `coin ${i}`, box: s.box }));
  if (p.cheese) out.push({ what: "the cheese", box: p.cheese.box });
  if (p.bracteate) out.push({ what: "the bracteate", box: p.bracteate });
  if (p.rune) out.push({ what: "the rune", box: p.rune });
  if (p.gift) out.push({ what: "the shield", box: p.gift });
  for (const d of def.doors) for (const at of p.map.find(d.tile)) out.push({ what: `the door ${d.id}'s mark`, box: { x: at.c * TILE - 1, y: (at.r - 1) * TILE - 1, w: TILE + 2, h: 2 * TILE + 1 } });
  p.benches.forEach((s, i) => out.push({ what: `bench ${i}'s mark`, box: { x: s.x - 12, y: s.bottom - 15, w: 24, h: 15 } }));
  createEnemies(def.enemies ?? [], p.map).forEach((e, i) => out.push({ what: `enemy ${i} (${e.def.drawAs ?? e.def.look}) where it starts`, box: { x: e.x - e.w / 2, y: e.y - e.h, w: e.w, h: e.h } }));
  leftToRight(p.map.find(MARKS.sign)).forEach((t, i) => {
    const sg = footOf(t);
    const label = def.signs[i]?.label;
    const w = Math.max(...(label ? [label.en, label.nb] : [""]).map((t) => boardOf(t)));
    out.push({ what: `sign ${i}'s board`, box: { x: sg.x - w / 2, y: sg.bottom - 30 - (BOARD_ROWS - 10), w, h: BOARD_ROWS + 1 }, board: true });
  });
  p.flags.forEach((f, i) => out.push({ what: `flag ${i}`, box: { x: f.x - 2, y: f.bottom - POLE.h - 2, w: 18, h: POLE.h + 2 } }));
  p.cannons.forEach((c, i) => out.push({ what: `cannon ${i}`, box: { x: c.x, y: c.y, w: c.w, h: c.h } }));
  return out;
}

/** Where an answer rests, each figure of it: a bird perched (or pecking), a water bird afloat, a crowd's flag lifted (drawn, its box read from the drawing). Flakes, stems, prints, rings and ropes are the place's own (a branch, a wall's foot, the snow), not figures. */
function restsOf(a: Answer): { what: string; box: Box }[] {
  if (a.kind === "flock")
    return a.at.map((b, i) => {
      const looks = b.facing > 0 ? a.bird : a.bird.left;
      return { what: `${a.name}, bird ${i + 1}`, box: union(frameBox(looks.perched, b.x - a.bird.ox, b.y - a.bird.oy), frameBox(looks.pecking, b.x - a.bird.ox, b.y - a.bird.oy)) };
    });
  if (a.kind === "paddle")
    return a.at.map((b, i) => {
      const s = a.birds[b.bird];
      return { what: `${a.name}, bird ${i + 1}`, box: frameBox(b.facing > 0 ? s.afloat : s.left.afloat, b.x - (s.w >> 1), b.y - s.h) };
    });
  if (a.kind === "cheer") {
    const out: { what: string; box: Box }[] = [];
    const was = { ...view };
    Object.assign(view, { camX: 0, camY: 0, camXf: 0, camYf: 0 });
    try {
      for (let i = 0; i < a.n; i++) {
        const s = a.spot(i);
        if (!s) continue;
        // Its flag lifted, in both of its waves, as the level draws it: the box of every rectangle it paints.
        let box: Box | null = null;
        for (const k of [0, 1])
          for (const c of recording(() => a.wave(s.x, s.y, k, 3)).split(";")) {
            const m = /^r([-\d.]+),([-\d.]+),([-\d.]+),([-\d.]+),/.exec(c);
            if (!m) continue;
            const r = { x: Number(m[1]), y: Number(m[2]), w: Number(m[3]), h: Number(m[4]) };
            box = box ? union(box, r) : r;
          }
        if (box) out.push({ what: `${a.name}, the flag at ${s.x}`, box });
      }
    } finally {
      Object.assign(view, was);
    }
    return out;
  }
  return [];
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
    const drawnInto = areaRecorder();
    const wasDrawing = ctx();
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
      // One run a level: after every step of the rules the answers are stepped (and every fourth step drawn), and the play's state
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
          // Drawn every fourth step again (order 56; every eighth in order 55, for the suite's time), into the area recorder the tests
          // share (`render/fields.ts`), made once: what is drawn here is not read, and the string of every rectangle was most of the cost.
          if (s % 4 === 0) {
            const v = viewAt(def, p.body.x + 5, p.body.y + 7, p.t);
            target(drawnInto.ctx);
            try {
              drawAnswers(answersOf(def.id), v, "back");
              drawAnswers(answersOf(def.id), v, "front");
            } finally {
              target(wasDrawing);
              lights.length = 0;
            }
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

  test("where it rests, no bird, water bird or lifted flag is within a tile of a coin, a thing to take, a door's or a bench's mark, an enemy where it starts (order 56), a checkpoint's flag or a cannon, nor behind a sign's board (order 65)", async () => {
    const found: string[] = [];
    let rests = 0;
    for (const { def, p } of await every()) {
      const matters = mattersIn(def, p);
      for (const a of answersOf(def.id))
        for (const r of restsOf(a)) {
          rests++;
          for (const m of matters) {
            // A sign's board (order 65): drawn after what rests by it, so nothing of it may stand behind the board, where the board hides it.
            if (m.board) {
              const behind = Math.max(0, Math.min(r.box.x + r.box.w, m.box.x + m.box.w) - Math.max(r.box.x, m.box.x)) * Math.max(0, Math.min(r.box.y + r.box.h, m.box.y + m.box.h) - Math.max(r.box.y, m.box.y));
              if (behind > 0) found.push(`${def.id}: ${r.what} is ${behind} pixels behind ${m.what}`);
              continue;
            }
            const d = gap(r.box, m.box);
            if (d < CLEAR) found.push(`${def.id}: ${r.what} is ${d.toFixed(1)} from ${m.what}`);
          }
        }
    }
    expect(found).toEqual([]);
    // Order 91: where a glyph pixel is larger than the art's, only the named birds rest under a board's edge, and by 16 pixels at most.
    const under: string[] = [];
    for (const { def, p } of await every()) {
      const signs = leftToRight(p.map.find(MARKS.sign));
      for (const a of answersOf(def.id))
        for (const r of restsOf(a))
          signs.forEach((t, i) => {
            const sg = footOf(t);
            const label = def.signs[i]?.label;
            if (!label || !LARGER.length) return;
            const w = Math.max(lettersOf(label.en, LARGER), lettersOf(label.nb, LARGER));
            const rows = rowsOf(LARGER);
            const m = { x: sg.x - w / 2, y: sg.bottom - 30 - (rows - 10), w, h: rows + 1 };
            const behind = Math.max(0, Math.min(r.box.x + r.box.w, m.x + m.w) - Math.max(r.box.x, m.x)) * Math.max(0, Math.min(r.box.y + r.box.h, m.y + m.h) - Math.max(r.box.y, m.y));
            if (behind > 16 || (behind > 0 && !NAMED_UNDER.has(`${def.id}: ${r.what} under sign ${i}'s board`))) under.push(`${def.id}: ${r.what} is ${behind} pixels under sign ${i}'s board`);
          });
    }
    expect(under).toEqual([]);
    // Every bird and water bird and every flag the crowd can lift: none was missed.
    expect(rests).toBeGreaterThan(100);
  });

  test("no level's quietest stretch is longer than it is held, nothing answering him and nothing else alive there (order 66)", async () => {
    const found: string[] = [];
    for (const [name, q] of await quiet()) {
      const held = QUIET[name];
      if (held === undefined) found.push(`${name}: its quietest stretch is not held (${q.longest.len} columns, ${q.longest.from} to ${q.longest.to})`);
      else if (q.longest.len > held) found.push(`${name}: its quietest stretch is ${q.longest.len} columns (${q.longest.from} to ${q.longest.to}), held at ${held}`);
    }
    expect(found).toEqual([]);
    expect([...(await quiet()).keys()].sort()).toEqual(Object.keys(QUIET).sort());
  }, 60_000);
});

/**
 * Each level's and the encore's quietest stretch along its route (order 66, `alive/quiet.ts`), in tile columns: the longest run of the
 * route's columns where nothing answers him and nothing else is alive (no answer, nothing on the street that lives by itself or is lit
 * after dark, no enemy, sheep, troll, boss or thing thrown at any step of the route, no snow falling). It may not grow: an answer taken
 * out, or anything alive, lengthens a stretch. `apps/viking/tools/review/o66/before.md` has the count before order 66, `after.md` after.
 */
const QUIET: Record<string, number> = {
  // Order 66: two wagtails on the quay under the Opera (23 before, 14 to 36); the quay by the bench past the pontoons.
  langkaia: 13,
  // Order 66: eiders between the battery's piers (25 before, 165 to 189); the keep's top.
  akershus: 24,
  // Order 136: 14 until the white warning was drawn round the one bell he is at alone. The first bell over the roof (column 176) is as alive as it was, but
  // its frame reached two pixels into column 175, and that was all there was in it.
  radhuset: 15,
  slottet: 10,
  // Its own sky snows all along.
  holmenkollen: 0,
  akerselva: 6,
  nordmarka: 12,
  // Order 101: the tunnel (97 to 108), which he rides through on the local in 80 steps; the locals in it now run at 6 pixels a step, so
  // at the moments the count draws it none is there (on main 97 to 103 was quiet and 4 to 11 the longest, 8).
  stortinget: 12,
  ekeberg: 11,
  nabolaget: 0,
  // Order 66: fieldfares in the yard (12 before, 232 to 243); the beach's end into Fram's hall.
  bygdoy: 11,
  vigelandsparken: 18,
  // Order 66: a dipper on the old bridge's stump at the gap (40 before, 157 to 196); the low branches, where nothing may answer.
  korketrekkeren: 33,
  ostensjovannet: 11,
  bjorvika: 12,
  gamlebyen: 10,
  encore: 4
};

/**
 * Every level's count, in workers side by side (`quiet.worker.ts`): it draws each level whole through stand-in canvases, which on this
 * thread would leave the files after it slower (orders 56 and 65). The costliest first.
 */
const quietFound = new Map<string, { walk: [number, number]; longest: { from: number; to: number; len: number } }>();
async function quiet() {
  if (quietFound.size) return quietFound;
  const first = ["slottet", "akerselva", "langkaia", "bygdoy", "bjorvika", "akershus"];
  const queue = [...first, ...Object.keys(QUIET).filter((id) => !first.includes(id))];
  // Two side by side: four were slower on the Pi's four cores than two (each worker loads the game, and they share the memory's bandwidth).
  const n = Math.min(2, navigator.hardwareConcurrency || 2, queue.length);
  await Promise.all(
    Array.from({ length: n }, async () => {
      const w = new Worker(new URL("./quiet.worker.ts", import.meta.url).href);
      try {
        for (let name = queue.shift(); name; name = queue.shift()) {
          const got = await new Promise<{ walk: [number, number]; longest: { from: number; to: number; len: number } }>((done, fail) => {
            w.onmessage = (e: MessageEvent<{ walk: [number, number]; longest: { from: number; to: number; len: number } }>) => done(e.data);
            w.onerror = (e) => fail(e);
            w.postMessage({ name });
          });
          quietFound.set(name, got);
        }
      } finally {
        w.terminate();
      }
    })
  );
  return quietFound;
}
