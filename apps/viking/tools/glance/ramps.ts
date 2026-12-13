// Order 88 (G35, ADR 0070): each material's ramp as the game draws it, darkest first: every tone's lightness (L*), chroma and hue
// (CIELAB); the hue it turns a step (where both tones have colour enough to have a hue, chroma 4 or more) and whether the lighter tone
// is the warmer; and its range (L* and CIEDE2000, darkest to lightest). The materials are the five most seen (stone, earth, foliage,
// brick and wood, water) and the clouds, read from where the game keeps them.
//
//   bun tools/glance/ramps.ts [--md]
//
// `--md` prints a table for a review file.

import { INK, PALETTE, PLANTS, RIVER, STONE, WHITE } from "@larshansen/pixelkit/palette";
import * as PARK from "@larshansen/pixelkit/swatches/park";
import { mix } from "@larshansen/pixelkit/paint";
import { BED, BRICKS, CRATE, DECK, FORTRESS, JETTY, MARBLE, QUAY, ROCK, earthOf, type Grain } from "../../src/alive/ground";
import { WOOD } from "../../src/alive/props";
import { toneOf } from "../../src/alive/upright";
import { lch } from "../../src/alive/ramp";
import { deltaE, parseColour } from "../../src/render/fields";
import { loadLevel } from "../../src/levels/index";

const md = process.argv.includes("--md");
// The materials order 88 gathered into one module (`alive/craft.ts`); before it, each where it was drawn.
const P = PALETTE;
const CRAFT = ((await import("../../src/alive/craft" as string).catch(() => null)) ?? {
  LEAF: ["#4a5f48", "#5b7354", "#71876a"],
  NEEDLE: ["#33473d", "#40574b", "#536a5d"],
  LIME: [PARK.limeDark, PARK.lime, PARK.limeShine],
  MILL: [mix(RIVER.brick, INK, 0.38), RIVER.brickLine, RIVER.brick, mix(RIVER.brick, WHITE, 0.16)],
  WATER: ["#2a6384", "#2b6a8e", mix(P.water, "#2b6a8e", 0.5), P.water, mix(P.water, P.foam, 0.6), P.foam],
  CLOUD_DAY: ["#ffffff"]
}) as Record<"LEAF" | "NEEDLE" | "LIME" | "MILL" | "WATER" | "CLOUD_DAY" | "ALDER" | "BIRCH_LEAF", readonly string[]>;
// Since order 88 the set draws every material hue-shifted (`toned`): the ramp drawn, where it is there.
const GROUND = await import("../../src/alive/ground");
const drawn = (g: Grain): Grain => ("toned" in GROUND ? (GROUND as unknown as { toned(g: Grain): Grain }).toned(g) : g);
const rgb = (c: string) => parseColour(c)!.rgb;

/** Each material: its family, its name, where it is seen, its ramp darkest first. */
const list: { family: string; name: string; where: string; ramp: readonly string[] }[] = [];
const add = (family: string, name: string, where: string, ramp: readonly string[]) => list.push({ family, name, where, ramp });

