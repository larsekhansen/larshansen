// Light on the phone (order 90, ADR 0072): the game measures itself where it runs and says the numbers plainly, rests where nothing
// moves, keeps the screen awake while a level is played, and steps its drawing down a rung at a time on a phone that cannot keep up.
// A file of its own, fetched as the page starts and never waited for: until it comes the page draws every frame at full quality, as
// before order 90. Nothing here is sent anywhere (ADR 0014): the numbers are read on the screen (`?perf`) and on the pause's card, and
// copied by a press. Since order 110 (ADR 0092) it also asks, once the first frame is drawn, for the worker that keeps the game for a
// visit with no network (`keepLater`, below; `keep.ts`).
//
// - The record (`game/record.ts`): every frame of every place played this visit, the time between frames unclamped (#206) and the
//   page's own drawing; not the frames after a rest, nor the first after the page was hidden.
// - `?perf` (no `?debug` needed; on a running page under `?debug` too, as order 78's readout was): the record of the place in a corner,
//   twice a second. On a stepped page it shows the frames `&live=N` gives it (#214).
// - "How it ran", a button on the pause's card: the record of each place, the screen, the quality and the browser, as plain text, and
//   one press that copies it (the Clipboard API; where that is refused, the text is selected for a long press to copy).
// - The rest (`game/rest.ts`) and what wakes it: every input, a resize, the page shown or hidden, the sound (a press), the language;
//   `main.ts` wakes it as each file arrives.
// - The screen kept awake (Screen Wake Lock) while a level is played, let go on the pause, the map, a card and a hidden page; where a
//   browser has none or refuses, nothing happens.
// - The ladder (`game/ladder.ts`), on the frames of a level being played after its first second; `?quality=0..4` holds a rung instead.
// - Press to draw (order 92, ADR 0074): from a press's event (a key, a touch on the pad, a game pad's change) to the time of the first
//   frame that draws the step that took it, by the kind of input, half under and 95 % under, on the card. Not the screen's own scan-out
//   after that frame, nor the time a touch screen takes before it gives the event.

import { TINT, drawLights, layerOrigin, lights, soft, target, view } from "@larshansen/pixelkit/paint";
import type { Phase } from "@larshansen/pixelkit/oslo";
import type { Stage } from "@larshansen/pixelkit/stage";
import { quality } from "../view";
import { drawnOn, watch } from "../alive/drawnon";
import { RUNGS, TOP, createLadder } from "../game/ladder";
import { BUCKETS, bucketOf, count, createRecord, line, ms, percentile, summary } from "../game/record";
import { createRest, type Screen } from "../game/rest";
import { away } from "../home/away";

/** The kinds of input a press is clocked by (order 92). */
export type PressKind = "key" | "touch" | "pad";

/**
 * The page's own guard (order 90, #199, ADR 0072), in this file to keep it out of the first script; `fell` in `main.ts` holds what
 * comes before this file does: what thrown where the loop's guard does not reach (an event's handler, a timer, a
 * promise nobody waited on, a file's own code as it ran) shows the broken card. An `Error` the page threw, that is; not a refusal of the
 * browser's (a `DOMException`: the sound not yet allowed, the screen's wake lock, a copy), not a file that did not come (a level's has
 * its own card, "failed"; the others are done without, as before), and not what an extension put in the page threw.
 */
export function broken(reason: unknown, file = ""): boolean {
  return (
    reason instanceof Error &&
    !(typeof DOMException == "function" && reason instanceof DOMException) &&
    !/^[a-z-]*extension:/.test(file) &&
    !/dynamically imported module|Importing a module script failed|Failed to fetch|Load failed|NetworkError|Unable to preload/.test(reason.message)
  );
}

/** The far layers a low rung keeps (their factors), and for how many frames at most before one is drawn again. */
const FAR = [0.12, 0.2, 0.4];
const FAR_KEPT = 15;

