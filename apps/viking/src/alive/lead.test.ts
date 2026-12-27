import { describe, expect, test } from "bun:test";
import { LOOK_AHEAD, follow } from "@larshansen/pixelkit/camera";
import { PLAYER, TILE } from "@larshansen/pixelkit/config";
import { SNAPPY } from "@larshansen/pixelkit/snappy";
import { viewFor } from "@larshansen/pixelkit/stage";
import { AHEAD_STEPS, EASY, LAG, ROOM, TURN_STEPS, arrowFor, backCut, createLead, dangerOf, leadOf, movedBy, threats } from "./lead";
import { closerView } from "./closer";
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

/**
 * The views the promise is held at: the three phones upright, at the page's minimum and as a closer level is drawn (order 130), with what
 * that has less of across.
 */
const viewsAt = (closer: boolean) =>
  PROMISE_PHONES.map(([w, h, d]) => {
    const { min, less } = closerView(w, h, d, closer);
    return { name: `${w}x${h}@${d}`, less: less.w, closer, ...viewFor(w, h, d, min) };
  });
const OWN = viewsAt(false);
const CLOSER = viewsAt(true);
const VIEWS = [...OWN, ...CLOSER];

/** A camera stepped as the page steps it, across only (up and down is his own and does not matter on plain ground); `less`: a closer view's. */
function camera(vw: number, less = 0) {
  const lead = createLead();
  let cam: { x: number; y: number } | null = null;
  return {
    lead,
    step(p: Play, keep = true) {
      const b = p.body;
      const focus = { x: b.x + PLAYER.w / 2, y: b.y + PLAYER.h / 2, facing: b.facing as number };
      focus.x += leadOf(lead, focus.facing, b.vx, STEP, cam === null, false, less);
      if (less) focus.x = backCut(lead, focus.x, less, vw, p.map.width);
      focus.facing = 0;
      if (keep) threats(p, focus, vw, Math.sign(lead.face) || b.facing, b.vx, less ? lead : undefined);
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

describe("a closer view (order 130, ADR 0109): what it has less of is behind him", () => {
  /** Him along plain ground by `keys`, at each phone's own view and its closer one: the view's edges and its middle, step by step. */
  const beside = (keys: (i: number) => PlayIntent, steps: number) =>
    OWN.map((own, i) => {
      const near = CLOSER[i];
      const p = newPlay(levelWith([]), { feel: SNAPPY });
      // Well away from the world's start, where every view stands at its edge.
      p.body.x += 1600;
      const cams = [camera(own.w), camera(near.w, near.less)];
      cams.forEach((c) => c.step(p));
      const at: { hx: number; facing: number; x: [number, number] }[] = [];
      for (let n = 0; n < steps; n++) {
        stepPlay(p, keys(n));
        const [a, b] = cams.map((c) => c.step(p).x);
        at.push({ hx: p.body.x + PLAYER.w / 2, facing: p.body.facing, x: [a, b] });
      }
      const ahead = (n: number, v: 0 | 1) => (at[n].facing > 0 ? at[n].x[v] + [own, near][v].w - at[n].hx : at[n].hx - at[n].x[v]);
      const most = (v: 0 | 1, order: 1 | 2) => {
        let m = 0;
        for (let n = 2; n < steps; n++) m = Math.max(m, Math.abs(order === 1 ? at[n].x[v] - at[n - 1].x[v] : at[n].x[v] - 2 * at[n - 1].x[v] + at[n - 2].x[v]));
        return m;
      };
      return { own, near, at, ahead, most };
    });

  test("one whole step closer on the three phones: 196, 181 and 182 across", () => {
    expect(CLOSER.map((v) => v.w)).toEqual([196, 181, 182]);
    expect(CLOSER.map((v, i) => v.k - OWN[i].k)).toEqual([1, 1, 1]);
  });

  test("standing, setting off, at a full run and stopping, the edge ahead stands where the page's own view has it", () => {
    for (const b of beside((n) => (n >= 60 && n < 300 ? RIGHT : IDLE), 480)) {
      for (let n = 0; n < b.at.length; n++) expect(Math.abs(b.ahead(n, 1) - b.ahead(n, 0)), `${b.own.name} at step ${n}`).toBeLessThan(0.25);
      // And he is not at the view's very side: at a full run a third of the way in from the middle, standing more.
      expect(b.near.w - b.ahead(299, 1)).toBeGreaterThan(24);
      expect(b.near.w - b.ahead(479, 1)).toBeGreaterThan(48);
    }
  });

  test("on a turn no step of the view is faster than the page's own, nor changes its pace more, running or standing; and the edge ahead is there within a second", () => {
    const turns: [string, (n: number) => PlayIntent, number][] = [
      ["at a full run", (n) => (n < 200 ? RIGHT : LEFT), 200],
      ["standing", (n) => (n === 200 ? LEFT : IDLE), 200],
      ["looking over his shoulder and back", (n) => (n % 40 === 0 ? RIGHT : n % 40 === 20 ? LEFT : IDLE), 0]
    ];
    for (const [what, keys, from] of turns)
      for (const b of beside(keys, 400)) {
        expect(b.most(1, 1), `${what}, ${b.own.name}: its fastest step`).toBeLessThanOrEqual(b.most(0, 1) + 0.01);
        expect(b.most(1, 2), `${what}, ${b.own.name}: its largest change`).toBeLessThanOrEqual(b.most(0, 2) + 0.01);
        if (from) expect(b.ahead(from + 75, 1), `${what}, ${b.own.name}`).toBeGreaterThan(b.ahead(from + 75, 0) - 1);
      }
  });
});

/**
 * Him at a full run from column 10 straight at `defs` (the page's body), the camera as the page's at the view `v` (`keep`: what can
 * reach him kept in view), `keys` saying what he does each step; `each` is told every step (the play as it is then, and the camera).
 */
function run(defs: EnemyDef[], v: { w: number; less?: number }, steps: number, each: (p: Play, cam: { x: number; y: number }, i: number, thrown: number[], run: number) => boolean | void, keys: (i: number) => PlayIntent = () => RIGHT, keep = true) {
  const p = newPlay(levelWith(defs), { feel: SNAPPY });
  const c = camera(v.w, v.less);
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
    // A level whose throwers reach further than a closer view shows is not drawn closer (order 130, `closer.test.ts`).
    for (const v of def.reach === 12 ? OWN : VIEWS)
      test(`${what}: every throw in view and told of a second first, on ${v.name} (${v.w} across)`, () => {
        const bad: string[] = [];
        let throws = 0;
        const period = def.period ?? 120;
        for (let k = 0; k < 10; k++) {
          let since = -1;
          run(
            [{ ...def, offset: Math.round((k * period) / 10) }],
            v,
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
        run([def], v, 400, (p, cam, i) => {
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
    const v = OWN.find((x) => x.w === Math.min(...OWN.map((y) => y.w)))!;
    let off = 0;
    for (let k = 0; k < 10; k++)
      run(
        [thrower({ straight: true, lead: true, faces: -1, reach: 12, offset: k * 12 })],
        v,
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
        const cam = camera(v.w, v.less);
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

describe("the view does not jerk for what can reach him (order 138)", () => {
  test("what carries him a pixel in one step and two in the next is nearly one pace; faster counts at once", () => {
    const lead = createLead();
    movedBy(lead, 2, 2, STEP, true);
    const paces = Array.from({ length: 60 }, (_, n) => movedBy(lead, 0, n % 2 ? 2 : 1, STEP, false)).slice(20);
    expect(Math.max(...paces) - Math.min(...paces)).toBeLessThan(1 / 3);
    expect(movedBy(createLead(), 2, 2, STEP, false)).toBe(2);
    // Put somewhere else, his own speed.
    expect(movedBy(createLead(), 0, -400, STEP, false)).toBe(0);
  });
  test("a turn or a start beside a walker moves its aim by degrees", () => {
    const p = newPlay(levelWith([{ kind: "walker", look: "rat", c: 40, r: 13, range: 30, speed: 0.35, dir: -1 }]), { feel: SNAPPY });
    const lead = createLead();
    const aim = (vx: number, snap = false) => {
      p.body.vx = vx;
      const focus = { x: p.body.x + PLAYER.w / 2, y: 0, facing: 0 };
      return threats(p, focus, 235, 1, movedBy(lead, vx, vx, STEP, snap), undefined, { lead, elapsedMs: STEP, snap });
    };
    p.body.x = p.enemies[0].x - 140;
    aim(0, true);
    let [last, most] = [aim(0), 0];
    for (let n = 0; n < 60; n++) {
      const to = aim(2);
      most = Math.max(most, Math.abs(to - last));
      last = to;
    }
    const at = threats(p, { x: p.body.x + PLAYER.w / 2, y: 0, facing: 0 }, 235, 1, 2);
    expect(at).toBeGreaterThan(20);
    expect(last).toBeCloseTo(at, 0);
    expect(most).toBeLessThan(at / 3);
  });
});
