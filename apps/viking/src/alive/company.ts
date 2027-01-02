import type { Input } from "@larshansen/pixelkit/input";
import type { Frame } from "@larshansen/pixelkit/frames";
import { view } from "@larshansen/pixelkit/paint";
import type { Voice } from "@larshansen/pixelkit/sfx";
import { sy } from "@larshansen/pixelkit/text";
import type { Play } from "../game/play";
import { PLIP, crackle, laps } from "../game/score/places";
import type { Laid } from "../raven/once";
import type { Loki, Raven, Says } from "../raven/raven";
import { TALKS, along, calledOut, feathered, over, retold, talksOf, tell, told, untold } from "../raven/story";
import type { Talk } from "../raven/talk";
import { belt } from "./him";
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
  /** Behind the lane: Loki, far off, where there is a place for him (order 160). */
  behind(t: number): void;
  /** He calls, listens or talks: nobody else has the words. */
  speaks(): boolean;
  /** The flag he sits on the top of, or null. */
  onFlag(): number | null;
  /** How much higher the bench's label goes, over a viking whose head is at (x, y), to be clear of him; null while nobody else has the words. */
  lifts(x: number, y: number): number | null;
  /**
   * How far back the view looks for him, in pixels (order 151): while he calls and listens, and the viking stands a little past him, so that he is
   * in the picture (order 153: or a little before him, and it looks on); `x`, the middle of the view without it. Nothing for one who runs.
   */
  leans(x: number, w: number, ms: number, snap: boolean): number;
  /** Steps to hold the game: 1 while they talk. */
  hold(): number;
  /** One held step; null when it is not they who hold it. Under nought: the game takes this very step. */
  wait(input: Pick<Input, "pressed"> & Partial<Input>): number | null;
  /** The rune's flight is over: `then` at once, or when he has said it. */
  atEnd(then: () => void): void;
  /** Loki has gone for good: `then` (his level's card) at once, or when they are home (order 157). */
  atLast(then: () => void): void;
  /** The last piece of him is off: whether he has one thing to ask, and so does not say his leaving line (order 157). */
  asks(): boolean;
  /** What happens once (order 153): the page is up, over everything; the camera is to be where the viking is, at once; and the wind has stopped, and nothing is to cheer. */
  readonly page: boolean;
  jumps(): boolean;
  readonly still: boolean;
  /** The card after the rune is to go, and `then` is the map: whether he has something to do first (order 160); and how he looks while he does it. */
  stays(then: () => void): boolean;
  readonly pose: Frame | null;
};

/** Steps after a talk in which no sign says anything: what was said is let stand (order 151). */
const QUIET = 120;
/** The same where it is let be quiet after the last line (order 152); and the steps the music is still away. */
const LONG_QUIET = 420;
const HUSHED = 200;

