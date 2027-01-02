import { afterEach, beforeEach, describe, expect, setSystemTime, test } from "bun:test";
import { createLoop } from "@larshansen/pixelkit/scene";
import { view } from "@larshansen/pixelkit/paint";
import { quality } from "../view";
import { TOP } from "../game/ladder";
import { LOW, MINUTE, SETTLE, type Screen } from "../game/rest";
import { WAKES, WORDS, createAwake, light, type LightPage } from "./light";

// Light on the phone (order 90, ADR 0072): what wakes a resting page, the screen kept awake, the "how it ran" card and its copy, the
// record and the ladder as the page's frames give them. The page's parts are stand-ins: a few elements with the calls `light` makes.

class El {
  id = "";
  className = "";
  type = "";
  textContent = "";
  hidden = false;
  value = "";
  readOnly = false;
  spellcheck = true;
  children: El[] = [];
  attrs: Record<string, string> = {};
  focused = 0;
  selected = false;
  private on: Record<string, ((e: unknown) => void)[]> = {};
  private classes = new Set<string>();
  constructor(public tag: string) {}
  classList = {
    add: (c: string) => void this.classes.add(c),
    remove: (c: string) => void this.classes.delete(c),
    contains: (c: string) => this.classes.has(c)
  };
  append(...c: El[]) {
    this.children.push(...c);
  }
  appendChild<T extends El>(c: T): T {
    this.children.push(c);
    return c;
  }
  setAttribute(k: string, v: string) {
    this.attrs[k] = v;
  }
  addEventListener(type: string, f: (e: unknown) => void) {
    (this.on[type] ??= []).push(f);
  }
  /** A press: each listener, the event saying whether one stopped it going on to the card. */
  click(): boolean {
    let stopped = false;
    for (const f of this.on.click ?? []) f({ type: "click", stopPropagation: () => (stopped = true) });
    return stopped;
  }
  focus() {
    this.focused++;
  }
  select() {
    this.selected = true;
  }
  setSelectionRange() {}
  querySelector(sel: string): El | null {
    for (const c of this.children) {
      if (sel === ".actions" && c.className.split(" ").includes("actions")) return c;
      const deep = c.querySelector(sel);
      if (deep) return deep;
    }
    return null;
  }
}

function stubDocument(copyWorks = false) {
  return {
    hidden: false,
    copied: 0,
    createElement: (t: string) => new El(t),
    querySelector: () => ({ src: "https://example.test/viking/assets/index-AbCdEf12.js" }),
    execCommand(c: string) {
      if (c === "copy") this.copied++;
      return copyWorks;
    }
  };
}

/** A window that keeps its listeners, to send events to. */
function stubWindow() {
  const on: Record<string, (() => void)[]> = {};
  return {
    addEventListener: (type: string, f: () => void) => void (on[type] ??= []).push(f),
    send: (type: string) => (on[type] ?? []).forEach((f) => f())
  };
}

function setup(o: { screen?: Screen; params?: string; nav?: object; doc?: ReturnType<typeof stubDocument>; wake?: () => void } = {}) {
  const finish = new El("div");
  finish.id = "finish";
  const row = finish.appendChild(new El("span"));
  row.className = "actions";
  const stage = new El("main");
  const st = { screen: o.screen ?? ("play" as Screen), place: "akershus" as string | null, moving: false, wakes: 0, shown: { x: 100, y: 50 } };
  const page: LightPage = {
    params: new URLSearchParams(o.params ?? ""),
    lang: "en",
    stage: stage as unknown as HTMLElement,
    finish: finish as unknown as HTMLElement,
    held: { left: false, right: false },
    screen: () => st.screen,
    place: () => st.place,
    name: (id) => (id === "kart" ? "T-banen" : id[0].toUpperCase() + id.slice(1)),
    moving: () => st.moving,
    shown: () => st.shown,
    wake: () => void (st.wakes++, o.wake?.())
  };
  const win = stubWindow();
  const doc = o.doc ?? stubDocument();
  const l = light(page, win as unknown as Window, (o.nav ?? {}) as never, doc as unknown as Document);
  return { l, st, win, finish, row, stage, doc };
}

