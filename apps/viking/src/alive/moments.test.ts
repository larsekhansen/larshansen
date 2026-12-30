import { describe, expect, test } from "bun:test";
import { PLAYER } from "@larshansen/pixelkit/config";
import { view } from "@larshansen/pixelkit/paint";
import { viewFor } from "@larshansen/pixelkit/stage";
import { EASE_MS, LOOK_AHEAD } from "@larshansen/pixelkit/camera";
import type { Action, Input } from "@larshansen/pixelkit/input";
import { placeBody } from "@larshansen/pixelkit/physics";
import { newPlay, stepPlay, type Events, type Play, type PlayIntent } from "../game/play";
import { SHIELD_RULES } from "../game/shield";
import { ORDER, loadLevel } from "../levels/index";
import type { LevelDef } from "../levels/types";
import { ALERT_PULSE, ALERT_STEPS, alertSize, createFeel, heldAlertAge } from "../render/feel";
import { padLayout, type Insets } from "../render/pad";
import { widest } from "../render/widest";
import { BEAT, ENTRANCE, OVER_DIM, STILL_BEAT, darkness, plateBox, poseOf, type Fall } from "./moments";
import { lost } from "../game/score/heard";
import { BAR_CAP, bossPlate } from "../render/lettering";
import { width as letterWidth } from "../render/letters";
import { DRAWN, LEAP, LEAP_MS, NARROW, ROOM, SETTLED, ZONE_MS, createZone, framedX, frameArena, lookUp, revealX, settleX, SHOWN } from "./arena";
import { EASY } from "./lead";
import { DOWN, HAIR, HIM_INK, MARGIN } from "./him";
import { leastAt } from "./closer";

// Order 83 (ADR 0065): the moments are the page's. These hold that the rules step as they did, step for step, with a life's beat and a
// boss's entrance held by the loop; that a press is never lost and cuts a moment short only once its first steps are over; that holding a
// direction through a hold moves him no further on the first step after than on any other; that reduced motion has the still beat; that
// the Game over card waits for the beat; that a boss is met once a visit; that its plate fits every phone in both languages; and that the
// camera frames the arena, easing, never jumping, with him always in view.

const IDLE: PlayIntent = { left: false, right: false, jumpHeld: false, jumpPressed: false };
const RIGHT: PlayIntent = { ...IDLE, right: true };
const optsFor = (def: LevelDef) => ({ pole: ORDER.indexOf(def.id) > ORDER.indexOf("holmenkollen"), shield: SHIELD_RULES, hasShield: def.rune > 10 });
const state = (p: Play) => JSON.stringify([p.t, p.body, p.hearts, p.lives, p.enemies.map((e) => [e.x, e.y, e.alive]), p.shots, p.troll, p.boss?.state, p.run]);

/** The kit's input without a window: keys held, presses kept until the game's step ends (`createInput`'s own rules). */
function createInput(): Input {
  const held: Record<Action, boolean> = { left: false, right: false, jump: false, up: false, down: false, enter: false, dash: false };
  const started = new Set<Action>();
  return {
    held,
    pressed: (a) => started.has(a),
    press: (a) => void started.add(a),
    hold: (a, down) => {
      if (down && !held[a]) started.add(a);
      held[a] = down;
    },
    endStep: () => started.clear(),
    clear: () => started.clear(),
    pollPad: () => undefined
  } as Input;
}

/**
 * The page's loop as main.ts has it (`tick`): held, a step goes by on the moment's clock (`wait`, the input as it is: nothing clears it);
 * else the game steps with what the input says, the answers round it, then the hold they ask for. The input's presses are cleared only
 * when the game steps (`stepEnd`), as on the page.
 */
function page(p: Play, def: LevelDef) {
  const feel = createFeel({ sfx: { voice: () => undefined } });
  const input = createInput();
  feel.reset(p);
  let stopped = 0;
  let steps = 0;
  const intent = (): PlayIntent => ({ left: input.held.left, right: input.held.right, jumpHeld: input.held.jump, jumpPressed: input.pressed("jump") });
  return {
    feel,
    input,
    get stopped() {
      return stopped;
    },
    /** One tick of the loop: the game's events if it stepped, null if it was held. */
    tick(): Events | null {
      if (stopped > 0) return void (stopped = feel.wait(stopped, input)), null;
      steps++;
      feel.before(p, steps);
      const ev = stepPlay(p, intent());
      feel.react(p, ev);
      feel.step(p, steps);
      input.endStep();
      stopped = feel.stop();
      if (def.music && p.boss && p.boss.state && (p.boss.state as { phase?: string }).phase !== "asleep") stopped = feel.unheld();
      return ev;
    }
  };
}

/** Langkaia's quay with one heart left, walking into the first enemy: a life is lost within a few hundred steps. */
async function quay(lives = 3) {
  // Its enemies as their kinds are (order 149: a pigeon flies up from who runs at it, and hits nobody).
  const quays = await loadLevel("langkaia");
  const def = { ...quays, enemies: quays.enemies?.map((e) => ({ ...e, answers: undefined })) };
  const p = newPlay(def, {});
  placeBody(p.body, 700, 256);
  p.hearts = 1;
  p.lives = lives;
  return { def, p };
}

