import { describe, expect, test } from "bun:test";
import { REST_WORDS } from "../alive/rests";
import { readFileSync } from "node:fs";
import type { Action } from "@larshansen/pixelkit/input";
import { strings } from "../game/i18n";
import { SHIELD_WORDS } from "../game/shield";
import { CATCH, DEAD, DEEP, HOLD, LETTERS, PAD_WORDS, SLACK, TRAIL, createThumbs, faceCells, noteFor, noteTurn, padLayout, whole, wireThumbs, wordCells, wordFit, type Control, type Insets, type Rect } from "./pad";

// The touch pad in the hand (order 21, ADR 0043): buttons that fit thumbs, and that answer them.

/** The phones of the order, upright and on their side, with no insets and with a notch and a home bar. */
const SCREENS: [number, number][] = [
  [360, 640],
  [390, 844],
  [430, 932],
  [844, 390],
  [932, 430]
];
const NONE: Insets = { top: 0, right: 0, bottom: 0, left: 0 };
/** An iPhone's safe areas: upright a notch above and a home bar below; on its side the notch at a side. */
const notched = (w: number, h: number): Insets => (h > w ? { top: 47, right: 0, bottom: 34, left: 0 } : { top: 0, right: 47, bottom: 21, left: 47 });

function gap(a: Rect, b: Rect): number {
  const dx = Math.max(b.x - (a.x + a.w), a.x - (b.x + b.w));
  const dy = Math.max(b.y - (a.y + a.h), a.y - (b.y + b.h));
  return dx >= 0 && dy >= 0 ? Math.hypot(dx, dy) : Math.max(dx, dy);
}

describe("buttons fit thumbs", () => {
  for (const [w, h] of SCREENS)
    for (const safe of [NONE, notched(w, h)])
      test(`${w} x ${h}, insets ${JSON.stringify(safe)}`, () => {
        const r = padLayout(w, h, safe);
        const all = Object.entries(r) as [Control, Rect][];
        for (const [c, b] of all) {
          // At least 56 x 56 CSS pixels.
          expect(Math.min(b.w, b.h), c).toBeGreaterThanOrEqual(56);
          // Inside the safe areas: nothing under the home bar or a notch.
          expect(b.x, c).toBeGreaterThanOrEqual(safe.left);
          expect(b.x + b.w, c).toBeLessThanOrEqual(w - safe.right);
          expect(b.y + b.h, c).toBeLessThanOrEqual(h - safe.bottom);
          // Below the bar (on its side one thin row, 40 px; upright at most two rows, 90 px).
          expect(b.y, c).toBeGreaterThanOrEqual(safe.top + (h > w ? 90 : 40));
        }
        // The way in and the shield share a slot (one of them is shown at a time); 8 px or more between any two others.
        expect(r.enter).toEqual(r.shield);
        for (let i = 0; i < all.length; i++)
          for (let j = i + 1; j < all.length; j++) if (all[i][0] !== "enter" || all[j][0] !== "shield") expect(gap(all[i][1], all[j][1]), `${all[i][0]} / ${all[j][0]}`).toBeGreaterThanOrEqual(8);
        // Jump is the biggest, and the lowest on the right; left and right are one pad, wider than tall.
        const area = (b: Rect) => b.w * b.h;
        for (const c of ["dash", "shield", "enter"] as const) expect(area(r.jump)).toBeGreaterThan(area(r[c]));
        // The right thumb jumps and dashes; the slot the way in and the shield share is over the move pad upright (the
        // left thumb walks, or does up and down where he cannot walk) and over the jump on its side.
        for (const c of ["dash", "jump"] as const) expect(r[c].x).toBeGreaterThan(w / 2);
        if (h > w) expect(r.shield.x + r.shield.w).toBeLessThanOrEqual(r.move.x + r.move.w);
        else expect(r.shield.x).toBeGreaterThan(w / 2);
        for (const c of ["dash", "shield"] as const) expect(r.jump.y + r.jump.h).toBeGreaterThan(r[c].y + r[c].h);
        expect(r.jump.x).toBeGreaterThan(w / 2);
        expect(r.move.x + r.move.w).toBeLessThan(w / 2);
        expect(r.move.w).toBeGreaterThanOrEqual(2 * 56 + 8);
      });
});

