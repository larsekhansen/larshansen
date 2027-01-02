// The player's hands, in the page (bundled by `sit.ts`, and nothing of the game's). He knows the way through each level, as the tests' player does (`game/bot.ts`), presses
// real keys, and turns what somebody says. What he sees and hears he writes down: `__sit.go` runs till there is something to tell.
import { PLAYER } from "@larshansen/pixelkit/config";
import { autopilot, type Move } from "../../src/game/bot";
import type { Play, PlayIntent } from "../../src/game/play";
import { ENCORE_COL, STATIONS } from "../../src/levels/kart";
import { RADHUSET } from "../../src/levels/radhuset";
import * as R from "../../src/levels/routes";

/** How he takes what is told. `reads`: stands still where somebody has something to say, and turns each line when it can have been read. `runs`: stops nowhere, and reads what comes all the same. `passes`: is out of all of it as quickly as the game lets him. */
export type Manner = "reads" | "runs" | "passes";
/** Something he has met. `t`: the level's own clock, in steps; `play`: steps played in all till now; `stood`: steps the clock has stood while somebody had the word. */
export interface Met {
  what: "level" | "map" | "page" | "talk" | "aloud" | "call" | "flag" | "rune" | "card" | "told" | "way in" | "lost" | "stands" | "trace" | "broke";
  of: string;
  text?: string;
  level: string;
  x: number;
  t: number;
  play: number;
  stood: number;
}

const ORDER = ["langkaia", "akershus", "radhuset", "slottet", "holmenkollen", "akerselva", "nordmarka", "stortinget", "ekeberg", "nabolaget", "bygdoy", "vigelandsparken", "korketrekkeren", "ostensjovannet", "bjorvika", "gamlebyen"];
const ROUTES: Record<string, Move[]> = { langkaia: R.LANGKAIA_ROUTE, akershus: R.AKERSHUS_ROUTE, radhuset: R.RADHUSET_ROUTE, slottet: R.SLOTTET_ROUTE, holmenkollen: R.HOLMENKOLLEN_ROUTE, akerselva: R.AKERSELVA_ROUTE, nordmarka: R.NORDMARKA_ROUTE, stortinget: R.STORTINGET_ROUTE, ekeberg: R.EKEBERG_ROUTE, nabolaget: R.NABOLAGET_ROUTE, bygdoy: R.BYGDOY_ROUTE, vigelandsparken: R.VIGELANDSPARKEN_ROUTE, korketrekkeren: R.KORKETREKKEREN_ROUTE, ostensjovannet: R.OSTENSJOVANNET_ROUTE, bjorvika: R.BJORVIKA_ROUTE, gamlebyen: R.GAMLEBYEN_ROUTE, encore: R.ENCORE_ROUTE };

/** What there is of him and of Loki on the way that nobody says a word about, and where he passes it: for the clock (`clock.ts`). */
const TRACES: Record<string, [x: number, what: string][]> = {
  langkaia: [[150, "Loki on the quay, and his hair"]],
  akershus: [[542, "the dent in the wall"], [3660, "the chair with a cap on it"]],
  radhuset: [[3120, "Loki's poster"]],
  slottet: [[3640, "Loki on the balcony, and his chair"]],
  holmenkollen: [[3345, "the footprints on the inrun"], [3900, "the hole in the landing hill"]],
  akerselva: [[1790, "the nesting box in the wheel"], [3582, "the raven bathes"]],
  nabolaget: [[2760, "the raven on the mast, his back to the plough"], [3440, "the raven on the roof at home"]],
  bjorvika: [[1560, "Loki on the fjord, with the chair"]]
};

/** Where the rides wait for him (`levels/waits.ts`) the way asks the level where they are, and here it asks a copy: the copy is told what the page's own run says. */
const COPIES = [RADHUSET];
const copied = (p: Play) => COPIES.find((d) => d.id === p.def.id)?.grounds?.put?.(p.grounds!.state);

