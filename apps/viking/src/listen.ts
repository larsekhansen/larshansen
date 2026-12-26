import type { Lang } from "@larshansen/pixelkit/i18n";
import { SOUNDS as CHIMES, chimesOf } from "./alive/chimes";
import { langNow } from "./game/settings";
import type { Layer } from "@larshansen/pixelkit/sfx";
import { BEDS, WEATHER_WORDS, bedId, heardIn, type BedKind, type Weather } from "./game/score/beds";
import { FIGHTS, type FightKind } from "./game/score/fights";
import { DIP, UNDER, beatFight, given, hush, nextOf, schedule, start, startFight, type PieceId, type Playing } from "./game/score/heard";
import { FELL, STING, STINGS, fellOf, stingOf, type StingKind } from "./game/score/stings";
import { SOUNDS, type PlaceKind } from "./game/score/places";
import { loadLevel } from "./levels/index";
import { BLIPS, TAKES, VOICES, blipTake, blipsOf, type Speaker, type VoiceName } from "./render/feel";

// The listening page (orders 79 and 80, ADR 0062): `?listen` on the viking page, for Lars to judge the score on his phone. A plain
// list, each thing with a button to play it and stop it: the theme, line 1's piece, line 2's in its three moods, each boss's layer over
// its piece (beaten after half a minute, so its fall is heard), the ending, each place's bed, the places' sounds one after another,
// the encore's tune, and each piece with its bed under it. It plays through the page's own synth and music bus (so as loud as in the
// game, ducked as in the game, and the sound button mutes it), and while it plays the game's own score is silent. Its own file,
// fetched only under `?listen` (by the score's file, not the first script).

type Item = { id: string; words: Record<Lang, string>; piece?: PieceId | "encore"; bed?: BedKind | `${BedKind}@${string}`; fight?: FightKind; places?: boolean; voices?: readonly (readonly VoiceName[])[]; blips?: Speaker; sting?: StingKind; fell?: boolean; plays?: string };

/**
 * The voices (order 107, ADR 0089): his, each take in turn a second apart (the sigh with the lost life's notes it sounds under, as in
 * play); each speaker's talk blips on a line as long as Loki's first, at the game's pace; the interface's click and tick. Over and over
 * until stopped. A line for the blips, Loki's first at the encore (its length and letters choose the blips, as in play).
 */
const SAMPLE = "Good evening, Oslo! One more, then you can all go home.";
const each = (names: readonly VoiceName[]) => names.map((n) => [n] as const);
const VOICE_ITEMS: readonly Item[] = [
  { id: "voice-effort", voices: each(TAKES.effort), words: { nb: "Helten tar i: pusten på et høyt hopp han holder, eller et rykk (tre varianter)", en: "The hero's effort: his breath on a high jump he holds, or a dash (three takes)" } },
  { id: "voice-grunt", voices: each(TAKES.grunt), words: { nb: "Helten blir truffet: et grynt (tre varianter)", en: "The hero hurt: a grunt (three takes)" } },
  { id: "voice-oof", voices: each(TAKES.oof), words: { nb: "Helten lander fra stor høyde: et dypere grynt, med dunket (tre varianter)", en: "The hero lands from a great height: a lower grunt, with the thud (three takes)" } },
  { id: "voice-sigh", voices: TAKES.sigh.map((n) => ["lifeLost", n] as const), words: { nb: "Helten mister et liv: et sukk under de tre tonene (to varianter)", en: "The hero loses a life: a sigh under its three notes (two takes)" } },
  { id: "blips-loki", blips: "loki", words: { nb: "Loke snakker: snakkelyden hans, lys og glam", en: "Loki talks: his talk blips, bright and glam" } },
  { id: "blips-hero", blips: "hero", words: { nb: "Helten snakker: lav og myk (han har ingen egen replikk i spillet ennå)", en: "The hero talks: low and soft (he has no line of his own in the game yet)" } },
  { id: "blips-raven", blips: "raven", words: { nb: "Ravnen snakker: tørr og klikkende (i haugen, som ikke har den ennå)", en: "The raven talks: dry and clicking (in the mound, which has none of it yet)" } },
  { id: "blips-troll", blips: "troll", words: { nb: "Trollet snakker: av knurringen (det har ingen egen replikk ennå)", en: "The troll talks: from its growl (it has no line of its own yet)" } },
  { id: "blips-plough", blips: "plough", words: { nb: "Brøytebilen snakker: av turtallet (den har ingen egen replikk ennå)", en: "The plough talks: from its rev (it has no line of its own yet)" } },
  { id: "blips-serpent", blips: "serpent", words: { nb: "Sjøormen snakker: av hvesingen (den har ingen egen replikk ennå)", en: "The serpent talks: from its hiss (it has no line of its own yet)" } },
  { id: "interface", voices: [["press"], ["move"], ["move"], ["press"]], words: { nb: "Knappene: et trykk, to flytt mellom kortets knapper, et trykk", en: "The buttons: a press, two moves between a card's buttons, a press" } },
  // Order 109 (ADR 0091): a gift's sting, as its moment plays it once the music has fallen away.
  { id: "gift", voices: [["gift"]], words: { nb: "En gave: skistaven, skjoldet eller fjæra (samme stikk for alle tre)", en: "A gift: the ski pole, the shield or the feather (the same sting for all three)" } }
];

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