describe("the pad mirrored (order 97, #295)", () => {
  const oneSide = (w: number, h: number, side: "left" | "right"): Insets => ({ ...NONE, [side]: 47, bottom: h > w ? 34 : 21 });
  for (const [w, h] of SCREENS)
    test(`${w} x ${h}: each control turned over the safe width's middle, its size and its edge's distance kept; on its side a notch either side`, () => {
      // A notch at one side only on its side (upright a phone's notch is at its top).
      for (const safe of h > w ? [NONE, notched(w, h)] : [NONE, notched(w, h), oneSide(w, h, "left"), oneSide(w, h, "right")]) {
        // Unmirrored, as the pad has always stood: 8 px between any two (the case the mirror's rule must keep).
        const all0 = Object.entries(padLayout(w, h, safe)) as [Control, Rect][];
        for (let i = 0; i < all0.length; i++)
          for (let j = i + 1; j < all0.length; j++) if (all0[i][0] !== "enter" || all0[j][0] !== "shield") expect(gap(all0[i][1], all0[j][1])).toBeGreaterThanOrEqual(8);
        const r = padLayout(w, h, safe);
        const m = padLayout(w, h, safe, true);
        const what = `${w} x ${h} ${JSON.stringify(safe)}`;
        // On its side the slot (the way in, the shield) is not turned over with the jump: it stands over the move pad, at its outer edge,
        // as upright (order 102, ADR 0084, #347: over the jump, at the left, it was where he starts a level).
        const slot = (c: Control) => w > h && (c === "enter" || c === "shield");
        for (const c of ["enter", "shield"] as const)
          if (w > h) {
            expect({ x: m[c].x + m[c].w, y: m[c].y + m[c].h + 10, w: m[c].w, h: m[c].h }, `${what} ${c}`).toEqual({ x: m.move.x + m.move.w, y: m.move.y, w: r[c].w, h: r[c].h });
            expect(m[c].x + m[c].w / 2 > (safe.left + w - safe.right) / 2, `${what} ${c}`).toBe(true);
          }
        for (const c of (Object.keys(r) as Control[]).filter((c) => !slot(c))) {
          expect({ y: m[c].y, w: m[c].w, h: m[c].h }, `${what} ${c}`).toEqual({ y: r[c].y, w: r[c].w, h: r[c].h });
          // The distance to its own edge (the move pad's from the left, now from the right; Jump's from the right, now the left).
          expect(w - safe.right - (m[c].x + m[c].w), `${what} ${c}`).toBeCloseTo(r[c].x - safe.left, 6);
          expect(m[c].x, `${what} ${c}`).toBeGreaterThanOrEqual(safe.left);
          expect(m[c].x + m[c].w, `${what} ${c}`).toBeLessThanOrEqual(w - safe.right);
        }
        // Each on the other side of the safe width's middle from where it stands unmirrored.
        const mid = (safe.left + w - safe.right) / 2;
        for (const c of (Object.keys(r) as Control[]).filter((c) => !slot(c))) expect(m[c].x + m[c].w / 2 > mid, `${what} ${c}`).toBe(r[c].x + r[c].w / 2 < mid);
        // Dash stays on Jump's inner side (towards the middle), so the right thumb's slide (dash, then jump) is the left thumb's here.
        expect(m.dash.x).toBeGreaterThan(m.jump.x + m.jump.w);
        const all = Object.entries(m) as [Control, Rect][];
        for (let i = 0; i < all.length; i++)
          for (let j = i + 1; j < all.length; j++) if (all[i][0] !== "enter" || all[j][0] !== "shield") expect(gap(all[i][1], all[j][1]), `${what} ${all[i][0]} / ${all[j][0]}`).toBeGreaterThanOrEqual(8);
      }
    });

  test("the thumb's rules the same mirrored: a slide back of the trail and the band turns him from any drift, the slack and the catch where they were", () => {
    for (const [w, h] of SCREENS) {
      const m = padLayout(w, h, NONE, true).move;
      for (const side of ["left", "right"] as const)
        for (const drift of [0, 30, 60, SLACK - 1]) {
          const thumbs = createThumbs(() => ({ move: m }), () => undefined);
          const y = m.y + m.h / 2;
          const s = side === "right" ? 1 : -1;
          let x = m.x + m.w * (side === "right" ? 0.8 : 0.2);
          thumbs.down(1, x, y);
          const to = Math.min(w - 0.5, Math.max(0.5, side === "right" ? m.x + m.w - 0.5 + drift : m.x + 0.5 - drift));
          while ((to - x) * s > 0) thumbs.move(1, (x += s * Math.min(1, Math.abs(to - x))), y);
          // Past the screen's edge a thumb cannot go: on the right, mirrored, the pad's end is 16 px from it.
          if (Math.abs(to - x) < 1) expect(thumbs.held[side], `${w} x ${h} ${side} ${drift}`).toBe(true);
          let turn = -1;
          for (let k = 1; k < 300 && turn < 0; k++) if ((thumbs.move(1, x - s * k, y), thumbs.held[side === "right" ? "left" : "right"])) turn = k;
          expect(turn, `${w} x ${h} ${side} ${drift} px past`).toBe(TRAIL + DEAD + 1);
        }
      // The slack: a finger more than SLACK outside lets go; the catch takes one landing within CATCH of the pad.
      const thumbs = createThumbs(() => ({ move: m }), () => undefined);
      thumbs.down(1, m.x + m.w / 2, m.y + m.h / 2);
      thumbs.move(1, m.x - SLACK + 1, m.y + m.h / 2);
      expect(thumbs.held.left).toBe(true);
      thumbs.move(1, m.x - SLACK - 1, m.y + m.h / 2);
      expect(thumbs.held.left || thumbs.held.right).toBe(false);
      thumbs.down(2, m.x - CATCH + 1, m.y + m.h / 2);
      expect(thumbs.held.left).toBe(true);
    }
  });
});

/** A pad with every control (the shield in the slot it shares with the way in, unless `door`), its fingers wired to synthetic pointer events, and what it held. */
function rig(w = 390, h = 844, door = false) {
  const slots = padLayout(w, h, NONE);
  const log: [Action, boolean][] = [];
  const thumbs = createThumbs(() => {
    const { enter, shield, ...rest } = slots;
    return door ? { ...rest, enter } : { ...rest, shield };
  }, (a, on) => log.push([a, on]));
  const root = new EventTarget();
  const win = Object.assign(new EventTarget(), { innerWidth: w, innerHeight: h });
  const doc = Object.assign(new EventTarget(), { hidden: false });
  let changed = 0;
  wireThumbs(root, win, doc, thumbs, () => changed++);
  const fire = (type: string, id: number, at?: { x: number; y: number }) => {
    const e = Object.assign(new Event(type, { cancelable: true }), { pointerId: id, clientX: at?.x ?? 0, clientY: at?.y ?? 0 });
    root.dispatchEvent(e);
    return e;
  };
  const mid = (c: Control, fx = 0.5, fy = 0.5) => ({ x: slots[c].x + slots[c].w * fx, y: slots[c].y + slots[c].h * fy });
  return { slots, thumbs, log, root, win, doc, fire, mid, changes: () => changed };
}

