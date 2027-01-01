import { afterAll, beforeAll, describe, expect, test } from "bun:test";
import { SNAPPY } from "@larshansen/pixelkit/snappy";
import type { Input } from "@larshansen/pixelkit/input";
import { LANGKAIA } from "../levels/langkaia";
import { CARD_GRACE } from "../game/card";
import { handIntent } from "../game/hand";
import { RESUME_BEAT, createHalt } from "../game/pause";
import { elapsedMs, newPlay, stepPlay, type Play } from "../game/play";
import { PAD_PAUSE_WORDS, createEdges, createPadPause, drive, handOf, keyed, onSettings, shownButtons, type ButtonLike, type CardLike, type PadLike } from "./padpause";
import { mapPauseKey } from "./setup";

// A pad's hand over the pause (order 113, ADR 0095): Start pauses a level and Start again resumes; on the pause card the cross or the
// stick moves the focus, A presses, B resumes; on the settings card over it B is Back and Start goes on; on the map Start (and Escape and
// P) open the settings card. Driven here as `main.ts` drives the page: the kit's own input reading a pretended pad each step, the page's
// own stop (`game/pause.ts`), the rules stepped, then feel's step; the card a stand-in with buttons that take the focus and a click.

/** One pretended pad: its buttons by number, its stick. */
const pad = { connected: true, axes: [0, 0], buttons: Array.from({ length: 17 }, () => ({ pressed: false })), timestamp: 0 };
const press = (...ids: number[]) => ids.forEach((i) => (pad.buttons[i].pressed = true));
const lift = (...ids: number[]) => ids.forEach((i) => (pad.buttons[i].pressed = false));
const A = 0;
const B = 1;
const START = 9;
const DOWN = 13;
const RIGHT = 15;

// What the kit's `input.ts` listens on and reads, for a test with no page: lent only while it listens or reads, and taken back.
const win = new EventTarget();
const doc = Object.assign(new EventTarget(), { hidden: false });
const g = globalThis as unknown as Record<string, unknown>;
const nav = globalThis.navigator as unknown as Record<string, unknown>;
let gamepads: (() => PadLike[]) | undefined;
beforeAll(() => {
  gamepads = nav.getGamepads as typeof gamepads;
  nav.getGamepads = () => (pad.connected ? [pad] : []);
});
afterAll(() => {
  if (gamepads) nav.getGamepads = gamepads;
  else delete nav.getGamepads;
});
function lent<T>(f: () => T): T {
  Object.assign(g, { window: win, document: doc, Element: class {} });
  try {
    return f();
  } finally {
    for (const k of ["window", "document", "Element"]) delete g[k];
  }
}
const { createInput } = await lent(() => import("@larshansen/pixelkit/input"));

/** A card's button: takes the focus, and a click. */
function button(card: { focused: ButtonLike | null }, id: string, onClick: () => void = () => undefined, shown: boolean | (() => boolean) = true) {
  const b: ButtonLike & { id: string; clicks: number } = {
    id,
    hidden: false,
    clicks: 0,
    focus: () => void (card.focused = b),
    click: () => (b.clicks++, onClick()),
    getClientRects: () => ({ length: (typeof shown === "function" ? shown() : shown) ? 1 : 0 })
  };
  return b;
}

/** The game's card as the page has it (`#finish`): the pause's buttons (Resume, Start again, To the map, Sound, Settings, How it ran). */
function finishCard() {
  const classes = new Set<string>();
  const card = {
    hidden: true,
    focused: null as (ButtonLike & { id?: string }) | null,
    classList: { contains: (c: string) => classes.has(c) },
    classes,
    buttons: [] as ReturnType<typeof button>[],
    ran: [] as ReturnType<typeof button>[],
    querySelectorAll(sel: string) {
      if (sel === "#finish-on") return card.buttons.filter((b) => b.id === "finish-on");
      return sel === "#ran .actions button" ? card.ran : [...card.buttons, ...card.ran];
    }
  };
  return card;
}

