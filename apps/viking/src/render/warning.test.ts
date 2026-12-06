import { afterAll, describe, expect, test } from "bun:test";
import { ENEMY, ROLES } from "@larshansen/pixelkit/palette";
import { NATURAL } from "../alive/natural";
import { BUILT, loadLevel } from "../levels/index";
import { deltaE, parseColour } from "./fields";
import { FEW_FAR, NAMED_FAR, farFaults } from "./farrule";
import { sceneOf, type Walked, type WarningJob } from "./warning.walk";
import { workerPool } from "./workers";

// Harmless things keep off the warning red (order 33, item 2; ADR 0044). The warning red outlines what hurts and moves and
// stripes what hurts and is not an enemy; a harmless thing filled with a red near it says "this hurts" where nothing does.
// Order 32's chairlift chairs had a back of red slats 6.1 from it. Every level is drawn view by view as the page draws it, the
// things he meets (what carries him, the ledges on a beat, cannons, drums, flags, what stands in front), with the paint the page
// puts on what he stands on over them; what is left of them within 10 of the warning red may fill no more than a few pixels of
// a view, or it is named here with why (a dot, or what hurts). The props of the street's backdrop are held piece by piece in
// `alive/props.test.ts`.
//
// Since order 34 (Lars: "Scenery in the kit's red: move it off the red too") the scenery and the ground are held as well: the
// far, mid and near layers, the street's backdrop, the water and the tiles, drawn as the page draws them, each layer's colours
// washed toward the level's air by its haze as the page washes them (`render/haze.ts`), with what he meets and the paint over
// them; what is left within 10 of the warning red may fill no more than `FEW_SCENERY` pixels of a view, or it is named with
// why. His hat keeps the kit's red (he is not drawn here); what hurts keeps its own (named).
//
// Since order 68 every view is drawn in workers (`warning.worker.ts`, the drawing in `warning.walk.ts`), a scene a job, four side by side:
// on the suite's thread the walk through stand-in canvases left every file after it slower. What is drawn and measured, and what this
// file asserts, are as they were.

/** A few pixels: a light, a fleck, a mark. */
const FEW = 12;
/** A few pixels of scenery in a view: a rear light, a postbox, a door's knob, a stripe on a far sign. */
const FEW_SCENERY = 24;
/** The distance (CIEDE2000) within which a colour reads as the warning red. */
const NEAR = 10;

/** What may come within 10 of the warning red over more than a few pixels of a view, by level and colour, and why. */
const NAMED: Record<string, string> = {
  "holmenkollen #d9573a": "the spectators' red jackets at the outrun: a few pixels a person, many people",
  "holmenkollen #c8302b": "the spectators' red caps and scarves at the outrun: a few pixels a person",
  "slottet #c8302b": "the russ's red overalls in the parade: a few pixels a child",
  "korketrekkeren #c8332b": "the crossing's barrier: it hurts when it is down (a hazard, ADR 0044)"
};

/** The scenery that may come within 10 of the warning red over more than a few pixels of a view, by level and colour as drawn, and why. */
const NAMED_SCENERY: Record<string, string> = {
  "stortinget #e8262e": "the third rail's cover: it hurts, and is the warning red itself (ADR 0044)"
};

/**
 * The lights the levels register within this of the warning red (CIEDE2000) must be named here, and none may come within
 * `NEAR` (order 35: Bjørvika's crane lights stood 10.3 off it, outside the test by luck; now by name). After dusk a light is its
 * own colour over the dark (ADR 0054), so a red light reads as red as any fill.
 */
const CLOSE = 12;
const NAMED_LIGHTS: Record<string, string> = {
  "bjorvika #ff5a44": "the red light at each far crane's jib tip: real crane lights are red, a pixel each, far off, on a thing that does not hurt (10.3 off the warning red: the hue kept, order 35)"
};

