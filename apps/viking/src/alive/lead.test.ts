import { describe, expect, test } from "bun:test";
import { LOOK_AHEAD, follow } from "@larshansen/pixelkit/camera";
import { PLAYER, TILE } from "@larshansen/pixelkit/config";
import { SNAPPY } from "@larshansen/pixelkit/snappy";
import { viewFor } from "@larshansen/pixelkit/stage";
import { AHEAD_STEPS, EASY, LAG, ROOM, TURN_STEPS, arrowFor, createLead, dangerOf, leadOf, threats } from "./lead";
import { WINDUP, enemyBox, type EnemyDef } from "../game/enemies";
import { newPlay, stepPlay, type Play, type PlayIntent } from "../game/play";
import { PROMISE_PHONES } from "../game/framewalk";
import type { LevelDef } from "../levels/types";
import { MIN_WIDTH } from "../view";

// The camera's lead and what it keeps in view (order 84, G24, ADR 0066; `alive/lead.ts`), on a made-up level of plain ground through the
// real rules with the page's body, the camera stepped as the page steps it (the lead folded into the focus, `threats`, the kit's
// `follow`) at the three phones' views upright. The routes are walked in `game/frame.test.ts`; here the worst cases a route may not
// play: a full run straight at each kind of thing that can reach him.

const STEP = 1000 / 60;
const IDLE: PlayIntent = { left: false, right: false, jumpHeld: false, jumpPressed: false };
const RIGHT: PlayIntent = { ...IDLE, right: true };
const LEFT: PlayIntent = { ...IDLE, left: true };

/** Plain ground at row 14 across 420 columns, him starting at column 10. */
const ROWS = Array.from({ length: 16 }, (_, r) => Array.from({ length: 420 }, (_, c) => (r >= 14 ? "#" : r === 13 && c === 10 ? "S" : ".")).join(""));
const levelWith = (enemies: EnemyDef[]): LevelDef =>
  ({
    id: "test",
    rune: 0,
    name: "Test",
    landmark: { nb: "", en: "" },
    place: { nb: "", en: "" },
    sky: "day",
    map: ROWS,
    legend: { solid: "#", oneWay: "_", water: "~" },
    ramps: [],
    carriers: [],
    timed: [],
    cannons: [],
    signs: [],
    doors: [],
    enemies,
    art: { back() {}, ground: () => ({ top: "", dot: "", fill: "" }), ledges: {} }
  }) as unknown as LevelDef;

/** The views the promise is held at: the three phones upright at the page's minimum. */
const VIEWS = PROMISE_PHONES.map(([w, h, d]) => ({ name: `${w}x${h}@${d}`, ...viewFor(w, h, d, MIN_WIDTH) }));

/** A camera stepped as the page steps it, across only (up and down is his own and does not matter on plain ground). */
function camera(vw: number) {
  const lead = createLead();
  let cam: { x: number; y: number } | null = null;
  return {
    lead,
    step(p: Play, keep = true) {
      const b = p.body;
      const focus = { x: b.x + PLAYER.w / 2, y: b.y + PLAYER.h / 2, facing: b.facing as number };
      focus.x += leadOf(lead, focus.facing, b.vx, STEP, cam === null);
      focus.facing = 0;
      if (keep) threats(p, focus, vw, Math.sign(lead.face) || b.facing);
      cam = follow(cam ?? { x: 0, y: 0 }, focus, { width: p.map.width, bottom: p.map.height }, { w: vw, h: 400 }, STEP, cam === null);
      return cam;
    }
  };
}
const wholly = (cam: { x: number }, vw: number, e: { x: number; w: number }) => e.x - e.w / 2 >= cam.x && e.x + e.w / 2 <= cam.x + vw;
const middleIn = (cam: { x: number }, vw: number, e: { x: number }) => e.x >= cam.x && e.x <= cam.x + vw;

