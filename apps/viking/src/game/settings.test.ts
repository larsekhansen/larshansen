import { describe, expect, test } from "bun:test";
import { DEFAULTS, PROGRESS_KEYS, SETTING_KEYS, VOLUME_KEYS, gainOf, movedVolume, shownVolume, keep, keepVolume, langOf, progressKeys, pulsesOn, read, readSettings, readVolume, reducedOf, startOver } from "./settings";

// Order 112 (ADR 0094): each setting kept and read under its own key, an old or broken store read as the defaults (today's game), and
// starting over clearing the progress and keeping the settings.
const from = (o: Record<string, string>) => (k: string) => o[k] ?? null;

/** A store as the browser's: its keys in order, `removeItem` and `setItem`. */
function storage(o: Record<string, string>) {
  const m = new Map(Object.entries(o));
  return {
    get length() {
      return m.size;
    },
    key: (i: number) => [...m.keys()][i] ?? null,
    removeItem: (k: string) => void m.delete(k),
    getItem: (k: string) => m.get(k) ?? null,
    setItem: (k: string, v: string) => void m.set(k, v),
    keys: () => [...m.keys()].sort()
  };
}

describe("the settings, kept and read", () => {
  test("nothing stored is today's game", () => {
    expect(readSettings(from({}))).toEqual(DEFAULTS);
    expect(DEFAULTS).toEqual({ lang: "device", motion: "device", vibration: "device", mono: "off" });
    expect(langOf("device", "nb")).toBe("nb");
    expect(langOf("device", "en")).toBe("en");
    expect(reducedOf("device", true)).toBe(true);
    expect(reducedOf("device", false)).toBe(false);
    expect(pulsesOn("device", false)).toBe(true);
    expect(pulsesOn("device", true)).toBe(false);
  });

  test("each choice read back", () => {
    const s = readSettings(from({ [SETTING_KEYS.lang]: "nb", [SETTING_KEYS.motion]: "full", [SETTING_KEYS.vibration]: "0" }));
    expect(s).toEqual({ lang: "nb", motion: "full", vibration: "off", mono: "off" });
    expect(readSettings(from({ [SETTING_KEYS.lang]: "en", [SETTING_KEYS.motion]: "less", [SETTING_KEYS.vibration]: "1" }))).toEqual({ lang: "en", motion: "less", vibration: "on", mono: "off" });
    expect(langOf("en", "nb")).toBe("en");
    expect(reducedOf("full", true)).toBe(false);
    expect(reducedOf("less", false)).toBe(true);
    expect(pulsesOn("on", true)).toBe(true);
    expect(pulsesOn("off", false)).toBe(false);
  });

  test("an old or broken store is the defaults", () => {
    for (const bad of ["", "NB", "nn", "{}", "true", "null", "less ", "2"])
      expect(readSettings(from({ [SETTING_KEYS.lang]: bad, [SETTING_KEYS.motion]: bad, [SETTING_KEYS.vibration]: bad }))).toEqual(DEFAULTS);
    expect(readSettings(() => {
      throw new Error("refused");
    }).lang).toBe("device");
  });

  test("kept, and the default kept as no key at all", () => {
    const s = storage({});
    const was = globalThis.localStorage;
    Object.defineProperty(globalThis, "localStorage", { value: s, writable: true, configurable: true });
    try {
      keep("lang", "en");
      keep("motion", "less");
      keep("vibration", "off");
      expect(s.keys()).toEqual(["viking.lang", "viking.motion", "viking.vibration"]);
      expect(readSettings()).toEqual({ lang: "en", motion: "less", vibration: "off", mono: "off" });
      keep("vibration", "on");
      expect(read("viking.vibration")).toBe("1");
      for (const k of ["lang", "motion", "vibration"] as const) keep(k, "device");
      expect(s.keys()).toEqual([]);
      expect(readSettings()).toEqual(DEFAULTS);
    } finally {
      Object.defineProperty(globalThis, "localStorage", { value: was, writable: true, configurable: true });
    }
  });
});