describe("a lost life seen (order 83, G46)", () => {
  test(`the beat holds the game ${BEAT.steps} steps where he was hit; the rules step as without it, step for step; then the camera cuts to the flag`, async () => {
    const a = await quay();
    const plain = (await quay()).p;
    const pg = page(a.p, a.def);
    pg.input.hold("right", true);
    let lost = -1;
    let held = 0;
    let stepped = 0;
    for (let k = 0; k < 600 && held < BEAT.steps + 5; k++) {
      const ev = pg.tick();
      if (ev === null) {
        if (lost > 0) held++;
        continue;
      }
      stepped++;
      stepPlay(plain, RIGHT);
      expect(state(a.p)).toBe(state(plain));
      if (ev.lifeLost && lost < 0) {
        lost = stepped;
        const m = pg.feel.moments.moment;
        expect(m?.kind).toBe("fall");
        // Drawn where he was the step before (the rules have put him back at the flag already).
        expect(Math.abs((m as Fall).x - plain.body.x)).toBeGreaterThan(16);
      }
      if (lost > 0 && held > 0) break;
    }
    expect(lost).toBeGreaterThan(0);
    // The whole beat went by without a step of the game, then it stepped again.
    expect(held).toBe(BEAT.steps);
    expect(pg.feel.moments.moment).toBeNull();
  });

  test(`a press is never lost: before ${BEAT.least} steps it waits, after them it cuts the beat short, and it is there for his first step`, async () => {
    for (const at of [2, BEAT.least, BEAT.least + 7]) {
      const a = await quay();
      const pg = page(a.p, a.def);
      pg.input.hold("right", true);
      for (let k = 0; k < 600 && !pg.feel.moments.moment; k++) pg.tick();
      expect(pg.feel.moments.moment?.kind).toBe("fall");
      let held = 0;
      for (; held < at; held++) expect(pg.tick()).toBeNull();
      pg.input.press("jump");
      let more = 0;
      while (pg.tick() === null) more++;
      // Cut short at once once the first steps are over; else it waited for them, and no longer.
      expect(held + more).toBe(Math.max(at + 1, BEAT.least));
      // The step the game took after it had the jump pressed (it is cleared only when the game steps).
      expect(pg.input.pressed("jump")).toBe(false);
    }
    // And the press reached the rules: a beat cut short by a jump, and the next step jumps.
    const a = await quay();
    const pg = page(a.p, a.def);
    pg.input.hold("right", true);
    for (let k = 0; k < 600 && !pg.feel.moments.moment; k++) pg.tick();
    for (let k = 0; k < BEAT.least; k++) pg.tick();
    pg.input.press("jump");
    pg.input.hold("jump", true);
    while (pg.tick() === null);
    expect(a.p.body.vy).toBeLessThan(0);
  });

  test("order 115 (#266): a beat cut short goes to the flag under the beat's own dark, lifting as he plays; the press still ends the hold at once", async () => {
    const was = view.reduced;
    for (const reduced of [false, true]) {
      view.reduced = reduced;
      for (const past of [0, 4, -2]) {
        const a = await quay();
        const pg = page(a.p, a.def);
        pg.input.hold("right", true);
        for (let k = 0; k < 600 && !pg.feel.moments.moment; k++) pg.tick();
        const m = pg.feel.moments.moment as Fall;
        expect(m.kind).toBe("fall");
        const b = m.beat;
        expect(b).toBe(reduced ? STILL_BEAT : BEAT);
        // Held past its first steps (and, for the last, two steps past the cut: the lift already going), then a press.
        const extra = past < 0 ? b.cut - b.least - past : past;
        for (let k = 0; k < b.least + extra; k++) expect(pg.tick()).toBeNull();
        const before = pg.feel.moments.shade();
        const age = m.age;
        pg.input.press("jump");
        expect(pg.tick()).toBeNull();
        // The hold is over on the step of the press, as before order 115; the camera cuts to him at the flag (no frame is drawn here, so
        // a cut the beat had reached is still to be read too).
        expect(pg.stopped).toBe(0);
        expect(pg.feel.moments.moment).toBeNull();
        expect(pg.feel.moments.jumps()).toBe(true);
        // Under all the dark at the cut (or the lift's own dark, if it had begun), never the flag in the light at once.
        const shades = [pg.feel.moments.shade()];
        for (let k = 0; k < b.steps; k++) expect(pg.tick()).not.toBeNull(), shades.push(pg.feel.moments.shade());
        if (age + 1 < b.cut) expect(shades[0]).toBe(1);
        else expect(shades[0] > 0 && shades[0] <= before).toBe(true);
        // Lifting step by step, gone within the beat's own lift (its dark or less), and no darker than it was.
        const lift = shades.findIndex((v) => v === 0);
        expect(lift).toBeGreaterThan(0);
        expect(lift).toBeLessThanOrEqual(b.steps - b.cut);
        for (let k = 1; k <= lift; k++) expect(shades[k]).toBeLessThan(shades[k - 1]);
        expect(shades.slice(lift).every((v) => v === 0)).toBe(true);
      }
    }
    view.reduced = was;
  });

  test("holding a direction through a beat moves him on the first step after it just as far as on any other: no ledge is run off", async () => {
    const a = await quay();
    const plain = (await quay()).p;
    const pg = page(a.p, a.def);
    pg.input.hold("right", true);
    let after = false;
    const dxs: number[] = [];
    let last = a.p.body.x;
    for (let k = 0; k < 900; k++) {
      const ev = pg.tick();
      if (ev === null) {
        after = true;
        continue;
      }
      stepPlay(plain, RIGHT);
      expect(state(a.p)).toBe(state(plain));
      const dx = Math.abs(a.p.body.x - last);
      last = a.p.body.x;
      if (after && !ev.lifeLost) dxs.push(dx), (after = false);
    }
    expect(dxs.length).toBeGreaterThan(0);
    // The first step after a hold: at most a step's run (the body's top speed across), never a held run's worth.
    for (const dx of dxs) expect(dx).toBeLessThanOrEqual(3);
  });

  test(`with reduced motion: a still beat of ${STILL_BEAT.steps} steps, no flash, nothing thrown, a fade, the cut`, async () => {
    view.reduced = true;
    try {
      const a = await quay();
      const pg = page(a.p, a.def);
      pg.input.hold("right", true);
      for (let k = 0; k < 600 && !pg.feel.moments.moment; k++) pg.tick();
      const m = pg.feel.moments.moment as Fall;
      expect(m.beat).toBe(STILL_BEAT);
      const poses = [];
      let held = 0;
      while (pg.tick() === null) held++, poses.push(pg.feel.moments.moment ? poseOf(pg.feel.moments.moment as Fall) : null);
      expect(held).toBe(STILL_BEAT.steps);
      for (const q of poses.filter((q) => q !== null)) {
        expect(q!.flash).toBe(false);
        expect(q!.helmet).toBeNull();
        expect([q!.x, q!.y]).toEqual([m.x, m.y]);
      }
    } finally {
      view.reduced = false;
    }
    // The fade: dark coming, all dark at the cut, lifting; never a blink.
    const m = { kind: "fall", age: 0, beat: STILL_BEAT, x: 0, y: 0, ground: 16, facing: 1, dir: -1, back: 0, helmetBack: 0, fell: false, over: false, cut: false } as Fall;
    const dark = Array.from({ length: STILL_BEAT.steps + 1 }, (_, age) => darkness({ ...m, age }));
    expect(dark[STILL_BEAT.cut]).toBe(1);
    for (let k = 1; k <= STILL_BEAT.cut; k++) expect(dark[k]).toBeGreaterThanOrEqual(dark[k - 1]);
    for (let k = STILL_BEAT.cut + 1; k < dark.length; k++) expect(dark[k]).toBeLessThanOrEqual(dark[k - 1]);
  });

  test("the beat: the blow held, then thrown up and back, flat on his back on the ground where he was hit, his helmet beside him", () => {
    const m = { kind: "fall", age: 0, beat: BEAT, x: 100, y: 200, ground: 216, facing: 1, dir: -1, back: 12, helmetBack: 22, fell: false, over: false, cut: false } as Fall;
    const at = (age: number) => poseOf({ ...m, age });
    expect(at(0).flash).toBe(true);
    expect(at(BEAT.flash).flash).toBe(false);
    expect([at(BEAT.impact - 1).x, at(BEAT.impact - 1).y]).toEqual([100, 200]);
    // In the air between: above the line from where he was to where he lands.
    const mid = at(Math.round((BEAT.impact + BEAT.land) / 2));
    expect(mid.y).toBeLessThan(200);
    expect(mid.x).toBeLessThan(100);
    // Landed: the flat frame, its lowest row on the ground; the dust from that step.
    const flat = at(BEAT.land);
    expect(flat.frame).toBe(DOWN.flat);
    expect(flat.y + DOWN.flat.y1).toBe(216);
    expect(flat.dust).toBe(0);
    const h = at(BEAT.steps).helmet!;
    expect(h.y + 3).toBeCloseTo(216 - 0, 0);
    // Fell in: nothing of him, the dark only.
    expect(poseOf({ ...m, fell: true, age: 20 }).frame).toBeNull();
  });

  test("his frames lying down and knocked back are in his colours, inside the room kept round his box", () => {
    const colours = new Set([...Object.values(HIM_INK), ...Object.values(HAIR)]);
    for (const f of [DOWN.knocked, DOWN.flat, ...DOWN.helmet]) for (const c of f.ink) expect(colours.has(c), `${f.name} ${c}`).toBe(true);
    const k = DOWN.knocked;
    expect(k.x0 >= -MARGIN && k.y0 >= -MARGIN && k.x1 <= PLAYER.w + MARGIN && k.y1 <= PLAYER.h + MARGIN).toBe(true);
    // Lying, he is longer than tall.
    expect(DOWN.flat.x1 - DOWN.flat.x0).toBeGreaterThan(DOWN.flat.y1 - DOWN.flat.y0);
  });

  test("the last life: the Game over card waits for the beat, and he lies there under its dim", async () => {
    const a = await quay(1);
    const pg = page(a.p, a.def);
    pg.input.hold("right", true);
    let shown = 0;
    let over = false;
    for (let k = 0; k < 600 && !over; k++) {
      const ev = pg.tick();
      if (ev?.over) (over = true), pg.feel.after(() => shown++);
    }
    expect(over).toBe(true);
    // The hold asked after the step that ended it: the beat.
    let held = 0;
    while (pg.tick() === null) {
      held++;
      if (held < BEAT.steps) expect(shown).toBe(0);
    }
    expect(held).toBe(BEAT.steps);
    expect(shown).toBe(1);
    expect(pg.feel.moments.moment).toBeNull();
    // He lies there, flat, under the card's dim.
    expect(pg.feel.moments.pose()?.frame).toBe(DOWN.flat);
    expect(OVER_DIM).toBeLessThan(0.6);
  });

  test("a stepped page (the tests', the pictures') stages nothing: the hit's stop is as before, the Game over at once", async () => {
    const a = await quay(1);
    const feel = createFeel({ sfx: { voice: () => undefined } });
    feel.reset(a.p);
    let shown = 0;
    for (let s = 1; s < 600 && !shown; s++) {
      feel.before(a.p, s);
      const ev = stepPlay(a.p, RIGHT);
      feel.react(a.p, ev);
      if (ev.over) feel.after(() => shown++);
      expect(feel.moments.moment).toBeNull();
    }
    expect(shown).toBe(1);
  });
});