describe("a button answers the thumb", () => {
  test("pressed in the same event, looks pressed, and the page is told at once", () => {
    const r = rig();
    const before = r.changes();
    const e = r.fire("pointerdown", 1, r.mid("jump"));
    expect(r.thumbs.held.jump).toBe(true);
    expect(r.thumbs.pressed("jump")).toBe("down");
    expect(r.changes()).toBeGreaterThan(before);
    // The browser does nothing else with it (no scroll, no zoom, no mouse events after).
    expect(e.defaultPrevented).toBe(true);
    r.fire("pointerup", 1, r.mid("jump"));
    expect(r.thumbs.held.jump).toBe(false);
    expect(r.log).toEqual([
      ["jump", true],
      ["jump", false]
    ]);
  });

  test("a thumb that rolls off a button keeps it within 32 px (order 87), lets go further off, and holds it again back on it", () => {
    const r = rig();
    const j = r.slots.jump;
    r.fire("pointerdown", 1, r.mid("jump"));
    r.fire("pointermove", 1, r.mid("jump", 0.9, 0.5));
    expect(r.thumbs.held.jump).toBe(true);
    // Up off its top edge (upright nothing is above the jump): kept to HOLD, so a jump is not cut by a thumb rolling at its top.
    for (const off of [1, 16, HOLD - 1]) {
      r.fire("pointermove", 1, { x: j.x + j.w / 2, y: j.y - off });
      expect(r.thumbs.held.jump, `${off} px over it`).toBe(true);
    }
    r.fire("pointermove", 1, { x: j.x + j.w / 2, y: j.y - HOLD - 1 });
    expect(r.thumbs.held.jump).toBe(false);
    // Once let go, near it is not enough: only on it again.
    r.fire("pointermove", 1, { x: j.x + j.w / 2, y: j.y - 8 });
    expect(r.thumbs.held.jump).toBe(false);
    r.fire("pointermove", 1, r.mid("jump"));
    expect(r.thumbs.held.jump).toBe(true);
    r.fire("pointerup", 1, r.mid("jump"));
    expect(r.thumbs.held.jump).toBe(false);
    // Pressed twice in all: going down, and coming back on it.
    expect(r.log.filter(([a, on]) => a === "jump" && on).length).toBe(2);
  });

  test("left and right are one pad he slides across without lifting; a landing in its middle stands", () => {
    const r = rig();
    r.fire("pointerdown", 1, r.mid("move", 0.25));
    expect(r.thumbs.held.left).toBe(true);
    expect(r.thumbs.pressed("move")).toBe("left");
    r.fire("pointermove", 1, r.mid("move", 0.75));
    expect(r.thumbs.held.left).toBe(false);
    expect(r.thumbs.held.right).toBe(true);
    expect(r.thumbs.pressed("move")).toBe("right");
    r.fire("pointermove", 1, r.mid("move", 0.1));
    expect(r.thumbs.held.left).toBe(true);
    expect(r.thumbs.held.right).toBe(false);
    // Back a little toward the way it came (order 97: the middle follows the thumb): he stands, and the pad shows a thumb resting.
    const x = r.mid("move", 0.1).x;
    r.fire("pointermove", 1, { x: x + TRAIL - DEAD + 1, y: r.mid("move").y });
    expect(r.thumbs.held.left || r.thumbs.held.right).toBe(false);
    expect(r.thumbs.pressed("move")).toBe("rest");
    r.fire("pointerup", 1);
    expect(r.thumbs.pressed("move")).toBe("");
    // A thumb that lands on the drawn middle stands.
    r.fire("pointerdown", 2, r.mid("move", 0.5));
    expect(r.thumbs.pressed("move")).toBe("rest");
  });

  test("a second finger never cancels the first", () => {
    const r = rig();
    r.fire("pointerdown", 1, r.mid("jump", 0.3));
    r.fire("pointerdown", 2, r.mid("jump", 0.7));
    r.fire("pointerup", 2, r.mid("jump", 0.7));
    expect(r.thumbs.held.jump).toBe(true);
    r.fire("pointercancel", 2);
    expect(r.thumbs.held.jump).toBe(true);
    r.fire("pointerup", 1, r.mid("jump", 0.3));
    expect(r.thumbs.held.jump).toBe(false);
    // Two fingers on the move pad's halves hold both; lifting one leaves the other's.
    r.fire("pointerdown", 3, r.mid("move", 0.2));
    r.fire("pointerdown", 4, r.mid("move", 0.8));
    expect(r.thumbs.held.left && r.thumbs.held.right).toBe(true);
    r.fire("pointerup", 3);
    expect(r.thumbs.held.left).toBe(false);
    expect(r.thumbs.held.right).toBe(true);
  });

  test("lifting one finger never lets go of the other's button", () => {
    const r = rig();
    r.fire("pointerdown", 1, r.mid("move", 0.8));
    r.fire("pointerdown", 2, r.mid("jump"));
    r.fire("pointerdown", 3, r.mid("shield"));
    r.fire("pointerup", 2, r.mid("jump"));
    expect(r.thumbs.held.right).toBe(true);
    expect(r.thumbs.held.down).toBe(true);
    expect(r.thumbs.held.jump).toBe(false);
    r.fire("lostpointercapture", 3);
    expect(r.thumbs.held.down).toBe(false);
    expect(r.thumbs.held.right).toBe(true);
  });

  test("the screen turning mid-press lets go of everything, and no key stays held", () => {
    for (const type of ["orientationchange", "resize"]) {
      const r = rig();
      r.fire("pointerdown", 1, r.mid("move", 0.2));
      r.fire("pointerdown", 2, r.mid("jump"));
      // Turned: on its side now.
      Object.assign(r.win, { innerWidth: 844, innerHeight: 390 });
      r.win.dispatchEvent(new Event(type));
      expect(Object.values(r.thumbs.held).some(Boolean)).toBe(false);
      // Its lifting, after, changes nothing; the next touch is a fresh press.
      r.fire("pointerup", 2, r.mid("jump"));
      expect(r.log.filter(([, on]) => on).length).toBe(2);
      r.fire("pointerdown", 5, r.mid("jump"));
      expect(r.thumbs.held.jump).toBe(true);
    }
  });

  test("a resize that does not turn the screen (a toolbar showing) lets go of nothing", () => {
    const r = rig();
    r.fire("pointerdown", 1, r.mid("jump"));
    Object.assign(r.win, { innerHeight: 790 });
    r.win.dispatchEvent(new Event("resize"));
    expect(r.thumbs.held.jump).toBe(true);
  });

  test("the page losing focus or being hidden lets go of everything", () => {
    const r = rig();
    r.fire("pointerdown", 1, r.mid("dash"));
    r.win.dispatchEvent(new Event("blur"));
    expect(r.thumbs.held.dash).toBe(false);
    r.fire("pointerdown", 2, r.mid("move", 0.9));
    r.doc.hidden = true;
    r.doc.dispatchEvent(new Event("visibilitychange"));
    expect(r.thumbs.held.right).toBe(false);
    r.doc.hidden = false;
    r.fire("pointerdown", 3, r.mid("shield"));
    r.win.dispatchEvent(new Event("pagehide"));
    expect(Object.values(r.thumbs.held).some(Boolean)).toBe(false);
  });

  test("a touch beside every control is not the pad's: it goes on to the game", () => {
    const r = rig();
    const e = r.fire("pointerdown", 1, { x: 195, y: 300 });
    expect(e.defaultPrevented).toBe(false);
    expect(Object.values(r.thumbs.held).some(Boolean)).toBe(false);
  });

  test("the slot above the jump is the way in at a door: it holds enter there, down elsewhere", () => {
    const at = rig(390, 844, true);
    at.fire("pointerdown", 1, at.mid("enter"));
    expect(at.thumbs.held.enter).toBe(true);
    expect(at.thumbs.held.down).toBe(false);
    const away = rig(390, 844, false);
    away.fire("pointerdown", 1, away.mid("shield"));
    expect(away.thumbs.held.down).toBe(true);
    expect(away.thumbs.held.enter).toBe(false);
  });

  test("a control taken away under a finger lets go of it", () => {
    let shown: Partial<Record<Control, Rect>> = padLayout(390, 844, NONE);
    const thumbs = createThumbs(() => shown, () => undefined);
    thumbs.down(1, shown.dash!.x + 10, shown.dash!.y + 10);
    expect(thumbs.held.dash).toBe(true);
    const { dash: _, ...rest } = shown;
    shown = rest;
    thumbs.refresh();
    expect(thumbs.held.dash).toBe(false);
  });
});