describe("the camera's lead (G24)", () => {
  test(`a turn brings the look ahead round over ${TURN_STEPS} steps, not in one: no step moves it more than ${(2 * LOOK_AHEAD / TURN_STEPS).toFixed(1)} px`, () => {
    const l = createLead();
    leadOf(l, 1, 0, STEP, true);
    const seen: number[] = [];
    for (let i = 0; i < 30; i++) seen.push(leadOf(l, -1, 0, STEP, false));
    expect(seen[TURN_STEPS - 1]).toBeCloseTo(-LOOK_AHEAD, 6);
    expect(seen[TURN_STEPS / 2 - 1]).toBeCloseTo(0, 6);
    let most = LOOK_AHEAD - seen[0];
    for (let i = 1; i < seen.length; i++) most = Math.max(most, Math.abs(seen[i] - seen[i - 1]));
    expect(most).toBeLessThanOrEqual((2 * LOOK_AHEAD) / TURN_STEPS + 1e-9);
  });

  test(`at a steady full run the view leads him by ${LOOK_AHEAD} + ${AHEAD_STEPS} steps of his speed (the kit's ease lags its time constant, ${LAG.toFixed(1)} steps, and is made up); standing, by ${LOOK_AHEAD}`, () => {
    const vw = 235;
    const p = newPlay(levelWith([]), { feel: SNAPPY });
    const c = camera(vw);
    let cam = c.step(p);
    for (let i = 0; i < 240; i++) {
      stepPlay(p, RIGHT);
      cam = c.step(p);
    }
    const ahead = cam.x + vw / 2 - (p.body.x + PLAYER.w / 2);
    expect(p.body.vx).toBeCloseTo(SNAPPY.move.run, 6);
    expect(Math.abs(ahead - (LOOK_AHEAD + AHEAD_STEPS * SNAPPY.move.run))).toBeLessThan(1.5);
    // The kit's camera alone: the lag all but cancels its lead.
    const kit = { x: 0, y: 0 };
    let k = kit;
    const q = newPlay(levelWith([]), { feel: SNAPPY });
    k = follow(k, { x: q.body.x + 5, y: 0, facing: 1 }, { width: q.map.width, bottom: 400 }, { w: vw, h: 400 }, STEP, true);
    for (let i = 0; i < 240; i++) {
      stepPlay(q, RIGHT);
      k = follow(k, { x: q.body.x + 5, y: 0, facing: 1 }, { width: q.map.width, bottom: 400 }, { w: vw, h: 400 }, STEP);
    }
    expect(k.x + vw / 2 - (q.body.x + 5)).toBeLessThan(LOOK_AHEAD - 0.6 * LAG * SNAPPY.move.run);
    for (let i = 0; i < 120; i++) {
      stepPlay(p, IDLE);
      cam = c.step(p);
    }
    expect(Math.abs(cam.x + vw / 2 - (p.body.x + PLAYER.w / 2) - LOOK_AHEAD)).toBeLessThan(1.5);
  });

  test("a turn at a full run: the camera's speed changes by at most a third of what the kit's did in a step", () => {
    const vw = 235;
    const most = (page: boolean) => {
      const p = newPlay(levelWith([]), { feel: SNAPPY });
      const c = camera(vw);
      let cam = page ? c.step(p) : { x: 0, y: 0 };
      if (!page) cam = follow(cam, { x: p.body.x + 5, y: 0, facing: 1 }, { width: p.map.width, bottom: 400 }, { w: vw, h: 400 }, STEP, true);
      const xs: number[] = [];
      for (let i = 0; i < 400; i++) {
        stepPlay(p, i < 200 ? RIGHT : LEFT);
        cam = page ? c.step(p) : follow(cam, { x: p.body.x + 5, y: 0, facing: p.body.facing }, { width: p.map.width, bottom: 400 }, { w: vw, h: 400 }, STEP);
        xs.push(cam.x);
      }
      let m = 0;
      for (let i = 2; i < xs.length; i++) m = Math.max(m, Math.abs(xs[i] - 2 * xs[i - 1] + xs[i - 2]));
      return m;
    };
    const kit = most(false);
    const page = most(true);
    console.log(`The largest change of the camera's speed in a step on a turn at a full run: the kit ${kit.toFixed(2)} px, the page ${page.toFixed(2)} px`);
    expect(page).toBeLessThanOrEqual(kit / 3);
  });
});