/** The page: a level (or the map) in play, its stop, its card, the pad's hand over them, and its step as `main.ts` takes it. */
function page(opts: { map?: boolean } = {}) {
  const input: Input = lent(() => createInput({ forgetPad: true }));
  const real = newPlay(LANGKAIA, { start: { x: 700, bottom: 256 }, feel: SNAPPY });
  const p: Play = opts.map ? ({ ...real, def: { ...real.def, id: "kart" } } as Play) : real;
  const card = finishCard();
  const log: string[] = [];
  const setting = { on: false };
  const frames: (() => void)[] = [];
  let line = "";
  let shownHand = false;
  const pads = createPadPause({
    pad: () => (pad.connected ? pad : null),
    card: () => card as unknown as CardLike,
    active: () => card.focused,
    setting: () => setting.on,
    settings: () => void log.push("settings"),
    line: (t) => void (line = t),
    frame: (f) => void frames.push(f),
    lang: () => "en",
    letGo: () => (input.pollPad(), input.clear()),
    shown: () => void (shownHand = true)
  });
  // The page's stop, its card coming and going as `main.ts`'s `cardUp` and `down` do; the card's watcher (a `MutationObserver` there).
  const halting = createHalt({
    may: () => true,
    up() {
      input.clear();
      card.hidden = false;
      card.classes.add("paused");
      card.buttons[0].focus();
      pads.came();
    },
    down() {
      card.hidden = true;
      card.classes.delete("paused");
      input.clear();
      pads.went();
    },
    band: () => false
  });
  card.buttons = [
    button(card, "finish-on", () => halting.resume()),
    button(card, "finish-again"),
    button(card, "finish-map", () => (halting.resume(), log.push("map"))),
    button(card, "finish-sound", () => void log.push("sound")),
    button(card, "finish-set", () => void log.push("set")),
    button(card, "finish-ran", () => void (card.classes.add("ran"), card.ran[0].focus()))
  ];
  // "How it ran"'s own buttons, shown only while its text is (the stylesheet's `#finish.ran > #ran`).
  const ran = () => card.classes.has("ran");
  card.ran = [button(card, "copy", undefined, ran), button(card, "ran-back", () => void (card.classes.delete("ran"), card.buttons[5].focus()), ran)];
  pads.pause = halting.pause;
  /** One step of the loop: none while the stop or its beat holds; else the pad read, the rules, feel's step, the presses spent. */
  const tick = () => {
    if (!halting.go()) return null;
    input.pollPad();
    const ev = stepPlay(p, handIntent(input, false));
    pads.step(p, false);
    input.endStep();
    return ev;
  };
  /** One animation frame while the pause holds: the pad read on its card. */
  const frame = () => frames.splice(0).forEach((f) => f());
  return { input, p, card, log, setting, halting, pads, tick, frame, line: () => line, hand: () => shownHand };
}

/** Every pretended button let go, the stick at rest. */
function rest() {
  pad.buttons.forEach((b) => (b.pressed = false));
  pad.axes = [0, 0];
  pad.connected = true;
}

