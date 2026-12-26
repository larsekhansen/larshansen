import { describe, expect, test } from "bun:test";
import { CLASSIC, DASH, PLAYER, TILE, type Feel } from "@larshansen/pixelkit/config";
import type { Boss, LevelDef } from "../levels/types";
import { RAISE, SHIELD_RULES, shieldDrawn, shieldUp } from "./shield";
import { WINDUP, leap, untilThrow, windingUp, type EnemyDef } from "./enemies";
import { DASH_CANCEL, DASH_REST, HEARTS, HELP_HEARTS, KEEP, LIVES, PURSE_LIFE, SAFE_STEPS, SETTLE, STOMP, againAtBoss, elapsedMs, extraGround, fullHearts, goesOnFrom, newPlay, runeFree, stepPlay, type Events, type Play, type PlayIntent } from "./play";
import { PLOUGH, PLOUGH_STEPS, lineHolds, ploughBoss, type Plough } from "./plough";
import { feelOf, placeBody } from "@larshansen/pixelkit/physics";
import { carrierAt } from "@larshansen/pixelkit/carrier";
import { LANGKAIA, RAFT } from "../levels/langkaia";
import { SNAPPY, without } from "@larshansen/pixelkit/snappy";
import { ICE } from "@larshansen/pixelkit/surface";
import { carefulStep } from "./careful";
import { TROLL, TROLL_RULES, TROLL_STEPS, WAVE, trollHurts, type TrollDef } from "./troll";
import { RULES as STATUE_RULES } from "../levels/vigelandsparken";
import { RULES as SWAN_RULES, SWAN, telling as swanTelling } from "../levels/ostensjovannet";
import { everywhere } from "./reach";
import { NEAR, SERPENT, SERPENT_STEPS, headBox, neckX, ringRadius, serpentBoss, tailBox, tellSteps, type Serpent } from "./serpent";

// The rules every level shares from level 4 on: hearts, lives, pits, benches, skilling, the brown
// cheese, the five kinds of enemy, the bass drum and the ski pole's dash. Each on a small made-up
// level, so a rule is seen working alone.

const idle: PlayIntent = { left: false, right: false, jumpHeld: false, jumpPressed: false };
const right: PlayIntent = { ...idle, right: true };
const left: PlayIntent = { ...idle, left: true };

/** A level from a map and a few extras; the floor is `#`, ledges `_`, water `~`. */
function level(map: string[], extra: Partial<LevelDef> = {}): LevelDef {
  return {
    id: "test",
    rune: 0,
    name: "Test",
    landmark: { nb: "", en: "" },
    place: { nb: "", en: "" },
    sky: "day",
    map,
    legend: { solid: "#", oneWay: "_", water: "~" },
    ramps: [],
    carriers: [],
    timed: [],
    cannons: [],
    signs: [],
    doors: [],
    art: { back() {}, ground: () => ({ top: "", dot: "", fill: "" }), ledges: {} },
    ...(extra.troll ? { trollRules: TROLL_RULES } : {}),
    ...extra
  };
}

/** Steps the play `n` times with the intent (or a function of the step), and returns every event. */
function steps(p: Play, n: number, intent: PlayIntent | ((i: number) => PlayIntent) = idle) {
  const out = [];
  for (let i = 0; i < n; i++) out.push(stepPlay(p, typeof intent === "function" ? intent(i) : intent));
  return out;
}
const cx = (p: Play) => p.body.x + PLAYER.w / 2;
const feet = (p: Play) => p.body.y + PLAYER.h;

// A floor at row 6 with a pit (cols 14 to 16) and water (cols 24 to 26), a flag at 10, a bench at 20.
const PIT = level([
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..............................",
  "..S.......f.........b.........",
  "##############...#######~~~###",
  "##############...#######~~~###"
]);

describe("hearts, pits and lives", () => {
  test("a fall into a pit takes a heart and puts him back at the last flag", () => {
    const p = newPlay(PIT);
    const ev: Events[] = [];
    for (let i = 0; i < 300 && !ev.some((e) => e.splash); i++) ev.push(stepPlay(p, right));
    expect(ev.some((e) => e.flag === 0)).toBe(true);
    expect(ev.some((e) => e.splash)).toBe(true);
    expect(p.hearts).toBe(HEARTS - 1);
    expect(p.hurt).toBe(true);
    expect(Math.abs(cx(p) - (10 * TILE + 8))).toBeLessThan(2);
  });

  test("water is the same as a pit, and he comes back on firm ground, not hanging over the edge", () => {
    const p = newPlay(PIT, { start: { x: 22 * TILE, bottom: 6 * TILE } });
    let splash = false;
    for (let i = 0; i < 120 && !splash; i++) splash = stepPlay(p, right).splash;
    expect(splash).toBe(true);
    expect(p.hearts).toBe(HEARTS - 1);
    expect(p.body.x + PLAYER.w).toBeLessThanOrEqual(24 * TILE);
  });

  test("with no hearts left a life goes, and he starts again at the flag with full hearts", () => {
    const p = newPlay(PIT);
    let lost = false;
    for (let i = 0; i < 2000 && !lost; i++) lost = stepPlay(p, right).lifeLost;
    expect(lost).toBe(true);
    expect(p.lives).toBe(2);
    expect(p.hearts).toBe(HEARTS);
    expect(Math.abs(cx(p) - (10 * TILE + 8))).toBeLessThan(2);
  });

  test("with no lives left the level is over, and nothing moves after", () => {
    const p = newPlay(PIT, { lives: 1 });
    let over = false;
    for (let i = 0; i < 3000 && !over; i++) over = stepPlay(p, right).over;
    expect(over).toBe(true);
    expect(p.run.state).toBe("over");
    const t = p.t;
    steps(p, 10, right);
    expect(p.t).toBe(t);
  });

  test("a bench: up to sit, the hearts fill, and falls bring him back to it", () => {
    const p = newPlay(PIT, { start: { x: 18 * TILE, bottom: 6 * TILE } });
    p.hearts = 1;
    steps(p, 60, (i) => (i < 30 ? right : idle));
    // Walk to the bench and sit.
    for (let i = 0; i < 200 && Math.abs(cx(p) - (20 * TILE + 8)) > 2; i++) stepPlay(p, cx(p) < 20 * TILE + 8 ? right : left);
    steps(p, 10);
    const ev = stepPlay(p, { ...idle, sit: true });
    expect(ev.bench).toBe(0);
    expect(p.hearts).toBe(HEARTS);
    expect(p.sitting).not.toBeNull();
    // He sits until he moves; then into the water, and back to the bench.
    steps(p, 20);
    expect(p.sitting).not.toBeNull();
    let splash = false;
    for (let i = 0; i < 120 && !splash; i++) splash = stepPlay(p, right).splash;
    expect(p.hearts).toBe(HEARTS - 1);
    expect(Math.abs(cx(p) - (20 * TILE + 8))).toBeLessThan(2);
  });

  test("a fall while he still blinks from a hit puts him back, but takes no second heart", () => {
    const p = newPlay(PIT);
    p.hearts = 2;
    let splash = false;
    for (let i = 0; i < 400 && !splash; i++) {
      // Hit just now, as if knocked off the edge by something.
      if (cx(p) > 13 * TILE && p.safeUntil === 0) p.safeUntil = p.t + SAFE_STEPS;
      const ev = stepPlay(p, right);
      splash = ev.splash;
      if (splash) expect(ev.hurt).toBe(false);
    }
    expect(splash).toBe(true);
    expect(p.hearts).toBe(2);
    expect(Math.abs(cx(p) - (10 * TILE + 8))).toBeLessThan(2);
  });

  test("after a fall he blinks for a second and a half and cannot be hurt", () => {
    const p = newPlay(PIT);
    let at = -1;
    for (let i = 0; i < 400 && at < 0; i++) if (stepPlay(p, right).splash) at = p.t;
    expect(p.safeUntil - at).toBe(SAFE_STEPS);
  });
});

describe("skilling and the brown cheese", () => {
  const COINS = level([".........", "S.$$$..&.", "#########"]);

  test("each skilling is taken once, counted, and climbs the chime", () => {
    const p = newPlay(COINS);
    const ev = steps(p, 120, right);
    expect(p.found).toBe(3);
    expect(ev.filter((e) => e.coin !== null).map((e) => e.coin)).toEqual([0, 1, 2]);
  });

  test("a hundred in the purse make a life", () => {
    const p = newPlay(COINS, { purse: PURSE_LIFE - 2 });
    const ev = steps(p, 60, right);
    expect(ev.filter((e) => e.life).length).toBe(1);
    expect(p.lives).toBe(4);
    expect(p.purse).toBe(1);
  });

  test("the brown cheese is a life", () => {
    const p = newPlay(COINS, { purse: 0 });
    steps(p, 120, right);
    expect(p.cheese?.at).not.toBeNull();
    expect(p.lives).toBe(4);
  });
});

describe("a visit remembers what a level has given", () => {
  const COINS = level([".........", "S.$$$..&.", "#########"]);

  test("the brown cheese taken earlier in this visit is not there again", () => {
    const p = newPlay(COINS, { cheeseTaken: true });
    const ev = steps(p, 120, right);
    expect(ev.some((e) => e.life)).toBe(false);
    expect(p.lives).toBe(3);
  });

  test("skilling taken again after a restart count on the card, but pay nothing towards a life twice", () => {
    const first = newPlay(COINS);
    steps(first, 120, right);
    expect(first.purse).toBe(3);
    const again = newPlay(COINS, { purse: first.purse, paid: [...first.paid] });
    const ev = steps(again, 120, right);
    expect(again.found).toBe(3);
    expect(ev.filter((e) => e.coin !== null).length).toBe(3);
    expect(again.purse).toBe(3);
  });

  test("an enemy beaten again after a restart pays nothing twice", () => {
    const def = level(["......", "......", "......", "......", "..S...", "######"], { enemies: [{ kind: "walker", look: "pigeon", c: 2, r: 4, range: 0, speed: 0 }] });
    const drop = (paid?: readonly number[]) => {
      const p = newPlay(def, { start: { x: 2 * TILE + 8, bottom: 2 * TILE }, paid });
      p.body.onGround = false;
      expect(steps(p, 40).some((e) => e.stomp === 0)).toBe(true);
      return p;
    };
    const first = drop();
    expect(first.purse).toBe(1);
    expect(drop([...first.paid]).purse).toBe(0);
  });
});

describe("walking to a click in a level", () => {
  /** Walks the way `intent` points as a click would, until the careful walk stops him; then lets him come to rest. */
  const stroll = (p: Play, intent: PlayIntent, n = 400) => {
    const ev = [];
    let stopped = false;
    for (let i = 0; i < n; i++) {
      const k = stopped ? null : carefulStep(p, intent);
      if (!k) stopped = true;
      ev.push(stepPlay(p, k ?? idle));
    }
    return { ev, stopped };
  };

  test("it stops at the edge of the water instead of walking in, and never jumps", () => {
    const p = newPlay(PIT, { start: { x: 21 * TILE, bottom: 6 * TILE } });
    const { ev, stopped } = stroll(p, { ...right, jumpHeld: true, jumpPressed: true });
    expect(stopped).toBe(true);
    expect(ev.some((e) => e.splash || e.step.jumped)).toBe(false);
    expect(p.body.onGround).toBe(true);
    expect(cx(p)).toBeGreaterThan(22 * TILE);
    expect(p.body.x).toBeLessThan(24 * TILE);
  });

  test("on ice it stops early enough not to slide off", () => {
    const ICY = level(["..............", "S.............", "##########...."], { surfaceAt: () => ICE });
    const p = newPlay(ICY);
    const { ev, stopped } = stroll(p, right, 600);
    expect(stopped).toBe(true);
    expect(ev.some((e) => e.splash)).toBe(false);
    expect(p.body.onGround).toBe(true);
  });

  test("it stops before an enemy instead of walking into it", () => {
    const p = newPlay(FIELD([{ kind: "walker", look: "pigeon", c: 12, r: 5, range: 0, speed: 0 }]));
    const { ev, stopped } = stroll(p, right);
    expect(stopped).toBe(true);
    expect(ev.some((e) => e.hurt)).toBe(false);
  });
});

/** A long floor for enemies to walk on, with a ledge at row 3 from column 4 to 9. */
const FIELD = (enemies: EnemyDef[], extra: Partial<LevelDef> = {}) =>
  level(["..............................", "..............................", "..............................", "....______....................", "..............................", "S.............................", "##############################"], { enemies, ...extra });

