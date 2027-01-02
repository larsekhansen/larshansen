import { expect, test } from "bun:test";
import { Glob } from "bun";
import { Shelf, into, letGo, tidy } from "./shelf";

const SRC = `${import.meta.dir}/..`;
const canvas = () => ({ width: 40, height: 30 }) as HTMLCanvasElement;
/** Frames enough for everything let go to be emptied. */
const later = () => {
  for (let i = 0; i < 500; i++) tidy();
};

test("a level's own things go two levels on; what is still asked for, and what the map drew, stay", () => {
  const s = new Shelf<string, HTMLCanvasElement>(letGo);
  const put = (k: string) => (s.set(k, canvas()), s.get(k)!);
  into("kart");
  const map = put("the line");
  into("langkaia");
  const quay = put("the quay");
  const him = put("him");
  into("kart");
  into("langkaia");
  expect(s.get("the quay")).toBe(quay);
  into("kart");
  into("akershus");
  const wall = put("the wall");
  expect(s.get("him")).toBe(him);
  later();
  // Going back a level costs nothing.
  into("kart");
  into("langkaia");
  expect(s.get("the quay")).toBe(quay);
  expect(s.get("him")).toBe(him);
  expect(quay.width).toBe(40);
  into("akershus");
  into("radhuset");
  // Asked for in the last level but one and not since: gone, its pixels too, but not all in one frame.
  expect(s.get("the quay")).toBeUndefined();
  expect(s.get("him")).toBeUndefined();
  expect(s.get("the wall")).toBe(wall);
  expect(s.get("the line")).toBe(map);
  later();
  expect([quay.width, quay.height, him.width, wall.width, map.width]).toEqual([1, 1, 1, 40, 40]);
  // Drawn again, it is made again.
  put("the quay");
  expect(s.get("the quay")).not.toBe(quay);
});

test("a lost life, a restart, the map and back let nothing go", () => {
  const s = new Shelf<string, HTMLCanvasElement>(letGo);
  into("slottet");
  s.set("a", canvas());
  for (const at of ["slottet", "kart", "slottet", "slottet", "kart", "kart", "slottet"]) into(at);
  later();
  expect(s.get("a")!.width).toBe(40);
});

/** What may keep canvases in a `Map` of its own, and how it lets them go. */
const OWN: Record<string, string> = {
  "alive/falling.ts": "the light of one place and of the line's map, let go when another place is lit (`dress`, `soften`)",
  "alive/ground.ts": "what the light finished, kept by `alive/falling.ts`; the ground's tiles, which levels share by their material",
  "alive/props.ts": "the pieces a tool asks for, never the page",
  "alive/shelf.ts": "the shelves",
  "page/first.ts": "the birds of one page, let go when it is gone or painted anew (`letGo`); it comes before the shelves do",
  "page/playing.ts": "the eleven words and letters that fly over one page, let go when it is gone or painted anew (`letGo`)",
  "render/glide.ts": "the page's own layers",
  "render/sprite.ts": "until `alive/pixels.ts` has come with the shelf"
};

test("nothing painted is kept but on a shelf: no Map of canvases of a file's own", async () => {
  const files = [...new Glob("**/*.ts").scanSync(SRC)].filter((f) => !/\.(test|walk|worker)\.ts$/.test(f) && !/^(grain|debug)/.test(f));
  const text = new Map(await Promise.all(files.map(async (f) => [f, await Bun.file(`${SRC}/${f}`).text()] as const)));
  // Whatever has a canvas in it, by its type's name.
  const holds = new Set(["HTMLCanvasElement", "CanvasRenderingContext2D"]);
  for (const t of text.values()) for (const m of t.matchAll(/^(?:export )?(?:interface|type) (\w+)[^{=]*[{=]([\s\S]*?)^(?:\}|\S.*;$)/gm)) if (/HTMLCanvasElement|CanvasRenderingContext2D/.test(m[2])) holds.add(m[1]);
  expect(holds.has("Sprite")).toBe(true);
  const found = new Set<string>();
  for (const [f, t] of text) for (const m of t.matchAll(/new Map<(.+?)>+\(|: Map<(.+?)>/g)) if (((m[1] ?? m[2]).match(/\w+/g) ?? []).some((w) => holds.has(w))) found.add(f);
  expect([...found].filter((f) => !OWN[f]).sort()).toEqual([]);
});

test("no large piece is held in a constant: it would be empty when he comes back", async () => {
  const bad: string[] = [];
  for (const f of new Glob("**/*.ts").scanSync(SRC)) for (const m of (await Bun.file(`${SRC}/${f}`).text()).matchAll(/^(?:export )?(?:const|let) (\w+)[^=\n]*= (?:custom|known)\(/gm)) bad.push(`${f}: ${m[1]}`);
  expect(bad).toEqual([]);
});
