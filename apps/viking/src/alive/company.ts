import type { Input } from "@larshansen/pixelkit/input";
import { view } from "@larshansen/pixelkit/paint";
import type { Voice } from "@larshansen/pixelkit/sfx";
import { sy } from "@larshansen/pixelkit/text";
import type { Play } from "../game/play";
import { crackle } from "../game/score/places";
import type { Loki, Raven } from "../raven/raven";
import type { Talk } from "../raven/talk";
import { clock } from "./parts";
import { cellNow } from "../render/lettering";

// The raven's place in feel's file (order 150, ADR 0136): what the page asks of him, and nothing of him himself. He is a file of his own (`raven/`),
// asked for after the first picture of a level that has places for him; what he has to say is another, asked for only where it is not said. Take the
// line `createCompany` out of `render/feel.ts` and he is gone.

type Company = {
  visit(p: Play): void;
  /** After a picture of the level. */
  drawn(): void;
  step(p: Play): void;
  draw(p: Play, alpha: number): void;
  /** He calls, listens or talks: nobody else has the words. */
  speaks(): boolean;
  /** The flag he sits on the top of, or null. */
  onFlag(): number | null;
  /** How much higher the bench's label goes, over a viking whose head is at (x, y), to be clear of him; null while nobody else has the words. */
  lifts(x: number, y: number): number | null;
  /**
   * How far back the view looks for him, in pixels (order 151): while he calls and listens, and the viking stands a little past him, so that he is
   * in the picture; `x`, the middle of the view without it. Nothing for one who runs.
   */
  leans(x: number, w: number, ms: number, snap: boolean): number;
  /** Steps to hold the game: 1 while they talk. */
  hold(): number;
  /** One held step; null when it is not they who hold it. Under nought: the game takes this very step. */
  wait(input: Pick<Input, "pressed"> & Partial<Input>): number | null;
  /** The rune's flight is over: `then` at once, or when he has said it. */
  atEnd(then: () => void): void;
};

/** Steps after a talk in which no sign says anything: what was said is let stand (order 151). */
const QUIET = 120;
/** The same where it is let be quiet after the last line (order 152); and the steps the music is still away. */
const LONG_QUIET = 420;
const HUSHED = 200;