/**
 * Each bed's name with no hour in it (order 120, #424): a bed at another hour or in a weather is named by this and its hour, so no line
 * says "at night ... by day" (the forest is written at night).
 */
const NAME: Record<BedKind, Record<Lang, string>> = {
  harbour: { nb: "Havna", en: "The harbour" },
  street: { nb: "Gata", en: "The street" },
  tunnel: { nb: "Under byen", en: "Under the city" },
  snow: { nb: "Snøen", en: "The snow" },
  forest: { nb: "Skogen", en: "The forest" },
  river: { nb: "Elva", en: "The river" },
  park: { nb: "Parken", en: "The park" },
  lake: { nb: "Vannet", en: "The lake" }
};
/** The places a bed is heard in: the last brackets of its words. */
const placesOf = (k: BedKind, lang: Lang) => /\(([^)]*)\)$/.exec(BEDS[k].words[lang])?.[1] ?? "";
/** Line 1's music over each bed (order 120): the mood its levels play there (the lake, which no level of line 1 has, the harbour's). */
const OVER_PIECE: Record<BedKind, PieceId> = { harbour: "line1", street: "line1-city", tunnel: "line1-city", snow: "line1-snow", forest: "line1-snow", river: "line1-river", park: "line1-river", lake: "line1" };
/** How often a stinger comes over the music on this page, seconds. */
const STING_EVERY = 7;

const KINDS = Object.keys(BEDS) as BedKind[];
/** Where each boss fights: its piece and its bed. */
const FIGHT_AT: Record<FightKind, { piece: PieceId; bed: BedKind }> = {
  troll: { piece: "line1-snow", bed: "forest" },
  plough: { piece: "line1-snow", bed: "snow" },
  serpent: { piece: "line2-night", bed: "street" }
};
/** An hour and a weather in words (order 119). */
function told(lang: Lang, w: Weather) {
  const t = WEATHER_WORDS[lang];
  return [t[w.hour], w.snow ? t.snow : "", w.rain ? t.rain : ""].filter(Boolean).join(", ");
}
/** A boss's layer is beaten this long after it comes in, seconds: its fall is heard, and the piece goes on. */
const BEAT_AFTER = 32;

