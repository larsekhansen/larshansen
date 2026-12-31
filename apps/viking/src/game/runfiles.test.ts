import { describe, expect, test } from "bun:test";
import { createHash } from "node:crypto";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

// Order 71 (ADR 0059): the classic body is today's body to the bit. Every sloppy run file with it (`tools/review/fresh.ts`, seeds 201 to 260 at
// ±2 and ±4) is byte-identical with order 70's; the suite holds three of the seventeen (the three quickest to play) by their md5 sums,
// as `md5sum` prints them. All seventeen, and the snappy body's, are in `o71/levels.md`; how to take them, `handbook/playbook.md`.
// A change that moves one of these on purpose (a level, the rules, the classic body) says so and writes the new sum here.
// Order 99 (ADR 0081) moved two on purpose: his hurt area (1 px less each side, 2 at the top) lets by what only brushed his body's edge
// (encore 23 runs of 120 changed, Akershus 47; Korketrekkeren none; `o99/after.md`). Order 98's sums: encore 112b3fb5..., Akershus
// 49f3e97e....
// Order 149 (ADR 0134) moved Akershus's on purpose: three guards and two rats answer him (`o149/after.md`). Before: f96218ad....
// Order 152 (ADR 0142) moved it again: the ledge under the well is a tile longer each way, and one run of 120 falls into the well (`o152/after.md`). Before: 17944f5b....

const REVIEW = resolve(import.meta.dir, "../../tools/review");
const CLASSIC: Record<string, string> = {
  encore: "94495f384b05620294be7b3526971eba",
  korketrekkeren: "90ecd44e4eadffd4ed78d6bbde315f64",
  akershus: "b7ff1e96aedd59ce501b215a4355540a"
};

describe("the classic body's run files (order 71)", () => {
  test("three levels' sloppy run files with the classic body are byte for byte order 70's", async () => {
    const dir = mkdtempSync(join(tmpdir(), "runfiles-"));
    try {
      const env = { ...process.env };
      delete env.FEEL;
      const runs = Object.keys(CLASSIC).map((id) =>
        Bun.spawn(["bun", "--no-install", "fresh.ts", `levels=${id}`, "ks=2,4", "seeds=60", "first=201", `out=${join(dir, `fs-${id}.jsonl`)}`], { cwd: REVIEW, env, stdout: "ignore", stderr: "ignore" }).exited
      );
      expect(await Promise.all(runs)).toEqual(Object.keys(CLASSIC).map(() => 0));
      const sums = Object.fromEntries(Object.keys(CLASSIC).map((id) => [id, createHash("md5").update(readFileSync(join(dir, `fs-${id}.jsonl`))).digest("hex")]));
      expect(sums).toEqual(CLASSIC);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  }, 300_000);
});