describe("enemies", () => {
  test("a walker turns at the end of its ledge, and never walks off it", () => {
    const p = newPlay(FIELD([{ kind: "walker", look: "pigeon", c: 6, r: 2 }]), { start: { x: 28 * TILE, bottom: 6 * TILE } });
    const xs: number[] = [];
    for (let i = 0; i < 1200; i++) {
      stepPlay(p, idle);
      xs.push(p.enemies[0].x);
    }
    expect(Math.min(...xs)).toBeGreaterThanOrEqual(4 * TILE);
    expect(Math.max(...xs)).toBeLessThanOrEqual(10 * TILE);
    expect(p.enemies[0].y).toBe(3 * TILE);
  });

  test("walking into a walker costs a heart and knocks him back", () => {
    const p = newPlay(FIELD([{ kind: "walker", look: "pigeon", c: 8, r: 5, range: 0, speed: 0 }]));
    const ev = steps(p, 120, right);
    expect(ev.filter((e) => e.hurt).length).toBe(1);
    expect(p.hearts).toBe(HEARTS - 1);
    expect(cx(p)).toBeLessThan(8 * TILE);
  });

  test("landing on a walker beats it, bounces him (higher with the jump held) and gives a skilling", () => {
    const run = (held: boolean) => {
      const p = newPlay(FIELD([{ kind: "walker", look: "pigeon", c: 14, r: 5, range: 0, speed: 0 }]), { start: { x: 14 * TILE + 8, bottom: 2 * TILE } });
      p.body.onGround = false;
      let top = Infinity;
      let stomp = false;
      for (let i = 0; i < 80; i++) {
        const ev = stepPlay(p, { ...idle, jumpHeld: held });
        if (ev.stomp !== null) stomp = true;
        if (stomp) top = Math.min(top, feet(p));
      }
      return { p, stomp, rise: 6 * TILE - 8 - top };
      // (the walker's back is at 6 * TILE - 8)
    };
    const held = run(true);
    const plain = run(false);
    expect(held.stomp).toBe(true);
    expect(held.p.enemies[0].alive).toBe(false);
    expect(held.p.hearts).toBe(HEARTS);
    expect(held.p.purse).toBe(1);
    expect(held.rise).toBeGreaterThan(plain.rise + 20);
    expect(STOMP.held).toBeGreaterThan(STOMP.plain);
  });

  test("landing on a spiky thing hurts instead, and throws him off it", () => {
    const p = newPlay(FIELD([{ kind: "spiky", look: "hedgehog", c: 14, r: 5, range: 0, speed: 0 }]), { start: { x: 14 * TILE + 8, bottom: 2 * TILE } });
    p.body.onGround = false;
    const ev = steps(p, 60);
    expect(ev.some((e) => e.hurt)).toBe(true);
    expect(p.enemies[0].alive).toBe(true);
  });

  test("a flyer waves up and down along its line, and can be landed on", () => {
    const p = newPlay(FIELD([{ kind: "flyer", look: "gull", c: 6, r: 3, range: 2, rise: 8, period: 120 }]), { start: { x: 28 * TILE, bottom: 6 * TILE } });
    const ys: number[] = [];
    for (let i = 0; i < 240; i++) {
      stepPlay(p, idle);
      ys.push(p.enemies[0].y);
    }
    expect(Math.max(...ys) - Math.min(...ys)).toBe(16);
    const q = newPlay(FIELD([{ kind: "flyer", look: "gull", c: 14, r: 4, range: 0, rise: 0, period: 120 }]), { start: { x: 14 * TILE + 8, bottom: 1 * TILE } });
    q.body.onGround = false;
    expect(steps(q, 60).some((e) => e.stomp === 0)).toBe(true);
  });

  test("a thrower winds up for a full second before every throw, and what it throws hurts", () => {
    const def = FIELD([{ kind: "thrower", look: "kid", c: 11, r: 5, period: 170 }]);
    const p = newPlay(def, { start: { x: 7 * TILE, bottom: 6 * TILE } });
    const e = p.enemies[0];
    let throws = 0;
    let hurt = false;
    for (let i = 0; i < 400; i++) {
      // A throw only ever comes after WINDUP steps of the arm going up.
      if (untilThrow(e, p.t + 1) === 0) for (let k = 1; k <= WINDUP; k++) expect(windingUp(e, p.t + 1 - k)).toBe(true);
      const ev = stepPlay(p, idle);
      throws += ev.thrown.length;
      hurt = hurt || ev.hurt;
    }
    expect(throws).toBeGreaterThan(0);
    expect(hurt).toBe(true);
    expect(WINDUP).toBeGreaterThanOrEqual(60);
  });

  test("a thrower does not throw at him from far away", () => {
    const p = newPlay(FIELD([{ kind: "thrower", look: "kid", c: 28, r: 5, period: 170 }]), { start: { x: 1 * TILE, bottom: 6 * TILE } });
    expect(steps(p, 400).some((e) => e.thrown.length > 0)).toBe(false);
  });

  test("a jumper ripples for a second, then leaps out and goes back under", () => {
    const def = FIELD([{ kind: "jumper", look: "salmon", c: 12, r: 6, rise: 40, period: 200 }]);
    const p = newPlay(def);
    const e = p.enemies[0];
    let rippleBefore = true;
    for (let t = 1; t < 400; t++) if (leap(e, t).up > 0 && leap(e, t - 1).up === 0) rippleBefore = rippleBefore && leap(e, t - 2).ripple;
    expect(rippleBefore).toBe(true);
    const ups = Array.from({ length: 200 }, (_, t) => leap(e, t).up);
    expect(Math.max(...ups)).toBe(40);
    expect(ups.filter((u) => u === 0).length).toBeGreaterThan(100);
  });

  test("after a hit he cannot be hit again for a second and a half", () => {
    const p = newPlay(FIELD([{ kind: "walker", look: "pigeon", c: 4, r: 5, range: 0, speed: 0 }, { kind: "walker", look: "pigeon", c: 1, r: 5, range: 0, speed: 0 }]), { start: { x: 3 * TILE, bottom: 6 * TILE } });
    const ev = steps(p, 60, right);
    expect(ev.filter((e) => e.hurt).length).toBe(1);
  });
});

describe("the bass drum", () => {
  test("landing on it throws him far higher than a jump", () => {
    const p = newPlay(level(["........", "........", "........", "........", "........", "........", "........", "S..d....", "########"], { drum: 7 }));
    let top = Infinity;
    const ev = steps(p, 120, (i) => (i < 40 ? right : idle));
    for (const _ of ev) void _;
    // Walk onto it again to measure.
    const q = newPlay(level(["........", "........", "........", "........", "........", "........", "........", "S..d....", "########"], { drum: 7 }));
    for (let i = 0; i < 120; i++) {
      stepPlay(q, i < 30 ? right : idle);
      top = Math.min(top, feet(q));
    }
    expect(ev.some((e) => e.drum === 0)).toBe(true);
    expect(8 * TILE - top).toBeGreaterThan(80);
  });
});

describe("the ski pole", () => {
  const OPEN = level(["..............................", "..............................", "S.............................", "##############################"]);

  test("without the pole nothing happens", () => {
    const p = newPlay(OPEN);
    expect(steps(p, 5, { ...idle, dash: true }).some((e) => e.dash)).toBe(false);
  });

  test("a dash is three tiles in ten steps, level, the way he faces", () => {
    const p = newPlay(OPEN, { pole: true });
    steps(p, 3, right);
    steps(p, 30);
    const x0 = p.body.x;
    const y0 = p.body.y;
    stepPlay(p, { ...idle, jumpHeld: true, jumpPressed: true });
    steps(p, 8, { ...idle, jumpHeld: true });
    const air = p.body.y;
    const ev = stepPlay(p, { ...idle, dash: true });
    expect(ev.dash).toBe(true);
    const xStart = p.body.x - DASH.speed;
    steps(p, DASH.steps - 1);
    expect(p.body.x - xStart).toBeCloseTo(DASH.steps * DASH.speed, 5);
    expect(p.body.y).toBeCloseTo(air, 5);
    expect(p.body.x).toBeGreaterThan(x0);
    expect(y0).toBeGreaterThan(air);
  });

  test("once per time in the air; landing gives it back", () => {
    const p = newPlay(OPEN, { pole: true });
    stepPlay(p, { ...idle, jumpHeld: true, jumpPressed: true });
    let dashes = 0;
    for (let i = 0; i < 80 && !(p.body.onGround && !p.dash); i++) if (stepPlay(p, { ...idle, jumpHeld: true, dash: i % 3 === 0 }).dash) dashes++;
    expect(dashes).toBe(1);
    steps(p, 80);
    expect(p.body.onGround).toBe(true);
    expect(stepPlay(p, { ...idle, dash: true }).dash).toBe(true);
  });
});

