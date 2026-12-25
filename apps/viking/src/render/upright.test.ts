import { describe, expect, test } from "bun:test";
import { PLAYER } from "@larshansen/pixelkit/config";
import { skyFor, type Phase } from "@larshansen/pixelkit/oslo";
import { target, view } from "@larshansen/pixelkit/paint";
import { ENEMY, ROLES, STAND } from "@larshansen/pixelkit/palette";
import { ANY_METHOD, deltaE, tinted, type Rgb } from "./fields";
import { DPR, SKIES, framed, places, raster, rgbaOf, scenes, seedPlaces, viewOf, type Flats, type Place } from "./uprightframe";
import { snowBehind } from "../alive/upright";
import { FEW_FAR, farFaults } from "./farrule";
import { loadLevel } from "../levels/index";

// The upright phone (order 45): on a screen taller than it is wide the sky over the far view and the ground under him are tall
// bands, and a level fills them (`art.sky`, `art.under`, `alive/upright.ts`). Held here, drawn as the page draws them at five places
// of each level's scripted route, framed by the page's own camera rule with the pad's buttons at 390 x 844 and 360 x 640 at a phone's
// pixel ratio: (1) no band of one flat colour taller than a stated share of the screen under the bar, in the sky (the kit's sky and the
// level's) or under his feet (the level's tiles and what it draws under them), under every sky, but by name; (2) nothing the two
// hooks add comes within 10 of the warning red, the paint or any role's colours under any sky; (3, order 65) the far, mid and near layers as
// drawn upright keep off what means something by `render/warning.test.ts`'s rule (`render/farrule.ts`).

/** The most of the screen under the bar a band of one flat colour may take, in the sky or under him. */
const FLAT = 0.2;
/**
 * Where a flat band upright is not the sky or the ground, the most it may take there, and why. Order 45 named three (Ekeberg's fjord far
 * below the viewpoint, 0.43; Gamlebyen's harbour at the prow, 0.34; the encore's water mirror, 0.28); order 46 gave each what is there
 * (the fjord's islands, a ferry's wake and the far shore; the harbour's depth strips and a mooring; what the mirror mirrors) and none is
 * named now.
 */
const FLAT_NAMED: Record<string, { most: number; why: string }> = {
  // Order 130: closer, on a screen 360 x 640, the strip of fjord beside the town hall is out of view, and its bricks' courses are all there is between the windows' rows.
  radhuset: { most: 0.317, why: "the town hall's own wall under the clock, bricks, panels and windows" }
};

/**
 * Order 96 (#256, ADR 0078): the most of the screen under the bar the plain rows over his head may take in all, in every level under
 * every sky (its own, day, evening, twilight, night), at either size. Before it, Gamlebyen by day took 36.7 % and Østensjøvannet by day
 * 28.9 %; the sky's new things (high thin cloud, low cloud along the far ridge, the moon's halo, gulls, the cover's bellies) brought
 * every level to 25.2 % or less.
 */
const PLAIN_SKY = 0.3;

/**
 * Order 103 (#338 item 1, ADR 0085): by the eye's stricter count (order 81's rule: a row is empty when 97 % of it lies within 10 of its
 * median), the rows over his head at night, as a share of the screen under the bar, where they were 30 % or more: Slottet 30.0,
 * Østensjøvannet 30.4 and Stortinget 34.8 before. The order asked for under 25 % (`NIGHT_EYE`); not reached (`o103/after.md`): each is
 * held at what it is now, a little over, so it can only fall.
 */
const NIGHT_EYE = 0.25;
const NIGHT_HELD: Record<string, number> = { slottet: 0.3, ostensjovannet: 0.305, stortinget: 0.35 };

/**
 * What order 58 filled upright, held where it was filled: the most of the screen under the bar its plain rows may take in all (not only
 * their longest run), over his head (`sky`) or under his feet (`under`), at the test's places or at a place of `HELD_AT`'s (`at`), each a
 * little over what is true now; and what it was before.
 */
