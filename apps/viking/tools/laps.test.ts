import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { apply, debugEdits, feelEdits, kitEdits, lightEdits, mainEdits, table } from "./laps";

// `tools/laps.ts` (order 123, #433 item 7): the places it patches are still found once in the page's frame, the perf readout and the
// kit's pass, so a later order's laps time the drawers they name; and its table reads `glance/perf.ts`'s lines.
const src = (f: string) => readFileSync(resolve(import.meta.dir, "..", f), "utf8");

describe("the per-drawer laps (order 123)", () => {
  test("every place it patches is found once, and the laps go in: one before each drawer, the clock in `perf`, four in the kit's pass", () => {
    const main = apply(src("src/main.ts"), mainEdits(), "main.ts");
    // Every edit but the first (the `lap` it defines) puts one in, and the skirt's two (its own, and what follows it).
    expect(main.match(/\blap\("/g)?.length).toBe(mainEdits().length);
    expect(apply(src("src/debug.ts"), debugEdits(), "debug.ts")).toContain('" | laps "');
    expect(apply(src("../../packages/pixelkit/src/stage.ts"), kitEdits(), "stage.ts").match(/__lap\?\.\("c\./g)?.length).toBe(4);
    // Feel's six and what follows one of them, and the light file's three (order 145).
    expect(apply(src("src/render/feel.ts"), feelEdits(), "feel.ts").match(/__lap\?\.\("/g)?.length).toBe(7);
    expect(apply(src("src/render/light.ts"), lightEdits(), "light.ts").match(/__lap\?\.\("l\./g)?.length).toBe(3);
    expect(() => apply("nothing", mainEdits(), "main.ts")).toThrow("mend tools/laps.ts");
  });

  test("the table: the heaviest places first, each drawer's ms, their sum and the mean", () => {
    const tsv = ["a\tx\t1\t1\t20\tperf: ... | laps sky=2.00 night=10.00", "b\tx\t1\t1\t30\tperf: ... | laps sky=4.00 night=16.00", "c\tx\t1\t1\t\t"].join("\n");
    expect(table(tsv, 2).split("\n")).toEqual(["place\tms\tsum\tnight\tsky", "b\t30.0\t20.0\t16.0\t4.0", "a\t20.0\t12.0\t10.0\t2.0", "mean\t25.0\t16.0\t13.0\t3.0"]);
  });
});