describe("Start pauses a level, and Start again resumes (order 113)", () => {
  test("one press to pause, one to go on; the clock and the rules stop while paused, and the beat comes after", () => {
    rest();
    const g = page();
    for (let i = 0; i < 10; i++) g.tick();
    press(START);
    g.tick();
    expect(g.halting.halt).toBe("paused");
    expect(g.card.hidden).toBe(false);
    // The card's line names the pad's buttons, and its focus is drawn as the keys' is: the pad paused.
    expect(g.line()).toBe(PAD_PAUSE_WORDS.en.line);
    expect(g.hand()).toBe(true);
    const t = g.p.t;
    const ms = elapsedMs(g.p);
    // Start still held: not a second press. Let go and pressed again: resumed.
    for (let i = 0; i < 30; i++) g.frame(), g.tick();
    expect(g.halting.halt).toBe("paused");
    lift(START);
    g.frame();
    press(START);
    g.frame();
    expect(g.halting.halt).toBe(null);
    expect(g.card.hidden).toBe(true);
    expect(g.p.t).toBe(t);
    expect(elapsedMs(g.p)).toBe(ms);
    // The world still for the beat, then it moves on.
    for (let i = 0; i < RESUME_BEAT; i++) expect(g.tick()).toBe(null);
    expect(g.tick()).not.toBe(null);
    expect(g.p.t).toBe(t + 1);
    // Start held through the resume does not pause again; let go and pressed, it does.
    g.tick();
    expect(g.halting.halt).toBe(null);
    lift(START);
    g.tick();
    press(START);
    g.tick();
    expect(g.halting.halt).toBe("paused");
    rest();
  });

  test("a jump pressed in the same step as Start is kept: the step's rules take it before the pause", () => {
    rest();
    const g = page();
    for (let i = 0; i < 10; i++) g.tick();
    expect(g.p.body.onGround).toBe(true);
    press(A, START);
    const ev = g.tick();
    expect(ev?.step.jumped || !g.p.body.onGround).toBe(true);
    expect(g.halting.halt).toBe("paused");
    const y = g.p.body.y;
    const vy = g.p.body.vy;
    expect(vy).toBeLessThan(0);
    // Paused in the air: nothing moves; resumed, he goes on up from where he was.
    for (let i = 0; i < 20; i++) g.frame(), g.tick();
    expect(g.p.body.y).toBe(y);
    rest();
    g.frame();
    press(START);
    g.frame();
    lift(START);
    for (let i = 0; i <= RESUME_BEAT; i++) g.tick();
    expect(g.p.body.y).toBeLessThan(y);
    rest();
  });

  test("whatever is held is let go on pause and on resume: a held walk, and the A that pressed Resume, must be pressed again", () => {
    rest();
    const g = page();
    for (let i = 0; i < 10; i++) g.tick();
    // Walking right on the cross, then Start.
    press(RIGHT);
    for (let i = 0; i < 10; i++) g.tick();
    expect(g.p.body.vx).toBeGreaterThan(0);
    press(START);
    g.tick();
    expect(g.halting.halt).toBe("paused");
    expect(g.input.held.right).toBe(false);
    // Still holding right: the focus moves on the card, once (a press), not again while held.
    lift(START);
    g.frame();
    expect(g.card.focused?.id).toBe("finish-on");
    lift(RIGHT);
    g.frame();
    press(RIGHT);
    g.frame();
    expect(g.card.focused?.id).toBe("finish-again");
    lift(RIGHT);
    pad.axes = [-1, 0];
    g.frame();
    expect(g.card.focused?.id).toBe("finish-on");
    // Held right again, and A on Resume, both held through the beat: neither is a press in the game, nor held in it.
    pad.axes = [0, 0];
    g.frame();
    press(RIGHT);
    g.frame();
    g.card.buttons[0].focus();
    press(A);
    g.frame();
    expect(g.halting.halt).toBe(null);
    for (let i = 0; i < RESUME_BEAT; i++) g.tick();
    const x = g.p.body.x;
    for (let i = 0; i < 20; i++) g.tick();
    expect(g.p.body.onGround).toBe(true);
    expect(g.input.held.right).toBe(false);
    expect(g.input.held.jump).toBe(false);
    // He slows from the walk before the pause and stands; let go and pressed again, both answer.
    const stood = g.p.body.x;
    expect(Math.abs(stood - x)).toBeLessThan(16);
    rest();
    g.tick();
    press(RIGHT, A);
    const ev = g.tick();
    expect(ev?.step.jumped || !g.p.body.onGround).toBe(true);
    for (let i = 0; i < 5; i++) g.tick();
    expect(g.p.body.x).toBeGreaterThan(stood);
    rest();
  });
});