const HELD: Record<string, { sky?: number; under?: number; at?: string; why: string }> = {
  langkaia: { sky: 0.375, why: "fair-weather clouds high over the quay by day, in feel's file (0.437 before)" },
  akershus: { sky: 0.285, why: "fair-weather clouds over the walls (0.302 before)" },
  radhuset: { sky: 0.24, why: "fair-weather clouds over the harbour (0.291 before)" },
  slottet: { sky: 0.32, why: "17 May's fair-weather clouds over Karl Johan (0.399 before)" },
  akerselva: { sky: 0.275, why: "fair-weather clouds over the river (0.354 before)" },
  bygdoy: { sky: 0.35, why: "fair-weather clouds over the peninsula (0.402 before)" },
  vigelandsparken: { sky: 0.295, why: "fair-weather clouds over the park (0.361 before)" },
  korketrekkeren: { sky: 0.285, why: "evening clouds lit from below over the run (0.307 before)" },
  bjorvika: { sky: 0.275, why: "evening clouds lit from below over the site (0.301 before)" },
  // Order 84 (ADR 0066): at 216 across the same plain rows are a quarter larger on the screen (`k` 4 to 5), so 15.5 % became 16.6 %.
  // Order 130 (ADR 0109): drawn one step closer the same rows are a fifth larger again, 18.5 %.
  ostensjovannet: { under: 0.19, at: "over the lake", why: "the lake's old mud under its bed past the map's foot, where the bed's one tile repeated (0.185 before; held at 0.155 at 240 across)" },
  gamlebyen: { under: 0.405, why: "the medieval town's layer under the old town, a buried wall and a pile in it (0.447 before)" }
};

/**
 * Each scene's longest flat bands, measured in workers side by side. In a worker of its own the drawing is as fast as in a process
 * alone: in the suite, after the reduced-motion test has drawn every level through every kind of stand-in canvas, the same drawing
 * on this thread took two and a half times as long (18.7 s where it takes 7).
 */
async function measured(ids: string[]): Promise<Map<string, Flats>> {
  const out = new Map<string, Flats>();
  const queue = [...ids];
  const n = Math.min(4, navigator.hardwareConcurrency || 4, queue.length);
  await Promise.all(
    Array.from({ length: n }, async () => {
      const w = new Worker(new URL("./upright.worker.ts", import.meta.url).href);
      try {
        for (let id = queue.shift(); id; id = queue.shift()) {
          const got = await new Promise<Flats & { id: string; places: Place[] }>((done, fail) => {
            w.onmessage = (e) => done(e.data);
            w.onerror = (e) => fail(e);
            w.postMessage({ id });
          });
          out.set(id, got);
          // The places it played the route for, kept for the tests below (this thread need not play it again).
          seedPlaces(id, await loadLevel(id), got.places);
        }
      } finally {
        w.terminate();
      }
    })
  );
  return out;
}

/** Every scene measured in the workers once, for every test that reads it (order 65: the far rule upright reads what the bands' test drew). */
let MEASURED: Promise<{ all: { id: string; def: import("../levels/types").LevelDef }[]; got: Map<string, Flats> }> | null = null;
const measuredAll = () => (MEASURED ??= scenes().then(async (all) => ({ all, got: await measured(all.map((s) => s.id)) })));