describe("a boss met (order 83, G57, G101)", () => {
  test(`the first waking in a visit holds the game ${ENTRANCE.steps} steps with its plate; it wakes again with neither`, async () => {
    for (const id of ["nordmarka", "nabolaget", "gamlebyen"]) {
      const def = await loadLevel(id);
      expect(def.plate, id).toBeDefined();
      expect(def.arena, id).toBeDefined();
      const p = newPlay(def, optsFor(def));
      const pg = page(p, def);
      pg.feel.arrival(def.id, "en", true);
      // A page whose loop holds the game (it asks after every step).
      pg.feel.stop();
      // Wake it as the rules would say it woke (the plate's words and the hold are the page's; the rules' step is not needed for them).
      const ev = { ...stepPlay(p, IDLE), ...(def.troll ? { troll: "wake" } : { boss: "wake" }) } as Events;
      pg.feel.react(p, ev);
      expect(pg.feel.stop(), id).toBe(ENTRANCE.steps);
      expect(pg.feel.moments.moment?.kind).toBe("entrance");
      expect(pg.feel.moments.quiet()).toBe(true);
      // Held: its own clock; a press in its first steps waits.
      const input = createInput();
      let left = ENTRANCE.steps;
      let n = 0;
      while (left > 0) (left = pg.feel.wait(left, input)), n++;
      expect(n).toBe(ENTRANCE.steps);
      expect(pg.feel.moments.moment).toBeNull();
      // Again (he lost a life and it woke again): no plate, no hold.
      pg.feel.react(p, ev);
      expect(pg.feel.stop()).toBe(0);
      // A new visit: met again. A press in its first steps waits for them, then cuts it short, and is kept.
      pg.feel.arrival(def.id, "en", true);
      pg.feel.react(p, ev);
      expect(pg.feel.stop()).toBe(ENTRANCE.steps);
      left = ENTRANCE.steps;
      n = 0;
      input.press("jump");
      while (left > 0) (left = pg.feel.wait(left, input)), n++;
      expect(n).toBe(ENTRANCE.least);
      expect(input.pressed("jump")).toBe(true);
    }
  });

  test(`order 115 (#266): the "!" over a boss goes by its entrance's own clock: it springs and swells while the boss is shown, stands through the hold, then stands its last steps in play`, () => {
    const held = Array.from({ length: ENTRANCE.steps }, (_, k) => alertSize(heldAlertAge(0, k), false));
    // Not its first frame for the whole hold (a stub two pixels tall): it springs up and swells twice while the camera shows the boss.
    expect(held[0]).toBeLessThan(0.5);
    expect(Math.max(...held.slice(0, ALERT_PULSE))).toBeGreaterThan(1.3);
    expect(ALERT_PULSE).toBeLessThanOrEqual(ENTRANCE.reveal);
    expect(held.slice(ALERT_PULSE).every((v) => v === 1)).toBe(true);
    // After the hold (or a press that cut it short) it stands full, its last steps, and is gone as any "!" is; it never swells again.
    for (let g = 1; g < ALERT_STEPS - ALERT_PULSE; g++) expect(alertSize(heldAlertAge(g, null), false)).toBe(1);
    expect(heldAlertAge(ALERT_STEPS - ALERT_PULSE, null)).toBe(ALERT_STEPS);
    // With reduced motion it stands still and full throughout.
    for (let k = 0; k < ENTRANCE.steps; k++) expect(alertSize(heldAlertAge(0, k), true)).toBe(1);
  });

  test("the encore's Loki: nothing held while his band plays; a life lost there is the cut as it was, the Game over at once", async () => {
    const def = await loadLevel("encore");
    expect(def.plate).toBeUndefined();
    const p = newPlay(def, optsFor(def));
    const feel = createFeel({ sfx: { voice: () => undefined } });
    feel.reset(p);
    feel.stop();
    feel.before(p, 1);
    const ev = stepPlay(p, IDLE);
    feel.react(p, { ...ev, lifeLost: true, over: true });
    let shown = 0;
    feel.after(() => shown++);
    expect(feel.moments.moment?.kind).toBe("fall");
    feel.stop();
    // The loop refuses the hold while the band plays.
    expect(feel.unheld()).toBe(0);
    expect(feel.moments.moment).toBeNull();
    expect(shown).toBe(1);
  });

  const SIZES: [number, number][] = [[360, 640], [390, 844], [430, 932], [844, 390], [932, 430], [667, 375]];
  const NOTCHES: Insets[] = [
    { top: 0, right: 0, bottom: 0, left: 0 },
    { top: 47, right: 0, bottom: 34, left: 0 },
    { top: 0, right: 47, bottom: 21, left: 47 },
    { top: 0, right: 47, bottom: 21, left: 0 }
  ];

  test("its plate, in both languages, fits every phone: between the notches, under the bar, off the pad, its name large", async () => {
    const wrong: string[] = [];
    let laid = 0;
    for (const id of ["nordmarka", "nabolaget", "gamlebyen"]) {
      const def = await loadLevel(id);
      const plate = def.plate!;
      for (const lang of ["en", "nb"] as const) {
        const words = { name: plate.name[lang], line: plate.line[lang] };
        for (const [w, h] of SIZES)
          for (const safe of NOTCHES) {
            if ((safe.top > 0) !== h > w && (safe.top > 0 || safe.left > 0 || safe.right > 0)) continue;
            const v = viewFor(w, h, 3, leastAt(def, w, h, 3));
            const px = Math.max(11, Math.round(4.3 * (v.k / 3)));
            const bar = safe.top + (h > w ? 85 : 39);
            const pad = Object.values(padLayout(w, h, safe));
            const measure = (t: string, size: number) => widest(t, size);
            const b = plateBox(words, w, bar, safe, px, measure);
            laid++;
            const where = `${id} ${lang} ${w}x${h} ${JSON.stringify(safe)}`;
            if (b.x < safe.left || b.x + b.w > w - safe.right) wrong.push(`${where}: under a notch`);
            if (b.y < bar) wrong.push(`${where}: under the bar`);
            for (const r of pad) if (b.x < r.x + r.w && r.x < b.x + b.w && b.y < r.y + r.h && r.y < b.y + b.h) wrong.push(`${where}: over the pad`);
            if (measure(words.name, b.namePx) > b.w || measure(words.line, b.linePx) > b.w) wrong.push(`${where}: words wider than the plate`);
            if (b.namePx < 1.6 * px) wrong.push(`${where}: the name ${b.namePx} px, not large`);
            if (b.h > (h - bar) / 3) wrong.push(`${where}: ${Math.round(b.h)} px tall, more than a third of the view`);
          }
      }
    }
    expect(wrong).toEqual([]);
    expect(laid).toBeGreaterThan(50);
  });

  test("its plate in the game's own letters (order 91) fits every phone at every ratio the same way, its name a step larger than its line", async () => {
    const wrong: string[] = [];
    let laid = 0;
    for (const id of ["nordmarka", "nabolaget", "gamlebyen"]) {
      const def = await loadLevel(id);
      const plate = def.plate!;
      for (const lang of ["en", "nb"] as const) {
        const words = { name: plate.name[lang], line: plate.line[lang] };
        for (const [w, h] of SIZES)
          for (const dpr of [2, 2.625, 3])
            for (const safe of NOTCHES) {
              if ((safe.top > 0) !== h > w && (safe.top > 0 || safe.left > 0 || safe.right > 0)) continue;
              const v = viewFor(w, h, dpr, leastAt(def, w, h, dpr));
              const px = Math.max(11, Math.round(4.3 * (v.k / dpr)));
              const bar = safe.top + (h > w ? 85 : 39);
              const pad = Object.values(padLayout(w, h, safe));
              const b = bossPlate(words, w, bar, safe, px, dpr);
              laid++;
              const where = `${id} ${lang} ${w}x${h}@${dpr} ${JSON.stringify(safe)}`;
              if (b.x < safe.left || b.x + b.w > w - safe.right) wrong.push(`${where}: under a notch`);
              if (b.y < bar) wrong.push(`${where}: under the bar`);
              for (const r of pad) if (b.x < r.x + r.w && r.x < b.x + b.w && b.y < r.y + r.h && r.y < b.y + b.h) wrong.push(`${where}: over the pad`);
              if (letterWidth(words.name) * b.nc > b.wd || letterWidth(words.line) * b.c > b.wd) wrong.push(`${where}: words wider than the plate`);
              if (b.nc < 1.4 * b.c) wrong.push(`${where}: the name at ${b.nc}, its line at ${b.c}, not a step larger`);
              if ((7 * b.c) / dpr < BAR_CAP - 0.01) wrong.push(`${where}: its line smaller than the bar's numbers`);
              if (b.h > (h - bar) / 3) wrong.push(`${where}: ${Math.round(b.h)} px tall, more than a third of the view`);
            }
      }
    }
    expect(wrong).toEqual([]);
    expect(laid).toBeGreaterThan(150);
  });
});

