import { beforeEach, expect, test } from "bun:test";
import { newPlay, type Play } from "../game/play";
import { ENCORE } from "../levels/encore";
import { NABOLAGET } from "../levels/nabolaget";
import { BEATS, MEANT, createHomeward } from "../page/homeward";
import { createHome } from "./home";
import type { OnceKit } from "./once";

// The last show and the way home, once (order 157, ADR 0156): the page comes when he has gone and the card when the page has.

beforeEach(() => void Object.assign(globalThis, { location: { search: "" } }));

/** The scene over the level, with the page's own clock and no page. */
function laid(o: { ready?: boolean; p?: Play } = {}) {
  const home = createHomeward();
  const all = () => true;
  let [open, told, hushed, ready, leaves] = [false, 0, 0, o.ready ?? true, 0];
  const went = (w: ReturnType<typeof home.step>) => (w === "over" ? (open = false) : w && w !== "seen" && w !== "kept" && scene.turned(home.at), open);
  const over = {
    home, get ready() { return ready; }, get open() { return open; }, get at() { return home.at; },
    look() {}, begin() { open = true; home.begin(); scene.turned(0); }, press: () => void went(home.press()), step: () => open && went(home.step(all)), held: () => ({ left: false, right: false }), leave() { open = false; leaves++; }
  };
  const scene: ReturnType<typeof createHome> = createHome({ sound() {}, hush: () => void hushed++, mute() {}, say() {}, lang: () => "nb", over, told: () => void told++, still: false } as unknown as OnceKit);
  const p = o.p ?? newPlay(ENCORE);
  scene.visit(p);
  let down = false;
  const input = { pressed: (b: string) => b === "jump" && down } as unknown as Parameters<typeof scene.wait>[0];
  return {
    scene, home, p,
    press(k: boolean) { down = k; const held = scene.wait(input); down = false; return held; },
    close() { open = false; },
    ready(k: boolean) { ready = k; },
    get told() { return told; }, get hushed() { return hushed; }, get leaves() { return leaves; }
  };
}
/** Pressed as one does who has read it, till the page is at `id`, or closed. */
function read(l: ReturnType<typeof laid>, id?: (typeof BEATS)[number]) {
  for (let k = 0, stood = 0; k < 20000 && l.scene.open && l.home.id !== id; k++) {
    const may = l.home.word || l.home.turns;
    stood = may ? stood + 1 : 0;
    if (l.press(stood > MEANT.stood + 30)) stood = stood > MEANT.stood + 30 ? 0 : stood;
  }
}

test("when Loki has gone the page comes, and when it has gone the card; told when the last picture comes up", () => {
  const l = laid();
  let cards = 0;
  expect(l.scene.atEnd(() => void cards++)).toBe(true);
  l.scene.step(l.p, () => null);
  expect([l.scene.open, cards, l.told]).toEqual([true, 0, 0]);
  read(l, "cap");
  expect([l.home.id, cards, l.told]).toEqual(["cap", 0, 1]);
  read(l);
  // The level is let go again in the same step as the card is asked for, and it is asked for once.
  expect([l.scene.open, cards, l.told]).toEqual([false, 1, 1]);
  expect(l.press(false)).toBe(null);
  expect(cards).toBe(1);
});

test("there is no sound but the page's own till the wind is back, and then the level's music is let be", () => {
  const l = laid();
  l.scene.atEnd(() => {});
  l.scene.step(l.p, () => null);
  read(l, "wind");
  const was = l.hushed;
  expect(was).toBeGreaterThan(900);
  read(l, "cap");
  expect(l.hushed - was).toBeLessThan(3);
});

test("closed at any picture the card comes, and he has it to come, whole, unless he had seen the last", () => {
  for (const id of BEATS) {
    const l = laid();
    let cards = 0;
    l.scene.atEnd(() => void cards++);
    l.scene.step(l.p, () => null);
    read(l, id);
    expect(l.home.id).toBe(id);
    l.close();
    // (The page is not open; the next held step is the one that finds it out.)
    l.scene.step(l.p, () => null);
    expect([cards, l.told]).toEqual([1, id === "cap" ? 1 : 0]);
  }
});

test("a phone that has not painted it in four seconds gets the card, and the rest another time; and a level without it knows nothing of it", () => {
  const l = laid({ ready: false });
  let cards = 0;
  l.scene.atEnd(() => void cards++);
  for (let k = 0; k < 240; k++) l.scene.step(l.p, () => null);
  expect([cards, l.scene.open]).toEqual([0, false]);
  l.scene.step(l.p, () => null);
  expect([cards, l.scene.open, l.told]).toEqual([1, false, 0]);
  const other = laid({ p: newPlay(NABOLAGET) });
  expect(other.scene.atEnd(() => void cards++)).toBe(false);
  expect(cards).toBe(1);
});
