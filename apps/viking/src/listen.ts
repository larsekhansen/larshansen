import { browserLang, type Lang } from "@larshansen/pixelkit/i18n";
import type { Layer } from "@larshansen/pixelkit/sfx";
import { BEDS, type BedKind } from "./game/score/beds";
import { given, hush, schedule, start, type Playing } from "./game/score/heard";

// The listening page (order 79, ADR 0062): `?listen` on the viking page, for Lars to judge the score on his phone. A plain list, each
// thing with a button to play it and stop it: the theme, line 1's piece, each place's bed, the encore's tune, and each piece with its
// bed under it. It plays through the page's own synth and music bus (so as loud as in the game, and the sound button mutes it), and
// while it plays the game's own score is silent. Its own file, fetched only under `?listen` (by the score's file, not the first script).

type Item = { id: string; words: Record<Lang, string>; piece?: "theme" | "line1" | "encore"; bed?: BedKind };

/** Each bed's short name, for "line 1's music over ...". */
const OVER: Record<BedKind, Record<Lang, string>> = {
  harbour: { nb: "havna", en: "the harbour" },
  street: { nb: "gata", en: "the street" },
  tunnel: { nb: "tunnelen", en: "the tunnels" },
  snow: { nb: "snøen", en: "the snow" },
  forest: { nb: "skogen om natta", en: "the forest at night" },
  river: { nb: "elva", en: "the river" },
  park: { nb: "parken", en: "the park" },
  lake: { nb: "vannet", en: "the lake" }
};

const KINDS = Object.keys(BEDS) as BedKind[];

/** What can be listened to, in this order. */
export const ITEMS: readonly Item[] = [
  { id: "theme", piece: "theme", words: { nb: "Temaet, slik linjekartet spiller det", en: "The theme, as the line map plays it" } },
  { id: "line1", piece: "line1", words: { nb: "Linje 1 sin musikk (også linje 2 inntil videre)", en: "Line 1's music (line 2's too, for now)" } },
  ...KINDS.map((k) => ({ id: `bed-${k}`, bed: k, words: BEDS[k].words })),
  { id: "encore", piece: "encore", words: { nb: "Lokis glamrock i ekstranummeret", en: "Loki's glam rock in the encore" } },
  ...KINDS.map((k) => ({ id: `line1-${k}`, piece: "line1" as const, bed: k, words: { nb: `Linje 1 sin musikk over ${OVER[k].nb}`, en: `Line 1's music over ${OVER[k].en}` } })),
  { id: "encore-lake", piece: "encore", bed: "lake", words: { nb: "Lokis glamrock over vannet i Middelalderparken", en: "Loki's glam rock over the water in Middelalderparken" } }
];

export const WORDS: Record<Lang, { title: string; intro: string; play: string; stop: string; close: string; muted: string; sound: string }> = {
  nb: {
    title: "Lytt",
    intro: "Musikken og stedenes lyder i spillet, én om gangen, så høyt som i spillet. Skru på lyden og trykk Spill.",
    play: "Spill",
    stop: "Stopp",
    close: "Lukk",
    muted: "Lyden er av: skru den på med knappen over.",
    sound: "Lyd av / på"
  },
  en: {
    title: "Listen",
    intro: "The game's music and its places' sounds, one at a time, as loud as in the game. Turn the sound on and press Play.",
    play: "Play",
    stop: "Stop",
    close: "Close",
    muted: "The sound is off: turn it on with the button above.",
    sound: "Sound off / on"
  }
};

/** What is playing: the loops, the encore's tune and its layer, the timer that schedules them. */
let now: { loops: Playing[]; tune: Layer | null; timer: ReturnType<typeof setInterval>; button: HTMLButtonElement } | null = null;

function stop(words: (typeof WORDS)[Lang]) {
  if (!now) return;
  clearInterval(now.timer);
  for (const p of now.loops) p.layer.end();
  now.tune?.end();
  now.button.textContent = words.play;
  now = null;
  hush.on = false;
}