describe("presses kept (order 78): a dash and a jump in a dash, both bodies; no body's number changes", () => {
  const OPEN = level(["..............................................", "..............................................", "S.............................................", "##############################################"]);
  const bodies = [["classic", undefined], ["snappy", SNAPPY]] as const;
  const jump = { ...idle, jumpHeld: true, jumpPressed: true };

  test("they are kept: the switch is on", () => expect(KEEP).toBe(true));

  for (const [name, feel] of bodies) {
    const keepFor = (p: Play) => feelOf(p.body).jump.bufferSteps;
    /** He stands, dashes, and the dash's rest has `left` steps to run when the next dash is pressed. */
    function resting(left: number) {
      const p = newPlay(OPEN, { pole: true, feel });
      steps(p, 20);
      expect(stepPlay(p, { ...idle, dash: true }).dash).toBe(true);
      while (p.dash) stepPlay(p, idle);
      while (p.t - p.dashEnded < DASH_REST - left) stepPlay(p, idle);
      return p;
    }

    test(`${name}: a dash pressed while it cannot happen is kept as long as the body keeps a jump, and made the first step it can`, () => {
      const p = resting(3);
      expect(stepPlay(p, { ...idle, dash: true }).dash).toBeFalsy();
      const ev = steps(p, keepFor(p));
      // The rest's last steps pass, and the dash comes on the first step it can: not before, once.
      const at = ev.findIndex((e) => e.dash);
      expect(at).toBeGreaterThanOrEqual(0);
      expect(at).toBeLessThan(3);
      expect(ev.filter((e) => e.dash).length).toBe(1);
      const plain = resting(3);
      expect(steps(plain, 3 + at).filter((e) => e.dash).length).toBe(0);
      // Pressed further back than the body keeps a jump, it is gone, as before.
      const q = resting(keepFor(p) + 2);
      stepPlay(q, { ...idle, dash: true });
      expect(steps(q, 2 * keepFor(q)).some((e) => e.dash)).toBe(false);
    });

    test(`${name}: a jump pressed in a dash along the ground is made the step the dash ends, from the ground`, () => {
      const p = newPlay(OPEN, { pole: true, feel });
      steps(p, 20);
      const y0 = p.body.y;
      stepPlay(p, { ...idle, dash: true });
      // Early in the dash (more than its last steps to go): kept.
      expect(p.dash!.left).toBeGreaterThan(DASH_CANCEL + 1);
      expect(stepPlay(p, jump).step.jumped).toBe(false);
      let after = -1;
      for (let i = 0; i < 20 && after < 0; i++) {
        const dashing = !!p.dash;
        const e = stepPlay(p, { ...idle, jumpHeld: true });
        if (!dashing && e.step.jumped) after = i;
        else expect(e.step.jumped).toBe(false);
      }
      expect(p.dash).toBeNull();
      expect(p.body.vy).toBeLessThan(0);
      expect(p.body.y).toBeLessThan(y0);
      expect(after).toBeGreaterThan(0);
    });

    test(`${name}: pressed in the dash's last ${DASH_CANCEL} steps on the ground, it ends the dash and he jumps at once`, () => {
      const p = newPlay(OPEN, { pole: true, feel });
      steps(p, 20);
      stepPlay(p, { ...idle, dash: true });
      while (p.dash!.left > DASH_CANCEL) stepPlay(p, idle);
      const e = stepPlay(p, jump);
      expect(e.step.jumped).toBe(true);
      expect(p.dash).toBeNull();
      // He leaves at a run, not at the dash's speed.
      expect(Math.abs(p.body.vx)).toBeLessThanOrEqual(feelOf(p.body).move.run + 1e-9);
    });

    test(`${name}: in the air with no jump left, a jump pressed in a dash is kept into his landing as the body keeps a jump, no longer`, () => {
      const p = newPlay(OPEN, { pole: true, feel });
      steps(p, 20);
      stepPlay(p, jump);
      steps(p, 6, { ...idle, jumpHeld: true });
      stepPlay(p, { ...idle, dash: true });
      stepPlay(p, jump);
      // No jump in the air: nothing now, nor when the dash ends in the air.
      let jumped = 0;
      for (let i = 0; i < 200 && !p.body.onGround; i++) jumped += stepPlay(p, idle).step.jumped ? 1 : 0;
      // He lands long after the press: it was not kept that long.
      expect(jumped).toBe(0);
      expect(steps(p, 10).some((e) => e.step.jumped)).toBe(false);
    });

    test(`${name}: with the raven's feather, pressed in the dash's last steps in the air, it ends the dash with the jump in the air`, () => {
      const p = newPlay(OPEN, { pole: true, feel, feather: true });
      steps(p, 20);
      stepPlay(p, jump);
      steps(p, 6, { ...idle, jumpHeld: true });
      stepPlay(p, { ...idle, dash: true });
      while (p.dash!.left > DASH_CANCEL) stepPlay(p, idle);
      const e = stepPlay(p, jump);
      expect(e.step.jumped).toBe(true);
      expect(p.dash).toBeNull();
      expect(p.body.airJumps).toBe(0);
    });
  }

  describe("order 97 (ADR 0079): a shield tapped in the air, a jump through a dash on moving ground", () => {
    const LONG = level(["..............................................", "..............................................", "S.............................................", "##############################################"]);
    /** He jumps from still ground; down is held for two steps `k` steps before he lands, and let go. The shield's raise each step after. */
    function tapAt(feel: Feel, k: number, after: (i: number) => PlayIntent = () => idle, pole = false) {
      const probe = newPlay(LONG, { feel, shield: SHIELD_RULES, hasShield: true });
      steps(probe, 20);
      stepPlay(probe, jump);
      let land = 0;
      while (!probe.body.onGround && land < 200) (stepPlay(probe, { ...idle, jumpHeld: true }), land++);
      const p = newPlay(LONG, { feel, shield: SHIELD_RULES, hasShield: true, pole });
      steps(p, 20);
      stepPlay(p, jump);
      for (let i = 0; i < land; i++) stepPlay(p, { ...idle, jumpHeld: true, shield: i >= land - k && i < land - k + 2 });
      expect(p.body.onGround).toBe(true);
      const raise: number[] = [];
      const ev: Events[] = [];
      for (let i = 0; i < 20; i++) (ev.push(stepPlay(p, after(i))), raise.push(p.shield!.raise));
      return { p, raise, ev };
    }

    test("snappy: let go within the jump's keep before landing, it comes up on landing for its least time and goes down; earlier, nothing", () => {
      const least = SNAPPY.tap!;
      for (const k of [2, 5, SNAPPY.jump.bufferSteps]) {
        const { raise } = tapAt(SNAPPY, k);
        // Comes up over RAISE steps, stays up, and is down the step its least time is over.
        expect(raise.slice(0, least), `k ${k}`).toEqual(Array.from({ length: least }, (_, i) => Math.min(RAISE, i + 1)));
        expect(raise[least], `k ${k}`).toBe(0);
      }
      expect(tapAt(SNAPPY, SNAPPY.jump.bufferSteps + 2).raise.every((r) => r === 0)).toBe(true);
    });

    test("snappy: anything else he asks drops the tapped shield in that step and is his: a walk, a jump, a dash", () => {
      // A walk pressed on its third step: he walks at once.
      const walk = tapAt(SNAPPY, 3, (i) => ({ ...idle, right: i >= 2 }));
      expect(walk.raise.slice(0, 2)).toEqual([1, 2]);
      expect(walk.raise.slice(2).every((r) => r === 0)).toBe(true);
      expect(walk.p.body.vx).toBeGreaterThan(0);
      // A jump on its fourth step: he jumps in that step.
      const j = tapAt(SNAPPY, 3, (i) => (i === 3 ? jump : idle));
      expect(j.raise[3]).toBe(0);
      expect(j.ev.findIndex((e) => e.step.jumped)).toBe(3);
      // The pole's dash, pressed on its second step: dashed in that step, the shield down.
      const d = tapAt(SNAPPY, 3, (i) => ({ ...idle, dash: i === 1 }), true);
      expect(d.raise[0]).toBe(1);
      expect(d.ev.findIndex((e) => e.dash)).toBe(1);
      expect(d.raise[1]).toBe(0);
    });

    test("snappy: a dash pressed early in the air and kept goes as he lands, the shield tapped with it down: the dash is his", () => {
      // Off a ledge ten tiles up: a dash in the air (spent for this fall), and the fall long enough for the pole's rest to run out.
      const HIGH = level(["S.....................................", "####..................................", ...Array.from({ length: 10 }, () => ".".repeat(38)), "#".repeat(38)]);
      const fall = (dashAt: number | null, tapAt: number | null) => {
        const p = newPlay(HIGH, { feel: SNAPPY, shield: SHIELD_RULES, hasShield: true, pole: true });
        steps(p, 20);
        while (p.body.onGround) stepPlay(p, { ...idle, right: true });
        stepPlay(p, { ...idle, dash: true });
        let i = 0;
        for (; !p.body.onGround && i < 300; i++) stepPlay(p, { ...idle, dash: i === dashAt, shield: tapAt !== null && (i === tapAt || i === tapAt + 1) });
        return { p, land: i };
      };
      const { land } = fall(null, null);
      const { p } = fall(land - 3, land - 3);
      expect(p.t - p.dashEnded).toBeGreaterThanOrEqual(DASH_REST - 1);
      const ev = [0, 1, 2].map(() => (stepPlay(p, idle), { dash: !!p.dash, raise: p.shield!.raise }));
      expect(ev[0]).toEqual({ dash: true, raise: 0 });
      // The same tap with no dash kept: the shield comes up.
      const { p: q } = fall(null, land - 3);
      stepPlay(q, idle);
      expect(q.shield!.raise).toBe(1);
    });

    test("snappy: held as he lands, it is the held stance, as before; the classic body and the snappy one with `tap` off keep nothing", () => {
      const p = newPlay(LONG, { feel: SNAPPY, shield: SHIELD_RULES, hasShield: true });
      steps(p, 20);
      stepPlay(p, jump);
      for (let i = 0; i < 200 && !p.body.onGround; i++) stepPlay(p, { ...idle, jumpHeld: true, shield: true });
      steps(p, 30, { ...idle, shield: true });
      expect(p.shield!.raise).toBe(RAISE);
      stepPlay(p, idle);
      expect(p.shield!.raise).toBe(0);
      for (const feel of [CLASSIC, without(SNAPPY, ["tap"])]) expect(tapAt(feel, 3).raise.every((r) => r === 0), feel.name).toBe(true);
    });

    // A raft across the water from column 5, travelling slowly right, or bobbing a pixel at a time; he stands on it and dashes along it.
    const WATER = ["..................................................................", "..................................................................", "..................................................................", "S.................................................................", "#####.............................................................", "~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~"];
    const RAFTS = {
      "still ground": level(["..................................................................", "..................................................................", "..................................................................", "S.................................................................", "##################################################################"]),
      "a raft going across": level(WATER, { carriers: [{ kind: "travel", from: { x: 5 * TILE, y: 4 * TILE }, to: { x: 30 * TILE, y: 4 * TILE }, w: 30 * TILE, period: 600 }] }),
      "a raft bobbing": level(WATER, { carriers: [{ kind: "bob", x: 5 * TILE, y: 4 * TILE, w: 40 * TILE, rise: 3, period: 120 }] })
    };
    /** Steps from the dash's end to the jump pressed early in it (or, `late`, in its last steps: the step pressed to the jump). */
    function throughDash(feel: Feel, def: LevelDef, wait: number, late = false) {
      const p = newPlay(def, { feel, pole: true, start: { x: 9 * TILE, bottom: 4 * TILE } });
      steps(p, wait);
      expect(p.body.onGround).toBe(true);
      stepPlay(p, { ...idle, dash: true });
      if (late) {
        while (p.dash!.left > DASH_CANCEL) stepPlay(p, idle);
        return stepPlay(p, jump).step.jumped ? 0 : -1;
      }
      stepPlay(p, jump);
      let ended = -1;
      for (let i = 0; i < 40; i++) {
        const dashing = !!p.dash;
        const e = stepPlay(p, { ...idle, jumpHeld: true });
        if (dashing && !p.dash) ended = i;
        if (e.step.jumped) return i - ended;
      }
      return -99;
    }

    test("snappy: a jump pressed in a dash is made the step after the dash ends on moving ground as on still ground, and in its last steps at once", () => {
      for (const [where, def] of Object.entries(RAFTS))
        for (const wait of [40, 70, 100]) {
          expect(throughDash(SNAPPY, def, wait), `${where}, from step ${wait}`).toBe(1);
          expect(throughDash(SNAPPY, def, wait, true), `${where}, late, from step ${wait}`).toBe(0);
        }
    });

    test("the classic body, and the snappy one with `deck` off, as before: on a raft going across the jump comes a step later", () => {
      for (const feel of [CLASSIC, without(SNAPPY, ["deck"])]) {
        expect(throughDash(feel, RAFTS["still ground"], 40), feel.name).toBe(1);
        expect(throughDash(feel, RAFTS["a raft going across"], 40), feel.name).toBe(2);
      }
    });
  });

  describe("order 98 (#341): a dash that ends a pixel or two inside moving ground ends on it, both bodies", () => {
    const WATER = ["..................................................................", "..................................................................", "..................................................................", "S.................................................................", "#####.............................................................", "~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~"];
    const at = (x: number) => ({ x: x * TILE, y: 4 * TILE });
    const PLACES: [string, LevelDef, number, number][] = [
      ["a raft bobbing", level(WATER, { carriers: [{ kind: "bob", x: 5 * TILE, y: 4 * TILE, w: 40 * TILE, rise: 3, period: 120 }] }), 0, 120],
      ["a raft drifting across and bobbing", level(WATER, { carriers: [{ kind: "path", points: [at(5), at(20), at(5)], w: 30 * TILE, speed: 0.4, wait: 0, stops: [{ at: 0, steps: 30 }, { at: 1, steps: 30 }], bob: { rise: 3, period: 200 } }] }), 0, 200],
      ["Langkaia's first sauna raft", LANGKAIA, 0, 200],
      ["Langkaia's drifting raft", LANGKAIA, LANGKAIA.carriers.indexOf(RAFT.drift), 200]
    ];
    /** He stands on carrier `i` 4 px in from its left end, waits `w` steps, dashes along it and stands: his feet against its top as the dash
     * ends (after this order's rule), and the steps until he stands on it (-1: he fell, or he was not on it to begin with). */
    function dashOn(feel: Feel, def: LevelDef, i: number, w: number) {
      const d = def.carriers[i];
      const on = (p: Play) => {
        const c = carrierAt(d, p.t);
        return p.body.onGround && Math.abs(feet(p) - c.y) < 0.01 && p.body.x + PLAYER.w > c.x && p.body.x < c.x + d.w;
      };
      const p = newPlay(def, { feel, pole: true, start: { x: carrierAt(d, 0).x + PLAYER.w / 2 + 4, bottom: carrierAt(d, 0).y - 2 } });
      steps(p, 6 + w);
      if (!on(p)) return { ended: NaN, land: -1 };
      const hearts = p.hearts;
      stepPlay(p, { ...idle, dash: true });
      while (p.dash) stepPlay(p, idle);
      const ended = feet(p) - carrierAt(d, p.t).y;
      for (let k = 1; k <= 20; k++) {
        stepPlay(p, idle);
        if (p.hearts < hearts) return { ended, land: -1 };
        if (on(p)) return { ended, land: k };
      }
      return { ended, land: -1 };
    }

    test("at every phase of the bob he ends the dash on its top or over it, and stands on it within 3 steps", () => {
      for (const feel of [CLASSIC, SNAPPY])
        for (const [where, def, i, period] of PLACES)
          for (let w = 0; w < period; w += where.startsWith("Langkaia") ? 3 : 1) {
            const { ended, land } = dashOn(feel, def, i, w);
            expect(`${feel.name}, ${where}, wait ${w}: stands after ${land}`).toMatch(/stands after [123]$/);
            expect(ended, `${feel.name}, ${where}, wait ${w}`).toBeLessThanOrEqual(0.01);
          }
    }, 30_000);

    test(`only by up to \`SETTLE\` (${SETTLE} px): a dash from the floor into moving ground ${SETTLE} px higher ends on it, ${SETTLE + 1} px higher in it`, () => {
      for (const feel of [CLASSIC, SNAPPY])
        for (const up of [1, SETTLE, SETTLE + 1]) {
          // Still ground to column 9, then a carrier that stands still (a bob with no rise) `up` px over the floor's top, over water.
          const def = level(["....................", "....................", "S...................", "##########..........", "~~~~~~~~~~~~~~~~~~~~"], { carriers: [{ kind: "bob", x: 10 * TILE, y: 3 * TILE - up, w: 10 * TILE, rise: 0, period: 100 }] });
          const p = newPlay(def, { feel, pole: true, start: { x: 9 * TILE - PLAYER.w - 4, bottom: 3 * TILE } });
          steps(p, 10);
          stepPlay(p, { ...idle, dash: true });
          while (p.dash) stepPlay(p, idle);
          expect(feet(p), `${feel.name}, ${up} px`).toBe(up <= SETTLE ? 3 * TILE - up : 3 * TILE);
          steps(p, 3);
          expect(p.body.onGround, `${feel.name}, ${up} px`).toBe(up <= SETTLE);
        }
    });
  });

  test("the shield is a held stance: held down through the air and a dash, it comes up the step he lands; let go before, nothing is kept", () => {
    const LONG = level(["..............................................", "..............................................", "S.............................................", "##############################################"]);
    const p = newPlay(LONG, { pole: true, shield: SHIELD_RULES, hasShield: true });
    steps(p, 20);
    stepPlay(p, jump);
    steps(p, 4, { ...idle, jumpHeld: true });
    stepPlay(p, { ...idle, dash: true, shield: true });
    let raisedOnLanding = false;
    for (let i = 0; i < 120; i++) {
      const was = p.body.onGround;
      stepPlay(p, { ...idle, shield: true });
      if (!was && p.body.onGround) {
        stepPlay(p, { ...idle, shield: true });
        raisedOnLanding = p.shield!.raise > 0;
        break;
      }
    }
    expect(raisedOnLanding).toBe(true);
    const q = newPlay(LONG, { pole: true, shield: SHIELD_RULES, hasShield: true });
    steps(q, 20);
    stepPlay(q, jump);
    steps(q, 4, { ...idle, jumpHeld: true, shield: true });
    for (let i = 0; i < 120 && !q.body.onGround; i++) stepPlay(q, idle);
    stepPlay(q, idle);
    expect(q.shield!.raise).toBe(0);
  });
});

