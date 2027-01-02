import { afterAll, expect, test } from "bun:test";
import { newPlay, stepPlay } from "../game/play";
import { loadLevel } from "../levels/index";
import { createCompany } from "./company";

// Who goes with him from one level to the next on one page (`company.ts`).

const g = globalThis as unknown as { document?: unknown; localStorage?: unknown; window?: unknown };
const was = [g.document, g.localStorage, g.window];
afterAll(() => void ([g.document, g.localStorage, g.window] = was));

test("whoever comes straight to the last show on a page, and then to Langkaia, has the raven there (order 159)", async () => {
  const kept = new Map([["viking.story", JSON.stringify(["opening", "langkaia", "ekeberg", "nabolaget"])]]);
  g.localStorage = { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void kept.set(k, v), removeItem: (k: string) => void kept.delete(k) };
  // A page where anything can be asked of anything, and nothing comes of it.
  const el: unknown = new Proxy(() => undefined, { get: (_, k) => (k === Symbol.toPrimitive ? () => 0 : k === "then" ? undefined : el), apply: () => el, set: () => true });
  const all = await Promise.all(["encore", "langkaia"].map(loadLevel));
  g.window = el;
  g.document = { hidden: false, addEventListener() {}, documentElement: { lang: "nb" }, body: el, createElement: () => el, getElementById: () => null, querySelector: () => null };
  const company = createCompany({ sound() {}, hush() {}, voices() {}, taken: () => false } as unknown as Parameters<typeof createCompany>[0]);
  const here = async (k: 0 | 1) => {
    const p = newPlay(all[k]);
    company.visit(p);
    for (let n = 0; n < 6; n++) company.drawn();
    await new Promise((r) => setTimeout(r, 400));
    return p;
  };
  await here(0);
  const p = await here(1);
  const [at] = p.def.ravens!.perches as { x: number; y: number }[];
  // (He comes as the viking does.)
  p.body.x = at.x - 60;
  for (let n = 0; n < 240; n++) stepPlay(p, { left: false, right: false, jumpHeld: false, jumpPressed: false } as Parameters<typeof stepPlay>[1]), company.step(p);
  // A label over his head would have to go higher, for he sits there.
  expect(company.lifts(at.x, at.y)).toBeGreaterThan(0);
});