export const WORDS = {
  en: {
    open: "How it ran",
    title: "How it ran",
    line: "On this phone, this visit. Nothing is sent anywhere: copy it and paste it where you like.",
    copy: "Copy",
    copied: "Copied",
    select: "Selected: copy it",
    back: "Back",
    head: "Place: frames · ms between frames, half under / 95 % under / 99 % under / worst · share over 20 ms / over 33 ms · the game's drawing, ms",
    draw: "draw",
    upright: "upright",
    side: "on its side",
    screen: (w: number, h: number, r: number, way: string, vw: number, vh: number) => `Screen ${w} x ${h} CSS px at ${r}, ${way} · the picture ${vw} x ${vh} art px`,
    quality: (r: number, held: boolean) => `Quality ${r} of ${TOP}${held ? ", held by the address" : ", by itself"}`,
    moved: (from: number, to: number, at: string, p95: string) => `Quality ${from} to ${to} at ${at} (95 % under ${p95} ms)`,
    awake: (on: boolean | null) => `Screen kept awake in play: ${on === null ? "not offered" : on ? "yes" : "asked, not given"}`,
    none: "No place played yet this visit.",
    press: "Press to the frame that draws it, ms: half under / 95 % under (presses)",
    kinds: { key: "keys", touch: "touch", pad: "game pad" },
    pressNot: "From the press's event to the start of that frame: not the screen's own delay after it, nor a touch screen's before the event."
  },
  nb: {
    open: "Slik gikk det",
    title: "Slik gikk det",
    line: "På denne telefonen, dette besøket. Ingenting sendes noe sted: kopier det og lim det inn der du vil.",
    copy: "Kopier",
    copied: "Kopiert",
    select: "Merket: kopier det",
    back: "Tilbake",
    head: "Sted: bilder · ms mellom bildene, halvparten under / 95 % under / 99 % under / verst · andel over 20 ms / over 33 ms · spillets tegning, ms",
    draw: "tegning",
    upright: "på høykant",
    side: "på siden",
    screen: (w: number, h: number, r: number, way: string, vw: number, vh: number) => `Skjerm ${w} x ${h} CSS-px med ${r}, ${way} · bildet ${vw} x ${vh} kunstpiksler`,
    quality: (r: number, held: boolean) => `Kvalitet ${r} av ${TOP}${held ? ", satt i adressen" : ", av seg selv"}`,
    moved: (from: number, to: number, at: string, p95: string) => `Kvalitet ${from} til ${to} på ${at} (95 % under ${p95} ms)`,
    awake: (on: boolean | null) => `Skjermen holdt våken i spill: ${on === null ? "ikke tilbudt" : on ? "ja" : "spurt, ikke gitt"}`,
    none: "Ingen sted spilt ennå dette besøket.",
    press: "Trykk til bildet som viser det, ms: halvparten under / 95 % under (trykk)",
    kinds: { key: "taster", touch: "berøring", pad: "spillkontroll" },
    pressNot: "Fra trykkets hendelse til starten på det bildet: ikke skjermens egen forsinkelse etter det, og ikke berøringsskjermens før hendelsen."
  }
};

/** What wakes a resting page: every input, a resize or a turn, the page shown or hidden, coming back, the address, the language. */
export const WAKES = ["keydown", "keyup", "pointerdown", "pointerup", "pointermove", "pointercancel", "click", "wheel", "touchstart", "touchend", "focus", "blur", "resize", "orientationchange", "visibilitychange", "pageshow", "hashchange", "popstate", "languagechange", "gamepadconnected", "gamepaddisconnected"] as const;
/** The inputs a browser may want before it keeps the screen awake: a refused lock is asked again on these. */
const PRESSES = new Set(["keydown", "pointerdown", "click", "touchend"]);

/** What the page gives: its address, words, where to put things, and what it is showing. */
export interface LightPage {
  params: URLSearchParams;
  lang: "nb" | "en";
  stage: HTMLElement;
  /** The card the pause is shown on (`#finish`), whose row of buttons gets "How it ran". */
  finish: HTMLElement;
  held: Readonly<Record<string, boolean>>;
  screen(): Screen;
  /** The place shown (a level's id, `kart`, the mound's), and its name. */
  place(): string | null;
  name(id: string): string;
  /** Something of the page's own moving on the map (`game/rest.ts`). */
  moving(): boolean;
  shown(): { x: number; y: number };
  wake(): void;
  /** The touch pad (order 92: a touch on it is a press clocked to the frame that draws it). */
  pad?: Pick<HTMLElement, "addEventListener">;
}

interface Sentinel {
  release(): Promise<void>;
  addEventListener?(type: "release", f: () => void): void;
}
export interface WakeNav {
  wakeLock?: { request(type: "screen"): Promise<Sentinel> };
}

