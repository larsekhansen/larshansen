import { over } from "../raven/story";
import type { Lang } from "@larshansen/pixelkit/i18n";
import { formatTime, type Play } from "../game/play";
import type { Progress } from "../game/progress";
import { HOME_AGAIN, STORY } from "../game/story";
import { BUILT, LINE_1, LINE_2, ORDER } from "../levels/index";
import type { LevelDef } from "../levels/types";

// The card at a level's end, filled in (order 42): the time, the best, the bracteate, the skilling, a clean run, and the last line that
// counts honestly. It comes with `feel`'s file, which every scene waits for; the first script puts the card up with its title and its
// button (`showCard` in main.ts), so without that file the card still says where he was and takes him to the map. Its words came from
// `game/i18n.ts`, unchanged.

const NB_COUNT = ["Null", "Én", "To", "Tre", "Fire", "Fem", "Seks", "Sju", "Åtte", "Ni", "Ti"];
const EN_COUNT = ["None", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];

/** What the card after a rune says, in both languages. */
export const FINISH_WORDS = {
  nb: {
    finishNew: "Ny bestetid.",
    finishBest: (t: string) => `Bestetida di er ${t}.`,
    goldFound: "Brakteaten: funnet.",
    goldMissed: "Brakteaten: ikke funnet. Den henger høyt.",
    lineTwoOpened: "Linje 2 har åpnet. Den går fra Stortinget.",
    finishSkilling: (n: number, of: number) => `Skilling: ${n} av ${of}.`,
    finishClean: "Uten å miste et hjerte.",
    finishPole: "Du har fått skistaven: Shift eller X for et kort rykk, også i lufta.",
    finishPoleTouch: "Du har fått skistaven: Rykk-knappen gir et kort rykk, også i lufta.",
    runesLeft: (n: number) => (n >= 10 ? "Ti av ti runer." : `${NB_COUNT[n] ?? n} av ti runer. Resten ligger langs linja.`),
    homeLine: "Ti av ti runer: LARS HANSEN. Oslo, fra ende til annen."
  },
  en: {
    finishNew: "A new best time.",
    finishBest: (t: string) => `Your best is ${t}.`,
    goldFound: "The bracteate: found.",
    goldMissed: "The bracteate: not found. It hangs high.",
    lineTwoOpened: "Line 2 has opened. It leaves from Stortinget.",
    finishSkilling: (n: number, of: number) => `Skilling: ${n} of ${of}.`,
    finishClean: "Without losing a heart.",
    finishPole: "You have the ski pole: Shift or X for a short dash, in the air too.",
    finishPoleTouch: "You have the ski pole: the Dash button for a short dash, in the air too.",
    runesLeft: (n: number) => (n >= 10 ? "Ten of ten runes." : `${EN_COUNT[n] ?? n} of ten runes. The rest are along the line.`),
    homeLine: "Ten of ten runes: LARS HANSEN. Oslo, end to end."
  }
};

/**
 * A Game over's card where it does not start the level again, and the offer where it does (order 106, ADR 0088): in a boss's fight he
 * goes on from the bench before it (ADR 0017; its line came from `game/i18n.ts`, moved here for the first script's room, as only levels
 * with this file have a boss); with help, from the last flag or bench, or from the level's start where he reached none (order 107,
 * #379: it said the flag or bench even then); without help away from a boss, help is offered beside trying again. And the pause's
 * card's line while help is on.
 */
export const OVER_WORDS = {
  nb: {
    boss: "Du fortsetter fra benken før kampen, med tre liv. Det du har funnet, beholder du.",
    help: "Du fortsetter fra det siste flagget eller benken, med tre liv. Det du har funnet, beholder du.",
    start: "Du fortsetter fra starten av banen, med tre liv. Det du har funnet, beholder du.",
    offer: "Fortsett med hjelp",
    on: "Hjelp er på: fem hjerter, og Game over fortsetter fra flagget."
  },
  en: {
    boss: "You go on from the bench before the fight, with three lives. What you have found, you keep.",
    help: "You go on from the last flag or bench, with three lives. What you have found, you keep.",
    start: "You go on from the level's start, with three lives. What you have found, you keep.",
    offer: "Go on with help",
    on: "Help is on: five hearts, and a Game over goes on from the flag."
  }
};

/**
 * The Game over card's line, and its offer of help (order 106), for the play as it ended: the line where he goes on (undefined: the
 * page's own, the level again), the offer where the level starts again. As `goesOnFrom` in `game/play.ts` decides where he goes on.
 */
export const overSaid = (p: Play, lang: Lang): [string?, string?] => {
  const w = OVER_WORDS[lang];
  return p.overAtBoss ? [w.boss] : p.help ? [p.save ? w.help : w.start] : [undefined, w.offer];
};