describe("the pause card by a pad: the cross or the stick moves, A presses, B resumes (order 113)", () => {
  test("down and right move on, up and left back, the stick as the cross; A presses the button with the focus; B resumes", () => {
    rest();
    const g = page();
    g.tick();
    press(START);
    g.tick();
    lift(START);
    g.frame();
    const at = () => g.card.focused?.id;
    for (const [move, want] of [
      [() => press(DOWN), "finish-again"],
      [() => (pad.axes = [0, 0.9]), "finish-map"],
      [() => (pad.axes = [0.9, 0]), "finish-sound"],
      [() => press(RIGHT), "finish-set"]
    ] as const) {
      move();
      g.frame();
      expect(at()).toBe(want);
      rest();
      g.frame();
    }
    // It stops at the ends.
    for (let i = 0; i < 4; i++) press(DOWN), g.frame(), rest(), g.frame();
    expect(at()).toBe("finish-ran");
    // A on Sound: pressed, and still paused.
    pad.axes = [0, -0.9];
    g.frame();
    pad.axes = [0, 0];
    g.frame();
    pad.axes = [-0.9, 0];
    g.frame();
    rest();
    g.frame();
    expect(at()).toBe("finish-sound");
    press(A);
    g.frame();
    expect(g.log).toContain("sound");
    expect(g.halting.halt).toBe("paused");
    rest();
    g.frame();
    // B resumes.
    press(B);
    g.frame();
    expect(g.halting.halt).toBe(null);
    rest();
  });

  test('"How it ran": its own buttons, B its Back; Start resumes from it', () => {
    rest();
    const g = page();
    g.tick();
    press(START);
    g.tick();
    rest();
    g.frame();
    g.card.buttons[5].focus();
    press(A);
    g.frame();
    expect(g.card.classes.has("ran")).toBe(true);
    expect(g.card.focused?.id).toBe("copy");
    rest();
    g.frame();
    press(RIGHT);
    g.frame();
    expect(g.card.focused?.id).toBe("ran-back");
    rest();
    g.frame();
    press(B);
    g.frame();
    expect(g.card.classes.has("ran")).toBe(false);
    expect(g.halting.halt).toBe("paused");
    rest();
    g.frame();
    g.card.buttons[5].click();
    press(START);
    g.frame();
    expect(g.halting.halt).toBe(null);
    rest();
  });

  test("the settings card over it reads the pad itself: B there is Back, never a resume; held as it closes, not a press", () => {
    rest();
    const g = page();
    g.tick();
    press(START);
    g.tick();
    rest();
    g.frame();
    g.setting.on = true;
    press(B);
    g.frame();
    expect(g.halting.halt).toBe("paused");
    // The settings card closes on that B (its Back); B still held reaches the pause card as held, not pressed.
    g.setting.on = false;
    g.frame();
    g.frame();
    expect(g.halting.halt).toBe("paused");
    rest();
    g.frame();
    press(B);
    g.frame();
    expect(g.halting.halt).toBe(null);
    rest();
  });

  test("on the settings card: the cross or the stick moves, A presses, B goes back a step, Start goes on", () => {
    const log: string[] = [];
    const card = { move: (by: number) => void log.push(`move ${by}`), press: () => void log.push("press"), back: () => void log.push("back"), goOn: () => void log.push("on") };
    const e = createEdges();
    const read = (p: PadLike) => onSettings(e.read(handOf(p)), card);
    const q = (over: Partial<PadLike> & { b?: number[] }) => ({ connected: true, axes: over.axes ?? [0, 0], buttons: Array.from({ length: 17 }, (_, i) => ({ pressed: !!over.b?.includes(i) })) });
    e.hold();
    read(q({ b: [B] }));
    expect(log).toEqual([]);
    for (const [held, want] of [
      [{ b: [DOWN] }, "move 1"],
      [{ b: [RIGHT] }, "move 1"],
      [{ b: [12] }, "move -1"],
      [{ b: [14] }, "move -1"],
      [{ axes: [0, 0.8] }, "move 1"],
      [{ axes: [-0.8, 0] }, "move -1"],
      [{ b: [A] }, "press"],
      [{ b: [B] }, "back"],
      [{ b: [START] }, "on"],
      [{ b: [B, START] }, "on"]
    ] as const) {
      log.length = 0;
      read(q({}));
      read(q(held as Partial<PadLike> & { b?: number[] }));
      expect(log).toEqual([want]);
    }
  });
});

describe("a volume on the settings card by a pad (order 116, ADR 0097)", () => {
  test("on a volume the cross's or the stick's left and right step it, up and down still move; elsewhere left and right move", () => {
    const log: string[] = [];
    let onVolume = true;
    const card = {
      move: (by: number) => void log.push(`move ${by}`),
      press: () => void log.push("press"),
      back: () => void log.push("back"),
      goOn: () => void log.push("on"),
      step: (by: number) => (onVolume ? (log.push(`step ${by}`), true) : false)
    };
    const e = createEdges();
    const read = (p: PadLike) => onSettings(e.read(handOf(p)), card);
    const q = (over: Partial<PadLike> & { b?: number[] }) => ({ connected: true, axes: over.axes ?? [0, 0], buttons: Array.from({ length: 17 }, (_, i) => ({ pressed: !!over.b?.includes(i) })) });
    for (const [on, held, want] of [
      [true, { b: [RIGHT] }, "step 1"],
      [true, { b: [14] }, "step -1"],
      [true, { axes: [0.8, 0] }, "step 1"],
      [true, { axes: [-0.8, 0] }, "step -1"],
      [true, { b: [DOWN] }, "move 1"],
      [true, { b: [12] }, "move -1"],
      [false, { b: [RIGHT] }, "move 1"],
      [false, { b: [14] }, "move -1"]
    ] as const) {
      onVolume = on;
      log.length = 0;
      read(q({}));
      read(q(held as Partial<PadLike> & { b?: number[] }));
      expect(log).toEqual([want]);
    }
  });
});

