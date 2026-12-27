import { describe, expect, test } from "bun:test";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { DOORWAY, ENEMY, FACADE, GLASS, ICY, INK, LAMP, MASONRY, METAL, PAINT, PALETTE, PARADE, RIVER, ROLES, ROOF, STONE, TRAM, WHITE } from "@larshansen/pixelkit/palette";
import * as LAKE from "@larshansen/pixelkit/swatches/lake";
import { mix } from "@larshansen/pixelkit/paint";
import * as HILL from "@larshansen/pixelkit/swatches/hill";
import * as V from "@larshansen/pixelkit/swatches/park";
import * as METRO from "@larshansen/pixelkit/swatches/metro";
import * as SITE from "@larshansen/pixelkit/swatches/site";
import * as K from "@larshansen/pixelkit/swatches/sledge";
import * as M from "@larshansen/pixelkit/swatches/museum";
import { BUILT, loadLevel } from "../levels/index";
import { areaRecorder, deltaE, levelPaint, parseColour } from "../render/fields";
import { target } from "@larshansen/pixelkit/paint";
import { DRESSED } from "./dressed";
import { FIGURE_NAMES, figureKinds } from "./figures";
import { PROPS, panelDoor, type Stuff } from "./props";

// Order 28 (ADR 0051): the last flat things. Every prop at arm's length that a level draws is a textured piece of the props
// kit (`alive/props.ts`), of its place; no prop is neon (neon is the glamour's: ADR 0050); every material keeps order 26's
// band (three to five tones of one hue, its contrast below the figures'); and no prop comes nearer any role's colours than
// the flat drawing it replaced.

const rgb = (c: string) => parseColour(c)!.rgb;
const P = PALETTE;

/** The kinds each level must draw from the kit (its lamp posts, railings, walls, doors, boats: what the old flat drawing was). */
const EXPECTED: Record<string, string[]> = {
  langkaia: ["plank wall", "pontoons", "sauna cabin", "post", "leg", "ladder", "rail tube", "rowboat", "hut door"],
  akershus: ["fire basket", "castle", "hoist", "copper spire", "well"],
  radhuset: ["lamp square", "rail bars", "ferry", "gondola", "bell", "harbour kiosk", "tower window", "town hall relief", "town hall frieze", "town hall passage"],
  slottet: ["barrier", "baluster", "rail tube", "palace", "lamp old", "town house", "grand", "storting", "theatre", "university", "statue"],
  holmenkollen: ["post", "chair", "jump tower", "inrun", "judges box", "lift shaft", "lift cage", "station shelter", "snow cave"],
  akerselva: ["log", "station hall", "workshop", "chimney", "dam", "silo", "weaving mill", "smithy", "anvil", "footbridge", "arch bridge", "flume", "chain bridge", "wooden house"],
  ekeberg: ["rail tube", "lamp old", "tram", "sculpture", "restaurant", "trestle", "gate leg", "wooden house", "quarry face"],
  nabolaget: ["lamp old", "plank wall", "rail bars", "post", "tram"],
  vigelandsparken: ["lamp park", "gate pillar", "gate lantern", "fountain giant", "rose bed", "hedge", "wheel of life", "monolith"],
  bygdoy: ["boathouse", "harbour kiosk", "bollard", "bygdoy ferry", "fram", "gjoa", "balsa raft", "reed boat", "oseberg ship", "loft", "storehouse", "rocking deck"],
  korketrekkeren: ["light pole", "shelter", "frognerseteren"],
  bjorvika: ["site fence", "container"],
  stortinget: ["train"],
  gamlebyen: ["lamp old", "market hall", "market stall", "dragon head", "longship", "church ruin"],
  ostensjovannet: ["nest rock", "bird hide"]
};

/**
 * What each level's props were drawn in before order 28 (their flat drawings' colours, read from the code at dbfea3d). The lane's
 * props may come no nearer any role than these did: every colour a level's props are drawn in now that its flat props were not
 * stands, role by role, at least as far off as the nearest of its flat props did, or 10 or more off (the palette test's
 * distance for anything that covers a field), whichever is less (as order 26 held the ground to the level's ground before it).
 */