describe("zones", () => {
  // A waterfall over the floor at columns 10 and 11, and a current along columns 20 to 27.
  const FALLS = level(["..............................", "..............................", "..............................", "..............................", "S.............................", "##############################"], {
    zones: [
      { x: 10 * TILE, y: 0, w: 2 * TILE, h: 5 * TILE, push: { x: 0, y: 0.6 } },
      { x: 20 * TILE, y: 3 * TILE, w: 8 * TILE, h: 2 * TILE, push: { x: 0.5, y: 0 } }
    ]
  });

  test("under a waterfall his jump is pressed down; the dash goes straight through it", () => {
    const p = newPlay(FALLS, { start: { x: 11 * TILE, bottom: 5 * TILE }, pole: true });
    let top = Infinity;
    for (let i = 0; i < 60; i++) {
      stepPlay(p, { ...idle, jumpHeld: i < 40, jumpPressed: i === 0 });
      top = Math.min(top, feet(p));
    }
    expect(5 * TILE - top).toBeLessThan(20);
    // From beside it, a jump and a dash at its top cross it level.
    const q = newPlay(FALLS, { start: { x: 8 * TILE + 8, bottom: 5 * TILE }, pole: true });
    for (let i = 0; i < 14; i++) stepPlay(q, { ...right, jumpHeld: true, jumpPressed: i === 0 });
    const y = q.body.y;
    stepPlay(q, { ...right, dash: true });
    for (let i = 0; i < 9; i++) {
      stepPlay(q, right);
      expect(q.body.y).toBeCloseTo(y, 5);
    }
    expect(q.body.x).toBeGreaterThan(12 * TILE);
  });

  test("a current carries him along while he stands in it", () => {
    const p = newPlay(FALLS, { start: { x: 21 * TILE, bottom: 5 * TILE } });
    steps(p, 40);
    expect(cx(p) - 21 * TILE).toBeCloseTo(20, 0);
  });
});

/** Steps after a slam when the club's blow no longer hurts. */
const CLUB_DONE = 20;

describe("the troll", () => {
  // A clearing on a floor at row 8, from column 10 to 34; the troll sleeps at 30; the dawn falls on 18 to 22, then 22 to 26, then 26 to 30.
  const ARENA: TrollDef = { floor: 8 * TILE, x0: 10 * TILE, x1: 34 * TILE, x: 30 * TILE, wakeAt: 14 * TILE, dawn: [[18 * TILE, 22 * TILE], [22 * TILE, 26 * TILE], [26 * TILE, 30 * TILE]] };
  const CLEARING = level(
    ["....................................", "....................................", "....................................", "....................................", "....................................", "....................................", "....................................", "S............................r......", "####################################"],
    { troll: ARENA }
  );
  const at = (x: number) => newPlay(CLEARING, { start: { x, bottom: 8 * TILE } });

  test("it sleeps until he comes into the clearing, then takes a long, loud while to wake", () => {
    const p = at(12 * TILE);
    expect(steps(p, 100).some((e) => e.troll)).toBe(false);
    const q = at(15 * TILE);
    const ev = steps(q, TROLL_STEPS.waking);
    expect(ev.findIndex((e) => e.troll === "wake")).toBe(0);
    expect(q.troll!.x).toBe(ARENA.x);
    steps(q, 2);
    expect(q.troll!.phase).toBe("walk");
    expect(q.troll!.x).toBeLessThan(ARENA.x);
  });

  test("it raises its club for a full second before every slam", () => {
    const p = at(16 * TILE);
    const ev = steps(p, 1500);
    const ups = ev.flatMap((e, i) => (e.troll === "windup" ? [i] : []));
    const slams = ev.flatMap((e, i) => (e.troll === "slam" ? [i] : []));
    expect(slams.length).toBeGreaterThan(0);
    for (const s of slams) expect(s - Math.max(...ups.filter((u) => u < s))).toBeGreaterThanOrEqual(60);
  });

  test("its slam sends a wave along the ground that hurts unless he is in the air", () => {
    const p = at(16 * TILE);
    const ev = steps(p, 1500, () => (p.troll!.phase === "windup" ? left : idle));
    expect(ev.some((e) => e.hurt)).toBe(true);
    // The same, jumping as the club comes down: the wave goes under him.
    const q = at(16 * TILE);
    let hurt = false;
    for (let i = 0; i < 400 && !hurt; i++) {
      const t = q.troll!;
      const slamming = t.phase === "windup" && q.t - t.since >= TROLL_STEPS.windup - 4;
      hurt = stepPlay(q, t.phase === "windup" && !slamming ? left : { ...idle, jumpHeld: slamming || !q.body.onGround, jumpPressed: slamming }).hurt;
      if (t.phase === "stuck" && q.t - t.since > WAVE.steps) break;
    }
    expect(hurt).toBe(false);
  });

  test("stuck in the dawn with his headlamp on it, a third of it turns to stone; looking away, or out of the dawn, nothing", () => {
    // He stands just left of the dawn and looks right, at it: it stops in the light to slam.
    const look = (face: PlayIntent, x: number) => {
      const p = at(x);
      steps(p, 1200, () => {
        const t = p.troll!;
        if (t.phase === "windup" && p.t - t.since < 8) return left;
        if (t.phase === "stuck" && p.t - t.since > 2 && p.t - t.since < 6) return face;
        return idle;
      });
      return p;
    };
    // The jumps are left out here: the wave is allowed to hurt, the hits are what is counted.
    expect(look(right, 17 * TILE).troll!.hits).toBeGreaterThan(0);
    expect(look(left, 17 * TILE).troll!.hits).toBe(0);
    expect(look(right, 15 * TILE).troll!.hits).toBe(0);
  });

  test("three hits and it is stone for good: it hurts nobody, holds him up, and the rune shows on it", () => {
    const p = at(16 * TILE);
    const t = p.troll!;
    t.phase = "stuck";
    for (const x of [20, 24, 28]) {
      t.x = x * TILE;
      t.phase = "stuck";
      t.since = p.t;
      p.body.x = (x - 3) * TILE;
      p.body.facing = 1;
      p.safeUntil = p.t + 1000;
      steps(p, TROLL_STEPS.hit + 2);
    }
    expect(t.hits).toBe(3);
    expect(t.phase as string).toBe("stone");
    expect(p.rune!.x + p.rune!.w / 2).toBeCloseTo(t.x, 0);
    expect(p.rune!.y + p.rune!.h).toBeLessThanOrEqual(ARENA.floor - TROLL.h);
    expect(extraGround(p).some((c) => c.y === ARENA.floor - TROLL.h && c.x < t.x && c.x + c.w > t.x)).toBe(true);
  });

  test("the rune cannot be taken while the troll is awake", () => {
    const p = at(29 * TILE);
    p.troll!.phase = "walk";
    p.troll!.x = 20 * TILE;
    steps(p, 30, (i) => (i < 20 ? right : idle));
    expect(p.runeAt).toBeNull();
  });

  test("Game over in its fight: he goes on from the bench before it, with three lives and full hearts, the troll asleep and whole again", () => {
    const BENCHED = level(["....................................", "....................................", "....................................", "....................................", "....................................", "....................................", "....................................", "S.....b......................r......", "####################################"], { troll: ARENA });
    const p = newPlay(BENCHED, { start: { x: 16 * TILE, bottom: 8 * TILE }, lives: 1 });
    p.troll!.hits = 2;
    p.hearts = 1;
    let over = false;
    for (let i = 0; i < 1500 && !over; i++) over = stepPlay(p, p.troll!.phase === "walk" ? right : idle).over;
    expect(over).toBe(true);
    expect(p.overAtBoss).toBe(true);
    againAtBoss(p);
    expect(p.run.state).toBe("running");
    expect([p.lives, p.hearts]).toEqual([LIVES, HEARTS]);
    expect(Math.abs(cx(p) - (6 * TILE + 8))).toBeLessThan(2);
    expect([p.troll!.phase, p.troll!.hits, p.troll!.x]).toEqual(["asleep", 0, ARENA.x]);
    // Away from a fight, Game over is the whole level again.
    const lost = (() => {
      const r = newPlay(PIT, { lives: 1 });
      r.hearts = 1;
      let o = false;
      for (let i = 0; i < 600 && !o; i++) o = stepPlay(r, right).over;
      return r;
    })();
    expect(lost.run.state).toBe("over");
    expect(lost.overAtBoss).toBe(false);
  });

  test("a round with no hit says so (the page shows a hint), and it backs off to the far end to come again from there", () => {
    // He stands well short of the dawn and only jumps its wave: the club sticks out of the light.
    const p = at(15 * TILE);
    let far = 0;
    const ev = steps(p, 1600, () => {
      if (p.troll!.phase === "retreat") far = Math.max(far, p.troll!.x);
      const t = p.troll!;
      const slamming = t.phase === "windup" && p.t - t.since >= TROLL_STEPS.windup - 4;
      return t.phase === "windup" && !slamming ? left : { ...idle, jumpHeld: slamming || !p.body.onGround, jumpPressed: slamming };
    });
    const miss = ev.findIndex((e) => e.troll === "miss");
    expect(miss).toBeGreaterThan(0);
    expect(ev.slice(0, miss).some((e) => e.troll === "hit")).toBe(false);
    // Straight after: backing off, away from him, to the far end, before it comes again.
    expect(far).toBeGreaterThan(ARENA.x1 - TROLL.w);
    expect(ev.slice(miss + 1).findIndex((e) => e.troll === "windup")).toBeGreaterThan(60);
    expect(p.troll!.hits).toBe(0);
  });

  test("while its club is stuck, or it flinches, or it backs off, its body does not hurt: he can stand right up to it", () => {
    const p = at(16 * TILE);
    const t = p.troll!;
    Object.assign(t, { phase: "stuck", since: p.t - CLUB_DONE, x: 20 * TILE });
    placeBody(p.body, 20 * TILE, 8 * TILE);
    for (const phase of ["stuck", "hit", "retreat"] as const) {
      t.phase = phase;
      expect(trollHurts(t, p.t, p.body)).toBeNull();
    }
    t.phase = "walk";
    expect(trollHurts(t, p.t, p.body)).not.toBeNull();
  });

  test("up on a rock out of its reach for ten seconds, he is not waited for: it backs off to the far end", () => {
    // A rock taller than the troll at column 16, and him on it.
    const ROCK = level(
      ["....................................", "....................................", "....................................", "....................................", "....................................", "................#...................", "................#...................", "S...............#.............r......", "####################################"],
      { troll: ARENA }
    );
    const p = newPlay(ROCK, { start: { x: 16 * TILE + 8, bottom: 5 * TILE } });
    let far = 0;
    const ev = steps(p, TROLL_STEPS.stalemate + TROLL_STEPS.waking + 900, () => {
      far = Math.max(far, p.troll!.phase === "retreat" ? p.troll!.x : 0);
      return idle;
    });
    expect(ev.some((e) => e.troll === "rest")).toBe(true);
    expect(far).toBeGreaterThan(30 * TILE);
  });

  test("a life lost sends it back to sleep where it started, and the stone it has turned to stays", () => {
    const p = newPlay(CLEARING, { start: { x: 16 * TILE, bottom: 8 * TILE }, lives: 2 });
    p.troll!.hits = 1;
    p.hearts = 1;
    let lost = false;
    for (let i = 0; i < 1500 && !lost; i++) lost = stepPlay(p, p.troll!.phase === "walk" ? right : idle).lifeLost;
    expect(lost).toBe(true);
    expect(p.troll!.phase).toBe("asleep");
    expect(p.troll!.x).toBe(ARENA.x);
    expect(p.troll!.hits).toBe(1);
  });
});

describe("hazards and gusts", () => {
  // A floor at row 6 with a one-tile trench (cols 10 and 11) whose bottom is live, as the third rail is.
  const RAIL = level(
    ["....................", "....................", "....................", "....................", "....................", "..S.................", "##########..########", "####################"],
    { hazards: [{ x: 10 * TILE, y: 7 * TILE - 4, w: 2 * TILE, h: 4 }] }
  );

  test("walking into the live trench costs a heart, throws him clear and back, and he blinks; he is not hurt again", () => {
    const p = newPlay(RAIL);
    const ev = steps(p, 240, (i) => (i < 100 ? right : idle));
    expect(ev.filter((e) => e.zap).length).toBe(1);
    expect(p.hearts).toBe(HEARTS - 1);
    expect(p.body.onGround).toBe(true);
    expect(feet(p)).toBe(6 * TILE);
    expect(cx(p)).toBeLessThan(10 * TILE);
  });

  test("a hazard on a beat hurts only while live, and warns for a second first", () => {
    const beat = { rest: 100, warn: 60, live: 40 };
    const SPARK = level(["....", "..S.", "####"], { hazards: [{ x: 0, y: 0, w: 4 * TILE, h: 2 * TILE, beat }] });
    const p = newPlay(SPARK);
    const ev = steps(p, 199);
    expect(ev.findIndex((e) => e.zap)).toBe(160 - 1);
    expect(ev.filter((e) => e.zap).length).toBe(1);
  });

  test("a gust only pushes him while it is live", () => {
    const FLAT = level([".....................................", "..S..................................", "#####################################"], { zones: [{ x: 0, y: 0, w: 37 * TILE, h: 3 * TILE, push: { x: 0.5, y: 0 }, beat: { rest: 60, warn: 60, live: 60 } }] });
    const p = newPlay(FLAT);
    const x0 = cx(p);
    steps(p, 119);
    expect(cx(p)).toBe(x0);
    steps(p, 60);
    expect(cx(p) - x0).toBeCloseTo(30, 0);
  });

  test("sheep on a knoll stand where they are put when the level says so", () => {
    const KNOLL = level(["..........", "..S..e....", "##########"], { sheepRange: 0 });
    const p = newPlay(KNOLL);
    const x = p.sheep[0].x;
    steps(p, 600);
    expect(p.sheep[0].x).toBe(x);
  });
});

