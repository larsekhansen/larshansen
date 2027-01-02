import "@larshansen/pixelkit/chrome.css";
import "./styles.css";
import { WINDOW, aim, follow, steady } from "@larshansen/pixelkit/camera";
import { carrierDrawn, rideShown, type CarrierDef } from "@larshansen/pixelkit/carrier";
import { HOIST_STEPS, POLE, drawCheckpoint } from "@larshansen/pixelkit/checkpoint";
import { wireMute } from "@larshansen/pixelkit/chrome";
import { CLASSIC, PLAYER, TILE } from "@larshansen/pixelkit/config";
import { buildDoors, doorAt, readAppLinks, type Door, type DoorSpot } from "@larshansen/pixelkit/doors";
import type { Harness } from "@larshansen/pixelkit/harness";
import { browserLang, soundWords } from "@larshansen/pixelkit/i18n";
import { createInput } from "@larshansen/pixelkit/input";
import { R, ctx, target, view } from "@larshansen/pixelkit/paint";
import { DUST, ENEMY, FOOD, METAL, PALETTE, ROLES, WHITE } from "@larshansen/pixelkit/palette";
import type { Look } from "@larshansen/pixelkit/person";
import { placeBody, type Body, type Intent } from "@larshansen/pixelkit/physics";
import { drawBoards } from "@larshansen/pixelkit/props";
import {
  afterStep,
  arrived,
  beginLayers,
  blend,
  byId,
  createLoop,
  doorLeftBy,
  dropParam,
  followReducedMotion,
  intentFrom,
  isTouch,
  launch,
  onKey,
  plainKey,
  openPage,
  pageFollows,
  putWords,
  rememberDoor,
  reopen,
  sceneOverlay,
  sceneState,
  skyControl,
  startThrough,
  stepEnd,
  stepStart,
  stepThrough,
  wirePointer,
  wireSkyKey
} from "@larshansen/pixelkit/scene";
import { readMuted, saveMuted } from "@larshansen/pixelkit/mute";
import type { Sfx } from "@larshansen/pixelkit/sfx";
import { makesEntry, wayOut } from "./game/wayout";
import { drawSparks } from "@larshansen/pixelkit/sparks";
import { timedPhase } from "@larshansen/pixelkit/timed";
import { boardWidth, doorBoard, drawOverlay, fontPx, platedRect, sx, sy, unit, wrapLines, type Board } from "@larshansen/pixelkit/text";
import { footOf } from "@larshansen/pixelkit/tilemap";
import type { Maze, MazeHost } from "@larshansen/maze/scene";
import { strings } from "./game/i18n";
import { answers, arriveAfterClear, cardGoes, cardKey, cardTap, type CardKind } from "./game/card";
import { ARRIVE_STEPS, DOOR_FADE_IN, DOOR_WALK, FLIGHT_BEAT, FLIGHT_STEPS, ON, PRESSES } from "./game/locks";
import { createHalt, wirePause } from "./game/pause";
import { HELP_HEARTS, LIVES, againAtBoss, benchAt, fullHearts, goesOnFrom, elapsedMs, formatTime, his, leftToRight, newPlay, runeFree, stepPlay, type Events, type Play, type PlayIntent } from "./game/play";
import type { Rect } from "./game/frame";
import type { Pad } from "./render/pad";
import type { Light, PressKind } from "./render/light";
import { PROGRESS_KEY, allRunes, clearLevel, findBracteate, fresh, furthestOpen, hasPole, hasProgress, hasShield, isOpen, readProgress, timeKey, writeProgress, type Progress } from "./game/progress";
import { RUNE_CHARS } from "./game/runes";
import { BUILT, ENCORE_STOP, LINE, LINE_1, LINE_2, ORDER, loadLevel, loadedLevel } from "./levels/index";
import { BARE, ahead, kartDef, lineTwoOpen, type KartArt } from "./levels/kart";
import { MARKS, type LevelDef, type View } from "./levels/types";
import { drawBracteate, drawBracteateOutline, drawRune, drawSheep, drawTick } from "./render/actors";
import { LOOKS, drawBench, drawCheese, drawEnemy, drawShot, drawSkilling } from "./render/pickups";
import { THROWN, freshRings, outlined } from "./render/sprite";
import { hazardEdge, shiver, standing } from "./render/stand";
import { bannerAlpha } from "./render/banner";
import type { Feel } from "./render/feel";
import type { CardResult } from "./render/finish";
import type { Enemy, Shot } from "./game/enemies";
import { TEXTURED, drawTiles, drawWater } from "./render/tiles";
import { airOf, backHazeOf, farAirOf, hazeOf } from "./render/haze";
import { farDown, farPass } from "./render/farpass";
import { MIN_WIDTH, quality } from "./view";

// Vikingfjorden: a T-bane line through Oslo with a level at each stop. The page shows one scene at
// a time, the line map (#kart) or a level (#langkaia ...), and the maze in the burial mound
// (#jernhaugen) as before. The rules of a level are in game/play.ts, the levels in levels/.

const $ = byId;
// Six depths: hills, the far water, a near layer, the mid-ground (order 81), the ground he walks on, and the near band in front of
// it (order 81, `alive/band.ts`, at its `BAND_SPEED`). On an upright phone the view stays at least `MIN_WIDTH` (216) art pixels wide, or a level's own (`layout`)
// (ADR 0019, amended by 0066): he and a thrower at its reach both fit in it, and the camera keeps what can reach him in view.
const { stage, pad, help, announce, enterButton, kit } = openPage([0.12, 0.2, 0.4, 0.6, 0.8, 1, 1.5], { minWidth: MIN_WIDTH });
const header = document.querySelector<HTMLElement>(".bar")!;

// Storage can be refused in private windows; nothing here may depend on it.
const store = {
  get(key: string): string | null {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key: string, value: string) {
    try {
      localStorage.setItem(key, value);
    } catch {
      // the value lasts for this visit only
    }
  }
};

// Language: Norwegian for Norwegian browsers, English for everyone else; or as the settings card chose (order 112, ADR 0094,
// `game/settings.ts`: anything but "nb" or "en" is the browser's). Read before anything is worded, so every word follows it.
const chose = store.get("viking.lang");
const lang = chose == "nb" || chose == "en" ? chose : browserLang();
const t = strings(lang);
putWords(lang, t, pad);

const params = new URLSearchParams(location.search);
const debug = params.has("debug");
/**
 * The body he plays (order 71, ADR 0059): the snappy one, unless the classic one is chosen on the map's control or by the address
 * (`?feel=classic`, `?feel=snappy`), and remembered. The snappy body comes with feel's file, which every first scene waits for;
 * without it he plays the classic one. On the map a choice takes hold at once; in a level, from the next one started.
 */
const FEEL_KEY = "viking.feel";
const feelAsked = params.get("feel");
if (feelAsked) store.set(FEEL_KEY, feelAsked);
let classic = (feelAsked ?? store.get(FEEL_KEY)) === "classic";
const body = () => (feelFile && !classic ? feelFile.snappyFor(params) : CLASSIC);
/**
 * Help (order 106, ADR 0088): five hearts, and a Game over away from a boss goes on from the last flag or bench. Off unless chosen on the
 * map's control or on a Game over's card, and remembered (`?debug&help`: on for this page alone). A level plays it as it was when it began.
 */
const HELP_KEY = "viking.help";
let helped = (debug && params.has("help")) || store.get(HELP_KEY) == "1";
/** Where a level's best time is kept for the body chosen now and help (in a level, as he plays it: they change on the map alone). */
const bestOf = (id: string) => progress.best[timeKey(id, body().name, helped)];
/** `?debug`'s own code (errors on the help line, pretended progress, `window.__game`), fetched only under `?debug`. */
const debugging = debug ? import("./debug") : null;
void debugging?.then((d) => d.showErrors(help));
// A stepped page is photographed once its files are in; the level it names is fetched alongside the
// debug code, not after it, so both are here in one round.
if (debug) {
  const named = params.get("level") ?? location.hash.slice(1);
  if (named) void loadLevel(named).catch(() => undefined);
}
/**
 * `?debug&steps=N`: stepped at load and drawn once, with the clock frozen (see the kit's harness). The harness comes with `?debug`'s
 * code (order 42: out of the first script), read before the first scene opens.
 */
let harness: Harness | null = null;
/** The moment the line map is shown at where `?debug&date=` names one (`askedDay` in `debug.ts`, order 127). */
let asked: (() => Date) | null = null;
const now = (map = false) => (map && asked?.()) || (harness?.now ?? new Date());

/** Progress pretended under `?debug&cleared=...` (set at start, once the debug code is here): never stored. */
let pretend: Progress | null = null;
let progress: Progress = readProgress(store.get(PROGRESS_KEY));
function saveProgress(p: Progress) {
  progress = p;
  if (!pretend) store.set(PROGRESS_KEY, writeProgress(p));
}

const links = readAppLinks();
const input = createInput({ forgetPad: true });
/**
 * The kit's synth comes with `feel`'s file (order 33, for the first script's budget), which the first scene waits for; until it has
 * come, and if it never comes, the page is silent. The sound switch is the site's shared one, read and kept here meanwhile.
 */
let synth: Sfx | null = null;
let quiet = readMuted(false);
const sfx: Sfx = {
  play: (name, n) => synth?.play(name, n),
  voice: (parts, vary) => synth?.voice(parts, vary),
  get muted() {
    return synth ? synth.muted : quiet;
  },
  toggleMute: () => (synth ? synth.toggleMute() : (saveMuted((quiet = !quiet)), quiet)),
  hold: (on) => synth?.hold?.(on),
  get bus() {
    return synth?.bus;
  }
};
/** The score (order 79, ADR 0062): the music and the places' beds, in a file of their own fetched as the page starts; asked once a frame. */
let scored: typeof import("./game/score/heard").heard | null = null;
void import("./game/score/heard").then((m) => void ((scored = m.heard), (soundNamed = m.choice(sfx, finishSound, muteButton, lang)), woken()), fell);
wireMute($<HTMLButtonElement>("mute"), sfx, soundWords(lang));
followReducedMotion();
// `?debug&reduced`: reduced motion, for looking at it in a browser that cannot be asked for it.
if (debug && params.has("reduced")) view.reduced = true;
/**
 * A level's file, fetched; `?debug&fetch=hang` (or `fail`) holds it back for ever (or fails it), to look at the board and the card
 * (`heldBack` in `debug.ts` since order 106, for the first script's room).
 */
const fetchLevel = (id: string): Promise<LevelDef> => {
  if (debugging && params.has("fetch")) return debugging.then((d) => d.heldBack(params.get("fetch")));
  // Order 90: a file that comes while the page rests is drawn at once (each file below the same).
  return loadLevel(id).then((l) => (woken(), l));
};
/** A touch screen (or `?debug&touch`, to look at one without it): the pad over the picture, the bar as small as a level needs. */
const touch = isTouch() || (debug && params.has("touch"));
/** The double jump is the raven's feather, from the maze; `?feather` gives it for checking. Read again on coming out of the mound. */
const abilities = { doubleJump: false, gold: false, pole: false, shield: false };
function readFeather() {
  abilities.doubleJump = store.get("viking.feather") === "1" || params.has("feather") || abilities.doubleJump;
  abilities.gold = store.get("viking.featherGold") === "1" || abilities.gold;
  abilities.pole = hasPole(progress) || params.has("pole");
  abilities.shield = hasShield(progress) || params.has("shield");
}
/**
 * The shield's rules and drawing (`game/shield.ts`), fetched on their own when he has the shield or
 * goes to Bygdøy or beyond, where it is given and then always his (ADR 0024).
 */
let shieldKit: typeof import("./game/shield") | null = null;
/**
 * Walking to a clicked spot, carefully in a level (order 22): fetched as the page settles (order 90: with the kit's walk to a click,
 * out of the first script), or with the first click if that comes first; until then no goal is made, and none is followed.
 */
let careful: typeof import("./game/careful") | null = null;
const unled = <D>(_s: unknown, _b: unknown, intent: Intent): { intent: Intent; enter: D | null } => ({ intent, enter: null });
const walking = () => (careful ? Promise.resolve(careful) : import("./game/careful").then((m) => (careful = m)));
let shieldLoading: Promise<void> | null = null;
const loadShield = () =>
  (shieldLoading ??= import("./game/shield").then(
    (m) => void ((shieldKit = m), woken()),
    (e) => {
      shieldLoading = null;
      throw e;
    }
  ));
/** His words as the shield is given: they name the pad's button or the key, by the last thing he played with (order 98, #343: the screen's before). */
const shieldWords = () => (shieldKit ? shieldKit.SHIELD_WORDS[lang][fingers() ? "givenTouch" : "given"] : []);
/** The levels from Bygdøy on, where the shield is given (Bygdøy) or always his (after it). */
const shieldFrom = () => ORDER.indexOf("bygdoy");
const wantsShield = (id: string) => abilities.shield || (id !== "kart" && ORDER.indexOf(id) >= shieldFrom());
// A stepped page is photographed once its files are in: the shield's comes alongside the level's.
if (debug && wantsShield(params.get("level") ?? location.hash.slice(1))) void loadShield().catch(fell);
readFeather();
/** The gold helmet: all ten runes, now or in the old game (`viking.crowned`, kept by those who earned it). */
const CROWNED = "viking.crowned";
const crowned = () => store.get(CROWNED) === "1" || allRunes(progress, LINE_1);
/**
 * Lives and the purse of skilling go with him from level to level for this visit; a new visit starts
 * with three lives. What a level has given already in this visit is remembered, so restarting it is
 * no way to farm lives: its brown cheese once, each of its skilling (and each enemy beaten) once.
 */
const session = { lives: debug && params.has("lives") ? Math.max(1, Number(params.get("lives")) || LIVES) : LIVES, purse: 0, cheese: new Set<string>(), paid: new Map<string, number[]>() };

// ---------------------------------------------------------------------------------------------
// The scene: the line map or a level, its rules, doors and boards.

interface Scene {
  def: LevelDef;
  play: Play;
  doors: Door[];
  boards: Board[];
  signs: { x: number; bottom: number; i: number }[];
  map: boolean;
  skies: ReturnType<typeof skyControl>;
}