/** The way through a level the one time something happens in it: some of those he would land on are not there then (`begins` in `levels/nabolaget.ts`, `raven/once.ts`), and he goes on without them. */
const gone = (p: Play, i: number) => !p.enemies[i]?.alive || Math.abs(p.enemies[i].x - p.body.x) > 2000;
const without = (moves: Move[]) => moves.map((m): Move => {
  const i = Number(/^stomp enemy (\d+)$/.exec(m.name)?.[1] ?? -1);
  return i < 0 ? m : { name: m.name, keys: (p, s) => (gone(p, i) && p.body.onGround ? "done" : m.keys(p, s)) };
});

const CODE = { left: "ArrowLeft", right: "ArrowRight", jump: "Space", up: "ArrowUp", down: "ArrowDown", dash: "KeyX" } as const;
type Key = keyof typeof CODE;
const held = new Set<Key>();
const send = (type: "keydown" | "keyup", code: string, key = code, repeat = false) => (document.activeElement ?? document.body).dispatchEvent(new KeyboardEvent(type, { code, key, repeat, bubbles: true, cancelable: true }));
/** `already`: it has been down for a while, and is not pressed anew (a key that is held repeats itself, and that is no press). */
const hold = (k: Key, on: boolean, already = false) => {
  if (on === held.has(k)) return;
  on ? held.add(k) : held.delete(k);
  send(on ? "keydown" : "keyup", CODE[k], k === "jump" ? " " : CODE[k], already);
};
const free = () => [...held].forEach((k) => hold(k, false));
const tap = (code: string, key = code) => (send("keydown", code, key), send("keyup", code, key));

const sat = () => (globalThis as unknown as { __sat?: Play }).__sat;
const cx = (p: Play) => p.body.x + PLAYER.w / 2;
interface Raven { mode: string; i: number; x: number; y: number; called: number }
const company = () => (document.getElementById("stage") as unknown as { company?(): { once: { open: boolean; phase: string; beat?: string; word?: string } | null; raven: Raven | null; talk: { name: string; n: number; t: number; open: boolean; ready: boolean; due: boolean } | null } })?.company?.() ?? { once: null, raven: null, talk: null };
/** A page over everything: the first one, or one over a level. */
const page = () => [...document.querySelectorAll<HTMLElement>("body > section")].find((s) => s.style.position === "fixed" && s.style.opacity !== "0" && s.style.visibility !== "hidden" && s.style.pointerEvents !== "none") ?? null;
const wayIn = () => document.querySelector<HTMLElement>(".wayin.story");
const card = () => document.getElementById("finish")!;
const story = () => JSON.parse(localStorage.getItem("viking.story") ?? "[]") as string[];
const won = () => (JSON.parse(localStorage.getItem("viking.progress") ?? "{}").cleared ?? []) as string[];
/** As long as a line stands before he turns it: about as one reads, and never under a second. */
const reading = (text: string) => 60 + Math.round(3.2 * text.length);