describe("the line map's pause: the settings card, by Start, Escape and P (order 113, #200)", () => {
  test("Start on the map opens the settings card and pauses nothing; not while the card or the way in's story is up", () => {
    rest();
    const g = page({ map: true });
    g.tick();
    press(START);
    g.tick();
    expect(g.log).toEqual(["settings"]);
    expect(g.halting.halt).toBe(null);
    // While the card is up Start is its own; once it closes, a Start still held is not a new press.
    g.setting.on = true;
    lift(START);
    g.tick();
    press(START);
    g.tick();
    g.setting.on = false;
    g.tick();
    expect(g.log).toEqual(["settings"]);
    lift(START);
    g.tick();
    // The way in's story takes Start for itself (it goes on a beat).
    press(START);
    g.pads.step(g.p, true);
    expect(g.log).toEqual(["settings"]);
    rest();
  });

  test("Escape and P open it on the map with no card up, pressed plainly; never with a modifier, held, or on a focused button", () => {
    const key = (code: string, more: Partial<KeyboardEvent> = {}) => ({ code, repeat: false, metaKey: false, ctrlKey: false, altKey: false, ...more });
    expect(mapPauseKey(key("Escape"), true, false)).toBe(true);
    expect(mapPauseKey(key("KeyP"), true, false)).toBe(true);
    expect(mapPauseKey(key("KeyR"), true, false)).toBe(false);
    expect(mapPauseKey(key("KeyP", { repeat: true }), true, false)).toBe(false);
    expect(mapPauseKey(key("KeyP", { ctrlKey: true }), true, false)).toBe(false);
    expect(mapPauseKey(key("Escape"), false, false)).toBe(false);
    expect(mapPauseKey(key("Escape"), true, true)).toBe(false);
  });
});

describe("the game's other cards by a pad (order 106's, kept)", () => {
  test("after the card has been up as long as a key waits: the cross moves among the buttons shown, A presses; one button is reached too", () => {
    rest();
    const g = page();
    g.tick();
    // A Game over: three buttons, one the stylesheet hides.
    g.card.buttons = [button(g.card, "finish-on"), button(g.card, "finish-help"), button(g.card, "finish-set", undefined, false), button(g.card, "finish-map")];
    g.card.ran = [];
    g.card.hidden = false;
    press(A);
    for (let i = 0; i < CARD_GRACE; i++) g.tick();
    expect(g.card.buttons[0].clicks).toBe(0);
    rest();
    g.tick();
    for (const want of ["finish-on", "finish-help", "finish-map", "finish-map"]) {
      press(RIGHT);
      g.tick();
      expect(g.card.focused?.id).toBe(want);
      rest();
      g.tick();
    }
    expect(shownButtons(g.card as unknown as CardLike).map((b) => (b as unknown as { id: string }).id)).toEqual(["finish-on", "finish-help", "finish-map"]);
    press(A);
    g.tick();
    expect(g.card.buttons[3].clicks).toBe(1);
    // A level's end: one button, which A presses (before, no pad reached it, and with reduced motion it never went by itself).
    rest();
    g.card.hidden = true;
    g.tick();
    g.card.buttons = [button(g.card, "finish-on")];
    g.card.hidden = false;
    for (let i = 0; i <= CARD_GRACE; i++) g.tick();
    press(A);
    g.tick();
    expect(g.card.buttons[0].clicks).toBe(1);
    // Start on another card pauses nothing.
    rest();
    g.tick();
    press(START);
    g.tick();
    expect(g.halting.halt).toBe(null);
    rest();
  });

  test("the broken step's card (#406 item 1): no step reads the pad under it, so its frames do; the cross moves, A presses, after a let-go", () => {
    rest();
    const g = page();
    g.tick();
    press(A);
    g.tick();
    // A step threw: the game takes no step more, and the card comes with its two buttons (`cardUp("broken")`, its class `broken`).
    expect(g.halting.broke()).toBe(true);
    g.card.buttons = [button(g.card, "finish-on"), button(g.card, "finish-map")];
    g.card.ran = [];
    g.card.classes.add("broken");
    g.card.hidden = false;
    g.card.buttons[0].focus();
    expect(g.pads.up()).toBe(false);
    expect(g.pads.stuck()).toBe(true);
    g.pads.broke();
    expect(g.tick()).toBe(null);
    // The A held as the card came is not a press on it.
    g.frame();
    g.frame();
    expect(g.card.buttons[0].clicks).toBe(0);
    rest();
    g.frame();
    press(DOWN);
    g.frame();
    expect(g.card.focused?.id).toBe("finish-map");
    rest();
    g.frame();
    // Start and B do nothing here: the card has no resume and no back.
    press(START);
    g.frame();
    press(B);
    g.frame();
    expect(g.card.buttons.map((b) => b.clicks)).toEqual([0, 0]);
    expect(g.line()).toBe("");
    rest();
    g.frame();
    press(A);
    g.frame();
    expect(g.card.buttons[1].clicks).toBe(1);
    // The frames go on while the card is up and stop when it is gone or the pad is.
    rest();
    g.card.hidden = true;
    g.frame();
    g.frame();
    press(A);
    g.frame();
    expect(g.card.buttons[1].clicks).toBe(1);
    rest();
  });

  test("`drive` moves the focus within the ends and presses the first when none has it", () => {
    const card = { focused: null as ButtonLike | null };
    const bs = ["a", "b", "c"].map((id) => button(card, id));
    const none = { up: false, down: false, left: false, right: false, a: false, b: false, start: false };
    drive({ ...none, a: true }, bs, null);
    expect(bs[0].clicks).toBe(1);
    drive({ ...none, left: true }, bs, null);
    expect(card.focused).toBe(bs[0]);
    drive({ ...none, down: true }, bs, bs[2]);
    expect(card.focused).toBe(bs[2]);
    let back = 0;
    drive({ ...none, b: true }, bs, bs[2], () => back++);
    expect(back).toBe(1);
  });
});