const LAST_DOOR = "lh:lastVikingDoor";
const state = { ...sceneState<Door>({ name: "", landmark: null, from: 0 }, lang), ...extraState() };
function extraState() {
  return {
    nearSign: null as string | null,
    bubble: null as { text: string; until: number; door: Door } | null,
    /** The moment the maze's feather floats down onto him. */
    feather: null as { since: number; gold: boolean } | null,
    /** Stepping out of a door with the helmet off (`?from=oslo`): it drops onto him, the cape unrolls. */
    arrive: null as { t: number; off: number | null; door: Door | null } | null,
    /** The rune flying from where he touched it to its slot in the header. */
    flight: null as { from: { x: number; y: number }; since: number } | null,
    finished: false,
    /** Steps the dotted arc has been shown while he sits in a cannon. */
    lastEvents: null as Events | null,
    /** The card shown: a level cleared, the game over, or a level's file that would not come. */
    card: null as CardKind | null,
    /** The step the card came. */
    cardAt: 0,
    /** The card after a rune says a line is complete (order 80, the score's ending): line 1, 2, or 0. */
    ending: 0,
    /** Bracteates found for the first time on this page (order 120: the score's gold stinger). */
    gold: 0,
    /** What a boss says, shown over it in a bubble for a while: the troll's and the plough's lines, and the hint after a round with no hit. */
    bossLine: null as { lines: string[]; until: number; key?: string; since?: number } | null,
    /** The moment he is given the shield: his own words over him for a while. */
    gift: null as { since: number } | null,
    /** Until this step the help line stays up, though he moves: it has just changed (the shield, the sledge, the pole). */
    helpUntil: 0
  };
}
const before = { x: 0, y: 0 };
let shown!: Body;
let scene!: Scene;

const frozen = () => !!state.arrive && state.arrive.t < ARRIVE_STEPS;
const STILL = { left: false, right: false, jumpHeld: false, jumpPressed: false };
const FEATHER_FALL = 100;
/** The raven's feather's size (`@larshansen/maze/feather`, which goes with the maze: order 33), for where it falls onto him. */
const [FEATHER_W, FEATHER_H] = [5, 9];
const FEATHER_SHOWN = 340;

function doorSpots(def: LevelDef, play: Play): DoorSpot[] {
  return def.doors.flatMap((d) => {
    const tile = play.map.find(d.tile)[0];
    return tile ? [{ id: d.id, kind: d.id, sign: d.sign, href: d.href || undefined, x: tile.c * TILE, bottom: (tile.r + 1) * TILE }] : [];
  });
}

/** Boards: over each door, on each sign post; on the map, under each station, with its best time. */
function layoutBoards(s: Scene): Board[] {
  const boards: Board[] = [];
  const stations: Board[] = [];
  // A time with help is marked so (order 106, ADR 0088): with help on, every time shown is one.
  const mark = helped ? kartWords?.helped ?? "" : "";
  for (const d of s.doors) {
    if (s.map && (ORDER.includes(d.id) || d.id === ENCORE_STOP.id)) {
      const best = bestOf(d.id);
      const text = best !== undefined ? `${d.sign} ${formatTime(best)}${mark}` : d.sign;
      stations.push({ text, cx: d.x + d.w / 2, y: d.bottom + 10, w: boardWidth(text) });
    } else boards.push(doorBoard(d, 13));
  }
  // On the map, under the end of a line all cleared: its best times added up.
  const lines: Board[] = [];
  if (s.map)
    [LINE_1, LINE_2].forEach((ids, n) => {
      const end = s.doors.find((d) => d.id === ids[ids.length - 1]);
      if (!end || ids.some((id) => bestOf(id) === undefined)) return;
      const text = kartWords?.lineTime(n + 1, formatTime(ids.reduce((a, id) => a + bestOf(id), 0)) + mark) ?? "";
      lines.push({ text, cx: end.x + end.w / 2, y: end.bottom + 26, w: boardWidth(text) });
    });
  // In the game's own letters a board may be taller than ten art pixels (order 91, `boardRowsOf`): over a door and on a post it grows
  // up from its foot, under a station down from its top.
  const tall = feelFile?.lettered() ? feelFile.boardRowsOf(feelFile.cellNow(), view.k) : 10;
  if (tall !== 10) for (const b of [...boards, ...stations, ...lines]) b.h = tall;
  for (const b of boards) b.y -= tall - 10;
  // The map's look lays the stations' boards in rows so none meets another (order 41, `stationBoards`), and every board clear of a notch where the line starts (order 42).
  boards.push(...(stationBoards?.(stations, lines, boards, undefined, tall) ?? [...stations, ...lines]));
  s.signs.forEach((sg) => {
    const label = s.def.signs[sg.i]?.label[lang] ?? "";
    boards.push({ text: label, cx: sg.x, y: sg.bottom - 30 - (tall - 10), w: boardWidth(label), post: sg.bottom, ...(tall !== 10 && { h: tall }) });
  });
  return boards;
}

/** Puts him standing with his feet at (x, bottom) in this scene. */
function place(x: number, bottom: number, announceIt = true) {
  placeBody(scene.play.body, x, bottom);
  scene.play.lastGround = { x, bottom };
  arrived(state, scene.play.body, before, state.district, lang, announceIt);
  Object.assign(shown, scene.play.body);
}

const standAt = (d: Door) => place(d.x + d.w / 2, d.bottom);

/**
 * How the line map looks (`levels/kartArt.ts`), fetched on its own: every visitor comes to the map
 * soon, so it is asked for as the page starts. Until it is here (or if it never comes) the map is bare.
 */
let kartArt: KartArt | null = null;
/** How the map's look lays the boards under its stations (order 41). */
let stationBoards: (typeof import("./levels/kartArt"))["stationBoards"] | null = null;
/** The map's words, which come with its look. */
let kartWords: (typeof import("./levels/kartArt").KART_WORDS)["en"] | null = null;
let kartLoading: Promise<void> | null = null;
const loadKart = () =>
  (kartLoading ??= import("./levels/kartArt").then(
    (m) => {
      kartArt = m.kartArt;
      kartWords = m.KART_WORDS[lang];
      stationBoards = m.stationBoards;
      m.feelControl(kartWords, classic, flipFeel, helped, flipHelp);
      woken();
    },
    (e) => {
      kartLoading = null;
      throw e;
    }
  ));
void loadKart().catch(fell);
const theMap = () => kartDef(progress, kartArt ?? BARE);

/** Opens the line map or a level. `at`: a door to stand at on arrival (on the map, a station or the mound). */
function openScene(id: string, at?: string) {
  const def = id === "kart" ? theMap() : loadedLevel(id) ?? theMap();
  readFeather();
  // Past Holmenkollen he has the ski pole whatever the progress says: the levels there are only open to those who cleared it.
  const pole = abilities.pole || ORDER.indexOf(def.id) > ORDER.indexOf("holmenkollen");
  // After a Game over (lives at nought) any way back into a level starts with three lives: the card's
  // buttons, R, the pause card's Start again (the header's restart until order 85), Back, a header link.
  if (session.lives <= 0) session.lives = LIVES;
  // From the level after Bygdøy on he always has the shield, as the pole from Akerselva on.
  const shield = abilities.shield || ORDER.indexOf(def.id) > shieldFrom();
  const play = newPlay(def, { feather: abilities.doubleJump, pole, lives: session.lives, purse: session.purse, cheeseTaken: session.cheese.has(def.id), paid: session.paid.get(def.id), shield: shieldKit?.SHIELD_RULES, hasShield: shield, feel: body(), help: helped });
  // Where he was (order 111, ADR 0093): a run kept through a reload put back on the page's first level, or the kept run dropped. With
  // it (feel's file's since order 111, for the first script's room) `?debug&hearts=1&lives=1`: a level started with fewer, to look at
  // a hit, a lost life or the game over.
  feel?.back(play, pause, session);
  const doors = buildDoors(doorSpots(def, play), links);
  const signs = leftToRight(play.map.find(MARKS.sign)).map((tile, i) => ({ ...footOf(tile), i }));
  const skies = skyControl(params.get("sky") ?? def.sky, () => now(def.id === "kart"));
  scene = { def, play, doors, boards: [], signs, map: def.id === "kart", skies };
  Object.assign(state, sceneState<Door>({ name: def.name, landmark: def.landmark, from: 0 }, lang), extraState());
  // Through a door (order 92): the place comes up out of the dark as it does after the mound, his keys his own from the first.
  if (throughDoor && !view.reduced) state.fade = 1;
  throughDoor = false;
  if (scene.map) state.banner = { title: def.name, sub: (lineTwoOpen(progress) ? kartWords?.lineSubBoth : kartWords?.lineSub) ?? "", since: 0 };
  shown = { ...play.body };
  before.x = play.body.x;
  before.y = play.body.y;
  const door = at ? doors.find((d) => d.id === at) : undefined;
  if (door) standAt(door);
  document.body.classList.toggle("on-map", scene.map);
  document.body.classList.remove("cleared");
  finishEl.hidden = true;
  // A level opened over a pause or a broken step (the pause's Start again, Back): the stop is lifted with the card (order 78).
  if (halting.lift()) sfx.hold?.(false);
  dashButton.hidden = !pole || scene.map;
  showShieldButton(!!play.shield?.has && !scene.map);
  // On a touch screen the help line is only ever a note of what just changed (order 21): never the keys. Since order 97 it follows the
  // last thing played with (`device`), not the screen.
  if (device === "touch") help.hidden = true;
  if (scene.map) {
    if (device !== "touch") help.textContent = padWords?.help ?? t.help;
  } else keysLine(play);
  feel?.reset(play);
  // The story (order 27): a line under the place's name where it has one, and the opening card the first time on the map.
  const line = feel?.arrival(def.id, lang, !progress.cleared.length);
  if (line && state.banner) state.banner.sub = line;
  if (scene.map) story = feel?.opening(lang, stage);
  // On the map after a level cleared for the first time: its stone and the station it opened answer.
  if (scene.map && firstClear) {
    const i = ORDER.indexOf(firstClear);
    feel?.arrive(i, ORDER[i + 1] && isOpen(progress, ORDER, i + 1) ? i + 1 : null, firstClear === "nabolaget");
  }
  firstClear = null;
  layout();
  hud();
  // On the map, the open levels' code is fetched while he walks, so going in is quick; with every rune, the encore's when the page is idle.
  if (scene.map) {
    const next = ahead(progress);
    for (const id of next.now) {
      void loadLevel(id).catch(() => undefined);
      if (wantsShield(id)) void loadShield().catch(() => undefined);
    }
    for (const id of next.idle) idle(() => void loadLevel(id).catch(() => undefined));
  }
}
/** When the page has nothing else to do (or soon, where the browser cannot say). */
const idle = (f: () => void) => ("requestIdleCallback" in window ? requestIdleCallback(f) : setTimeout(f, 300));

// ---------------------------------------------------------------------------------------------
// Where he is: the address says which scene, so Back and Forward move between them.

const ROUTES = ["kart", ...BUILT.map((l) => l.id), ENCORE_STOP.id];
const MAZE_HASH = "#jernhaugen";
/** The station or stop to stand at the next time the map opens. */
let arriveAt: string | null = null;
let mode: "scene" | "maze" = "scene";
let maze: Maze | null = null;
let loading = false;
/** A level whose file is being fetched: the scene holds dark under a board until it is here. */
let fetching: string | null = null;
const loadingEl = $<HTMLElement>("loading");
/** While a level's file is on its way: a board with its name; null takes it down. */
function showFetching(id: string | null) {
  fetching = id;
  const name = id ? nameOf(id) : "";
  loadingEl.hidden = !id;
  if (id) {
    loadingEl.textContent = t.loading(name);
    say(t.loading(name));
  }
}
/** A station's name, or the map's. */
const nameOf = (id: string) => (id === "kart" ? "T-banen" : [...LINE, ENCORE_STOP].find((l) => l.id === id)?.name ?? id);
/**
 * What a scene needs fetched before it can open, or null when all of it is here: the map's look; a
 * level's file.
 */
function needed(id: string): Promise<unknown> | null {
  // What answers events comes with the first scene; a scene opens without it if it does not come.
  const waits: Promise<unknown>[] = feel ? [] : [loadFeel().catch(() => undefined)];
  // On a touch screen the pad comes with it too.
  if (touch && !padKit) waits.push(loadPad().catch(() => undefined));
  if (id === "kart") {
    if (!kartArt) waits.push(loadKart());
  } else {
    if (!loadedLevel(id)) waits.push(fetchLevel(id));
    if (wantsShield(id) && !shieldKit) waits.push(loadShield());
  }
  return waits.length ? Promise.all(waits) : null;
}
/** True when going back in history leaves the mound: false when the page was opened inside it, or went in while it loaded. */
let canGoBack = false;
/** What the way in said of the history, for the address's change it makes (order 37): whether that made an entry there. */
let entering: boolean | null = null;

/** A level may be played once the one before it is cleared (and any, for checking under ?debug); the encore once every rune is held (order 29). */
const levelOpen = (id: string) => debug || (id === ENCORE_STOP.id ? allRunes(progress, ORDER) : isOpen(progress, ORDER, ORDER.indexOf(id)));

/** The scene for the address, and the station to stand at on the map. */
function sync() {
  const id = location.hash.slice(1);
  if (`#${id}` === MAZE_HASH) {
    if (mode === "scene" && !loading) void enterMaze();
    return;
  }
  if (mode === "maze" || loading) {
    if (mode === "maze") leaveMazeNow();
    else loading = false;
  }
  const want = ROUTES.includes(id) && (id === "kart" || levelOpen(id)) ? id : "kart";
  if (fetching && fetching !== want) showFetching(null);
  if (scene && scene.def.id === want && !arriveAt) return;
  const need = needed(want);
  if (need) {
    // The level's code comes first: the scene goes dark under a board while it does, and opens when
    // it is here, unless he has gone somewhere else meanwhile. Failing, a card says so, with a retry.
    if (scene) {
      state.mode = "away";
      state.modeSteps = 0;
      state.fade = 1;
    }
    showFetching(want);
    need.then(
      () => {
        if (fetching !== want) return;
        showFetching(null);
        if (location.hash === `#${want}`) sync();
      },
      () => {
        if (fetching !== want) return;
        showFetching(null);
        showLoadFailed(want);
      }
    );
    return;
  }
  const at = arriveAt ?? undefined;
  arriveAt = null;
  openScene(want, want === "kart" ? at : undefined);
  if (`#${want}` !== location.hash) history.replaceState(null, "", location.pathname + location.search + `#${want}`);
}
window.addEventListener("hashchange", () => {
  if (location.hash === MAZE_HASH && mode === "scene" && !loading) canGoBack = entering ?? true;
  entering = null;
  sync();
});

