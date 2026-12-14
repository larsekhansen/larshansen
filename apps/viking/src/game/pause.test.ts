import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { RESUME_BEAT, createHalt, wirePause } from "./pause";
import { broken } from "../render/light";
import { strings } from "./i18n";

// The pause (order 78, ADR 0061; on touch a button of its own since order 85, ADR 0067). As order 78 held it, by its rules (the card's
// actions in `card.test.ts`, the cards' buttons in `frame.test.ts`), and now by the page's own stop driven as the page drives it: a loop
// that asks `go()` each step, a button pressed as a thumb presses it, the card's Resume, the page going out of sight and coming back.

/** The page as `main.ts` gives it: a level in play or not, the card's comings and goings, the encore's band. */
function page(opts: { playing?: boolean; band?: boolean } = {}) {
  const log: string[] = [];
  const p = {
    playing: opts.playing ?? true,
    band: opts.band ?? false,
    log,
    may: (look: boolean) => look || p.playing,
    up: () => log.push("up"),
    down: () => log.push("down")
  };
  return { p, halting: createHalt({ may: p.may, up: p.up, down: p.down, band: () => p.band }) };
}

/** The bar's button as the page has it: something pressed, with a name. */
function button() {
  const b = Object.assign(new EventTarget(), {
    attrs: {} as Record<string, string>,
    setAttribute(k: string, v: string) {
      b.attrs[k] = v;
    },
    press() {
      b.dispatchEvent(new Event("click"));
    }
  });
  return b;
}

/** The loop: frames, each asking whether the game steps; the steps it gave. */
const run = (h: { go(): boolean }, frames: number) => {
  let steps = 0;
  for (let i = 0; i < frames; i++) if (h.go()) steps++;
  return steps;
};

describe("the pause on touch (order 85)", () => {
  const words = { pause: "Pause", resume: "Resume" };

  test("a press on the pause button holds the steps, and Resume lets them go after a beat", () => {
    const { p, halting } = page();
    const b = button();
    wirePause(b, halting, words);
    expect(b.attrs["aria-label"]).toBe("Pause");
    expect(run(halting, 30)).toBe(30);
    b.press();
    expect(halting.halt).toBe("paused");
    expect(p.log).toEqual(["up"]);
    // Its name is what a press does now.
    expect(b.attrs["aria-label"]).toBe("Resume");
    // Held: no step in ten seconds of frames.
    expect(run(halting, 600)).toBe(0);
    expect(halting.held).toBe(true);
    // The card's Resume: the beat, the world still, then the steps again.
    halting.resume();
    expect(p.log).toEqual(["up", "down"]);
    expect(halting.halt).toBe(null);
    expect(halting.held).toBe(true);
    expect(run(halting, RESUME_BEAT)).toBe(0);
    expect(halting.held).toBe(false);
    expect(run(halting, 30)).toBe(30);
  });

  test("the same button, pressed again, goes on: one press there and one back", () => {
    const { halting } = page();
    const b = button();
    const label = wirePause(b, halting, words);
    b.press();
    expect(run(halting, 100)).toBe(0);
    b.press();
    expect(halting.halt).toBe(null);
    expect(b.attrs["aria-label"]).toBe("Pause");
    expect(run(halting, RESUME_BEAT + 10)).toBe(10);
    // Paused some other way (Escape, the page hidden), the page relabels it.
    halting.pause();
    label();
    expect(b.attrs["aria-label"]).toBe("Resume");
  });

  test("the beat is about a third of a second, and none while the encore's band plays (its notes are on the level's clock)", () => {
    expect(RESUME_BEAT / 60).toBeGreaterThan(0.25);
    expect(RESUME_BEAT / 60).toBeLessThan(0.45);
    const { halting } = page({ band: true });
    halting.pause();
    halting.resume();
    expect(halting.held).toBe(false);
    expect(run(halting, 5)).toBe(5);
  });

  test("never over a card, the map, an arrival or a flight: a press there does nothing", () => {
    const { p, halting } = page({ playing: false });
    const b = button();
    wirePause(b, halting, words);
    b.press();
    expect(halting.halt).toBe(null);
    expect(p.log).toEqual([]);
    expect(b.attrs["aria-label"]).toBe("Pause");
    expect(run(halting, 10)).toBe(10);
  });

  test("the page going out of sight pauses it; coming back does not go on (a press does)", () => {
    const { halting } = page();
    // `visibilitychange` (hidden) and `blur` both call the pause; twice is once.
    expect(halting.pause()).toBe(true);
    expect(halting.pause()).toBe(false);
    // Visible again, focused again: nothing calls resume.
    expect(run(halting, 120)).toBe(0);
    expect(halting.halt).toBe("paused");
  });

  test("a broken step is not a pause: Resume does not lift it, the loop stays held, and starting the level again does", () => {
    const { halting } = page();
    expect(halting.broke()).toBe(true);
    expect(halting.broke()).toBe(false);
    halting.resume();
    expect(halting.halt).toBe("broken");
    expect(run(halting, 10)).toBe(0);
    // A pause cannot come over it.
    expect(halting.pause()).toBe(false);
    // The level opened anew (Start again, R, To the map): lifted, no beat.
    expect(halting.lift()).toBe(true);
    expect(run(halting, 3)).toBe(3);
  });

  test("Start again on the pause's card: the level opens anew, the pause and its beat lifted at once", () => {
    const { halting } = page();
    halting.pause();
    halting.resume();
    expect(halting.held).toBe(true);
    halting.pause();
    expect(halting.lift()).toBe(true);
    expect(halting.held).toBe(false);
    expect(halting.lift()).toBe(false);
  });
});