/** Whether he walks either way now. */
const walking = (r: ReturnType<typeof rig>) => (r.thumbs.held.left ? "left" : "") + (r.thumbs.held.right ? "right" : "");

describe("the move pad holds the thumb (order 87, G14)", () => {
  // The three phones upright and on their side: the rules are in CSS pixels, the same on each.
  const PHONES: [number, number][] = [
    [390, 844],
    [360, 800],
    [412, 915],
    [844, 390],
    [800, 360],
    [915, 412]
  ];
  for (const [w, h] of PHONES)
    test(`${w} x ${h}: a thumb that drifts 40, 80 and 120 px off the pad still walks him the way it was; ${SLACK + 1} off, he stops`, () => {
      for (const side of ["left", "right"] as const) {
        const r = rig(w, h);
        const m = r.slots.move;
        const start = r.mid("move", side === "left" ? 0.2 : 0.8);
        r.fire("pointerdown", 1, start);
        expect(walking(r)).toBe(side);
        // Up over the play (upright over the slot too, which it never presses), out past the pad's own end (left of it for the left
        // half, though a phone's screen may end first; right toward the screen's middle for the right half), both at once, and down
        // past the screen's foot: each drift, from where the thumb landed, keeps the way he walks (since order 97 a drift back the
        // other way turns him: each is its own finger here).
        for (const off of [40, 80, 120]) {
          const out = side === "left" ? m.x - off : m.x + m.w + off;
          for (const at of [
            { x: start.x, y: m.y - off },
            { x: out, y: start.y },
            { x: out, y: m.y - off },
            { x: start.x, y: m.y + m.h + off }
          ]) {
            r.fire("pointerdown", 2, start);
            for (let t = 0.25; t <= 1; t += 0.25) r.fire("pointermove", 2, { x: start.x + (at.x - start.x) * t, y: start.y + (at.y - start.y) * t });
            expect(walking(r), `${side}, ${off} px off at ${at.x}, ${at.y}`).toBe(side);
            expect(r.thumbs.held.down || r.thumbs.held.enter || r.thumbs.held.jump || r.thumbs.held.dash).toBe(false);
            r.fire("pointerup", 2);
          }
        }
        // Past the slack: he stops (a thumb gone up to the bar, or put down to rest far off).
        r.fire("pointermove", 1, { x: start.x, y: m.y - SLACK - 1 });
        expect(walking(r)).toBe("");
        // Back over the pad (within its catch), he walks again; lifting lets go.
        r.fire("pointermove", 1, { x: start.x, y: m.y - CATCH + 2 });
        expect(walking(r)).toBe(side);
        r.fire("pointerup", 1, start);
        expect(walking(r)).toBe("");
      }
    });

  /**
   * A thumb's path (order 97): down on the move pad at `at` (a share of its width), slid a px at a time `drift` px past the pad's end
   * the way it walks (or as far as the screen lets it), then back a px at a time: the px slid back when he stands and when he turns.
   */
  function slideBack(w: number, h: number, side: "left" | "right", drift: number, trail = TRAIL) {
    const slots = padLayout(w, h, NONE);
    const m = slots.move;
    const thumbs = createThumbs(() => ({ move: m }), () => undefined, trail);
    const y = m.y + m.h / 2;
    const s = side === "right" ? 1 : -1;
    let x = m.x + m.w * (side === "right" ? 0.8 : 0.2);
    thumbs.down(1, x, y);
    const to = Math.max(0.5, side === "right" ? m.x + m.w - 0.5 + drift : m.x + 0.5 - drift);
    while ((to - x) * s > 0) thumbs.move(1, (x += s * Math.min(1, Math.abs(to - x))), y);
    expect(thumbs.held[side], `${side} ${drift} px past`).toBe(true);
    const other = side === "right" ? "left" : "right";
    let stand = -1;
    for (let k = 1; k < 500; k++) {
      thumbs.move(1, x - s * k, y);
      if (stand < 0 && !thumbs.held[side]) stand = k;
      if (thumbs.held[other]) return { stand, turn: k };
    }
    return { stand, turn: -1 };
  }

  test(`the middle follows the thumb (order 97): from any drift a slide back of ${TRAIL + DEAD + 1} px turns him, of ${TRAIL - DEAD} stands him`, () => {
    for (const [w, h] of PHONES)
      for (const side of ["left", "right"] as const)
        for (const drift of [0, 30, 60, SLACK - 1]) expect(slideBack(w, h, side, drift), `${w} x ${h}, ${side}, ${drift} px past`).toEqual({ stand: TRAIL - DEAD, turn: TRAIL + DEAD + 1 });
    // Before order 97 (`?debug&thumb=0`): back across the pad's drawn middle, half the pad and the band past the drift (#297: 148 px
    // from 60 px past an upright pad's end).
    for (const [w, h] of [
      [390, 844],
      [844, 390]
    ]) {
      const half = padLayout(w, h, NONE).move.w / 2;
      for (const drift of [0, 30, 60, SLACK - 1]) expect(slideBack(w, h, "right", drift, Infinity).turn).toBe(Math.floor(drift + half + DEAD - 0.5) + 1);
    }
    expect(slideBack(390, 844, "right", 60, Infinity).turn).toBe(148);
  });

  test("a resting thumb never flickers between left and right: between a press of one and of the other it has moved more than the band", () => {
    // Thumbs that rest and tremble: from a landing anywhere on the pad, slid somewhere, then shaken back and forth by up to the band's
    // width (2 * DEAD) for 400 moves. Whatever it does, he walks one way or stands, never both ways by turns.
    let seed = 97;
    const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
    for (const [w, h] of PHONES)
      for (let trial = 0; trial < 40; trial++) {
        const r = rig(w, h);
        const m = r.slots.move;
        r.fire("pointerdown", 1, { x: m.x + m.w * rnd(), y: m.y + m.h * rnd() });
        const rest = { x: m.x - 40 + (m.w + 80) * rnd(), y: m.y - 60 + 100 * rnd() };
        r.fire("pointermove", 1, rest);
        const ways = new Set<string>();
        for (let k = 0; k < 400; k++) {
          r.fire("pointermove", 1, { x: rest.x + (rnd() - 0.5) * 2 * DEAD, y: rest.y + (rnd() - 0.5) * 2 * DEAD });
          if (walking(r)) ways.add(walking(r));
        }
        expect(ways.size, `${w} x ${h}, trial ${trial}`).toBeLessThanOrEqual(1);
      }
    // And on any path at all, a press of left and one of right are more than 2 * DEAD apart along it.
    for (let trial = 0; trial < 200; trial++) {
      const r = rig();
      const m = r.slots.move;
      let x = m.x + m.w * rnd();
      r.fire("pointerdown", 1, { x, y: m.y + 30 });
      let last = walking(r);
      let lastX = x;
      for (let k = 0; k < 300; k++) {
        x += (rnd() - 0.5) * 16;
        r.fire("pointermove", 1, { x, y: m.y + 30 });
        const now = walking(r);
        if (now && last && now !== last) expect(Math.abs(x - lastX)).toBeGreaterThan(2 * DEAD);
        if (now) (last = now), (lastX = x);
      }
    }
  });

  test(`the dead zone: within ${DEAD} px of the pad's middle a thumb holds nothing, landing or sliding; a step past it walks`, () => {
    for (const [w, h] of [
      [390, 844],
      [844, 390]
    ]) {
      const r = rig(w, h);
      const m = r.slots.move;
      const mid = m.x + m.w / 2;
      for (const dx of [-DEAD, -4, 0, 4, DEAD]) {
        const id = 10 + dx;
        r.fire("pointerdown", id, { x: mid + dx, y: m.y + m.h / 2 });
        expect(walking(r), `landed ${dx} from the middle`).toBe("");
        expect(r.thumbs.pressed("move")).toBe("rest");
        r.fire("pointermove", id, { x: mid + dx, y: m.y + 4 });
        expect(walking(r)).toBe("");
        r.fire("pointerup", id);
      }
      // Drifted up off the pad, still in the middle: still standing.
      r.fire("pointerdown", 1, { x: mid, y: m.y + m.h / 2 });
      r.fire("pointermove", 1, { x: mid + 3, y: m.y - 90 });
      expect(walking(r)).toBe("");
      r.fire("pointermove", 1, { x: mid - DEAD - 1, y: m.y - 90 });
      expect(walking(r)).toBe("left");
      r.fire("pointermove", 1, { x: mid + DEAD + 1, y: m.y - 90 });
      expect(walking(r)).toBe("right");
      // Nothing was ever pressed but the two ways the thumb went past the band.
      expect(r.log.filter(([, on]) => on).map(([a]) => a)).toEqual(["left", "right"]);
    }
  });

  test(`a thumb that lands within ${CATCH} px of the pad, on no control, takes it; further off it is the game's, and the slot keeps its own`, () => {
    for (const [w, h] of [
      [390, 844],
      [844, 390]
    ]) {
      const r = rig(w, h);
      const m = r.slots.move;
      // Just over the left half (upright the slot stands over most of it: there in the 10 px between), over the right half, and
      // beside the pad's end.
      const e = r.fire("pointerdown", 1, { x: m.x + 20, y: m.y - (h > w ? 5 : CATCH - 1) });
      expect(e.defaultPrevented).toBe(true);
      expect(walking(r)).toBe("left");
      r.fire("pointerup", 1);
      r.fire("pointerdown", 2, { x: m.x + m.w - 10, y: m.y - CATCH + 1 });
      expect(walking(r)).toBe("right");
      r.fire("pointerup", 2);
      r.fire("pointerdown", 2, { x: m.x + m.w + CATCH - 1, y: m.y + 10 });
      expect(walking(r)).toBe("right");
      r.fire("pointerup", 2);
      const far = r.fire("pointerdown", 3, { x: m.x + m.w - 10, y: m.y - CATCH - 1 });
      expect(far.defaultPrevented).toBe(false);
      expect(walking(r)).toBe("");
      // Upright the slot stands 10 px over the move pad, inside the catch: a thumb on it is the slot's.
      if (h > w) {
        r.fire("pointerdown", 4, { x: r.slots.shield.x + 10, y: r.slots.shield.y + r.slots.shield.h - 2 });
        expect(r.thumbs.held.down).toBe(true);
        expect(walking(r)).toBe("");
      }
    }
  });

  test("two thumbs stay apart: a drifted move thumb and a sliding right thumb, each let go by its own lifting", () => {
    const r = rig();
    const m = r.slots.move;
    r.fire("pointerdown", 1, r.mid("move", 0.2));
    r.fire("pointermove", 1, { x: m.x + 20, y: m.y - 100 });
    r.fire("pointerdown", 2, r.mid("dash"));
    r.fire("pointermove", 2, r.mid("jump"));
    expect(walking(r)).toBe("left");
    expect(r.thumbs.held.jump).toBe(true);
    r.fire("pointerup", 2, r.mid("jump"));
    expect(walking(r)).toBe("left");
    expect(r.thumbs.held.jump).toBe(false);
    // A second thumb on the move pad's other half: both held; the first lifted, the second's stays.
    r.fire("pointerdown", 3, r.mid("move", 0.9));
    expect(r.thumbs.pressed("move")).toBe("both");
    r.fire("pointerup", 1);
    expect(walking(r)).toBe("right");
  });

  test("every way a drifted thumb can be let go lets go of it: a lift wherever it lands, a cancel, lost capture, blur, hiding, a turn", () => {
    const drift = (r: ReturnType<typeof rig>) => {
      r.fire("pointerdown", 1, r.mid("move", 0.8));
      r.fire("pointermove", 1, { x: r.slots.move.x + r.slots.move.w + 50, y: r.slots.move.y - 100 });
      expect(walking(r)).toBe("right");
    };
    const ways: [string, (r: ReturnType<typeof rig>) => void][] = [
      ["pointerup on the pad", (r) => r.fire("pointerup", 1)],
      // Off the pad the lifting may land on the stage, not the pad: the window hears it.
      ["pointerup off the pad", (r) => r.win.dispatchEvent(Object.assign(new Event("pointerup"), { pointerId: 1 }))],
      ["pointercancel off the pad", (r) => r.win.dispatchEvent(Object.assign(new Event("pointercancel"), { pointerId: 1 }))],
      ["pointercancel", (r) => r.fire("pointercancel", 1)],
      ["lostpointercapture", (r) => r.fire("lostpointercapture", 1)],
      ["blur", (r) => r.win.dispatchEvent(new Event("blur"))],
      ["pagehide", (r) => r.win.dispatchEvent(new Event("pagehide"))],
      ["orientationchange", (r) => r.win.dispatchEvent(new Event("orientationchange"))],
      [
        "hidden",
        (r) => {
          r.doc.hidden = true;
          r.doc.dispatchEvent(new Event("visibilitychange"));
        }
      ],
      [
        "turned",
        (r) => {
          Object.assign(r.win, { innerWidth: 844, innerHeight: 390 });
          r.win.dispatchEvent(new Event("resize"));
        }
      ]
    ];
    for (const [name, go] of ways) {
      const r = rig();
      drift(r);
      go(r);
      expect(walking(r), name).toBe("");
      // And its moves after change nothing: the finger is forgotten.
      r.fire("pointermove", 1, r.mid("move", 0.2));
      expect(walking(r), name).toBe("");
    }
  });
});