/** Goes to a scene through the address, so Back returns. */
function go(id: string, at?: string) {
  arriveAt = at ?? null;
  if (location.hash === `#${id}`) sync();
  else location.hash = `#${id}`;
}

// ---------------------------------------------------------------------------------------------
// The second scene: Jernhaugen, the maze in the burial mound, as before. Its code loads the first
// time he goes in, and with it what opens it over the page and takes it away (`mound.ts`, order 98).

/** The feather the maze reported, for the moment at the mound's stop once the map is back. */
let featherPending: "plain" | "gold" | null = null;
/** The level he went into the mound from (Nordmarka's door to Jernhaugen), to come back out into, as he left it. */
let moundFrom: Scene | null = null;
/** The mound's own file (`mound.ts`): its bar, the help line it borrows, the page's look while it is open. */
let mound: typeof import("./mound") | null = null;

/** The mound's code: its glue, and the maze's scene, words and rules (asked for as he starts to walk into it, order 92, and again as he is through). */
const mazeFiles = () => Promise.all([import("./mound"), Promise.all([import("@larshansen/maze/scene"), import("@larshansen/maze/i18n"), import("@larshansen/maze/rules")])]);

async function enterMaze() {
  if (mode === "maze" || loading) return;
  loading = true;
  // The scene goes dark and waits, however long the maze takes to arrive.
  state.mode = "away";
  state.fade = 1;
  state.alpha = 0;
  // The mound is silent (ADR 0007): the score's music and bed go down now, not at the next frame (there may be none before it opens).
  scored?.(sfx, scene, state);
  try {
    const [m, files] = await mazeFiles();
    mound = m;
    const host: MazeHost = {
      stage: kit,
      input,
      sfx,
      lang,
      el: stage,
      say,
      touch,
      // The card after a level says the raven's line (order 146): the raven does not say the same beside it.
      cardSpeaks: true,
      topInset: () => (header.getBoundingClientRect().height * view.dpr) / view.k,
      // Only a feather newly won (or newly gold) gets the moment; a level cleared again does not.
      onLeave: (r) => leaveMaze(r.feather ?? null)
    };
    const opened = await m.open({ host, params, debug, going: () => loading && location.hash === MAZE_HASH }, files);
    maze = opened.maze;
    mode = "maze";
    loading = false;
    layout();
    // A stepped page has no frames to come: the mound is stepped as asked and drawn once as it opens.
    // Stepped as asked, and drawn once; `&out` comes back out (order 36): `?debug`'s own code.
    if (harness && opened.aids && debugging) await (await debugging).mazeStepped(opened.aids, maze, opened.steer, params, { input, stage, help, step: stepOnce, still, hud: m.hud, inMaze: () => mode === "maze" });
  } catch {
    // The maze did not load (or he left first): back to the map, standing at the mound, or to the level he came from.
    loading = false;
    if (moundFrom) {
      const back = moundFrom;
      moundFrom = null;
      if (location.hash === MAZE_HASH) history.replaceState(null, "", location.pathname + location.search + `#${back.def.id}`);
      resumeScene(back);
      return;
    }
    arriveAt = "maze";
    if (location.hash === MAZE_HASH) history.replaceState(null, "", location.pathname + location.search + "#kart");
    sync();
  }
}

/** Back out of the mound into the level he went in from, as he left it: the clock, the flags, the skilling all where they were. */
function resumeScene(s: Scene) {
  scene = s;
  s.play.feather = abilities.doubleJump;
  s.play.pole = s.play.pole || abilities.pole;
  Object.assign(state, sceneState<Door>({ name: s.def.name, landmark: s.def.landmark, from: 0 }, lang), extraState());
  shown = { ...s.play.body };
  const door = s.doors.find((d) => d.id === "maze");
  if (door) {
    door.open = false;
    standAt(door);
  }
  before.x = s.play.body.x;
  before.y = s.play.body.y;
  s.play.body.facing = 1;
  document.body.classList.remove("on-map");
  finishEl.hidden = true;
  dashButton.hidden = !s.play.pole;
  showShieldButton(!!s.play.shield?.has);
  keysLine(s.play);
  layout();
  hud();
}

/** Out of the mound: the page is the map again, with him at the mound's stop. */
function leaveMazeNow() {
  mound?.close();
  maze = null;
  mode = "scene";
  loading = false;
  if (touch) pad.hidden = !padKit;
  readFeather();
  const back = moundFrom;
  moundFrom = null;
  if (back) resumeScene(back);
  else openScene("kart", "maze");
  reopen(state, scene.doors, input);
  feelFile?.keeper.take();
  if (featherPending) {
    state.feather = { since: state.steps, gold: featherPending === "gold" };
    featherPending = null;
  }
  state.fade = 1; // fades back in
}

/** Called by the maze when he walks out: with the feather it reports newly won, if any. */
function leaveMaze(feather: "plain" | "gold" | null) {
  if (feather) {
    abilities.doubleJump = true;
    if (feather === "gold") abilities.gold = true;
    featherPending = feather;
  }
  // Back, whose hashchange takes him out; or, where the way in made no entry or Back does not answer, out to the line map
  // (or the level whose door he took) at once (order 37: walked in while the page loaded, Back had nowhere to go).
  wayOut({
    canGoBack: canGoBack && location.hash === MAZE_HASH,
    inMaze: () => mode === "maze" && location.hash === MAZE_HASH,
    back: () => history.back(),
    out: () => {
      history.replaceState(null, "", location.pathname + location.search + (moundFrom ? `#${moundFrom.def.id}` : "#kart"));
      leaveMazeNow();
    },
    wait: (ms, then) => void setTimeout(then, ms)
  });
}


// ---------------------------------------------------------------------------------------------
// The header: ten rune slots, the clock, the gold, the pause and the sound; and the card at a level's end.

const runeSlots = [...document.querySelectorAll<HTMLElement>(".runes li")];
const runesEl = $<HTMLElement>("runes");
/** Line 2's six, VIKING: shown once line 2 is open. */
const runesTwoEl = $<HTMLElement>("runes2");
const clockEl = $<HTMLElement>("clock");
const bestEl = $<HTMLElement>("best");
const goldEl = $<HTMLElement>("goldcount");
const goldN = $<HTMLElement>("goldn");
const heartsEl = $<HTMLElement>("hearts");
const livesEl = $<HTMLElement>("lives");
const coinsEl = $<HTMLElement>("coins");
const coinN = $<HTMLElement>("coinn");
const dashButton = pad.querySelector<HTMLButtonElement>('[data-action="dash"]')!;
dashButton.textContent = t.dash;
dashButton.setAttribute("aria-label", t.dash);
/** The shield's button on the touch pad (down, held), beside the dash: shown once he has the shield. */
const shieldButton = pad.querySelector<HTMLButtonElement>('[data-action="down"]')!;
/** Whether the help line and the shield's button are as they are on the sledge, where down ducks. */
let keysRiding: boolean | null = null;
/** What the help line last said in a level. */
let keysSaid = "";
/** What he had when it said it: a note on a touch screen says what changed. */
let keysWere = { pole: false, shield: false, riding: false };
/**
 * The help line in a level, and the shield's button: on the sledge down ducks, and the button says so.
 * When what it says changes (the shield given, the sledge, the pole), it comes back for five seconds.
 */
function keysLine(p: Play) {
  keysRiding = p.riding;
  const sw = shieldKit?.SHIELD_WORDS[lang];
  const shield = !!p.shield?.has && !!sw;
  // A gamepad's words when it was the last thing he played with (order 97, `useDevice`).
  const text = padWords ? (p.riding && sw ? padWords.sledge : padWords.level(p.pole, shield)) : p.riding && sw ? sw.helpSledge : t.helpLevel(p.pole, shield ? sw.help : "");
  const now = { pole: p.pole, shield: !!p.shield?.has, riding: p.riding };
  // Played by touch the help line never names keys: it says only what changed, in the pad's words (order 21).
  const touched = fingers();
  const note = touched && keysSaid && text !== keysSaid ? padMod?.noteFor(lang, keysWere, now) ?? null : null;
  keysWere = now;
  if (keysSaid && text !== keysSaid && (!touched || note)) {
    help.hidden = false;
    state.helpUntil = state.steps + 300;
  }
  keysSaid = text;
  if (!touched) help.textContent = text;
  else if (note) help.textContent = note;
  const word = (p.riding ? sw?.duck : sw?.shield) ?? "";
  shieldButton.textContent = word;
  shieldButton.setAttribute("aria-label", word);
}
/**
 * The last thing he played with (order 97, ADR 0079, #294): the keys, the touch pad or a gamepad, as the light file tells the press a
 * step took (`render/light.ts`, `stepped`). The help line's words follow it, switched as he picks another up: the keys' words, the pad's
 * notes, or a gamepad's (`game/gamepad.ts`, fetched the first time one is used; `padWords` while it is the one), back on the line for
 * five seconds. The pad on the screen and the bar stay the screen's (`touch`).
 */
let device: PressKind = touch ? "touch" : "key";
/**
 * Played last by touch (order 98, #343): the words besides the help line that name a control follow it too (a sign's touch lines, the
 * hint over him at a door, a bench or the shield's lesson, the shield's words as it is given, the card's line for the ski pole).
 */
const fingers = () => device === "touch";
let padWords: (typeof import("./game/gamepad").GAMEPAD_WORDS)["en"] | null = null;
function useDevice(d: PressKind) {
  if (d === device) return;
  device = d;
  padWords = null;
  if (d === "pad") void import("./game/gamepad").then((m) => device === "pad" && ((padWords = m.GAMEPAD_WORDS[lang]), helpAgain()), fell);
  else helpAgain();
}
function helpAgain() {
  keysSaid = "";
  if (scene.map) help.textContent = padWords?.help ?? t.help;
  else keysLine(scene.play);
  help.hidden = device === "touch";
  state.helpUntil = state.steps + 300;
}
/** Shows the shield's button or not; with it the pad's buttons are made smaller, so they all fit. */
function showShieldButton(on: boolean) {
  shieldButton.hidden = !on;
  pad.classList.toggle("armed", on);
}
/**
 * What answers what just happened (`render/feel.ts`, order 19): where it happened, in its role's colour,
 * with a sound; the header's hearts breaking and filling. Fetched as the page starts, with the map's look.
 */
let feel: Feel | null = null;
/** Feel's file itself: the page's drawing after dusk and of the rune's flight (`render/dusk.ts`) and the synth come in it (order 33). */
let feelFile: typeof import("./render/feel") | null = null;
let feelLoading: Promise<void> | null = null;
function loadFeel() {
  return (feelLoading ??= import("./render/feel").then(
    (m) => void ((feelFile = m), (synth ??= m.createSfx(m.SFX_OPTS)), (feel = m.createFeel({ sfx, hearts, lives: livesEl, coins: coinsEl, gold: goldEl })), m.barRunes(runeSlots), typed(m), woken()),
    (e) => {
      feelLoading = null;
      typed(null);
      throw e;
    }
  ));
}
/**
 * The game's own letters (order 91, ADR 0073), put on when feel's file first comes (every first scene waits for it), so no word is drawn
 * in the system font first: with `?type=system`, or if the file did not come the first time, every word is in the system font for the
 * visit. The bar's numbers wait hidden until then (`html.typed`).
 */
const SYSTEM_TYPE = params.get("type") === "system";
let typeSet = false;
function typed(m: typeof import("./render/feel") | null) {
  if (typeSet) return;
  typeSet = true;
  // The page's own words are put in the letters with them (`letterPage` in `render/lettering.ts`).
  m?.letter(SYSTEM_TYPE);
  document.documentElement.classList.add("typed");
}
if (SYSTEM_TYPE) typed(null);
void loadFeel().catch(fell);
/** The touch pad (`render/pad.ts`, order 21): fetched on a touch screen only, with the first scene. */
let padMod: typeof import("./render/pad") | null = null;
let padKit: Pad | null = null;
let padLoading: Promise<void> | null = null;
function loadPad() {
  return (padLoading ??= import("./render/pad").then(
    (m) => {
      padMod = m;
      padKit = m.createPad(pad, input, lang, { header, help });
      pad.hidden = mode === "maze";
      woken();
    },
    (e) => {
      padLoading = null;
      throw e;
    }
  ));
}
if (touch) {
  document.body.classList.add("touch");
  help.hidden = true;
  void loadPad().catch(fell);
}
const pauseButton = $<HTMLButtonElement>("pause");
const finishEl = $<HTMLElement>("finish");
/** A press of the map's control for the body (order 71; the control is the map's look's, `levels/kartArt.ts`): the other body, at once. */
function flipFeel() {
  classic = !classic;
  const f = body();
  store.set(FEEL_KEY, f.name);
  // At once: the control is pressed between two steps, and on the map nothing throws him.
  scene.play.body.feel = his(f);
  scene.boards = layoutBoards(scene);
  return classic;
}
/** A press of the map's control for help (order 106, ADR 0088; the map's look's, as the body's): on or off, at once on the map. */
function flipHelp() {
  store.set(HELP_KEY, (helped = scene.play.help = !helped) ? "1" : "0");
  scene.boards = layoutBoards(scene);
  return helped;
}

const SVG = "http://www.w3.org/2000/svg";
$<HTMLElement>("run").hidden = false;

/** A small picture in pixels for the header: rows of letters, a colour for each letter. */
function pixelSvg(rows: string[], colors: Record<string, string>): SVGSVGElement {
  const svg = document.createElementNS(SVG, "svg");
  svg.setAttribute("viewBox", `0 0 ${rows[0].length} ${rows.length}`);
  svg.setAttribute("aria-hidden", "true");
  rows.forEach((row, y) =>
    [...row].forEach((ch, x) => {
      if (ch === ".") return;
      const r = document.createElementNS(SVG, "rect");
      r.setAttribute("x", String(x));
      r.setAttribute("y", String(y));
      r.setAttribute("width", "1");
      r.setAttribute("height", "1");
      r.setAttribute("fill", colors[ch]);
      svg.appendChild(r);
    })
  );
  return svg;
}
// A waffle heart: crust and dough in a grid, as the waffle iron leaves it, its edge the crust's shade (order 41: a heart lost is
// that edge alone, hollow, where it was the whole heart faint: `.hearts svg.gone` in styles.css).
const WAFFLE_HEART = [".oo.oo.", "odcocdo", "ocdcdco", "odcdcdo", ".ocdco.", "..odo..", "...o..."];
const hearts = Array.from({ length: HELP_HEARTS }, () => heartsEl.appendChild(pixelSvg(WAFFLE_HEART, { c: FOOD.waffleCrust, d: FOOD.waffleDough, o: FOOD.waffleShade })));
// The helmet over the hat, with the pompom on top: one for the lives, with the number beside it.
livesEl.appendChild(pixelSvg(["...w...", "..iii..", ".iiiii.", "iiiiiii", "rrrrrrr", ".s...s."], { w: WHITE, i: PALETTE.ironDark, r: PALETTE.iron, s: PALETTE.ironDark }));
const livesN = livesEl.appendChild(document.createElement("span"));