describe("a boss's arena framed (order 83, G25)", () => {
  const a = { x0: 3200, x1: 3600, from: 3072 };

  test("the whole arena where it fits; else him and the boss; else toward the boss with him in view, never out of it", () => {
    // On its side, 423 wide: the troll's 400.
    expect(framedX(a, 3250, { x: 3500, w: 30 }, 423)).toBe(3400);
    // Upright, 294 wide: him and the troll both, with their room.
    const x = framedX(a, 3300, { x: 3450, w: 30 }, 294);
    expect(3300 - ROOM.him).toBeGreaterThanOrEqual(x - 147);
    expect(3480 + ROOM.boss).toBeLessThanOrEqual(x + 147);
    // Too far apart: he stays in view with his room, the view toward the boss.
    for (const hx of [3100, 3200, 3300]) {
      const m = framedX(a, hx, { x: 3590, w: 30 }, 294);
      expect(hx - ROOM.him).toBeGreaterThanOrEqual(m - 147 - 1e-9);
      expect(hx + ROOM.him).toBeLessThanOrEqual(m + 147 + 1e-9);
    }
  });

  test("held at its entrance, the boss is shown where it and he do not fit one view, then the camera comes back to him", async () => {
    const def = await loadLevel("nordmarka");
    const p = newPlay(def, optsFor(def));
    p.troll!.phase = "waking";
    placeBody(p.body, def.troll!.wakeAt, p.body.y);
    const box = def.trollRules!.box(p.troll!);
    const at = (reveal: boolean) => {
      const focus = { x: p.body.x + PLAYER.w / 2, y: p.body.y, facing: 1 };
      frameArena(createZone(), p, focus, 294, 1000 / 60, true, reveal);
      return focus.x;
    };
    // Upright the troll's boulder is off the framed view; shown, all of it is in view.
    expect(box.x + box.w).toBeGreaterThan(at(false) + 147);
    const shown = at(true);
    expect(shown).toBe(revealX(p.body.x + PLAYER.w / 2, box, 294));
    expect(box.x - SHOWN).toBeGreaterThanOrEqual(shown - 147);
    expect(box.x + box.w + SHOWN).toBeLessThanOrEqual(shown + 147);
    const side = createZone();
    const f1 = { x: p.body.x + PLAYER.w / 2, y: p.body.y, facing: 1 };
    const f2 = { ...f1 };
    frameArena(side, p, f1, 423, 1000 / 60, true, false);
    frameArena(createZone(), p, f2, 423, 1000 / 60, true, true);
    // On its side its body is in the framed view already: it is not shown as upright, and he stays in view. Since order 115 (#266) the
    // view moves a few pixels while held, so its drawing (2 px wider than its body) is inside with room: in the fight's framing its body
    // was 4 px in, its drawing 2, at the view's edge through its plate.
    expect(box.x + box.w + DRAWN).toBeGreaterThan(f1.x + 211.5);
    expect(box.x + box.w + DRAWN).toBeLessThanOrEqual(f2.x + 211.5 + 1e-9);
    expect(f2.x - f1.x).toBeGreaterThan(0);
    expect(f2.x - f1.x).toBeLessThanOrEqual(DRAWN);
    expect(p.body.x + PLAYER.w / 2 - (f2.x - 211.5)).toBeGreaterThanOrEqual(NARROW.him);
  });

  test("order 115 (#266): after the boss is shown, the camera is back on him and still before the hold ends; the hold no longer", async () => {
    const def = await loadLevel("nordmarka");
    const p = newPlay(def, optsFor(def));
    p.troll!.phase = "waking";
    placeBody(p.body, def.troll!.wakeAt, p.body.y);
    const vw = 294;
    const dt = 1000 / 60;
    const k = 1 - Math.exp(-dt / EASE_MS);
    const framed = (() => {
      const f = { x: p.body.x + PLAYER.w / 2, y: p.body.y, facing: 1 };
      frameArena(createZone(), p, f, vw, dt, true, false);
      return f.x;
    })();
    // The held second as the page draws it, a frame a step: the kit's camera easing after the focus (its middle), with and without order 115.
    const run = (settle: boolean) => {
      const z = createZone();
      let cam = NaN;
      let back: number | null = null;
      const cams: number[] = [];
      for (let held = 0; held < ENTRANCE.steps; held++) {
        const f = { x: p.body.x + PLAYER.w / 2, y: p.body.y, facing: 1 };
        frameArena(z, p, f, vw, dt, held === 0, held < ENTRANCE.reveal);
        if (settle && held >= ENTRANCE.reveal) f.x = settleX((back ??= cam), f.x, cam, held, ENTRANCE.reveal, ENTRANCE.steps, dt);
        cam = held === 0 ? framed : cam + (f.x - cam) * k;
        cams.push(cam);
      }
      return cams;
    };
    const before = run(false);
    const now = run(true);
    // Shown: both the same while the boss is shown, the camera well off his framing.
    expect(now.slice(0, ENTRANCE.reveal)).toEqual(before.slice(0, ENTRANCE.reveal));
    expect(Math.abs(now[ENTRANCE.reveal] - framed)).toBeGreaterThan(40);
    // Before: still easing when the hold ended (a few pixels off). Now: on it, and still, for the last steps of the hold.
    expect(Math.abs(before[ENTRANCE.steps - 1] - framed)).toBeGreaterThan(1);
    for (let h = ENTRANCE.steps - SETTLED; h < ENTRANCE.steps; h++) expect(Math.abs(now[h] - framed)).toBeLessThan(0.01);
    // It comes back no faster in any frame than a frame of the way there (the camera's own ease at the boss's showing): no jump.
    const most = (c: number[], a: number, b: number) => Math.max(...c.slice(a + 1, b).map((v, i) => Math.abs(v - c[a + i])));
    expect(most(now, ENTRANCE.reveal, ENTRANCE.steps)).toBeLessThanOrEqual(most(before, 0, ENTRANCE.reveal) + 0.01);
  });

  test("order 95: on its side the boss is kept clear of the pad's columns before him; he never leaves his room, where the camera will be", () => {
    // The plough's street on an iPhone on its side (423 across; the pad's columns 76 and 90): him on the left, the plough near the right.
    const st = { x0: 2848, x1: 3300, from: 2656 };
    const pad = { left: 76, right: 90 };
    const box = { x: 3090, w: 83 };
    const x = framedX(st, 2900, box, 423, pad);
    // Its body and blade clear of the right column, him in his room on the left.
    expect(box.x + box.w + pad.right).toBeLessThanOrEqual(x + 211.5 + 1e-9);
    expect(2900 - ROOM.him).toBeGreaterThanOrEqual(x - 211.5 - 1e-9);
    // Without the pad's room for the boss it stood under the buttons (order 84's framing put the pair's middle there).
    expect(box.x + box.w + pad.right).toBeGreaterThan((Math.min(2900 - ROOM.him, box.x - ROOM.boss) + Math.max(2900 + ROOM.him, box.x + box.w + ROOM.boss)) / 2 + 211.5);
    // Too far apart for both: he keeps his room. Running at 2 px a step, the camera trails him by its ease: the aim is moved by as
    // much, so where the camera will be he is still in his room (#275's walk found him 4 px out of the view).
    const lag = -2 * (130 / (1000 / 60));
    const m = framedX(st, 2800, { x: 3200, w: 83 }, 217, undefined, lag);
    expect(m - lag - 108.5).toBeLessThanOrEqual(2800 - NARROW.him + 1e-9);
    // As he walks, the framing moves smoothly with him: never a jump, at most twice as far as he goes (where his room grows or shrinks).
    let was = framedX(st, 2700, box, 217);
    for (let hx = 2700.5; hx < 3000; hx += 0.5) {
      const now = framedX(st, hx, box, 217);
      expect(Math.abs(now - was)).toBeLessThanOrEqual(1 + 1e-9);
      was = now;
    }
    // Where the boss cannot be wholly in view with him, he is given room up to the lead's easy room, not held at the side.
    const far = framedX(st, 2700, { x: 3200, w: 83 }, 217);
    expect(far - 108.5).toBeCloseTo(2700 - EASY, 6);
  });

  test("order 95 (#149): at Frognerseteren on a phone on its side the camera looks up so the dragon heads stand clear of the bar; upright it need not", async () => {
    const def = await loadLevel("korketrekkeren");
    const a = def.above!;
    // Him on the ground at the hut (his middle at y 185), the iPhone's view on its side (196 tall, the bar 19.5 rows) and the Pixel's.
    for (const [vh, bar] of [[196, 19.5], [218, 20.5]]) {
      const up = lookUp(a, 72, 185, vh, bar);
      expect(185 - vh / 2 - up).toBeLessThanOrEqual(a.y - bar - 2 + 1e-9);
      expect(up).toBeLessThanOrEqual(vh / 4);
    }
    // Upright the heads are far under the bar already.
    expect(lookUp(a, 72, 185, 508, 51)).toBe(0);
    // Past the hut it eases out over four tiles, never a jump: no step of his along it moves it more than a pixel.
    let was = lookUp(a, a.x1 - 16, 185, 196, 19.5);
    for (let x = a.x1 - 15; x < a.x1 + 80; x++) {
      const now = lookUp(a, x, 185, 196, 19.5);
      expect(Math.abs(now - was)).toBeLessThan(1);
      was = now;
    }
    expect(was).toBe(0);
    // On a level that asks none, nothing.
    expect(lookUp(undefined, 72, 185, 196, 19.5)).toBe(0);
  });

  test(`order 95: a boss that jumps (the serpent up at another place) is framed after it over ${LEAP_MS} ms, eased in and out, not at once`, async () => {
    const def = await loadLevel("gamlebyen");
    const p = newPlay(def, optsFor(def));
    const s = p.boss!.state as { phase: string; at: number };
    s.phase = "ring";
    s.at = 0;
    placeBody(p.body, def.arena!.x0 + 150, p.body.y);
    const z = createZone();
    const xs: number[] = [];
    for (let f = 0; f < 60; f++) {
      if (f === 20) s.at = 1;
      const focus = { x: p.body.x + PLAYER.w / 2, y: p.body.y, facing: 0 };
      frameArena(z, p, focus, 235, 1000 / 60, f === 0);
      xs.push(focus.x);
    }
    const jump = Math.abs(xs[59] - xs[19]);
    expect(jump).toBeGreaterThan(LEAP);
    // No frame moves the framing more than a quarter of the jump, and its speed changes by at most a sixth of it in a frame (at once,
    // it was all of it).
    for (let k = 20; k < 60; k++) expect(Math.abs(xs[k] - xs[k - 1])).toBeLessThanOrEqual(jump / 4);
    for (let k = 21; k < 60; k++) expect(Math.abs(xs[k] - 2 * xs[k - 1] + xs[k - 2])).toBeLessThanOrEqual(jump / 6);
    // And it is all there by the end of the ease.
    expect(Math.abs(xs[20 + Math.ceil(LEAP_MS / (1000 / 60))] - xs[59])).toBeLessThan(0.5);
  });

  test(`it eases in and out over a few tenths of a second (${ZONE_MS} ms), a frame never moving the view more than an ease would`, async () => {
    const def = await loadLevel("nordmarka");
    const p = newPlay(def, optsFor(def));
    p.troll!.phase = "walk";
    placeBody(p.body, def.arena!.from + 40, p.body.y);
    const z = createZone();
    const xs: number[] = [];
    for (let f = 0; f < 60; f++) {
      const focus = { x: p.body.x + PLAYER.w / 2, y: p.body.y, facing: 1 };
      frameArena(z, p, focus, 294, 1000 / 60, false);
      xs.push(focus.x);
    }
    const his = p.body.x + PLAYER.w / 2 + LOOK_AHEAD;
    const to = xs[xs.length - 1];
    expect(Math.abs(xs[0] - his)).toBeLessThan(Math.abs(to - his) * 0.15);
    // Two thirds of the way in under 0.3 s, and no frame a jump.
    const third = xs.findIndex((x) => Math.abs(x - his) >= Math.abs(to - his) * 0.66);
    expect(third).toBeLessThanOrEqual(18);
    for (let k = 1; k < xs.length; k++) expect(Math.abs(xs[k] - xs[k - 1])).toBeLessThanOrEqual(Math.abs(to - his) * 0.15);
    // A snap (a level's start, a stepped picture) is there at once.
    const s = createZone();
    const focus = { x: p.body.x + PLAYER.w / 2, y: p.body.y, facing: 1 };
    frameArena(s, p, focus, 294, 1000 / 60, true);
    expect(Math.abs(focus.x - to)).toBeLessThan(0.5);
  });
});