/**
 * Him at a full run from column 10 straight at `defs` (the page's body), the camera as the page's at a view `vw` wide (`keep`: what can
 * reach him kept in view), `keys` saying what he does each step; `each` is told every step (the play as it is then, and the camera).
 */
function run(defs: EnemyDef[], vw: number, steps: number, each: (p: Play, cam: { x: number; y: number }, i: number, thrown: number[], run: number) => boolean | void, keys: (i: number) => PlayIntent = () => RIGHT, keep = true) {
  const p = newPlay(levelWith(defs), { feel: SNAPPY });
  const c = camera(vw);
  c.step(p, keep);
  for (let i = 0; i < steps; i++) {
    const ev = stepPlay(p, keys(i));
    if (each(p, c.step(p, keep), i, ev.thrown, c.lead.run)) return;
  }
}

describe("what can reach him is kept in view (ADR 0008, order 84)", () => {
  const thrower = (o: Partial<EnemyDef>): EnemyDef => ({ kind: "thrower", look: "kid", c: 50, r: 13, period: 120, ...o });
  // Every throw at him: wholly in view as it throws, and told of for its wind-up's second before (in view, or its arrow at the screen's
  // edge, order 23), whatever its beat when he comes: run at it with the beat at every tenth of its period. On the narrowest view the
  // longest reach cannot be in view a second before he is in it at a full run (12 tiles and 120 px more is wider than the view): the
  // arrow tells of it then.
  for (const [what, def] of [
    ["a straight thrower facing him with the longest reach, 12 tiles (Bjørvika's riveters)", thrower({ straight: true, lead: true, faces: -1, reach: 12 })],
    ["one with 10 tiles (Gamlebyen's archers)", thrower({ straight: true, lead: true, faces: -1, reach: 10 })],
    ["a thrower either way with 7 tiles, passed and left behind", thrower({})]
  ] as [string, EnemyDef][])
    for (const v of VIEWS)
      test(`${what}: every throw in view and told of a second first, on ${v.name} (${v.w} across)`, () => {
        const bad: string[] = [];
        let throws = 0;
        const period = def.period ?? 120;
        for (let k = 0; k < 10; k++) {
          let since = -1;
          run(
            [{ ...def, offset: Math.round((k * period) / 10) }],
            v.w,
            420,
            (p, cam, i, thrown, speed) => {
              const e = p.enemies[0];
              const told = middleIn(cam, v.w, e) || arrowFor(e, Math.floor(cam.x), Math.floor(cam.y), v.w, 400, speed, p.body.x + PLAYER.w / 2) !== 0;
              if (!told) since = -1;
              else if (since < 0) since = i;
              if (!thrown.length) return;
              throws++;
              if (!wholly(cam, v.w, { x: e.x, w: e.w + 2 })) bad.push(`beat ${k}: thrown at step ${i} from off screen`);
              else if (i - since < WINDUP) bad.push(`beat ${k}: thrown at step ${i}, told of ${i - since} steps before`);
            },
            (i) => (i < 300 ? RIGHT : IDLE)
          );
        }
        expect(throws).toBeGreaterThan(0);
        expect(bad).toEqual([]);
      });

  for (const [what, def] of [
    ["a walker at 0.35 (most of them)", { kind: "walker", look: "rat", c: 50, r: 13, range: 30, speed: 0.35, dir: -1 }],
    ["a walker at 0.5", { kind: "walker", look: "rat", c: 50, r: 13, range: 30, speed: 0.5, dir: -1 }],
    ["the fastest, Rådhuset's scooter at 0.7", { kind: "walker", look: "scooter", c: 50, r: 13, range: 30, speed: 0.7, dir: -1 }],
    ["a flyer at his height at 0.5", { kind: "flyer", look: "gull", c: 50, r: 13, range: 30, speed: 0.5, rise: 2, period: 160, dir: -1 }]
  ] as [string, EnemyDef][])
    for (const v of VIEWS)
      test(`${what}, he running straight at it: in view a second or more before it reaches him, on ${v.name} (${v.w} across)`, () => {
        let seen = -1;
        let met = -1;
        run([def], v.w, 400, (p, cam, i) => {
          const e = p.enemies[0];
          if (seen < 0 && middleIn(cam, v.w, e)) seen = i;
          const box = enemyBox(e, p.t);
          const b = p.body;
          if (box && box.x < b.x + PLAYER.w && b.x < box.x + box.w && box.y < b.y + PLAYER.h && b.y < box.y + box.h) return ((met = i), true);
        });
        expect(met).toBeGreaterThan(0);
        expect({ lead: met - seen }).toEqual({ lead: Math.max(60, met - seen) });
      });

  test("without them kept in view, the longest reach is thrown from off screen at the narrowest phone at some beat (the test can fail)", () => {
    const v = VIEWS.find((x) => x.w === Math.min(...VIEWS.map((y) => y.w)))!;
    let off = 0;
    for (let k = 0; k < 10; k++)
      run(
        [thrower({ straight: true, lead: true, faces: -1, reach: 12, offset: k * 12 })],
        v.w,
        300,
        (p, cam, _i, thrown) => {
          if (thrown.length && !wholly(cam, v.w, { x: p.enemies[0].x, w: p.enemies[0].w + 2 })) off++;
        },
        () => RIGHT,
        false
      );
    expect(off).toBeGreaterThan(0);
  });

  test(`the narrowest view the page allows (${MIN_WIDTH}) has room for him at its edge and the longest reach (12 tiles) wholly in view`, () => {
    // His middle his room in from one side, the thrower's middle its reach from his, then half its body (the slinger, 13 wide), a pixel
    // and its room to the other side: 211; what is over is the camera's ease.
    expect(MIN_WIDTH).toBeGreaterThanOrEqual(ROOM.him + 12 * TILE + 7 + 1 + ROOM.it);
  });
});