describe("dash, then jump, on one thumb (order 87, G16)", () => {
  for (const [w, h] of [
    [390, 844],
    [844, 390],
    [360, 800],
    [915, 412]
  ])
    test(`${w} x ${h}: a slide from one to the other presses the other ${DEEP} px inside it, both ways, and lets go of the first`, () => {
      const r = rig(w, h);
      const d = r.slots.dash;
      const j = r.slots.jump;
      r.fire("pointerdown", 1, r.mid("dash"));
      expect(r.thumbs.held.dash).toBe(true);
      // Across the gap and onto the jump's edge: the dash still held (within its 32), the jump not yet.
      r.fire("pointermove", 1, { x: j.x + DEEP - 1, y: j.y + j.h / 2 });
      expect(r.thumbs.held.jump).toBe(false);
      r.fire("pointermove", 1, { x: j.x + DEEP, y: j.y + j.h / 2 });
      expect(r.thumbs.held.jump).toBe(true);
      expect(r.thumbs.held.dash).toBe(false);
      // Rolling about on the jump (and a little off it): the jump stays held, not pressed again.
      r.fire("pointermove", 1, { x: j.x + 4, y: j.y - 10 });
      r.fire("pointermove", 1, r.mid("jump"));
      expect(r.thumbs.held.jump).toBe(true);
      expect(r.log.filter(([a, on]) => a === "jump" && on).length).toBe(1);
      // And back: jump, then dash.
      r.fire("pointermove", 1, { x: d.x + d.w - DEEP - 1, y: d.y + d.h / 2 });
      expect(r.thumbs.held.dash).toBe(true);
      expect(r.thumbs.held.jump).toBe(false);
      r.fire("pointerup", 1);
      expect(Object.values(r.thumbs.held).some(Boolean)).toBe(false);
      // (The page is told of each change in one order, whatever happened first: left, right, jump, up, down, enter, dash.)
      expect(r.log).toEqual([
        ["dash", true],
        ["jump", true],
        ["dash", false],
        ["jump", false],
        ["dash", true],
        ["dash", false]
      ]);
    });

  test("a thumb that only grazes the other's edge on its way somewhere else presses nothing there", () => {
    for (const [w, h] of [
      [390, 844],
      [844, 390]
    ]) {
      const r = rig(w, h);
      const d = r.slots.dash;
      const j = r.slots.jump;
      // From the dash out over the jump's top-left corner and away up the screen, every 2 px: never DEEP inside the jump.
      r.fire("pointerdown", 1, r.mid("dash"));
      const from = r.mid("dash");
      const to = { x: j.x + DEEP + 10, y: j.y - 60 };
      // The line passes the jump's corner band (DEEP - 1 inside at most).
      for (let t = 0; t <= 1; t += 0.01) {
        const at = { x: from.x + (to.x - from.x) * t, y: from.y + (to.y - from.y) * t };
        r.fire("pointermove", 1, at);
        expect(r.thumbs.held.jump, `${at.x.toFixed(0)}, ${at.y.toFixed(0)}`).toBe(false);
      }
      r.fire("pointerup", 1);
      // Along the jump's top edge, inside it by less than DEEP: grazed, not pressed.
      r.fire("pointerdown", 2, r.mid("dash"));
      for (let x = d.x + d.w; x < j.x + j.w; x += 2) r.fire("pointermove", 2, { x, y: j.y + DEEP - 1 });
      expect(r.log.some(([a, on]) => a === "jump" && on)).toBe(false);
    }
  });

  test("a jump is cut by lifting, or by rolling more than 32 px off it; not by rolling off and onto the dash", () => {
    const r = rig();
    const j = r.slots.jump;
    r.fire("pointerdown", 1, r.mid("jump"));
    r.fire("pointermove", 1, { x: j.x + j.w / 2, y: j.y - HOLD + 2 });
    expect(r.thumbs.held.jump).toBe(true);
    r.fire("pointermove", 1, { x: j.x + j.w / 2, y: j.y - HOLD - 2 });
    expect(r.thumbs.held.jump).toBe(false);
    // Onto the dash, the jump is let go in the same event the dash is pressed (the dash's step stops the rise: no cut is felt).
    const s = rig();
    s.fire("pointerdown", 1, s.mid("jump"));
    s.fire("pointermove", 1, { x: s.slots.jump.x - 5, y: s.mid("dash").y });
    expect(s.thumbs.held.jump).toBe(true);
    s.fire("pointermove", 1, s.mid("dash"));
    expect(s.log.slice(-2)).toEqual([
      ["jump", false],
      ["dash", true]
    ]);
  });

  test("nothing else slides: the slot, and the move pad, are pressed only by a finger that goes down on them", () => {
    // On its side the slot is over the jump; a right thumb rolling up from the jump onto it keeps the jump and never raises the shield.
    for (const door of [false, true]) {
      const side = rig(844, 390, door);
      const slot = door ? side.slots.enter : side.slots.shield;
      side.fire("pointerdown", 1, side.mid("jump"));
      side.fire("pointermove", 1, { x: slot.x + slot.w / 2, y: slot.y + slot.h - 12 });
      expect(side.thumbs.held.jump).toBe(true);
      side.fire("pointermove", 1, { x: slot.x + slot.w / 2, y: slot.y + slot.h / 2 });
      expect(side.thumbs.held.down || side.thumbs.held.enter).toBe(false);
      side.fire("pointerup", 1);
      // From the dash onto it: nothing either.
      side.fire("pointerdown", 2, side.mid("dash"));
      side.fire("pointermove", 2, { x: slot.x + slot.w / 2, y: slot.y + slot.h / 2 });
      expect(side.thumbs.held.down || side.thumbs.held.enter).toBe(false);
    }
    // Upright the slot is over the move pad: a walking thumb drifting up over it walks on and never goes in at a door.
    const up = rig(390, 844, true);
    up.fire("pointerdown", 1, up.mid("move", 0.2));
    up.fire("pointermove", 1, up.mid("enter"));
    expect(up.thumbs.held.enter).toBe(false);
    expect(walking(up)).toBe("left");
    // And a thumb on the slot slid down onto the move pad does not walk.
    up.fire("pointerdown", 2, up.mid("enter"));
    expect(up.thumbs.held.enter).toBe(true);
    up.fire("pointermove", 2, up.mid("move", 0.9));
    expect(up.thumbs.held.right).toBe(false);
  });
});

