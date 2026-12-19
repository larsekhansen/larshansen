import { describe, expect, test } from "bun:test";
import { CARD_AUTO, CARD_GRACE, answers, arriveAfterClear, cardActions, cardGoes, cardKey, cardTap } from "./card";
import { clearLevel, fresh, isOpen } from "./progress";
import { BUILT, ORDER } from "../levels/index";
import { kartMap, lineTwoOpen, stationX, GATE_COL } from "../levels/kart";
import { PLAYER, TILE } from "@larshansen/pixelkit/config";
import { readFileSync } from "node:fs";
import { HELP_HEARTS, LIVES, againAtBoss, goesOnFrom, newPlay } from "./play";
import { OVER_WORDS, overSaid } from "../render/finish";
import { LANGKAIA } from "../levels/langkaia";

// The card at a level's end (ADR 0037): after a rune it takes him out to the map, at the station he
// cleared; a Game over keeps "Try again".

describe("the card after a rune", () => {
  test("has one action, to the map: no way to play the level again from it", () => {
    expect(cardActions("clear")).toEqual(["map"]);
  });

  test("a Game over, and a level that did not come, keep trying again and the map", () => {
    expect(cardActions("over")).toEqual(["again", "map"]);
    expect(cardActions("failed")).toEqual(["again", "map"]);
  });

  test("a game that broke (order 78, G83) starts the level again or goes to the map; a pause resumes, starts again, goes to the map or turns the sound (order 85)", () => {
    expect(cardActions("broken")).toEqual(["again", "map"]);
    expect(cardActions("paused")).toEqual(["resume", "again", "map", "sound"]);
    // Only the card after a rune is answered by any key: not these.
    for (const kind of ["broken", "paused"] as const) expect(cardKey(kind, "x", false, CARD_GRACE * 10)).toBe(false);
  });

  test("any key newly pressed takes him out, once the card has been up a moment", () => {
    for (const key of [" ", "ArrowRight", "ArrowUp", "Enter", "Escape", "r", "x", "m"]) expect(cardKey("clear", key, false, CARD_GRACE)).toBe(true);
    // A key still held from the run, repeating, or pressed as he took the rune, is no answer.
    expect(cardKey("clear", "ArrowRight", true, 200)).toBe(false);
    expect(cardKey("clear", " ", false, CARD_GRACE - 1)).toBe(false);
    // Moving the focus, or a modifier alone, is not an answer either.
    for (const key of ["Tab", "Shift", "Control", "Alt", "Meta"]) expect(cardKey("clear", key, false, 100)).toBe(false);
  });

  test("a tap on the game waits as a key does (order 92): the tap after the one that cut the rune's flight short does not go through", () => {
    expect(cardTap("clear", CARD_GRACE - 1)).toBe(false);
    expect(cardTap("clear", CARD_GRACE)).toBe(true);
    for (const kind of ["over", "failed", "paused", "broken", null] as const) expect(cardTap(kind, 100)).toBe(false);
    // What answers is what answers the card: a new press of anything but the focus and the modifiers.
    expect(answers(" ", false)).toBe(true);
    expect(answers(" ", true)).toBe(false);
    expect(answers("Shift", false)).toBe(false);
  });

  test("keys do not take him from a Game over card or a failed level's: there he chooses", () => {
    expect(cardKey("over", " ", false, 100)).toBe(false);
    expect(cardKey("failed", "Enter", false, 100)).toBe(false);
    expect(cardKey(null, "Enter", false, 100)).toBe(false);
  });

  test("goes by itself after six seconds, but not under reduced motion, where it waits for him", () => {
    expect(CARD_AUTO).toBe(6 * 60);
    expect(cardGoes("clear", CARD_AUTO - 1, false)).toBe(false);
    expect(cardGoes("clear", CARD_AUTO, false)).toBe(true);
    expect(cardGoes("clear", 100000, true)).toBe(false);
    expect(cardGoes("over", 100000, false)).toBe(false);
  });

  test("he arrives on the map at the station he just cleared, with the next one open ahead of him", () => {
    let p = fresh();
    for (const [i, st] of BUILT.entries()) {
      p = clearLevel(p, st.id, 60000, false).progress;
      const at = ORDER.indexOf(arriveAfterClear(st.id));
      expect(at).toBe(ORDER.indexOf(st.id));
      const next = i + 1 < ORDER.length ? i + 1 : null;
      if (next === null) continue;
      expect(isOpen(p, ORDER, next)).toBe(true);
      // Ahead of him: to the right, and with no gate between (line 2's gate is gone once Vålerenga is cleared).
      expect(stationX(next)).toBeGreaterThan(stationX(at));
      if (stationX(at) < GATE_COL * TILE && stationX(next) > GATE_COL * TILE) {
        expect(lineTwoOpen(p)).toBe(true);
        expect(kartMap(lineTwoOpen(p)).some((row) => row[GATE_COL] === "F")).toBe(false);
      }
    }
  });
});

