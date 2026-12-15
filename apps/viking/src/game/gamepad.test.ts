import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { GAMEPAD_WORDS } from "./gamepad";

// Order 97 (ADR 0079, #294, G17): the help line's words follow the last thing he played with. A pad pulled out lets go of what it held
// since order 87 (the kit's `input.test.ts`).
const page = readFileSync(new URL("../main.ts", import.meta.url), "utf8");
const light = readFileSync(new URL("../render/light.ts", import.meta.url), "utf8");

describe("a gamepad (order 97, #294)", () => {
  test("its words in both languages name the pad's own buttons, never a key, and say what the keys' words say", () => {
    for (const lang of ["en", "nb"] as const) {
      const w = GAMEPAD_WORDS[lang];
      for (const line of [w.help, w.level(true, true), w.sledge]) {
        expect(line).toMatch(/\bA\b/);
        expect(line).not.toMatch(/Space|[Mm]ellomrom|Shift|[Pp]iltast|Arrow| R /);
      }
      expect(w.level(false, false)).toBe(w.help);
      expect(w.level(true, false)).toMatch(/\bB\b/);
      expect(w.level(false, true).length).toBeGreaterThan(w.help.length);
    }
  });

  test("the page follows the last thing played with: the kind of the press a step took, a key, a touch on the pad, a gamepad's", () => {
    expect(page).toContain('let device: PressKind = touch ? "touch" : "key";');
    expect(page).toMatch(/const took = lit\?\.stepped\(tookAt === state\.steps\);\s*if \(took\) useDevice\(took\);/);
    expect(light).toMatch(/const kind = took \? pending\?\.kind : undefined;\s*pending = null;\s*return kind;/);
    // The help line's words and the pause card's keys are the device's, not the screen's.
    expect(page).toContain('const fingers = device === "touch";');
    expect(page).toContain('cardUp("paused", t.pausedTitle, device === "key" ? t.pausedKeys : "");');
    expect(page).not.toMatch(/if \(!touch\) help\.textContent/);
  });
});