describe("order 121: a moment and the pad, a lost life and the score", () => {
  test("#391 item 1: a game pad's button cuts a boss's entrance and a lost life's beat short, as a key does (read through its poll)", async () => {
    const def = await loadLevel("nordmarka");
    const p = newPlay(def, optsFor(def));
    const pg = page(p, def);
    pg.feel.arrival(def.id, "en", true);
    pg.feel.stop();
    pg.feel.react(p, { ...stepPlay(p, IDLE), troll: "wake" } as Events);
    expect(pg.feel.stop()).toBe(ENTRANCE.steps);
    // A pad's A arrives only when the pad is read: the first held step's poll presses it.
    const input = createInput();
    let polls = 0;
    input.pollPad = () => void (polls++ === 0 && input.press("jump"));
    let left = ENTRANCE.steps;
    let n = 0;
    while (left > 0) (left = pg.feel.wait(left, input)), n++;
    expect(n).toBe(ENTRANCE.least);
    expect(polls).toBe(n);
    // A lost life's beat: the same.
    const a = await quay();
    const pb = page(a.p, a.def);
    pb.input.hold("right", true);
    for (let k = 0; k < 600 && !pb.feel.moments.moment; k++) pb.tick();
    expect(pb.feel.moments.moment?.kind).toBe("fall");
    let pressed = 0;
    pb.input.pollPad = () => void (pressed++ === 0 && pb.input.press("jump"));
    let held = 0;
    while (pb.tick() === null) held++;
    expect(held).toBe(BEAT.least);
  });

  test("item 1: the beat's dark, or a beat cut short, tells the score at once (its fall comes no later)", async () => {
    for (const cut of [false, true]) {
      const a = await quay();
      const pg = page(a.p, a.def);
      pg.input.hold("right", true);
      for (let k = 0; k < 600 && !pg.feel.moments.moment; k++) pg.tick();
      lost.dark = false;
      let held = 0;
      // Cut short by a press once it may be, or left to its own dark.
      if (cut) for (; held < BEAT.least - 1; held++) pg.tick();
      if (cut) pg.input.press("jump");
      while (!lost.dark && pg.tick() === null) held++;
      expect(lost.dark).toBe(true);
      expect(held).toBe(cut ? BEAT.least : BEAT.dark + 1);
      // Never before the screen shows it: not dark the step before.
      if (!cut) expect(darkness({ ...(pg.feel.moments.moment as Fall), age: BEAT.dark })).toBe(0);
    }
    lost.dark = false;
  });
});