const shownHud = { clock: "", lit: "", gold: -1, best: "", hearts: -1, lives: -1, coins: "" };
/** The rune slots fill for the levels cleared; the one a rune is flying to waits; the level he is in is ringed. Line 2's group shows once line 2 is open. */
function hud() {
  const here = scene.map ? -1 : scene.def.rune;
  const lit = LINE.map((l) => (progress.cleared.includes(l.id) && !(state.flight && scene.def.id === l.id) ? "1" : "0")).join("") + (lineTwoOpen(progress) ? "+" : "") + here;
  if (lit !== shownHud.lit) {
    shownHud.lit = lit;
    LINE.forEach((l, i) => {
      runeSlots[l.rune]?.classList.toggle("lit", lit[i] === "1");
      runeSlots[l.rune]?.classList.toggle("here", l.rune === here);
    });
    const n = [...lit.slice(0, 10)].filter((c) => c === "1").length;
    const n2 = [...lit.slice(10, 16)].filter((c) => c === "1").length;
    runesEl.setAttribute("aria-label", n === 10 ? t.runesAll : t.runes(n));
    runesEl.classList.toggle("all", n === 10);
    runesTwoEl.hidden = !lit.includes("+");
    runesEl.parentElement!.classList.toggle("sixteen", !runesTwoEl.hidden);
    runesTwoEl.setAttribute("aria-label", t.runesTwo(n2));
    runesTwoEl.classList.toggle("all", n2 === 6);
  }
  if (!scene.map) {
    const clock = formatTime(elapsedMs(scene.play));
    if (clock !== shownHud.clock) clockEl.textContent = shownHud.clock = clock;
    const best = bestOf(scene.def.id);
    const bestText = best !== undefined ? `${t.best} ${formatTime(best)}` : "";
    if (bestText !== shownHud.best) bestEl.textContent = shownHud.best = bestText;
  }
  const p = scene.play;
  // With help five (order 106): the last two shown only then.
  const full = fullHearts(p);
  const heartsShown = scene.map ? full : feel?.heartsShown(p) ?? p.hearts;
  if (heartsShown + full * 8 !== shownHud.hearts) {
    shownHud.hearts = heartsShown + full * 8;
    hearts.forEach((h, i) => (h.classList.toggle("gone", i >= heartsShown), h.classList.toggle("more", i >= full)));
    heartsEl.setAttribute("aria-label", t.hearts(heartsShown, full));
  }
  if (p.lives !== shownHud.lives) {
    shownHud.lives = p.lives;
    livesN.textContent = String(p.lives);
    livesEl.setAttribute("aria-label", t.lives(p.lives));
  }
  const total = p.skilling.length;
  const coins = scene.map || total === 0 ? "" : `${p.found}/${total}`;
  if (coins !== shownHud.coins) {
    shownHud.coins = coins;
    coinsEl.hidden = coins === "";
    coinN.textContent = coins;
    coinsEl.setAttribute("aria-label", t.skilling(p.found, total));
  }
  const gold = progress.bracteates.length;
  if (gold !== shownHud.gold) {
    shownHud.gold = gold;
    goldEl.hidden = gold === 0;
    goldN.textContent = String(gold);
    goldEl.setAttribute("aria-label", t.gold(gold));
  }
}

/** The level again from its start, the clock at zero. Lives stay as they are. On the card after a Game over in a boss's fight: on again from the bench before it. */
function restartLevel() {
  if (scene.map || state.card === "clear") return;
  if (state.card === "over" && goesOnFrom(scene.play)) return tryAgainAtBoss();
  openScene(scene.def.id);
}

/** After a Game over in a boss's fight: from the bench before it, three lives, the boss asleep and whole again (ADR 0017); with help, from the flag (ADR 0088). */
function tryAgainAtBoss() {
  const p = scene.play;
  againAtBoss(p);
  session.lives = p.lives;
  state.finished = false;
  state.card = null;
  finishEl.hidden = true;
  Object.assign(shown, p.body);
  before.x = p.body.x;
  before.y = p.body.y;
  feel?.reset(p);
  layout();
  hud();
}

const finishOn = $<HTMLButtonElement>("finish-on");
const finishMap = $<HTMLButtonElement>("finish-map");
/**
 * On the pause's card only (order 85): starting again, and the sound (the bar's own sound button pressed, its name copied); since
 * order 93 a choice of three (everything, effects only, nothing) once the score's file has come (`choice` in `game/score/heard.ts`).
 */
const finishAgain = $<HTMLButtonElement>("finish-again");
const finishSound = $<HTMLButtonElement>("finish-sound");
/**
 * On a Game over that starts the level again (help off, away from a boss), help offered (order 106, ADR 0088): pressed, help is on, as
 * the map's control turns it (which says so after), and he goes on from the flag.
 */
const finishHelp = $<HTMLButtonElement>("finish-help");
finishHelp.onclick = () => ($("assist").click(), restartLevel());
const muteButton = $<HTMLButtonElement>("mute");
let soundNamed = () => (finishSound.textContent = muteButton.getAttribute("aria-label"));
/**
 * A card comes: which, and from when, for the card after a rune going by itself; the pause's button is not for it. Its title and first
 * line, its other lines hidden (the card after a rune has them filled by feel's file), and the keyboard on its button.
 */
function cardUp(kind: CardKind, title: string, line = "") {
  state.finished = true;
  state.card = kind;
  state.cardAt = state.steps;
  document.body.classList.toggle("cleared", kind === "clear");
  finishEl.classList.toggle("paused", kind === "paused");
  finishEl.classList.toggle("broken", kind === "broken");
  finishAgain.hidden = finishSound.hidden = kind !== "paused";
  finishHelp.hidden = true;
  finishAgain.textContent = t.startAgain;
  soundNamed();
  finishMap.hidden = kind === "clear";
  finishMap.textContent = t.toMap;
  finishOn.textContent = kind === "clear" ? t.toMap : kind === "broken" ? t.brokenAgain : kind === "paused" ? t.resume : t.overAgain;
  finishEl.classList.toggle("auto", kind === "clear" && !view.reduced);
  $<HTMLElement>("finish-title").textContent = title;
  $<HTMLElement>("finish-line").textContent = line;
  for (const el of ["finish-gold", "finish-coins", "finish-clean", "finish-more"]) $<HTMLElement>(el).hidden = true;
  finishEl.hidden = false;
  finishOn.focus({ preventScroll: true });
}
/** After a rune: out to the map, at the station just cleared. Once, whatever asked first (a key, a tap, the button, the six seconds). */
function outToMap() {
  if (state.card !== "clear") return;
  state.card = null;
  document.body.classList.remove("cleared");
  go("kart", arriveAfterClear(scene.def.id));
}

/**
 * The rune is in its slot: the card with the time, the best, the skilling, the bracteate, and a clean run. The first script puts it up
 * with its title (the encore has no rune, order 29: its card is titled with what it is) and its way on; feel's file fills in the rest
 * (`render/finish.ts`, order 42) and plays its sound (order 107: moved for the first script's room; without that file there is none),
 * and without it the card is that alone.
 */
function showCard(r: CardResult) {
  state.ending = r.home ? 1 : scene.def.id === ORDER.at(-1) && allRunes(progress, LINE_2) ? 2 : 0;
  cardUp("clear", `${scene.def.rune < 0 ? scene.def.landmark[lang] : RUNE_CHARS[scene.def.rune]} · ${scene.def.name}`);
  say(feel?.card(r, scene.def, progress, lang, fingers(), !!scene.play.bracteate, t.toMap) ?? scene.def.name);
}

/**
 * No lives left: a plain card, and the level starts over with three lives; in a boss's fight, or with help, he goes on (ADR 0017, 0088:
 * its line feel's file's, `overSaid`), and without help away from a boss help is offered beside trying again (order 106). Without
 * feel's file, with help on, the map's file's line (order 107, #379: it said the level starts over).
 */
function showOver() {
  const [line = (helped && kartWords?.overHelp) || t.overLine, offer = ""] = feelFile?.overSaid(scene.play, lang) ?? [];
  cardUp("over", t.overTitle, line);
  finishHelp.hidden = !(finishHelp.textContent = offer);
  say(`${t.overTitle}. ${line}`);
  sfx.play("over");
}

/** A level's file did not come: a plain card, "Try again" (the page again, at that level) and "To the map". */
let failedLevel: string | null = null;
function showLoadFailed(id: string) {
  failedLevel = id;
  const line = t.loadFailedLine(nameOf(id));
  cardUp("failed", t.loadFailedTitle, line);
  say(`${t.loadFailedTitle}. ${line}`);
}

/**
 * The page's own stop over the game (order 78; `game/pause.ts`): "broken" when a step or a draw threw (G83), "paused" by the visitor or
 * the page going out of sight (G77). While it stands the loop does not step the game: time stops and the picture holds behind the card,
 * the sound is held and the music stops. A pause only in a level being played, with no card, flight or arrival up (so never over the
 * map's opening card nor a level's end); going on, the world shown still for a beat first (order 85).
 */