/** A frame as the kit's loop gives it: drawn, then the rest asked. */
const frame = (l: ReturnType<typeof light>, gap: number, work = 3, steps = 1) => (l.frame(gap, work, steps), l.rest());

const g = globalThis as Record<string, unknown>;
const keep = { raf: g.requestAnimationFrame, set: globalThis.setTimeout, clear: globalThis.clearTimeout, rung: quality.rung, w: g.innerWidth, h: g.innerHeight };
beforeEach(() => {
  // The page wakes at each whole minute (order 119), so the wall clock is the tests' own (#436): twenty seconds past one, whenever they run.
  setSystemTime(new Date("2026-06-01T10:00:20Z"));
  quality.rung = TOP;
  Object.assign(view, { camXf: 0, camYf: 0, dpr: 3, w: 236, h: 509 });
  g.innerWidth = 390;
  g.innerHeight = 844;
});
afterEach(() => {
  setSystemTime();
  g.requestAnimationFrame = keep.raf;
  globalThis.setTimeout = keep.set;
  globalThis.clearTimeout = keep.clear;
  quality.rung = keep.rung;
  g.innerWidth = keep.w;
  g.innerHeight = keep.h;
});

describe("what wakes a resting page (order 90, G53)", () => {
  test("the pause's card, at rest, is drawn again at once after each input, a resize, the page shown, the sound, the language, a file arriving", () => {
    // The kit's own loop on a pretended 60 Hz screen and clock, resting as `light` asks; the page paused.
    let asked: ((now: number) => void) | null = null;
    let timers: { at: number; f: () => void; id: number }[] = [];
    let now = 0;
    let id = 0;
    g.requestAnimationFrame = (f: (now: number) => void) => ((asked = f), 1);
    globalThis.setTimeout = ((f: () => void, ms: number) => (timers.push({ at: now + ms, f, id: ++id }), id)) as unknown as typeof setTimeout;
    globalThis.clearTimeout = ((n: number) => void (timers = timers.filter((t) => t.id !== n))) as unknown as typeof clearTimeout;
    const vsync = () => {
      now += 1000 / 60;
      for (const t of timers.filter((x) => x.at <= now)) (timers = timers.filter((x) => x !== t)), t.f();
      const f = asked;
      asked = null;
      f?.(now);
    };
    let draws = 0;
    // The page's wake is the loop's (`woken` in main.ts).
    const s = setup({ screen: "halt", wake: () => loop.wake() });
    const loop = createLoop(
      () => {},
      (_a, _e, gap) => void (draws++, s.l.frame(gap, 2, 1)),
      undefined,
      () => s.l.rest()
    );
    loop.start();
    for (let i = 0; i < SETTLE + 10; i++) vsync();
    // Settled: nothing until the next whole minute (order 119), and none in the next half second.
    draws = 0;
    for (let i = 0; i < 30; i++) vsync();
    expect(draws).toBe(0);
    const until = s.l.rest();
    expect(until > 0 && until <= MINUTE).toBe(true);
    // Every event `light` listens for wakes the page (`page.wake`), and a woken loop draws at the next screen frame.
    for (const e of WAKES) {
      const before = s.st.wakes;
      draws = 0;
      s.win.send(e);
      expect(s.st.wakes, e).toBe(before + 1);
      vsync();
      expect(draws, e).toBe(1);
      // And it rests again: the picture has not changed.
      for (let i = 0; i < 10; i++) vsync();
      expect(draws, e).toBe(1);
    }
    // The sound's button and the M key are a press and a key; the language is `languagechange`; a file arriving calls the page's wake
    // (`woken`, in each loader in main.ts), which is the loop's.
    for (const e of ["click", "keydown", "languagechange", "resize", "visibilitychange"]) expect(WAKES).toContain(e as never);
    draws = 0;
    s.l.rest();
    loop.wake();
    vsync();
    expect(draws).toBe(1);
  });
});