describe("a threat he only faces, and him at the side (order 95, #274)", () => {
  const rat: EnemyDef = { kind: "walker", look: "rat", c: 40, r: 13, range: 30, speed: 0.35, dir: -1 };

  test("standing and facing a walker, he does not count his full run toward it; moving or carried toward it, he counts how he moves", () => {
    const p = newPlay(levelWith([rat]), { feel: SNAPPY });
    p.body.facing = 1;
    const e = p.enemies[0];
    const still = dangerOf(e, p, 0)!;
    // Its own second and a tile: no run of his in it, though he faces it.
    expect(still).toBeCloseTo(60 * 0.35 + (e.w + PLAYER.w) / 2 + TILE, 6);
    // Carried toward it at 0.8 px a step (a belt, a cart), with his own speed nought: counted.
    expect(dangerOf(e, p, 0.8)!).toBeCloseTo(still + 60 * 0.8, 6);
    // Carried away from it: not.
    expect(dangerOf(e, p, -0.8)!).toBeCloseTo(still, 6);
    // Running at it: his run.
    p.body.vx = SNAPPY.move.run;
    expect(dangerOf(e, p, SNAPPY.move.run)!).toBeCloseTo(still + 60 * SNAPPY.move.run, 6);
  });

  test(`standing on plain ground facing a walker far off, the view does not lean: his middle stays ${EASY} px or more from the side`, () => {
    for (const v of VIEWS)
      for (let c = 18; c < 40; c++) {
        const p = newPlay(levelWith([{ ...rat, c }]), { feel: SNAPPY });
        p.body.facing = 1;
        const cam = camera(v.w);
        let at = cam.step(p);
        for (let i = 0; i < 90; i++) {
          stepPlay(p, IDLE);
          at = cam.step(p);
        }
        const hx = p.body.x + PLAYER.w / 2 - at.x;
        expect(Math.min(hx, v.w - hx)).toBeGreaterThanOrEqual(EASY - 0.5);
      }
  });
});