/** What can be listened to, in this order. */
export const ITEMS: readonly Item[] = [
  { id: "theme", piece: "theme", words: { nb: "Temaet, slik linjekartet spiller det", en: "The theme, as the line map plays it" } },
  // Order 120 (ADR 0100): line 1's piece in its four moods by place.
  { id: "line1", piece: "line1", words: { nb: "Linje 1 sin musikk ved havna: den myke stemmen over klimpringen (Langkaia, Akershus, Rådhuset)", en: "Line 1's music by the harbour: the soft voice over the pluck (Langkaia, Akershus, Rådhuset)" } },
  { id: "line1-city", piece: "line1-city", words: { nb: "Linje 1 sin musikk i byen: fele over et cembalo, en marsj (Slottet, Stortinget)", en: "Line 1's music in the city: a fiddle over a harpsichord, a march (Slottet, Stortinget)" } },
  { id: "line1-snow", piece: "line1-snow", words: { nb: "Linje 1 sin musikk i snøen og skogen: glass over en stille klimpring, ingen bass (Holmenkollen, Nordmarka, Gamle Oslo)", en: "Line 1's music in the snow and the forest: glass over a still pluck, no bass (Holmenkollen, Nordmarka, Gamle Oslo)" } },
  { id: "line1-river", piece: "line1-river", words: { nb: "Linje 1 sin musikk ved elva og på åsen: fløyte over rennende åttendedeler (Akerselva, Ekeberg)", en: "Line 1's music by the river and on the hill: a flute over running eighths (Akerselva, Ekeberg)" } },
  { id: "line2", piece: "line2", words: { nb: "Linje 2 sin musikk, om dagen (Bygdøy, Vigelandsparken, Østensjøvannet, Bjørvika)", en: "Line 2's music, by day (Bygdøy, Vigelandsparken, Østensjøvannet, Bjørvika)" } },
  { id: "line2-run", piece: "line2-run", words: { nb: "Linje 2 sin musikk i akebakken (Korketrekkeren)", en: "Line 2's music on the sledge run (Korketrekkeren)" } },
  { id: "line2-night", piece: "line2-night", words: { nb: "Linje 2 sin musikk om natta (Gamlebyen)", en: "Line 2's music at night (Gamlebyen)" } },
  ...(Object.keys(FIGHTS) as FightKind[]).map((f) => ({ id: `fight-${f}`, ...FIGHT_AT[f], fight: f, words: { nb: `${FIGHTS[f].words.nb}; slått etter et halvt minutt`, en: `${FIGHTS[f].words.en}; beaten after half a minute` } })),
  { id: "ending", piece: "ending", words: { nb: "Slutten: temaet én gang, når en linje er fullført", en: "The ending: the theme once, when a line is complete" } },
  ...KINDS.map((k) => ({ id: `bed-${k}`, bed: k, words: BEDS[k].words })),
  // Each bed at every hour and in every weather it can be played in (order 119, #218), as the game changes it.
  ...KINDS.flatMap((k) =>
    heardIn(k)
      .map((w) => ({ k, w, id: bedId(k, w) }))
      .filter((v) => v.id !== k)
      .map(({ k, w, id }) => ({ id: `bed-${id}`, bed: id as `${BedKind}@${string}`, words: { nb: `${NAME[k].nb} ${told("nb", w)} (${placesOf(k, "nb")})`, en: `${NAME[k].en} ${told("en", w)} (${placesOf(k, "en")})` } }))
  ),
  { id: "places", places: true, words: { nb: "Stedenes lyder, én etter én, annenhver fra venstre og høyre", en: "The places' sounds, one after another, from the left and the right in turn" } },
  { id: "encore", piece: "encore", words: { nb: "Lokis glamrock i ekstranummeret", en: "Loki's glam rock in the encore" } },
  ...KINDS.map((k) => ({ id: `line1-over-${k}`, piece: OVER_PIECE[k], bed: k, words: { nb: `Linje 1 sin musikk over ${OVER[k].nb}`, en: `Line 1's music over ${OVER[k].en}` } })),
  // Order 120: each stinger over line 1's music at the harbour, every few seconds on the piece's next beat.
  ...(Object.keys(STINGS) as StingKind[]).map((k) => ({ id: `sting-${k}`, piece: "line1" as const, sting: k, words: { nb: `Stikk: ${STINGS[k].words.nb}; over musikken, hvert ${STING_EVERY}. sekund`, en: `Stinger: ${STINGS[k].words.en}; over the music, every ${STING_EVERY} seconds` } })),
  // Order 121: a lost life heard as music, over line 1's music at the harbour every few seconds: the dip and its fall on the next beat.
  { id: "fell", piece: "line1" as const, fell: true, words: { nb: `${FELL.words.nb}; over musikken, hvert ${STING_EVERY}. sekund`, en: `${FELL.words.en}; over the music, every ${STING_EVERY} seconds` } },
  // Order 134: what he may play with along the rides of four levels, over the level's own music and bed: each row carried through, played
  // by his own feet, and answered from far away.
  { id: "play-holmenkollen", piece: "line1-snow", bed: "snow", plays: "holmenkollen", words: { nb: "Å spille på: kubjellene ved stolheisen og i tårnheisen på Holmenkollen; først båret forbi, så med egne føtter, så svaret langt borte", en: "To play on: the cowbells by the chairlift and in the tower's lift at Holmenkollen; first carried past, then by his own feet, then the answer from far away" } },
  { id: "play-akerselva", piece: "line1-river", bed: "river", plays: "akerselva", words: { nb: "Å spille på: spolene over kulpen i Akerselva", en: "To play on: the bobbins over the pool in Akerselva" } },
  { id: "play-stortinget", piece: "line1-city", bed: "tunnel", plays: "stortinget", words: { nb: "Å spille på: rørene over togtakene på Stortinget", en: "To play on: the pipes over the train roofs at Stortinget" } },
  { id: "play-radhuset", piece: "line1", bed: "harbour", plays: "radhuset", words: { nb: "Å spille på: glasskulene over ferja og vinduspusserkoppene på Rådhuset", en: "To play on: the glass floats over the ferry and the window cleaners' mugs at Rådhuset" } },
  { id: "encore-lake", piece: "encore", bed: "lake", words: { nb: "Lokis glamrock over vannet i Middelalderparken", en: "Loki's glam rock over the water in Middelalderparken" } },
  ...VOICE_ITEMS
];