const RED = parseColour(ENEMY.red)!.rgb;
type Most = Map<string, { n: number; at: string; who: Set<string> }>;
/** The lights a level registers within `CLOSE` of the warning red: by colour, how far off, and how many places register one. */
type Lit = Map<string, { d: number; n: number }>;
/** The workers, kept for this file's tests (each loads the game once) and ended after them. */
const POOL = workerPool(new URL("./warning.worker.ts", import.meta.url).href);
afterAll(() => POOL.close());
/** Every scene: the sixteen, the encore, and the line map with line 1 only and with every rune (order 44). */
const SCENES = [...BUILT.map((s) => s.id), "encore", "kart", "kart (every rune)"];
/** Every scene's walk, drawn in the workers once for every test that reads it (order 35: the tests share one walk). */
let WALKS: Promise<Map<string, { things: Most; scenery: Most; lights: Lit; far: Map<string, number> }>> | null = null;
function walks() {
  return (WALKS ??= POOL.run<WarningJob, Walked>(SCENES.map((id) => ({ part: "walk", id }))).then((got) => {
    const out = new Map<string, { things: Most; scenery: Most; lights: Lit; far: Map<string, number> }>();
    const most = (l: Walked["things"]): Most => new Map(l.map(([c, o]) => [c, { n: o.n, at: o.at, who: new Set(o.who) }]));
    SCENES.forEach((id, i) => out.set(id, { things: most(got[i].things), scenery: most(got[i].scenery), lights: new Map(got[i].lights), far: new Map(got[i].far) }));
    return out;
  }));
}
async function walked(id: string) {
  return (await walks()).get(id)!;
}

describe("harmless things keep off the warning red (order 33)", () => {
  test("what carries him, the ledges, cannons, drums, flags, what stands in front and every prop fill no more than a few pixels of a view within 10 of the warning red, but by name", async () => {
    const wrong: string[] = [];
    const table: string[] = [];
    const used = new Set<string>();
    for (const st of [...BUILT, { id: "encore" }]) {
      for (const [c, m] of (await walked(st.id)).things) {
        const key = `${st.id} ${c}`;
        const line = `${key} (${deltaE(parseColour(c)!.rgb, RED).toFixed(1)} from it): ${m.n} pixels at the most in a view (at ${m.at}), by ${[...m.who].join("; ")}`;
        table.push(line);
        if (m.n <= FEW) continue;
        if (NAMED[key]) used.add(key);
        else wrong.push(line);
      }
    }
    console.log(`Harmless things within ${NEAR} of the warning red, the most of each colour in a view of 320 x 200:\n  ${table.join("\n  ")}`);
    expect(wrong).toEqual([]);
    // A name no longer needed is taken out.
    expect(Object.keys(NAMED).filter((k) => !used.has(k))).toEqual([]);
  }, 300_000);

  test("the scenery and the ground, washed by their haze as the page draws them, fill no more than a few pixels of a view within 10 of the warning red, but by name (order 34)", async () => {
    const wrong: string[] = [];
    const table: string[] = [];
    const used = new Set<string>();
    for (const st of [...BUILT, { id: "encore" }]) {
      for (const [c, m] of (await walked(st.id)).scenery) {
        const key = `${st.id} ${c}`;
        const line = `${key} (${deltaE(parseColour(c)!.rgb, RED).toFixed(1)} from it as drawn): ${m.n} pixels at the most in a view (at ${m.at}), by ${[...m.who].join("; ")}`;
        table.push(line);
        if (m.n <= FEW_SCENERY) continue;
        if (NAMED_SCENERY[key]) used.add(key);
        else wrong.push(line);
      }
    }
    console.log(`Scenery and ground within ${NEAR} of the warning red, the most of each colour in a view of 320 x 200:\n  ${table.join("\n  ")}`);
    expect(wrong).toEqual([]);
    expect(Object.keys(NAMED_SCENERY).filter((k) => !used.has(k))).toEqual([]);
  }, 300_000);

  test(`no light a level registers is within ${NEAR} of the warning red, and those within ${CLOSE} are named (order 35)`, async () => {
    const wrong: string[] = [];
    const used = new Set<string>();
    for (const st of [...BUILT, { id: "encore" }])
      for (const [c, l] of (await walked(st.id)).lights) {
        const key = `${st.id} ${c}`;
        if (l.d < NEAR) wrong.push(`${key}: ${l.d.toFixed(1)} from the warning red`);
        else if (NAMED_LIGHTS[key]) used.add(key);
        else wrong.push(`${key}: ${l.d.toFixed(1)} from the warning red, and not named`);
      }
    expect(wrong).toEqual([]);
    expect(Object.keys(NAMED_LIGHTS).filter((k) => !used.has(k))).toEqual([]);
  }, 300_000);

  // Order 38: the e-scooter, redrawn as a hire scooter as they stand about on Oslo's pavements, has a colour of its own when its
  // glamour breaks (no hire company's): it must not read as hurting (the warning red) nor as anything else that means something.
  test(`the e-scooter's own colours stand ${NEAR} or more off the warning red and off every role's colours`, () => {
    const rgb = (c: string) => parseColour(c)!.rgb;
    const wrong: string[] = [];
    for (const c of Object.values(NATURAL.scooter.ink)) {
      if (deltaE(rgb(c), RED) < NEAR) wrong.push(`${c}: ${deltaE(rgb(c), RED).toFixed(1)} from the warning red`);
      for (const [role, colours] of Object.entries(ROLES.COLOURS))
        for (const o of colours) if (deltaE(rgb(c), rgb(o)) < NEAR) wrong.push(`${c}: ${deltaE(rgb(c), rgb(o)).toFixed(1)} from ${role} ${o}`);
    }
    expect(wrong).toEqual([]);
  });
});