export function createCompany(o: { sound(parts: readonly Voice[], x: number): void; hush(secs: number): void; taken(): boolean; /** After dark. */ night(): boolean }): Company {
  const q = typeof location === "undefined" ? new URLSearchParams() : new URLSearchParams(location.search);
  const alone = q.has("debug") && q.has("alone");
  let play: Play | null = null;
  let raven: Raven | null = null;
  let talk: (Talk & { look(): void; leave(): void }) | null = null;
  /** The level the talk is of; and Loki's show on the balcony, once it is here. */
  let scene = "";
  let loki: Loki | null = null;
  let asked = false;
  let drawn = 0;
  /** Till when nobody else has the words, after they have talked. */
  let after = 0;
  /** Till when the music is away, after such a last line. */
  let still = 0;
  let lean = 0;
  const lang = () => (document.documentElement.lang.startsWith("en") ? "en" : "nb") as "nb" | "en";
  const where = () => ({
    w: view.cssW,
    h: view.cssH,
    dpr: view.dpr,
    ground: play ? sy(play.lastGround.bottom) : view.cssH * 0.6,
    bar: Math.max(0, (document.querySelector("header")?.getBoundingClientRect().bottom ?? 0) - (document.getElementById("stage")?.getBoundingClientRect().top ?? 0)),
    cell: cellNow()
  });
  let story: typeof import("../raven/story") | null = null;
  /** It has something to say that is not said, and what says it is on its way. */
  let wants = false;
  /** What this level needs of him: what he has to say here, where it is not said, and Loki, where he is to be seen. */
  const need = async (p: Play) => {
    const id = p.def.id;
    if (id === scene) return;
    talk?.leave();
    talk = null;
    scene = id;
    wants = id in story!.TALKS && !story!.told(id);
    if (p.def.ravens?.loki && !loki) void import("../show/balcony").then((m) => void (loki = { state: m.state, gone: m.AT.gone }));
    if (!wants) return;
    const s = await import("../raven/stage");
    if (scene === id) talk = s.stageTalk(id, { where, lang, calm: () => view.reduced, night: o.night });
  };
  const fetchAll = async () => {
    const r = await import("../raven/raven");
    story = await import("../raven/story");
    raven = r.createRaven({
      sound: o.sound,
      hush: o.hush,
      taken: o.taken,
      loki: () => loki,
      says: {
        get due() {
          return talk ? talk.due : wants;
        },
        get ready() {
          return !!talk?.ready;
        },
        get open() {
          return !!talk?.open;
        },
        get left() {
          return !!talk?.left;
        },
        get calls() {
          return story!.TALKS[scene] === "call";
        },
        get rests() {
          return !!talk?.rests;
        },
        begin: (at) => talk?.begin(at)
      }
    });
    if (!play) return;
    raven.visit(play);
    await need(play);
  };
  // For `?debug` and the tools: where he is and what he is at (`document.getElementById("stage").company()`, on a stepped page alone).
  const state = () => ({ raven: raven?.state ?? null, talk: talk ? { ...talk.at, open: talk.open, ready: talk.ready, due: talk.due } : null });
  if (q.has("debug") && typeof document !== "undefined") Object.assign(document.getElementById?.("stage") ?? {}, { company: state });
  return {
    visit(p) {
      play = p;
      drawn = after = still = clock.held = 0;
      talk?.drop();
      raven?.visit(p);
      if (!raven) return;
      if (p.def.ravens) return void need(p).catch(() => void (scene = ""));
      talk?.leave();
      talk = null;
      scene = "";
    },
    drawn() {
      if (alone || !play?.def.ravens || ++drawn < 3) return;
      if (!asked) {
        asked = true;
        void fetchAll().catch(() => void (asked = false));
      } else if (drawn % 30 === 4) talk?.look();
    },
    step(p) {
      raven?.step(p);
      if (p.t < still) o.hush(0.25);
    },
    draw: (p, alpha) => raven?.draw(p, alpha),
    speaks: () => !!raven?.speaks || (!!play && play.t < after),
    onFlag: () => raven?.onFlag ?? null,
    lifts(x, y) {
      return this.speaks() ? null : raven?.lifts(x, y) ?? 0;
    },
    leans(x, w, ms, snap) {
      const at = raven?.looked ?? null;
      const to = at === null ? 0 : Math.max(0, Math.min(60, x - w / 2 + 20 - at));
      if (!to && !lean) return 0;
      lean = snap ? 0 : lean + (to - lean) * (1 - Math.exp(-ms / (to > lean ? 260 : 420)));
      if (Math.abs(to - lean) < 0.05) lean = to;
      return -lean;
    },
    hold: () => (talk?.open ? 1 : 0),
    wait(input) {
      if (!talk?.open) return null;
      clock.held++;
      const rests = talk.rests;
      if (rests) {
        // Only the fire.
        o.hush(0.25);
        const k = talk.at.age;
        if (k % 79 === 30 || k % 131 === 90) o.sound(crackle((k % 10) / 10), raven!.state.x + 30);
      }
      const goes = talk.step(input as Input);
      if (goes === "over") after = play!.t + (rests ? LONG_QUIET : QUIET);
      // Whoever goes while the last line stands, or in the quiet after it, has heard it too: no sign on his heels, and the music as slow to come back.
      else if (goes === "moves" && rests) after = play!.t + QUIET;
      if (goes !== "holds" && rests) still = play!.t + HUSHED;
      return goes === "holds" ? 1 : goes === "over" ? 0 : -1;
    },
    atEnd(then) {
      if (!raven?.atEnd(then)) then();
    },
  };
}
