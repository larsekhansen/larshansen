import { afterAll, beforeAll, describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { ENEMY, FLAG, INK, ROLES, STAND, WHITE } from "@larshansen/pixelkit/palette";
import { TINT, mix } from "@larshansen/pixelkit/paint";
import type { Phase } from "@larshansen/pixelkit/oslo";
import { skyFor } from "@larshansen/pixelkit/oslo";
import { TILE } from "@larshansen/pixelkit/config";
import { BUILT, ORDER, loadLevel } from "../levels/index";
import type { Laid, LevelDef, View } from "../levels/types";
import { EDGE_AGAIN, edgeTones } from "../alive/ground";
import type { Edges } from "../alive/falling";
import { FIELD_SHARE, backdropBand, colourBlind, deltaE, levelFields, mixRgb, parseColour, percentile, satVal, shares, tinted, type Painted, type Rgb, MAP_DAYS, levelPaint } from "./fields";
import { airOf, hazeOf } from "./haze";
import { LEANS } from "../alive/glamour";
import { DAY_RIM, HIM_RIM as HIM_RIM_BY, RIM as HIM_RIM, RIM_ALPHA } from "./feel";
import type { EnemyWalk, PaintWalk, PaletteJob } from "./palette.walk";
import { fresh } from "../game/progress";
import { kartDef } from "../levels/kart";
import { kartArt } from "../levels/kartArt";
import { ON_WATER, WINTER_WATER } from "../levels/kartDays";
import { momentOf } from "../alive/calendar";
import { paintWalk } from "./palette.walk";
import { workerPool } from "./workers";
import { BAND_SPEED } from "../alive/band";
import { MID } from "../alive/midground";
import { BETWEEN } from "../alive/between";
import { sunGlow } from "../alive/heavens";

// Order 18 (ADR 0039), order 22 (ADR 0044): colour says what a thing is. What can hurt him is drawn from the enemy
// palette (`packages/pixelkit/src/swatches/enemy.ts`) and nothing else, outlined in its warning red, a quarter larger,
// its head where he lands on it; what moves and cannot hurt him just now is outlined in the calm pale; and no
// colour of the enemy palette is near a colour any level paints as a field.

const rgb = (c: string) => parseColour(c)!.rgb;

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
 * Since order 68 every drawing this file reads is drawn in workers (`palette.worker.ts`, the drawing in `palette.walk.ts`), a level a job,
 * four side by side: each level's enemies along its route (until order 68 the walk drew them here, on a stand-in document, and order 50
 * made it leave things as it found them), what each level paints by layer by day, and the skies. On the suite's thread such a walk left
 * every file after it slower (orders 56, 65). What is drawn, and what this file asserts, are as they were.
 */
/** The workers, kept for this file's tests (each loads the game once) and ended after them. */
const POOL = workerPool(new URL("./palette.worker.ts", import.meta.url).href);
afterAll(() => POOL.close());
let PAINTS: Promise<PaintWalk[]> | null = null;
/** Every level's paint by day and its materials, drawn in the workers once, for every test that reads them. */
const paints = () => (PAINTS ??= POOL.run<PaletteJob, PaintWalk>(BUILT.map((st) => ({ part: "paint", id: st.id }))));
/**
 * Each level's sky in every phase, as the page paints it (`palette.walk.ts`, `skyAreas`): every colour and the area it covers. Since order 82
 * a level's own sky in an hour it has one for (`alive/heavens.ts`), the kit's (`drawSky`) in the others.
 */
let SKIES: Promise<Map<string, Record<Phase, [string, number][]>>> | null = null;
const skies = () =>
  (SKIES ??= POOL.run<PaletteJob, Record<Phase, [string, number][]>>(BUILT.map((st) => ({ part: "skies", id: st.id }))).then((got) => new Map(BUILT.map((st, i) => [st.id, got[i]]))));

