import { afterEach, describe, expect, test } from "bun:test";
import { STORY_KEY, TALKS, along, feathered, tell, told, untold } from "./story";

// What has been told, and in what order (orders 150 and 154, ADRs 0137 and 0147). A name told on this page stays told, so each test has its own way in.

const had = { location: globalThis.location, localStorage: globalThis.localStorage };
function at(search: string, kept?: string[]) {
  const shelf = new Map<string, string>(kept ? [[STORY_KEY, JSON.stringify(kept)]] : []);
  Object.assign(globalThis, { location: { search }, localStorage: { getItem: (k: string) => shelf.get(k) ?? null, setItem: (k: string, v: string) => void shelf.set(k, v) } });
  return shelf;
}
afterEach(() => void Object.assign(globalThis, had));
const lane = () => ({ now: untold("nabolaget"), there: along("nabolaget"), feather: feathered() });

describe("Gamle Oslo after Ekeberg (order 154)", () => {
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
    at("?debug&feather&level=slottet");
    expect([feathered(), told("slottet")]).toEqual([true, true]);
  });
  test("with nothing to read from, it is told as the levels come, once on this page; the last, for it stays told", () => {
    at("");
    Object.assign(globalThis, { localStorage: undefined });
    expect([untold("ekeberg"), untold("nabolaget")]).toEqual([true, false]);
    tell("ekeberg");
    expect([untold("ekeberg"), untold("nabolaget"), feathered()]).toEqual([false, true, true]);
    tell("nabolaget");
    expect(lane()).toEqual({ now: false, there: true, feather: true });
    expect(Object.keys(TALKS).length).toBe(6);
  });
});