describe("a card over a level (order 90), and what goes on when it is put away (order 160)", () => {
  test("the card rests at fifteen a second; when it is hidden and he takes the feather, every frame is drawn, and not only the first half second", () => {
    const s = setup({ screen: "card" });
    for (let i = 0; i < SETTLE + 10; i++) frame(s.l, 1000 / 60);
    expect(s.l.rest()).toBe(LOW);
    s.finish.hidden = true;
    for (let i = 0; i < SETTLE * 6; i++) (frame(s.l, 1000 / 60), expect(s.l.rest()).toBe(0));
    s.finish.hidden = false;
    for (let i = 0; i < SETTLE + 10; i++) frame(s.l, 1000 / 60);
    expect(s.l.rest()).toBe(LOW);
  });
});

describe("the screen kept awake in play (order 90, G53)", () => {
  function lock(refuse = 0) {
    const log: string[] = [];
    const releases: (() => void)[] = [];
    let n = 0;
    const nav = {
      wakeLock: {
        request: (type: string) => {
          log.push(`request ${type}`);
          if (n++ < refuse) return Promise.reject(new DOMException("no", "NotAllowedError"));
          return Promise.resolve({
            release: () => (log.push("release"), Promise.resolve()),
            addEventListener: (_t: string, f: () => void) => releases.push(f)
          });
        }
      }
    };
    return { nav, log, releases };
  }
  const tick = () => new Promise((r) => setTimeout(r, 0));

  test("asked when play begins, let go when it stops, asked again when it begins again", async () => {
    const w = lock();
    const a = createAwake(w.nav);
    a.want(true);
    await tick();
    expect(a.held).toBe(true);
    a.want(true);
    expect(w.log).toEqual(["request screen"]);
    a.want(false);
    expect(w.log).toEqual(["request screen", "release"]);
    expect(a.held).toBe(false);
    a.want(true);
    await tick();
    expect(w.log.filter((l) => l.startsWith("request")).length).toBe(2);
    expect(a.given).toBe(true);
  });

  test("a refusal is silent, and asked again at the next press; a lock the browser let go is asked again when next wanted", async () => {
    const w = lock(1);
    const a = createAwake(w.nav);
    a.want(true);
    await tick();
    expect(a.held).toBe(false);
    a.press();
    await tick();
    expect(a.held).toBe(true);
    // The page hidden: the browser lets the lock go.
    w.releases.at(-1)!();
    expect(a.held).toBe(false);
    a.want(false);
    a.want(true);
    await tick();
    expect(a.held).toBe(true);
  });

  test("let go if play stopped while it was being asked; a browser without it: nothing happens", async () => {
    const w = lock();
    const a = createAwake(w.nav);
    a.want(true);
    a.want(false);
    await tick();
    expect(a.held).toBe(false);
    expect(w.log).toEqual(["request screen", "release"]);
    const none = createAwake({});
    none.want(true);
    none.press();
    none.want(false);
    expect(none.given).toBe(null);
  });

  test("the page asks for it in a level being played only, and not while hidden", async () => {
    const w = lock();
    const s = setup({ nav: w.nav });
    s.l.frame(16.7, 3, 1);
    await tick();
    expect(s.l.awake.held).toBe(true);
    for (const screen of ["map", "card", "halt", "maze"] as const) {
      s.st.screen = screen;
      s.l.frame(16.7, 3, 1);
      expect(s.l.awake.held, screen).toBe(false);
      s.st.screen = "play";
      s.l.frame(16.7, 3, 1);
      await tick();
    }
    (s.doc as { hidden: boolean }).hidden = true;
    s.l.frame(16.7, 3, 1);
    expect(s.l.awake.held).toBe(false);
  });
});

