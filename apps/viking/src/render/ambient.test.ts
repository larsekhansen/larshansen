import { expect, test } from "bun:test";
import { choice, musicTo } from "../game/score/heard";
import * as heard from "../game/score/heard";
import { SFX_OPTS, createSfx } from "./feel";

// What this page tells an iPhone it is (order 149, #204), by the pause card's own button: with "effects only" it is ambient, and the player's own
// music goes on; with the music on it is playback, as it was. `pixelkit/sfx.test.ts` holds the kit's half.
test("each press of the sound button, and the bar's switch, tell the phone what the choice is", () => {
  const g = globalThis as unknown as Record<string, unknown>;
  const lent = Object.fromEntries(["window", "navigator", "localStorage", "location"].map((k) => [k, Object.getOwnPropertyDescriptor(globalThis, k)]));
  const was = heard.musicOff;
  const set = (k: string, value: unknown) => Object.defineProperty(globalThis, k, { value, configurable: true, writable: true });
  const session = { type: "auto" };
  const on: (() => void)[] = [];
  const param = () => ({ value: 1, setValueAtTime() {}, linearRampToValueAtTime() {}, exponentialRampToValueAtTime() {}, cancelScheduledValues() {}, setTargetAtTime() {}, cancelAndHoldAtTime() {} });
  const node = (): unknown => new Proxy({}, { get: (_t, k) => (["connect", "disconnect", "start", "stop", "addEventListener"].includes(k as string) ? () => node() : param()), set: () => true });
  class Ctx {
    state = "running";
    currentTime = 0;
    sampleRate = 8000;
    destination = node();
    constructor() {
      return new Proxy(this, { get: (t, k) => (k in t ? (t as never)[k] : k === "createBuffer" ? () => ({ getChannelData: () => new Float32Array(8) }) : k === "resume" || k === "suspend" ? () => Promise.resolve() : typeof k === "string" && k.startsWith("create") ? node : undefined) });
    }
  }
  const store = new Map<string, string>();
  try {
    set("window", { AudioContext: Ctx, addEventListener: (_e: string, f: () => void) => on.push(f) });
    set("navigator", { audioSession: session });
    set("localStorage", { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v) });
    set("location", { search: "" });
    musicTo(true, false);
    const sfx = createSfx(SFX_OPTS);
    const button = { textContent: "", onclick: () => {} };
    choice(sfx, button as never, { click: () => sfx.toggleMute() } as never, "en");
    const press = () => button.onclick();
    // The page opens with "effects only" kept: at the first press it is ambient.
    on.forEach((f) => f());
    expect([heard.choiceOf(sfx.muted), session.type]).toEqual([1, "ambient"]);
    const seen: [string, string][] = [];
    for (let i = 0; i < 4; i++) press(), seen.push([button.textContent, session.type]);
    expect(seen).toEqual([["Sound: off", "ambient"], ["Sound: all", "playback"], ["Sound: effects only", "ambient"], ["Sound: off", "ambient"]]);
    // The bar's switch or M brings everything back, the music too (#502).
    sfx.toggleMute();
    expect([button.textContent, session.type]).toEqual(["Sound: all", "playback"]);
  } finally {
    musicTo(was, false);
    for (const [k, d] of Object.entries(lent)) d ? Object.defineProperty(globalThis, k, d) : delete g[k];
  }
});