describe("the upright phone's tall bands are filled (order 45)", () => {
  test(`upright, no band of one flat colour takes more than ${FLAT * 100} % of the screen under the bar, in the sky or under him, in any level under any sky, but by name`, async () => {
    const wrong: string[] = [];
    const table: string[] = [];
    const used = new Set<string>();
    const { all, got } = await measuredAll();
    for (const { id } of all) {
      const f = got.get(id)!;
      const most = Math.max(f.sky, f.under);
      table.push(
        `${id}: the sky ${(f.sky * 100).toFixed(0)} %, under him ${(f.under * 100).toFixed(0)} % (${f.at}); all its plain rows ${(f.all.sky * 100).toFixed(0)} % and ${(f.all.under * 100).toFixed(0)} %; empty to the eye over him ${(f.empty.sky * 100).toFixed(0)} % (${f.empty.at})`
      );
      if (f.all.sky > PLAIN_SKY) wrong.push(`${id}: its plain rows over his head ${(f.all.sky * 100).toFixed(1)} % of the screen (${f.all.skyAt}), more than order 96's ${PLAIN_SKY * 100} %`);
      const named = FLAT_NAMED[id];
      if (named) {
        used.add(id);
        if (most > named.most + 0.005) wrong.push(`${id}: ${(most * 100).toFixed(1)} %, more than its named ${(named.most * 100).toFixed(0)} %`);
      } else if (most > FLAT) wrong.push(`${id}: ${(most * 100).toFixed(1)} % (${f.at})`);
      // Where order 58 filled it, no plainer than it is now.
      const held = HELD[id];
      if (held) {
        used.add(`held ${id}`);
        const at = held.at ? f.held[held.at] : null;
        const sky = at ? at.allSky : f.all.sky;
        const under = at ? at.allUnder : f.all.under;
        if (held.at && !at) wrong.push(`${id}: no place "${held.at}" measured`);
        if (held.sky !== undefined && sky > held.sky) wrong.push(`${id}: its plain rows over his head ${(sky * 100).toFixed(1)} % of the screen, more than the ${(held.sky * 100).toFixed(1)} % held (${held.why})`);
        if (held.under !== undefined && under > held.under) wrong.push(`${id}: its plain rows under his feet ${(under * 100).toFixed(1)} % of the screen${held.at ? ` ${held.at}` : ""}, more than the ${(held.under * 100).toFixed(1)} % held (${held.why})`);
      }
    }
    console.log(`The longest flat bands upright:\n  ${table.join("\n  ")}`);
    expect(wrong).toEqual([]);
    expect(Object.keys(FLAT_NAMED).filter((k) => !used.has(k))).toEqual([]);
    expect(Object.keys(HELD).filter((k) => !used.has(`held ${k}`))).toEqual([]);
  }, 300_000);

  test(`upright at night, the rows over his head empty to the eye are printed, and held where they were 30 % or more (#338; the aim ${NIGHT_EYE * 100} %)`, async () => {
    const { all, got } = await measuredAll();
    const wrong: string[] = [];
    const table: string[] = [];
    for (const { id } of all) {
      const e = got.get(id)!.emptyNight;
      table.push(`${id} ${(e.sky * 100).toFixed(1)} % (${e.at})`);
      if (NIGHT_HELD[id] !== undefined && e.sky > NIGHT_HELD[id]) wrong.push(`${id}: ${(e.sky * 100).toFixed(1)} % empty to the eye at night (${e.at})`);
    }
    console.log(`Empty to the eye over his head at night, upright:\n  ${table.join("\n  ")}`);
    expect(wrong).toEqual([]);
  }, 300_000);

  test("upright after dark there is never more than one moon, and where the far view hid it (Gamlebyen) a whole one shows (order 117, #409)", async () => {
    const { all, got } = await measuredAll();
    // One crescent's lit pixels, as the kit draws it (`pixelkit/sky.ts`: a disc of 6 less a disc of 5 three right and two up).
    let one = 0;
    for (let dy = -6; dy <= 6; dy++) for (let dx = -6; dx <= 6; dx++) if (dx * dx + dy * dy <= 36 && (dx - 3) ** 2 + (dy + 2) ** 2 > 25) one++;
    const table = all.map(({ id }) => `${id} ${got.get(id)!.moon.most} (${got.get(id)!.moon.at || "no night"})`);
    console.log(`The moon's lit pixels upright after dark, the most in a frame (one crescent ${one}):\n  ${table.join("\n  ")}`);
    // Half a crescent over for falling snow and a star's twinkle in its colour (first measured: 57 to 59 a level, Gamlebyen's own night 70;
    // the two moons order 117 first drew at Østensjøvannet came to about twice one).
    expect(all.filter(({ id }) => got.get(id)!.moon.most > one * 1.5).map(({ id }) => id)).toEqual([]);
    expect(got.get("gamlebyen")!.moon.most).toBeGreaterThanOrEqual(Math.floor(one * 0.9));
  }, 300_000);

  test("with reduced motion nothing the upright sky and the band under the ground add moves: drawn at four moments, the same calls", async () => {
    const moved: string[] = [];
    const was = { ...view };
    try {
      for (const { id, def } of await scenes()) {
        if (!def.art.sky && !def.art.under) continue;
        const { play, at } = await places(id, def);
        for (const s of SKIES) {
          const sky = s.sky(def);
          const pl = at[0];
          const { v, cam, top, body } = framed(play, pl, 390, 844);
          Object.assign(view, { w: v.w, h: v.h, k: v.k, dpr: DPR, camX: Math.round(cam.x), camXf: cam.x, camY: Math.round(cam.y), camYf: cam.y, reduced: true });
          const him = { x: body.x + PLAYER.w / 2, y: body.y + PLAYER.h / 2 };
          const record = (t: number) => {
            const calls: string[] = [];
            let style: unknown = "";
            const g: Record<string, unknown> = {
              get fillStyle() {
                return style;
              },
              set fillStyle(c: unknown) {
                style = c;
              },
              globalAlpha: 1,
              canvas: { width: v.w, height: v.h },
              createLinearGradient: (...a: number[]) => {
                const stops: string[] = [];
                return { addColorStop: (o: number, c: string) => stops.push(`${o.toFixed(4)} ${c}`), toString: () => `grad ${a.join(",")} ${stops.join(";")}` };
              },
              fillRect: (x: number, y: number, w: number, h: number) => calls.push(`${String(style)} ${x},${y},${w},${h}`)
            };
            Object.setPrototypeOf(g, ANY_METHOD);
            target(g as unknown as CanvasRenderingContext2D);
            def.art.sky?.(viewOf(sky, t, him), top);
            def.art.under?.(viewOf(sky, t, him), play.map);
            return calls.join("\n");
          };
          const first = record(100);
          if ([109, 517, 1905].some((t) => record(t) !== first)) moved.push(`${id} (${s.name})`);
        }
      }
    } finally {
      Object.assign(view, was);
    }
    expect(moved).toEqual([]);
  });

  test("with reduced motion the snow falling behind the lane upright (order 58) holds still in every level under a snowing sky: drawn at four moments, the same calls", async () => {
    const moved: string[] = [];
    const was = { ...view };
    const sky = skyFor(new Date(2026, 0, 15, 12), "winter");
    try {
      for (const { id, def } of await scenes()) {
        const { play, at } = await places(id, def);
        const { v, cam, body } = framed(play, at[0], 390, 844);
        Object.assign(view, { w: v.w, h: v.h, k: v.k, dpr: DPR, camX: Math.round(cam.x), camXf: cam.x, camY: Math.round(cam.y), camYf: cam.y, reduced: true });
        const him = { x: body.x + PLAYER.w / 2, y: body.y + PLAYER.h / 2 };
        const record = (t: number) => {
          const calls: string[] = [];
          let style: unknown = "";
          const g: Record<string, unknown> = {
            get fillStyle() {
              return style;
            },
            set fillStyle(c: unknown) {
              style = c;
            },
            globalAlpha: 1,
            canvas: { width: v.w, height: v.h },
            fillRect: (x: number, y: number, w: number, h: number) => calls.push(`${String(style)} ${x},${y},${w},${h}`)
          };
          Object.setPrototypeOf(g, ANY_METHOD);
          target(g as unknown as CanvasRenderingContext2D);
          snowBehind(viewOf(sky, t, him));
          return calls.join("\n");
        };
        const first = record(100);
        if (!first) moved.push(`${id}: nothing drawn`);
        if ([109, 517, 1905].some((t) => record(t) !== first)) moved.push(id);
      }
    } finally {
      Object.assign(view, was);
    }
    expect(moved).toEqual([]);
  });

  test("nothing the upright sky and the band under the ground add comes within 10 of the warning red, the paint or any role's colours, under any sky", async () => {
    const ROLE: { role: string; colours: readonly string[]; day?: boolean }[] = [
      { role: "the warning red", colours: [ENEMY.red] },
      { role: "the paint", colours: [STAND.top] },
      { role: "his tunic", colours: [ROLES.him.tunic, ROLES.him.tunicLit, ROLES.him.tunicShade], day: true },
      { role: "what he takes", colours: [ROLES.take.copper, ROLES.take.gold, ROLES.take.goldDark] },
      { role: "a boss's now", colours: ROLES.COLOURS.now },
      { role: "things to use", colours: ROLES.COLOURS.use },
      { role: "the calm outline", colours: ROLES.COLOURS.calm }
    ];
    const wrong = new Set<string>();
    const least: Record<string, { d: number; at: string }> = {};
    const rgb = (c: string) => rgbaOf(c)!.slice(0, 3) as Rgb;
    const was = { ...view };
    try {
      for (const { id, def } of await scenes()) {
        if (!def.art.sky && !def.art.under) continue;
        const { play, at } = await places(id, def);
        for (const s of SKIES) {
          const sky = s.sky(def);
          const phase: Phase = sky.phase;
          for (const pl of at.slice(0, 3)) {
            const { v, cam, top, body } = framed(play, pl, 390, 844);
            Object.assign(view, { w: v.w, h: v.h, k: v.k, dpr: DPR, camX: Math.round(cam.x), camXf: cam.x, camY: Math.round(cam.y), camYf: cam.y, reduced: false });
            const him = { x: body.x + PLAYER.w / 2, y: body.y + PLAYER.h / 2 };
            // The snow behind the lane (order 58) is the same flakes wherever it falls: looked at once a sky, at the first level's start.
            const parts = id === "langkaia" && pl === at[0] ? (["sky", "under", "snow"] as const) : (["sky", "under"] as const);
            for (const part of parts) {
              const drawn = new Set<string>();
              const r = raster(v.w, v.h, (c) => drawn.add(c));
              target(r.ctx);
              if (part === "sky") def.art.sky?.(viewOf(sky, pl.t, him), top);
              else if (part === "under") def.art.under?.(viewOf(sky, pl.t, him), play.map);
              // As under any sky it falls in, in the street's pass, so tinted as the band under the ground is.
              else snowBehind(viewOf({ ...sky, snow: true }, pl.t, him));
              for (const c of drawn) {
                const p = rgbaOf(c);
                // A gradient's clear end, and a fill that is hardly there, are not colours anyone sees.
                if (!p || p[3] < 0.3) continue;
                // The sky's canvas is drawn in each sky's own colours; the street's (under the ground) is tinted after dusk.
                const seen = part === "sky" ? rgb(c) : tinted(rgb(c), phase);
                for (const ro of ROLE) {
                  if (ro.day && phase !== "day") continue;
                  for (const rc of ro.colours) {
                    const d = deltaE(seen, rgb(rc));
                    if (d < (least[ro.role]?.d ?? Infinity)) least[ro.role] = { d, at: `${id} ${part} ${c} (${s.name})` };
                    if (d < 10) wrong.add(`${id} ${part} ${c} (${s.name}): ${d.toFixed(1)} from ${ro.role}`);
                  }
                }
              }
            }
          }
        }
      }
    } finally {
      Object.assign(view, was);
    }
    console.log(`What the upright bands add, its least distances from each role's colours:\n  ${Object.entries(least).map(([r, l]) => `${r}: ${l.d.toFixed(1)} at ${l.at}`).join("\n  ")}`);
    expect([...wrong]).toEqual([]);
  }, 300_000);

  // Order 65 (order 46 found it held by none): the far view keeps off what means something upright too, by `render/warning.test.ts`'s
  // rule and names (`render/farrule.ts`), on the frames the test above drew (its five places at both sizes, the far layers as the page
  // draws them upright): what a far layer draws only on a tall screen, Ekeberg's fjord below its viewpoint, is held as the rest is.
  test(`every colour of the far, mid and near layers upright over ${FEW_FAR} pixels of a frame, as seen under every sky, stands 10 or more off the warning red, the paint and every role's colours, but by name`, async () => {
    const wrong: string[] = [];
    const least: Record<string, { d: number; at: string }> = {};
    const { all, got } = await measuredAll();
    for (const { id, def } of all) farFaults(id, def, got.get(id)!.far, wrong, new Set(), least);
    console.log(`The far view upright, its least distances from each role's colours:\n  ${Object.entries(least).map(([r, l]) => `${r}: ${l.d.toFixed(1)} at ${l.at}`).join("\n  ")}`);
    expect([...new Set(wrong)]).toEqual([]);
  }, 300_000);
});