add("stone", "quay granite", "Langkaia, Akershus, Rådhuset, Bjørvika's quays (`QUAY`)", drawn(QUAY).ramp);
add("stone", "fortress", "Akershus's walls (`FORTRESS`)", drawn(FORTRESS).ramp);
add("stone", "marble", "the Opera's ramp (`MARBLE`)", drawn(MARBLE).ramp);
add("stone", "rock", "Akerselva, Holmenkollen, Nordmarka (`ROCK`)", drawn(ROCK).ramp);
// Earth: the ground under the lane in three levels, as each level's surface makes it.
for (const id of ["langkaia", "akerselva", "vigelandsparken"]) {
  const def = await loadLevel(id);
  const g = drawn(earthOf(def.art.ground(40)));
  add("earth", `earth (${id})`, `${id}'s ground under its top (\`earthOf\`)`, g.ramp);
  add("earth", `its top (${id})`, `${id}'s grass band (\`earthOf\`'s band)`, g.band ?? []);
}
add("earth", "the bed under water", "every harbour's and moat's bed (`BED`)", drawn(BED).ramp);
add("foliage", "mid-ground tree", "every level's mid-ground (`alive/midground.ts`)", CRAFT.LEAF);
add("foliage", "mid-ground spruce", "every level's mid-ground", CRAFT.NEEDLE);
add("foliage", "park lime", "Vigelandsparken's limes", ((await import("../../src/levels/vigelandsparken")) as { LIME?: string[] }).LIME ?? CRAFT.LIME);
if (CRAFT.ALDER) add("foliage", "bank alder", "Akerselva's bank, Slottet's park", CRAFT.ALDER);
if (CRAFT.BIRCH_LEAF) add("foliage", "bank birch", "Akerselva's bank, Karl Johan's trees", CRAFT.BIRCH_LEAF);
add("brick", "brick", "Gamle Oslo, Gamlebyen's brick (`BRICKS`)", drawn(BRICKS).ramp);
add("brick", "mill brick", "Akerselva's mills", ((await import("../../src/levels/akerselva")) as { MILL_BRICK?: { ramp: string[] } }).MILL_BRICK?.ramp ?? CRAFT.MILL);
add("wood", "jetty planks", "every jetty and deck (`JETTY`)", drawn(JETTY).ramp);
add("wood", "deck", "the longship's stern (`DECK`)", drawn(DECK).ramp);
add("wood", "crate", "every crate (`CRATE`)", drawn(CRATE).ramp);
add("wood", "wood (props)", "the props kit's planks (`WOOD`)", WOOD.ramp);
add("water", "lane water", "every level's water at the lane (`render/tiles.ts`)", CRAFT.WATER);
add("cloud", "the kit's day cloud", "Langkaia, Ekeberg, Stortinget, Østensjøvannet: where a level has no sky of its own", "cloudDay" in CRAFT ? (CRAFT as unknown as { cloudDay(): string[] }).cloudDay() : CRAFT.CLOUD_DAY);
add("cloud", "a place's cumulus", "Slottet's own sky (`toneOf`)", toneOf("day", (await loadLevel("slottet")).looks?.day).cumulus.slice().reverse());
void PALETTE;
void PLANTS;
void STONE;
void mix;

/** Warmth of a hue: 1 at a low sun's yellow (80), -1 at the shade's blue-violet (260). */
const warmth = (h: number) => Math.cos(((h - 80) * Math.PI) / 180);

const rows: string[] = [];
if (md) rows.push("| Family | Material | Tones | L* darkest to lightest | Hue a step (degrees; + warmer toward the light) | Range: L*, CIEDE2000 |", "|---|---|---|---|---|---|");
for (const m of list) {
  const tones = [...new Set(m.ramp)];
  const t = tones.map(lch);
  const steps: string[] = [];
  for (let i = 0; i + 1 < t.length; i++) {
    const a = t[i];
    const b = t[i + 1];
    if (a.C < 4 || b.C < 4) {
      steps.push("grey");
      continue;
    }
    const d = Math.abs(((b.h - a.h + 540) % 360) - 180);
    const warmer = warmth(b.h) > warmth(a.h) + 0.005;
    const cooler = warmth(b.h) < warmth(a.h) - 0.005;
    steps.push(`${warmer ? "+" : cooler ? "-" : ""}${d.toFixed(0)}`);
  }
  const L = t.map((x) => x.L.toFixed(0)).join(" ");
  const range = `${(t.at(-1)!.L - t[0].L).toFixed(0)}, ${deltaE(rgb(tones[0]), rgb(tones.at(-1)!)).toFixed(1)}`;
  if (md) rows.push(`| ${m.family} | ${m.name} | ${tones.join(" ")} | ${L} | ${steps.join(", ")} | ${range} |`);
  else rows.push(`${m.family.padEnd(8)} ${m.name.padEnd(28)} ${tones.join(" ")}\n         L* ${L}; hue a step ${steps.join(", ")}; range ${range}`);
}
console.log(rows.join("\n"));