/**
 * Where a level's best time is kept for the body he played and help (order 107, #379): `timeKey` in `game/progress.ts`, written out
 * here so the first script need not hand it to feel's file (as `debug.ts` does; the test holds the two alike). The card read the
 * classic body's key alone, so with the snappy body, the page's, a run that was not a new best showed its own time as the best.
 */
export const keptAs = (id: string, body: string, help: boolean) => (help ? "help:" : "") + (body === "classic" ? id : `${body}:${id}`);

/** What a level's clear gave, for its card. */
export interface CardResult {
  ms: number;
  newBest: boolean;
  gold: boolean;
  found: number;
  total: number;
  clean: boolean;
  pole: boolean;
  /** This rune was the tenth: the card says so, once. */
  home: boolean;
  /** Line 2 opened with this clear (Nabolaget's first): the card says so. */
  opened: boolean;
}

const el = (id: string) => document.getElementById(id)!;

/** The card that only says where he was (order 153, ADR 0145): no time, no count, no praise. What there was is kept as ever, and stands on the map. */
export function quietCard(def: LevelDef, toMap: string): string {
  for (const id of ["finish-line", "finish-gold", "finish-coins", "finish-clean", "finish-more"]) (el(id).textContent = ""), (el(id).hidden = true);
  return `${def.name}. ${toMap}.`;
}

/**
 * Fills the card at a level's end under its title (the time, the best, the bracteate if the level has one, the skilling, a clean run, the
 * last line); returns what a screen reader is told, and whether a line's glamour was lifted with it (its sting is feel's to play).
 */
export function fillFinish(r: CardResult, def: LevelDef, progress: Progress, lang: Lang, touch: boolean, bracteate: boolean, toMap: string, key = def.id): { say: string; lifted: boolean } {
  const t = FINISH_WORDS[lang];
  el("finish-line").hidden = false;
  el("finish-line").textContent = `${formatTime(r.ms)} · ${r.newBest ? t.finishNew : t.finishBest(formatTime(progress.best[key] ?? r.ms))}`;
  const gold = el("finish-gold");
  gold.hidden = !bracteate;
  gold.textContent = r.gold ? t.goldFound : t.goldMissed;
  const coins = el("finish-coins");
  coins.hidden = r.total === 0;
  coins.textContent = t.finishSkilling(r.found, r.total);
  const clean = el("finish-clean");
  clean.hidden = !r.clean && !r.pole;
  clean.textContent = [r.clean ? t.finishClean : "", r.pole ? (touch ? t.finishPoleTouch : t.finishPole) : ""].filter(Boolean).join(" ");
  // The last line counts honestly: the runes he has, on the last level built of each line; with the
  // tenth, the name, plainly, in both languages; and when Nabolaget opens line 2, that it has.
  const more = el("finish-more");
  const of = (ids: string[]) => ids.filter((id) => progress.cleared.includes(id)).length;
  const lastOfTwo = BUILT.filter((l) => l.line === 2).at(-1)?.id;
  more.hidden = !r.home && !r.opened && def.id !== "nabolaget" && !def.cardLine;
  more.classList.toggle("home", r.home);
  more.textContent = "";
  if (r.home) {
    // What he has done, what is open now, and that somebody is missing (order 159, ADR 0164). His time and what he found stand on the map.
    for (const id of ["finish-line", "finish-gold", "finish-coins", "finish-clean"]) el(id).hidden = true;
    const [plain, missing] = over() ? [HOME_AGAIN[lang][0]] : STORY[lang].endOne.split(/(?<=\.) /);
    for (const line of [t.homeLine, [plain, r.opened ? t.lineTwoOpened : ""].join(" ").trim()]) more.appendChild(document.createElement("span")).textContent = line;
    if (missing) more.appendChild(document.createElement("b")).textContent = missing;
  } else if (r.opened) more.textContent = t.lineTwoOpened;
  else if (def.id === "nabolaget") more.textContent = t.runesLeft(of(LINE_1));
  else more.textContent = def.cardLine?.[lang](of(LINE_2), ORDER.length - progress.bracteates.length) ?? "";
  // The story's end (order 27): line 1 is lifted with the tenth rune, all of Oslo with the last of line 2.
  const end = def.id === lastOfTwo && of(LINE_2) === LINE_2.length ? (over() ? HOME_AGAIN[lang][1] : STORY[lang].endTwo) : "";
  if (end) {
    more.hidden = false;
    more.appendChild(document.createElement("span")).textContent = ` ${end}`;
  }
  return { say: `${def.name}. ${formatTime(r.ms)}. ${r.newBest ? t.finishNew : ""} ${toMap}.`, lifted: !!end || r.home };
}