export function sitting(manner: Manner) {
  const met: Met[] = [];
  let play: Play | null = null;
  let pilot: ((p: Play) => PlayIntent | null) | null = null;
  let steps = 0;
  let stood = 0;
  let lastT = 0;
  let pumps = 0;
  /** Since when what is up now has been up, and what it is. */
  let up = { what: "", since: 0 };
  /** By the raven, waiting for him to begin: since which step of the level's clock; and the place where he has done with that. */
  let waits = -1;
  const done = new Set<string>();
  /** The step of the level's clock the way was last asked about. */
  let asked = -1;
  let was = { aloud: "", page: "", talk: "", told: new Set(story()), called: -1, card: "", lives: 0, flags: 0, rune: false, wayIn: false, passed: new Set<string>() };
  const write = (what: Met["what"], of: string, text?: string) => void met.push({ what, of, text, level: play?.def.id ?? "", x: play ? Math.round(cx(play)) : 0, t: play?.t ?? 0, play: steps, stood });
  const since = (what: string) => (up.what === what ? pumps - up.since : ((up = { what, since: pumps }), 0));

  const watch = () => {
    const p = sat() ?? null;
    if (p && p !== play) {
      play = p;
      lastT = 0;
      waits = asked = -1;
      pilot = null;
      const id = p.def.id;
      if (id !== "kart") pilot = autopilot(without((p.body.feel?.name === "snappy" && R.SNAPPY_OWN[id]) || ROUTES[id]));
      was = { ...was, called: -1, lives: p.lives, flags: 0, rune: false };
      write(id === "kart" ? "map" : "level", id);
    }
    if (!play) return;
    if (play.t > lastT) steps += play.def.id === "kart" ? 0 : play.t - lastT;
    else if (play.def.id !== "kart") stood++;
    lastT = play.t;
    const c = company();
    const aloud = document.getElementById("announce")?.textContent ?? "";
    if (aloud !== was.aloud) (was.aloud = aloud), aloud && write("aloud", "", aloud);
    const s = page();
    const said = s ? s.querySelector("[role=status]")?.textContent ?? "" : "";
    if (said !== was.page) (was.page = said), said && write("page", c.once?.beat ?? "", said);
    const talk = c.talk?.open ? `${c.talk.name}/${c.talk.n}` : "";
    if (talk !== was.talk) (was.talk = talk), talk && write("talk", talk);
    if (c.raven && c.raven.called >= 0 && was.called < 0) write("call", String(c.raven.i));
    was.called = c.raven?.called ?? -1;
    for (const name of story()) if (!was.told.has(name)) was.told.add(name), write("told", name);
    const flags = play.raisedAt.filter((a) => a !== null).length;
    if (flags > was.flags) write("flag", String(play.raisedAt.reduce<number>((a, f, i) => (f !== null && f === play!.t ? i : a), flags - 1)));
    was.flags = flags;
    if (play.runeAt !== null && !was.rune) (was.rune = true), write("rune", play.def.id);
    for (const [x, what] of TRACES[play.def.id] ?? []) if (play.def.id !== "kart" && !was.passed.has(what) && cx(play) >= x) was.passed.add(what), write("trace", what);
    const took = (company().once as { takes?: { n: number } } | null)?.takes;
    if (took && took.n >= 0 && !was.passed.has("he takes the feather")) was.passed.add("he takes the feather"), write("trace", "he takes the feather");
    const title = card().hidden ? "" : card().innerText.replace(/\s+/g, " ").trim();
    if (!!title !== !!was.card) title && write("card", document.getElementById("finish-title")?.textContent ?? "", title);
    was.card = title;
    if (play.lives < was.lives) write("lost", String(play.lives));
    was.lives = play.lives;
    const w = !!wayIn();
    if (w && !was.wayIn) write("way in", "", document.getElementById("wayin-words")?.textContent ?? "");
    was.wayIn = w;
    const broke = (globalThis as unknown as { __broke: string[] }).__broke.splice(0);
    for (const b of broke) write("broke", "", b);
  };

  /** What he does in this step: true when his hands have been told. */
  const does = () => {
    const c = company();
    const s = page();
    if (s) {
      free();
      const text = s.querySelector("[role=status]")?.textContent ?? "";
      const age = since(`page ${text} ${c.once?.beat ?? ""}`);
      if (manner === "passes") return void (age === 40 && tap("Escape"));
      // (A page that is played has its silences, and a press in one of them does nothing.)
      return void (age > 0 && age % Math.max(150, reading(text.replace(/^.*?:/, ""))) === 0 && tap("Space", " "));
    }
    if (c.once?.open) return free();
    if (wayIn()) {
      free();
      const age = since("way in");
      // (The words hear only keys that a hand has pressed, and a button from anybody.)
      return void (manner === "passes" && age === 40 && document.querySelector<HTMLButtonElement>(".wayin.story .skip")?.click());
    }
    if (c.talk?.open) {
      // (Some begin with a silence: a line is read from when it is said.)
      const age = since(`talk ${was.talk} ${was.aloud}`);
      free();
      if (manner === "passes") return void (age === 30 && tap("ArrowRight"));
      return void (age > 0 && age % reading(was.aloud.replace(/^.*?:/, "")) === 0 && tap("Space", " "));
    }
    if (!card().hidden) {
      free();
      const age = since("card");
      const again = document.getElementById("finish-tell");
      if (again) return void (age > 150 && age % 120 === 0 && (write("card", "finish-tell", again.textContent ?? ""), again.click()));
      return void (age > 150 && age % 120 === 0 && document.getElementById("finish-on")!.click());
    }
    since("");
    const p = play;
    if (!p) return;
    // (He takes the feather: nobody has asked for anything, and whoever does not pass things looks at it.)
    if (manner !== "passes" && p.runeAt !== null && ((c.once as { takes?: { age: number } } | null)?.takes?.age ?? 0) > 0) return free();
    if (p.def.id === "kart") return walks(p);
    const r = c.raven;
    const here = r && `${p.def.id} ${r.i}`;
    // (Where the ground is about to go with him, as on the sledge, one stops before it.)
    if (manner === "reads" && r && here && c.talk?.due && !done.has(here) && p.body.onGround && p.def.ravens?.perches[r.i]?.talk && (r.mode === "sit" || waits >= 0) && Math.abs(cx(p) - r.x) < (p.def.ravens.perches[r.i].slips ? 44 : 22) && r.y - p.body.y > -90 && r.y - p.body.y < 60) {
      if (waits < 0) (waits = p.t), write("stands", here);
      if (p.t - waits < 260) return free();
      done.add(here), write("stands", `${here}: nothing was said`);
    }
    waits = -1;
    // The step he was asked about has not been taken yet (the game holds its breath after a stomp): what he holds he holds, and what he pressed is kept.
    if (asked === p.t) return;
    asked = p.t;
    copied(p);
    const k = pilot?.(p);
    if (!k) return free();
    for (const key of ["left", "right", "down", "dash"] as const) hold(key, key === "down" ? !!k.shield : !!k[key]);
    if (k.jumpPressed) hold("jump", false), hold("jump", true);
    else hold("jump", k.jumpHeld, true);
    if (k.sit) tap("ArrowUp");
  };

  let stops = 0;
  /** On the map: to the first place he has not been, and in. */
  const walks = (p: Play) => {
    // (Whoever had the runes and is given the story over the map goes the line over again from Langkaia.)
    const joined = met.some((m) => m.what === "told" && m.of === "opening" && m.level === "kart");
    const all = joined ? met.filter((m) => m.what === "rune").map((m) => m.of) : won();
    const i = ORDER.findIndex((id) => !all.includes(id));
    const to = (i < 0 ? ENCORE_COL : STATIONS[i]) * 16 + 8;
    const d = to - cx(p);
    hold("right", d > 9);
    hold("left", d < -9);
    // (At the top of the slope out of the dip the line's edge stops whoever only walks: he hops.)
    stops = Math.abs(d) > 9 && Math.abs(p.body.vx) < 0.05 && p.body.onGround ? stops + 1 : 0;
    hold("jump", stops > 20 || (held.has("jump") && !p.body.onGround));
    if (Math.abs(d) <= 9 && Math.abs(p.body.vx) < 0.2 && p.body.onGround && p.t % 40 === 0) tap("ArrowUp");
  };

  return {
    met,
    /** What he holds just now. */
    keys: () => [...held].join(" "),
    at: () => ({ level: play?.def.id ?? "", x: play ? Math.round(cx(play)) : 0, y: play ? Math.round(play.body.y) : 0, t: play?.t ?? 0, play: steps, stood, pumps, hearts: play?.hearts ?? 0, lives: play?.lives ?? 0, up: up.what.slice(0, 40), ...company() }),
    /** So many steps, or till there is something new to tell, or till he has come as far as one of `xs` in this level. */
    async go(most: number, xs: number[] = []) {
      const from = met.length;
      const x0 = play ? cx(play) : 0;
      for (let i = 0; i < most; i++) {
        does();
        (globalThis as unknown as { __pump(): number }).__pump();
        pumps++;
        watch();
        // The painters' workers and the files that come are in the page's own time.
        if (i % 3 === 2) await new Promise((r) => setTimeout(r, 0));
        if (met.length > from) break;
        if (play && xs.some((x) => x0 < x && cx(play!) >= x)) break;
      }
      return JSON.stringify({ met: met.slice(from), at: this.at() });
    }
  };
}
Object.assign(globalThis, { __sitting: sitting });