let labelPause = () => {};
const halting = createHalt({
  may: (look) => !((harness && !look) || mode !== "scene" || !scene || scene.map || state.mode !== "play" || state.finished || state.flight || frozen()),
  up() {
    input.clear();
    sfx.hold?.(true);
    // With help on (order 106) the card says so, in feel's file's words.
    cardUp("paused", t.pausedTitle, (device === "key" ? t.pausedKeys : "") + (scene.play.help && feelFile ? " " + feelFile.OVER_WORDS[lang].on : ""));
    say(t.pausedTitle);
    labelPause();
  },
  down() {
    sfx.hold?.(false);
    state.finished = false;
    state.card = null;
    finishEl.hidden = true;
    finishOn.blur();
    input.clear();
    labelPause();
  },
  band: () => scene.def.music?.woke?.() != null
});
const pause = halting.pause;
const resume = halting.resume;
// The bar's button (order 85): Pause in play, Resume while paused, where the thumb that paused still is.
labelPause = wirePause(pauseButton, halting, { pause: t.pause, resume: t.resume });
pauseButton.addEventListener("click", () => pauseButton.blur()); // give the keyboard back to the game
// Escape or P pauses and resumes (also with the card's button focused); the page going out of sight pauses (order 78).
window.addEventListener("keydown", (e) => {
  if ((e.code !== "Escape" && e.code !== "KeyP") || e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
  if (halting.halt === "paused") (e.preventDefault(), resume());
  else if (plainKey(e)) pause();
});
document.addEventListener("visibilitychange", () => document.hidden && pause());
window.addEventListener("blur", () => pause());
// A tap or a click on the pause's card, anywhere but its other buttons, resumes.
finishEl.addEventListener("click", (e) => state.card === "paused" && ![finishMap, finishAgain, finishSound].includes(e.target as HTMLButtonElement) && resume());
finishAgain.addEventListener("click", () => restartLevel());
finishSound.onclick = () => (muteButton.click(), soundNamed());

/** A step or a draw threw (the kit's loop caught it, wrote it to the console, and goes on): a card to start the level again. */
function showBroken(_err?: unknown, look = false) {
  if ((harness && !look) || !halting.broke()) return;
  sfx.hold?.(true);
  try {
    cardUp("broken", t.brokenTitle, t.brokenLine);
    say(`${t.brokenTitle} ${t.brokenLine}`);
  } catch {
    // The card's own parts may be what broke: the page again, at the same place, is the way on.
    finishEl.hidden = false;
  }
}

/**
 * What the page's own guard takes as broken shows the broken card (order 90, #199; `broken` in `render/light.ts`). What comes before
 * the light file does is judged when it comes.
 */
const early: [unknown, string?][] = [];
function fell(err: unknown, file?: string) {
  if (!lit) early.push([err, file]);
  else if (lit.broken(err, file)) showBroken(err);
}
window.addEventListener("error", (e) => fell(e.error, e.filename));
window.addEventListener("unhandledrejection", (e) => fell(e.reason));

/** The whole page again, at a level or the map: after a file that would not come, or a game that broke (its state is not trusted). */
function reloadAt(id: string) {
  history.replaceState(null, "", location.pathname + location.search + `#${id}`);
  location.reload();
}

let cardResult: CardResult | null = null;

finishOn.addEventListener("click", () => {
  // A level's file that would not come: the whole page again, at that level (a failed import is not retried in place).
  if (state.card === "failed") return reloadAt(failedLevel ?? "kart");
  if (state.card === "broken") return reloadAt(mode === "scene" && scene && !scene.map ? scene.def.id : "kart");
  if (state.card === "paused") return resume();
  if (state.card === "over") {
    session.lives = LIVES;
    return restartLevel();
  }
  outToMap();
});
finishMap.addEventListener("click", () => {
  if (state.card === "broken") return reloadAt("kart");
  if (state.card === "paused") return resume(), go("kart", scene.def.id);
  if (state.card === "failed") {
    finishEl.hidden = true;
    state.finished = false;
    state.card = null;
    return go("kart", failedLevel ?? undefined);
  }
  if (state.card === "over") {
    session.lives = LIVES;
    return go("kart", scene.def.id);
  }
});
/** The step that last took a press of his (order 92: the newest state drawn, and the press clocked to it by light's file). */
let tookAt = -Infinity;

// The card after a rune: any key newly pressed, or a tap or click anywhere on the game, takes him to the map. Before it, in the rune's
// flight, the same cuts the flight short once its first beat is over (order 92): taken at the next step (`stepOnce`).
let poked = false;
window.addEventListener("keydown", (e) => {
  if (cardKey(state.card, e.key, e.repeat, state.steps - state.cardAt)) {
    e.preventDefault();
    outToMap();
  } else poked ||= answers(e.key, e.repeat);
});
for (const el of [stage, pad]) el.addEventListener("pointerdown", () => (cardTap(state.card, state.steps - state.cardAt) ? outToMap() : (poked = true)));

// ---------------------------------------------------------------------------------------------
// Rules on the page: doors, signs, sounds and sparks around the level's own rules.

function say(text: string) {
  announce.textContent = text;
}

function tryEnter(d: Door) {
  const i = ORDER.indexOf(d.id);
  if (scene.map && i >= 0) {
    // A station: open, or not open yet.
    if (!levelOpen(d.id)) {
      d.shake = view.reduced ? 0 : 14;
      const text = kartWords?.closed(LINE[i - 1].name) ?? "";
      state.bubble = { text, until: state.steps + 180, door: d };
      say(text);
      return;
    }
  }
  // A door to something still to come (Quintle's kiosk): the front page's padlock and its words.
  if (!scene.map && d.soon) {
    d.shake = view.reduced ? 0 : 14;
    const text = scene.def.soon?.[lang] ?? t.locked;
    state.bubble = { text, until: state.steps + 180, door: d };
    say(text);
    return;
  }
  startThrough(state, scene.play.body, d);
  sfx.play("door");
  say(t.opening(d.sign));
  // What the next place needs is asked for as he starts to walk (order 92), not when he is through: the mound's code, or a place's.
  const href = d.href ?? "";
  if (d.id === "maze") mazeFiles().catch(() => undefined);
  else if (href.startsWith("#")) needed(href.slice(1))?.catch(() => undefined);
}
/** Through a door at the page's own pace (order 92): the next scene comes up out of the dark, his keys his own (`?debug&door=0`: the kit's walk, no fade). */
let throughDoor = false;

function intoMaze() {
  // While the page loads the address's change replaces its entry in the history instead of adding one (order 36): then Back
  // would have nowhere of this page's to go, and the way out goes straight out (`game/wayout.ts`, order 37).
  canGoBack = entering = makesEntry(document.readyState);
  location.hash = MAZE_HASH;
}

/** Through a door: to another scene, into the mound, or out of the page. */
function goThrough() {
  const d = state.door!;
  if (!stepThrough(state, scene.play.body, ON.door ? DOOR_WALK : undefined)) return;
  const href = d.href ?? "";
  if (d.id === "maze") {
    moundFrom = scene.map ? null : scene;
    intoMaze();
  }
  else if (href.startsWith("#")) {
    throughDoor = ON.door;
    go(href.slice(1), scene.map ? undefined : scene.def.id);
  } else if (href) {
    rememberDoor(LAST_DOOR, d.id);
    location.assign(href);
  }
}

/** A boss says something: over it in a bubble, and to a screen reader (for `steps`: `bossHeard` in feel's file, order 98). */
function bossSays(lines: string[], steps: number, key?: string) {
  state.bossLine = { lines, until: state.steps + steps, key, since: state.steps };
  say(lines.join(" "));
}

/**
 * Where a boss's words go: beside it, at the height of its top, on the side away from him, so the
 * bubble is never over him, nor over its head or its cab, where he has to look to beat it. Where the
 * screen's edge would slide it back over either, on his side, or over its head (order 60; all of it feel's file's since order 98).
 */
const bossBubbleAt = (p: Play, lines: string[]) => feel?.besideBoss(p, lines, shown, barRows, padKit?.rects() ?? []) ?? null;

/** This level's bracteate was found on an earlier visit: drawn as a pale outline, and quiet. */
const owned = (p: Play) => progress.bracteates.includes(p.def.id);

/** A level cleared for the first time: the map answers when he arrives on it (the stone, the station it opened). */
let firstClear: string | null = debug ? params.get("justCleared") : null;

/**
 * What the level's rules did this step, made audible: the kit's sounds the page has always played, and
 * words for a screen reader. Everything else that answers an event (where it happened, in its role's
 * colour, with its own sound) is `render/feel.ts`'s (order 19).
 */
function react(ev: Events) {
  const p = scene.play;
  /** This level's bracteate was found on an earlier visit: taking it again is quiet. */
  const known = owned(p);
  if (ev.moved) state.moved = true;
  // The world's sounds (a door, a cannon, a flag, a bell, a sheep, a drum, a coin, a life, a bench, the shield given): feel's file's
  // since order 106, in the order they were played here; the synth comes with that file, so without it none was heard.
  feel?.heard(p, ev);
  if (ev.flag !== null) say(t.flagAnnounce);
  if (ev.hurt && !ev.lifeLost && p.hearts > 0) say(t.hurt(p.hearts));
  if (ev.lifeLost && !ev.over) say(t.lifeLost(p.lives));
  if (ev.life) say(t.lifeWon);
  if (ev.bench !== null) say(t.benchSat);
  // The shield given (ADR 0024); its moment, feel's (order 109), says its own name and words to a screen reader over these.
  if (ev.gift) {
    state.gift = { since: state.steps };
    say(shieldWords().join(" "));
    showShieldButton(true);
    keysLine(p);
  }
  // A troll's or a boss's sounds and words (feel's file's since order 98: only later levels have them, and they bring that file).
  if (ev.troll || ev.boss) feelFile?.bossHeard(p, ev, lang, sfx, bossSays);
  // Game over's card once the last life's beat is over (order 83, feel's file).
  if (ev.over) (session.lives = 0), feel?.after(showOver) ?? showOver();
  // The encore over (order 29): he has gone. No rune and nothing counted: its best time, and its card (feel's file's since order 106).
  if (ev.boss === "gone") feelFile?.gone(p, progress, timeKey(p.def.id, body().name, p.help), saveProgress, showCard);
  if (ev.bracteate && p.bracteate && !known) {
    sfx.play("gold");
    state.gold++;
    say(t.goldAnnounce);
    kartArt?.before?.(progress.bracteates);
    saveProgress(findBracteate(progress, p.def.id));
  }
  let pole = false;
  if (ev.rune && p.rune) {
    sfx.play("pickup", p.def.rune);
    if (p.def.flourish && !p.def.chime) sfx.play("hurra");
    say(t.runeFound(RUNE_CHARS[p.def.rune], p.def.name));
    const ms = elapsedMs(p);
    const hadPole = hasPole(progress);
    const had = allRunes(progress, LINE_1);
    const wasOpen = lineTwoOpen(progress);
    if (!progress.cleared.includes(p.def.id)) firstClear = p.def.id;
    const r = clearLevel(progress, p.def.id, ms, p.bracteateAt !== null, { skilling: p.found, clean: !p.hurt }, timeKey(p.def.id, body().name, p.help));
    saveProgress(r.progress);
    // The tenth rune: the helmet turns gold, and stays gold.
    const home = !had && allRunes(progress, LINE_1);
    if (home && !pretend) store.set(CROWNED, "1");
    pole = !hadPole && hasPole(progress);
    cardResult = { ms, newBest: r.newBest, gold: p.bracteateAt !== null || progress.bracteates.includes(p.def.id), found: p.found, total: p.skilling.length, clean: !p.hurt, pole, home, opened: !wasOpen && lineTwoOpen(progress) };
    state.flight = { from: { x: p.rune.x + 8, y: p.rune.y + 8 }, since: state.steps };
  }
  feel?.react(p, ev, pole, abilities.gold, known, device);
  // On touch the shield's moment, staged just now, has its plate say how to raise it (order 109): the help line's note, which says the
  // same, is taken down at once, not said a third time (order 121, #391 item 2). Where it was not staged (given before in this
  // browser, or another moment on), the note stays.
  if (ev.gift && feel?.moments.told === "shield" && fingers()) (help.hidden = true), (state.helpUntil = state.steps);
}

function play() {
  const p = scene.play;
  const b = p.body;
  const door = doorAt(b, scene.doors);
  const held = frozen() || state.finished || !!state.flight || !!p.loaded;
  if (door && !held && (input.pressed("up") || input.pressed("enter"))) return tryEnter(door);
  // At a bench, up sits down instead of jumping.
  const bench = !held && !scene.map && !p.sitting ? benchAt(p) : null;
  // Walking to a clicked spot or door. Any input of the visitor's own takes over again.
  if (state.goal && held) state.goal = null;
  // The hand: what is held, a jump or a direction pressed since the last step though let go before it (order 72, `game/hand.ts`).
  const walked = (careful?.follow ?? unled)(state, b, held ? STILL : (feelFile?.handIntent ?? intentFrom)(input, !!door || bench !== null), door);
  if (walked.enter) return tryEnter(walked.enter);
  // In a level, walking to a click never jumps, and stops at an edge or before an enemy.
  const keys = state.goal && !scene.map ? carefully(p, walked.intent) : walked.intent;
  // The scripted route (under ?debug&auto) is asked every step, held or not, as the tests ask it.
  const scripted = auto?.(p) ?? null;
  // A jump pressed in a door's wait (the walk in, the next scene opening) or the arrival's (order 74): the snappy body's first step of
  // its own takes it, as its buffer would (order 72, `game/hand.ts`).
  const kept = !held && !!feelFile?.keeper.take();
  // A press taken in this step (order 92): he is drawn at this step whole from the next frame (`aimed`), and the press is clocked to it.
  if (!held && (kept || PRESSES.some((k) => input.pressed(k)))) tookAt = state.steps;
  const intent: PlayIntent = (!held && scripted) || { ...keys, jumpPressed: keys.jumpPressed || kept, sit: bench !== null && (input.pressed("up") || input.pressed("enter")), dash: !held && input.pressed("dash"), shield: !held && input.held.down };
  feel?.before(p, state.steps);
  const ev = stepPlay(p, intent);
  // Stepped (`?debug&steps`), the level's music hears every step, without sound, so it knows when the encore's Loki woke and a
  // shouted line can show in a still picture (order 35); a page that runs asks it once a frame, as it draws.
  if (harness) p.def.music?.(null, p.boss?.state ?? null, p.t);
  if (p.riding !== keysRiding) keysLine(p);
  session.lives = p.lives;
  session.purse = p.purse;
  if (ev.life && p.cheese?.at === p.t) session.cheese.add(p.def.id);
  if (ev.coin !== null || ev.stomp !== null) session.paid.set(p.def.id, [...p.paid]);
  state.lastEvents = ev;
  // Footsteps by his stride (order 72): with the classic body at a full run on the same steps as ever, with the snappy body with his feet.
  afterStep(state, b, intent, ev.step, sfx, feelFile?.strideSteps);
  react(ev);
  // A level whose flourish is a peal of bells rings them one after another.
  const chime = p.def.chime;
  if (chime && p.runeAt !== null) {
    const age = p.t - p.runeAt;
    if (age > 0 && age % 14 === 0 && age / 14 <= chime.length) sfx.play("bell", chime[age / 14 - 1]);
  }
}

/** Walking to a clicked spot in a level: the walk's keys without its hops; at an edge or before an enemy, no keys, and the walk ends. */
function carefully(p: Play, k: Intent): Intent {
  // Until its file has come he waits, the walk kept.
  if (!careful) return STILL;
  const walk = careful.carefulStep(p, k);
  if (walk) return walk;
  state.goal = null;
  return STILL;
}

function stepOnce() {
  stepStart(state, scene.play.body, before);
  // Not under the way in's beats (order 121, #388 item 4): it reads the pad's buttons itself, and his stick waits for his keys.
  if (!story?.classList.contains("story")) input.pollPad();
  stepArrival();
  // A jump pressed while the page holds him, at a door or (order 74) as the helmet comes down on arriving from the front page, is kept
  // for his first step of his own, as the snappy body's buffer would (order 72, `game/hand.ts`).
  if (state.mode !== "play" || frozen()) feelFile?.keeper.held(input.pressed("jump"), body());
  // The rules step every step they are given: a stomp or a hit stops the game in the loop, which gives none for a moment (order 78).
  if (state.mode === "play") play();
  else {
    if (state.mode === "enter") goThrough();
    else if (!loading && !fetching && ++state.modeSteps > 300) reopen(state, scene.doors, input); // the place never opened
  }
  if (state.bubble && state.steps > state.bubble.until) state.bubble = null;
  if (state.feather && state.steps - state.feather.since > FEATHER_SHOWN) state.feather = null;
  if (state.mode === "play" && state.fade > 0) state.fade = Math.max(0, state.fade - 1 / DOOR_FADE_IN); // back from the mound, or through a door
  // The rune's flight ends, and the card comes: at its end, or (order 92) once its first beat is over at a key or a tap (`poked`), or a
  // game pad's jump.
  const flown = state.flight ? state.steps - state.flight.since : 0;
  const cut = ON.flight && flown >= FLIGHT_BEAT && (poked || input.pressed("jump"));
  poked = false;
  if (state.flight && (flown === Math.max(FLIGHT_STEPS, scene.def.flourish ?? 0) || cut) && cardResult) {
    state.flight = null;
    // The ski pole's moment first, where this rune gave it (order 109, feel's file).
    feel?.toCard(cardResult, showCard) ?? showCard(cardResult);
  }
  if (cardGoes(state.card, state.steps - state.cardAt, !finishEl.classList.contains("auto"))) outToMap();
  feel?.step(scene.play, state.steps);
  // A press taken in this step is clocked to the next frame; one not taken, not at all. Its kind is the help line's (order 97).
  const took = lit?.stepped(tookAt === state.steps);
  if (took) useDevice(took);
  if (state.feather && state.steps - state.feather.since === FEATHER_FALL) feel?.feather(shown.x + PLAYER.w / 2, shown.y + 4);
  stepEnd(state, scene.doors, input, scene.skies);
}

/**
 * The moment of putting the outfit on: the helmet falls from above the view at step 30, the cape unrolls from step 45. Since order 92 a
 * press of a move, the jump, up or the dash ends it in that step: the helmet and the cape put on at once, with a flourish (the helmet's
 * landing, its dust and a glint), and the press taken as his first (`play` runs the same step).
 */
function stepArrival() {
  const a = state.arrive;
  if (!a) return;
  const b = scene.play.body;
  // The helmet lands: heard, and its dust (cut short, at once: the flourish).
  const land = () => {
    sfx.play("land");
    for (const dx of [-3, 3]) state.sparks.push({ x: b.x + PLAYER.w / 2 + dx, y: b.y + 2, vx: dx * 0.1, vy: -0.25, life: 18, color: DUST });
  };
  const cut = ON.arrive && PRESSES.some((k) => input.pressed(k));
  if (cut && a.off !== 0) land();
  else {
    a.t++;
    state.alpha = Math.min(1, a.t / 12);
    if (a.door) a.door.open = a.t < 16; // the door closes behind him
    if (a.t === 30) a.off = Math.max(12, Math.min(105, Math.ceil(b.y - view.camY) + 4));
    else if (a.off !== null && a.off > 0 && a.t > 30 && !(a.off = Math.max(0, a.off - 3))) land();
  }
  if (cut || a.t >= ARRIVE_STEPS) {
    state.arrive = null;
    state.alpha = 1;
    if (a.door) a.door.open = false;
  }
}

const look = (): Look => {
  const a = state.arrive;
  const base: Look = { outfit: "viking", gold: crowned(), pompom: abilities.gold ? METAL.gold : undefined };
  if (!a) return base;
  return { ...base, helmetOffset: a.off, capeRows: a.t < 45 ? 0 : Math.min(4, Math.floor((a.t - 45) / 4) + 1) };
};

// ---------------------------------------------------------------------------------------------
// The camera and drawing.

/** The height the camera holds while he is in the air (order 78). */
const aloft: { y: number | null } = { y: null };
/** The height he stands at, by which all that is far away is placed (order 138, `render/farpass.ts`). */
let stands = 0;
/**
 * The camera follows him, at the same pace on every screen, up and down as well; the header bar covers
 * the top, and only sky is up there. On an upright screen he stands about two thirds of the way down,
 * with ground under him (the bottom of the map goes on down), not at the very bottom under a tall sky.
 */
function camera(elapsedMs: number, snap: boolean) {
  // Put somewhere at once (a scene's start, a stepped page), the bar and the pad are first as they will be there: the view stands with
  // room for the buttons from its first frame, not eased up to it (order 128, #451).
  if (snap && mode === "scene") inHand(scene.play);
  const hb = header.getBoundingClientRect();
  // Where the bar ends, for the cards, which keep below it with a mouse as on a touch screen (`--bar`, order 31).
  if (Math.round(hb.bottom) !== barAt) document.body.style.setProperty("--bar", `${(barAt = Math.round(hb.bottom))}px`);
  const bar = (hb.height * view.dpr) / view.k;
  barRows = bar;
  const p = scene.play;
  const look = p.def.flourishLook && p.runeAt !== null ? Math.min(p.def.flourishLook, (p.t - p.runeAt) * 1.5) : 0;
  // Its height is held while he is in the air, within a window a third of the view tall over where he left the ground (order 78, the kit's `steady`).
  const y = steady(aloft, shown.y + PLAYER.h / 2, p.body.onGround, view.h * WINDOW, snap);
  const focus = { x: shown.x + PLAYER.w / 2, y, facing: p.body.facing, lookUp: look };
  // `?debug&look=<wx>,<wy>`: the camera on that point, not on him (a contact sheet's subject, order 19). Else a boss's arena framed while
  // he is in it, and the cut to him under a life's beat (order 83, feel's file).
  if (lookAt) Object.assign(focus, { x: lookAt[0], y: lookAt[1], facing: 0, lookUp: 0 });
  else snap = !!feel?.framing(p, focus, view.w, elapsedMs, snap, padKit?.rects(), bar) || snap;
  const floor = feel?.floor(scene.def, focus.x, scene.play.map.height, elapsedMs, snap) ?? scene.play.map.height;
  const bottom = view.h > view.w ? Math.max(floor, Math.round(focus.y + view.h / 3)) : floor;
  // On a touch screen the buttons lie over the picture: he, two tiles under him and six ahead are kept clear of them (order 21).
  const cam = { x: view.camXf - shake.x, y: view.camYf - shake.y };
  const bounds = { width: scene.play.map.width, bottom, top: bar };
  let at = follow(cam, focus, bounds, view, elapsedMs, snap);
  // On the map the boards under the stations keep clear of the pad's bottom row too (order 42): the foot of the lowest.
  const below = scene.map ? Math.max(...scene.boards.map((b) => b.y)) + 11 : undefined;
  const room = lookAt ? undefined : padKit?.room;
  if (room) at = room(at, cam, focus, bounds, elapsedMs, snap, shown, p.body.facing, p.body.vy, below, y - PLAYER.h / 2);
  // The height he stands at (order 138), and how far the view stands above where it rests for him on the street here (order 81): each
  // layer's share of the vertical goes by it.
  [stands, rise] = feel?.placed(y, elapsedMs, snap, at, focus, bounds, scene.def, scene.play.map, shown, room, below) ?? [y, 0];
  const nudge = feel?.nudge(state.steps);
  shake.x = nudge?.x ?? 0;
  shake.y = nudge?.y ?? 0;
  aim({ x: at.x + shake.x, y: at.y + shake.y });
}
const shake = { x: 0, y: 0 };
/** How far the view stands above where it rests for him on the street (art pixels, order 81). */
let rise = 0;
let barAt = -1;
/** How many rows of the picture the bar covers (art pixels). */
let barRows = 0;
const lookAt =debug ? params.get("look")?.split(",").map(Number) : null;

function layout() {
  woken();
  lit?.layers();
  // A level that has earned it is drawn closer on an upright phone (order 130, feel's file): known before its first frame.
  kit.minWidth = (mode === "scene" && scene && feel?.least(scene.def, stage)) || MIN_WIDTH;
  kit.resize();
  padKit?.layout();
  maze?.resize();
  if (!scene) return;
  scene.boards = layoutBoards(scene);
  camera(0, true);
}

// `clean`: the canvas is still clear this frame (a far layer, the mid-ground, the street's backdrop), so the light file draws the pass
// straight onto it, the kit's pass's copy without the copy (order 122, ADR 0101); until that file has come, the kit's, the same pixels.
const pass = (onto: CanvasRenderingContext2D, draw: () => void, haze = 0, air = airOf, clean = false) => (clean && lit ? lit.pass : kit.pass)(onto, draw, scene.skies.sky.phase, haze, haze > 0 ? air(scene.def, scene.skies.sky.phase, !!feelFile) : undefined);

/** A far layer onto its canvas at `f` of the camera's speed (`render/farpass.ts`). */
const far = (f: number, draw: () => void, haze: number, up = view.reduced ? 0 : Math.round((1 - f) * rise)) =>
  farPass(farDown(stands, scene.def), up, draw, (d) => pass(kit.depth(f), d, haze, farAirOf, true), (camY) => feel?.skirt(up, camY, f, scene.def, scene.play.map));
const follows = pageFollows(enterButton, links, help);

/** The things of a level: moving ground, ledges on a beat, cannons and their arc, flags, sheep, gold and the rune. */
function drawThings(v: View) {
  const p = scene.play;
  const art = scene.def.art;
  // A level with things that carry him, ledges on a beat, cannons or drums draws them (order 42: the kit's plain drawings of
  // them, which no level used, left the first script; `levels/lazy.test.ts` holds that every level draws its own).
  p.def.carriers.forEach((d, i) => art.carrier?.(i, carrierDrawn(d, p.t, v.alpha), v));
  p.def.timed.forEach((l, i) => {
    // About to go, it trembles (order 19): drawn a pixel to and fro.
    const dx = timedPhase(p.t, l) === "warn" ? shiver(p.t) : 0;
    const g = ctx();
    g.translate(dx, 0);
    art.timed?.(i, v);
    g.translate(-dx, 0);
  });
  // Under what moves and over what it moves on: its shadow (order 23).
  feel?.shadows(p, p.loaded ? null : shown, v.alpha);
  p.cannons.forEach((l, i) => {
    const loadedAt = p.loaded?.i === i ? p.loaded.at : -999;
    art.cannon?.(i, l, loadedAt, p.firedAt[i], v);
    // While he sits in the barrel: the first second of the arc, dotted (feel's file's since order 98: Akershus brings it).
    if (p.loaded?.i === i) feelFile?.cannonDots(p, i);
  });
  p.drums.forEach((l, i) => art.drum?.(i, l, p.drummedAt[i], v));
  p.flags.forEach((f, i) => {
    if (!art.flag?.(i, f, p.raisedAt[i], v)) (LOOKS.flag ?? drawCheckpoint)(f, p.raisedAt[i], p.t, p.def.id);
    // Raised, it says so as an earned rune does: a tick at the top of its pole (order 18).
    const up = p.raisedAt[i];
    if (up !== null && i !== feel?.perched() && (view.reduced || p.t - up >= HOIST_STEPS)) drawTick(f.x + 2, f.bottom - POLE.h - 9);
  });
  p.benches.forEach((s, i) => drawBench(s.x, s.bottom, p.sitting?.i === i));
  // Sheep move and cannot hurt him: outlined in the calm pale (order 22).
  for (const s of p.sheep) outlined(() => drawSheep(s), undefined, ROLES.calm);
  p.skilling.forEach((s, i) => s.at === null && drawSkilling(s.box.x + 1, s.box.y + 1, p.t, i));
  if (p.cheese && p.cheese.at === null) drawCheese(p.cheese.box.x, p.cheese.box.y - 2, p.t);
  for (const e of p.enemies) foe(e, v);
  for (const s of feel?.shots(p) ?? p.shots) thrown(s, v);
  for (const h of p.def.hazards ?? []) hazardEdge(h, p.t);
  // In a life's beat as they were before the blow (order 83): the rules have already sent them back.
  if (p.troll) art.troll?.(feel?.was(p.troll, true) ?? p.troll, v);
  if (p.boss) art.boss?.(feel?.was(p.boss.state, false) ?? p.boss.state, v);
  if (p.bracteate && p.bracteateAt === null) {
    if (owned(p)) drawBracteateOutline(p.bracteate.x, p.bracteate.y);
    else drawBracteate(p.bracteate.x, p.bracteate.y, p.t);
  }
  if (p.rune && runeFree(p)) drawRune(p.rune.x, p.rune.y, RUNE_CHARS[p.def.rune], p.runeAt === null ? "lit" : "ghost", p.t, p.def.rune);
  if (v.flourish !== null) art.flourish?.(v.flourish, v);
  // (By a bench that is taken he is drawn at its end, and what he carries with him: order 155.)
  const aside = feel?.aside() ?? 0;
  shown.x += aside;
  if (p.pole && !p.loaded && !p.ducking) skiPole(v);
  // The shield: where the level gives it, leaning; once his, on his back, or up in front of him; never into a wall (order 75).
  if (shieldKit) {
    if (p.gift && p.giftAt === null) shieldKit.drawShieldFace(p.gift.x, p.gift.y + 1);
    if (p.shield?.has && !p.loaded && !p.ducking) shieldKit.drawShieldOn(shown, p.shield.raise > 0 ? p.shield.facing : p.body.facing, shieldKit.shieldDrawn(p.shield.raise, view.reduced), !!p.sitting || p.riding, p.map);
  }
  shown.x -= aside;
}

/**
 * An enemy in its look (the level's own, or one every level may meet), outlined: in the warning red, or in the
 * calm pale while it cannot hurt him (a watched statue, a guard still stone, a calm swan, a sledger pulled off:
 * order 22; a pigeon that has taken fright: order 149); once beaten, the squares it puffs into.
 */
function foe(e: Enemy, v: View) {
  const look = () => void (scene.def.art.enemy?.(e, v) || drawEnemy(e, v.t));
  // Beaten, its glamour breaks and it leaves; after the rune, itself again (order 27: `render/feel.ts`).
  if (!e.alive) return void feel?.beaten(e, v.t, look);
  if (feel?.lifted(e, look)) return;
  outlined(look, e, e.calm || e.shy ? ROLES.calm : ENEMY.warning);
}
/** Something thrown, outlined as its thrower is. */
const thrown = (s: Shot, v: View) => outlined(() => void (scene.def.art.shot?.(s, v) || drawShot(s)), THROWN);

/** What `afterDark` (in feel's file) draws with of the page's own: an enemy, something thrown, the paint on what he stands on, the bracteate found before. */
const PAGE = { foe, thrown, standing: (v: View) => standing(scene.play, v.alpha, leaving), owned: () => owned(scene.play) };
/** A lift or a train about to set off: its stripe flashes (`render/feel.ts`). */
const leaving = (d: CarrierDef, t: number) => !!feel?.leaving(d, t);

/** Once he has it, the ski pole goes with him everywhere: held at his side, its basket near the ground. */
function skiPole(v: View) {
  const b = shown;
  const side = scene.play.body.facing > 0 ? -1 : 1;
  const x = Math.round(b.x + PLAYER.w / 2 + side * 5);
  const top = Math.round(b.y + ((scene.play.sitting && !feel?.aside()) || scene.play.riding ? 9 : 6));
  if (LOOKS.pole) LOOKS.pole(x, top, PLAYER.h - 4);
  else R(x, top, 1, PLAYER.h - 4, METAL.lampPost);
  void v;
}

/** What the level's music says is shouted now (order 34: the encore's), a key of its `bossWords`. */
let shout: string | null = null;


function render(alpha: number) {
  // The score (order 79): the scene's music and bed; then the level's own music (order 34: the encore's), once a frame while it is
  // played, through the score's bus; given no sound on a card or hidden, it stops.
  const tuned = scored?.(sfx, scene, state) ?? sfx;
  shout = scene.def.music?.(state.mode === "play" && !state.finished && !document.hidden ? tuned : null, scene.play.boss?.state ?? null, scene.play.t) ?? null;
  feel?.at(state.steps);
  const sky = scene.skies.sky;
  const art = scene.def.art;
  const p = scene.play;
  const horizon = p.map.height - 4 * TILE - 34;
  // On an upright screen the far view stands round where he stands, so the sky reaches its horizon's colour there, not at the canvas's foot
  // far under the ground (order 46).
  const upright = view.h > view.w;
  // A place's own sky in its hour (order 82, `alive/heavens.ts`), the kit's otherwise.
  // The ladder's rungs (order 90, `layers` in `render/light.ts`): the far layers kept as they were drawn, and their own time held, at 2
  // and under; nothing kept until the light file has come.
  const keep = lit?.layers(kit, `${scene.def.id} ${sky.phase} ${stands} ${rise}`, p.t);
  beginLayers(kit, sky, state.steps, horizon, upright ? stands - view.camYf : undefined, feelFile?.heaven(scene.def, sky.phase, sky.snow), keep);
  const doorsById = new Map(scene.doors.map((d) => [d.id, d]));
  const v: View = { sky, t: p.t, alpha, doors: doorsById, now: now(scene.map), him: { x: shown.x + PLAYER.w / 2, y: shown.y + PLAYER.h / 2 }, stands, flourish: p.def.flourish && p.runeAt !== null ? p.t - p.runeAt : null, facing: p.body.facing, troll: p.troll, flags: p.flags.map((f, i) => ({ ...f, raisedAt: p.raisedAt[i] })), enemies: p.enemies, boss: p.boss?.state ?? null, cleared: progress.cleared, runeAt: p.runeAt, grounds: p.grounds?.state ?? null };
  // On an upright screen the sky over the far view is tall, and so is the ground under him: the level fills them (order 45).
  if (upright) art.sky?.(v, barRows);
  const haze = hazeOf(scene.def);
  const vf = keep ? { ...v, t: lit!.farT } : v;
  if (art.far && !keep?.has(0.12)) far(0.12, () => art.far!(vf), haze[0]);
  if (art.mid && !keep?.has(0.2)) far(0.2, () => art.mid!(vf), haze[1]);
  if (art.near && !keep?.has(0.4)) far(0.4, () => art.near!(vf), haze[2]);
  // The mid-ground (order 81), the layer between (order 103) and the near band in front of the ground (order 81), from feel's file.
  if (feel && quality.rung) {
    for (const f of [0.6, 0.8]) far(f, () => feel!.midground(scene.def, p, sky.phase, f), feel!.midHaze(scene.def, f));
    feel.band(kit.depth(1.5), scene.def, p, sky.phase, shown.y + PLAYER.h - view.camYf, rise, padKit?.rects() ?? []);
  }
  // The light that falls (order 124, feel's file): behind the street, on its backdrop, on its ground.
  const fall = (n: number) => feel?.fall(n, kit, scene.def, p.map, v, keep);
  fall(0);
  const street = kit.depth(1);
  // The street's own backdrop, behind the lane: the lightest of the haze (order 22).
  pass(street, () => (art.back(v), feel?.invasion(scene.def, v)), backHazeOf(scene.def), airOf, true);
  fall(1);
  pass(street, () => {
    TEXTURED.boards ? TEXTURED.boards(scene.boards) : drawBoards(scene.boards);
    drawWater(p.map, p.t);
    drawTiles(p.map, art, sky, scene.def.underground);
    if (upright) art.under?.(v, p.map);
  });
  fall(2);
  pass(street, () => {
    freshRings();
    drawThings(v);
    art.front?.(v);
    if (!scene.map) standing(p, v.alpha, leaving);
  });
  target(street);
  // After dusk what moves, what he takes, what hurts and what he stands on keep their light (`render/dusk.ts`, in feel's file).
  if (sky.phase !== "day") feelFile?.afterDark(p, v, PAGE);
  // Under the trees at night: the level's own dark (Nordmarka's, with his headlamp), drawn by its file.
  art.night?.(v, shown, scene.boards, p.map);
  drawSparks(state.sparks);
  feel?.world(p, p.t);
  feel?.use(p, scene.doors, scene.boards, scene.map);
  if (state.feather) {
    const f = Math.min(1, (state.steps - state.feather.since) / FEATHER_FALL);
    if (f < 1) {
      // The feather floats down, swaying, and comes to rest on his shoulder: drawn by feel's file, which the maze's way back waits
      // for as every scene does (its plain drawing left the first script in order 33).
      const sway = view.reduced ? 0 : Math.round(Math.sin((state.steps - state.feather.since) * 0.11) * 5 * (1 - f));
      const fx = Math.round(shown.x + PLAYER.w / 2 - FEATHER_W / 2 + sway);
      const fy = Math.round(shown.y - 60 * (1 - f) + 2 - FEATHER_H / 2 + 6 * f);
      LOOKS.feather?.(fx, fy, state.feather.gold);
    }
  }

  const door = state.mode === "play" && !state.flight && !state.finished ? doorAt(p.body, scene.doors) : null;
  const bench = state.mode === "play" && !state.finished && !scene.map && !p.sitting ? benchAt(p) : null;
  // The mound's stop speaks in a bubble while he has no feather. (A sign's words: `feel.read` below.)
  const cx = shown.x + PLAYER.w / 2;
  let bubble: { x: number; y: number; lines: string[]; align?: "left" } | null = null;
  if (state.mode === "play" && !door) {
    const mound = scene.map ? doorsById.get("maze") : undefined;
    if (mound && !abilities.doubleJump && Math.abs(cx - (mound.x + mound.w / 2)) < 3 * TILE && p.body.onGround && Math.abs(shown.y + PLAYER.h - mound.bottom) < 8)
      bubble = { x: mound.x + mound.w / 2, y: mound.bottom - mound.h - 14, lines: kartWords?.moundNoFeather ?? [] };
  }
  if (state.bubble) bubble = { x: state.bubble.door.x + state.bubble.door.w / 2, y: state.bubble.door.bottom - state.bubble.door.h, lines: [state.bubble.text] };
  // A boss's line or hint, beside it, while nothing else is speaking.
  const line = state.bossLine && state.steps < state.bossLine.until && state.mode === "play" ? state.bossLine : null;
  const boss = line ? bossBubbleAt(p, line.lines) : null;
  // What he shouts in time with his tune (order 34), while nothing else is speaking.
  const sung = !bubble && !boss && shout && state.mode === "play" ? p.def.bossWords?.[shout]?.[lang].split("\n") : null;
  // A line in his own voice: the level's talk panel, his face beside the words, not a bubble (order 47), where it has room.
  const panel = bubble ? null : p.def.talk?.(line, shout, sung, { bar: barAt, pad: padKit?.rects() ?? [] }, p.boss?.state, state.steps);
  if (!bubble && boss && line && !panel) bubble = boss;
  const sungAt = !panel && sung && bossBubbleAt(p, sung);
  if (sung && sungAt) bubble = sungAt;
  // The feather moment at the mound: his own bubble, even though he stands at a door.
  const speaking = state.mode === "play" && !!state.feather && state.steps - state.feather.since > FEATHER_FALL * 0.6;
  if (speaking) bubble = { x: cx, y: shown.y - 4, lines: wrapLines(kartWords?.featherLine ?? "", view.cssW - 24) };
  // Where the level teaches the shield (Bygdøy's passage), its key over him while he has it there.
  const at = scene.def.shieldLesson;
  const lesson = at && p.shield?.has && cx > at[0] && cx < at[1];
  // The shield given: his own bubble for five seconds, or until the passage, where the key shows.
  if (state.gift && (state.steps - state.gift.since > 300 || lesson)) state.gift = null;
  if (state.gift && state.mode === "play") bubble = { x: cx, y: shown.y - 4, lines: shieldWords() };
  // The words of a sign he runs by, where he reads them as he plays, while nothing else speaks (order 135, ADR 0114, feel's file).
  const read = feel?.read(p, shown, scene.signs, lang, fingers(), state.steps, state.banner, !!(bubble || panel || state.finished) || state.mode != "play", barRows, padKit?.rects() ?? []);
  // What a screen reader hears: a bubble's words, or a shout in the talk panel (a boss's line was said as it came), or a sign's.
  const heard = bubble ? bubble.lines : panel && sung ? sung : read;
  // By its whole words (order 60: a boss's lines may be broken differently from frame to frame where they stand).
  const nearKey = heard ? heard.join(" ") : null;
  if (nearKey !== state.nearSign) {
    state.nearSign = nearKey;
    if (heard) say(heard.join(" "));
  }

  // Blinking after a hit (`render/feel.ts` draws the rest of it over him); sitting, a little lower, on the
  // bench or the sledge; lying back on the sledge, he is the level's to draw.
  const seen = p.loaded || p.ducking ? 0 : state.alpha * (1 - state.fade);
  const seated = p.sitting || p.riding;
  const body = seated ? { ...shown, y: shown.y + 3 } : shown;
  const by = feel?.rests(lang) ?? t;
  const lift = bench !== null && feel ? feel.clears(shown.x + PLAYER.w / 2, shown.y) : 0;
  const hint =
    door && !fingers() && !speaking && !frozen() && !state.bubble
      ? { x: shown.x + PLAYER.w / 2, y: shown.y, text: `↑  ${door.soon && !scene.map ? t.locked : t.goIn}` }
      : bench !== null && !fingers() && !bubble && lift !== null
        ? { x: shown.x + PLAYER.w / 2, y: shown.y - lift, text: `↑  ${by.sit}` }
        : lesson && !fingers() && !bubble
          ? { x: shown.x + PLAYER.w / 2, y: shown.y, text: `↓  ${shieldKit?.SHIELD_WORDS[lang].shield}` }
          : null;
  const shownBubble = door && !speaking && !state.bubble ? null : bubble;
  // Fitted to the screen and clear of the bar and the pad (order 60, feel's file); the place's name keeps off it.
  const said = shownBubble && feel ? feel.settle(shownBubble, shown, barRows, padKit?.rects() ?? []) : null;
  const o = sceneOverlay(state, shown, sky, look());
  drawOverlay({
    ...o,
    // The kit's snow kept off the stretch he reads (order 96, feel's file).
    snow: feel?.snow(o.snow, p) ?? o.snow,
    banner: plated(state.banner, said?.plates),
    world: p.map,
    boards: scene.boards,
    // Drawn by `render/feel.ts` from his frames (order 23), once it is here.
    player: { body, walk: seated ? 0 : state.walk, alpha: feel ? 0 : seen, phase: sky.phase, look: look() },
    hint,
    bubble: said ?? shownBubble,
    marker: state.goal && !state.goal.door ? { x: state.goal.x, y: p.map.surfaceBelow(state.goal.x, Math.min(state.goal.y, p.map.height - TILE)) ?? p.map.height } : null
  });
  panel?.();
  feel?.him(p, body, seated ? 0 : state.walk, sky.phase, look(), seen);
  feel?.fore(scene.def, sky.phase, drawn.banner, !!shownBubble || !!p.sitting);
  if (!shownBubble) feel?.hint(hint);
  drawFlight();
  follows(door ?? (bench !== null ? benchStop : null), !touch && state.moved && state.steps > state.helpUntil); // on a touch screen the pad puts its note away (`noteTurn`)
  // The touch pad's button says what up does here: go in at a door, sit at a bench.
  const label = !door && bench !== null ? by.sitButton : t.enter;
  if (enterButton.textContent !== label) {
    enterButton.textContent = label;
    enterButton.setAttribute("aria-label", label);
  }
  if (touch) inHand(p);
  hud();
  feel?.hud(p, scene.map);
}
/** What the pad's enter button stands for at a bench. */
const benchStop = { id: "bench" };

/**
 * The place's name, on a dark plate, so it reads over any sky: there in full from the first frame,
 * fading out after about two and a half seconds (with reduced motion it simply goes). Never over a
 * bubble (`keep`, its plates: order 60, a sign's words at a level's start on a phone on its side): it
 * waits until the words have gone.
 */
function plated(b: typeof state.banner, keep?: Rect[]) {
  drawn.banner = null;
  // Not behind the pause's card or the broken one (order 78): its age is in steps, so it comes back as it was.
  if (!b || halting.halt) return null;
  // At the first visit the opening card comes up with the map's plate: the plate waits until the card has gone (order 42). And
  // at Langkaia's until Loki has (order 128).
  if (story?.isConnected || feel?.holds()) {
    b.since = state.steps;
    return null;
  }
  const age = state.steps - b.since;
  const alpha = bannerAlpha(age);
  if (alpha <= 0) return null;
  // Below the header, however many rows it has wrapped to; or, if something is there, right under it.
  const bar = header.getBoundingClientRect().bottom - stage.getBoundingClientRect().top;
  const half = Math.round(fontPx() * 1.25);
  let words = false;
  for (const top of [Math.max(Math.min(110, view.cssH * 0.18), bar + fontPx() * 2.4), bar + half + 6]) {
    const r = platedRect(b, top);
    if (covers(r)) continue;
    if (keep?.some((k) => meets(r, k))) {
      words = true;
      continue;
    }
    drawn.banner = r;
    return { title: b.title, sub: b.sub, alpha, plate: true, top };
  }
  // A bubble's words stand where it would: it waits until they have gone (order 60).
  if (words) {
    b.since = state.steps;
    return null;
  }
  // It never covers him, an enemy or something to take (order 21): with nowhere to stand, it has gone.
  state.banner = null;
  return null;
}

/** The story's opening card while it is up (order 27), which the place's name waits for. */
let story: HTMLElement | null | undefined;

/** What the page drew where, for `?debug` (order 21's measuring, `tools/glance/hand.ts`). */
const drawn: { banner: Rect | null } = { banner: null };

/** A world rectangle on the screen, in CSS pixels. */
const onScreen = (x: number, y: number, w: number, h: number): Rect => ({ x: sx(x), y: sy(y), w: w * unit(), h: h * unit() });
const meets = (a: Rect, b: Rect) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

/** Whether a rectangle of the screen (CSS pixels) is over him, an enemy, something thrown, or something to take. */
function covers(r: Rect): boolean {
  if (meets(r, onScreen(shown.x - 2, shown.y - 4, PLAYER.w + 4, PLAYER.h + 4))) return true;
  const p = scene.play;
  // Enemies are drawn a quarter larger than a kept box: two pixels round it is the picture.
  for (const e of p.enemies) if (e.alive && meets(r, onScreen(e.x - e.w / 2 - 2, e.y - e.h - 3, e.w + 4, e.h + 3))) return true;
  for (const s of p.shots) if (meets(r, onScreen(s.x - 4, s.y - 4, 8, 8))) return true;
  for (const c of p.skilling) if (c.at === null && meets(r, onScreen(c.box.x, c.box.y, c.box.w, c.box.h))) return true;
  const boxes = [p.cheese?.at === null ? p.cheese.box : null, p.bracteateAt === null ? p.bracteate : null, p.runeAt === null ? p.rune : null];
  return boxes.some((b) => b && meets(r, onScreen(b.x, b.y, b.w, b.h)));
}

/** On a touch screen, once a frame: the bar, the pad and the help line's note (`render/pad.ts`, order 21). */
function inHand(p: Play) {
  padKit?.frame(p, {
    // The bar stays as in play while paused (order 85): the pause's button under the thumb that pressed it, nothing unfolding. On its
    // side, over a level's every card, too (order 97: the pad's file).
    level: mode === "scene" && !scene.map && (!state.card || state.card === "paused") && !fetching,
    on: mode === "scene" && !state.card && !fetching,
    still: frozen() || state.finished || !!state.flight || !!p.loaded || state.mode !== "play",
    shown,
    spoken: !!(drawn.banner || state.nearSign || feel?.words()),
    noteUntil: state.helpUntil,
    steps: state.steps
  });
}

/** The rune on its way from the level to its slot in the header, on the text canvas (`render/dusk.ts`, in feel's file). */
function drawFlight() {
  const f = state.flight;
  // Where it goes, worked out in feel's file (order 109, for the first script's room: the same places).
  if (f) feelFile?.flightTo(f.from, Math.min(1, (state.steps - f.since) / FLIGHT_STEPS), runeSlots[scene.def.rune], stage, scene.def.rune);
}

/**
 * The hold after a stomp or a hit (order 78, ADR 0061, amending 0040): the steps the loop still lets pass without stepping the game
 * (time stops; presses wait, kept by the input until the game steps again), and whether the picture is the held step's, drawn whole
 * and the camera still, until the game steps again. Not while the encore's band plays: its notes are scheduled ahead by the level's
 * clock, and a stop would put the beat out (`game/tune.ts`).
 */
let stopped = 0;
let holding = false;
/** The steps given the game since the last frame, for the record (order 78's readout; order 90's, `render/light.ts`). */
let given = 0;
/**
 * Light on the phone (order 90, ADR 0072, `render/light.ts`, a file of its own fetched as the page starts and never waited for): the
 * record of every frame, `?perf`, the pause's "how it ran" card, the idle screens' rest and what wakes it, the screen kept awake in
 * play, and the quality ladder. Until it comes, every frame is drawn at full quality, as before.
 */
let lit: Light | null = null;

/** The loop's step (`?debug&film` steps by it too, order 83). */
const tick = () => {
  if (!halting.go()) return;
  // Held: a stop's steps count down; a moment's go by its own clock, and a press cuts it short (order 83, feel's file).
  // Under nought (order 150): a talk was left with a move, and this step is the game's.
  if (stopped > 0 && (stopped = feel?.wait(stopped, input) ?? stopped - 1) >= 0) return;
  given++;
  if (mode === "maze" && maze) {
    input.pollPad(0.35);
    maze.step();
    input.endStep();
  } else if (scene) {
    stepOnce();
    stopped = feel?.stop() ?? 0;
    // Not while the encore's band plays: no stop, and a life's beat just begun is dropped (order 83), the cut as it was.
    if (scene.def.music?.woke?.() != null) stopped = feel?.unheld() ?? 0;
    holding = stopped > 0;
  }
};
/** Him between his last two steps and the camera easing after him: what the loop does before it draws (and `?debug&film` without the drawing). */
function aimed(a: number, elapsed: number) {
  const p = scene.play;
  // Held, paused or broken, the game takes no step: the picture is its last step whole, not between it and the one before, and the
  // camera still, but in a moment (order 83): a life's beat draws him where he was hit, a boss's entrance eases on to its arena.
  const held = holding || halting.held;
  if (held) a = 1;
  blend(shown, p.body, before, a);
  const ridden = rideShown(p.def.carriers, p.t, a, p.body, shown);
  camera(held ? feel?.held(shown, elapsed, !!halting.halt) ?? 0 : elapsed, false);
  // The newest state drawn (order 92, `game/newest.ts`): after a press, the step that took it whole and a lead easing back to the blend;
  // the camera keeps the blend. Not on a carrier (he is drawn on its whole pixels) nor while held.
  if (ON.lead && feelFile && !held && !ridden && state.mode === "play") Object.assign(shown, feelFile.drawnAt(p.body, before, a, state.steps - tookAt, p.map));
  return a;
}
const draw = (a: number, elapsed: number, gap = elapsed, now?: number) => {
  const t0 = performance.now();
  if (mode === "maze" && maze) {
    maze.render(a, elapsed);
    mound?.hud();
  } else render(aimed(a, elapsed));
  // Press to draw (order 92): the press's event to this frame's time, the first frame to draw the step that took it.
  lit?.drew(now!); // stepped by hand (`__game.draw`), no time: not clocked
  lit?.frame(gap, performance.now() - t0, given);
  given = 0;
};
const loop = createLoop(tick, draw, showBroken, () => lit?.rest() ?? 0);
/** What came or changed while the page rested is drawn at once (order 90). */
const woken = () => loop.wake();
void import("./render/light").then(
  (m) =>
    void ((lit = m.light({
      params,
      lang,
      stage,
      finish: finishEl,
      held: input.held,
      screen: () => (mode === "maze" ? "maze" : !scene || fetching || loading ? "away" : halting.halt ? "halt" : state.card ? "card" : scene.map ? "map" : "play"),
      place: () => (mode === "maze" ? "jernhaugen" : scene?.def.id ?? null),
      name: nameOf,
      // On the map: a walk to a click, a fade, the place's name fading, the helmet, the feather, a flight, a word bubble (`game/rest.ts`).
      moving: () => !!(state.goal || state.feather || state.arrive || state.flight || state.bubble || state.fade || state.mode !== "play" || (state.banner && Math.abs(state.steps - state.banner.since - 150) < 20)),
      shown: () => shown,
      wake: woken,
      pad
    })),
    woken(),
    early.splice(0).forEach(([e, f]) => fell(e, f))),
  fell
);

// The walk to a click, as the page settles (order 90: out of the first script, before a first click).
idle(() => void walking().catch(fell));

// Pointing at a plain link lights up its door in the game.
for (const link of links) {
  const on = () => (state.highlight = scene?.doors.find((d) => d.id === link.id) ?? null);
  const off = () => state.highlight?.id === link.id && (state.highlight = null);
  link.el.addEventListener("mouseenter", on);
  link.el.addEventListener("mouseleave", off);
  link.el.addEventListener("focus", on);
  link.el.addEventListener("blur", off);
}

// Clicking or tapping sends him there: into a door, or just along the ground.
wirePointer(stage, () => scene?.doors ?? [], state, {
  active: () => state.mode === "play" && mode === "scene",
  walk: (at, door) =>
    void walking().then((m) => {
      if (frozen() || state.finished || state.flight) return;
      state.goal = m.walkTo(at, door, scene.play.map.width, state.steps);
      state.moved = true;
    }, fell)
});

// T steps through every sky and back to the real one; R starts the level again (M, the sound, is wired by the kit).
wireSkyKey(() => scene.skies, state, t.skies, () => mode === "scene");
onKey("KeyR", () => mode === "scene" && !scene.map && (state.card === "over" || state.card === "paused" || !state.finished) && restartLevel());

// The header link to the maze keeps its address for visitors without JavaScript; with it, a click goes in.
links.find((l) => l.id === "maze")?.el.addEventListener("click", (e) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
  e.preventDefault();
  if (mode === "maze" || loading) return;
  intoMaze();
});