const tar = [PAINT.tar, mix(PAINT.tar, INK, 0.35), mix(PAINT.tar, INK, 0.5), mix(PAINT.tar, WHITE, 0.15), mix(PAINT.tar, P.water, 0.5), INK, METAL.brass, P.woodDark, LAMP, METAL.pipe, METAL.pipeCap];
const lamp = [METAL.lampPost, METAL.lampHat, METAL.lampGlass];
/** The blue tram as it was drawn a column at a time before order 31 (Ekeberg's and Vålerenga's): its body, skirt, roof's edge and lamp-yellow windows. */
const tram = [TRAM.body, TRAM.skirt, mix(TRAM.body, WHITE, 0.3), LAMP];
/** Bygdøy's ships, rafts, storehouses, ferry and kiosk as order 67 found them, drawn flat. */
const OLD_BYGDOY = [M.oak, M.oakLight, M.oakDark, P.sail, M.framTrim, P.woodDark, P.wood, M.framHull, M.framHullLight, mix(M.framTrim, WHITE, 0.5), mix(GLASS.pane, P.sail, 0.4), M.balsa, M.balsaDark, mix(M.balsa, WHITE, 0.4), M.bamboo, M.reed, M.reedDark, mix(M.reed, WHITE, 0.3), M.rope, P.sailStripe, M.tar, M.tarLight, M.turf, PAINT.ferryWhite, PAINT.ferryShade, mix(P.grassDark, INK, 0.2), METAL.lampPost, METAL.lampHat];
const OLD: Record<string, string[]> = {
  langkaia: [PAINT.red, PAINT.redLine, PAINT.ochre, PAINT.ochreLine, PAINT.trim, ...tar, mix(P.woodDark, WHITE, 0.15), FACADE.marbleWall, WHITE, FACADE.marbleSeam, METAL.rail, P.wood, mix(P.wood, WHITE, 0.3)],
  // Order 68: the copper spire, drawn flat in old copper until then (its patina is 7.3 from the platforms' teal, as it always was).
  akershus: [METAL.lampPost, mix(METAL.lampPost, WHITE, 0.3), METAL.copper, METAL.copperLight, METAL.copperDark],
  radhuset: [...lamp, METAL.castIron, PAINT.ferryWhite, PAINT.ferryShade, PAINT.ferryRed, GLASS.pane, WHITE, INK, METAL.pipe, mix(METAL.pipe, WHITE, 0.35), METAL.rail, PAINT.tbane, mix(PAINT.tbane, WHITE, 0.4)],
  // Since order 52 with the palace as it was drawn flat before (its plaster, the light of its window cornices, its trim, glass, slate,
  // door and brass): its pale yellow is 5 from a coin's glint, as Slottet's palace has always been. (Order 53's Stortinget, theatre and
  // University keep inside these bounds as they are, so their old flat colours, the statues' copper 7 from the paint's teal among them,
  // were not added: the bound stays the stricter.)
  slottet: [P.iron, PARADE.russ, INK, mix(MASONRY.worn, INK, 0.1), MASONRY.worn, METAL.castIron, FACADE.palace, mix(FACADE.palace, WHITE, 0.4), mix(FACADE.palace, INK, 0.2), PAINT.trim, WHITE, GLASS.farWindow, ROOF.slate, P.woodDark, P.wood, METAL.brass, MASONRY.chimney],
  // The chairlift's chairs as they were before order 32: a red seat lit on top, the hanger, back and footrest in the cable's grey.
  // Since order 52 with the jump as it was drawn flat before (its tower's, the inrun's and the hut's colours: the darkest steel is
  // 8.7 from his helmet, as the jump's deck and lift frame always were).
  holmenkollen: [METAL.lampPost, ICY.rail, mix(ICY.rail, WHITE, 0.4), METAL.wire, ICY.steel, ICY.steelShade, ICY.steelDark, ICY.crust, ICY.groove, PAINT.red, PAINT.redLine, PAINT.trim, GLASS.farWindow, WHITE],
  // The river's logs as they were before order 32: bark lit on its top, darker fissures, the sawn ends and a ring. (Order 53's mills,
  // dam, silo, smithy, bridges, flume and Vaterland's houses keep inside the logs' bounds, so their old flat colours were not added:
  // Vaterland's ochre house is a paler ochre for it, its old paint 2.2 from a coin's gold.)
  akerselva: [RIVER.log, RIVER.logLight, mix(RIVER.log, INK, 0.25), RIVER.logEnd, RIVER.logRing],
  // Since order 52 with the trains as they were drawn a column at a time (their body, shade, band, doors, the lamp-lit windows, the
  // bogies, the red stripe, the line's roundel and its number): the lit windows are the kit's lamp, 7.7 from the paint.
  stortinget: [PAINT.shopDoor, PAINT.shopDoorPanel, METAL.brass, DOORWAY.wood, METRO.train, METRO.trainShade, METRO.trainBand, METRO.trainDoor, LAMP, METRO.trainBogie, INK, mix(METRO.trainStripe, INK, 0.18), PAINT.tbane, WHITE],
  ekeberg: [HILL.rail, ...lamp, LAMP, ...tram],
  nabolaget: [...lamp, LAMP, ...tram, PAINT.red, PAINT.redLine, PAINT.trim, PAINT.ochre, PAINT.ochreLine, PAINT.homeDoor, PAINT.homeDoorPanel, METAL.brass, DOORWAY.wood],
  vigelandsparken: [V.iron, mix(P.sail, WHITE, 0.3), P.sailStripe, V.granite, V.graniteLight, V.graniteShade],
  // Bygdøy's boathouses as they were drawn flat before order 53: red boards, their joints, the white trim, the dark door and the boat's
  // bow in it, the gable's red and the window's glass.
  // Since order 67 with its ships, rafts, storehouses, ferry and kiosk as they were drawn flat before (the ship's oak and its shields'
  // cream and yellow, Fram's black, her yellow rail and its pale moulding, the balsa, bamboo and reed, the sail's cream, the tar, the
  // ferry's white and band, the kiosk's green): the balsa, the reed and Fram's yellow were always 6.7 to 9.5 from his skin.
  bygdoy: [PAINT.red, PAINT.redLine, PAINT.trim, mix(P.woodDark, INK, 0.3), mix(P.wood, INK, 0.2), ROOF.red, GLASS.pane, ...OLD_BYGDOY],
  // Since order 67 with Frognerseteren as it was drawn flat before: its windows' warm glass (5.7 from a coin's gold, as it always was).
  korketrekkeren: [METAL.lampPost, INK, K.lantern, mix(P.sail, K.lantern, 0.5)],
  bjorvika: [SITE.fence, WHITE, mix(SITE.fence, SITE.shore, 0.25), SITE.graniteDark, SITE.hut, SITE.hutDark, SITE.hutLight],
  gamlebyen: [METAL.lampPost],
  // The nest rocks as they were before order 51: three grey trapezoids, a darker line every nine rows, a pale band on top.
  ostensjovannet: [mix(STONE.base, LAKE.stillDeep, 0.2), mix(mix(STONE.base, LAKE.stillDeep, 0.2), INK, 0.2), mix(STONE.light, WHITE, 0.2)]
};