/**
 * The screen kept awake while it is wanted (order 90, G53): asked when wanted, let go when not; a refusal is silent and asked again at
 * the next press (some browsers want one); a lock the browser let go (the page hidden) is asked again when next wanted.
 */
export function createAwake(nav: WakeNav) {
  let want = false;
  let held: Sentinel | null = null;
  let asking = false;
  let given: boolean | null = nav.wakeLock ? false : null;
  const ask = () => {
    const wl = nav.wakeLock;
    if (!wl || asking || held || !want) return;
    asking = true;
    let p: Promise<Sentinel>;
    try {
      p = wl.request("screen");
    } catch {
      asking = false;
      return;
    }
    p.then(
      (s) => {
        asking = false;
        if (!want) return void s.release().catch(() => undefined);
        held = s;
        given = true;
        s.addEventListener?.("release", () => void (held === s && (held = null)));
      },
      () => void (asking = false)
    );
  };
  return {
    want(on: boolean) {
      if (on === want) return;
      want = on;
      if (on) return ask();
      const h = held;
      held = null;
      h?.release().catch(() => undefined);
    },
    /** A press came: if the screen is wanted awake and is not, ask now, inside it. */
    press: () => want && !held && ask(),
    get held() {
      return !!held;
    },
    /** For the card: null where the browser offers none, whether a lock was ever given this visit. */
    get given() {
      return given;
    }
  };
}

/** Whether any key or thumb is held. */
const anyHeld = (h: Readonly<Record<string, boolean>>) => {
  for (const k in h) if (h[k]) return true;
  return false;
};

/**
 * Order 110 (ADR 0092): after the page's first frame, when it is idle (within five seconds; three where the browser has no idle callback),
 * the worker that keeps the game for a visit with no network, from a file of its own (`keep.ts`). Not on a `?debug` page without `&sw`,
 * so the tools' pages are as before; with the way back (`home/away.ts`) on every page, to take the worker away. True once decided.
 */
export function keepLater(
  params: URLSearchParams,
  later: (go: () => void) => void = (go) => void (typeof requestIdleCallback === "function" ? requestIdleCallback(go, { timeout: 5000 }) : setTimeout(go, 3000))
): boolean {
  if (params.has("debug") && !params.has("sw") && !away()) return true;
  later(() => void import("../keep").then((m) => m.keep(), () => {}));
  return true;
}

