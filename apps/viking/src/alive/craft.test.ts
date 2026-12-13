import { describe, expect, test } from "bun:test";
import { PAINT, PALETTE } from "@larshansen/pixelkit/palette";
import { readFileSync } from "node:fs";
import { quiet } from "./ramp";

// Order 88 (ADR 0070): the colours quietened behind the lane in files of the first script (Langkaia's level and the longship) are written
// out there, since `alive/ramp.ts` is feel's file and the first script may not import it; they are what `quiet` makes.
describe("the first script's quietened colours are quiet's (order 88)", () => {
  test("Langkaia's sheds and the longship's sail", () => {
    const langkaia = readFileSync(new URL("../levels/langkaia.ts", import.meta.url), "utf8");
    const ship = readFileSync(new URL("../render/ship.ts", import.meta.url), "utf8");
    const at = (src: string, name: string) => new RegExp(`const ${name} = "(#[0-9a-f]{6})"`).exec(src)?.[1];
    expect(at(langkaia, "SHED_RED")).toBe(quiet(PAINT.red));
    expect(at(langkaia, "SHED_RED_LINE")).toBe(quiet(PAINT.redLine));
    expect(at(langkaia, "SHED_OCHRE")).toBe(quiet(PAINT.ochre, 0.25));
    expect(at(langkaia, "SHED_OCHRE_LINE")).toBe(quiet(PAINT.ochreLine, 0.25));
    expect(at(ship, "SAIL_RED")).toBe(quiet(PALETTE.sailStripe, 0.3));
    // And neither imports from feel's files.
    for (const src of [langkaia, ship]) expect(src).not.toMatch(/from "\.\.\/alive\//);
  });
});

// Order 88 found it the hard way: when `alive/craft.ts` imported the park's swatches, feel's file imported Vigelandsparken's and
// Akerselva's files, which import feel's, and no level came. The ramps a level's own swatches make are worked out in its own file.
describe("feel's craft imports no level's own file (order 88)", () => {
  test("craft.ts, crown.ts, ramp.ts and water.ts import only the kit's shared colours", () => {
    for (const name of ["craft", "crown", "ramp", "water"]) {
      const src = readFileSync(new URL(`./${name}.ts`, import.meta.url), "utf8");
      expect(src).not.toMatch(/from "@larshansen\/pixelkit\/swatches\//);
      expect(src).not.toMatch(/from "\.\.\/levels\//);
    }
  });
});