describe("what can hurt him: the enemy palette", () => {
  const seen = new Map<string, { colours: Set<string>; tops: { top: number; box: number; level: string; t: number }[] }>();
  const shotColours = new Map<string, Set<string>>();
  const withEyes = new Set<string>();
  /** Outlines that were not what the thing's state says: red round what is calm, the calm pale round what is not. */
  const wrongRim: string[] = [];
  const calmSeen = new Set<string>();
  /** The largest share of a look's pixels in a neon near a role (the purple, its dark, the electric blue, the magenta: `palette.walk.ts`). */
  const accentShare = new Map<string, number>();
  /** Order 50: each enemy's and boss's glow after dark in each of its states as the route finds it (thing -> state -> glows). */
  const glowsSeen = new Map<string, Map<string, Set<string>>>();
  const glowSeen = (thing: string, state: string, hue: string | null) => {
    if (!hue) return;
    const st = glowsSeen.get(thing) ?? glowsSeen.set(thing, new Map()).get(thing)!;
    (st.get(state) ?? st.set(state, new Set()).get(state)!).add(hue);
  };

  beforeAll(async () => {
    // Each level's walk, drawn in the workers (`palette.walk.ts`, `enemyWalk`), put together in the levels' order as the walk here did.
    const walks = await POOL.run<PaletteJob, EnemyWalk>(BUILT.map((st) => ({ part: "enemies", id: st.id })));
    for (const w of walks) {
      for (const [name, colours, tops] of w.seen) {
        const s = seen.get(name) ?? { colours: new Set<string>(), tops: [] };
        seen.set(name, s);
        for (const c of colours) s.colours.add(c);
        s.tops.push(...tops);
      }
      for (const [name, colours] of w.shots) {
        const set = shotColours.get(name) ?? new Set<string>();
        shotColours.set(name, set);
        for (const c of colours) set.add(c);
      }
      for (const n of w.withEyes) withEyes.add(n);
      wrongRim.push(...w.wrongRim);
      for (const n of w.calmSeen) calmSeen.add(n);
      for (const [k, v] of w.accent) accentShare.set(k, Math.max(accentShare.get(k) ?? 0, v));
      for (const [thing, states] of w.glows) for (const [state, hues] of states) for (const h of hues) glowSeen(thing, state, h);
    }
  }, 120_000);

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
/** Those, and a place's own sun and its glow (order 82, `alive/heavens.ts`). */
const bodiesOf = (def: LevelDef) => [...SKY_BODIES, ...Object.values(def.looks ?? {}).flatMap((l) => (l.sun ? [l.sun.colour, sunGlow(l.sun.colour)] : []))];
/** A level's sky in a phase as fields: its colours and its clouds', not its sun's or its moon's. */
async function skyFields(id: string, phase: Phase): Promise<string[]> {
  const bodies = bodiesOf(await loadLevel(id));
  return (await skies()).get(id)![phase].map(([c]) => c).filter((c) => !bodies.includes(c));
}

/** What every level paints, by layer, by day: walked once (in the workers since order 68), for the fields, the paint and the haze (order 22). */
const PAINTED = new Map<string, Painted>();
async function paintedOf(id: string): Promise<Painted> {
  if (!PAINTED.size) {
    const got = await paints();
    BUILT.forEach((st, i) => {
      const p = got[i].painted;
      PAINTED.set(st.id, { sky: new Map(p.sky), far: new Map(p.far), mid: new Map(p.mid), near: new Map(p.near), lane: new Map(p.lane), ground: new Map(p.ground), things: new Map(p.things), midground: new Map(p.midground), band: new Map(p.band), between: new Map(p.between) });
    });
  }
  return PAINTED.get(id)!;
}

/** The field colours of every level, by day, and its sky's in every phase (order 82: each level's own). */
const fields = new Map<string, Map<string, number>>();
const SKY_FIELDS = new Map<string, Map<Phase, string[]>>();

describe("what can hurt him stands off every level's fields", () => {
  beforeAll(async () => {
    for (const st of BUILT) {
      const def: LevelDef = await loadLevel(st.id);
      fields.set(st.id, levelFields(def, "day", FIELD_SHARE, await paintedOf(st.id)));
    }
    for (const st of BUILT) {
      const by = new Map<Phase, string[]>();
      // The sky's own colours and its clouds, but not the sun or the moon: a disc, not a field.
      for (const phase of ["day", "evening", "twilight", "night"] as Phase[]) by.set(phase, await skyFields(st.id, phase));
      SKY_FIELDS.set(st.id, by);
    }
  }, 120_000);

  test(`no body colour of the enemy palette is within ${MIN_DELTA} (CIEDE2000) of any level's ground, wall, sky, water or far-layer colour, by day and under the evening, twilight and night tints`, () => {
    const near: string[] = [];
    for (const phase of ["day", "evening", "twilight", "night"] as Phase[])
      for (const [id, f] of fields)
        for (const field of [...f.keys(), ...(SKY_FIELDS.get(id)?.get(phase) ?? [])]) {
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
        for (const field of [...f.keys(), ...(SKY_FIELDS.get(id)?.get(phase) ?? [])]) {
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
          for (const field of [...f.keys(), ...(SKY_FIELDS.get(id)?.get(phase) ?? [])])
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
        for (const field of [...f.keys(), ...(SKY_FIELDS.get(id)?.get(phase) ?? [])]) {
          const bg = tinted(rgb(field), phase);
          const d = deltaE(mixRgb(bg, rgb(HIM_RIM), RIM_ALPHA[phase]), bg);
          worst[phase] = Math.min(worst[phase] ?? Infinity, d);
          if (d < MIN_DELTA) near.push(`rim near ${field} in ${id} (${phase}): ${d.toFixed(1)}`);
        }
    console.log(`His rim's smallest distances: ${Object.entries(worst).map(([k, v]) => `${k} ${v.toFixed(1)}`).join(", ")}; from the enemies' rim ${deltaE(rgb(HIM_RIM), rgb("#c9d8ff")).toFixed(1)}`);
    expect([...new Set(near)]).toEqual([]);
    expect(deltaE(rgb(HIM_RIM), rgb("#c9d8ff"))).toBeGreaterThanOrEqual(MIN_DELTA);
  });

  /**
   * By day on an upright phone the page draws his rim as well (order 84, G38, ADR 0066: him 23 CSS px tall, found by his shape and not
   * only where he stands). Its colour is the dusk rim's warm pale, kept apart from every other role: each enemy body colour, the warning
   * outline and its stripe, the enemies' cold rim, the calm outline, a boss's "now", things to use and what he takes (a coin's pale glint
   * is a detail on it, as above, and as near the dusk rim as ever: 5.9). Drawn at its
   * strength over each level's day fields, it stands the set distance off the field, or, where it does not (a pale cream wall or path:
   * the rim melts into it), he is dark on that field: his tunic and his helmet both stand the distance off it.
   */
  test(`by day upright the rim round him is apart from every other role, and he stands ${MIN_DELTA} or more off every level's day fields with it`, () => {
    const rim = DAY_RIM[HIM_RIM_BY.day];
    expect(rim).not.toBeNull();
    const [colour, alpha] = rim!;
    const others = [...BODY, ...NEW_NEONS, ENEMY.line, ENEMY.warning, "#c9d8ff", ROLES.calm, ROLES.now, ROLES.use, ROLES.take.copper, ROLES.take.gold, ROLES.take.goldDark];
    const close = others.map((c) => [c, deltaE(rgb(colour), rgb(c))] as const).sort((a, b) => a[1] - b[1]);
    const near: string[] = [];
    const melts: string[] = [];
    let worst = Infinity;
    for (const [id, f] of fields)
      for (const field of [...f.keys(), ...(SKY_FIELDS.get(id)?.get("day") ?? [])]) {
        const bg = rgb(field);
        const d = deltaE(mixRgb(bg, rgb(colour), alpha), bg);
        worst = Math.min(worst, d);
        if (d >= MIN_DELTA) continue;
        const dark = Math.min(deltaE(rgb(ROLES.him.tunic), bg), deltaE(rgb(ROLES.him.helmet), bg));
        melts.push(`${field} in ${id} (rim ${d.toFixed(1)}, tunic or helmet ${dark.toFixed(1)})`);
        if (dark < MIN_DELTA) near.push(`rim and him near ${field} in ${id}: ${d.toFixed(1)}, ${dark.toFixed(1)}`);
      }
    console.log(`His rim by day upright (${colour} at ${alpha}): the nearest other role ${close[0][1].toFixed(1)} (${close[0][0]}); the nearest field ${worst.toFixed(1)}; melts into ${[...new Set(melts)].join("; ") || "none"}`);
    expect(close.filter(([, d]) => d < MIN_DELTA)).toEqual([]);
    expect([...new Set(near)]).toEqual([]);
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

// Order 124 (ADR 0102): the light that falls in a place, and its shade, lie on its ground, its street's backdrop and what stands behind it.
// Each level states the most of each colour that may lie on one pixel (`Fall.most`); no colour of the place may come near a role's under it.
describe("light and shade that fall are never a role's colour", () => {
  test(`every colour a place's light lies on, under the most of it and the most of its shade, stands ${MIN_DELTA} or more off what hurts, what he stands on, what he takes, a boss's tell, the things to use and the calm outline`, async () => {
    const { fallOf } = await import("../alive/falling");
    const groups: [readonly string[], number][] = [[BODY, 0.25], [TOP_AND_BODIES, 0.8], [[ROLES.take.copper, ROLES.take.gold, ROLES.take.goldDark], 0.8], [ROLES.COLOURS.now, 0.8], [ROLES.COLOURS.use, 0.8], [ROLES.COLOURS.calm, 0.8]];
    const near: string[] = [];
    const lit: string[] = [];
    // Every place with a T-bane station, the encore, which has none, and the line map at each hour it has (order 126), as it was and on each of its days (order 127).
    const days = Object.values(MAP_DAYS).map((day) => ({ id: "kart", day: momentOf(day)! }));
    for (const st of [...BUILT, { id: "encore" }, { id: "kart" }, ...days] as { id: string; day?: Date }[]) {
      const def = st.id === "kart" ? kartDef({ ...fresh(), cleared: [...ORDER] }, kartArt) : await loadLevel(st.id);
      const own = st.id === "kart" ? levelPaint(def, "day", st.day) : st.id === "encore" ? (await paintWalk(st.id)).painted : null;
      const p = own ? { far: new Map(own.far), mid: new Map(own.mid), near: new Map(own.near), midground: new Map(own.midground), lane: new Map(own.lane), ground: new Map(own.ground) } : await paintedOf(st.id);
      const on = { air: [p.far, p.mid, p.near, p.midground], wall: [p.lane], ground: [p.ground] };
      // The edge he can stand on (order 146) is drawn once more over the light, for most of its own: only the rest of the light lies on it.
      const edge: readonly string[] = edgeTones(def.art.edge);
      for (const phase of ["day", "evening", "twilight", "night"] as Phase[]) {
        const fall = fallOf(def, phase);
        if (!fall) continue;
        if (!st.day) lit.push(`${st.id} ${phase}`);
        const seen = (c: string, own: number): Rgb => (phase === "day" ? rgb(c) : mixRgb(tinted(rgb(c), phase), rgb(c), own));
        // What a piece of a layer takes on its lit side and in its shade, where it is a band and not an edge of one pixel (`Fall.edges`).
        const hex = (c: Rgb) => `#${c.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}`;
        const bands = (e?: Edges) => [...(e?.soft ? [e.soft[0]] : []), ...(e?.shade ?? []).map(([c]) => c)].map((c): Laid => [hex(parseColour(c)!.rgb), parseColour(c)!.a]);
        const most: [string, Map<string, number>[], readonly Laid[]][] = (["air", "wall", "ground"] as const).map((part) => [part, on[part], fall.most[part] ?? []]);
        most.push(["far's sides", [p.far, p.mid, p.near], bands(fall.edges?.far)], ["the mid-ground's sides", [p.midground], bands(fall.edges?.mid)], ["the street's sides", [p.lane], bands(fall.edges?.back)]);
        for (const [part, layers, lays] of most)
          for (const field of shares(layers, FIELD_SHARE).keys()) {
            // What is a role's own colour (a paint, a flag) keeps it: it is drawn over the light, or is no ground.
            if (groups.some(([cs]) => cs.some((c) => deltaE(rgb(field), rgb(c)) < 3))) continue;
            const plain = tinted(rgb(field), phase);
            for (const [colour, most, where] of lays)
              for (const full of where?.not?.includes(field) || (where?.on && !where.on.includes(field)) ? [] : [most / 2, most]) {
                const a = edge.includes(field) ? full * (1 - EDGE_AGAIN[phase]) : full;
                const under = mixRgb(plain, rgb(colour), a);
                for (const [cs, own] of groups) {
                  // A field that is near a role's colours already (a named one, or the role's own paint on the ground) is held by the tests above.
                  if (cs.some((c) => deltaE(plain, seen(c, own)) < MIN_DELTA)) continue;
                  for (const c of cs) {
                    const d = deltaE(under, seen(c, own));
                    if (d < MIN_DELTA) near.push(`${field} in ${st.id} (${phase}, ${part}) under ${a.toFixed(2)} of ${colour} near ${c}: ${d.toFixed(1)}`);
                  }
                }
              }
          }
      }
    }
    expect([...new Set(near)]).toEqual([]);
    // The places the order named, and no other.
    expect(lit.sort()).toEqual(["akerselva day", "akershus day", "bjorvika evening", "bygdoy day", "ekeberg evening", "encore evening", "gamlebyen night", "holmenkollen day", "kart day", "kart evening", "kart night", "kart twilight", "korketrekkeren evening", "langkaia day", "langkaia evening", "langkaia night", "langkaia twilight", "nabolaget night", "nordmarka twilight", "ostensjovannet twilight", "radhuset day", "slottet day", "stortinget day", "vigelandsparken day"]);
  }, 60_000);
});

// Order 127 (ADR 0105): the line map keeps five days of the year. What it paints on them and on no other day is no role's colour, whatever
// its share of the picture.
describe("the line map's days are never a role's colour", () => {
  /** Each a thing that is this colour, is small, and is known by its shape. */
  const NAMED: Record<string, string> = {
    [FLAG.red]: "Norway's flag, as it hangs at Holmenkollen and on the quays (17 May)",
    [FLAG.blue]: "Norway's flag",
    [FLAG.white]: "Norway's flag"
  };
  test(`every colour the map paints on 24 December, on New Year's night, on 17 May and on midsummer's eve and not on a plain day stands ${MIN_DELTA} or more off what hurts, what he stands on, what he takes, a boss's tell, the things to use and the calm outline`, () => {
    const def = kartDef({ ...fresh(), cleared: [...ORDER] }, kartArt);
    const all = (day: string) => new Set(Object.values(levelPaint(def, "day", momentOf(day)!)).flatMap((m: Map<string, number>) => [...m.keys()]));
    const plain = all(MAP_DAYS["a plain day"]);
    const near: string[] = [];
    const own: string[] = [];
    for (const [name, day] of Object.entries(MAP_DAYS))
      for (const c of all(day)) {
        const at = parseColour(c);
        if (plain.has(c) || !at || at.a < 1) continue;
        own.push(c);
        // The flag as it is folded and lit in the wind: a tone of one of its three.
        if (NAMED[c] || Object.keys(NAMED).some((f) => [WHITE, INK].some((to) => [0.2, 0.25, 0.3].some((k) => deltaE(at.rgb, rgb(mix(f, to, k))) < 1)))) continue;
        for (const role of [...BODY, ...TOP_AND_BODIES, ROLES.take.copper, ROLES.take.gold, ROLES.take.goldDark, ...ROLES.COLOURS.now, ...ROLES.COLOURS.use, ...ROLES.COLOURS.calm]) {
          const d = deltaE(at.rgb, rgb(role));
          if (d < MIN_DELTA) near.push(`${c} on ${name} near ${role}: ${d.toFixed(1)}`);
        }
      }
    expect(own.length).toBeGreaterThan(20);
    expect([...new Set(near)]).toEqual([]);
  }, 60_000);

  test(`the rockets, jul's lights and the bonfires on the fjord as it is that day, half and most of each, stand ${MIN_DELTA} or more off them too`, () => {
    // The water's own colours: what the map paints behind the viaduct that is blue.
    const water = [...levelPaint(kartDef(fresh(), kartArt), "day").mid.keys()].filter((c) => rgb(c)[2] > rgb(c)[0] + 40);
    expect(water.length).toBeGreaterThan(10);
    const groups: [readonly string[], number][] = [[BODY, 0.25], [TOP_AND_BODIES, 0.8], [[ROLES.take.copper, ROLES.take.gold, ROLES.take.goldDark], 0.8], [ROLES.COLOURS.now, 0.8], [ROLES.COLOURS.use, 0.8], [ROLES.COLOURS.calm, 0.8]];
    const near: string[] = [];
    // The hours each comes with: a rocket is never seen by day, and midsummer's eve is never night.
    for (const [what, phases, winter] of [["rockets", ["night"], true], ["jul", ["evening", "twilight", "night"], true], ["fires", ["day", "evening", "twilight"], false]] as const)
      for (const phase of phases)
        for (const w of water)
          // As it is, and as deep as the water is laid toward him (order 126).
          for (const deep of [0, 0.3]) {
            const wet = winter ? mixRgb(rgb(w), rgb(WINTER_WATER[0]), WINTER_WATER[1]) : rgb(w);
            const plain = mixRgb(tinted(wet, phase), rgb("#101a40"), deep);
            for (const [colour, most] of ON_WATER[what])
              for (const a of [most / 2, most])
                for (const [cs, own] of groups) {
                  const seen = (c: string): Rgb => (phase === "day" ? rgb(c) : mixRgb(tinted(rgb(c), phase), rgb(c), own));
                  if (cs.some((c) => deltaE(plain, seen(c)) < MIN_DELTA)) continue;
                  for (const c of cs) {
                    const d = deltaE(mixRgb(plain, rgb(colour), a), seen(c));
                    if (d < MIN_DELTA) near.push(`${what} (${phase}): ${a.toFixed(2)} of ${colour} on ${w} near ${c}: ${d.toFixed(1)}`);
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
// Order 81 (G42, ADR 0063): every level paints on six depths that scroll at six speeds: its far, mid and near layers (0.12, 0.2, 0.4),
// the mid-ground (0.6), the street (1) and the near band in front of it (`BAND_SPEED`); what more a level adds inside a layer (a
// piece at its own speed, a receding plane) comes on top (`tools/review/o81/after.md` counts them by level).
describe("seven depths in every level (order 81; order 103's layer between)", () => {
  test("every level paints its far, mid and near layers, the mid-ground, the layer between, the street and the band, at seven speeds", async () => {
    const speeds = new Set([0.12, 0.2, 0.4, MID, BETWEEN, 1, BAND_SPEED]);
    expect(speeds.size).toBe(7);
    const thin: string[] = [];
    for (const st of BUILT) {
      const p = await paintedOf(st.id);
      for (const [name, layer] of Object.entries({ far: p.far, mid: p.mid, near: p.near, midground: p.midground, between: p.between, street: p.lane, band: p.band }))
        if (![...layer.values()].some((a) => a > 0)) thin.push(`${st.id}: nothing on its ${name}`);
    }
    expect(thin).toEqual([]);
  }, 60_000);
});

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
      // (The edge he can stand on is no field: it has a test of its own, below.)
      const own = [...OWN, ...edgeTones((await loadLevel(st.id)).art.edge)];
      const ground = new Map([...(await paintedOf(st.id)).ground].filter(([c]) => !own.some((o) => deltaE(rgb(c), rgb(o)) < 1)));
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

// Order 146 (ADR 0128): the edge of what he can stand on is a light line over a dark one in the level's own light. Like the white of an eye or the
// near-black of a line they are contrast, not a role: but neither may be taken for one.
describe("the edge he can stand on is never a role's colour", () => {
  test(`each level's two lines, and the flecks in them, stand ${MIN_DELTA} or more off him, what hurts, the paint, what he takes, a tell, the things to use and the calm (the whites and the coin's glint are contrast too)`, async () => {
    const CONTRAST: string[] = [ENEMY.white, ENEMY.whiteShade, ROLES.take.glint];
    const near: string[] = [];
    for (const st of [...BUILT, { id: "encore" }]) {
      const [light, worn, dark, lifted] = edgeTones((await loadLevel(st.id)).art.edge);
      for (const [role, all] of Object.entries(ROLES.COLOURS))
        for (const c of all.filter((k) => !CONTRAST.includes(k)))
          for (const line of [light, worn, dark, lifted]) if (deltaE(rgb(line), rgb(c)) < MIN_DELTA) near.push(`${st.id}: ${line} near ${role}'s ${c}, ${deltaE(rgb(line), rgb(c)).toFixed(1)}`);
      // And a step between them that is seen whatever is behind.
      if (deltaE(rgb(light), rgb(dark)) < 60 || deltaE(rgb(worn), rgb(lifted)) < 45) near.push(`${st.id}: its light and its dark are ${deltaE(rgb(light), rgb(dark)).toFixed(1)} apart, the flecks ${deltaE(rgb(worn), rgb(lifted)).toFixed(1)}`);
    }
    expect(near).toEqual([]);
  });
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
      const own = [...OWN, ...edgeTones((await loadLevel(st.id)).art.edge)];
      const xs = [...(await paintedOf(st.id)).ground].filter(([c]) => parseColour(c) && !own.some((o) => deltaE(rgb(c), rgb(o)) < 1)).map(([c, a]) => ({ ...satVal(rgb(c)), w: a }));
      const q = (k: "s" | "v", f: number) => percentile(xs.map((x) => ({ x: x[k], w: x.w })), f);
      const [s50, s90, span] = [q("s", 0.5), q("s", 0.9), q("v", 0.9) - q("v", 0.1)];
      table.push(`${st.id}: saturation ${s50.toFixed(2)} / ${s90.toFixed(2)}, value ${q("v", 0.1).toFixed(2)} to ${q("v", 0.9).toFixed(2)}`);
      if (s50 > GROUND_S50 || s90 > GROUND_S90 || span > GROUND_V_SPAN) loud.push(table.at(-1)!);
    }
    console.log(`The ground (saturation middle / nine tenths, value from a tenth to nine tenths):\n  ${table.join("\n  ")}`);
    expect(loud).toEqual([]);
  }, 60_000);

  test("every material of the textured set is quiet in itself: its neighbouring pixels a sixth of the figures' contrast apart, at most", async () => {
    const figures = Math.min(...[ENEMY.plum, ENEMY.orange, ENEMY.poison, ENEMY.pink, ENEMY.white].map((b) => deltaE(rgb(b), rgb(ENEMY.line))), deltaE(rgb(ROLES.him.tunic), rgb(ROLES.him.skin)));
    const BUSY = figures / 6;
    // Every material any level's tiles drew, its four variants as a tile under the sky and as one inside, measured where it was drawn (in
    // the workers since order 68: `palette.walk.ts`, `paintWalk`).
    const measured = new Map<string, number>();
    for (const w of await paints()) for (const [name, d] of w.materials) measured.set(`${name}|${d}`, d);
    const busy: string[] = [];
    const table: string[] = [];
    for (const [key, d] of measured) {
      const name = key.slice(0, key.lastIndexOf("|"));
      table.push(`${d.toFixed(2)} ${name}`);
      if (d > BUSY) busy.push(`${name}: ${d.toFixed(2)} (at most ${BUSY.toFixed(2)})`);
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
    for (const sky of (await skies()).values()) for (const phase of ["day", "evening", "twilight", "night"] as Phase[]) for (const [c] of sky[phase]) if (c.startsWith("#")) grounds.push(rgb(c));
  }, 120_000);
  /** The least of `f` over every ground, and where. */
  const least = (f: (g: Rgb) => number) => grounds.reduce((m, g) => (f(g) < m.v ? { v: f(g), at: g } : m), { v: Infinity, at: [0, 0, 0] as Rgb });

  const REST = 18;
  const PRESSED = 35;
  const DIMMED = 9;
  const SEEN = 15;
  // Since order 87 (ADR 0069) the pad is drawn in the game's own hand: its words and arrows are cells of the cream with a line of the ink
  // round them (`render/pad.ts`), on a plate of the board's blue, its edge the ink, lit along the top in the cream; pressed, a ring of the
  // cream inside the edge. Held as before, the word now against what lies next to it, its own ink line over the fill over the ground.
  test(`the pad's words: ${REST} or more off what lies next to them at rest, ${PRESSED} or more pressed (with its cream ring), ${DIMMED} or more dimmed (with its edge in dashes); each button ${SEEN} or more off the ground by its fill, its edge or its lit line`, () => {
    const base = rule(".pad button");
    const pressedRule = rule('.pad [data-pressed="down"]');
    const dimRule = rule(".pad .dim");
    const lit = rgb(/fill: (#[0-9a-f]{6})/.exec(rule(".pad svg.px .lit"))![1]);
    const ink = rgba(rule(".pad svg.px .ink"), "fill")!;
    const fill = rgba(base, "background")!;
    const edge = rgba(base, "border")!;
    const shine = rgba(base, "box-shadow")!;
    const pressed = rgba(pressedRule, "background")!;
    const dim = Number(/opacity: ([\d.]+)/.exec(dimRule)?.[1]);
    expect(pressedRule).toMatch(/box-shadow: inset 0 0 0 var\(--px\) #fffcf6/);
    expect(dimRule).toMatch(/border-style: dashed/);
    const over = (g: Rgb, c: { c: Rgb; a: number }, k = 1) => mixRgb(g, c.c, c.a * k);
    const rest = least((g) => deltaE(lit, over(over(g, fill), ink)));
    const down = least((g) => deltaE(lit, over(over(g, pressed), ink)));
    const dimmed = least((g) => deltaE(mixRgb(g, lit, dim), over(over(g, fill, dim), ink, dim)));
    const seen = least((g) => Math.max(deltaE(over(g, fill), g), deltaE(over(g, edge), g), deltaE(over(over(g, fill), shine), g)));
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

// Order 82 (the aspect map's V3.1-2, G69): him, against every ground and sky he is seen before. Until order 82 his tunic's blue was held
// by day ("every role has its colours", above) and his warm rim after dusk; on a phone he is a small blue and white figure, and nothing
// held him as a figure, nor his white, nor him under the sky of each hour. Measured first (`tools/review/o82/before.md`): of his 82 pixels
// standing, a fifth are his tunic's three blues, a fifth his skin, a fourteenth the white of his knit's band and his pompom; the rest is the
// dark of his legs, belt and cape and his helmet's iron. By day his blue is his alone and his white is the clouds', the snow's and the
// marble's; after dusk it turns round: the tint brings the water and the evening's sky within 3 to 7 of his blue, and his white, dimmed as
// the page dims him, stands 10.4 or more off everything. So, by the fields' rule: by day his blue, after dusk his white, each the set
// distance or more off every colour every level paints as a field (tinted as the street is) and off every colour of the sky he stands under
// (as drawn: the sky's canvas is not tinted), in every hour every level can show (its own sky and every one the T key can show). Shown to
// fail on a sky colour planted near his blue (by day) and one near his dimmed white (after dusk). A rule on his whole figure (a share of
// his pixels off any one colour) was measured and not set: his colours are so many that no one colour can take more than a third of him
// by day or two fifths at night, so it could not fail; nor one on his blue or his white, whichever stands further off (they are some 60
// apart, so no colour comes near both).
describe("him, against every ground and sky (order 82)", () => {
  const BLUE = ["b", "B", "x"];
  const WHITE = ["W", "P"];
  /** Each level's fields under each hour, tinted, and the colours of the sky it is drawn under then, by name. */
  async function backgrounds(phase: Phase): Promise<[string, [string, Rgb][]][]> {
    const out: [string, [string, Rgb][]][] = [];
    for (const st of BUILT) {
      const level = levelFields(await loadLevel(st.id), "day", FIELD_SHARE, await paintedOf(st.id));
      const grounds: [string, Rgb][] = [...level.keys()].map((c) => [c, tinted(rgb(c), phase)]);
      // Its own sky in that hour where it has one (order 82), the kit's otherwise.
      const heavens: [string, Rgb][] = (await skyFields(st.id, phase)).map((c) => [`the sky's ${c}`, rgb(c)]);
      out.push([st.id, [...grounds, ...heavens]]);
    }
    return out;
  }

  test(`by day his blue, after dusk his white (as the page dims him), each ${MIN_DELTA} or more off every field and every colour of the sky, in every hour every level can show`, async () => {
    const { HIM, HIM_INK, dressed } = await import("@larshansen/pixelkit/him");
    const least: string[] = [];
    const near: string[] = [];
    for (const phase of ["day", "evening", "twilight", "night"] as Phase[]) {
      const f = dressed(HIM.stand, phase, false);
      const seen = (letter: string) => rgb(f.ink[HIM.stand.ink.indexOf(HIM_INK[letter])]);
      const his = phase === "day" ? BLUE : WHITE;
      let worst = { d: Infinity, at: "" };
      for (const [id, all] of await backgrounds(phase))
        for (const [name, bg] of all) {
          const d = Math.min(...his.map((l) => deltaE(seen(l), bg)));
          if (d < worst.d) worst = { d, at: `${name} in ${id}` };
          if (d < MIN_DELTA) near.push(`his ${phase === "day" ? "blue" : "white"} near ${name} in ${id} (${phase}): ${d.toFixed(1)}`);
        }
      least.push(`${phase}, his ${phase === "day" ? "blue" : "white"}: ${worst.d.toFixed(1)} (${worst.at})`);
    }
    console.log(`Him, at the least:\n  ${least.join("\n  ")}`);
    expect(BLUE.every((l) => ROLES.COLOURS.him.includes(HIM_INK[l]))).toBe(true);
    expect([...new Set(near)]).toEqual([]);
  }, 120_000);
});