/** The roles (ADR 0039, 0044) a prop must not come nearer than its old self: him, what hurts, where he stands, what he takes, a boss's "now", what he uses, the calm outline. */
const ROLE_NAMES = ["him", "enemy", "stand", "take", "now", "use", "calm"];

/** Every level's lane drawn as the palette test draws it, with the props kit noting what it drew and in what colours, and the doors besides. */
const inksOf: Record<string, Set<string>> = {};
const nearestOf: Record<string, Map<string, number>> = {};
async function drawEveryLevel() {
  // (The level's own things: what Loki has in his band, he draws himself, order 139.)
  DRESSED.on = false;
  PROPS.stuffs = new Set();
  const used: Record<string, Set<string>> = {};
  // The warning red's own (order 33): within 10 of it reads as "this hurts".
  const red = rgb(ENEMY.red);
  const near = new Map<string, boolean>();
  PROPS.near = (c) => near.get(c) ?? near.set(c, deltaE(rgb(c), red) < 10).get(c)!;
  for (const st of BUILT) {
    PROPS.used = new Set();
    PROPS.inks = new Map();
    PROPS.nearest = nearestOf[st.id] = new Map();
    levelPaint(await loadLevel(st.id), "day");
    // Doors are drawn from the scene's doors, which the walk has none of: the kiosk's and the home's, shut and open.
    target(areaRecorder().ctx);
    for (const open of [false, true]) {
      const door = { id: "d", kind: "door", x: 0, w: 14, h: 30, bottom: 100, sign: "", name: "", href: null, soon: false, secret: false, open, shake: 0 };
      if (st.id === "stortinget") panelDoor(door, PAINT.shopDoor, PAINT.shopDoorPanel);
      if (st.id === "nabolaget") panelDoor(door, PAINT.homeDoor, PAINT.homeDoorPanel);
    }
    used[st.id] = PROPS.used;
    inksOf[st.id] = new Set([...PROPS.inks.values()].flatMap((x) => [...x]));
  }
  PROPS.used = undefined;
  PROPS.inks = undefined;
  PROPS.near = undefined;
  PROPS.nearest = undefined;
  DRESSED.on = true;
  return used;
}

