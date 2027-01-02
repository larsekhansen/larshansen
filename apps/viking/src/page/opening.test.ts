import { expect, test } from "bun:test";
import script from "../../../../docs/games/story/script.json";
import { ANSWER, WINGS } from "../raven/voices";
import { HEARD, SOUNDS } from "./first";
import { high } from "./high";
import { BEATS, CARRIES, CELS, COMES, DAWNS, HURRY, ON, SKIP, createOpening, first, wants } from "./opening";
import { SAYS, paintPage, type Painted } from "./openpainter";
import { ON as ONWARD } from "./said";

// The first page (order 158, ADR 0160).

const LANGS = ["nb", "en"] as const;
const yes = () => true;
/** Walked through by somebody who presses after `waits` steps of every picture. Gives the steps it took. */
const read = (waits: number, calm = false) => {
  const p = createOpening(calm);
  const seen: string[] = [p.id];
  for (let k = 1, up = 1; k < 20000; k++, up++) {
    const at = p.at;
    let went = p.step(yes);
    if (went !== "over" && p.at === at && up === waits) went = p.press();
    if (went === "over") return { k, seen };
    if (p.at !== at) seen.push(p.id), (up = 0);
  }
  throw new Error("never over");
};

test("its one line is the script's, to the letter", () => {
  const [[who, nb, en]] = (script as unknown as { id: string; say: [string, string, string][] }[]).find((q) => q.id === "opening")!.say;
  expect([who, SAYS.nb, SAYS.en]).toEqual(["brother", nb, en]);
  expect(SKIP).toEqual({ nb: "Hopp over", en: "Skip" });
  expect<object>(ON).toEqual(ONWARD);
});
test("who does not see it is told of each picture and the line, and nobody's name, nor who will be gone", () => {
  for (const lang of LANGS) {
    for (const b of BEATS) expect(HEARD[b][lang].length).toBeGreaterThan(5);
    expect(HEARD.says[lang]).toContain(SAYS[lang]);
    expect(Object.values(HEARD).map((h) => h[lang]).join(" ")).not.toMatch(/hugin|munin|odin\b|loki|loke|bror|brother/i);
  }
});
test("he speaks with the voice he answers with later, and flies with his brother's wings", () => {
  expect(SOUNDS.says).toEqual(ANSWER);
  expect(SOUNDS.wings.slice(0, 2)).toEqual([...WINGS]);
});

test("every picture comes, in its order, for whoever presses soon, late, or at the wrong moment", () => {
  for (const waits of [1, 11, 12, 13, 60, 249, 250, 400, 900]) expect(read(waits < 12 ? 12 : waits).seen).toEqual([...BEATS]);
  // And with nothing that moves.
  expect(read(60, true).seen).toEqual([...BEATS]);
});
test("nobody waits long: pressed on as soon as it can be, it is over in seven seconds, and a press in the lights has them all on within a second", () => {
  expect(read(12).k / 60).toBeLessThan(7);
  const p = createOpening();
  for (let k = 0; k < 20; k++) p.step(yes);
  p.press();
  expect(p.id).toBe("lights");
  for (let k = 0; k < 20; k++) p.step(yes);
  p.press();
  let n = 0;
  const seen = new Set<string>();
  for (; p.id === "lights"; n++) p.step(yes), p.cels.forEach((c) => seen.add(c));
  expect(n).toBeLessThanOrEqual(Math.ceil(COMES / HURRY));
  // And he has still seen where the king went.
  expect([...CARRIES, "king.to"].filter((c) => !seen.has(c))).toEqual([]);
});
test("a press in a picture's first steps was for the one before; and one while he dives has him gone the sooner", () => {
  const p = createOpening();
  expect(p.press()).toBeNull();
  for (let k = 0; k < 30; k++) p.step(yes);
  expect(p.id).toBe("board");
  p.press();
  expect(p.press()).toBeNull();
  p.step(yes);
  expect([p.id, p.t]).toEqual(["lights", 1]);
  for (let k = 0; k < 2000 && p.id !== "dive"; k++) p.step(yes), p.t > 20 && p.press();
  for (let k = 0; k < 20; k++) p.step(yes);
  p.press();
  let n = 0;
  for (; p.id === "dive"; n++) p.step(yes);
  expect(n).toBeLessThan(20);
});
test("the time stands still till the picture is painted", () => {
  const p = createOpening();
  for (let k = 0; k < 50; k++) p.step(() => false);
  expect(p.t).toBe(0);
});
test("he who goes is not there after he has gone, and the king stands where he put it", () => {
  const p = createOpening();
  for (let k = 0; k < 2000 && p.id !== "morning"; k++) p.step(yes), p.t > 20 && p.press();
  for (let k = 0; k < 900; k++) {
    p.step(yes);
    expect(p.cels.some((c) => c.startsWith("his.") || c.startsWith("away."))).toBe(false);
    if (p.t > DAWNS) expect(p.cels).toContain("king.day");
  }
});