describe("the page has the pause where the restart was (order 85)", () => {
  const html = readFileSync(new URL("../../index.html", import.meta.url), "utf8");

  test("the bar has a pause button and no restart; the card has Start again, To the map and the sound, Resume first", () => {
    expect(html).toContain('id="pause"');
    expect(html).not.toContain('id="restart"');
    const at = (id: string) => html.indexOf(`id="${id}"`);
    for (const id of ["finish-again", "finish-map", "finish-sound"]) expect(at(id)).toBeGreaterThan(at("finish-on"));
    expect(at("finish-again")).toBeLessThan(at("finish-map"));
    expect(at("finish-map")).toBeLessThan(at("finish-sound"));
    // The pause comes before the sound in the bar, as the restart did.
    expect(at("pause")).toBeLessThan(at("mute"));
  });

  test("its words in both languages", () => {
    for (const l of ["nb", "en"] as const) {
      const t = strings(l);
      for (const w of [t.pause, t.resume, t.startAgain, t.pausedTitle, t.pausedKeys]) expect(w.length).toBeGreaterThan(0);
      // The keys' line names R, which still starts again at once.
      expect(t.pausedKeys).toContain("R");
    }
  });
});

describe("the page's own guard (order 90, #199)", () => {
  test("an error the page threw in a handler, a timer, a promise or a file's own code is broken", () => {
    for (const e of [new Error("x"), new TypeError("Cannot read properties of undefined (reading 'loadKart')"), new ReferenceError("feel is not defined"), new RangeError("x"), new SyntaxError("Unexpected token")])
      expect(broken(e, "https://larshansen.no/viking/assets/feel-AbC.js"), e.message).toBe(true);
    expect(broken(new Error("x"))).toBe(true);
  });

  test("a refusal of the browser's, a file that did not come, what is not an error and what an extension threw are not", () => {
    for (const e of [
      new DOMException("play() failed because the user didn't interact with the document first.", "NotAllowedError"),
      new DOMException("The request is not allowed by the user agent", "NotAllowedError"),
      new DOMException("The operation was aborted.", "AbortError"),
      new TypeError("Failed to fetch dynamically imported module: https://larshansen.no/viking/assets/feel-AbC.js"),
      new TypeError("error loading dynamically imported module: https://larshansen.no/viking/assets/feel-AbC.js"),
      new TypeError("Importing a module script failed."),
      new TypeError("Failed to fetch"),
      new TypeError("Load failed"),
      new TypeError("NetworkError when attempting to fetch resource."),
      new Error("Unable to preload CSS for /viking/assets/maze-AbC.css"),
      "a string",
      null,
      undefined,
      { message: "an object" }
    ])
      expect(broken(e), String(e)).toBe(false);
    expect(broken(new Error("x"), "chrome-extension://abc/content.js")).toBe(false);
    expect(broken(new Error("x"), "safari-web-extension://abc/content.js")).toBe(false);
    expect(broken(new Error("x"), "moz-extension://abc/content.js")).toBe(false);
  });

  test("the page listens for both, and each file it loads by itself and never waits on falls to the guard", () => {
    const main = readFileSync(new URL("../main.ts", import.meta.url), "utf8");
    expect(main).toContain('window.addEventListener("error", (e) => fell(e.error, e.filename));');
    expect(main).toContain('window.addEventListener("unhandledrejection", (e) => fell(e.reason));');
    for (const f of ["loadKart", "loadFeel", "loadPad"]) expect(main).toContain(`void ${f}().catch(fell);`);
    // Each file fetched and never waited on: on one line ending in the guard, or (the light file) over several.
    const fetched = main.split("\n").filter((l) => /void import\(/.test(l));
    expect(fetched.length).toBeGreaterThanOrEqual(2);
    expect(main).toContain("idle(() => void walking().catch(fell));");
    for (const l of fetched) expect(l.trim(), l).toMatch(/, fell\);$|\.then\($/);
    expect(main).toContain("early.splice(0).forEach(([e, f]) => fell(e, f))),\n  fell\n);");
  });
});