/** What Loki asks when he has nothing left to take off (`raven/scenes.ts`). */
const ASKS = "encore/asks";
export function createCompany(o: { sound(parts: readonly Voice[], x: number): void; hush(secs: number): void; /** How many of the music's voices there are (order 154). */ voices(n: number | null): void; taken(): boolean; /** After dark. */ night(): boolean; /** Every effect to nothing, and back; the whole sound held, and let go. */ mute(on: boolean): void; holdSound(on: boolean): void }): Company {
  const q = typeof location === "undefined" ? new URLSearchParams() : new URLSearchParams(location.search);
  const alone = q.has("debug") && q.has("alone");
  let play: Play | null = null;
  let raven: Raven | null = null;
  /** What he has to say in this level that is not said, by name, in the order it is come to (order 155): two in some. */
  const talks = new Map<string, Talk & { look(): void; leave(): void }>();
  const open = () => [...talks.values()].find((t) => t.open);
  /** What happens in this level once and never again, while it has not happened. */
  let once: Laid | null = null;
  /** The same, where it is the last of it (order 157). */
  let home: ReturnType<typeof import("../raven/home").createHome> | null = null;
  /** «Igjen» on its card, when it is over (order 158, ADR 0161). */
  let more: Promise<typeof import("../page/retell") | null> | null = null;
  let offer: import("../page/retell").Offer | null = null;
  /** This visit is the one where something is to happen from the first picture on (order 154). */
  let first = false;
  /** The level they are of; and Loki's show on the balcony, once it is here. */
  let scene = "";
  let loki: Loki | null = null;
  /** What has been sent for: what the last show needs, which is not him, or all of it. */
  let asked: 0 | 1 | 2 = 0;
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
  let raft: ReturnType<typeof import("../show/raft").onRaft> | null = null;
  /** What is to be said here and is not said, while what says it is on its way. */
  let wants: readonly string[] = [];
  /** What this level needs of him: what he has to say here, where it is not said, and Loki, where he is to be seen. */
  const need = async (p: Play) => {
    const id = p.def.id;
    if (id === scene) return;
    for (const t of talks.values()) t.leave();
    talks.clear();
    once?.leave();
    once = home = null;
    scene = id;
    if (p.def.ravens?.raft && !raft) void import("../show/raft").then((m) => void (raft = m.onRaft()));
    const due = untold(id);
    wants = talksOf(id).filter((name) => TALKS[name] !== "once" && TALKS[name] !== "passing" && untold(name));
    if (p.def.ravens?.loki && !loki) void import("../show/balcony").then((m) => void (loki = { state: m.state, gone: m.AT.gone }));
    if (due && TALKS[id] === "once") return happens(id);
    if (!wants.length) return;
    const s = await import("../raven/stage");
    if (scene === id) for (const name of wants) talks.set(name, s.stageTalk(name, { where, lang, calm: () => view.reduced, night: o.night }));
  };
  /** One of them as the raven sees it. */
  const saying = (name: () => string): Says => {
    const talk = () => talks.get(name());
    const others = new Map<string, Says>();
    return {
      get due() {
        return talk()?.due ?? wants.includes(name());
      },
      get ready() {
        return !!talk()?.ready;
      },
      get open() {
        return !!talk()?.open;
      },
      get left() {
        return !!talk()?.left;
      },
      get calls() {
        return TALKS[name()] === "call";
      },
      get rests() {
        return !!talk()?.rests;
      },
      get into() {
        return !!talk()?.into;
      },
      get away() {
        return !!talk()?.away;
      },
      of(other) {
        if (!others.has(other)) others.set(other, saying(() => `${scene}/${other}`));
        return others.get(other)!;
      },
      begin: (at) => talk()?.begin(at)
    };
  };
  /** What happens here once: laid over the level from now on. */
  const happens = async (id: string) => {
    const lane = !!play?.def.ravens?.again;
    const last = !!play?.def.last;
    const [m, page, of] = await Promise.all([
      last ? import("../raven/home") : lane ? import("../raven/again") : import("../raven/once"),
      import("../page/over"),
      last ? import("../page/playing").then((h) => h.HOMEWARD) : import("../page/pages").then((h) => (lane ? h.IN_THE_LANE : h.ON_EKEBERG))
    ]);
    if (scene !== id || !play) return;
    const say = (text: string) => {
      const a = document.getElementById("announce");
      if (a) a.textContent = text;
    };
    const over = page.createOver({ lang, calm: () => view.reduced, of, turned: (n) => once?.turned(n), closing: () => once?.closing(), hidden: o.holdSound });
    const kit = { ...o, say, lang, over, told: () => tell(id), bar: () => where().bar, still: q.has("debug") && q.has("still") };
    once = "createHome" in m ? (home = m.createHome({ ...kit, question: () => talks.get(ASKS) })) : "createAgain" in m ? m.createAgain({ ...kit, back: (i) => raven?.take(play!, i) }) : m.createOnce(kit);
    once.visit(play);
    once.look();
    if (!last) return;
    const { stageTalk } = await import("../raven/stage");
    if (scene === id && home) talks.set(ASKS, stageTalk(ASKS, { where, lang, calm: () => view.reduced, night: o.night }));
  };
  const fetchAll = async () => {
    // At the last show he has no places to be ahead of the viking in: only what happens there.
    if (play?.def.last) return need(play);
    const r = await import("../raven/raven");
    raven = r.createRaven({
      sound: o.sound,
      hush: o.hush,
      taken: o.taken,
      loki: () => loki,
      about: (id) => along(id) && (!play?.def.ravens?.again || !untold(id) || "given"),
      spent: calledOut,
      // (He has come home once; the raven who looks for him has it all before him again.)
      kin: retold,
      mutters: () => (TALKS[scene] === "passing" && untold(scene) ? lang() : null),
      muttered: () => tell(scene),
      says: saying(() => scene)
    });
    if (!play) return;
    raven.visit(play);
    await need(play);
  };
  // For `?debug` and the tools: where he is and what he is at (`document.getElementById("stage").company()`, on a stepped page alone).
  const state = () => {
    const all = [...talks].map(([name, t]) => ({ name, ...t.at, open: t.open, ready: t.ready, due: t.due }));
    return { once: once?.state ?? null, raven: raven?.state ?? null, talk: all.find((t) => t.open) ?? all.find((t) => t.due) ?? null };
  };
  if (q.has("debug") && typeof document !== "undefined") Object.assign(document.getElementById?.("stage") ?? {}, { company: state });
  return {
    visit(p) {
      play = p;
      offer?.leave();
      offer = null;
      if (p.def.last) more ??= import("../page/retell").catch(() => (more = null));
      drawn = after = still = clock.held = 0;
      for (const t of talks.values()) t.drop();
      p.def.ravens?.once?.stop(null);
      // Where he is to be stopped and spoken to, the level is another from its first picture (order 154).
      const again = p.def.ravens?.again;
      first = !!again && !alone && untold(p.def.id);
      belt.feather = feathered();
      belt.stirs = over();
      again?.begins(p, first);
      o.voices(first ? 1 : null);
      raven?.visit(p);
      if (!raven && !once) return;
      // Told by now, or another level: the level is as it always is.
      if (once && (p.def.id !== scene || told(scene))) once.leave(), (once = home = null);
      once?.visit(p);
      if (p.def.ravens || p.def.last) return void need(p).catch(() => void (scene = ""));
      for (const t of talks.values()) t.leave();
      talks.clear();
      scene = "";
    },
    drawn() {
      raft?.ahead();
      if (alone || !(play?.def.ravens || play?.def.last) || !along(play.def.id) || ++drawn < 3) return;
      // (Whoever came straight to the last show, and then begins again, has yet to get him: order 159.)
      const all = play.def.last ? 1 : 2;
      if (asked < all) {
        asked = all;
        void fetchAll().catch(() => void (asked = 0));
      } else if (drawn % 30 === 4) {
        // One at a time, as he comes to them (order 155): the next is painted when that is there, or is over. What he sat by once and has left is not: he
        // would be painting it while the viking runs, and nobody can have it any more.
        const to = (play.def.ravens?.perches ?? []).slice(raven?.state.i).flatMap(({ talk }) => (talk ? [talk === true ? scene : `${scene}/${talk}`] : []));
        for (const name of [...to, scene, ASKS]) {
          const t = talks.get(name);
          if (t && (t.look(), t.due && !t.painted)) break;
        }
        once?.look();
      }
    },
    step(p) {
      raven?.step(p);
      once?.step(p, () => raven!.give());
      // What was to happen here never came (no net), and he is past the place for it: the level as it always is.
      if (first && !once && p.body.x > p.def.ravens!.again!.late) (first = false), o.voices(null), raven?.take(p);
      if (p.t < still) o.hush(0.25);
    },
    draw: (p, alpha) => (raven?.draw(p, alpha), once?.draw(p, alpha)),
    behind(t) {
      if (play) raven?.behind(play);
      const at = play?.def.ravens?.raft;
      if (!at || !raft || !along(play!.def.id) || over()) return;
      // (Where the view is low, there is less of the water in it: he is at its foot, and over the sign's words, which are there on a phone on its side.)
      raft.draw(at.x + (view.camX + view.w / 2 - at.x) * (1 - at.at), Math.min(at.y, view.camY + view.h - (view.h > view.w ? 12 : 40)), t);
    },
    speaks: () => !!raven?.speaks || !!once?.speaks || (!!play && play.t < after),
    onFlag: () => raven?.onFlag ?? once?.onFlag ?? null,
    lifts(x, y) {
      return this.speaks() ? null : raven?.lifts(x, y) ?? 0;
    },
    leans(x, w, ms, snap) {
      if (once?.middle) return once.middle - x;
      const at = raven?.looked ?? once?.looked ?? null;
      const to = at === null ? 0 : at < x ? Math.max(0, Math.min(60, x - w / 2 + 20 - at)) : -Math.max(0, Math.min(60, at + 20 - x - w / 2));
      if (!to && !lean) return 0;
      lean = snap ? 0 : lean + (to - lean) * (1 - Math.exp(-ms / (to > lean ? 260 : 420)));
      if (Math.abs(to - lean) < 0.05) lean = to;
      return -lean;
    },
    hold: () => (open() || once?.open || offer?.open ? 1 : 0),
    wait(input) {
      if (offer?.open) return o.hush(0.25), 1;
      const page = once?.wait(input) ?? null;
      if (page !== null) return page;
      const talk = open();
      if (!talk) return null;
      clock.held++;
      const rests = talk.rests;
      if (rests || talk.hushed) o.hush(0.25);
      if (rests && talk.fire) {
        // Only the fire.
        const k = talk.at.age;
        if (k % 79 === 30 || k % 131 === 90) o.sound(crackle((k % 10) / 10), raven!.state.x + 30);
      }
      if (talk.laps) {
        // Only the lake.
        const k = talk.at.age;
        if (k % 113 === 18 || k % 179 === 96) o.sound(laps((k % 10) / 10), raven!.state.x + 40);
        if (talk.plips) o.sound(PLIP, raven!.state.x + 30);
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
    atLast(then) {
      const p = play;
      const card = () => {
        then();
        if (over()) void more?.then((m) => p === play && m && (offer = m.offer({ lang: lang(), calm: view.reduced, sound: (v) => o.sound(v, view.camX + view.w / 2) })));
      };
      if (!home?.atEnd(card)) card();
    },
    asks: () => !!home?.asks(),
    get page() {
      return !!once?.open;
    },
    jumps: () => !!once?.jumps(),
    get still() {
      return !!once?.still;
    },
    stays: (then) => !!once?.stays?.(then),
    get pose() {
      return once?.pose ?? (play && raven?.at(play)) ?? null;
    }
  };
}