export function light(page: LightPage, win: Pick<Window, "addEventListener"> = window, nav: WakeNav & { clipboard?: Pick<Clipboard, "writeText"> } = navigator, doc: Document = document) {
  const w = WORDS[page.lang];
  const record = createRecord();
  /** Press to draw (order 92): counts in the record's buckets, a kind of input each. */
  const presses = { key: { h: new Uint32Array(BUCKETS), n: 0 }, touch: { h: new Uint32Array(BUCKETS), n: 0 }, pad: { h: new Uint32Array(BUCKETS), n: 0 } };
  /** The first press since the last step, and its event's time; then, taken by a step, the press the next frame draws. */
  let pending: { kind: PressKind; t: number } | null = null;
  let taken: { kind: PressKind; t: number } | null = null;
  /** Order 110: the worker asked for (or, on a `?debug` page, not), after the first frame drawn. */
  let keepAsked = false;
  win.addEventListener("keydown", (e) => e && !(e as KeyboardEvent).repeat && (pending ??= { kind: "key", t: e.timeStamp }), true);
  page.pad?.addEventListener("pointerdown", (e) => e && (pending ??= { kind: "touch", t: e.timeStamp }), true);
  const asked = page.params.get("quality");
  const held = asked !== null && /^[0-4]$/.test(asked);
  if (held) quality.rung = Number(asked);
  const ladder = createLadder(quality.rung);
  const rest = createRest();
  const awake = createAwake(nav);
  /** The last frame asked to rest, or the page was hidden: the next frame's gap is not a frame's time, and is not counted. */
  let rested = true;
  let place: string | null = null;
  let came = 0;
  let restMs = 0;
  for (const e of WAKES)
    win.addEventListener(
      e,
      () => {
        if (e === "visibilitychange" || e === "pageshow") rested = true;
        if (PRESSES.has(e)) awake.press();
        page.wake();
      },
      true
    );

  // The readout (`?perf`; a running page under `?debug`, as order 78's), in the top right corner under the bar.
  const readout = page.params.has("perf") || (page.params.has("debug") && !page.params.has("steps")) ? doc.createElement("p") : null;
  if (readout) {
    readout.setAttribute("aria-hidden", "true");
    readout.className = "perf";
    page.stage.append(readout);
  }
  let shownAt = -Infinity;
  const show = (now: number) => {
    if (!readout || now - shownAt < 500) return;
    shownAt = now;
    const t = place ? record.places.get(place) : null;
    const s = t ? summary(t.t) : null;
    readout.textContent = s
      ? `${t!.name} ${ms(s.p50)} / ${ms(s.p95)} / ${ms(s.p99)} / ${ms(s.worst)} ms · ${(s.over20 * 100).toFixed(1)} / ${(s.over33 * 100).toFixed(1)} % late\n${w.draw} ${ms(s.draw50)} / ${ms(s.draw95)} ms · ${s.steps.toFixed(2)} steps · q${quality.rung}${restMs ? ` · rest ${Math.round(restMs)}` : ""}`
      : `${w.none} q${quality.rung}`;
  };
  show(0);

  /** The card's text: plain, a line a place, for pasting into an issue. */
  function report(): string {
    const script = doc.querySelector<HTMLScriptElement>('script[type="module"][src]')?.src.split("/").pop() ?? "";
    const when = `${new Date().toISOString().slice(0, 16).replace("T", " ")} UTC`;
    const out = [`Vikingfjorden · ${w.title} · ${script} · ${when}`];
    const r = view.dpr;
    out.push(w.screen(innerWidth, innerHeight, Math.round(r * 1000) / 1000, innerHeight > innerWidth ? w.upright : w.side, view.w - 1, view.h - 1));
    out.push(`${w.quality(quality.rung, held)} · ${w.awake(awake.given)}`);
    out.push(navigator.userAgent);
    if (!record.places.size) out.push(w.none);
    else {
      out.push(w.head);
      for (const [, p] of record.places) out.push(line(p.name, summary(p.t), w.draw));
    }
    for (const m of ladder.moves) out.push(w.moved(m.from, m.to, m.place ?? "", ms(m.p95)));
    const kinds = (Object.keys(presses) as PressKind[]).filter((k) => presses[k].n);
    if (kinds.length) {
      out.push(w.press);
      for (const k of kinds) out.push(`${w.kinds[k]}: ${ms(percentile(presses[k].h, presses[k].n, 0.5))} / ${ms(percentile(presses[k].h, presses[k].n, 0.95))} (${presses[k].n})`);
      out.push(w.pressNot);
    }
    return out.join("\n");
  }

  // "How it ran" on the pause's card: a button after its others; pressed, the card shows the text and Copy and Back instead.
  const row = page.finish.querySelector(".actions");
  const opener = doc.createElement("button");
  opener.type = "button";
  opener.id = "finish-ran";
  opener.textContent = w.open;
  row?.append(opener);
  const panel = doc.createElement("div");
  panel.id = "ran";
  const title = panel.appendChild(doc.createElement("strong"));
  title.textContent = w.title;
  panel.appendChild(doc.createElement("p")).textContent = w.line;
  const area = panel.appendChild(doc.createElement("textarea"));
  area.readOnly = true;
  area.spellcheck = false;
  area.setAttribute("aria-label", w.title);
  const buttons = panel.appendChild(doc.createElement("span"));
  buttons.className = "actions";
  const copy = buttons.appendChild(doc.createElement("button"));
  copy.type = "button";
  copy.className = "primary";
  copy.textContent = w.copy;
  const back = buttons.appendChild(doc.createElement("button"));
  back.type = "button";
  back.textContent = w.back;
  page.finish.append(panel);
  // Nothing pressed in it resumes the game (a press on the pause's card, off its buttons, does).
  for (const el of [opener, panel]) el.addEventListener("click", (e) => e.stopPropagation());
  opener.addEventListener("click", () => {
    area.value = report();
    copy.textContent = w.copy;
    page.finish.classList.add("ran");
    copy.focus({ preventScroll: true });
  });
  back.addEventListener("click", () => {
    page.finish.classList.remove("ran");
    opener.focus({ preventScroll: true });
  });
  copy.addEventListener("click", () => {
    const text = area.value;
    const done = (ok: boolean) => void (copy.textContent = ok ? w.copied : w.select);
    const select = () => {
      area.focus({ preventScroll: true });
      area.select();
      area.setSelectionRange(0, text.length);
      let ok = false;
      try {
        ok = doc.execCommand("copy");
      } catch {
        // the text stays selected, for a long press
      }
      done(ok);
    };
    try {
      if (nav.clipboard?.writeText) return void nav.clipboard.writeText(text).then(() => done(true), select);
    } catch {
      // the selection below
    }
    select();
  });
  // The card gone or turned into another (resumed, Start again, To the map): it is the pause's own again the next time.
  if (typeof MutationObserver === "function")
    new MutationObserver(() => {
      if (page.finish.classList.contains("ran") && (page.finish.hidden || !page.finish.classList.contains("paused"))) page.finish.classList.remove("ran");
    }).observe(page.finish, { attributes: true, attributeFilter: ["hidden", "class"] });

  // The rungs' drawing (`layers`): which far layers are kept, when they were drawn, and their time held.
  const drawn = new Map<number, string>();
  /** The page whose canvases are watched. */
  let watched: Stage | null = null;
  let age = 0;
  let farT: number | null = null;
  let fewest = false;

  return {
    record,
    ladder,
    awake,
    report,
    /** A press drawn (order 92): `ms` from its event to the frame that first drew the step that took it. Kept on the card, never sent. */
    press(kind: PressKind, ms: number) {
      if (!(ms >= 0 && ms < 2000)) return;
      presses[kind].h[bucketOf(ms)]++;
      presses[kind].n++;
    },
    /**
     * A step is over. If it `took` a press of his, the key's or the touch's since the last step (or else a game pad's, at the time it last
     * changed) is clocked to the next frame drawn; a press it did not take is not clocked. Its kind, for the page's help line, which
     * since order 97 follows the last thing he played with (`useDevice` in `main.ts`).
     */
    stepped(took: boolean): PressKind | undefined {
      if (took && !pending) for (const g of globalThis.navigator?.getGamepads?.() ?? []) if (g?.connected) (pending = { kind: "pad", t: g.timestamp });
      if (took) taken = pending;
      const kind = took ? pending?.kind : undefined;
      pending = null;
      return kind;
    },
    /** A frame drawn at `now` (its animation frame's time; none when stepped by hand, and nothing clocked): the press taken since the last frame, clocked to it. */
    drew(now: number) {
      keepAsked ||= keepLater(page.params);
      if (taken) this.press(taken.kind, now - taken.t);
      taken = null;
    },
    broken,
    /** The far layers' own time while it is held (rung 2 and under). */
    get farT() {
      return farT ?? 0;
    },
    /**
     * The quality ladder's rungs as a frame is drawn (order 90, ADR 0072), from `render` in `main.ts` before the layers begin: the kit's
     * soft light at 2 and over; at 0 the mid-ground's, the layer between's (order 103) and the near band's canvases hidden (`main.ts` draws neither); at 2 and under the
     * far layers' own time held and the far depths to keep, those whose picture would be the same as the last drawn (`key`: the place,
     * the hour, his height, the view's rise; with the view and the layer's own place here), at most `FAR_KEPT` frames. Undefined at 3 and
     * over: nothing kept. With no kit (a layout: the canvases were cleared), nothing is kept next time.
     */
    layers(kit?: Stage, key = "", t = 0): ReadonlySet<number> | undefined {
      if (!kit) return void drawn.clear();
      if (kit !== watched) {
        // From here the frame lays its passes together where something is drawn, and nowhere else (`alive/drawnon.ts`).
        watched = kit;
        // Not the two farthest: hills right across the view, in thousands of single columns, cost more to note than there is to save.
        for (const g of [kit.spare, ...kit.depths.filter((d) => d.factor > 0.2).map((d) => d.g)]) watch(g);
        kit.pass = passOver(kit.spare);
      }
      soft.on = quality.rung > 1;
      if (fewest !== quality.rung < 1) {
        fewest = quality.rung < 1;
        for (const f of [0.6, 0.8, 1.5]) kit.depth(f).canvas.style.visibility = fewest ? "hidden" : "";
      }
      if (quality.rung > 2 || quality.show) return void ((farT = null), drawn.clear());
      farT ??= t;
      const fresh = ++age % FAR_KEPT > 0;
      const base = `${key} ${view.w} ${view.h} ${view.dpr} ${view.camYf} ${view.reduced}`;
      const keep = new Set<number>();
      for (const f of FAR) {
        const k = `${base} ${Math.floor(layerOrigin(f))}`;
        if (fresh && drawn.get(f) === k) keep.add(f);
        else drawn.set(f, k);
      }
      return keep;
    },
    /** Each frame drawn, from the loop's draw: the time since the last frame (unclamped), the page's own drawing, the steps it gave. */
    frame(gap: number, work: number, steps: number) {
      const now = performance.now();
      const s = page.screen();
      const id = page.place();
      if (id !== place) {
        place = id;
        came = now;
      }
      const counted = !rested && id !== null && (s === "play" || s === "map" || s === "maze");
      if (counted) count(record.at(id!, page.name(id!)), gap, work, steps);
      if (!held) {
        // The ladder hears a level being played, after its first second (its first frames draw what is kept once, ADR 0036).
        if (counted && s === "play" && now - came > 1000) {
          const was = ladder.moves.length;
          quality.rung = ladder.frame(gap, now);
          if (ladder.moves.length > was) ladder.moves[was].place = page.name(id!);
        } else if (s !== "play" || rested) ladder.restart();
      }
      awake.want(s === "play" && !doc.hidden);
      show(now);
    },
    /** After each frame, the kit's loop asks how long the page may rest (`game/rest.ts`). */
    rest(): number {
      const at = page.shown();
      // The way in (order 108, `render/wayin.ts`) moves while it is up: its beats fade, the glamour falls, the view eases out on him.
      const telling = !!page.stage.querySelector?.(".wayin");
      // A card that is put away while there is something to see before the map (order 160: he takes the feather): every frame, as in play.
      const screen = page.screen();
      restMs = rest({ screen: screen === "card" && page.finish.hidden ? "play" : screen, moving: page.moving() || telling || anyHeld(page.held), camX: view.camXf, camY: view.camYf, x: at.x, y: at.y });
      // New Year's night on the map (order 127): with a rocket in the air it rests at thirty a second, not fifteen.
      if (restMs && quality.rockets && screen === "map") restMs = Math.min(restMs, 25);
      rested = restMs > 0;
      return restMs;
    },
    rungs: RUNGS,
    pass
  };
}