describe("the last boss: the plough", () => {
  // A street at row 10, sixty tiles long; the plough parked at its right, a line by a bank at the left.
  const row = (ch: string) => ch.repeat(60);
  const street = [row("."), row("."), row("."), row("."), row("."), row("."), row("."), row("."), row("."), "..S" + ".".repeat(57), row("#"), row("#")];
  const DEF = {
    floor: 10 * TILE,
    x: 50 * TILE,
    wakeAt: 10 * TILE,
    rounds: [
      { x0: 20 * TILE, x1: 50 * TILE, sticks: true },
      { x0: 18 * TILE, x1: 50 * TILE, sticks: true },
      { x0: 30 * TILE, x1: 50 * TILE, sticks: false }
    ],
    line: { x0: 14 * TILE, x1: 17 * TILE, y: 10 * TILE - 28, speed: 7 },
    backOff: 6 * TILE
  };
  const STREET = level(street, { boss: ploughBoss(DEF) });
  const plough = (p: Play) => p.boss!.state as Plough;

  test("parked, it does nothing and hurts nobody until he comes along; then it wakes, drives at him, and telegraphs a full second before every charge", () => {
    const p = newPlay(STREET, { start: { x: 5 * TILE, bottom: 10 * TILE } });
    steps(p, 100);
    expect(plough(p).phase).toBe("parked");
    const ev = steps(p, 1200, (i) => (i < 90 ? right : idle));
    const names = ev.map((e) => e.boss);
    expect(names).toContain("wake");
    names.forEach((e, i) => {
      if (e === "charge") expect(i - names.lastIndexOf("windup", i)).toBeGreaterThanOrEqual(PLOUGH_STEPS.windup);
    });
    expect(names.filter((e) => e === "charge").length).toBeGreaterThanOrEqual(1);
  });

  test("its cab is a hit from above (the line throws him there), and a lost life sends it back parked with its hits kept; the line holds only for the first", () => {
    const p = newPlay(STREET, { start: { x: 15 * TILE, bottom: 10 * TILE } });
    const pl = plough(p);
    // Put it where he can land on it, awake, and drop him onto its roof.
    Object.assign(pl, { phase: "stuck", since: p.t, x: 20 * TILE });
    placeBody(p.body, 20 * TILE, 10 * TILE - PLOUGH.h - 20);
    p.body.onGround = false;
    let hit = false;
    for (let i = 0; i < 40 && !hit; i++) hit = stepPlay(p, idle).boss === "hit";
    expect(hit).toBe(true);
    expect(pl.hits).toBe(1);
    expect(lineHolds(pl)).toBe(false);
    // Lose a life: parked again where it started, the hit kept.
    p.hearts = 1;
    Object.assign(pl, { phase: "drive", since: p.t, x: cx(p) + 20 });
    p.safeUntil = 0;
    placeBody(p.body, cx(p), 10 * TILE);
    // (Right on him, it revs for its full second first, and then charges.)
    let lost = false;
    for (let i = 0; i < PLOUGH_STEPS.windup + 60 && !lost; i++) lost = stepPlay(p, idle).lifeLost;
    expect(lost).toBe(true);
    expect(pl.phase).toBe("parked");
    expect(pl.x).toBe(DEF.x);
    expect(pl.hits).toBe(1);
  });

  test("Game over in its fight: on again from the bench before it, the plough parked with no hits", () => {
    const BENCHED = level([...street.slice(0, 9), "..S.b" + ".".repeat(55), row("#"), row("#")], { boss: ploughBoss(DEF) });
    const p = newPlay(BENCHED, { start: { x: 34 * TILE, bottom: 10 * TILE }, lives: 1 });
    const pl = plough(p);
    Object.assign(pl, { phase: "drive", since: p.t, x: cx(p) + 40, hits: 2 });
    p.hearts = 1;
    let over = false;
    for (let i = 0; i < 600 && !over; i++) over = stepPlay(p, idle).over;
    expect(over).toBe(true);
    expect(p.overAtBoss).toBe(true);
    againAtBoss(p);
    const again = plough(p);
    expect([again.phase, again.hits, again.x]).toEqual(["parked", 0, DEF.x]);
    expect([p.lives, p.hearts]).toEqual([LIVES, HEARTS]);
    expect(Math.abs(cx(p) - (4 * TILE + 8))).toBeLessThan(2);
  });

  test("a stuck with no hit says so, by round; after a hit it backs off only a little way; ten seconds of nothing and it says so again and backs off to the far end", () => {
    // He waits beyond the bank, out of its reach: it charges, sticks, and pulls free.
    const p = newPlay(STREET, { start: { x: 12 * TILE, bottom: 10 * TILE } });
    const pl = plough(p);
    Object.assign(pl, { phase: "drive", since: p.t, x: 30 * TILE });
    const names: (string | null)[] = [];
    let rested = false;
    for (let i = 0; i < PLOUGH_STEPS.stalemate + 600; i++) {
      names.push(stepPlay(p, idle).boss);
      rested ||= pl.phase === "rest" && pl.x === DEF.rounds[0].x1;
    }
    expect(names.filter((e) => e === "miss1").length).toBeGreaterThanOrEqual(2);
    expect(rested).toBe(true);
    // Hit: it backs off a short way, not to the end of its stretch.
    const q = newPlay(STREET);
    const ql = plough(q);
    Object.assign(ql, { phase: "stuck", since: q.t, x: 25 * TILE });
    placeBody(q.body, 25 * TILE, 10 * TILE - PLOUGH.h - 20);
    q.body.onGround = false;
    for (let i = 0; i < 40 && ql.hits === 0; i++) stepPlay(q, idle);
    q.safeUntil = q.t + 999;
    let far = 0;
    for (let i = 0; i < PLOUGH_STEPS.hit + 200 && ql.phase !== "drive"; i++) {
      stepPlay(q, idle);
      far = Math.max(far, ql.x);
    }
    expect(far).toBeLessThanOrEqual(25 * TILE + DEF.backOff + 1);
  });

  test("it hurts only while it moves at him: revving on top of him it does not, the charge does; then it shows the round's hint, rests at the far end, waits while he leans on it, and stands in his way", () => {
    const p = newPlay(STREET, { start: { x: 30 * TILE, bottom: 10 * TILE } });
    const pl = plough(p);
    Object.assign(pl, { phase: "drive", since: p.t, x: cx(p) + 20 });
    const names: (string | null)[] = [];
    let hurtAt = -1;
    for (let i = 0; i < PLOUGH_STEPS.windup + 40 && hurtAt < 0; i++) {
      const ev = stepPlay(p, idle);
      names.push(ev.boss);
      if (ev.hurt) hurtAt = i;
    }
    expect(names).toContain("windup");
    expect(hurtAt).toBeGreaterThanOrEqual(PLOUGH_STEPS.windup);
    names.push(stepPlay(p, idle).boss);
    expect(pl.phase).toBe("retreat");
    // It showed the round's hint as it backed off; at the far end it rests.
    let rested = false;
    for (let i = 0; i < 400 && !rested; i++) {
      names.push(stepPlay(p, idle).boss);
      rested = pl.phase === "rest";
    }
    expect(names).toContain("miss1");
    expect(rested).toBe(true);
    // He walks up to it: it stands in his way, and while he leans on it, it does not set off.
    p.safeUntil = 0;
    placeBody(p.body, pl.x - 100, 10 * TILE);
    for (let i = 0; i < PLOUGH_STEPS.rest + 120; i++) stepPlay(p, { ...idle, right: true });
    expect(pl.phase).toBe("rest");
    expect(p.body.x + PLAYER.w).toBeLessThanOrEqual(pl.x - PLOUGH.w / 2 + 0.01);
    expect(p.hurt).toBe(true);
    // He steps back, and it comes again.
    for (let i = 0; i < 60; i++) stepPlay(p, { ...idle, left: true });
    for (let i = 0; i < 10; i++) stepPlay(p, idle);
    expect(["drive", "windup", "charge"]).toContain(pl.phase);
  });

  test("three hits, and it parks for good; only then does the rune show", () => {
    const p = newPlay(STREET);
    const pl = plough(p);
    for (let k = 0; k < 3; k++) {
      Object.assign(pl, { phase: "stuck", since: p.t, x: 30 * TILE });
      placeBody(p.body, 30 * TILE, 10 * TILE - PLOUGH.h - 20);
      p.body.onGround = false;
      p.safeUntil = p.t + 999;
      for (let i = 0; i < 40 && pl.hits === k; i++) stepPlay(p, idle);
      steps(p, PLOUGH_STEPS.hit + 2);
    }
    expect(pl.hits).toBe(3);
    expect(pl.phase).toBe("beaten");
    expect(runeFree(p)).toBe(true);
  });
});

