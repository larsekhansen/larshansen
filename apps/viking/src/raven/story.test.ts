import { afterEach, describe, expect, test } from "bun:test";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { AGAIN_KEY, STORY_KEY, TALKS, again, along, calledOut, feathered, over, retell, retold, talksOf, tell, told, untold } from "./story";

// What has been told, and in what order (orders 150 and 154, ADRs 0137 and 0147). A name told on this page stays told, so each test has its own way in.

const had = { location: globalThis.location, localStorage: globalThis.localStorage };
function at(search: string, kept?: string[]) {
  const shelf = new Map<string, string>(kept ? [[STORY_KEY, JSON.stringify(kept)]] : []);
  Object.assign(globalThis, { location: { search }, localStorage: { getItem: (k: string) => shelf.get(k) ?? null, setItem: (k: string, v: string) => void shelf.set(k, v) } });
  return shelf;
}
afterEach(() => void Object.assign(globalThis, had));
const lane = () => ({ now: untold("nabolaget"), there: along("nabolaget"), feather: feathered() });

describe("line 2, after Gamle Oslo (order 155)", () => {
  const LINE2 = ["bygdoy", "vigelandsparken", "korketrekkeren"];
  test("to whoever has not been told of Gamle Oslo there is nothing of him there; told of it there is, and each talk by itself", () => {
    for (const level of LINE2) {
      at("", ["langkaia", "ekeberg"]);
      expect([along(level), ...talksOf(level).map(untold)]).toEqual([false, ...talksOf(level).map(() => false)]);
      at("", ["ekeberg", "nabolaget"]);
      expect([along(level), ...talksOf(level).map(untold)]).toEqual([true, ...talksOf(level).map(() => true)]);
    }
    expect(talksOf("bygdoy")).toEqual(["bygdoy/bench", "bygdoy"]);
    for (const [kept, left] of [["bygdoy", "bygdoy/bench"], ["bygdoy/bench", "bygdoy"]]) (at("", ["ekeberg", "nabolaget", kept]), expect(talksOf("bygdoy").filter(untold)).toEqual([left]));
  });
  test("the addresses: what comes before is told, the feather is in his belt, and under ?debug alone nothing is to come", () => {
    for (const level of LINE2) {
      at(`?debug&talk&level=${level}`, []);
      expect([along(level), feathered(), calledOut(), talksOf(level).every(untold)]).toEqual([true, true, false, true]);
      at(`?debug&level=${level}`, ["ekeberg", "nabolaget"]);
      expect([along(level), feathered(), talksOf(level).some(untold)]).toEqual([true, false, false]);
    }
  });
  test("he has called for the last time when it is told by the ship, and not before", () => {
    at("", ["ekeberg", "nabolaget", "bygdoy/bench"]);
    expect(calledOut()).toBe(false);
    at("", ["bygdoy"]);
    expect(calledOut()).toBe(true);
    at("?debug&level=slottet", ["bygdoy"]);
    expect(calledOut()).toBe(false);
  });
});

describe("when it is over (order 157)", () => {
  const before = "langkaia,akershus,radhuset,slottet,nordmarka,stortinget,ekeberg,nabolaget,bygdoy,bygdoy/bench,vigelandsparken,korketrekkeren,ostensjovannet,bjorvika,gamlebyen";
  test("nothing goes on saying that somebody is missing: he calls from the first flags again, and it is not told twice", () => {
    at(`?debug&new&level=encore&cleared=${before}`);
    expect([over(), untold("encore"), calledOut(), feathered()]).toEqual([false, true, true, true]);
    at(`?debug&new&level=encore&cleared=${before},encore`);
    expect([over(), untold("encore"), calledOut(), feathered()]).toEqual([true, false, false, true]);
  });
  test("the last show knows nothing of any of it for whoever has not been told of Gamle Oslo", () => {
    at("?debug&new&level=encore&cleared=langkaia,ekeberg");
    expect([untold("encore"), along("encore")]).toEqual([false, false]);
    at("", ["langkaia", "ekeberg"]);
    expect([untold("encore"), along("encore"), over()]).toEqual([false, false, false]);
  });
});