/**
 * A pass drawn straight onto a depth's canvas that is still clear this frame (order 122, ADR 0101). The kit's `pass` draws into its
 * scratch canvas, cleared, and copies that onto the depth; onto a clear canvas the copy is the scratch's own pixels (source-over onto
 * nothing), so here the same steps (the drawing, the haze, the night's tint, the lights) are done on the depth itself: a clear and a
 * copy of the whole view fewer a pass, the same pixels. Its haze is always the level's own air (`air`). The target is left on the depth.
 */
function pass(onto: CanvasRenderingContext2D, draw: () => void, phase: Phase, haze = 0, air?: string) {
  onto.globalCompositeOperation = "source-over";
  target(onto);
  lights.length = 0;
  draw();
  const tint = TINT[phase];
  const on = haze > 0 || tint ? drawnOn(onto) : null;
  if (haze > 0 && on) {
    onto.globalCompositeOperation = "source-atop";
    onto.globalAlpha = haze;
    onto.fillStyle = air!;
    onto.fillRect(on.x0, on.y0, on.x1 - on.x0, on.y1 - on.y0);
    onto.globalAlpha = 1;
  }
  if (tint) {
    if (on) {
      onto.globalCompositeOperation = "source-atop";
      onto.fillStyle = tint;
      onto.fillRect(on.x0, on.y0, on.x1 - on.x0, on.y1 - on.y0);
      onto.globalCompositeOperation = "source-over";
    }
    drawLights();
  }
  onto.globalCompositeOperation = "source-over";
}
/** The kit's pass, over what stands on a canvas already, by the same steps: drawn on the kit's spare canvas, and copied where something was drawn. */
const passOver =
  (spare: CanvasRenderingContext2D): Stage["pass"] =>
  (onto, draw, phase, haze, air) => {
    spare.clearRect(0, 0, view.w, view.h);
    pass(spare, draw, phase, haze, air);
    const on = drawnOn(spare);
    if (on) onto.drawImage(spare.canvas, on.x0, on.y0, on.x1 - on.x0, on.y1 - on.y0, on.x0, on.y0, on.x1 - on.x0, on.y1 - on.y0);
  };

export type Light = ReturnType<typeof light>;
