import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { CLASSIC } from "@larshansen/pixelkit/config";
import { SNAPPY } from "@larshansen/pixelkit/snappy";
import { WALK_IN_STEPS } from "@larshansen/pixelkit/doors";
import { LOAD_STEPS } from "@larshansen/pixelkit/launcher";
import { launch } from "@larshansen/pixelkit/physics";
import type { Feel } from "@larshansen/pixelkit/config";
import { DASH_CANCEL, DASH_REST, KNOCK, SAFE_STEPS, SETTLE, newPlay, stepPlay, type PlayIntent } from "./play";
import { DECK } from "@larshansen/pixelkit/assist";
import { JUMP_KEPT, RAISE } from "./shield";
import { CARD_AUTO, CARD_GRACE } from "./card";
import { RESUME_BEAT } from "./pause";
import { ARRIVE_STEPS, DOOR_FADE_IN, DOOR_WALK, FLIGHT_BEAT, FLIGHT_STEPS } from "./locks";
import { BEAT, ENTRANCE } from "../alive/moments";
import { HOLDS } from "../render/feel";
import { LANGKAIA } from "../levels/langkaia";

// The cancel table (order 92, ADR 0074): `apps/viking/docs/DESIGN.md`, "Nothing in the way". Every backticked name followed by a number in
// it is a lock's length the code holds; this reads the table and holds each to the code, so neither can drift from the other.

const idle: PlayIntent = { left: false, right: false, jumpHeld: false, jumpPressed: false };

/** A knock from the side on Langkaia's flat ground: the steps until he stands again. */
function knock(feel: Feel): number {
  const p = newPlay(LANGKAIA, { start: { x: 700, bottom: 256 }, feel });
  for (let i = 0; i < 3; i++) stepPlay(p, idle);
  launch(p.body, -KNOCK.vx, -KNOCK.vy);
  let n = 0;
  do (stepPlay(p, idle), n++);
  while (!p.body.onGround && n < 100);
  return n;
}

const CODE: Record<string, number> = {
  "CLASSIC.dash.steps": CLASSIC.dash.steps,
  "SNAPPY.dash.steps": SNAPPY.dash.steps,
  "CLASSIC.jump.bufferSteps": CLASSIC.jump.bufferSteps,
  "SNAPPY.jump.bufferSteps": SNAPPY.jump.bufferSteps,
  DASH_CANCEL,
  DASH_REST,
  JUMP_KEPT,
  RAISE,
  "HOLDS.hit": HOLDS.hit,
  "HOLDS.stomp": HOLDS.stomp,
  "knock.classic": knock(CLASSIC),
  "knock.snappy": knock(SNAPPY),
  LOAD_STEPS,
  WALK_IN_STEPS,
  ARRIVE_STEPS,
  FLIGHT_STEPS,
  FLIGHT_BEAT,
  "SNAPPY.swing": SNAPPY.swing ?? 0,
  "SNAPPY.tap": SNAPPY.tap ?? 0,
  DECK,
  SETTLE,
  "door.walk": DOOR_WALK.draw + DOOR_WALK.open + DOOR_WALK.dark,
  "door.fadeIn": DOOR_FADE_IN,
  CARD_GRACE,
  CARD_AUTO,
  "BEAT.steps": BEAT.steps,
  "BEAT.least": BEAT.least,
  "ENTRANCE.steps": ENTRANCE.steps,
  "ENTRANCE.least": ENTRANCE.least,
  RESUME_BEAT,
  SAFE_STEPS
};

/** The table's lines, from its heading to the next. */
function table(): string {
  const doc = readFileSync(new URL("../../docs/DESIGN.md", import.meta.url), "utf8");
  const at = doc.indexOf("## Nothing in the way");
  expect(at).toBeGreaterThan(0);
  const end = doc.indexOf("\n## ", at + 5);
  return doc
    .slice(at, end)
    .split("\n")
    .filter((l) => l.startsWith("|"))
    .join("\n");
}

describe("the cancel table", () => {
  const rows = table();
  const named = [...rows.matchAll(/`([A-Za-z_.]+)` (\d+(?:\.\d+)?)/g)].map((m) => [m[1], Number(m[2])] as const);

  test("every lock's length in it is the code's", () => {
    expect(named.length).toBeGreaterThan(10);
    for (const [name, n] of named) {
      expect(name in CODE ? name : `${name}: not a length the test knows`).toBe(name);
      expect(`${name} ${CODE[name]}`).toBe(`${name} ${n}`);
    }
  });

  test("every length the code holds is in it", () => {
    for (const name of Object.keys(CODE)) expect(named.some(([n]) => n === name) ? name : `${name}: missing from the table`).toBe(name);
  });
});

describe("a press cuts the page's holds short (order 92)", () => {
  const page = readFileSync(new URL("../main.ts", import.meta.url), "utf8");
  test("the game pad is read before the arrival looks for a press, so its buttons cut it as keys and touch do", () => {
    // Not under the way in's beats (order 121, #388 item 4), which read the pad's buttons themselves: an arrival under them is behind
    // the card, and a pad's press there is the way in's.
    expect(page).toMatch(/stepStart\(state, scene\.play\.body, before\);\s*\/\/[^\n]*\n\s*if \(!story\?\.classList\.contains\("story"\)\) input\.pollPad\(\);\s*stepArrival\(\);/);
  });
  test("order 121 (#391 item 2): on touch the shield's moment, once staged, takes the help line's note of it down (its plate says it)", () => {
    expect(page).toMatch(/feel\?\.react\(p, ev, pole, abilities\.gold, known, device\);\s*(\/\/[^\n]*\n\s*)+if \(ev\.gift && feel\?\.moments\.told === "shield" && fingers\(\)\) \(help\.hidden = true\), \(state\.helpUntil = state\.steps\);/);
    // The note it takes down: keysLine's, shown in the same step as the gift (before the moment is staged).
    expect(page.indexOf("keysLine(p);\n  }")).toBeLessThan(page.indexOf("feel?.react(p, ev, pole"));
  });
  test("the arrival and the rune's flight read the presses the table names", () => {
    expect(page).toMatch(/const cut = ON\.arrive && PRESSES\.some\(\(k\) => input\.pressed\(k\)\);/);
    expect(page).toMatch(/const cut = ON\.flight && flown >= FLIGHT_BEAT && \(poked \|\| input\.pressed\("jump"\)\);/);
  });
});