// ---------------------------------------------------------------------------------------------
// Arriving. The address says where, when it names a scene. Otherwise: from the front page (`?from=oslo`)
// he steps out of the Opera's door in level 1 the first time, or onto the map at the furthest open
// station once there is progress, with the helmet moment; from the maze's own site (`?from=maze`) at
// the mound's stop; and with no word, on the map if there is progress, in level 1 if not.

const from = params.get("from");
const levelParam = params.get("level");
const debugLevel = debug && levelParam && [...BUILT, ENCORE_STOP].some((l) => l.id === levelParam) ? levelParam : null;
if (levelParam && !debugLevel && location.hash !== MAZE_HASH) history.replaceState(null, "", location.pathname + location.search + MAZE_HASH); // ?level=<n>: the maze at that level

/** `?debug&auto`: the page plays the level's scripted route from the tests, for looking at (the routes are `?debug`'s to fetch). */
let auto: ((p: Play) => PlayIntent | null) | null = null;

/** One frame with nothing blended and the camera settled on him: what a stepped page shows. */
function still() {
  if (mode !== "scene" || !scene) return;
  Object.assign(shown, scene.play.body);
  rideShown(scene.play.def.carriers, scene.play.t, 1, scene.play.body, shown);
  camera(0, true);
  render(1);
}