describe("the help line on a touch screen", () => {
  const was = { pole: false, shield: false, riding: false };
  test("says only what changed, in the pad's words, never a key, in two lines at 360 wide", () => {
    for (const lang of ["nb", "en"] as const) {
      const notes = [noteFor(lang, was, { ...was, pole: true }), noteFor(lang, was, { ...was, shield: true }), noteFor(lang, was, { ...was, riding: true }), noteFor(lang, { ...was, riding: true }, was)];
      expect(notes.every(Boolean)).toBe(true);
      expect(noteFor(lang, was, was)).toBeNull();
      for (const n of notes) {
        expect(n!).not.toMatch(/arrow|space|shift|piltast|mellomrom|\bpil\b|↑|↓|\bR\b|\bX\b/i);
        // The line is at most 336 px wide at 360 (24 px of margin) with 28 px of padding: two lines of 308 px. At 14 px a
        // character of system-ui is under 7.5 px on average, so 64 characters is two lines with room to spare.
        expect(n!.length).toBeLessThanOrEqual(64);
      }
    }
    expect(Object.keys(PAD_WORDS.nb)).toEqual(Object.keys(PAD_WORDS.en));
  });
});

describe("the buttons are furniture", () => {
  // ADR 0039: none of the roles' colours. Since order 87 (ADR 0069) the pad is drawn in the bar's and the cards' hand (ADR 0067): its
  // rules use the board's night-blues, its ink and its cream (the bar's own, held off the roles there), and greys and white; nothing
  // else. Nothing on it moves by itself (reduced motion: no transition, no animation).
  const BOARD = ["#1d2030", "#3a3f58", "#0c0d14", "#14161f", "#2a2e43", "#fffcf6"];
  const css = readFileSync(new URL("../styles.css", import.meta.url), "utf8");
  const rules = [...css.matchAll(/([^{}]*\.pad[^{}]*)\{([^}]*)\}/g)];
  const hex = (h: string) => (h.length <= 4 ? [...h.slice(0, 3)].map((c) => parseInt(c + c, 16)) : [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)));
  test("the board's blues, its ink and its cream, greys and white only; no transition", () => {
    expect(rules.length).toBeGreaterThan(5);
    let board = 0;
    for (const [, sel, body] of rules) {
      for (const m of body.matchAll(/rgba?\(([^)]+)\)|#([0-9a-f]{3,8})\b/gi)) {
        const [r, g, b] = m[1] ? m[1].split(",").map(Number) : hex(m[2]);
        const grey = Math.max(r, g, b) - Math.min(r, g, b) <= 8;
        const ours = BOARD.some((h) => hex(h.slice(1)).every((v, i) => Math.abs(v - [r, g, b][i]) <= 2));
        if (ours && !grey) board++;
        expect(grey || ours, `${sel.trim()}: ${m[0]}`).toBe(true);
      }
      expect(body, sel).not.toMatch(/transition|animation/);
    }
    // The board's blue is there (a test that found none would hold nothing).
    expect(board).toBeGreaterThan(3);
  });
});