describe("the shield (ADR 0024)", () => {
  // A long floor at row 6 (feet at 96), nothing in the way; enemies as each test puts them.
  const FLOOR = (enemies: EnemyDef[] = [], extra: Partial<LevelDef> = {}) =>
    level([".".repeat(40), ".".repeat(40), ".".repeat(40), ".".repeat(40), ".".repeat(40), "S" + ".".repeat(39), "#".repeat(40), "#".repeat(40)], { enemies, ...extra });
  const shielded = (def: LevelDef, at: number, facing: 1 | -1 = 1) => {
    const p = newPlay(def, { start: { x: at, bottom: 6 * TILE }, shield: SHIELD_RULES, hasShield: true });
    p.body.facing = facing;
    return p;
  };
  const down: PlayIntent = { ...idle, shield: true };

  test("it takes six steps to come up, and can be held for as long as down is held", () => {
    const p = shielded(FLOOR(), 10 * TILE);
    for (let i = 1; i <= RAISE; i++) {
      stepPlay(p, down);
      expect(shieldUp(p.shield!)).toBe(i >= RAISE);
    }
    expect(RAISE).toBe(6);
    steps(p, 3000, down);
    expect(shieldUp(p.shield!)).toBe(true);
    stepPlay(p, idle);
    expect(shieldUp(p.shield!)).toBe(false);
  });

  test("while it comes up and while it is up he can neither walk nor jump; let go, and he can", () => {
    const p = shielded(FLOOR(), 10 * TILE);
    const x = cx(p);
    steps(p, 60, (i) => ({ ...down, right: true, jumpHeld: true, jumpPressed: i % 10 === 0 }));
    expect(cx(p)).toBe(x);
    expect(feet(p)).toBe(6 * TILE);
    steps(p, 30, right);
    expect(cx(p)).toBeGreaterThan(x + 20);
  });

  test("a turn brings it round: it comes up again the other way, and he still does not walk", () => {
    const p = shielded(FLOOR(), 10 * TILE);
    const x = cx(p);
    steps(p, 10, down);
    expect(p.shield!.facing).toBe(1);
    stepPlay(p, { ...down, left: true });
    expect(p.shield!.facing).toBe(-1);
    expect(shieldUp(p.shield!)).toBe(false);
    steps(p, RAISE, { ...down, left: true });
    expect(shieldUp(p.shield!)).toBe(true);
    expect(cx(p)).toBe(x);
  });

  test("in the air it does not come up; without the shield, down does nothing", () => {
    const p = shielded(FLOOR(), 10 * TILE);
    p.body.onGround = false;
    p.body.y -= 30;
    stepPlay(p, down);
    expect(p.shield!.raise).toBe(0);
    const q = newPlay(FLOOR(), { start: { x: 10 * TILE, bottom: 6 * TILE }, shield: SHIELD_RULES, hasShield: false });
    steps(q, 30, { ...down, right: true });
    expect(cx(q)).toBeGreaterThan(10 * TILE + 20);
  });

  /** A thrower `dx` tiles from him; he stands with the shield up facing `facing`. Hearts left, and how many throws it stopped. */
  const volley = (dx: number, facing: 1 | -1, hold = true, row = 5) => {
    const def = FLOOR([{ kind: "thrower", look: "kid", c: 20 + dx, r: row, period: 170 }]);
    const p = shielded(def, 20 * TILE + 8, facing);
    let blocked = 0;
    let thrown = 0;
    for (let i = 0; i < 700; i++) {
      const ev = stepPlay(p, hold ? down : idle);
      if (ev.blocked) blocked++;
      thrown += ev.thrown.length;
    }
    return { hearts: p.hearts, blocked, thrown, spent: p.shots.length };
  };

  test("a thrown stone from the front is stopped at its face and falls, harmless, from near and far", () => {
    for (const dx of [2, 3, 4, 5, 6]) {
      for (const side of [1, -1] as const) {
        const r = volley(dx * side, side);
        // Every throw that has come down by the end was stopped (the last may still be in the air).
        expect({ dx: dx * side, hearts: r.hearts, blocked: r.blocked >= r.thrown - 1 && r.blocked >= 3 }).toEqual({ dx: dx * side, hearts: HEARTS, blocked: true });
      }
    }
    // Without it, the same throws hurt.
    expect(volley(4, 1, false).hearts).toBeLessThan(HEARTS);
  });

  test("a thrown stone from behind is not stopped", () => {
    expect(volley(4, -1).hearts).toBeLessThan(HEARTS);
    expect(volley(-4, 1).hearts).toBeLessThan(HEARTS);
  });

  test("a stone dropping on him from above is not stopped", () => {
    const p = shielded(FLOOR(), 20 * TILE + 8);
    steps(p, 10, down);
    p.shots.push({ x: cx(p) + 1, y: p.body.y - 30, vx: 0, vy: 1, born: p.t, by: 0 });
    p.enemies = [];
    const ev = steps(p, 40, down);
    expect(ev.some((e) => e.hurt)).toBe(true);
    expect(ev.some((e) => e.blocked)).toBe(false);
  });

  test("a charge: a walker that runs into it is stopped and pushed back a tile, and does him no harm", () => {
    const def = FLOOR([{ kind: "walker", look: "pigeon", c: 26, r: 5, range: 6, speed: 0.6, dir: -1 }]);
    const p = shielded(def, 20 * TILE + 8);
    steps(p, 10, down);
    let at = -1;
    let x0 = 0;
    for (let i = 0; i < 200 && at < 0; i++) {
      const before = p.enemies[0].x;
      if (stepPlay(p, down).blocked) {
        at = i;
        x0 = before;
      }
    }
    expect(at).toBeGreaterThanOrEqual(0);
    expect(p.hearts).toBe(HEARTS);
    expect(p.enemies[0].x - x0).toBeGreaterThanOrEqual(TILE - 1);
    expect(p.enemies[0].dir).toBe(1);
    // It comes again and again, and each time it is held off.
    steps(p, 600, down);
    expect(p.hearts).toBe(HEARTS);
    // Lowered, the next one hurts.
    const ev = steps(p, 600, idle);
    expect(ev.some((e) => e.hurt)).toBe(true);
  });

  test("a boss's charge is held off too, the boss pushed back a tile; from behind it is not", () => {
    // A made-up boss: a block that drives at him and hurts on touch, as the plough does.
    type Ram = { x: number };
    const ram: Boss<Ram> = {
      create: () => ({ x: 30 * TILE }),
      step: (s, _t, him) => {
        s.x += Math.sign(him.x + PLAYER.w / 2 - s.x) * 1.5;
        return null;
      },
      stomped: () => null,
      hurts: (s, _t, him) => (Math.abs(him.x + PLAYER.w / 2 - s.x) < 14 ? { fromX: s.x } : null),
      shoved: (s, _t, dir) => void (s.x += dir * TILE),
      reset: () => undefined,
      awake: () => true,
      top: (s) => ({ x: s.x, y: 5 * TILE }),
      beaten: () => false
    };
    const def = FLOOR([], { boss: ram });
    const p = shielded(def, 20 * TILE + 8);
    let held = 0;
    for (let i = 0; i < 400; i++) if (stepPlay(p, down).blocked) held++;
    expect(held).toBeGreaterThan(1);
    expect(p.hearts).toBe(HEARTS);
    expect((p.boss!.state as Ram).x).toBeGreaterThan(20 * TILE + 8 + 14);
    const q = shielded(def, 20 * TILE + 8, -1);
    expect(steps(q, 400, down).some((e) => e.hurt)).toBe(true);
  });

  test("the plough charging into it backs off to rest, and says the round's hint, as when it runs into him", () => {
    const row = (ch: string) => ch.repeat(60);
    const street = [row("."), row("."), row("."), row("."), row("."), row("."), row("."), row("."), row("."), "..S" + ".".repeat(57), row("#"), row("#")];
    const DEF = { floor: 10 * TILE, x: 50 * TILE, wakeAt: 10 * TILE, rounds: [{ x0: 20 * TILE, x1: 50 * TILE, sticks: true }], line: { x0: 14 * TILE, x1: 17 * TILE, y: 10 * TILE - 28, speed: 7 }, backOff: 6 * TILE };
    const p = newPlay(level(street, { boss: ploughBoss(DEF) }), { start: { x: 30 * TILE, bottom: 10 * TILE }, shield: SHIELD_RULES, hasShield: true });
    const evs = steps(p, 900, down);
    expect(evs.some((e) => e.blocked)).toBe(true);
    expect(evs.some((e) => e.boss === "miss1")).toBe(true);
    expect(p.hearts).toBe(HEARTS);
  });

  test("the troll is not frozen by it: walking into the shield it raises its club there and slams it, through the shield; up on a rock out of the club's reach, the round ends with its hint", () => {
    const ARENA: TrollDef = { floor: 8 * TILE, x0: 10 * TILE, x1: 34 * TILE, x: 30 * TILE, wakeAt: 14 * TILE, dawn: [[18 * TILE, 22 * TILE], [22 * TILE, 26 * TILE], [26 * TILE, 30 * TILE]] };
    const floor = ["....................................", "....................................", "....................................", "....................................", "....................................", "....................................", "....................................", "S............................r......", "####################################"];
    // On the floor at the clearing's mouth, the shield up facing it: the club comes down on him all the same.
    const p = newPlay(level(floor, { troll: ARENA }), { start: { x: 15 * TILE, bottom: 8 * TILE }, shield: SHIELD_RULES, hasShield: true });
    const ev = steps(p, 1200, down);
    expect(ev.some((e) => e.troll === "slam")).toBe(true);
    expect(ev.some((e) => e.hurt)).toBe(true);
    // On a rock (two rows up) at the mouth, the shield up: it walks into the shield, raises its club, slams
    // short of him, and the round ends with its hint and it backs off; it does not stand there for ever.
    const rock = floor.map((r, i) => (i === 6 || i === 7 ? r.slice(0, 15) + "#" + r.slice(16) : r));
    const q = newPlay(level(rock, { troll: ARENA }), { start: { x: 15 * TILE + 8, bottom: 6 * TILE }, shield: SHIELD_RULES, hasShield: true });
    q.body.facing = 1;
    const ev2 = steps(q, 1500, down);
    expect(ev2.some((e) => e.troll === "slam")).toBe(true);
    expect(ev2.some((e) => e.troll === "miss" || e.troll === "rest")).toBe(true);
    expect(ev2.filter((e) => e.blocked).length).toBeLessThan(20);
  });

  test("the plough is not frozen by it either: with the shield held it comes again after every rest", () => {
    const row = (ch: string) => ch.repeat(60);
    const street = [row("."), row("."), row("."), row("."), row("."), row("."), row("."), row("."), row("."), "..S" + ".".repeat(57), row("#"), row("#")];
    const DEF = { floor: 10 * TILE, x: 50 * TILE, wakeAt: 10 * TILE, rounds: [{ x0: 20 * TILE, x1: 50 * TILE, sticks: true }], line: { x0: 14 * TILE, x1: 17 * TILE, y: 10 * TILE - 28, speed: 7 }, backOff: 6 * TILE };
    const p = newPlay(level(street, { boss: ploughBoss(DEF) }), { start: { x: 30 * TILE, bottom: 10 * TILE }, shield: SHIELD_RULES, hasShield: true });
    p.body.facing = 1;
    const evs = steps(p, 60 * 40, down);
    expect(evs.filter((e) => e.blocked).length).toBeGreaterThanOrEqual(3);
    expect(evs.filter((e) => e.boss === "miss1").length).toBeGreaterThanOrEqual(3);
  });

  test("a jump pressed while the shield is up is not lost: let go of down within a tenth of a second, and he jumps", () => {
    const p = shielded(FLOOR(), 10 * TILE);
    steps(p, 10, down);
    stepPlay(p, { ...down, jumpHeld: true, jumpPressed: true });
    expect(p.body.onGround).toBe(true);
    for (let i = 0; i < 3; i++) stepPlay(p, { ...down, jumpHeld: true });
    stepPlay(p, { ...idle, jumpHeld: true });
    expect(p.body.onGround).toBe(false);
    // Too long after, it is gone.
    const q = shielded(FLOOR(), 10 * TILE);
    steps(q, 10, down);
    stepPlay(q, { ...down, jumpHeld: true, jumpPressed: true });
    for (let i = 0; i < 12; i++) stepPlay(q, { ...down, jumpHeld: true });
    stepPlay(q, { ...idle, jumpHeld: true });
    expect(q.body.onGround).toBe(true);
  });

  test("a jumper leaping up beside him is not held: it comes from below", () => {
    const def = level([".".repeat(30), ".".repeat(30), ".".repeat(30), ".".repeat(30), "S" + ".".repeat(29), "###########~~###############", "###########~~###############"], { enemies: [{ kind: "jumper", look: "salmon", c: 11, r: 6, rise: 40, period: 200 }] });
    const p = newPlay(def, { start: { x: 11 * TILE, bottom: 5 * TILE }, shield: SHIELD_RULES, hasShield: true });
    expect(steps(p, 400, down).some((e) => e.hurt)).toBe(true);
  });

  test("the reduced-motion drawing: it is drawn up exactly when it protects, with no steps between; otherwise it rises over the six", () => {
    for (let r = 0; r <= RAISE; r++) {
      expect(shieldDrawn(r, true)).toBe(r >= RAISE ? 1 : 0);
      expect(shieldDrawn(r, false)).toBeCloseTo(r / RAISE);
    }
  });

  test("given where the level puts it: touched, he has it from then on", () => {
    const def = level([".".repeat(20), ".".repeat(20), ".".repeat(20), "S.....y" + ".".repeat(13), "#".repeat(20)]);
    const p = newPlay(def, { shield: SHIELD_RULES });
    expect(p.shield!.has).toBe(false);
    const ev = steps(p, 120, right);
    expect(ev.filter((e) => e.gift).length).toBe(1);
    expect(p.shield!.has).toBe(true);
    // Having it already, it is not there to take again.
    expect(newPlay(def, { shield: SHIELD_RULES, hasShield: true }).giftAt).toBe(-1);
  });
});

describe("the shield, a stance the snappy body can leave (order 92, ADR 0074)", () => {
  const FLOOR = level([".".repeat(40), ".".repeat(40), ".".repeat(40), ".".repeat(40), ".".repeat(40), "S" + ".".repeat(39), "#".repeat(40), "#".repeat(40)]);
  const down: PlayIntent = { ...idle, shield: true };
  const body = (feel: Feel, pole = true) => {
    const p = newPlay(FLOOR, { start: { x: 10 * TILE, bottom: 6 * TILE }, shield: SHIELD_RULES, hasShield: true, pole, feel });
    steps(p, 3);
    return p;
  };
  const OLD = without(SNAPPY, ["leave", "swing"]);

  test("holding down alone raises it as before: six steps to up, and up while down is held", () => {
    for (const feel of [CLASSIC, SNAPPY]) {
      const p = body(feel);
      for (let i = 1; i <= RAISE; i++) {
        stepPlay(p, down);
        expect(p.shield!.raise).toBe(i);
      }
      steps(p, 30, down);
      expect(shieldUp(p.shield!)).toBe(true);
    }
  });

  test("a jump pressed while it comes up or is up, down held: the snappy body drops it and jumps in that step", () => {
    for (const at of [2, 10]) {
      const p = body(SNAPPY);
      steps(p, at - 1, down);
      expect(p.shield!.raise).toBeGreaterThan(0);
      const ev = stepPlay(p, { ...down, jumpHeld: true, jumpPressed: true });
      expect(ev.step.jumped).toBe(true);
      expect(p.body.onGround).toBe(false);
      expect(p.shield!.raise).toBe(0);
      // Down still held as he lands: it comes up again, as ever.
      let landed = false;
      for (let i = 0; i < 80 && !landed; i++) landed = (stepPlay(p, { ...down, jumpHeld: i < 10 }), p.body.onGround);
      stepPlay(p, down);
      expect(p.shield!.raise).toBeGreaterThan(0);
    }
  });

  test("the classic body, and the snappy one with `leave` off, hold the jump off while down is held, as before", () => {
    for (const feel of [CLASSIC, OLD]) {
      const p = body(feel);
      steps(p, 9, down);
      const ev = stepPlay(p, { ...down, jumpHeld: true, jumpPressed: true });
      expect(ev.step.jumped).toBe(false);
      steps(p, 20, { ...down, jumpHeld: true });
      expect(p.body.onGround).toBe(true);
      expect(shieldUp(p.shield!)).toBe(true);
    }
  });

  test("a dash pressed while it is up: the snappy body drops it and dashes, if the pole is his", () => {
    const p = body(SNAPPY);
    steps(p, 10, down);
    const ev = stepPlay(p, { ...down, dash: true });
    expect(ev.dash).toBe(true);
    expect(p.shield!.raise).toBe(0);
    // No pole: the dash cannot go, and the shield holds.
    const q = body(SNAPPY, false);
    steps(q, 10, down);
    expect(stepPlay(q, { ...down, dash: true }).dash).toBeFalsy();
    expect(shieldUp(q.shield!)).toBe(true);
    // The classic body: held off, as before.
    const c = body(CLASSIC);
    steps(c, 10, down);
    expect(stepPlay(c, { ...down, dash: true }).dash).toBeFalsy();
    expect(shieldUp(c.shield!)).toBe(true);
  });

  test("a turn while it is up: round in 3 steps with the snappy body, 6 with the classic body or with `swing` off", () => {
    const turned = (feel: Feel) => {
      const p = body(feel);
      steps(p, 10, down);
      let n = 0;
      do (stepPlay(p, { ...down, left: true }), n++);
      while (!(shieldUp(p.shield!) && p.shield!.facing === -1) && n < 20);
      expect(p.body.x).toBe(10 * TILE - PLAYER.w / 2);
      return n;
    };
    expect(turned(SNAPPY)).toBe(3);
    expect(turned(CLASSIC)).toBe(RAISE);
    expect(turned(OLD)).toBe(RAISE);
  });

  test("it stops what it stops from the step it is up, and not before: a turn's swing is not up", () => {
    const p = body(SNAPPY);
    steps(p, 10, down);
    stepPlay(p, { ...down, left: true });
    expect(shieldUp(p.shield!)).toBe(false);
    stepPlay(p, { ...down, left: true });
    expect(shieldUp(p.shield!)).toBe(false);
    stepPlay(p, { ...down, left: true });
    expect(shieldUp(p.shield!)).toBe(true);
  });
});