/** Where he arrives, the level's code if it is not here yet, and then the game runs. */
async function start() {
  if (debugging) {
    // `?debug&safe=…` (order 37): a pretended notch and home bar, which no browser here has, set before the first scene lays
    // out its pad, its bar and its cards.
    (await debugging).pretendSafe(params.get("safe"));
    harness = (await debugging).readHarness(params);
    asked = (await debugging).askedDay(params);
    pretend = (await debugging).debugProgress(params);
    if (pretend) progress = pretend;
    readFeather();
  }
  const started = hasProgress(progress);
  const furthest = ORDER[furthestOpen(progress, ORDER, BUILT.length)];
  let first: string;
  let firstAt: string | undefined;
  if (location.hash === MAZE_HASH) {
    first = "kart";
    firstAt = "maze";
  } else if (debugLevel) first = debugLevel;
  else if (ROUTES.includes(location.hash.slice(1))) first = location.hash.slice(1);
  else if (from === "maze") {
    first = "kart";
    firstAt = "maze";
  } else if (from === "oslo" || !started) {
    first = started ? "kart" : BUILT[0].id;
    firstAt = started ? furthest : undefined;
  } else {
    first = "kart";
    firstAt = furthest;
  }
  if (first !== "kart" && !levelOpen(first)) {
    first = "kart";
    firstAt = furthest;
  }
  // The story's first page (order 158, ADR 0160): for whoever has nothing here, and over all of it. The game begins when it goes, or without it.
  // Once also for whoever has runes from before there was a story, as he comes to the map (order 159, ADR 0167).
  let late = false;
  const page = (debug ? params.has("first") : (started ? first === "kart" && firstAt !== "maze" : first === BUILT[0].id) && !["story", "run", ...(started ? [] : ["progress", "quay"])].some((k) => store.get(`viking.${k}`)))
    ? (started && void fetchLevel(BUILT[0].id).catch(() => undefined), import("./page/first")).then((m) => m.tells({ lang, calm: view.reduced, late: () => late, sound: (v) => sfx.voice(v), shows: debug }), () => null)
    : null;
  // The scripted routes for `?debug&auto` are fetched alongside the level, not after it, so a
  // stepped page has both before it steps.
  // The scripted player itself comes with them, on demand: no visitor's first script carries it.
  const route = debugging && params.has("auto") ? debugging.then((d) => d.autoRoute(first)).catch(() => null) : null;
  let failedAtStart: string | null = null;
  const need = needed(first);
  if (need) {
    if (first !== "kart") showFetching(first);
    try {
      await need;
    } catch {
      if (first !== "kart") {
        failedAtStart = first;
        first = "kart";
        firstAt = furthest;
      }
    }
    showFetching(null);
  }
  // The map's look, when he starts on the map after all (it is bare if it does not come).
  if (first === "kart") await needed("kart")?.catch(() => undefined);
  const scripted = await route;
  openScene(first, firstAt);
  if (location.hash !== MAZE_HASH) history.replaceState(null, "", location.pathname + location.search + `#${first}`);
  if (failedAtStart) showLoadFailed(failedAtStart);
  if (scripted && !scene.map) auto = scripted;

  // The helmet moment: out of the Opera's door in level 1, or at a station on the map. In level 1 he
  // stands at the start, a step clear of the door he came out of, which closes behind him: so his
  // first press of up is a jump, not the way home.
  if (from === "oslo" && !view.reduced) {
    const home = !scene.map ? scene.doors.find((d) => d.id === "home") ?? null : null;
    state.arrive = { t: 0, off: null, door: home };
    state.alpha = 0;
    if (home) home.open = true;
  }
  dropParam(params, "from");

  // Back from a door that leads off the page: stand outside it again, with nothing frozen or held.
  const cameBackBy = doorLeftBy(LAST_DOOR, scene.doors);
  if (cameBackBy) standAt(cameBackBy);
  window.addEventListener("pageshow", (e) => e.persisted && reopen(state, scene.doors, input));

  // ?x=<art px>[&y=<art px>] drops him at that x, on the first thing to stand on at or below y, so a reviewer can start anywhere.
  if (params.has("x")) {
    const x = Number(params.get("x"));
    const y = Number(params.get("y") ?? 0);
    const at = Number.isFinite(x) ? scene.play.map.surfaceBelow(x, Number.isFinite(y) ? y : 0) : null;
    // Over water (a raft, a ferry) there is no ground below: with a y he is put there, and falls onto what moves under him.
    if (at !== null) place(x, at);
    else if (Number.isFinite(x) && params.has("y") && Number.isFinite(y)) {
      place(x, y);
      scene.play.body.onGround = false;
    }
  }

  // Half a second, no more: whoever has come to play is not kept waiting for a story. (At the address to look at it by, longer.)
  // (Read to its end, it is the same morning down here, whatever the clock says.)
  if (await (await Promise.race([page, new Promise<null>((r) => setTimeout(r, debug ? 4000 : 500, null))]))?.gone) scene.map ? void import("./page/retell").then((m) => m.joins()) : (scene.skies = skyControl("day", now));
  late = true;
  launch({ stage, layout, still, loop, harness, input, step: () => (mode === "maze" && maze ? maze.step() : stepOnce()) });
  // `?debug&steps=N&broken` / `&paused`: the card a step or a draw that threw puts up, or the pause's (order 78), to look at; the stepped
  // page has no loop to throw in, nor a pause.
  if (harness && params.has("broken")) (showBroken(null, true), still());
  if (harness && params.has("paused")) (pause(true), still());
  // `?debug&perf` (how much one frame draws) and `?debug&where` (where a world point is on the screen), once drawn.
  // In the mound the maze's own aids say when its picture is drawn (order 36).
  if (debugging && location.hash !== MAZE_HASH) void debugging.then((d) => d.afterStart(params, still, help));
  if (location.hash === MAZE_HASH) sync();
}
void start();

if (debugging)
  void debugging.then((d) =>
    d.expose({
      // The scene, him as drawn and the maze, as they are now (order 106: `debug.ts` makes `body`, `level`, `play`, `shown`, `doors` and
      // `maze` of them, for the first script's room).
      now: () => [scene, shown, maze],
      state,
      drawn,
      words: () => feel?.words(),
      view,
      input,
      sfx,
      step: stepOnce,
      frame: loop.frame,
      tick,
      aim: aimed,
      draw,
      still,
      /** What a resize does (the stage's observer), for a headless browser that delivers none: lays out and, stepped, draws again. */
      layout: () => (layout(), harness && still()),
      progress: () => progress,
      fresh,
      card: showCard,
      pause: () => (pause(true), still())
    })
  );