export const WORDS: Record<Lang, { title: string; intro: string; play: string; stop: string; close: string; muted: string; sound: string }> = {
  nb: {
    title: "Lytt",
    intro: "Musikken, stedenes lyder og stemmene i spillet, én om gangen, så høyt som i spillet. Skru på lyden og trykk Spill.",
    play: "Spill",
    stop: "Stopp",
    close: "Lukk",
    muted: "Lyden er av: skru den på med knappen over.",
    sound: "Lyd av / på"
  },
  en: {
    title: "Listen",
    intro: "The game's music, its places' sounds and its voices, one at a time, as loud as in the game. Turn the sound on and press Play.",
    play: "Play",
    stop: "Stop",
    close: "Close",
    muted: "The sound is off: turn it on with the button above.",
    sound: "Sound off / on"
  }
};

/** What is playing: the loops, the encore's tune and its layer (or the places' layer), the timer that schedules them. */
let now: { loops: Playing[]; tune: Layer | null; timer: ReturnType<typeof setInterval>; button: HTMLButtonElement } | null = null;

function stop(words: (typeof WORDS)[Lang]) {
  if (!now) return;
  clearInterval(now.timer);
  for (const p of now.loops) (p.layer.end(), p.top?.end());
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
  // The ending once; a boss's layer over its piece, beaten after a while (its fall, then the piece alone).
  if (item.piece === "ending" && loops[0]) loops[0].once = true;
  if (item.fight && loops[0]) {
    const kind = item.fight;
    const base = item.piece?.startsWith("line1") ? "line1" : "line2";
    const bpm = base === "line1" ? 100 : 96;
    const f = startFight(bus, loops[0], base, kind, 1, bus.now);
    let ends: number | null = null;
    const t0 = bus.now;
    if (f) {
      loops.push(f);
      tick = () => {
        const t = bus.now ?? t0;
        if (ends === null && t - t0 > BEAT_AFTER) ends = beatFight(bus, f, bpm, kind, t);
        else if (ends !== null && t >= ends && loops.includes(f)) (f.layer.end(), loops.splice(loops.indexOf(f), 1));
      };
    }
  }
  if (item.sting && loops[0]) {
    // A stinger (order 120) on the piece's next beat every few seconds, on a layer of its own that ends when the page stops.
    const layer = bus.layer(1);
    state.tune = layer;
    const kind = item.sting;
    let next = bus.now + 2;
    tick = () => {
      const t = bus.now ?? next;
      if (t < next || !layer) return;
      const at = nextOf(loops[0], 100, t, 1);
      for (const n of stingOf(kind, 100)) layer.play(n.parts, at + n.at);
      next = t + Math.max(STING_EVERY, STING);
    };
  }
  if (item.fell && loops[0]) {
    // A lost life (order 121): the music dips on its next beat, the fall over it, and comes back after `DIP` (no dark here to come first).
    const layer = bus.layer(1);
    state.tune = layer;
    const p = loops[0];
    let next = bus.now + 2;
    let back = Infinity;
    tick = () => {
      const t = bus.now ?? next;
      if (t >= back) (p.layer.fade(1), p.top?.fade(1), (back = Infinity));
      if (t < next || !layer) return;
      const at = nextOf(p, 100, t, 1);
      if (at > t + 0.06) return;
      for (const n of fellOf(100)) layer.play(n.parts, at + n.at);
      for (const l of [p.layer, p.top]) l?.fade(UNDER, at - t + 0.15);
      back = at + DIP;
      next = t + Math.max(STING_EVERY, STING);
    };
  }
  if (item.places) {
    // Each place's call in turn, every four seconds, from the left and the right by turns, as near as can be.
    const layer = bus.layer(1);
    state.tune = layer;
    const kinds = Object.keys(SOUNDS) as PlaceKind[];
    let n = 0;
    let next = bus.now;
    tick = () => {
      const t = bus.now ?? next;
      if (t < next) return;
      layer?.play(SOUNDS[kinds[n % kinds.length]].make(Math.random()), t + 0.05, n % 2 ? 0.6 : -0.6);
      n++;
      next = t + 4;
    };
  }
  if (item.plays) {
    // What he plays with (order 134): row after row, each three times over, a beat as long as a beat of the music.
    const level = item.plays;
    const due: { at: number; play: () => void }[] = [];
    void loadLevel(level).then(() => {
      let at = (bus.now ?? 0) + 2;
      const rows = chimesOf(level);
      for (let k = 0; k < 12; k++)
        for (const r of rows)
          for (const how of ["brushed", "rung", "far"] as const) {
            for (const n of r.tune) due.push({ at: at + n.beat * 0.6, play: () => sfx.voice(CHIMES[r.sound][r.things[n.i].note][how], false) });
            at += (r.tune[r.tune.length - 1].beat + 2) * 0.6;
          }
    });
    tick = () => {
      const t = bus.now ?? 0;
      while (due.length && due[0].at <= t) due.shift()!.play();
    };
  }
  if (item.voices || item.blips) {
    // The voices (order 107): one sound (or two at once) a second apart, or a line's blips at the game's pace (a step a sixtieth).
    const list = item.voices ?? Array.from({ length: blipsOf(SAMPLE) }, (_, n) => [TAKES[item.blips!][blipTake(SAMPLE, n)]] as const);
    let n = 0;
    let next = bus.now;
    tick = () => {
      const t = bus.now ?? next;
      if (t < next) return;
      for (const name of list[n % list.length]) sfx.voice(VOICES[name], true);
      n++;
      const rest = n % list.length === 0;
      next = t + (rest ? 1.5 : item.voices ? 1 : (BLIPS.gap + (n % 2) * 2) / 60);
    };
  }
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
export function listen(lang: Lang = langNow()) {
  const words = WORDS[lang];
  const panel = document.createElement("section");
  panel.setAttribute("aria-label", words.title);
  // Its buttons make no click of their own over what is listened to (order 107, `render/feel.ts`'s interface sounds).
  panel.dataset.quiet = "";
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