describe("the pad in the game's own hand (order 87, #284)", () => {
  const RATIOS = [1, 2, 2.625, 3];
  const PHONES: [number, number][] = [
    [390, 844],
    [360, 800],
    [412, 915],
    [844, 390],
    [800, 360],
    [915, 412],
    [360, 640],
    [667, 375]
  ];
  /** Each button's words, both languages: the jump's, the dash's, and the slot's four (Go in, Sit, Shield, Duck). */
  const WORDS: Record<"jump" | "dash" | "shield", string[]> = { jump: [], dash: [], shield: [] };
  for (const lang of ["nb", "en"] as const) {
    const t = strings(lang);
    WORDS.jump.push(t.jump);
    WORDS.dash.push(t.dash);
    WORDS.shield.push(t.enter, t.sitButton, REST_WORDS[lang].sitButton, SHIELD_WORDS[lang].shield, SHIELD_WORDS[lang].duck);
  }

  test("every word on the pad, in both languages, has its letters drawn in pixels", () => {
    expect(WORDS.shield).toContain("Sett deg");
    for (const ws of Object.values(WORDS)) for (const w of ws) for (const ch of w.toUpperCase()) expect(LETTERS[ch], `${w}: ${ch}`).toBeDefined();
  });

  test("each fits its button on every phone at every pixel ratio, three CSS px a cell where it can, in whole device pixels", () => {
    const sizes = new Map<string, number>();
    for (const [w, h] of PHONES)
      for (const dpr of RATIOS) {
        const slots = padLayout(w, h, NONE);
        const P = whole(2, dpr);
        expect(Math.abs(P * dpr - Math.round(P * dpr))).toBeLessThan(1e-9);
        for (const c of ["jump", "dash", "shield"] as const)
          for (const word of WORDS[c]) {
            const fit = wordFit(word, slots[c].w - 2 * P, slots[c].h - 2 * P, P, dpr);
            expect(fit, `${word} on the ${c} at ${w} x ${h} @${dpr}`).not.toBeNull();
            expect(Math.abs(fit!.cell * dpr - Math.round(fit!.cell * dpr))).toBeLessThan(1e-9);
            sizes.set(`${c} ${word}`, Math.round(fit!.cell));
          }
      }
    // The jump and the dash at three CSS px a cell everywhere; the slot's longer words at two.
    for (const w of [...WORDS.jump, ...WORDS.dash]) expect([...sizes].filter(([k]) => k.endsWith(` ${w}`)).every(([, v]) => v === 3), w).toBe(true);
  });

  test("in the game's own letters (order 91) each fits its button on every phone at every ratio, at two or three CSS px a cell, whole device pixels", () => {
    const sizes = new Map<string, Set<number>>();
    for (const [w, h] of PHONES)
      for (const dpr of RATIOS) {
        const slots = padLayout(w, h, NONE);
        const P = whole(2, dpr);
        for (const c of ["jump", "dash", "shield"] as const)
          for (const word of WORDS[c]) {
            const fit = wordFit(word, slots[c].w - 2 * P, slots[c].h - 2 * P, P, dpr, faceCells);
            expect(fit, `${word} on the ${c} at ${w} x ${h} @${dpr}`).not.toBeNull();
            expect(Math.abs(fit!.cell * dpr - Math.round(fit!.cell * dpr))).toBeLessThan(1e-9);
            // Its capital at least as tall as the bar's numbers (11.66 CSS px): seven cells.
            expect(7 * fit!.cell).toBeGreaterThanOrEqual(11.66);
            const k = `${c} ${word}`;
            if (!sizes.has(k)) sizes.set(k, new Set());
            sizes.get(k)!.add(Math.round(fit!.cell));
          }
      }
    console.log(`The pad's words in the letters, CSS px a cell: ${[...sizes].map(([k, v]) => `${k} ${[...v].join("/")}`).join(", ")}`);
  });

  test("Go in and Gå inn on one line in the slot (order 97, #318), on every phone at every ratio, in both faces; the targets as before", () => {
    for (const [w, h] of PHONES)
      for (const dpr of RATIOS) {
        const slots = padLayout(w, h, NONE);
        expect(slots.shield, `${w} x ${h}`).toMatchObject({ w: 70, h: 66 });
        const P = whole(2, dpr);
        for (const word of [strings("en").enter, strings("nb").enter])
          for (const cells of [faceCells, wordCells]) {
            const fit = wordFit(word, slots.shield.w - 2 * P, slots.shield.h - 2 * P, P, dpr, cells)!;
            expect(fit.rows, `${word} at ${w} x ${h} @${dpr}`).toEqual(cells(word, 1));
            expect(7 * fit.cell).toBeGreaterThanOrEqual(11.66);
          }
      }
  });

  test("a word in the game's own letters: its ink's rows, as written, broken at its space into two centred lines", () => {
    const hopp = faceCells("Hopp", 1);
    // A capital's seven rows and the p's two under them.
    expect(hopp.length).toBe(9);
    expect(hopp.every((r) => r.length === hopp[0].length)).toBe(true);
    const two = faceCells("Sett deg", 2);
    expect(two.some((r) => /^\.+$/.test(r))).toBe(true);
  });

  test("a word's cells: capitals five rows high, a column between letters, broken at its space into two centred lines", () => {
    const hopp = wordCells("Hopp", 1);
    expect(hopp.length).toBe(5);
    expect(hopp[0].length).toBe(4 * 3 + 3);
    expect(hopp.every((r) => r.length === hopp[0].length)).toBe(true);
    // Å's ring rises two rows over the line.
    const ga = wordCells("Gå inn", 1);
    expect(ga.length).toBe(7);
    expect(ga[0].replace(/\./g, "")).toBe("#");
    const two = wordCells("Sett deg", 2);
    expect(two.length).toBe(5 + 1 + 5);
    expect(two[5]).toMatch(/^\.+$/);
    // "DEG" centred under "SETT".
    expect(two[6].indexOf("#")).toBeGreaterThan(0);
  });
});

test("the pad's note waits while a sign or the place's name has the words, and has its whole time after (order 135)", () => {
  const n = { at: 0, waited: 0, until: 0 };
  const seen = (from: number, to: number, until: number, spoken: (s: number) => boolean) => {
    let shown = 0;
    let on = true;
    for (let s = from; s <= to; s++) {
      const turn = noteTurn(n, s, until, spoken(s), on);
      if (turn === "shows") shown++;
      if (turn === "gone") on = false;
    }
    return shown;
  };
  const alone = seen(100, 1000, 400, () => false);
  expect(alone).toBeGreaterThanOrEqual(300);
  // The sign beside the sledge speaks for four hundred steps: the note comes after it, for as long.
  expect(seen(1100, 3000, 1400, (s) => s < 1500)).toBeGreaterThanOrEqual(alone - 2);
  // And in the middle of it.
  expect(seen(3100, 5000, 3400, (s) => s > 3200 && s < 3600)).toBeGreaterThanOrEqual(alone - 2);
});