// Order 43 (the far view): what stands behind the play is never mistaken for what means something. Every colour the far, mid
// and near layers paint over a few pixels of a view, washed toward the level's air by its layer's haze and tinted as each sky
// tints it (`kit.pass`: the haze, then the tint), stands 10 or more off the warning red and the paint's yellow under every sky
// (both keep their light after dark), off what he takes, a boss's "now", the mark of things to use and the calm outline under
// every sky as each is seen then, and off his tunic's blue by day: the palette test's rule for a level's fields, held here for
// every far colour from a few pixels up, so a landmark drawn small cannot slip under it. Shares the walk above.
// The rule, its roles and its names are `render/farrule.ts`'s since order 65 (the upright frames hold it too, `render/upright.test.ts`).
describe("the far view keeps off what means something (order 43)", () => {
  test(`every colour of the far, mid and near layers over ${FEW_FAR} pixels of a view, as seen under every sky, stands ${NEAR} or more off the warning red, the paint and every role's colours, but by name`, async () => {
    const wrong: string[] = [];
    const used = new Set<string>();
    const least: Record<string, { d: number; at: string }> = {};
    for (const id of SCENES) farFaults(id, id.startsWith("kart") ? await sceneOf(id) : await loadLevel(id), (await walked(id)).far, wrong, used, least);
    console.log(`The far view's least distances from each role's colours:\n  ${Object.entries(least).map(([r, l]) => `${r}: ${l.d.toFixed(1)} at ${l.at}`).join("\n  ")}`);
    expect([...new Set(wrong)]).toEqual([]);
    expect(Object.keys(NAMED_FAR).filter((k) => !used.has(k))).toEqual([]);
  }, 300_000);

  // Order 44: the test above walks every view by day and tints what it finds as each sky tints it (the haze toward that sky's air,
  // then its tint, as the kit's `pass` does), rather than walking every view again under each sky. That is exact only while no far,
  // mid or near layer draws anything differently under another sky (a level's own dark and its lights are drawn after the passes
  // and held by `render/lights.test.ts`). Held here cheaply: every scene's three far layers drawn at five places along it under
  // each sky, their fills and copies recorded call by call, the same as by day.
  test("no far, mid or near layer draws differently under another sky, so the day's walk tinted is what every sky shows", async () => {
    const wrong: string[] = [];
    const got = await POOL.run<WarningJob, string[]>(SCENES.map((id) => ({ part: "skies", id })));
    SCENES.forEach((id, i) => wrong.push(...got[i].map((phase) => `${id} under ${phase}`)));
    expect(wrong).toEqual([]);
  }, 120_000);
});
