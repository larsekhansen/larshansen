import { afterAll, beforeAll, describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { ctx, target, view } from "@larshansen/pixelkit/paint";
import { TILE } from "@larshansen/pixelkit/config";
import { ENEMY, ROLES, STAND } from "@larshansen/pixelkit/palette";
import { TINT } from "@larshansen/pixelkit/paint";
import type { Phase } from "@larshansen/pixelkit/oslo";
import { skyFor } from "@larshansen/pixelkit/oslo";
import { drawSky } from "@larshansen/pixelkit/sky";
import { KIND, leap, windingUp, type Enemy } from "../game/enemies";
import { newPlay, type Play } from "../game/play";
import { playMoves, type Move } from "../game/bot";
import { SHIELD_RULES } from "../game/shield";
import { BUILT, loadLevel } from "../levels/index";
import * as ROUTES from "../levels/routes";
import type { LevelDef, View } from "../levels/types";
import { FIELD_SHARE, areaRecorder, backdropBand, colourBlind, deltaE, levelFields, levelPaint, mixRgb, parseColour, percentile, satVal, shares, tinted, type Painted, type Rgb } from "./fields";
import { airOf, hazeOf } from "./haze";
import { drawEnemy, drawShot } from "./pickups";
import { eyes, forgetShapes, freshRings, invaders, lastShape, outlined, type Sprite } from "./sprite";
import { LEANS, hueOf, leanFor } from "../alive/glamour";
import { clock, moving } from "../alive/parts";
import { drawnLook } from "../alive/natural";
import { RIM as HIM_RIM, RIM_ALPHA } from "./feel";

// Order 18 (ADR 0039), order 22 (ADR 0044): colour says what a thing is. What can hurt him is drawn from the enemy
// palette (`packages/pixelkit/src/swatches/enemy.ts`) and nothing else, outlined in its warning red, a quarter larger,
// its head where he lands on it; what moves and cannot hurt him just now is outlined in the calm pale; and no
// colour of the enemy palette is near a colour any level paints as a field.

const POLE = new Set(["akerselva", "nordmarka", "stortinget", "ekeberg", "nabolaget", "bygdoy", "vigelandsparken", "korketrekkeren", "ostensjovannet", "bjorvika", "gamlebyen"]);
const routeOf = (id: string) => (ROUTES as unknown as Record<string, Move[]>)[`${id.toUpperCase()}_ROUTE`];
const rgb = (c: string) => parseColour(c)!.rgb;
const viewOf = (p: Play): View => ({ sky: skyFor(new Date(2026, 5, 15, 12), "day"), t: p.t, alpha: 1, doors: new Map(), now: new Date(2026, 5, 15, 12), him: { x: p.body.x, y: p.body.y }, flourish: null, facing: p.body.facing, troll: p.troll, flags: [], enemies: p.enemies, boss: p.boss?.state ?? null, cleared: [], runeAt: p.runeAt, grounds: p.grounds?.state ?? null });

/** The enemy palette's colours, and the ones a body is drawn in (not the outline's red, the near-black, the eyes, or the pale of teeth and claws). */
const PALETTE_COLOURS = new Set<string>(Object.values(ENEMY));
const BODY = [...new Set([ENEMY.plum, ENEMY.plumLight, ENEMY.plumDark, ENEMY.orange, ENEMY.orangeLight, ENEMY.amber, ENEMY.poison, ENEMY.poisonLight, ENEMY.pink, ENEMY.white, ENEMY.whiteShade, ...ROLES.glamour])];
/** The glamour's neons that the enemy palette did not have before order 27 (ADR 0050): held as every body colour is. */
const NEW_NEONS = [ENEMY.hotPink, ENEMY.magenta, ENEMY.purple, ENEMY.purpleDark, ENEMY.blue, ENEMY.lime];

/**
 * The smallest difference (CIEDE2000) allowed between an enemy's body colour and a level's field, as each
 * is seen: by day as drawn; under the evening, twilight and night tints, the field tinted and the enemy
 * tinted with a quarter of its own light back over it (as `afterDark` draws it).
 */
const MIN_DELTA = 10;
/** A body and the red outline round it (order 22): by day, and as someone who cannot tell red from green sees them. */
const OFF_OUTLINE = 20;
const OFF_OUTLINE_BLIND = 10;

/**
 * This file leaves things as it found them (order 50). The enemy palette's walk draws every enemy through `outlined` on a stand-in
 * document, and each outline is noted for the frame's glow after dark (`invaders` in `./sprite`) and its shape kept. Until order 50
 * the stand-in went when that walk's tests ended and the outlines stayed noted: `night.test.ts`, run after this file in one process,
 * drew the lane's dark, whose glow over the dark walks the noted outlines, and made their glow with no document ("document is not
 * defined"); alone and in the full suite another file had forgotten them first. Now what was noted and kept goes with the stand-in
 * (`standInGone`), and at the end the view and the drawing target the file's tests set are put back as they were.
 */
const before = { document: (globalThis as { document?: unknown }).document, view: { ...view }, target: ctx(), clock: clock.t };
function standInGone() {
  freshRings();
  forgetShapes();
  clock.t = before.clock;
  const g = globalThis as { document?: unknown };
  if (before.document === undefined) delete g.document;
  else g.document = before.document;
  leanFor("");
}
afterAll(() => {
  Object.assign(view, before.view);
  target(before.target);
});

/** A canvas context that draws nothing: `outlined` paints its sprites on these, and the test reads what it noted. */
const fakeCtx = () => ({ fillStyle: "", globalCompositeOperation: "source-over", globalAlpha: 1, fillRect() {}, drawImage() {} });

/** Every shape `outlined` makes while drawing: its body rectangles (world pixels) and colours, and its outline's colour. */
interface Shape {
  rim: string;
  rects: { x: number; y: number; w: number; h: number; c: string }[];
}

/** Each sprite's glow after dark, as `glows` works it out (order 50), worked out once a sprite. */
const HUES = new WeakMap<Sprite, string>();
const hueOfSprite = (s: Sprite) => HUES.get(s) ?? (HUES.set(s, hueOf(s)), HUES.get(s)!);
/** The glow of the largest shape outlined since `freshRings` that glows (one in the warning red), or null. */
function glowDrawn(): string | null {
  let best: Sprite | null = null;
  invaders((s) => {
    if (!best || s.shape.width * s.shape.height > best.shape.width * best.shape.height) best = s;
  });
  return best ? hueOfSprite(best) : null;
}

/** Draws one enemy (or a shot) through `outlined`, as the page does (with the outline the page gives it), and returns the shape it made. */
function drawn(draw: () => void, who?: object, rim?: string): Shape | null {
  target(fakeCtx() as unknown as CanvasRenderingContext2D);
  freshRings();
  outlined(draw, who, rim);
  const s = lastShape();
  if (!s.colours.length) return null;
  return { rim: s.rim, rects: s.colours.map((c, i) => ({ x: s.rects[i * 4] + view.camX, y: s.rects[i * 4 + 1] + view.camY, w: s.rects[i * 4 + 2], h: s.rects[i * 4 + 3], c })) };
}

describe("what can hurt him: the enemy palette", () => {
  const seen = new Map<string, { colours: Set<string>; tops: { top: number; box: number; level: string; t: number }[] }>();
  const shotColours = new Map<string, Set<string>>();
  const withEyes = new Set<string>();
  /** Outlines that were not what the thing's state says: red round what is calm, the calm pale round what is not. */
  const wrongRim: string[] = [];
  const calmSeen = new Set<string>();
  /** The largest share of a look's pixels in a neon near a role (the purple, its dark, the electric blue, the magenta). */
  const accentShare = new Map<string, number>();
  const NEAR_ROLE_COLOURS = new Set<string>([ENEMY.purple, ENEMY.purpleDark, ENEMY.blue, ENEMY.magenta]);
  /** Order 50: each enemy's and boss's glow after dark in each of its states as the route finds it (thing -> state -> glows). */
  const glowsSeen = new Map<string, Map<string, Set<string>>>();
  const glowSeen = (thing: string, state: string, hue: string | null) => {
    if (!hue) return;
    const st = glowsSeen.get(thing) ?? glowsSeen.set(thing, new Map()).get(thing)!;
    (st.get(state) ?? st.set(state, new Set()).get(state)!).add(hue);
  };

  beforeAll(async () => {
    // A document whose canvases draw nothing.
    (globalThis as Record<string, unknown>).document = {
      createElement() {
        const c = { width: 0, height: 0, ctx: fakeCtx(), getContext: () => c.ctx };
        return c;
      }
    };
    Object.assign(view, { camX: 0, camY: 0, camXf: 0, camYf: 0, w: 4000, h: 4000, reduced: false });
    for (const st of BUILT) {
      const def = await loadLevel(st.id);
      const p = newPlay(def, { pole: POLE.has(def.id), shield: SHIELD_RULES, hasShield: def.rune > 10 });
      // As the page draws it: in its level's lean (order 27).
      leanFor(def.id);
      const look = (e: Enemy) => {
        if (!e.alive) return;
        // As the page draws it (`foe` in main.ts): the calm pale while it cannot hurt him, the warning red while it can.
        const shape = drawn(() => void (def.art.enemy?.(e, viewOf(p)) || drawEnemy(e, p.t)), e, e.calm ? ROLES.calm : ENEMY.warning);
        // As it is drawn: a figure of its place's own under its own name (order 47, `drawAs`).
        const name = `${drawnLook(e.def)}${e.def.kind === "thrower" && e.def.look === "gull" ? " (thrower)" : ""}`;
        const s = seen.get(name) ?? { colours: new Set<string>(), tops: [] };
        seen.set(name, s);
        if (!shape) return;
        // Calm: as the rules say, or (a guard still a statue before the first step) as its drawing says.
        const isCalm = !!e.calm || (def.id === "gamlebyen" && e.def.look === "guard" && !e.n);
        if (shape.rim !== (isCalm ? ROLES.calm : ENEMY.warning)) wrongRim.push(`${name} in ${def.id} at step ${p.t}: ${shape.rim} while ${isCalm ? "calm" : "not calm"}`);
        // What is calm (a statue as stone, a guard still a statue, a sledger pulled off) is drawn in its own colours.
        if (isCalm) {
          calmSeen.add(name);
          return;
        }
        for (const r of shape.rects) s.colours.add(r.c);
        // Its glow after dark in the state it is in (order 50): winding up, in its leap or under the water, moving or still.
        const state = windingUp(e, p.t) ? "winding up" : e.def.kind === "jumper" ? (leap(e, p.t).up > 0 ? "leaping" : "under") : moving(e) ? "moving" : "still";
        glowSeen(`${name} #${p.enemies.indexOf(e)} in ${def.id}`, state, glowDrawn());
        // How much of it is a neon that sits near a role (order 27): an accent only.
        let near = 0;
        let all = 0;
        for (const r of shape.rects) {
          all += r.w * r.h;
          if (NEAR_ROLE_COLOURS.has(r.c)) near += r.w * r.h;
        }
        if (all) accentShare.set(`${name} (${def.id})`, Math.max(accentShare.get(`${name} (${def.id})`) ?? 0, near / all));
        if (eyes(e).length) withEyes.add(name);
        // Where the picture's head is, over the box, against the box's top (where he lands): not while a
        // thrower's arm is up (its arm and what it throws are over its head then).
        const box = { x: e.x - e.w / 2, y: e.y - e.h, w: e.w };
        const over = shape.rects.filter((r) => r.x < box.x + box.w && r.x + r.w > box.x);
        if (KIND[e.def.kind].stomp && !windingUp(e, p.t) && over.length) s.tops.push({ top: Math.min(...over.map((r) => r.y)), box: box.y, level: def.id, t: p.t });
      };
      playMoves(p, routeOf(def.id), {
        max: 60 * 300,
        until: (q) => {
          if (q.t % 7 === 0) {
            // The frames' clock as the page sets it each frame (`shadows` in `render/feel.ts`): a flyer beats its wings by it.
            clock.t = q.t;
            q.enemies.forEach(look);
            // The troll and the bosses (order 50: their glow after dark in each phase, the largest shape they outline).
            target(fakeCtx() as unknown as CanvasRenderingContext2D);
            if (q.troll) {
              freshRings();
              def.art.troll?.(q.troll, viewOf(q));
              glowSeen(`the troll in ${def.id}`, `${q.troll.phase}, ${q.troll.hits} hits`, glowDrawn());
            }
            if (q.boss) {
              freshRings();
              def.art.boss?.(q.boss.state, viewOf(q));
              const b = q.boss.state as { phase?: string; hits?: number };
              glowSeen(`the boss of ${def.id}`, `${b.phase}, ${b.hits} hits`, glowDrawn());
            }
            for (const sh of q.shots) {
              const name = q.enemies[sh.by]?.def.look ?? "?";
              const shape = drawn(() => void (def.art.shot?.(sh, viewOf(q)) || drawShot(sh)));
              const set = shotColours.get(name) ?? new Set<string>();
              shotColours.set(name, set);
              for (const r of shape?.rects ?? []) set.add(r.c);
              if (shape && shape.rim !== ENEMY.warning) wrongRim.push(`${name}'s shot in ${def.id}: ${shape.rim}`);
            }
          }
          return false;
        }
      });
    }
  }, 120_000);

  afterAll(standInGone);

  // Order 50: a glow keeps one colour through a state. `alive/natural.test.ts` holds it on the census (every look's still and moving
  // frames in every level); here, as the route finds them with the frames' clock running, what the census does not draw: a wind-up of
  // two frames (the nesting gull rising off its nest beat its wings, and its glow went from one neon to the other), the frames a look
  // picks by the clock or the distance between the census's moments, and the troll and the bosses in each phase (the plough's chasing
  // stage lights made its pink stripe and its lime the commonest in turn).
  test("every enemy, the troll and the bosses glow in one colour through each state as the route finds them (order 50)", () => {
    const changing: string[] = [];
    for (const [thing, states] of glowsSeen) for (const [state, hues] of states) if (hues.size > 1) changing.push(`${thing}, ${state}: ${[...hues].join(" ")}`);
    expect([...glowsSeen.keys()].filter((k) => k.startsWith("the ")).length).toBe(3);
    expect(glowsSeen.size).toBeGreaterThan(150);
    expect(changing).toEqual([]);
  });

  // Order 27 (ADR 0050): the glamour. Every level's lean is the glamour's colours and nothing else, and every level has one.
  test("every level leans its invaders within the glamour's family: its two neons and its bodies' plum are the family's", () => {
    const strays: string[] = [];
    for (const st of BUILT) {
      if (!LEANS[st.id]) strays.push(`${st.id}: no lean`);
      for (const [from, to] of Object.entries(LEANS[st.id] ?? {})) if (!PALETTE_COLOURS.has(from) || !ROLES.glamour.includes(to)) strays.push(`${st.id}: ${from} to ${to}`);
    }
    expect(strays).toEqual([]);
  });

  // The neons near a role, by name, with what keeps them apart besides colour; each is an accent, never most of a body.
  const NEAR_ROLE: Record<string, { role: string; shape: string }> = {
    [ENEMY.purple]: { role: "now", shape: "the boss's tell comes on and goes with its act, on a boss; the purple is an invader's sheen, crest or lean, under its red outline" },
    [ENEMY.purpleDark]: { role: "now", shape: "as the purple: a shade, under the red outline" },
    [ENEMY.blue]: { role: "him", shape: "his tunic is on the one person with a helmet and cape; the electric blue is a sheen or a mark on an invader, under its red outline" },
    [ENEMY.magenta]: { role: "now", shape: "the boss's tell is on a boss; magenta is a fire's or a mark's, under the red outline" }
  };
  const ACCENT_MOST = 0.25;
  test(`the glamour's neons: each new one ${MIN_DELTA} or more from every role, those within 15 of one named with the shape that keeps them apart, and never more than a quarter of a figure's body`, () => {
    const table: string[] = [];
    const unnamed: string[] = [];
    for (const c of NEW_NEONS)
      for (const [role, colours] of Object.entries(ROLES.COLOURS)) {
        if (role === "enemy") continue;
        const d = Math.min(...colours.map((o) => deltaE(rgb(c), rgb(o))));
        if (d < 15) table.push(`${c} near ${role}: ${d.toFixed(1)}${NEAR_ROLE[c]?.role === role ? ` (apart by shape: ${NEAR_ROLE[c].shape})` : ""}`);
        if (d < MIN_DELTA || (d < 15 && NEAR_ROLE[c]?.role !== role)) unnamed.push(table.at(-1) ?? `${c} near ${role}: ${d.toFixed(1)}`);
      }
    console.log(`The glamour's neons near a role:\n  ${table.join("\n  ")}`);
    expect(unnamed).toEqual([]);
    // As an accent: in no look's colours (as drawn in its level's lean) do these cover more than a quarter of what it paints.
    const heavy: string[] = [];
    for (const [name, share] of accentShare) if (share > ACCENT_MOST) heavy.push(`${name}: ${(share * 100).toFixed(0)} %`);
    expect(heavy).toEqual([]);
  });

  test("every enemy look's colours, and what it throws, come from the enemy palette and nothing else", () => {
    const strays: string[] = [];
    for (const [name, s] of seen) for (const c of s.colours) if (!PALETTE_COLOURS.has(c)) strays.push(`${name}: ${c}`);
    for (const [name, set] of shotColours) for (const c of set) if (!PALETTE_COLOURS.has(c)) strays.push(`${name}'s shot: ${c}`);
    expect(strays).toEqual([]);
    // Every kind of enemy in the game was drawn.
    expect(seen.size).toBeGreaterThanOrEqual(39);
  });

  test("no enemy's body is the warning red of its outline (order 22): the red is the outline's alone", () => {
    const red: string[] = [];
    for (const [name, s] of seen) if (s.colours.has(ENEMY.red)) red.push(name);
    for (const [name, set] of shotColours) if (set.has(ENEMY.red)) red.push(`${name}'s shot`);
    expect(red).toEqual([]);
  });

  test(`every body colour stands off the red outline round it: ${OFF_OUTLINE} or more by day, ${OFF_OUTLINE_BLIND} or more without telling red from green`, () => {
    const near: string[] = [];
    const table: string[] = [];
    for (const c of BODY) {
      const d = deltaE(rgb(c), rgb(ENEMY.red));
      const de = deltaE(colourBlind(rgb(c), "deutan"), colourBlind(rgb(ENEMY.red), "deutan"));
      const pr = deltaE(colourBlind(rgb(c), "protan"), colourBlind(rgb(ENEMY.red), "protan"));
      table.push(`${c} ${d.toFixed(1)} (deutan ${de.toFixed(1)}, protan ${pr.toFixed(1)})`);
      if (d < OFF_OUTLINE || de < OFF_OUTLINE_BLIND || pr < OFF_OUTLINE_BLIND) near.push(table.at(-1)!);
    }
    console.log(`Bodies against their outline:\n  ${table.join("\n  ")}`);
    expect(near).toEqual([]);
  });

  test("everything is outlined as its state says: the warning red while it can hurt him, the calm pale while it cannot (a watched statue, a guard still stone, a calm swan, a sledger pulled off)", () => {
    expect(wrongRim).toEqual([]);
    // The calm ones were seen calm.
    for (const name of ["statue", "bronze", "guard", "swan"]) expect(calmSeen.has(name)).toBe(true);
  });

  test("every enemy has eyes that shine after dark, but the things with none (a scooter, a trolley, a grill, an umbrella, a brazier, an anthill, a hot-dog cart; since order 47 a bicycle and a forklift; since order 48 the balloon cart, whose balloon no longer wears shades)", () => {
    const eyeless = [...seen.keys()].filter((n) => !withEyes.has(n));
    expect(eyeless.filter((n) => !["scooter", "trolley", "grill", "umbrella", "brazier", "anthill", "hotdog", "bicycle", "forklift", "balloons"].includes(n))).toEqual([]);
  });

  test("stomping works as drawn: the head he lands on is where the picture's head is, within two pixels of the box's top", () => {
    const off: string[] = [];
    for (const [name, s] of seen) {
      const worst = s.tops.reduce((w, x) => (Math.abs(x.top - x.box) > Math.abs(w.top - w.box) ? x : w), s.tops[0] ?? { top: 0, box: 0, level: "", t: 0 });
      if (s.tops.length && Math.abs(worst.top - worst.box) > 2) off.push(`${name}: drawn top ${worst.top - worst.box > 0 ? "below" : "above"} its box by ${Math.abs(worst.top - worst.box)} (${worst.level}, step ${worst.t})`);
    }
    expect(off).toEqual([]);
  });
});

/** What he can stand on: its paint and its bodies. */
const TOP_AND_BODIES = [STAND.top, STAND.body, STAND.bodyLight, STAND.bodyDark];

/** The sun by day and in the evening, and the moon (the kit's `sky.ts`): things in the sky, not fields. */
const SKY_BODIES = ["#fff3b8", "#ffb26b", "#e9eefb"];

/** What every level paints, by layer, by day: walked once, for the fields, the paint and the haze (order 22). */
const PAINTED = new Map<string, Painted>();
async function paintedOf(id: string): Promise<Painted> {
  let p = PAINTED.get(id);
  if (!p) PAINTED.set(id, (p = levelPaint(await loadLevel(id), "day")));
  return p;
}

/** The field colours of every level, by day, and the skies of every phase. */
const fields = new Map<string, Map<string, number>>();
const SKY_FIELDS = new Map<Phase, string[]>();

describe("what can hurt him stands off every level's fields", () => {
  beforeAll(async () => {
    for (const st of BUILT) {
      const def: LevelDef = await loadLevel(st.id);
      fields.set(st.id, levelFields(def, "day", FIELD_SHARE, await paintedOf(st.id)));
    }
    for (const phase of ["day", "evening", "twilight", "night"] as Phase[]) {
      const rec = areaRecorder();
      target(rec.ctx);
      Object.assign(view, { w: 320, h: 200, camX: 0, camY: 0 });
      drawSky(skyFor(new Date(2026, 5, 15, 12), phase), 0);
      // The sky's own colours and its clouds, but not the sun or the moon: a disc, not a field.
      SKY_FIELDS.set(phase, [...rec.area.keys()].filter((c) => !SKY_BODIES.includes(c)));
    }
  }, 120_000);

  test(`no body colour of the enemy palette is within ${MIN_DELTA} (CIEDE2000) of any level's ground, wall, sky, water or far-layer colour, by day and under the evening, twilight and night tints`, () => {
    const near: string[] = [];
    for (const phase of ["day", "evening", "twilight", "night"] as Phase[])
      for (const [id, f] of fields)
        for (const field of [...f.keys(), ...(SKY_FIELDS.get(phase) ?? [])]) {
          const bg = tinted(rgb(field), phase);
          for (const c of BODY) {
            const fg: Rgb = phase === "day" ? rgb(c) : mixRgb(tinted(rgb(c), phase), rgb(c), 0.25);
            const d = deltaE(fg, bg);
            if (d < MIN_DELTA) near.push(`${c} near ${field} in ${id} (${phase}): ${d.toFixed(1)}`);
          }
        }
    expect([...new Set(near)]).toEqual([]);
  });

  // What he can stand on (order 18, section 5): the standing top, the stripe of what moves and the dashes of
  // what gives way keep their light after dark (a fifth tinted, as the skilling); the bodies are tinted as
  // everything is, so under a tint they are held to the day's distance shrunk as the tint shrinks every
  // difference (a tint of alpha a leaves about 1 - a of it). The dark line under is a contrast line, as the
  // enemies' outline is: it sits on the platform, not on the field.
  // The paint (order 22): one yellow for every top, what moves marked in the paint by the near-black, what gives way broken in dashes.
  const TOPS = [STAND.top];
  const BODIES = [STAND.body, STAND.bodyLight, STAND.bodyDark];
  const alphaOf = (phase: Phase) => (TINT[phase] ? parseColour(TINT[phase])!.a : 0);

  test(`no colour of the platform palette is within ${MIN_DELTA} of any level's field by day; its tops keep that under every tint, its bodies the day's distance as the tint shrinks it`, () => {
    const near: string[] = [];
    for (const phase of ["day", "evening", "twilight", "night"] as Phase[])
      for (const [id, f] of fields)
        for (const field of [...f.keys(), ...(SKY_FIELDS.get(phase) ?? [])]) {
          const bg = tinted(rgb(field), phase);
          for (const c of TOPS) {
            const fg: Rgb = phase === "day" ? rgb(c) : mixRgb(tinted(rgb(c), phase), rgb(c), 0.8);
            const d = deltaE(fg, bg);
            if (d < MIN_DELTA) near.push(`top ${c} near ${field} in ${id} (${phase}): ${d.toFixed(1)}`);
          }
          for (const c of BODIES) {
            const d = deltaE(tinted(rgb(c), phase), bg);
            if (d < MIN_DELTA * (1 - alphaOf(phase))) near.push(`body ${c} near ${field} in ${id} (${phase}): ${d.toFixed(1)}`);
          }
        }
    expect([...new Set(near)]).toEqual([]);
  });

  test(`what he can stand on and what can hurt him never share a colour: every platform colour is ${MIN_DELTA} or more from every enemy colour`, () => {
    const near: string[] = [];
    for (const a of [...TOPS, ...BODIES]) for (const b of [...BODY, ENEMY.red]) if (deltaE(rgb(a), rgb(b)) < MIN_DELTA) near.push(`${a} near ${b}: ${deltaE(rgb(a), rgb(b)).toFixed(1)}`);
    expect(near).toEqual([]);
  });

});

// Every role has its colours (order 18, section 6): him, what hurts, what he stands on, what he takes, and
// what a boss shows before it acts (`swatches/roles.ts`).
describe("every role has its colours", () => {
  /** How each role is seen under a tint: him dimmed as the kit dims him; what he takes nearly as by day (it shines after dark); a boss's tell tinted, with a quarter of its own light. */
  const DIM: Record<Phase, number> = { day: 0, evening: 0.12, twilight: 0.18, night: 0.25 };
  const shown = (role: string, c: string, phase: Phase): Rgb => {
    // Things to use are marked after the night's tint, in their own light (order 19).
    if (phase === "day" || role === "use" || role === "calm") return rgb(c);
    if (role === "him") return mixRgb(rgb(c), rgb("#141c46"), DIM[phase]);
    return mixRgb(tinted(rgb(c), phase), rgb(c), role === "take" ? 0.8 : 0.25);
  };

  /**
   * His blue is his alone: the tunic is held to the distance by day. Under the tints it is not (the game's
   * water is blue, and the tint brings it nearer him than the day does: the hand-back of order 18 has the
   * numbers), and his helmet's iron and his skin are held only against the other roles: a stone city has
   * greys, and a palace has his skin's cream.
   */
  const FIELDS_OF: Record<string, { colours: readonly string[]; phases: Phase[] }> = {
    him: { colours: [ROLES.him.tunic, ROLES.him.tunicLit, ROLES.him.tunicShade], phases: ["day"] },
    // The copper of a coin and the gold of a bracteate; their rims and glints are details on them, as an enemy's eyes are.
    take: { colours: [ROLES.take.copper, ROLES.take.gold, ROLES.take.goldDark], phases: ["day", "evening", "twilight", "night"] },
    now: { colours: ROLES.COLOURS.now, phases: ["day", "evening", "twilight", "night"] },
    use: { colours: ROLES.COLOURS.use, phases: ["day", "evening", "twilight", "night"] },
    // The outline of what moves and cannot hurt him keeps its light after dark, as the warning red does (order 22).
    calm: { colours: ROLES.COLOURS.calm, phases: ["day", "evening", "twilight", "night"] }
  };

  test(`his blue by day, what he takes, a boss's "now" and the mark of things to use under every sky, stand ${MIN_DELTA} or more off every level's fields`, () => {
    const near: string[] = [];
    for (const role of ["him", "take", "now", "use", "calm"])
      for (const phase of FIELDS_OF[role].phases)
        for (const [id, f] of fields)
          for (const field of [...f.keys(), ...(SKY_FIELDS.get(phase) ?? [])])
            for (const c of FIELDS_OF[role].colours) {
              const d = deltaE(shown(role, c, phase), tinted(rgb(field), phase));
              if (d < MIN_DELTA) near.push(`${role} ${c} near ${field} in ${id} (${phase}): ${d.toFixed(1)}`);
            }
    expect([...new Set(near)]).toEqual([]);
  });

  /**
   * Under the tints his blue is not held (the water is blue, and the tint brings it within 5 to 7 of his
   * tunic): what tells him apart there is the shape round him, the warm rim the page draws round him after
   * dusk (`render/feel.ts`, order 19). The rim, as drawn over each tinted field at its strength, stands the
   * set distance off that field, and off the enemies' cold rim.
   */
  test(`after dusk the warm rim round him stands ${MIN_DELTA} or more off every level's tinted fields`, () => {
    const near: string[] = [];
    const worst: Record<string, number> = {};
    for (const phase of ["evening", "twilight", "night"] as const)
      for (const [id, f] of fields)
        for (const field of [...f.keys(), ...(SKY_FIELDS.get(phase) ?? [])]) {
          const bg = tinted(rgb(field), phase);
          const d = deltaE(mixRgb(bg, rgb(HIM_RIM), RIM_ALPHA[phase]), bg);
          worst[phase] = Math.min(worst[phase] ?? Infinity, d);
          if (d < MIN_DELTA) near.push(`rim near ${field} in ${id} (${phase}): ${d.toFixed(1)}`);
        }
    console.log(`His rim's smallest distances: ${Object.entries(worst).map(([k, v]) => `${k} ${v.toFixed(1)}`).join(", ")}; from the enemies' rim ${deltaE(rgb(HIM_RIM), rgb("#c9d8ff")).toFixed(1)}`);
    expect([...new Set(near)]).toEqual([]);
    expect(deltaE(rgb(HIM_RIM), rgb("#c9d8ff"))).toBeGreaterThanOrEqual(MIN_DELTA);
  });

  /** Where two roles may be near, by name, and why: none. */
  const NEAR_BY_DESIGN: string[] = [];

  test(`every role's colours stand ${MIN_DELTA} or more from every other role's`, () => {
    const roles = Object.keys(ROLES.COLOURS);
    const near: string[] = [];
    const smallest: string[] = [];
    for (let i = 0; i < roles.length; i++)
      for (let j = i + 1; j < roles.length; j++) {
        let worst = { d: Infinity, a: "", b: "" };
        for (const a of ROLES.COLOURS[roles[i]]) for (const b of ROLES.COLOURS[roles[j]]) {
          const d = deltaE(rgb(a), rgb(b));
          if (d < worst.d) worst = { d, a, b };
        }
        smallest.push(`${roles[i]} / ${roles[j]}: ${worst.d.toFixed(1)} (${worst.a}, ${worst.b})`);
        if (worst.d < MIN_DELTA && !NEAR_BY_DESIGN.includes(`${roles[i]}/${roles[j]}`)) near.push(smallest.at(-1)!);
      }
    console.log(`The roles' smallest distances (CIEDE2000):\n  ${smallest.join("\n  ")}`);
    expect(near).toEqual([]);
  });

  /**
   * Seen with deuteranopia or protanopia, colour alone cannot keep every role apart (red and gold, teal and
   * grey come together). Where it does not, each role carries a shape of its own, named here: the test holds
   * that every pair that comes nearer than the set distance has one on both sides.
   */
  const SHAPE: Record<string, string> = {
    enemy: "a red outline round its whole shape",
    stand: "paint on a top edge, two pixels thick (marked when it moves, broken when it gives way)",
    take: "small, round, turning, with a glint",
    him: "the one person: helmet, cape, the waffle hearts in the header; after dusk a warm rim round him",
    now: "it comes on and goes with the boss's tell",
    use: "marks at a thing's four corners, and the frame of the bubble that names the key",
    calm: "a pale outline round the whole shape of something that moves"
  };

  test("seen without telling red from green, the roles that come near each other differ by a shape the test names", () => {
    const roles = ["enemy", "stand", "take", "him", "now", "use", "calm"];
    const table: string[] = [];
    const unnamed: string[] = [];
    for (const kind of ["deutan", "protan"] as const)
      for (let i = 0; i < roles.length; i++)
        for (let j = i + 1; j < roles.length; j++) {
          let worst = Infinity;
          for (const a of ROLES.COLOURS[roles[i]]) for (const b of ROLES.COLOURS[roles[j]]) worst = Math.min(worst, deltaE(colourBlind(rgb(a), kind), colourBlind(rgb(b), kind)));
          table.push(`${kind} ${roles[i]} / ${roles[j]}: ${worst.toFixed(1)}${worst < MIN_DELTA ? ` (apart by shape: ${SHAPE[roles[i]]}; ${SHAPE[roles[j]]})` : ""}`);
          if (worst < MIN_DELTA && (!SHAPE[roles[i]] || !SHAPE[roles[j]])) unnamed.push(`${kind} ${roles[i]}/${roles[j]}`);
        }
    console.log(`Colour-blind distances:\n  ${table.join("\n  ")}`);
    expect(unnamed).toEqual([]);
  });

  test("the role index agrees with what draws him: his colours are the person's", async () => {
    const src = await Bun.file(new URL("../../../../packages/pixelkit/src/person.ts", import.meta.url)).text();
    for (const c of [ROLES.him.tunic, ROLES.him.skin]) expect(src).toContain(c);
  });
});

// Order 23 (section 2): a shadow under everything that moves is black at a share of the ground's light, so it is never a
// role's colour: every colour of every level's ground (its tiles, where shadows fall; none falls on water), at the
// shadow's edge and at its darkest, stands 10 or more off every role's colours, held as the roles are held against
// fields, but for him: his skin and his helmet's iron are held only against the other roles (a shadow on snow is grey),
// and his blue is not held against a shadow, as it is not against the water under the evening's tint (a darkened blue
// tile on Bjørvika's quay comes within 9.6): the shadow lies on the ground under his boots, a flat ellipse, and what
// tells him there is his figure. A shadow on what is already a role's colour (a platform's teal) stays that role's.
describe("a shadow is never a role's colour", () => {
  test("every colour of the ground darkened as a shadow darkens it stands 10 or more off what hurts, what he stands on, what he takes, a boss's tell, the things to use and the calm outline", async () => {
    const { SHADOW, SHADOW_MOST } = await import("../alive/shadows");
    const groups = [BODY, TOP_AND_BODIES, [ROLES.take.copper, ROLES.take.gold, ROLES.take.goldDark], ROLES.COLOURS.now, ROLES.COLOURS.use, ROLES.COLOURS.calm];
    const roles = groups.flat();
    const ROLE_OF = new Map(groups.flatMap((g) => g.map((c) => [c, g] as [string, readonly string[]])));
    const near: string[] = [];
    for (const st of BUILT) {
      const ground = shares([(await paintedOf(st.id)).ground], FIELD_SHARE);
      for (const field of ground.keys())
        for (const a of [SHADOW.edge, SHADOW_MOST]) {
          const dark = mixRgb(rgb(field), [0, 0, 0], a);
          for (const c of roles) {
            if (ROLE_OF.get(c)?.some((o) => deltaE(rgb(field), rgb(o)) < MIN_DELTA)) continue;
            const d = deltaE(dark, rgb(c));
            if (d < MIN_DELTA) near.push(`${field} in ${st.id} under a shadow (${a.toFixed(2)}) near ${c}: ${d.toFixed(1)}`);
          }
        }
    }
    expect([...new Set(near)]).toEqual([]);
  }, 60_000);
});

// Order 22 (ADR 0044, A4): flat saturated yellow on a top edge means "stand here", and nothing else in the game is
// that yellow. Every colour every level paints, whatever its share (its far layers, street, water, tiles, what
// moves and is used, and what it draws in front, by day), is held 10 or more from the paint, but by name.
describe("the paint is the only yellow of its kind", () => {
  /** Near the paint by design, and why. */
  const NEAR_PAINT: Record<string, string> = {
    // Rådhuset's clock hand's tips: he stands on them, and their tops carry the paint (its bells were gold too until order 52, and
    // are bronze now, 12 or more off every role).
    "#e8b923": "Rådhuset's clock hand, a thing he stands on",
    "#f6dc7a": "the light on Rådhuset's clock hand",
    // A lamp's light (the kit's `LAMP`): small lit things, on a wall or a ceiling, never a top edge; after dark every light is it.
    "#ffd36b": "lamps and lit windows, never a top edge"
  };
  test("no colour a level paints is within 10 (CIEDE2000) of the paint, but the paint, its worn ends and the named", async () => {
    const near: string[] = [];
    for (const st of BUILT) {
      const painted = await paintedOf(st.id);
      for (const c of shares([painted.sky, painted.far, painted.mid, painted.near, painted.lane, painted.things]).keys()) {
        if (c === STAND.top || c === STAND.worn || NEAR_PAINT[c]) continue;
        const d = deltaE(rgb(c), rgb(STAND.top));
        if (d < MIN_DELTA) near.push(`${c} in ${st.id}: ${d.toFixed(1)}`);
      }
    }
    expect(near).toEqual([]);
  }, 60_000);
});

// Order 22 (A6): behind the play lane the far layers are quieter than what he plays with. Measured by day on every
// level's far, mid and near layers as drawn, each with its haze toward the level's air (`render/haze.ts`), as
// saturation and value (HSV) weighted by the area each colour covers.
describe("what is behind the play lane is quieter than what he plays with", () => {
  /** The figures (him, the enemies' bodies, the paint and the platforms' bodies, what he takes): their middle saturation is 0.69. */
  const FIGURES = ["him", "enemy", "stand", "take"].flatMap((r) => ROLES.COLOURS[r]);
  /** Behind the lane: nine tenths of its area at most this saturated, the middle at most this, and nine tenths of it within this span of value. */
  const BACK_S90 = 0.5;
  const BACK_S50 = 0.3;
  const BACK_V_SPAN = 0.5;
  test(`behind the lane nine tenths of the area is at most ${BACK_S90} saturated and its middle at most ${BACK_S50} (the figures' middle is 0.69), and the middle eight tenths of its value within ${BACK_V_SPAN}`, async () => {
    const figures = FIGURES.map((c) => satVal(rgb(c)));
    const s50 = percentile(figures.map((f) => ({ x: f.s, w: 1 })), 0.5);
    expect(s50).toBeGreaterThan(BACK_S90 + 0.1);
    const loud: string[] = [];
    const table: string[] = [];
    for (const st of BUILT) {
      const def = await loadLevel(st.id);
      if (def.underground) continue;
      const b = backdropBand(def, hazeOf(def), airOf(def, "day"), await paintedOf(st.id));
      if (!b.back) continue;
      const span = b.back.v90 - b.back.v10;
      table.push(`${st.id}: saturation ${b.back.s50.toFixed(2)} / ${b.back.s90.toFixed(2)}, value ${b.back.v10.toFixed(2)} to ${b.back.v90.toFixed(2)}; the street ${b.lane.s50.toFixed(2)} / ${b.lane.s90.toFixed(2)}, ${b.lane.v10.toFixed(2)} to ${b.lane.v90.toFixed(2)}`);
      if (b.back.s90 > BACK_S90 || b.back.s50 > BACK_S50 || span > BACK_V_SPAN) loud.push(table.at(-1)!);
    }
    console.log(`Behind the lane (saturation middle / nine tenths, value from a tenth to nine tenths):\n  ${table.join("\n  ")}`);
    expect(loud).toEqual([]);
  }, 60_000);
});

// Order 26 (ADR 0049): the ground under him is drawn from the textured set, and comes no nearer any role than the ground
// before it. Every colour the tiles paint as a field (0.4 % or more of what they paint, the paint and the ledges' teal left
// out) that the level's tiles did not paint before order 26 stands at least as far from each role's colours as that
// level's nearest ground field did before (`alive/ground-before.json`, measured on d4ccf99 by `tools/glance/ground.ts`).
describe("the textured ground comes no nearer what he plays with than the ground before it", () => {
  test("no new tone of a level's ground is nearer any role's colours than that level's ground was before order 26", async () => {
    const BEFORE = (await import("../alive/ground-before.json")).default as unknown as Record<string, { painted: string[]; least: Record<string, { d: number }> }>;
    const OWN = [...ROLES.COLOURS.stand, STAND.worn, STAND.under, STAND.mark];
    const near: string[] = [];
    const table: string[] = [];
    for (const st of BUILT) {
      const before = BEFORE[st.id];
      const old = new Set(before.painted);
      const ground = new Map([...(await paintedOf(st.id)).ground].filter(([c]) => !OWN.some((o) => deltaE(rgb(c), rgb(o)) < 1)));
      const fields = [...shares([ground], FIELD_SHARE).keys()];
      const fresh = fields.filter((f) => !old.has(f));
      table.push(`${st.id}: ${fields.length} fields, ${fresh.length} new`);
      for (const field of fresh)
        for (const [role, all] of Object.entries(ROLES.COLOURS)) {
          if (role === "stand") continue;
          // The glamour's neons came after (order 27): they are held 10 or more off every field as every body colour is.
          const colours = role === "enemy" ? all.filter((c) => !NEW_NEONS.includes(c)) : all;
          const d = Math.min(...colours.map((c) => deltaE(rgb(field), rgb(c))));
          if (d < before.least[role].d) near.push(`${st.id}: ${field} near ${role}, ${d.toFixed(2)} (before, ${before.least[role].d})`);
        }
    }
    console.log(`The ground's fields (order 26):\n  ${table.join("\n  ")}`);
    expect(near).toEqual([]);
  }, 60_000);
});

// Order 28 (ADR 0051): the lane's ground joins order 22's band with a band of its own. By day, over the area each colour
// covers on a level's tiles (the paint and the platforms' teal left out): its middle saturation below the figures' (0.69),
// nine tenths of it at most GROUND_S90 saturated (the bed seen under water is the most), the middle eight tenths of its value
// within GROUND_V_SPAN. And every material of the textured set quiet in itself: the mean difference of lightness (CIE L*)
// between neighbouring pixels of its pieces at most a sixth of the figures' own contrast, so no stone or plank is busier
// than what stands on it. (Order 26 found Akershus's fortress, Gamlebyen's quay planks, Ekeberg's quarry the busiest; the
// two over the band were quietened, the band was not widened: `tools/review/o28/after.md`.)
describe("the lane's ground keeps a band of its own (order 28)", () => {
  const GROUND_S50 = 0.6;
  const GROUND_S90 = 0.8;
  const GROUND_V_SPAN = 0.35;
  test(`the ground's middle saturation at most ${GROUND_S50}, nine tenths of it at most ${GROUND_S90}, and the middle eight tenths of its value within ${GROUND_V_SPAN}`, async () => {
    const OWN = [...ROLES.COLOURS.stand, STAND.worn, STAND.under, STAND.mark];
    const loud: string[] = [];
    const table: string[] = [];
    for (const st of BUILT) {
      const xs = [...(await paintedOf(st.id)).ground].filter(([c]) => parseColour(c) && !OWN.some((o) => deltaE(rgb(c), rgb(o)) < 1)).map(([c, a]) => ({ ...satVal(rgb(c)), w: a }));
      const q = (k: "s" | "v", f: number) => percentile(xs.map((x) => ({ x: x[k], w: x.w })), f);
      const [s50, s90, span] = [q("s", 0.5), q("s", 0.9), q("v", 0.9) - q("v", 0.1)];
      table.push(`${st.id}: saturation ${s50.toFixed(2)} / ${s90.toFixed(2)}, value ${q("v", 0.1).toFixed(2)} to ${q("v", 0.9).toFixed(2)}`);
      if (s50 > GROUND_S50 || s90 > GROUND_S90 || span > GROUND_V_SPAN) loud.push(table.at(-1)!);
    }
    console.log(`The ground (saturation middle / nine tenths, value from a tenth to nine tenths):\n  ${table.join("\n  ")}`);
    expect(loud).toEqual([]);
  }, 60_000);

  test("every material of the textured set is quiet in itself: its neighbouring pixels a sixth of the figures' contrast apart, at most", async () => {
    const { DRAWN, EDGE, piece } = await import("../alive/ground");
    const figures = Math.min(...[ENEMY.plum, ENEMY.orange, ENEMY.poison, ENEMY.pink, ENEMY.white].map((b) => deltaE(rgb(b), rgb(ENEMY.line))), deltaE(rgb(ROLES.him.tunic), rgb(ROLES.him.skin)));
    const BUSY = figures / 6;
    for (const st of BUILT) await paintedOf(st.id);
    // Every material any level's tiles drew (`paintedOf` draws them all), its four variants as a tile under the sky and as one inside.
    DRAWN.grains ??= new Set();
    if (DRAWN.grains.size < 30) {
      for (const st of BUILT) levelPaint(await loadLevel(st.id), "day");
    }
    const L = (c: string) => {
      const [r, g, b] = rgb(c).map((v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));
      const Y = r * 0.2126 + g * 0.7152 + b * 0.0722;
      return 116 * (Y > 216 / 24389 ? Math.cbrt(Y) : ((24389 / 27) * Y + 16) / 116) - 16;
    };
    const busy: string[] = [];
    const table: string[] = [];
    for (const g of DRAWN.grains) {
      let sum = 0;
      let n = 0;
      for (let v = 0; v < 4; v++)
        for (const m of [0, EDGE.TOP]) {
          const p = piece(g, v * 37 + 1, v * 11 + 3, m);
          const W = 16;
          const px: (number | null)[] = new Array(W * p.h).fill(null);
          for (let i = 0; i < p.runs.length; i += 4) for (let k = 0; k < p.runs[i + 2]; k++) px[p.runs[i + 1] * W + p.runs[i] + k] = L(p.ink[p.runs[i + 3]]);
          // The tile itself, not the tufts over its top.
          for (let y = 3; y < p.h; y++)
            for (let x = 0; x < W; x++) {
              const a = px[y * W + x];
              if (a === null) continue;
              for (const b of [x + 1 < W ? px[y * W + x + 1] : null, y + 1 < p.h ? px[(y + 1) * W + x] : null]) {
                if (b === null) continue;
                sum += Math.abs(a - b);
                n++;
              }
            }
        }
      const d = sum / n;
      table.push(`${d.toFixed(2)} ${g.name}`);
      if (d > BUSY) busy.push(`${g.name}: ${d.toFixed(2)} (at most ${BUSY.toFixed(2)})`);
    }
    console.log(`The materials' local contrast (mean L* between neighbours; at most a sixth of the figures' ${figures.toFixed(1)}):\n  ${table.sort().reverse().slice(0, 12).join("\n  ")}`);
    expect(busy).toEqual([]);
  }, 120_000);
});

// Order 31 (item 3): in Nordmarka the level's own dark comes after the night's tint and covers everything but the lamp's
// circle; the invaders showed there as their glow round a dark shape, not their red outline. The outline is now copied again
// over the dark (`RING_OVER_DARK`, `overTheDark` in `alive/glamour.ts`), on its own pixels only. Measured as the fields are measured above: the outline as it is
// seen against each of the level's fields as it is seen, by day (the red over the field) and under its dark (the field under
// the level's own tint, the outline over it at the strength `afterDark` gives it, the dark of every depth the level has
// over both, and the outline once more over that). Since order 33 Vålerenga's lane behind the church has its dark again, with
// the same `overTheDark`: both are measured, the lane against all of Vålerenga's fields, and the lane must read at least as
// well as the forest.

/** A level's own dark: its fields by day, the phase of its own sky (Nordmarka's twilight, Vålerenga's winter night), every depth of its dark as `drawNight` rounds it. */
async function ownDark(id: string) {
  const def = await loadLevel(id);
  const f = levelFields(def, "day", FIELD_SHARE, await paintedOf(id));
  const phase = skyFor(new Date(2026, 0, 15, 12), def.sky).phase;
  const v = { troll: null, flourish: null } as unknown as View;
  const depths = new Set<number>();
  for (let x = 0; x < def.map[0].length * TILE; x += 4) depths.add(Math.round(Math.max(0, Math.min(1, def.dark!(x, v))) * 20) / 20);
  depths.delete(0);
  // The outline's strength over the tint (`afterDark` in main.ts): 0.9 at night, 0.8 under any other tint.
  return { def, f, phase, depths, overTint: phase === "night" ? 0.9 : 0.8 };
}

/** The red outline against the level's fields: by day; under its dark without the outline over the dark; with it (order 31). */
async function outlineOverFields(id: string) {
  const { f, phase, depths, overTint } = await ownDark(id);
  const { NIGHT } = await import("./night");
  const { RING_OVER_DARK } = await import("../alive/glamour");
  const night = NIGHT.split(",").map(Number) as Rgb;
  const red = rgb(ENEMY.red);
  let day = Infinity;
  let before = Infinity;
  let after = Infinity;
  let worst = "";
  for (const field of f.keys()) {
    const F = rgb(field);
    day = Math.min(day, deltaE(red, F));
    const T = tinted(F, phase);
    for (const d of depths) {
      const bg = mixRgb(T, night, d);
      const was = mixRgb(mixRgb(T, red, overTint), night, d);
      const now = mixRgb(was, red, RING_OVER_DARK);
      before = Math.min(before, deltaE(was, bg));
      const a = deltaE(now, bg);
      if (a < after) worst = `${field} at a dark of ${d}`;
      after = Math.min(after, a);
    }
  }
  return { day, before, after, worst, depths };
}

// Order 32 (item 5): next to the red outline over the dark lay the invader's own glow, its brightest band (the shape grown by
// three, four and five pixels, a fifth each: the pixel just outside the outline has all three), and an orange glow came within
// 22.7 of the red. Over the dark the glow now starts a pixel further out and the pixel next to the outline is the dark's own
// colour (`overTheDark`, `DARK_GAP` in `alive/glamour.ts`). Measured for every neon a glow can be, over every field and every
// depth of the dark: the outline as above against the pixel next to it, before and after.
async function outlineOverGlow(id: string) {
  const { f, phase, depths, overTint } = await ownDark(id);
  const { NIGHT } = await import("./night");
  const { RING_OVER_DARK, DARK_GAP } = await import("../alive/glamour");
  const night = NIGHT.split(",").map(Number) as Rgb;
  expect(rgb(DARK_GAP)).toEqual(night);
  const red = rgb(ENEMY.red);
  // The glow's three layers, a fifth each, over the pixel just outside the outline.
  const three = 1 - 0.8 ** 3;
  let day = Infinity;
  let before = Infinity;
  let after = Infinity;
  let worst = "";
  for (const field of f.keys()) {
    const F = rgb(field);
    day = Math.min(day, deltaE(red, F));
    const T = tinted(F, phase);
    for (const d of depths) {
      const ring = mixRgb(mixRgb(mixRgb(T, red, overTint), night, d), red, RING_OVER_DARK);
      for (const neon of ROLES.glamour) {
        const N = rgb(neon);
        // After dusk the glow is drawn under the outline (`afterDark`), then the dark over both, then (before) the glow again.
        const under = mixRgb(mixRgb(T, N, overTint * three), night, d);
        const was = mixRgb(under, N, 0.8 * three);
        if (deltaE(ring, was) < before) [before, worst] = [deltaE(ring, was), `${neon} over ${field} at a dark of ${d}`];
        after = Math.min(after, deltaE(ring, night));
      }
    }
  }
  return { day, before, after, worst };
}

describe("under a level's own dark the red outline reads as clearly as by day (orders 31, 32, 33)", () => {
  test("the least distance of the outline from the level's fields under its dark is at least the least by day: Nordmarka's forest, Vålerenga's lane", async () => {
    for (const [id, name] of [
      ["nordmarka", "Nordmarka's"],
      ["nabolaget", "Vålerenga's lane's"]
    ]) {
      const { day, before, after, worst, depths } = await outlineOverFields(id);
      console.log(`The red outline against ${name} fields: by day ${day.toFixed(1)} at the least; under its dark (${[...depths].sort().join(", ")}) ${before.toFixed(1)} without the outline over the dark, ${after.toFixed(1)} with it (${worst})`);
      expect(after).toBeGreaterThanOrEqual(day);
    }
  }, 120_000);

  test("against an invader's own glow under the dark, the red outline stands at least as far off as it does against the fields by day", async () => {
    for (const [id, name] of [
      ["nordmarka", "Nordmarka's"],
      ["nabolaget", "Vålerenga's lane's"]
    ]) {
      const { day, before, after, worst } = await outlineOverGlow(id);
      console.log(`The red outline against its own glow under ${name} dark: by day against the fields ${day.toFixed(1)}; the pixel next to it with the glow there ${before.toFixed(1)} (${worst}), now the dark's own ${after.toFixed(1)}`);
      // What order 32 found in the forest (its own glow came nearer the red than any field by day); the lane's dark came back with the gap.
      if (id === "nordmarka") expect(before).toBeLessThan(day);
      expect(after).toBeGreaterThanOrEqual(day);
    }
  }, 120_000);

  test("in Vålerenga's lane the red outline reads at least as well as under Nordmarka's trees (order 33)", async () => {
    const forest = await outlineOverFields("nordmarka");
    const lane = await outlineOverFields("nabolaget");
    const forestGlow = await outlineOverGlow("nordmarka");
    const laneGlow = await outlineOverGlow("nabolaget");
    console.log(`Under its dark, the outline against the fields: the lane ${lane.after.toFixed(1)}, the forest ${forest.after.toFixed(1)}; against the pixel next to it: the lane ${laneGlow.after.toFixed(1)}, the forest ${forestGlow.after.toFixed(1)}`);
    expect(lane.after).toBeGreaterThanOrEqual(forest.after);
    expect(laneGlow.after).toBeGreaterThanOrEqual(forestGlow.after);
  }, 120_000);
});

// Order 41: what is drawn over a level, the screens between, looked at on one table (`apps/viking/tools/review/o41/before.md`). The
// touch pad's buttons lie over the picture, see-through; a pressed one went white and over snow, white marble or a bright sky it and its
// word were gone (0 off its fill), and a dimmed one was told by its faintness alone. Held here, by the colours the stylesheet gives them
// (read from `styles.css`, so the test holds the page's own rules) over every colour any level paints as a field, by day and under each
// tint, and over every sky: a button's word stands off its own fill at rest, pressed and dimmed; a pressed one has its white ring, and it
// stands off its fill; the button is seen against the ground by its fill or its edge. And the place's name on its plate, the help line,
// a bubble's words, and the "!" over what turns on him and the arrow at the screen's edge (the warning red with its near-black edge).
describe("what is drawn over a level stands off every level's ground (order 41)", () => {
  const css = readFileSync(new URL("../styles.css", import.meta.url), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
  /** The body of the first rule whose selector list contains `sel`. */
  const rule = (sel: string) => [...css.matchAll(/([^{}]*)\{([^}]*)\}/g)].find(([, s]) => s.split(",").some((x) => x.trim() === sel))?.[2] ?? "";
  const rgba = (body: string, prop: string) => {
    const m = new RegExp(`${prop}:[^;]*?rgba\\((\\d+), (\\d+), (\\d+), ([\\d.]+)\\)`).exec(body);
    return m ? { c: [+m[1], +m[2], +m[3]] as Rgb, a: +m[4] } : null;
  };
  const WHITE: Rgb = [255, 255, 255];
  const grounds: Rgb[] = [];
  beforeAll(async () => {
    for (const st of BUILT) {
      const f = levelFields(await loadLevel(st.id), "day", FIELD_SHARE, await paintedOf(st.id));
      for (const phase of ["day", "evening", "twilight", "night"] as Phase[]) for (const c of f.keys()) grounds.push(tinted(rgb(c), phase));
    }
    for (const phase of ["day", "evening", "twilight", "night"] as Phase[]) {
      const rec = areaRecorder();
      target(rec.ctx);
      Object.assign(view, { w: 320, h: 200, camX: 0, camY: 0 });
      drawSky(skyFor(new Date(2026, 5, 15, 12), phase), 0);
      for (const c of rec.area.keys()) if (c.startsWith("#")) grounds.push(rgb(c));
    }
  }, 120_000);
  /** The least of `f` over every ground, and where. */
  const least = (f: (g: Rgb) => number) => grounds.reduce((m, g) => (f(g) < m.v ? { v: f(g), at: g } : m), { v: Infinity, at: [0, 0, 0] as Rgb });

  const REST = 18;
  const PRESSED = 35;
  const DIMMED = 9;
  const SEEN = 15;
  test(`the pad's words: ${REST} or more off their button's fill at rest, ${PRESSED} or more pressed (with its white ring), ${DIMMED} or more dimmed (with its edge in dashes); each button ${SEEN} or more off the ground by its fill or its edge`, () => {
    const base = rule(".pad button");
    const pressedRule = rule('.pad [data-pressed="down"]');
    const dimRule = rule(".pad .dim");
    const fill = rgba(base, "background")!;
    const edge = rgba(base, "border")!;
    const pressed = rgba(pressedRule, "background")!;
    const dim = Number(/opacity: ([\d.]+)/.exec(dimRule)?.[1]);
    expect(pressedRule).toMatch(/box-shadow: inset 0 0 0 3px #fff/);
    expect(dimRule).toMatch(/border-style: dashed/);
    const over = (g: Rgb, c: { c: Rgb; a: number }, k = 1) => mixRgb(g, c.c, c.a * k);
    const rest = least((g) => deltaE(WHITE, over(g, fill)));
    const down = least((g) => deltaE(WHITE, over(g, pressed)));
    const dimmed = least((g) => deltaE(mixRgb(g, WHITE, dim), over(g, fill, dim)));
    const seen = least((g) => Math.max(deltaE(over(g, fill), g), deltaE(over(g, edge), g)));
    console.log(`The pad over ${grounds.length} grounds, at the least: a word at rest ${rest.v.toFixed(1)}, pressed ${down.v.toFixed(1)}, dimmed ${dimmed.v.toFixed(1)}; a button against the ground ${seen.v.toFixed(1)}`);
    expect(rest.v).toBeGreaterThanOrEqual(REST);
    expect(down.v).toBeGreaterThanOrEqual(PRESSED);
    expect(dimmed.v).toBeGreaterThanOrEqual(DIMMED);
    expect(seen.v).toBeGreaterThanOrEqual(SEEN);
  });

  test("the place's name on its plate and the help line: their words 45 or more off the plate over every ground; a bubble's words 80 or more off the bubble", () => {
    // The kit's plate (`text.ts`, rgba(20, 22, 34, 0.74)) and the help line's (`chrome.css`, 0.72), the bubble's white (0.96) and its ink.
    const plate = least((g) => deltaE(WHITE, mixRgb(g, [20, 22, 34], 0.72)));
    const words = least((g) => deltaE(rgb("#1f1a17"), mixRgb(g, WHITE, 0.96)));
    expect(plate.v).toBeGreaterThanOrEqual(45);
    expect(words.v).toBeGreaterThanOrEqual(80);
  });

  test('the "!" over what turns on him and the arrow at the screen\'s edge: by the warning red or its near-black edge, 20 or more off every ground', () => {
    const mark = least((g) => Math.max(deltaE(rgb(ENEMY.warning), g), deltaE(rgb(ENEMY.line), g)));
    expect(mark.v).toBeGreaterThanOrEqual(20);
  });

  // Order 42: a bubble on white snow or a cloud had no edge (its white 0 off the ground; its words still read). The page gives its bubbles
  // a thin line of the game's dark, the ink (`feel`'s file sets the kit's `bubbleEdge`: `render/feel.test.ts` holds it), so a bubble is
  // seen by its white or by that line.
  test("a bubble: seen against every ground by its white or by the line of the game's dark round it, 30 or more", () => {
    const seen = least((g) => Math.max(deltaE(mixRgb(g, WHITE, 0.96), g), deltaE(rgb("#1f1a17"), g)));
    console.log(`A bubble against ${grounds.length} grounds, at the least ${seen.v.toFixed(1)} (its white alone: ${least((g) => deltaE(mixRgb(g, WHITE, 0.96), g)).v.toFixed(1)})`);
    expect(seen.v).toBeGreaterThanOrEqual(30);
  });
});