/** The walk over every level, made by whichever test asks first (order 35: the tests after the first read what it found, and asked alone they found nothing and passed). */
let walking: ReturnType<typeof drawEveryLevel> | null = null;
const walked = () => (walking ??= drawEveryLevel());

describe("the last flat things (order 28)", () => {
  test("every level draws its lamp posts, railings, walls, doors and boats from the props kit, and no level draws the kit's flat lamp post or panel door", async () => {
    const used = await walked();
    const missing: string[] = [];
    for (const [id, kinds] of Object.entries(EXPECTED)) for (const k of kinds) if (!used[id]?.has(k)) missing.push(`${id}: ${k}`);
    expect(missing).toEqual([]);
    // The flat drawers are the front page's (the kit's `lampPost`, `panelDoor`): no level of the viking game calls them.
    const dir = join(import.meta.dir, "../levels");
    const flat = readdirSync(dir)
      .filter((f) => f.endsWith(".ts") && !f.endsWith(".test.ts"))
      .filter((f) => /\b(lampPost|panelDoor)\b[^\n]*from "@larshansen\/pixelkit\/props"/.test(readFileSync(join(dir, f), "utf8")));
    expect(flat).toEqual([]);
  }, 120_000);

  test("every level that draws a prop has its old drawing's colours to stand against", async () => {
    await walked();
    const drawing = Object.entries(inksOf).filter(([, inks]) => inks.size).map(([id]) => id);
    expect(drawing.length).toBeGreaterThanOrEqual(11);
    expect(drawing.filter((id) => !OLD[id])).toEqual([]);
  });

  test("no prop is neon: every colour a prop is drawn in stands 8 or more off the glamour's family", async () => {
    await walked();
    const neon: string[] = [];
    for (const [kind, inks] of Object.entries(inksOf))
      for (const c of inks)
        for (const n of ROLES.glamour) {
          const d = deltaE(rgb(c), rgb(n));
          if (d < 8) neon.push(`${kind}: ${c} near ${n} (${d.toFixed(1)})`);
        }
    expect(neon).toEqual([]);
  });

  test("no level's props come nearer any role's colours than its flat props did, or than 10", async () => {
    await walked();
    const near: string[] = [];
    const table: string[] = [];
    for (const [id, inks] of Object.entries(inksOf)) {
      const old = OLD[id];
      if (!old || !inks.size) continue;
      const parts: string[] = [];
      for (const role of ROLE_NAMES) {
        const colours = ROLES.COLOURS[role];
        const least = (cs: Iterable<string>) => Math.min(...[...cs].flatMap((c) => colours.map((r) => deltaE(rgb(c), rgb(r)))));
        const before = least(old);
        const after = least(inks);
        parts.push(`${role} ${before.toFixed(1)}→${after.toFixed(1)}`);
        const bound = Math.min(before, 10);
        for (const c of inks) {
          if (old.includes(c)) continue;
          const d = least([c]);
          if (d < bound - 0.05) near.push(`${id}: ${c} near ${role}, ${d.toFixed(2)} (its flat props ${before.toFixed(2)}, so at least ${bound.toFixed(2)})`);
        }
      }
      table.push(`${id}: ${parts.join(", ")}`);
    }
    console.log(`The props against the roles, level by level, the least distance of its flat props → of its props now (CIEDE2000):\n  ${table.join("\n  ")}`);
    expect(near).toEqual([]);
  });

  // Order 33 (item 2): a harmless prop filled with a red near the warning red says "this hurts" where nothing does (the chairlift's
  // chairs had a back of red slats 6.1 from it). Every piece of every prop, wherever it stands, counted from its own pixels: no more
  // than a few within 10 of the warning red. What carries him is held as the page shows it, with the paint over its top, by
  // `render/warning.test.ts` (the chair's seat is red under the paint).
  test("no prop fills more than a few pixels within 10 of the warning red (what carries him: render/warning.test.ts)", async () => {
    await walked();
    const CARRIES = new Set(["chair", "ferry", "gondola", "rowboat", "log", "tram", "pontoons", "sauna cabin"]);
    const wrong: string[] = [];
    const table: string[] = [];
    for (const [id, kinds] of Object.entries(nearestOf))
      for (const [kind, n] of kinds) {
        if (!n) continue;
        table.push(`${id} ${kind}: ${n} pixels`);
        if (n > 12 && !CARRIES.has(kind)) wrong.push(`${id}: a ${kind} fills ${n} pixels within 10 of the warning red`);
      }
    console.log(`The props' pieces within 10 of the warning red, the most in one piece:\n  ${table.join("\n  ") || "none"}`);
    expect(wrong).toEqual([]);
  });

  test("every material is three to five tones of one hue, its contrast below the figures' (order 26's band)", async () => {
    await walked();
    const figures = Math.min(...[ENEMY.plum, ENEMY.orange, ENEMY.poison, ENEMY.pink, ENEMY.white].map((b) => deltaE(rgb(b), rgb(ENEMY.line))), deltaE(rgb(ROLES.him.tunic), rgb(ROLES.him.skin)));
    const wrong: string[] = [];
    const table: string[] = [];
    for (const s of PROPS.stuffs ?? new Set<Stuff>()) {
      const tones = [...new Set(s.ramp)];
      const span = deltaE(rgb(s.ramp[0]), rgb(s.ramp[s.ramp.length - 1]));
      table.push(`${s.name}: ${tones.length} tones, darkest to lightest ${span.toFixed(1)}`);
      if (tones.length < 3 || tones.length > 5) wrong.push(`${s.name}: ${tones.length} tones`);
      if (span > 40 || span >= figures) wrong.push(`${s.name}: darkest to lightest ${span.toFixed(1)} (the figures ${figures.toFixed(1)})`);
    }
    console.log(`The props' materials (the figures' contrast ${figures.toFixed(1)}):\n  ${table.sort().join("\n  ")}`);
    expect(wrong).toEqual([]);
  });

  // Order 35: every figure on one page. `tools/figures.ts` draws a sheet of every prop kind a level draws, named as a player would
  // say it in both languages (`alive/figures.ts`); a kind drawn with no name would come out unnamed.
  test("every prop kind a level draws has its name in both languages for the figures' page", async () => {
    const used = await walked();
    const kinds = await figureKinds(used);
    const unnamed = kinds.filter((f) => f.group === "prop" && !FIGURE_NAMES[f.file]?.en).map((f) => `${f.kind} (${f.levels.join(", ")})`);
    expect(unnamed).toEqual([]);
    // And the doors drawn from the scene's doors, which the walk has none of.
    expect(FIGURE_NAMES["prop-panel door"]).toBeDefined();
  });
});