describe("the map on New Year's night (order 127, ADR 0105)", () => {
  const settled = (screen: Screen, rockets: boolean) => {
    const s = setup({ screen });
    quality.rockets = rockets;
    for (let i = 0; i < SETTLE + 5; i++) frame(s.l, 1000 / 60);
    const ms = s.l.rest();
    quality.rockets = false;
    return ms;
  };
  test("with a rocket in the air it rests at thirty a second, else and everywhere else as before", () => {
    const deep = settled("map", false);
    expect(deep).toBeGreaterThan(1000 / 30);
    const light = settled("map", true);
    // The next of the screen's sixty frames after it is the second.
    expect(light > 1000 / 60 && light < 1000 / 30).toBe(true);
    expect(settled("play", true)).toBe(settled("play", false));
  });
});

describe("how it ran (order 90, G51)", () => {
  test("a button on the pause's card; pressed, the record as text with Copy and Back; nothing pressed on it resumes the game", () => {
    const s = setup();
    s.l.rest();
    for (let i = 0; i < 300; i++) frame(s.l, i % 50 ? 1000 / 60 : 40, 5);
    s.st.place = "kart";
    for (let i = 0; i < 60; i++) frame(s.l, 1000 / 60);
    const opener = s.row.children.find((c) => c.id === "finish-ran")!;
    expect(opener.textContent).toBe("How it ran");
    expect(opener.click()).toBe(true);
    expect(s.finish.classList.contains("ran")).toBe(true);
    const panel = s.finish.children.find((c) => c.id === "ran")!;
    const area = panel.children.find((c) => c.tag === "textarea")!;
    const lines = area.value.split("\n");
    expect(lines[0]).toContain("index-AbCdEf12.js");
    expect(lines[1]).toBe("Screen 390 x 844 CSS px at 3, upright · the picture 235 x 508 art px");
    expect(lines[2]).toContain("Quality 4 of 4, by itself");
    expect(lines.some((l) => l.startsWith("Akershus: 300 · 16.6 / 16.6 / 40.1 / 40.0 ms · 2.0 % / 2.0 %"))).toBe(true);
    expect(lines.some((l) => l.startsWith("T-banen: 60 · "))).toBe(true);
    expect(area.readOnly).toBe(true);
    // A press on the panel itself (selecting the text) does not reach the card.
    expect(panel.click()).toBe(true);
    const [, back] = panel.children.find((c) => c.className === "actions")!.children;
    expect(back.click()).toBe(false);
    expect(s.finish.classList.contains("ran")).toBe(false);
  });

  test("Copy: the Clipboard API with the text; where it is refused or absent, the text selected and the browser's copy tried", async () => {
    const texts: string[] = [];
    const ok = setup({ nav: { clipboard: { writeText: (t: string) => (texts.push(t), Promise.resolve()) } } });
    ok.row.children.find((c) => c.id === "finish-ran")!.click();
    const panel = ok.finish.children.find((c) => c.id === "ran")!;
    const area = panel.children.find((c) => c.tag === "textarea")!;
    const copy = panel.children.find((c) => c.className === "actions")!.children[0];
    copy.click();
    await new Promise((r) => setTimeout(r, 0));
    expect(texts).toEqual([area.value]);
    expect(copy.textContent).toBe("Copied");
    for (const nav of [{ clipboard: { writeText: () => Promise.reject(new Error("refused")) } }, {}]) {
      const doc = stubDocument(false);
      const s = setup({ nav, doc });
      s.row.children.find((c) => c.id === "finish-ran")!.click();
      const p = s.finish.children.find((c) => c.id === "ran")!;
      const a = p.children.find((c) => c.tag === "textarea")!;
      const c = p.children.find((x) => x.className === "actions")!.children[0];
      c.click();
      await new Promise((r) => setTimeout(r, 0));
      expect(doc.copied).toBe(1);
      expect(a.selected).toBe(true);
      expect(c.textContent).toBe("Selected: copy it");
    }
  });

  test("press to draw (order 92): half under and 95 % under for each kind of input pressed, and what it does not count; none, no lines", () => {
    const s = setup();
    const text = () => (s.row.children.find((c) => c.id === "finish-ran")!.click(), s.l.report());
    expect(text()).not.toContain("Press to the frame");
    for (let i = 0; i < 20; i++) s.l.press("key", 10 + i);
    s.l.press("touch", 30);
    s.l.press("touch", -5); // not a time: not counted
    s.l.press("pad", 5000); // nor this
    const lines = text().split("\n");
    const at = lines.indexOf("Press to the frame that draws it, ms: half under / 95 % under (presses)");
    expect(at).toBeGreaterThan(0);
    expect(lines[at + 1]).toBe("keys: 19.1 / 28.1 (20)");
    expect(lines[at + 2]).toBe("touch: 30.1 / 30.1 (1)");
    expect(lines[at + 3]).toContain("not the screen's own delay");
    expect(lines.some((l) => l.startsWith("game pad"))).toBe(false);
  });

  test("in both languages, the same words", () => {
    expect(Object.keys(WORDS.nb.kinds).sort()).toEqual(Object.keys(WORDS.en.kinds).sort());
    expect(Object.keys(WORDS.nb).sort()).toEqual(Object.keys(WORDS.en).sort());
    for (const k of Object.keys(WORDS.en) as (keyof typeof WORDS.en)[]) expect(typeof WORDS.nb[k]).toBe(typeof WORDS.en[k]);
  });
});