// (With `nabolaget` taken out of `TALKS` there is nothing of this, and nothing to hold.)
describe.skipIf(!TALKS.nabolaget)("Gamle Oslo after Ekeberg (order 154)", () => {
  test("to whoever has runes and not the story, nothing of it: no raven, no feather, and nobody stops him", () => {
    for (const kept of [[], ["langkaia", "slottet"]]) (at("", kept), expect(lane()).toEqual({ now: false, there: false, feather: false }));
  });
  test("told of Ekeberg: it is to come, and the feather is his; told of both, it is over, and the raven is there", () => {
    at("", ["ekeberg"]);
    expect(lane()).toEqual({ now: true, there: true, feather: true });
    at("", ["ekeberg", "nabolaget"]);
    expect(lane()).toEqual({ now: false, there: true, feather: true });
  });
  test("under ?debug nothing is to come and there is no feather, whatever is kept; and his places are there", () => {
    at("?debug&level=nabolaget", ["ekeberg"]);
    expect(lane()).toEqual({ now: false, there: true, feather: false });
  });
  test("the addresses: this untold and what comes before it told; and as to somebody new, by what is in `cleared`", () => {
    at("?debug&talk&level=nabolaget");
    expect(lane()).toEqual({ now: true, there: true, feather: true });
    at("?debug&talk&level=ekeberg");
    expect([untold("ekeberg"), feathered()]).toEqual([true, false]);
    at("?debug&new&level=nabolaget");
    expect(lane()).toEqual({ now: false, there: false, feather: false });
    at("?debug&new&level=nabolaget&cleared=slottet,ekeberg");
    expect(lane()).toEqual({ now: true, there: true, feather: true });
    at("?debug&quill&level=slottet");
    expect([feathered(), told("slottet")]).toEqual([true, true]);
  });
  test("the map's sign by Langkaia says where we are, to whoever has been told it, and never in more lines than it had", async () => {
    const { STORY_SIGN } = await import("../levels/kart");
    await import("../levels/kartArt");
    const { STORY } = await import("../game/story");
    const of = (kept: string[]) => (at("", kept), [STORY_SIGN.lines.nb, STORY_SIGN.lines.en]);
    for (const [k, w] of [STORY.nb, STORY.en].entries()) {
      expect(of([])[k]).toEqual(w.sign);
      // (The first page is enough: an old save has it over the map, beside this sign. Order 159.)
      expect(of(["opening"])[k]).toEqual([...w.sign.slice(0, 3), w.missing]);
      expect(of(["langkaia"])[k]).toEqual([...w.sign.slice(0, 3), w.missing]);
      expect(of(["langkaia", "ekeberg"])[k]).toEqual([...w.sign.slice(0, 2), w.missing, w.taken]);
      expect(w.sign.length).toBe(4);
      // The same rows each time it is asked: the page keeps where a sign's words stand by them.
      expect(of(["langkaia"])[k]).toBe(of(["langkaia"])[k]);
    }
    at("?debug", ["langkaia", "ekeberg"]);
    expect(STORY_SIGN.lines.nb).toEqual(STORY.nb.sign);
  });
  test("with nothing to read from, it is told as the levels come, once on this page; the last, for it stays told", () => {
    at("");
    Object.assign(globalThis, { localStorage: undefined });
    expect([untold("ekeberg"), untold("nabolaget")]).toEqual([true, false]);
    tell("ekeberg");
    expect([untold("ekeberg"), untold("nabolaget"), feathered()]).toEqual([false, true, true]);
    tell("nabolaget");
    expect(lane()).toEqual({ now: false, there: true, feather: true });
    expect(Object.keys(TALKS).length).toBe(15);
  });
});

describe("from the beginning (order 158)", () => {
  /** Every name that anything is kept under, as the code has them. */
  const names = () => {
    const src = join(import.meta.dir, "..");
    const all = (readdirSync(src, { recursive: true }) as string[]).filter((f) => f.endsWith(".ts") && !f.includes(".test")).map((f) => readFileSync(join(src, f), "utf8"));
    return [...new Set(all.flatMap((t) => [...t.matchAll(/["'`](viking\.[a-zA-Z]+)["'`]/g)].map((m) => m[1])))].filter((k) => k !== "viking.probe");
  };
  const shelf = (search: string, full: [string, string][]) => {
    const kept = new Map(full);
    Object.assign(globalThis, { location: { search }, localStorage: { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void kept.set(k, v), removeItem: (k: string) => void kept.delete(k) } });
    return kept;
  };
  const ended = JSON.stringify(["opening", ...Object.keys(TALKS)]);
  const done = () => void (again.begun = false);

  test("what has been won is never lost: of all that is kept, only what has been told is told again, and that it has been over once is remembered", () => {
    const full = names().map((k): [string, string] => [k, k === STORY_KEY ? ended : `won:${k}`]).filter(([k]) => k !== AGAIN_KEY);
    for (const k of ["viking.progress", "viking.feather", "viking.featherGold", "viking.crowned", "viking.gifts", "viking.ended", "viking.run", "viking.help"]) expect(full.map(([k]) => k)).toContain(k);
    const kept = shelf("", full);
    retell();
    const told = [STORY_KEY, "viking.told", "viking.quay"];
    for (const [k, v] of full) if (!told.includes(k)) expect([k, kept.get(k)]).toEqual([k, v]);
    expect([kept.get(STORY_KEY), kept.get(AGAIN_KEY), kept.has("viking.told"), kept.has("viking.quay")]).toEqual(['["opening"]', "1", false, false]);
    expect([...kept.keys()].filter((k) => !full.some(([q]) => q === k))).toEqual([AGAIN_KEY]);
    done();
  });
  test("then all of it is to come, one thing after the other, as the first time; and somebody answers, now and when the page is loaded again, and when it is over once more", () => {
    const kept = shelf("", [[STORY_KEY, ended]]);
    expect([retold(), over(), untold("langkaia")]).toEqual([false, true, false]);
    retell();
    const now = () => [retold(), over(), feathered(), untold("langkaia"), untold("ekeberg"), untold("nabolaget"), along("bygdoy"), told("opening")];
    expect(now()).toEqual([true, false, false, true, true, false, false, true]);
    done();
    expect(now()).toEqual([true, false, false, true, true, false, false, true]);
    kept.set(STORY_KEY, ended);
    expect([retold(), over(), untold("langkaia")]).toEqual([true, true, false]);
  });
  test("at an address nothing is kept of it; and `&again` is the second telling", () => {
    const kept = shelf("?debug&new&level=encore&cleared=ekeberg,nabolaget,encore", [[STORY_KEY, ended]]);
    expect([over(), retold()]).toEqual([true, false]);
    retell();
    expect([over(), retold(), untold("langkaia"), along("bygdoy")]).toEqual([false, true, true, false]);
    expect([...kept]).toEqual([[STORY_KEY, ended]]);
    done();
    shelf("?debug&new&again&level=langkaia", []);
    expect([retold(), untold("langkaia")]).toEqual([true, true]);
    shelf("?debug&new&level=langkaia", [[AGAIN_KEY, "1"]]);
    expect(retold()).toBe(false);
  });
});