describe("starting over", () => {
  const all = {
    "viking.progress": '{"v":2,"cleared":["langkaia"]}',
    "viking.run": "{}",
    "viking.told": "1",
    "viking.quay": "1",
    "viking.gifts": "pole",
    "viking.ended": "1",
    "viking.crowned": "1",
    "viking.feather": "1",
    "viking.story": "[\"langkaia\"]",
    "viking.again": "1",
    "viking.featherGold": "1",
    "maze.records": "{}",
    "maze.reached": "3",
    "maze.ghost.1": "x",
    "maze.ghost.12": "y",
    "larshansen.muted": "1",
    "viking.muted": "0",
    "viking.music": "0",
    "viking.walk": "right",
    "viking.feel": "classic",
    "viking.help": "1",
    "viking.lang": "en",
    "viking.motion": "full",
    "viking.vibration": "0",
    "viking.musicVolume": "6",
    "viking.effectsVolume": "0",
    "something.else": "kept"
  };

  test("clears the progress and what was seen or won, keeps the settings", () => {
    const s = storage(all);
    const gone = startOver(s);
    expect(gone.sort()).toEqual([...PROGRESS_KEYS, "maze.ghost.1", "maze.ghost.12"].sort());
    expect(s.keys()).toEqual(
      ["larshansen.muted", "something.else", "viking.feel", "viking.help", "viking.lang", "viking.motion", "viking.music", "viking.muted", "viking.vibration", "viking.walk", "viking.musicVolume", "viking.effectsVolume"].sort()
    );
  });

  test("a fresh store loses nothing; a refused one is left as it is", () => {
    const s = storage({ "viking.walk": "right" });
    expect(startOver(s)).toEqual([]);
    expect(s.keys()).toEqual(["viking.walk"]);
    expect(startOver(null)).toEqual([]);
    const refusing = { length: 1, key: () => "viking.progress", removeItem: () => {
      throw new Error("refused");
    } };
    expect(startOver(refusing)).toEqual([]);
  });

  test("no setting's key is progress", () => {
    expect(progressKeys([...Object.values(SETTING_KEYS), ...Object.values(VOLUME_KEYS), "larshansen.muted", "viking.muted", "viking.music", "viking.walk", "viking.feel", "viking.help"])).toEqual([]);
  });
});

describe("the language reaches every word", () => {
  const read = (f: string) => require("node:fs").readFileSync(new URL(`../${f}`, import.meta.url), "utf8") as string;

  test("the page reads the choice before it words anything, and every lazy file asks the page's language, not the browser's", () => {
    const page = read("main.ts");
    const at = page.indexOf('const chose = store.get("viking.lang");');
    expect(at).toBeGreaterThan(0);
    expect(page).toContain('const lang = chose == "nb" || chose == "en" ? chose : browserLang();');
    // Nothing is worded before it: the first `strings(` and `putWords(` come after.
    expect(page.indexOf("strings(lang)")).toBeGreaterThan(at);
    expect(page.indexOf("putWords(lang")).toBeGreaterThan(at);
    expect(page.match(/browserLang\(\)/g)?.length).toBe(1);
    // The key the page reads is the one the card keeps.
    expect(SETTING_KEYS.lang).toBe("viking.lang");
    const { readdirSync } = require("node:fs") as typeof import("node:fs");
    const files = (dir: string): string[] =>
      readdirSync(new URL(`../${dir}`, import.meta.url), { withFileTypes: true }).flatMap((d) =>
        d.isDirectory() ? files(`${dir}${d.name}/`) : d.name.endsWith(".ts") && !d.name.endsWith(".test.ts") ? [`${dir}${d.name}`] : []
      );
    const asking = files("").filter((f) => f !== "main.ts" && /\bbrowserLang\(\)/.test(read(f)));
    // Only the choice's own reading (`langNow`) and the card's name for the device's language ask the browser.
    expect(asking.sort()).toEqual(["game/settings.ts", "render/settings.ts"]);
    expect(read("render/settings.ts").match(/browserLang\(\)/g)?.length).toBe(1);
    expect(read("render/settings.ts")).toContain("w.langDevice(NAME[browserLang()])");
  });
});

describe("a stepped page with the defaults", () => {
  test("nothing stored on a ?debug page: the motion is the page's own and nothing is put on", async () => {
    const { view } = await import("@larshansen/pixelkit/paint");
    const { putMotion } = await import("./settings");
    const was = { location: globalThis.location, matchMedia: globalThis.matchMedia, reduced: view.reduced };
    let listened = 0;
    Object.assign(globalThis, {
      location: { search: "?debug&steps=40" },
      matchMedia: () => ({ matches: true, addEventListener: () => void listened++ })
    });
    try {
      for (const r of [false, true]) {
        view.reduced = r;
        putMotion();
        expect(view.reduced).toBe(r);
      }
      // `&reduced` is less (the card's row says so).
      Object.assign(globalThis, { location: { search: "?debug&reduced&steps=40" } });
      view.reduced = false;
      putMotion();
      expect(view.reduced).toBe(true);
      // Asked (`&motionset=full`), the system's reduced motion is set aside.
      Object.assign(globalThis, { location: { search: "?debug&reduced&motionset=full" } });
      view.reduced = true;
      putMotion();
      expect(view.reduced).toBe(false);
      expect(listened).toBe(1);
    } finally {
      Object.assign(globalThis, { location: was.location, matchMedia: was.matchMedia });
      view.reduced = was.reduced;
    }
  });
});