/** As the page gets them from a worker: what is handed over is gone from where it was. */
const painted = (w: number, h: number): Painted[] => {
  const out: Painted[] = [];
  for (const p of paintPage({ w, h, lang: "nb" })) out.push(structuredClone(p, { transfer: [p.px.buffer, ...("order" in p && p.order ? [p.order.buffer, p.upto!.buffer] : [])] }));
  return out;
};
const SCREENS = [[360, 780], [780, 360], [360, 640], [820, 1180]] as const;
test("everything a picture asks for is painted, on any screen; and the first picture first of all", () => {
  for (const [w, h] of SCREENS) {
    const got = painted(w, h);
    const cels = new Map(got.flatMap((p) => (p.is === "cel" ? [[p.cel as string, p]] : [])));
    expect([...cels.keys()].sort()).toEqual([...CELS].sort());
    for (const b of BEATS) for (const c of wants(b)) expect(cels.has(c)).toBe(true);
    // The ground and three pieces, and it is up.
    expect(got.slice(0, 1 + first("board").length).map((p) => (p.is === "ground" ? p.of : p.is === "cel" ? p.cel : p.n))).toEqual(["night", ...first("board")]);
    for (const p of got) {
      if (p.is === "ground") expect(p.px.length).toBe(w * h), expect(p.px.every((c) => c >>> 24 === 255)).toBe(true);
      // Each lies on the screen; what is as good as away is small, and is there.
      if (p.is === "cel") expect(p.x >= 0 && p.y >= 0 && p.x + p.w <= w && p.y + p.h <= h && p.w * p.h > 12).toBe(true);
    }
    // His line is a balloon and a bill, and not the whole picture once more.
    expect(cels.get("near.says")!.px.length).toBeLessThan(w * h * 0.5);
    // What comes by and by has all come at the last step, and each pixel once.
    for (const p of got) if (p.is === "ground" && p.order) {
      const before = got.find((q): q is Extract<Painted, { is: "ground" }> => q.is === "ground" && q.of === (p.of === "lights" ? "night" : "lights"))!.px.slice();
      for (const i of p.order) before[i] = p.px[i];
      expect(Bun.hash(before)).toBe(Bun.hash(p.px));
      expect(new Set(p.order).size).toBe(p.order.length);
      expect(p.order.length).toBeGreaterThan(w * h * 0.25);
      expect(p.upto![0]).toBe(0);
      expect(p.upto![p.of === "lights" ? COMES : DAWNS]).toBe(p.order.length);
    }
  }
}, 120000);
test("nobody's light falls on the Opera: it is the same when all the rest is on, and the quay under it is as on any day", () => {
  const [w, h] = [360, 780];
  const got = painted(w, h).filter((p): p is Extract<Painted, { is: "ground" }> => p.is === "ground");
  const [night, lights] = [got[0].px, got[1].px];
  const v = high({ x: 0, y: 0, w, h });
  const m = v.marks.find((q) => q.what === "opera")!;
  const k = (v.focal / m.z) * m.s!;
  const [cx, cy] = [v.X(v.cx + (v.focal * m.x) / m.z), v.Y(v.horizon + (v.focal * 100) / m.z)];
  let n = 0;
  for (let y = Math.round(cy - 12 * k); y < cy + 6 * k; y++) for (let x = Math.round(cx - 8 * k); x < cx + 28 * k; x++) if (night[y * w + x] !== lights[y * w + x]) n++;
  expect(n).toBe(0);
  // And most of the rest is another.
  let all = 0;
  for (let i = 0; i < night.length; i++) if (night[i] !== lights[i]) all++;
  expect(all / night.length).toBeGreaterThan(0.25);
}, 60000);