async function play(item: Item, button: HTMLButtonElement, words: (typeof WORDS)[Lang], note: HTMLElement, again = false): Promise<void> {
  stop(words);
  const sfx = given;
  const bus = sfx?.bus;
  note.textContent = "";
  // The first press is what starts the sound (the kit's unlock, on the same event): once more a moment later.
  if (!again && (!bus || bus.now === null)) return void setTimeout(() => void play(item, button, words, note, true), 80);
  if (!sfx || !bus || bus.now === null) return void (note.textContent = "…");
  if (sfx.muted) return void (note.textContent = words.muted);
  hush.on = true;
  const loops: Playing[] = [];
  for (const id of [item.piece === "encore" ? null : item.piece, item.bed].filter((x): x is NonNullable<typeof x> => !!x)) {
    const p = start(bus, id, 1, bus.now);
    if (p) loops.push(p);
  }
  let tick: (() => void) | null = null;
  const state = { loops, tune: null as Layer | null, timer: 0 as unknown as ReturnType<typeof setInterval>, button };
  if (item.piece === "encore") {
    // The encore's tune, the whole band as `?debug&music=band` plays it, by its own clock (steps of a sixtieth), through its own layer.
    const { encoreMusic } = await import("./game/tune");
    const m = encoreMusic();
    m.audition = "band";
    const t0 = bus.now;
    const layer = bus.layer(1);
    state.tune = layer;
    const sound = { muted: false, voice: (parts: Parameters<typeof sfx.voice>[0]) => layer?.play(parts, bus.now ?? 0) };
    tick = () => m(sound, null, Math.floor(((bus.now ?? t0) - t0) * 60));
  }
  state.timer = setInterval(() => {
    const t = bus.now;
    if (t === null || sfx.muted) return;
    for (const p of loops) schedule(p, t);
    tick?.();
  }, 50);
  now = state;
  button.textContent = words.stop;
}

/** Puts the listening page over the game. */
export function listen(lang: Lang = browserLang()) {
  const words = WORDS[lang];
  const panel = document.createElement("section");
  panel.setAttribute("aria-label", words.title);
  panel.style.cssText =
    "position:fixed;inset:0;z-index:50;overflow:auto;background:#10141c;color:#f2efe6;font:16px/1.4 system-ui,sans-serif;padding:16px 16px 40px;box-sizing:border-box";
  const h = panel.appendChild(document.createElement("h1"));
  h.textContent = words.title;
  h.style.cssText = "font-size:22px;margin:0 0 8px";
  const intro = panel.appendChild(document.createElement("p"));
  intro.textContent = words.intro;
  intro.style.cssText = "margin:0 0 8px";
  // The page's own sound switch (the header's, under this panel), pressed from here: not a switch of its own.
  const sound = panel.appendChild(document.createElement("button"));
  const note = panel.appendChild(document.createElement("p"));
  note.setAttribute("role", "status");
  note.style.cssText = "margin:0 0 12px;min-height:1.4em;color:#ffd34d";
  const list = panel.appendChild(document.createElement("ol"));
  list.style.cssText = "list-style:none;margin:0;padding:0";
  const button = (text: string) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = text;
    b.style.cssText = "min-width:88px;min-height:44px;font:inherit;border:2px solid #f2efe6;border-radius:6px;background:#26324a;color:#f2efe6";
    return b;
  };
  sound.type = "button";
  sound.textContent = words.sound;
  sound.style.cssText = "min-height:44px;font:inherit;border:2px solid #f2efe6;border-radius:6px;background:#26324a;color:#f2efe6;padding:0 12px;margin:0 0 4px";
  sound.addEventListener("click", () => {
    document.getElementById("mute")?.click();
    if (given?.muted) stop(words);
    note.textContent = given?.muted ? words.muted : "";
  });
  for (const item of ITEMS) {
    const li = list.appendChild(document.createElement("li"));
    li.style.cssText = "display:flex;align-items:center;gap:12px;padding:8px 0;border-bottom:1px solid #2c3446";
    const b = li.appendChild(button(words.play));
    b.dataset.item = item.id;
    const label = li.appendChild(document.createElement("span"));
    label.textContent = item.words[lang];
    b.addEventListener("click", () => (now?.button === b ? stop(words) : void play(item, b, words, note)));
  }
  const close = panel.appendChild(button(words.close));
  close.style.marginTop = "16px";
  close.addEventListener("click", () => {
    stop(words);
    panel.remove();
  });
  document.body.appendChild(panel);
}