// Order 106 (ADR 0088, #376, #377): a Game over that starts the level again (help off, away from a boss) offers help beside trying
// again: a button of the card's own kind, between "Try again" and "To the map", that turns help on and goes on from the flag. Where he
// goes on anyway (in a boss's fight, ADR 0017; with help on) there is no offer. Keys reach it as the other buttons (Tab, Enter, Space; it is
// a button in the card's row), and a gamepad's cross and A since order 106 (`cardPad` in `render/feel.ts`).
describe("a Game over offers help (order 106)", () => {
  /** Langkaia over with its first flag reached (the rules' own Game over is `rules.test.ts`'s: here what the card makes of it). */
  const over = (help: boolean) => {
    const p = newPlay(LANGKAIA, { lives: 1, help });
    p.save = { ...p.flags[0] };
    p.lives = 0;
    p.run.state = "over";
    return p;
  };

  test("its actions: trying again, help, the map; without the offer as before, and no other card offers it", () => {
    expect(cardActions("over", true)).toEqual(["again", "help", "map"]);
    expect(cardActions("over")).toEqual(["again", "map"]);
    for (const kind of ["clear", "failed", "broken", "paused"] as const) expect(cardActions(kind, true)).toEqual(cardActions(kind));
  });

  test("offered where the level would start again, and pressed it goes on from the flag with help on: five hearts, three lives", () => {
    const p = over(false);
    expect(p.run.state).toBe("over");
    // Nowhere to go on from: the level again, so the card offers help (feel's file's words, `overSaid`).
    expect(goesOnFrom(p)).toBeNull();
    expect(overSaid(p, "en")).toEqual([undefined, "Go on with help"]);
    expect(overSaid(p, "nb")).toEqual([undefined, "Fortsett med hjelp"]);
    // Pressed: help on (as the map's control turns it), then the card's way on.
    p.help = true;
    againAtBoss(p);
    expect([p.run.state, p.lives, p.hearts]).toEqual(["running", LIVES, HELP_HEARTS]);
    expect(Math.abs(p.body.x + PLAYER.w / 2 - p.flags[0].x)).toBeLessThan(12);
    expect(p.body.y + PLAYER.h).toBe(p.flags[0].bottom);
  });

  test("not offered where he goes on: with help on, its own line, and in a boss's fight the bench's", () => {
    const p = over(true);
    expect(goesOnFrom(p)).not.toBeNull();
    expect(overSaid(p, "en")).toEqual([OVER_WORDS.en.help]);
    p.overAtBoss = true;
    expect(overSaid(p, "nb")).toEqual([OVER_WORDS.nb.boss]);
  });

  test("the page: a button in the card's row of buttons, after trying again and before the map, hidden until a Game over shows it", () => {
    const html = readFileSync(new URL("../../index.html", import.meta.url), "utf8");
    const row = html.slice(html.indexOf('<span class="actions">'), html.indexOf("</span>", html.indexOf('<span class="actions">')));
    const ids = [...row.matchAll(/<button type="button"[^>]*id="([\w-]+)"/g)].map((m) => m[1]);
    expect(ids.indexOf("finish-help")).toBeGreaterThan(ids.indexOf("finish-on"));
    expect(ids.indexOf("finish-help")).toBeLessThan(ids.indexOf("finish-map"));
    expect(row).toMatch(/<button type="button" id="finish-help" hidden><\/button>/);
    // In the keys' order (no tabindex taking it out), and of the card's buttons' kind: the row's rules are its, no class of its own.
    expect(row).not.toMatch(/id="finish-help"[^>]*tabindex/);
    const page = readFileSync(new URL("../main.ts", import.meta.url), "utf8");
    expect(page).toContain("finishHelp.hidden = !(finishHelp.textContent = offer);");
    expect(page).toContain('finishHelp.onclick = () => ($("assist").click(), restartLevel());');
  });
});