describe("the two volumes (order 116, ADR 0097)", () => {
  test("ten steps each, 10 with nothing stored; the music's from 1 (its 0 is the choice), the effects' from 0; anything else 10", () => {
    expect(readVolume("music", from({}))).toBe(10);
    expect(readVolume("effects", from({}))).toBe(10);
    expect(readVolume("music", from({ "viking.musicVolume": "3" }))).toBe(3);
    expect(readVolume("effects", from({ "viking.effectsVolume": "0" }))).toBe(0);
    for (const bad of ["0", "11", "-1", "2.5", "", "loud", " 4"]) expect(readVolume("music", from({ "viking.musicVolume": bad }))).toBe(10);
    for (const bad of ["11", "-1", "2.5", "x"]) expect(readVolume("effects", from({ "viking.effectsVolume": bad }))).toBe(10);
    expect(readVolume("music", () => {
      throw new Error("refused");
    })).toBe(10);
  });

  test("kept, 10 as no key; read back", () => {
    const s = storage({});
    const was = globalThis.localStorage;
    Object.defineProperty(globalThis, "localStorage", { value: s, writable: true, configurable: true });
    try {
      keepVolume("music", 4);
      keepVolume("effects", 0);
      expect(s.keys()).toEqual(["viking.effectsVolume", "viking.musicVolume"]);
      expect([readVolume("music"), readVolume("effects")]).toEqual([4, 0]);
      keepVolume("music", 10);
      keepVolume("effects", 10);
      expect(s.keys()).toEqual([]);
    } finally {
      Object.defineProperty(globalThis, "localStorage", { value: was, writable: true, configurable: true });
    }
  });

  test("a step's gain: full at 10 (the game as it was), 12 dB down at 5, nothing at 0, each step a like change", () => {
    expect(gainOf(10)).toBe(1);
    expect(20 * Math.log10(gainOf(5))).toBeCloseTo(-12.04, 2);
    expect(gainOf(0)).toBe(0);
    for (let i = 1; i < 10; i++) expect(gainOf(i + 1)).toBeGreaterThan(gainOf(i));
    expect(gainOf(12)).toBe(1);
  });
});

describe("the three choices and the volumes agree (order 116, ADR 0097)", () => {
  test("a row shows 0 (off) where the choice silences its part, else its step", () => {
    expect([0, 1, 2].map((c) => shownVolume("music", 7, c))).toEqual([7, 0, 0]);
    expect([0, 1, 2].map((c) => shownVolume("effects", 7, c))).toEqual([7, 7, 0]);
  });

  test("the music at 0 is effects only, its level kept as 10; moved up from there it is all again; the effects leave the choice", () => {
    expect(movedVolume("music", 0, 0)).toEqual({ step: 10, choice: 1 });
    expect(movedVolume("music", 1, 1)).toEqual({ step: 1, choice: 0 });
    expect(movedVolume("music", 6, 0)).toEqual({ step: 6, choice: 0 });
    expect(movedVolume("music", 11, 0)).toEqual({ step: 10, choice: 0 });
    expect(movedVolume("effects", 0, 0)).toEqual({ step: 0, choice: 0 });
    expect(movedVolume("effects", 4, 1)).toEqual({ step: 4, choice: 1 });
    // The switch off: nothing changes the choice.
    expect(movedVolume("music", 0, 2).choice).toBe(2);
    expect(movedVolume("music", 5, 2).choice).toBe(2);
  });

  test("the pause card's button and the music's row say the same, whichever moved last", async () => {
    const h = await import("./score/heard");
    const was = h.musicOff;
    const heard: boolean[] = [];
    const hook = h.musicHook.on;
    h.musicHook.on = (off) => void heard.push(off);
    try {
      h.musicTo(true, false);
      expect(h.choiceOf(false)).toBe(1);
      expect(shownVolume("music", 7, h.choiceOf(false))).toBe(0);
      const up = movedVolume("music", 3, h.choiceOf(false));
      h.musicTo(up.choice === 1, false);
      expect(h.choiceOf(false)).toBe(0);
      expect(shownVolume("music", up.step, h.choiceOf(false))).toBe(3);
      // The site's switch over both: nothing, and both rows off.
      expect(h.choiceOf(true)).toBe(2);
      expect([shownVolume("music", 3, 2), shownVolume("effects", 9, 2)]).toEqual([0, 0]);
      // The synth's music told each time (feel's file moves it).
      expect(heard).toEqual([true, false]);
    } finally {
      h.musicHook.on = hook;
      h.musicTo(was, false);
    }
  });
});

describe("Mono (order 119, ADR 0099)", () => {
  test("off unless chosen; kept as 1, off kept as no key; read back; kept by starting over", () => {
    expect(readSettings(from({})).mono).toBe("off");
    expect(readSettings(from({ [SETTING_KEYS.mono]: "1" })).mono).toBe("on");
    expect(readSettings(from({ [SETTING_KEYS.mono]: "yes" })).mono).toBe("off");
    const s = storage({});
    const was = globalThis.localStorage;
    Object.defineProperty(globalThis, "localStorage", { value: s, writable: true, configurable: true });
    try {
      keep("mono", "on");
      expect(s.keys()).toEqual(["viking.mono"]);
      expect(readSettings().mono).toBe("on");
      expect(startOver(s)).toEqual([]);
      expect(s.keys()).toEqual(["viking.mono"]);
      keep("mono", "off");
      expect(s.keys()).toEqual([]);
    } finally {
      Object.defineProperty(globalThis, "localStorage", { value: was, writable: true, configurable: true });
    }
  });
});