describe("the cards by the keys (order 156)", () => {
  const made = () => {
    const card = finishCard();
    card.buttons = ["finish-on", "finish-again", "finish-help", "finish-map"].map((id) => button(card, id, undefined, id !== "finish-again"));
    const key = (code: string, more: object = {}, early = false) => keyed({ code, ...more }, shownButtons(card), card.focused, early);
    return { card, key };
  };

  test("the arrows move among the buttons shown and stop at the ends; Enter and Space press the one with the focus", () => {
    const { card, key } = made();
    card.focused = card.buttons[0];
    expect(key("ArrowRight")).toBe("moved");
    expect(card.focused!.id).toBe("finish-help");
    key("ArrowDown"), key("ArrowDown");
    expect(card.focused!.id).toBe("finish-map");
    key("ArrowLeft");
    expect(key("Enter")).toBe("taken");
    expect(card.buttons.map((b) => b.clicks)).toEqual([0, 0, 1, 0]);
    key("ArrowUp"), key("Space");
    expect(card.buttons.map((b) => b.clicks)).toEqual([1, 0, 1, 0]);
  });

  test("when no button has the focus (a click beside them), Enter presses the first and an arrow goes to it", () => {
    const { card, key } = made();
    key("Enter");
    expect(card.buttons[0].clicks).toBe(1);
    key("ArrowDown");
    expect(card.focused!.id).toBe("finish-on");
  });

  test("a jump pressed as the card comes, or held since before it, chooses nothing and goes no further; other keys are not the card's", () => {
    const { card, key } = made();
    expect(key("Space", {}, true)).toBe("taken");
    expect(key("Space", { repeat: true })).toBe("taken");
    expect(key("Enter", { ctrlKey: true })).toBeNull();
    for (const code of ["KeyR", "Escape", "KeyP", "Tab", "KeyM"]) expect(key(code)).toBeNull();
    expect(card.buttons.map((b) => b.clicks)).toEqual([0, 0, 0, 0]);
    expect(card.focused).toBeNull();
  });
});

describe("with no pad, nothing changes (order 113's rule)", () => {
  test("no pad: Start's reader asks nothing more, pauses nothing, opens nothing; the steps are the steps without it", () => {
    rest();
    pad.connected = false;
    const g = page();
    const plain = newPlay(LANGKAIA, { start: { x: 700, bottom: 256 }, feel: SNAPPY });
    const input: Input = lent(() => createInput({ forgetPad: true }));
    for (let i = 0; i < 120; i++) {
      g.tick();
      input.pollPad();
      stepPlay(plain, handIntent(input, false));
      input.endStep();
    }
    expect(g.halting.halt).toBe(null);
    expect(g.log).toEqual([]);
    expect(g.line()).toBe("");
    expect(g.p.body).toEqual(plain.body);
    expect(g.p.t).toBe(plain.t);
    rest();
  });
});