describe("statues (Vigelandsparken): they move only while his back is turned", () => {
  // A floor at row 6, a statue at column 14 that may walk six tiles either way, a wall at column 22.
  const map = [
    "..............................",
    "..............................",
    "..............................",
    "..............................",
    "..............................",
    "......................#.......",
    "##############################",
    "##############################"
  ];
  const def: EnemyDef = { kind: "spiky", look: "statue", c: 14, r: 5, range: 6, speed: 0.5, w: 10, h: 16, small: true };
  const PARK = level(map, { enemies: [def], rules: STATUE_RULES });
  const at = (x: number) => newPlay(PARK, { start: { x, bottom: 6 * TILE } });
  const face = (p: Play, dir: 1 | -1) => stepPlay(p, dir > 0 ? right : left);

  test("facing it, it stays where it is, stone, and touching it does no harm", () => {
    const p = at(10 * TILE);
    face(p, 1);
    const x = p.enemies[0].x;
    const ev = steps(p, 200);
    expect(p.enemies[0].x).toBe(x);
    expect(p.enemies[0].calm).toBe(true);
    expect(ev.some((e) => e.hurt)).toBe(false);
  });

  test("with his back to it, it walks toward him, and its touch costs a heart", () => {
    const p = at(10 * TILE);
    face(p, -1);
    const x0 = p.enemies[0].x;
    const ev = steps(p, 400);
    expect(p.enemies[0].x).toBeLessThan(x0 - 40);
    expect(ev.some((e) => e.hurt)).toBe(true);
  });

  test("turning to face it stops it at once: looking is his facing, nothing more", () => {
    const p = at(6 * TILE);
    face(p, -1);
    steps(p, 60);
    face(p, 1);
    const x = p.enemies[0].x;
    steps(p, 60);
    expect(p.enemies[0].x).toBe(x);
  });

  test("it goes no further than its walk, and not through a wall", () => {
    const p = at(2 * TILE);
    face(p, -1);
    steps(p, 600, idle);
    expect(p.enemies[0].x).toBeGreaterThanOrEqual(14 * TILE + TILE / 2 - 6 * TILE - 1);
    const q = at(27 * TILE);
    face(q, 1);
    steps(q, 600, idle);
    expect(q.enemies[0].x + 5).toBeLessThanOrEqual(22 * TILE);
  });

  test("stone, it is in his way, and its head holds him: landing on it from above, he stands there", () => {
    const p = at(10 * TILE);
    steps(p, 120, right);
    expect(cx(p) + PLAYER.w / 2).toBeLessThanOrEqual(p.enemies[0].x - 5 + 0.01);
    const q = newPlay(PARK, { start: { x: 14 * TILE + 8, bottom: 6 * TILE - 40 } });
    q.body.onGround = false;
    const ev = steps(q, 60);
    expect(feet(q)).toBe(6 * TILE - 16);
    expect(q.body.onGround).toBe(true);
    expect(ev.some((e) => e.hurt)).toBe(false);
    // Standing on its head, whichever way he faces, it stays stone.
    steps(q, 30, (i) => (i % 10 === 0 ? left : i % 10 === 5 ? right : idle));
    expect(feet(q)).toBe(6 * TILE - 16);
  });

  test("the reach search takes a statue as a step anywhere along its walk", () => {
    const spans = everywhere(PARK).filter((c) => c.y === 6 * TILE - 16);
    expect(spans.length).toBe(1);
    expect(spans[0].x).toBeLessThanOrEqual(8 * TILE + 8 - 5);
    expect(spans[0].x + spans[0].w).toBeGreaterThanOrEqual(20 * TILE + 8 + 5);
  });
});

describe("swans (Østensjøvannet): they mind their water", () => {
  // A floor at row 6 at the water's height, a swan at column 15 whose stretch is six tiles either way.
  const map = [
    "..............................",
    "..............................",
    "..............................",
    "..............................",
    "..............................",
    "..............................",
    "##############################",
    "##############################"
  ];
  const def: EnemyDef = { kind: "spiky", look: "swan", c: 15, r: 5, range: 6, w: 16, h: 12 };
  const LAKE = level(map, { enemies: [def], rules: SWAN_RULES });
  const at = (x: number) => newPlay(LAKE, { start: { x, bottom: 6 * TILE } });

  test("in its stretch it lets him be for three seconds, tells him for the fourth (neck down, still), and then comes; its touch hurts", () => {
    const p = at(12 * TILE);
    const swan = p.enemies[0];
    let hurtAt = -1;
    for (let i = 0; i < 600 && hurtAt < 0; i++) {
      const ev = stepPlay(p, idle);
      if (i < SWAN.tell - 2) expect(swan.calm && !swanTelling(swan)).toBe(true);
      if (i >= SWAN.tell && i < SWAN.come - 2) expect(swan.calm && swanTelling(swan)).toBe(true);
      if (ev.hurt) hurtAt = i;
    }
    expect(hurtAt).toBeGreaterThan(SWAN.come - 1);
    expect(swan.calm).toBe(false);
  });

  test("leaving its stretch calms it at once, and it forgets how long he lingered", () => {
    const p = at(12 * TILE);
    steps(p, SWAN.come + 10);
    expect(p.enemies[0].calm).toBe(false);
    p.body.x = 25 * TILE;
    steps(p, 2);
    expect(p.enemies[0].calm).toBe(true);
    expect(p.enemies[0].n).toBe(0);
  });

  test("calm, it cannot be touched: walking through its water does no harm", () => {
    const p = at(8 * TILE);
    const ev = steps(p, 100, right);
    expect(ev.some((e) => e.hurt)).toBe(false);
    expect(cx(p)).toBeGreaterThan(14 * TILE);
  });
});

