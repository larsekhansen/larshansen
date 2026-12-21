import { describe, expect, test } from "bun:test";
import { DEFAULTS, PROGRESS_KEYS, SETTING_KEYS, keep, langOf, progressKeys, pulsesOn, read, readSettings, reducedOf, startOver } from "./settings";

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
    expect(DEFAULTS).toEqual({ lang: "device", motion: "device", vibration: "device" });
    expect(langOf("device", "nb")).toBe("nb");
    expect(langOf("device", "en")).toBe("en");
    expect(reducedOf("device", true)).toBe(true);
    expect(reducedOf("device", false)).toBe(false);
    expect(pulsesOn("device", false)).toBe(true);
    expect(pulsesOn("device", true)).toBe(false);
  });

  test("each choice read back", () => {
    const s = readSettings(from({ [SETTING_KEYS.lang]: "nb", [SETTING_KEYS.motion]: "full", [SETTING_KEYS.vibration]: "0" }));
    expect(s).toEqual({ lang: "nb", motion: "full", vibration: "off" });
    expect(readSettings(from({ [SETTING_KEYS.lang]: "en", [SETTING_KEYS.motion]: "less", [SETTING_KEYS.vibration]: "1" }))).toEqual({ lang: "en", motion: "less", vibration: "on" });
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
    Object.defineProperty(globalThis, "localStorage", { value: s, configurable: true });
    try {
      keep("lang", "en");
      keep("motion", "less");
      keep("vibration", "off");
      expect(s.keys()).toEqual(["viking.lang", "viking.motion", "viking.vibration"]);
      expect(readSettings()).toEqual({ lang: "en", motion: "less", vibration: "off" });
      keep("vibration", "on");
      expect(read("viking.vibration")).toBe("1");
      for (const k of ["lang", "motion", "vibration"] as const) keep(k, "device");
      expect(s.keys()).toEqual([]);
      expect(readSettings()).toEqual(DEFAULTS);
    } finally {
      Object.defineProperty(globalThis, "localStorage", { value: was, configurable: true });
    }
  });
});

describe("starting over", () => {
  const all = {
    "viking.progress": '{"v":2,"cleared":["langkaia"]}',
    "viking.run": "{}",
    "viking.told": "1",
    "viking.gifts": "pole",
    "viking.ended": "1",
    "viking.crowned": "1",
    "viking.feather": "1",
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
    "something.else": "kept"
  };

  test("clears the progress and what was seen or won, keeps the settings", () => {
    const s = storage(all);
    const gone = startOver(s);
    expect(gone.sort()).toEqual([...PROGRESS_KEYS, "maze.ghost.1", "maze.ghost.12"].sort());
    expect(s.keys()).toEqual(
      ["larshansen.muted", "something.else", "viking.feel", "viking.help", "viking.lang", "viking.motion", "viking.music", "viking.muted", "viking.vibration", "viking.walk"].sort()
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
    expect(progressKeys([...Object.values(SETTING_KEYS), "larshansen.muted", "viking.muted", "viking.music", "viking.walk", "viking.feel", "viking.help"])).toEqual([]);
  });
});
