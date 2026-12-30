import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { DOC, expectOf, formFaults, judge, linksOf } from "./links";

// Lars's page (`docs/games/handbook/for-lars.md`, order 59) read alone, as `bun tools/links.ts --form` reads it: whether it reads well
// in a terminal and on GitHub, and whether every address in it names only what the page reads. That each address comes up as named
// in a browser is `tools/links.ts` without `--form`, which `docs/games/handbook/scripts/review.sh` runs against a build.

describe("Lars's page and its addresses", () => {
  const text = readFileSync(DOC, "utf8");

  test("every line plain text under 100 columns, every address a full link to the live site on a line of its own", () => {
    expect(formFaults(text)).toEqual([]);
    expect(linksOf(text).length).toBeGreaterThan(40);
  });

  test("every address names a level, a sky, an event and options the page reads", () => {
    expect(linksOf(text).flatMap((k) => expectOf(k.url).faults.map((f) => `line ${k.line}: ${f}`))).toEqual([]);
  });

  test("the checks catch what they are for (planted faults)", () => {
    const V = "https://larshansen.dev/viking/?debug&";
    expect(formFaults(`${"x".repeat(100)}`)).toHaveLength(1);
    expect(formFaults(`See ${V}level=slottet here`)).toEqual(["line 1: the address is not on a line of its own"]);
    expect(formFaults("larshansen.dev/viking/?debug&level=slottet")).toEqual(["line 1: an address without https://"]);
    expect(formFaults("https://example.com/viking/")).toEqual(["line 1: not an address of https://larshansen.dev/viking/ or https://maze.larshansen.dev/"]);
    expect(formFaults("a\u0007bell")).toHaveLength(1);
    expect(expectOf(`${V}level=slotet`).faults).toEqual(['no level "slotet"']);
    expect(expectOf(`${V}level=slottet&sky=dusk`).faults).toEqual(['no sky "dusk"']);
    expect(expectOf(`${V}level=slottet&place=3`).faults).toEqual(['the viking page does not read "place"']);
    expect(expectOf(`${V}level=slottet&on=jump`).faults).toEqual(['no event "jump" for on=']);
    expect(expectOf(`${V}cleared=all`).faults).toEqual(["the map without told or untold: the opening card may cover it", "the map without #kart: a browser with no progress opens the first level"]);
    expect(expectOf("https://maze.larshansen.dev/?debug&level=9").faults).toEqual(["no maze level 9"]);
    // And in the browser: what did not come up is named.
    const want = expectOf(`${V}level=slottet&x=3460&card`).want;
    const got = { level: "slottet", hx: 3460, onScreen: true, him: [0, 0], finish: true, cards: [], staged: ["card"], help: "" };
    expect(judge(want, got)).toEqual([]);
    expect(judge(want, { ...got, level: "langkaia", hx: 72, finish: false })).toEqual(["level langkaia, not slottet", "he is at x 72, not by 3460", "no card"]);
    // On the sledge run he rides on from his place, and is never behind it.
    const ride = { ...got, level: "korketrekkeren" };
    const run = expectOf(`${V}level=korketrekkeren&x=3400&card`).want;
    expect(judge(run, { ...ride, hx: 3674 })).toEqual([]);
    expect(judge(run, { ...ride, hx: 72 })).toEqual(["he is at x 72, not by 3400"]);
    expect(judge(expectOf(`${V}level=korketrekkeren&x=72&card`).want, { ...ride, hx: 700 })).toEqual(["he is at x 700, not by 72"]);
    // A page of the story (order 147): only the two there are, and it lies over the game when it has come up.
    expect(expectOf(`${V}page=again&quiet=b`).faults).toEqual([]);
    expect(expectOf(`${V}page=never&quiet=d&lang=no`).faults).toEqual(['no page "never"', 'no silence "d" for quiet=', 'no language "no" for lang=']);
    const story = expectOf(`${V}page=ekeberg`).want;
    expect(judge(story, { ...got, story: "ekeberg" })).toEqual([]);
    expect(judge(story, { ...got, story: null })).toEqual(['no page "ekeberg" over the game']);
    // The body (order 71): a name the page knows, and the body he plays when it has come up.
    expect(expectOf(`${V}level=slottet&feel=fast`).faults).toEqual(['no body "fast" for feel=']);
    const classic = expectOf(`${V}level=slottet&x=3460&feel=classic`).want;
    expect(judge(classic, { ...got, feel: "classic" })).toEqual([]);
    expect(judge(classic, { ...got, feel: "snappy" })).toEqual(["he plays the snappy body, not the classic one"]);
  });
});