describe("the sea serpent (Gamlebyen)", () => {
  // A quay at row 10, forty tiles long; a bench at its left end; the serpent's three places along it; a
  // higher deck (row 8) at its right end, as the last longship's prow.
  const row = (ch: string) => ch.repeat(40);
  const quay = [row("."), row("."), row("."), row("."), row("."), row("."), row("."), row("."), ".".repeat(37) + "___", ".S.b" + ".".repeat(36), row("#"), row("#")];
  const DEF = { floor: 10 * TILE, x0: 2 * TILE, x1: 40 * TILE, points: [12 * TILE + 8, 20 * TILE + 8, 28 * TILE + 8] as [number, number, number], wakeAt: 7 * TILE };
  const QUAY = level(quay, { boss: serpentBoss(DEF) });
  const serpent = (p: Play) => p.boss!.state as Serpent;
  const at = (x: number, opts: { shield?: boolean; bottom?: number } = {}) => newPlay(QUAY, { start: { x, bottom: opts.bottom ?? 10 * TILE }, shield: SHIELD_RULES, hasShield: !!opts.shield });
  /** Steps until an event, playing `intent`; the events on the way. */
  const until = (p: Play, name: string, intent: PlayIntent | ((p: Play) => PlayIntent) = idle, max = 2000) => {
    const names: (string | null)[] = [];
    for (let i = 0; i < max; i++) {
      const ev = stepPlay(p, typeof intent === "function" ? intent(p) : intent);
      names.push(ev.boss);
      if (ev.boss === name) break;
    }
    return names;
  };
  /** With the shield up, facing the serpent's neck. */
  const shielded = (p: Play): PlayIntent => {
    const toward = neckX(serpent(p)) > cx(p) ? 1 : -1;
    return { ...idle, shield: true, left: toward < 0 && p.body.facing > 0, right: toward > 0 && p.body.facing < 0 };
  };
  /** Wakes it from where he stands (it wakes as he comes past its mark): he is put there, and then back. */
  const woken = (p: Play) => {
    const was = { x: cx(p), bottom: feet(p) };
    placeBody(p.body, DEF.wakeAt + 8, 10 * TILE);
    stepPlay(p, idle);
    placeBody(p.body, was.x, was.bottom);
    return p;
  };

  test("asleep until he comes onto its quay; a ring of foam a second and a half before it rises, then its tell before it spits", () => {
    const p = at(3 * TILE);
    steps(p, 200);
    expect(serpent(p).phase).toBe("asleep");
    const q = at(8 * TILE);
    const names = until(q, "spit");
    expect(names[0]).toBe("wake");
    const windup = names.indexOf("windup");
    expect(windup).toBeGreaterThanOrEqual(SERPENT_STEPS.ring + SERPENT_STEPS.rise - 1);
    expect(names.length - 1 - windup).toBeGreaterThanOrEqual(60);
  });

  test("its ball costs a heart without the shield, and with his back to it, and the hint says which; with the shield up facing it, it goes back and dazes it", () => {
    const p = at(14 * TILE);
    p.body.facing = 1;
    const said = until(p, "miss", idle, 1000);
    expect(p.hurt).toBe(true);
    expect(said.at(-1)).toBe("miss");
    // His back to it, the shield up: still hit, and told to face it.
    const q = at(14 * TILE, { shield: true });
    q.body.facing = -1;
    const back = until(q, "missTurn", { ...idle, shield: true }, 1000);
    expect(q.hurt).toBe(true);
    expect(back.at(-1)).toBe("missTurn");
    // Facing it, the shield up: it goes back and dazes it.
    const r = at(14 * TILE, { shield: true });
    r.body.facing = 1;
    const names = until(r, "dazed", shielded, 1000);
    expect(names.at(-1)).toBe("dazed");
    expect(r.hurt).toBe(false);
    expect(serpent(r).phase).toBe("dazed");
  });

  test("dazed, its head lies on the quay for four seconds and its body does not hurt; a stomp on the head is a hit", () => {
    const p = at(14 * TILE, { shield: true });
    p.body.facing = 1;
    until(p, "dazed", shielded, 1000);
    const s = serpent(p);
    const h = headBox(s);
    expect(h.y + h.h).toBe(DEF.floor);
    // Standing against it does no harm.
    placeBody(p.body, h.x + h.w / 2, DEF.floor);
    p.safeUntil = 0;
    steps(p, 30);
    expect(p.hurt).toBe(false);
    // Down on it from above: a hit.
    placeBody(p.body, h.x + h.w / 2, h.y - 20);
    p.body.onGround = false;
    const names = until(p, "hit", idle, 60);
    expect(names.at(-1)).toBe("hit");
    expect(s.hits).toBe(1);
    // Left alone, two seconds into the daze it says to jump on its head (while it still lies there), and after four it lifts it.
    const q = at(14 * TILE, { shield: true });
    q.body.facing = 1;
    until(q, "dazed", shielded, 1000);
    const left = until(q, "missHead", idle, SERPENT_STEPS.daze + 5);
    expect(left.length).toBe(SERPENT_STEPS.dazeHint);
    expect(serpent(q).phase).toBe("dazed");
    steps(q, SERPENT_STEPS.daze - SERPENT_STEPS.dazeHint);
    expect(serpent(q).phase).toBe("lash");
  });

  test("after each hit its tell is a quarter shorter, never under a second; three hits, and it sinks for good; the rune only once the dawn has come and the rune has risen", () => {
    const p = at(14 * TILE);
    const s = serpent(p);
    const tells: number[] = [];
    for (let k = 0; k < 3; k++) {
      s.hits = k;
      tells.push(tellSteps(s));
    }
    expect(tells).toEqual([90, 75, 60]);
    expect(Math.min(...tells)).toBeGreaterThanOrEqual(60);
    for (let k = 0; k < 3; k++) {
      Object.assign(s, { phase: "dazed", since: p.t, hits: k, at: 1, tail: null });
      const h = headBox(s);
      placeBody(p.body, h.x + h.w / 2, h.y - 20);
      p.body.onGround = false;
      p.safeUntil = p.t + 9999;
      until(p, "hit", idle, 60);
      if (k < 2) Object.assign(s, { phase: "dazed", since: p.t });
    }
    steps(p, SERPENT_STEPS.reel + 2);
    expect(s.hits).toBe(3);
    expect(s.phase).toBe("beaten");
    expect(runeFree(p)).toBe(false);
    steps(p, SERPENT_STEPS.dawn + SERPENT_STEPS.rune - 4);
    expect(runeFree(p)).toBe(false);
    steps(p, 6);
    expect(runeFree(p)).toBe(true);
  });

  test("after its first hit it rises twice in a round: the first ball sent back it ducks, and comes up elsewhere with a ring and a full tell; the second dazes it", () => {
    const p = at(14 * TILE, { shield: true });
    p.body.facing = 1;
    serpent(p).hits = 1;
    const names = until(p, "dazed", shielded, 2000);
    expect(names.at(-1)).toBe("dazed");
    const duck = names.indexOf("duck");
    expect(duck).toBeGreaterThan(0);
    const first = names.indexOf("spit");
    const second = names.lastIndexOf("spit");
    expect(second).toBeGreaterThan(duck);
    // A ring of at least a second and the round's own tell between the duck and the second ball.
    const windup = names.lastIndexOf("windup");
    expect(windup - duck).toBeGreaterThanOrEqual(SERPENT_STEPS.duck + SERPENT_STEPS.ring2 + SERPENT_STEPS.rise - 1);
    expect(second - windup).toBeGreaterThanOrEqual(tellSteps(serpent(p)) - 1);
    expect(first).toBeLessThan(duck);
  });

  test("after a round its tail lashes along the quay towards him, its fin breaking the water a second before; it hurts from below, so the shield does not stop it, a jump clears it, and a hit by it says so", () => {
    // A round whose ball goes past him (he jumps it): it lashes its tail.
    const p = at(26 * TILE, { shield: true });
    woken(p);
    Object.assign(serpent(p), { phase: "spit", since: p.t, at: 0, dir: 1, ball: { x: 40 * TILE + 4, y: DEF.floor - 7, vx: 2, back: false } });
    steps(p, 3);
    const s = serpent(p);
    expect(s.phase).toBe("lash");
    expect(s.tail).not.toBeNull();
    expect(tailBox(s, p.t)).toBeNull();
    steps(p, SERPENT_STEPS.tailWarn - 1);
    expect(tailBox(s, p.t)).toBeNull();
    steps(p, 1);
    expect(tailBox(s, p.t)).not.toBeNull();
    // Shield up, it still hurts; and when it has gone it says to jump it.
    const said: (string | null)[] = [];
    for (let i = 0; i < 600 && serpent(p).tail; i++) said.push(stepPlay(p, { ...idle, shield: true, left: p.body.facing > 0 }).boss);
    expect(p.hurt).toBe(true);
    expect(said).toContain("missTail");
    // Jumping as it comes, it passes under him.
    const q = at(26 * TILE);
    woken(q);
    Object.assign(serpent(q), { phase: "spit", since: q.t, at: 0, dir: 1, ball: { x: 40 * TILE + 4, y: DEF.floor - 7, vx: 2, back: false } });
    steps(q, 3);
    for (let i = 0; i < 600 && serpent(q).tail; i++) {
      const t = tailBox(serpent(q), q.t);
      const near = t && Math.abs(t.x + t.w / 2 - cx(q)) < 26 && q.body.onGround;
      stepPlay(q, { ...idle, jumpHeld: true, jumpPressed: !!near });
    }
    expect(q.hurt).toBe(false);
  });

  test("after its second hit its tail follows each ball along the quay", () => {
    const p = at(14 * TILE, { shield: true });
    p.body.facing = 1;
    serpent(p).hits = 2;
    until(p, "spit", shielded, 1000);
    expect(serpent(p).tail).not.toBeNull();
    expect(serpent(p).tail!.dir).toBe(-1);
  });

  test("hints: said only when true; ten seconds of nothing says the round's again, unless he has done it since", () => {
    const p = at(14 * TILE);
    p.body.facing = 1;
    const names = until(p, "miss", idle, 1200);
    expect(names.at(-1)).toBe("miss");
    // Out of reach of everything, ten seconds on: it says it again.
    p.safeUntil = p.t + 99999;
    const again = until(p, "miss", idle, SERPENT_STEPS.stale + 400);
    expect(again.at(-1)).toBe("miss");
    // Once he has sent a ball back, "raise the shield" is never said to him again for nothing.
    const q = at(14 * TILE, { shield: true });
    q.body.facing = 1;
    until(q, "miss", idle, 1200);
    until(q, "dazed", shielded, 2000);
    expect(serpent(q).hint).toBeNull();
  });

  test("its ball flies at the height he stands at: on a higher deck the shield sends it back too", () => {
    const p = at(38 * TILE + 8, { shield: true, bottom: 8 * TILE });
    woken(p);
    p.body.facing = -1;
    const names = until(p, "dazed", shielded, 1500);
    expect(names.at(-1)).toBe("dazed");
    expect(p.hurt).toBe(false);
    // Without the shield it reaches him there.
    const q = at(38 * TILE + 8, { bottom: 8 * TILE });
    woken(q);
    q.body.facing = -1;
    until(q, "miss", idle, 1500);
    expect(q.hurt).toBe(true);
  });

  test("it never comes up within four tiles of him: walking up to its ring, it moves once to another place, with a fresh ring", () => {
    const p = at(8 * TILE);
    stepPlay(p, idle);
    const s = serpent(p);
    const first = neckX(s);
    // He walks right up to the ring as it shows.
    placeBody(p.body, first - 2 * TILE, 10 * TILE);
    const names = until(p, "windup", idle, 400);
    expect(names.at(-1)).toBe("windup");
    expect(Math.abs(neckX(s) - cx(p))).toBeGreaterThanOrEqual(NEAR);
    expect(neckX(s)).not.toBe(first);
  });

  test("Game over in its fight: on again from the bench before it, the serpent under the water with no hits; a lost life sends it under, its hits kept, and him no further back than the bench", () => {
    const p = newPlay(QUAY, { start: { x: 14 * TILE, bottom: 10 * TILE }, lives: 1 });
    const s = serpent(p);
    s.hits = 2;
    p.hearts = 1;
    let over = false;
    for (let i = 0; i < 2000 && !over; i++) over = stepPlay(p, idle).over;
    expect(over).toBe(true);
    expect(p.overAtBoss).toBe(true);
    againAtBoss(p);
    const again = serpent(p);
    expect([again.phase, again.hits]).toEqual(["asleep", 0]);
    expect([p.lives, p.hearts]).toEqual([LIVES, HEARTS]);
    const q = newPlay(QUAY, { start: { x: 14 * TILE, bottom: 10 * TILE }, lives: 2 });
    serpent(q).hits = 1;
    q.hearts = 1;
    let lost = false;
    for (let i = 0; i < 2000 && !lost; i++) lost = stepPlay(q, idle).lifeLost;
    expect(lost).toBe(true);
    expect([serpent(q).phase, serpent(q).hits]).toEqual(["asleep", 1]);
    // He never sat on the bench and no flag was raised: still he is put back at the bench, as a Game over would.
    expect(Math.abs(cx(q) - (3 * TILE + 8))).toBeLessThan(1);
  });

  test("off its quay it sinks and waits for him, its hits kept", () => {
    const p = at(14 * TILE);
    stepPlay(p, idle);
    serpent(p).hits = 1;
    expect(serpent(p).phase).toBe("ring");
    placeBody(p.body, 0.5 * TILE, 10 * TILE);
    stepPlay(p, idle);
    expect([serpent(p).phase, serpent(p).hits]).toEqual(["asleep", 1]);
  });

  test("up out of the water its neck stands in his way, too high to jump: walking at it he stops against it, unharmed", () => {
    expect(SERPENT.rear).toBeGreaterThanOrEqual(3 * PLAYER.h);
    const p = at(14 * TILE);
    until(p, "windup");
    const x = neckX(serpent(p));
    for (let i = 0; i < 60; i++) stepPlay(p, { ...idle, right: true });
    expect(p.body.x + PLAYER.w).toBeLessThanOrEqual(x - SERPENT.neck / 2 + 1);
    expect(p.hurt).toBe(false);
  });

  test("with reduced motion its ring of foam is drawn still", () => {
    const still = new Set(Array.from({ length: SERPENT_STEPS.ring }, (_, i) => ringRadius(i, true)));
    expect(still.size).toBe(1);
    const moving = new Set(Array.from({ length: SERPENT_STEPS.ring }, (_, i) => ringRadius(i, false)));
    expect(moving.size).toBeGreaterThan(1);
  });
});

// Order 106 (ADR 0088, #376, #377): help, the player's choice on the line map, off unless pressed. With it: five hearts, a lost life and
// a bench fill them to five, and a Game over away from a boss goes on from the last flag or bench (or the start), as ADR 0017's does at
// a boss, by the same path (`againAtBoss`). Without it nothing changes: three hearts, and a Game over away from a boss is the level again.
describe("help (order 106, ADR 0088)", () => {
  /** Walks right into the pit (past the flag) until the level is over or `n` steps have gone. */
  const toOver = (p: Play, n = 3000) => {
    let over = false;
    for (let i = 0; i < n && !over; i++) over = stepPlay(p, right).over;
    return over;
  };

  test("off unless given: three hearts, a Game over away from a boss is the level again, and a play steps as it did", () => {
    const plain = newPlay(PIT, { lives: 1 });
    const off = newPlay(PIT, { lives: 1, help: false });
    expect([plain.help, plain.hearts, fullHearts(plain)]).toEqual([false, HEARTS, HEARTS]);
    // The same keys, the same steps, the same state, step by step, to the Game over.
    for (let i = 0; i < 3000 && plain.run.state !== "over"; i++) {
      const a = stepPlay(plain, right);
      const b = stepPlay(off, right);
      expect(b).toEqual(a);
    }
    expect([plain.run.state, off.run.state]).toEqual(["over", "over"]);
    expect([goesOnFrom(plain), goesOnFrom(off)]).toEqual([null, null]);
    againAtBoss(plain);
    expect(plain.run.state).toBe("over");
  });

  test("with help a level starts with five hearts, and a lost life fills them to five", () => {
    const p = newPlay(PIT, { help: true });
    expect([p.hearts, fullHearts(p), HELP_HEARTS]).toEqual([5, 5, 5]);
    let lost = false;
    for (let i = 0; i < 3000 && !lost; i++) lost = stepPlay(p, right).lifeLost;
    expect(lost).toBe(true);
    expect([p.lives, p.hearts]).toEqual([LIVES - 1, HELP_HEARTS]);
  });

  test("with help a bench fills the hearts to five", () => {
    const p = newPlay(PIT, { start: { x: 18 * TILE, bottom: 6 * TILE }, help: true });
    p.hearts = 2;
    for (let i = 0; i < 200 && Math.abs(cx(p) - (20 * TILE + 8)) > 2; i++) stepPlay(p, cx(p) < 20 * TILE + 8 ? right : left);
    steps(p, 10);
    expect(stepPlay(p, { ...idle, sit: true }).bench).toBe(0);
    expect(p.hearts).toBe(HELP_HEARTS);
  });

  test("with help a Game over away from a boss goes on from the last flag: three lives, five hearts, the clock on, what he found kept", () => {
    const p = newPlay(PIT, { lives: 1, help: true });
    p.hearts = 1;
    expect(toOver(p)).toBe(true);
    expect([p.run.state, p.overAtBoss]).toEqual(["over", false]);
    expect(goesOnFrom(p)).toEqual(p.flags[0]);
    const ms = elapsedMs(p);
    p.found = 7;
    againAtBoss(p);
    expect(p.run.state).toBe("running");
    expect([p.lives, p.hearts, p.found]).toEqual([LIVES, HELP_HEARTS, 7]);
    expect(Math.abs(cx(p) - (10 * TILE + 8))).toBeLessThan(2);
    expect(p.checkpoints.reached).toBe(0);
    expect(p.t).toBeGreaterThan(SAFE_STEPS);
    expect(p.safeUntil).toBe(p.t + SAFE_STEPS);
    // The clock runs on from where it stood.
    steps(p, 30);
    expect(elapsedMs(p)).toBeGreaterThan(ms);
  });

  test("with help and no flag or bench reached, a Game over goes on from the level's start", () => {
    const p = newPlay(PIT, { lives: 1, help: true });
    p.hearts = 1;
    // No flag on the way: the pit is the first thing he meets.
    p.flags = [];
    expect(toOver(p)).toBe(true);
    expect(p.save).toBeNull();
    expect(goesOnFrom(p)).toEqual(p.start);
    againAtBoss(p);
    expect([p.run.state, p.lives, p.hearts]).toEqual(["running", LIVES, HELP_HEARTS]);
    expect(Math.abs(p.body.x - newPlay(PIT).body.x)).toBeLessThan(2);
  });

  test("with help a Game over in a boss's fight goes on from the bench before it, the troll asleep and whole again, as without", () => {
    const ARENA: TrollDef = { floor: 8 * TILE, x0: 10 * TILE, x1: 34 * TILE, x: 30 * TILE, wakeAt: 14 * TILE, dawn: [[18 * TILE, 22 * TILE], [22 * TILE, 26 * TILE], [26 * TILE, 30 * TILE]] };
    const row = (s: string) => s.padEnd(36, ".");
    const BENCHED = level([...Array.from({ length: 7 }, () => row("")), row("S.....b......................r"), "#".repeat(36)], { troll: ARENA });
    const p = newPlay(BENCHED, { start: { x: 16 * TILE, bottom: 8 * TILE }, lives: 1, help: true });
    p.troll!.hits = 2;
    p.hearts = 1;
    let over = false;
    for (let i = 0; i < 1500 && !over; i++) over = stepPlay(p, p.troll!.phase === "walk" ? right : idle).over;
    expect(over).toBe(true);
    expect(p.overAtBoss).toBe(true);
    expect(goesOnFrom(p)).toEqual(p.benches[0]);
    againAtBoss(p);
    expect([p.run.state, p.lives, p.hearts]).toEqual(["running", LIVES, HELP_HEARTS]);
    expect(Math.abs(cx(p) - (6 * TILE + 8))).toBeLessThan(2);
    expect([p.troll!.phase, p.troll!.hits]).toEqual(["asleep", 0]);
  });
});