describe("the record and the ladder, as the page's frames give them (order 90)", () => {
  test("frames after a rest, and the first after the page was hidden, are not counted; the map's and the mound's are", () => {
    const s = setup({ screen: "map" });
    frame(s.l, 5000); // the page's first frame: not a frame's time
    frame(s.l, 16.7);
    expect(s.l.record.places.get("akershus")!.t.frames).toBe(1);
    s.st.screen = "card";
    frame(s.l, 16.7);
    expect(s.l.record.places.get("akershus")!.t.frames).toBe(1);
    s.st.screen = "map";
    s.win.send("visibilitychange");
    frame(s.l, 9000);
    frame(s.l, 16.7);
    expect(s.l.record.places.get("akershus")!.t.frames).toBe(2);
    expect(s.l.record.places.get("akershus")!.t.worst).toBeLessThan(100);
    // At rest on the map (he and the camera still for a while), the frames' long gaps are rests, not frames.
    for (let i = 0; i < SETTLE + 5; i++) frame(s.l, 16.7);
    const n = s.l.record.places.get("akershus")!.t.frames;
    frame(s.l, 66.7);
    frame(s.l, 66.7);
    expect(s.l.record.places.get("akershus")!.t.frames).toBe(n);
  });

  test("late frames in a level step the rung down, after the place's first second; `?quality=2` holds the rung", async () => {
    const s = setup();
    frame(s.l, 16.7);
    const t0 = performance.now();
    while (performance.now() - t0 < 1050) await new Promise((r) => setTimeout(r, 20));
    for (let i = 0; i < 400; i++) frame(s.l, 33.3, 20, 2);
    expect(quality.rung).toBe(TOP - 1);
    expect(s.l.ladder.moves[0].place).toBe("Akershus");
    quality.rung = TOP;
    const held = setup({ params: "quality=2" });
    expect(quality.rung).toBe(2);
    for (let i = 0; i < 400; i++) frame(held.l, 33.3, 20, 2);
    expect(quality.rung).toBe(2);
    held.row.children.find((c) => c.id === "finish-ran")!.click();
    const area = held.finish.children.find((c) => c.id === "ran")!.children.find((c) => c.tag === "textarea")!;
    expect(area.value).toContain("Quality 2 of 4, held by the address");
  });

  test("`?perf` puts the readout in the stage; without it, none", () => {
    const s = setup({ params: "perf" });
    expect(s.stage.children.length).toBe(1);
    expect(s.stage.children[0].className).toBe("perf");
    expect(setup().stage.children.length).toBe(0);
    expect(setup({ params: "debug&steps=10" }).stage.children.length).toBe(0);
    expect(setup({ params: "debug" }).stage.children.length).toBe(1);
  });
});
