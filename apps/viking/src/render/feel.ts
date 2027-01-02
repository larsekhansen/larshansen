import { carrierDrawn, carrierShown, liftPeriod, untilStop, type CarrierDef } from "@larshansen/pixelkit/carrier";
/** The snappy body (order 71): the page has it from here, with the rest of feel's file, before its first scene opens. */
export { SNAPPY } from "@larshansen/pixelkit/snappy";
import { RULES, SNAPPY, without } from "@larshansen/pixelkit/snappy";
let asked: typeof SNAPPY | undefined;
/**
 * The body the page plays when the snappy one is chosen: the snappy body, but under `?debug` with any of order 89's rules turned off by
 * the address (`&corner=0`, `&ledge=0`, `&apex=0`, `&clock=0`; all four, the snappy body as it was before order 89). Made once a visit.
 */
export const snappyFor = (q: URLSearchParams) => (asked ??= ((off) => (off.length ? without(SNAPPY, off) : SNAPPY))(q.has("debug") ? RULES.filter((r) => q.get(r) === "0") : []));
import { HOIST_STEPS, POLE } from "@larshansen/pixelkit/checkpoint";
import { MOVE, PLAYER, TILE } from "@larshansen/pixelkit/config";
import { R, ctx, target as setTarget, view } from "@larshansen/pixelkit/paint";
import { COIN, DUST, ENEMY, FEATHER, FLAG, FOOD, FOREST, INK, LAMP, METAL, PALETTE, ROLES, SHIMMER, SNOW, STAND, SWEATER, WHITE } from "@larshansen/pixelkit/palette";
import { playerPixels, type Look } from "@larshansen/pixelkit/person";
import { feelOf, type Body } from "@larshansen/pixelkit/physics";
import { RANK, createSfx as kitSfx, type Rank, type Sfx, type SfxName, type SfxOptions, type Voice } from "@larshansen/pixelkit/sfx";
import { gainOf, keepVolume, readSettings, readVolume, type Part } from "../game/settings";
import { mono, whereOf } from "../game/score/pan";
import { hushed, musicHook, musicOff, stinging, voices } from "../game/score/heard";
import { FONT, boardWidth, bubble, bubbleEdge, fontPx, safeSides, snap, sx, sy, textCtx, unit } from "@larshansen/pixelkit/text";
import { timedPhase } from "@larshansen/pixelkit/timed";
import type { Phase } from "@larshansen/pixelkit/oslo";
import type { LevelDef, View } from "../levels/types";
import { airOf, hazeOf } from "./haze";
import { PLATE_PAD, besideBoss, fitLine, placed, platesOf, roomAcross } from "./say";
import { HAND, PITCH, PLATE, TAIL, cellNow, hintFrame, lettered, plateHOf, plateWOf, tell, tellAhead } from "./lettering";
import { NAME, NEAR, blockAt, homeOf, isAt, isTurned, needs, reader, wholeOf, type Place, type Room, type Type, type Up } from "./read";
import { bannerAlpha } from "./banner";
import { openWayIn, wayIn } from "./wayin";
import type { Rect } from "../game/frame";
import { WINDUP, untilThrow, type Enemy, type Shot } from "../game/enemies";
import { HEARTS, bossAwake, cannonArc, elapsedMs, fullHearts, runeFree, type Events, type Play } from "../game/play";
import { createBack } from "../alive/back";
import { createPulse, pulseOf } from "../alive/pulse";
import { held, wireSettings } from "../alive/setup";
import { wirePadPause } from "../alive/padpause";
import { LINE_Y, stationX } from "../levels/kart";
import { drawBracteate } from "./actors";
import type { Pad } from "./pad";
import { LOOKS, drawCheese, drawSkilling } from "./pickups";
import { BREATH_AFTER, DEEP_FALL, LEAN_STRIDE, LEAST_STEPS, MARGIN, MOTION94, TOP_SPEED, dressed, motionFrame, outOfWalls, worn } from "../alive/him";
import { pixels, type Frame } from "../alive/frames";
import { shadows } from "../alive/shadows";
import { BREAK, drawBreak, struckOf, type Broken } from "../alive/death";
import { NEON_A, glam, glows, leanFor } from "../alive/glamour";
import { NATURAL, drawnLook, naturalName } from "../alive/natural";
import { createQuay } from "../alive/quay";
import { createCompany } from "../alive/company";
import { ring as glamour } from "../alive/ring";
import { HEELS } from "../alive/foes";
import { noteNotice } from "../alive/notice";
import { SOUND_LISTS, drawChimes, resetChimes, stepChimes } from "../alive/chimes";
import { forced, noteTurns } from "../alive/parts";
import { lean, outlined } from "./sprite";
import { ENCORE, STORY } from "../game/story";
import type { Progress } from "../game/progress";
import { fillFinish, quietCard, keptAs, type CardResult } from "./finish";
export { OVER_WORDS, overSaid } from "./finish";
import { invasion } from "../alive/invasion";
import { into, tidy } from "../alive/shelf";
import { DRESSED, agesOver, ahead, drawGlitter, drawRing, drawWorn, farWorn, flagsAt, forget, heard, hourOf, lateWorn, overheadOf, runeUp } from "../alive/dressed";
import "../alive/wardrobe";
import { LIGHTS, TALL96, snowBehind } from "../alive/upright";
import { drawLangkaiaAnswers } from "../alive/langkaiaanswers";
import { FIRST, dress, fallen, inWet, noteLamps, noteWindows, onHim, skyDressed } from "../alive/falling";
import { heaven as heavenOf } from "../alive/heavens";
import { glide, glideOn } from "./glide";
import { langkaiaFalls } from "../alive/falls";
import { drawFoeLook } from "../alive/foes";
import { BLOW99, clock } from "../alive/parts";
import * as rest from "../alive/rests";
import { rests } from "../alive/rests";
import { bench, bracteate, bracteateOutline, cheese, feather, flag, runeStone, sheep, skiPole, skilling } from "../alive/things";
import { DEPTH } from "./backdrop";
import { fjord, lap } from "../alive/depth";
import { LAP } from "./tiles";
import { waterTop } from "../alive/water";
import { EDGE_AGAIN, EDGE_IN_THE_DARK, edgesAgain, noEdges } from "../alive/ground";
import "../alive/props";
import { drawFore } from "../alive/fore";
import { LANGKAIA_BAND, drawBand } from "../alive/band";
import { LANGKAIA_MID, MID, RISE, drawMidground, midHaze } from "../alive/midground";
import { BETWEEN, LANGKAIA_BETWEEN, betweenHaze, drawBetween } from "../alive/between";
import { LANGKAIA_AIR, drawAirBack, drawAirFar, drawAirMid, drawAirNear, snowOff, type Air } from "../alive/air";
import { skirt, skirtSpans, soften, floorAt, stand as standing, streetAt, streetRest, type Stand } from "../alive/rise";
import { follow, type Bounds, type Focus } from "@larshansen/pixelkit/camera";
import type { TileMap } from "@larshansen/pixelkit/tilemap";
import { resetAnswers, stepAnswers } from "../alive/answers";
import { createMoments, ENTRANCE, threatNear, type Pose } from "../alive/moments";
import { falling, ready, type Box, type Device } from "../alive/gifts";
import { createZone, frameArena, lookUp, padSides, setOut, settleX } from "../alive/arena";
import { quality } from "../view";
import { FIGHT95, arrowFor, backCut, createLead, leadOf, movedBy, seated, threats, wayOf } from "../alive/lead";
import { WIDE, closerView, lookDown, type Less } from "../alive/closer";
import type { Input } from "@larshansen/pixelkit/input";
// The kit's synth comes in this file (order 33): the page's first script holds only a stand-in that forwards to it. Since order 116 the
// synth `main.ts` makes here is kept, so the settings card can set its volumes (`setVolume`).
let made: Sfx | null = null;
export const createSfx = (o: SfxOptions) => (made = kitSfx(o));
// The page's hand (order 72, `game/hand.ts`) and footsteps by his stride (the kit's `strideSteps`), here for the first script's room
// (ADR 0035): every first scene waits for this file, and without it he plays the classic body with the kit's own intent and footsteps.
import { handIntent as hand } from "../game/hand";
/** The hand's intent (`game/hand.ts`); none while the settings card is up on the map, so nothing moves him under it (order 112). */
/**
 * The page's input as the hand reads it, for a pad's pause (order 113, `alive/padpause.ts`): as the pause goes, what the pad holds is
 * read and let go (`letGo`), so it must be let go and pressed again to count; `due` if the hand had not been read yet.
 */
const hands: { input: Parameters<typeof hand>[0] | null; due: boolean } = { input: null, due: false };
const letGo = () => (hands.input ? (hands.input.pollPad(), hands.input.clear()) : (hands.due = true));
export const handIntent: typeof hand = (input, atDoor) => {
  hands.input = input;
  // A pause went before the page had read the hand once (a kept run brought back under the pause card): let go of it all now.
  if (held.on || hands.due) input.clear();
  hands.due = false;
  return hand(input, atDoor);
};
// The newest state drawn (order 92, `game/newest.ts`): with feel's file, out of the first script; until it comes, the blend.
export { drawnAt } from "../game/newest";
import { createKeeper } from "../game/hand";
/** A jump pressed while the page holds him, for his first step of his own: the snappy body's (`game/hand.ts`). */
export const keeper = createKeeper();
// The page's own drawing after dusk and of the rune's flight (order 33), where the reduced-motion test can draw it.
export { afterDark, barRunes, runeFlight } from "./dusk";

/**
 * The rune on its way from where it was taken (`at`, world pixels) to its slot in the bar, `k` of the way (`runeFlight`): its places on
 * the stage worked out here since order 109 (they were the page's: the first script's room), the same places.
 */
export function flightTo(at: { x: number; y: number }, k: number, slot: Element | undefined, stage: Element, rune: number) {
  const s = slot?.getBoundingClientRect();
  const st = stage.getBoundingClientRect();
  const from = { x: sx(at.x), y: sy(at.y) };
  runeFlight(textCtx(), k, from, s ? { x: s.left + s.width / 2 - st.left, y: s.top + s.height / 2 - st.top } : from, rune, unit());
}
/** The game's own letters (order 91, ADR 0073): put on as the file comes (`install`), the page's own words with them (order 102). */
export { install as letter, lettered, boardRowsOf, cellNow } from "./lettering";
// A sky for each place (order 82, ADR 0064): the painter of a level's own sky in an hour, which the page gives `beginLayers`.
/** A place's own sky in an hour (`alive/heavens.ts`), its clouds in the place's light, and the far layers after it (order 124). */
export const heaven: typeof heavenOf = (def, phase, snow) => {
  const own = skyDressed(() => heavenOf(def, phase, snow), def as LevelDef, phase);
  // On its side what he has hung in the sky (order 136) stands on the kit's own, in place of its northern lights; upright the tall sky asks for it.
  const above = overheadOf(def as LevelDef);
  above?.hour(phase === "night");
  const over = view.h <= view.w && phase === "night" ? above : null;
  // (Its own blue comes higher up than it did, where the kit's shimmer was: a coin before the plain dark there is hardly seen.)
  if (over) return (sky, t, horizon) => (drawSky({ ...sky, aurora: false }, t, horizon, Math.round(view.h * 0.3)), void overhead(def as LevelDef, 0));
  return own && ((sky, t, horizon, low) => skyDressed(() => own(sky, t, horizon, low)));
};
/** What he has hung over a level, as its flags stand now (order 136). */
function overhead(def: LevelDef, top: number): boolean {
  const p = ground.p;
  const over = overheadOf(def);
  if (!over || !p || p.def.id !== def.id) return false;
  return over.draw(agesOver(def, p.raisedAt, p.t, bossAwake(p)), p.t, view.reduced || quality.rung < 3, top);
}
LIGHTS.on = (phase) => phase === "night" && !!ground.p && !!overheadOf(ground.p.def)?.low;
LIGHTS.draw = (v, top) => v.sky.phase === "night" && !!ground.p && overhead(ground.p.def, top);
import { drawSky } from "@larshansen/pixelkit/sky";
import { runeFlight, shotsOf, struck } from "./dusk";

// The frames (order 23): the shared enemies and the small things are drawn from them once this file is here; the
// fjord's water is a plane that recedes.
Object.assign(LOOKS, {
  enemy: drawFoeLook,
  skilling,
  cheese,
  bench: (x: number, bottom: number, sitting: boolean) => void (ground.p?.def.art.bench?.(x, bottom) || (bench(x, bottom, sitting && !rests.board), rest.draw(x, bottom))),
  bracteate,
  bracteateOutline,
  rune: runeStone,
  sheep,
  flag,
  pole: skiPole,
  // Drawn only while it falls to him: his bubble at the mound waits for its moment (order 109, `alive/gifts.ts`).
  feather: (x: number, y: number, gold: boolean) => ((falling.kind = gold ? "gold" : "feather"), feather(x, y, gold))
});
// The page's speech bubbles (a sign's words, a boss's, his own, the key at a door) with a thin line of the game's dark round them (order
// 42): on white snow or a cloud a bubble had no edge. The kit's bubble has none unless a page asks; the front page never does.
bubbleEdge.color = INK;
DEPTH.fjord = fjord;
LAP.at = lap;
// The water's top drawn as a material (order 88): lighter where it meets the air, ripples, deeper below.
LAP.top = waterTop;

// Felt at a glance (order 19, ADR 0040): every event answers at once, where it happened, in its role's
// colour (ADR 0039), with a sound, and with a still answer under reduced motion. This file is the answers:
// what the page draws and plays when the rules say something happened. It never touches the rules: it
// reads the play and its events, and draws and sounds. It comes in a file of its own, fetched with the
// first scene, since the first script has no room for it.
//
// What it keeps is fixed in size and made once: forty particles (plain rectangles), six rings, four sounds
// waiting their turn. Nothing it does in a frame makes anything new.

/** Loki's borrowed tells (order 29) and whose voice each has: the troll's growl, the plough's rev, the serpent's rear. */
const ENCORE_TELLS: Record<string, VoiceName> = { club: "growl", rev: "rev", ring: "rear" };

/**
 * How long the game stops after a hit (his, a boss's, the troll's) and after a stomp, in steps of 1/60 s (order 78, ADR 0061; until
 * then a hit held the picture only, four steps, and a stomp not at all). The page's loop does not step the game for these (time
 * stops, the picture holds, presses wait): the rules, the bots, the routes and the run files never see it. Kept with reduced motion: a
 * stillness, not a motion. Undo: `HOLDS = { hit: 0, stomp: 0 }` (no hold at all).
 */
export const HOLDS = { hit: 4, stomp: 3 };
/** A hit's hold (the longest), as the tests name it. */
export const HOLD = HOLDS.hit;
/** Particles alive at once, at most. */
export const PARTICLES = 40;

/**
 * The view's shake (order 94, G19, ADR 0076; a fixed offset of 1 to 3 art pixels held 6 steps until then): each blow's amplitude (art
 * pixels) and the steps it decays to nothing over, along the way of the blow (a stomp, a long fall's landing and a boss's slam down, a
 * hurt away from what struck him). The camera alone moves: the bar and the pad are the page's, over the picture, and never do. Off with
 * reduced motion; two blows at once never add (the larger stands, `jolt` in `createFeel`).
 */
export const SHAKES = { stomp: { amp: 2, steps: 8 }, land: { amp: 1, steps: 6 }, hurt: { amp: 2, steps: 8 }, slam: { amp: 3, steps: 10 } } as const;
/** The steps of one swing of a shake: it goes the way of the blow, swings back past rest after two steps, and settles. */
export const SHAKE_PERIOD = 8;
/**
 * A shake's offset along its way `k` steps after the blow (whole art pixels): its amplitude falling straight to nothing over its steps,
 * swinging back once over `SHAKE_PERIOD`. Held at its first while the game is held after the blow (the steps do not move), as the old
 * offset was.
 */
export function shakeAt(amp: number, steps: number, k: number): number {
  if (k < 0 || k >= steps) return 0;
  const v = amp * (1 - k / steps) * Math.cos((2 * Math.PI * k) / SHAKE_PERIOD);
  return Math.sign(v) * Math.round(Math.abs(v)) || 0;
}

// --- Sounds -----------------------------------------------------------------------------------------

/**
 * Every event's sound, from the kit's synth (its tones and noise). Neighbours are told apart with eyes
 * shut: a hit falls (a square and a burst of noise), a stomp is a thump with a squeak up, a block is a high
 * metallic clang, a dud stomp two dry ticks with no noise at all. The test holds them apart.
 */
/**
 * A click for a phone's speaker (order 78): the low voices (a thud, a landing, a boss hit, a carrier's stop, a statue's grind) had
 * nearly all their energy under 250 Hz (`tools/review/o70/sounds.md`), which a phone's speaker hardly plays. A short, quiet tick of
 * noise to 3 kHz over their start is heard there; the sine bubbles and the serpent's rise have a quiet partial two octaves up instead.
 * Undo: the `CLICK(...)` parts and those partials out of `VOICES` (the kit's own, `bright` in `SFX_OPTS`).
 */
const CLICK = (vol: number, delay = 0): Voice => ["n", 3200, 1400, 0.018, vol, delay];

/**
 * `?debug&mix=0` (order 93, ADR 0075): the mix as order 92 left it, to hear the two side by side: its level, no low cut on the
 * effects, no carve, the kit's depths and coin, the swan's hiss as it was. The voices' ranks and the cap's stealing stay.
 */
export const MIX92 = typeof location !== "undefined" && ((q) => q.has("debug") && q.get("mix") === "0")(new URLSearchParams(location.search));
/**
 * `?debug&mix=115` (order 116, ADR 0097): the sounds as order 115 left them, to hear the two side by side: the door, the gate and the
 * thud without their body, the step, the landings and the ledge's rattle as quiet as they were. `mix=0` too.
 */
export const MIX115 = MIX92 || (typeof location !== "undefined" && ((q) => q.has("debug") && q.get("mix") === "115")(new URLSearchParams(location.search)));
/** Decibels as a factor. */
const dB = (d: number) => 10 ** (d / 20);
/**
 * A body for a phone's speaker (order 116, #210, ADR 0097): the door, the gate and the thud had 94 to 97 % of their energy under
 * 250 Hz, where a phone's speaker plays almost nothing. Each gets its own boom's fourth and sixth harmonics, sliding with it (as his
 * voice's harmonics carry a fundamental the speaker cannot play, ADR 0089), quieter than the boom: about 30 % of its energy over 250 Hz,
 * as the cannon has, the kit's loudest low sound. Undo: these out (and `named` in `SFX_OPTS`).
 */
export const DOOR_BODY: readonly Voice[] = [["t", "sine", 440, 240, 0.25, 0.075], ["t", "sine", 660, 360, 0.2, 0.05]];
export const GATE_BODY: readonly Voice[] = [["t", "sine", 360, 200, 0.3, 0.05], ["t", "sine", 540, 300, 0.25, 0.03]];
const THUD_BODY: readonly Voice[] = MIX115 ? [] : [["t", "sine", 440, 180, 0.18, 0.07], ["t", "sine", 660, 270, 0.15, 0.05]];
/**
 * Order 119 (#415 item 2, ADR 0099): the same for the four left, 84 to 92 % under 250 Hz: the stone (the kit's, which the maze plays
 * in this page), the arrival, the boss's hit and the glug. Each its own boom's harmonics sliding with it: the stone's and the boss's
 * hit's second and third (their boom is 220 to 130 Hz, a triangle), the arrival's fourth and sixth (140 to 90), the glug's second
 * (its two gulps, 240 and 200 down an octave; its fourths were there). About 30 % over 250 Hz each. `?debug&mix=118`: as before.
 */
export const MIX118 = MIX115 || (typeof location !== "undefined" && ((q) => q.has("debug") && q.get("mix") === "118")(new URLSearchParams(location.search)));
export const STONE_BODY: readonly Voice[] = [["t", "sine", 440, 260, 0.14, 0.1], ["t", "sine", 660, 390, 0.12, 0.065]];
const ARRIVE_BODY: readonly Voice[] = MIX118 ? [] : [["t", "sine", 560, 360, 0.12, 0.055], ["t", "sine", 840, 540, 0.1, 0.036]];
const HIT_BODY: readonly Voice[] = MIX118 ? [] : [["t", "sine", 440, 260, 0.14, 0.075], ["t", "sine", 880, 520, 0.1, 0.038]];
const GLUG_BODY: readonly Voice[] = MIX118 ? [] : [["t", "sine", 480, 240, 0.1, 0.08], ["t", "sine", 400, 200, 0.12, 0.064, 0.1]];
/**
 * Each in its family (order 116, #211, ADR 0097): the step, the landings and a ledge's rattle were 14 to 19 dB under the middle of
 * their family (`tools/hear.ts --table`), heard by nobody on a phone. Each brought to about 11.5 dB under it: the step and the kit's
 * landing louder by the kit's `named`, the page's landing and the rattle here. Undo: each 0.
 */
export const LOUDER = MIX115 ? { step: 0, land: 0, rattle: 0 } : { step: 6, land: 2.5, rattle: 7.7 };

/**
 * His throat (order 107, ADR 0089): one voice for him in every sound he makes, calm and low, a closed vowel between "ø" and "u", its
 * first formant near 500 Hz and its second near 1,000. The synth has no band-pass on a tone, so the vowel is built as a voice's formants
 * are heard: the harmonics of a low fundamental (95 to 165 Hz) that fall in each formant, each a sine sliding with the fundamental so
 * they stay its harmonics, the nearest at the formant's weight and the next at half. The fundamental itself is not played: a phone
 * plays nothing under 250 Hz, and the ear hears it from its harmonics' spacing, as on a telephone. Undo: the voices built of it out of
 * `VOICES` (and their calls in `react`).
 */
export const THROAT: readonly (readonly [hz: number, weight: number])[] = [
  [500, 1],
  [1000, 0.45]
];
/** A vowel of his throat on `f0` sliding to `f1` over `dur`, `vol` its loudest harmonic's. */
export function vowel(f0: number, f1: number, dur: number, vol: number, delay = 0): Voice[] {
  const out: Voice[] = [];
  for (const [hz, w] of THROAT) {
    const n = Math.max(2, Math.round(hz / f0));
    const m = hz / f0 > n ? n + 1 : n - 1;
    out.push(["t", "sine", n * f0, n * f1, dur, vol * w, delay], ["t", "sine", m * f0, m * f1, dur, vol * w * 0.5, delay]);
  }
  return out;
}

export const VOICES = {
  hurt: [["t", "square", 330, 110, 0.18, 0.12], ["n", 1500, 200, 0.12, 0.2]],
  stomp: [["n", 800, 150, 0.06, 0.25], ["t", "square", 220, 440, 0.07, 0.1]],
  block: [["t", "square", 1320, 1180, 0.05, 0.08], ["t", "triangle", 990, 960, 0.2, 0.16, 0.01], ["n", 7000, 4000, 0.05, 0.1]],
  dud: [["t", "triangle", 1760, 1760, 0.035, 0.14], ["t", "triangle", 1760, 1760, 0.035, 0.1, 0.07]],
  bossHit: [["t", "triangle", 220, 130, 0.14, 0.3], ["n", 600, 150, 0.06, 0.15], ["t", "square", 660, 330, 0.12, 0.06], CLICK(0.12), ...HIT_BODY],
  throw: [["n", 900, 4000, 0.13, 0.12]],
  land: [["n", 500, 100, 0.07, 0.25 * dB(LOUDER.land)], CLICK(0.08 * dB(LOUDER.land))],
  thud: [["t", "sine", 110, 45, 0.18, 0.35], ["n", 400, 70, 0.12, 0.32], CLICK(0.14), ...THUD_BODY],
  splash: [["n", 2200, 200, 0.28, 0.45]],
  // The ski pole's rush with the snappy body (order 72): the kit's dash (a hiss from 6 kHz down to 1.2 kHz, 0.14 s, made for the
  // classic body's dash of ten steps) in four fifths of the time, as his dash is: eight steps.
  quickDash: [["n", 6000, 1200, 0.112, 0.18]],
  pit: [["n", 1800, 120, 0.45, 0.2], ["t", "sine", 523, 131, 0.45, 0.12]],
  lifeLost: [["t", "triangle", 294, 294, 0.16, 0.2], ["t", "triangle", 220, 220, 0.16, 0.2, 0.16], ["t", "triangle", 147, 140, 0.4, 0.22, 0.32]],
  heart: [["t", "triangle", 784, 784, 0.07, 0.14]],
  rise: [["t", "sine", 1047, 1047, 0.06, 0.1], ["t", "sine", 1568, 1568, 0.12, 0.1, 0.06]],
  tick: [["t", "sine", 1319, 1319, 0.04, 0.1], ["t", "sine", 1976, 1976, 0.09, 0.09, 0.04]],
  pole: [["n", 3000, 9000, 0.14, 0.1], ["t", "triangle", 1047, 2093, 0.16, 0.14, 0.08]],
  feather: [["t", "sine", 2093, 2093, 0.08, 0.08], ["t", "sine", 2637, 2637, 0.08, 0.08, 0.08], ["t", "sine", 3136, 3136, 0.2, 0.08, 0.16]],
  rattle: [0, 0.07, 0.14].map((d): Voice => ["n", 600, 500, 0.03, 0.1 * dB(LOUDER.rattle), d]),
  crumble: [["n", 1400, 150, 0.2, 0.2], ["t", "triangle", 180, 90, 0.12, 0.12]],
  glug: [["t", "sine", 240, 120, 0.1, 0.22], ["t", "sine", 200, 100, 0.12, 0.18, 0.1], ["t", "sine", 960, 480, 0.1, 0.04], ["t", "sine", 800, 400, 0.12, 0.035, 0.1], ...GLUG_BODY],
  arrive: [["n", 900, 200, 0.1, 0.16], ["t", "sine", 140, 90, 0.12, 0.2], CLICK(0.08), ...ARRIVE_BODY],
  leave: [["t", "sine", 880, 880, 0.14, 0.12], ["t", "sine", 659, 659, 0.24, 0.12, 0.16]],
  wake: [["n", 300, 120, 0.32, 0.22], ["t", "sawtooth", 70, 60, 0.32, 0.07], CLICK(0.08)],
  freeze: [["t", "triangle", 420, 400, 0.05, 0.22], ["n", 2400, 900, 0.03, 0.14]],
  // The swan's warning (order 93: 3.5 dB louder, 3 LU or more over the serpent's fight at its lowest tenth, as order 80 measured it).
  hiss: [["n", 5200, 2400, 0.3, MIX92 ? 0.1 : 0.15]],
  rear: [["n", 1500, 6000, 0.5, 0.1], ["t", "sine", 160, 330, 0.5, 0.1], ["t", "sine", 640, 1320, 0.5, 0.025]],
  honk: [["t", "square", 392, 330, 0.1, 0.1], ["t", "square", 392, 330, 0.16, 0.1, 0.13]],
  // They answer him (order 149): a gull's long call, three falling squeals, each shorter; a pigeon's wings, four claps going up. The guard's
  // heels are the statue's `freeze`: one hard clack.
  cry: ([[0, 0.2], [0.27, 0.15], [0.47, 0.11]] as const).flatMap(([d, len]): Voice[] => [["t", "triangle", 1180, 1560, 0.05, 0.075, d], ["t", "triangle", 1560, 980, len, 0.075, d + 0.05], ["n", 3400, 2200, len, 0.012, d + 0.05]]),
  wings: [0, 0.06, 0.125, 0.195].map((d, i): Voice => ["n", 1900 - 200 * i, 420, 0.032, 0.085 - 0.012 * i, d]),
  growl: [["t", "sawtooth", 70, 130, 0.7, 0.12]],
  rev: [["t", "sawtooth", 90, 240, 0.9, 0.09], ["n", 300, 1200, 0.9, 0.08]],
  open: [["t", "triangle", 523, 523, 0.1, 0.18], ["t", "triangle", 784, 784, 0.1, 0.18, 0.1], ["t", "triangle", 1047, 1047, 0.3, 0.18, 0.2]],
  stone: [["t", "sine", 2093, 2093, 0.06, 0.08], ["t", "sine", 2637, 2637, 0.06, 0.08, 0.06], ["t", "sine", 3136, 3136, 0.14, 0.08, 0.12]],
  // The glamour's stings (order 27), made here, quiet, no tune: an invader turning on him (two square blips, rising); a
  // stomp breaking the glamour (a glittering arpeggio downwards, under the stomp's thump); a boss's arrival (a low chord
  // swelling); a line cleared, its glamour lifted (four soft notes climbing).
  neon: [["t", "square", 660, 990, 0.06, 0.04], ["t", "square", 990, 1480, 0.08, 0.04, 0.06]],
  unglam: [["t", "triangle", 2093, 2093, 0.05, 0.05], ["t", "triangle", 1661, 1661, 0.05, 0.05, 0.04], ["t", "triangle", 1319, 1319, 0.05, 0.05, 0.08], ["t", "triangle", 988, 988, 0.1, 0.05, 0.12]],
  headliner: [["t", "sawtooth", 82, 82, 0.6, 0.04], ["t", "sawtooth", 123, 123, 0.6, 0.035], ["t", "square", 165, 330, 0.6, 0.025]],
  // A gift's sting (order 109, ADR 0091): the theme's own notes rising, D, A, B (the Dorian sixth, its proud lift) and the high D held over
  // the open fifth under it (the fiddle's drone), soft; the same for every gift, so it is learned as "you got something".
  gift: [["t", "triangle", 587, 587, 0.09, 0.1], ["t", "triangle", 880, 880, 0.09, 0.1, 0.09], ["t", "triangle", 988, 988, 0.09, 0.1, 0.18], ["t", "triangle", 1175, 1175, 0.6, 0.11, 0.27], ["t", "sine", 587, 587, 0.7, 0.05, 0.27], ["t", "sine", 880, 880, 0.7, 0.035, 0.27]],
  lifted: [["t", "sine", 392, 392, 0.1, 0.07], ["t", "sine", 523, 523, 0.1, 0.07, 0.1], ["t", "sine", 659, 659, 0.1, 0.07, 0.2], ["t", "sine", 784, 784, 0.3, 0.07, 0.3]],
  // The encore's stings (order 29), made here from the same synth, quiet, no tune: Loki strikes a pose (one chord, struck once,
  // a fifth over a low root); the jaws snap up out of the ring (noise and a falling bite); a piece of his glamour knocked off
  // (the stomp's glitter, slower, lower); the stage's lights going plain as he walks off (a soft tone sinking, a breath of
  // noise under it).
  stab: [["t", "sawtooth", 147, 147, 0.22, 0.045], ["t", "sawtooth", 220, 220, 0.22, 0.04], ["t", "square", 294, 294, 0.18, 0.025]],
  snap: [["n", 3200, 700, 0.09, 0.2], ["t", "square", 520, 160, 0.09, 0.09]],
  piece: [["t", "triangle", 1568, 1568, 0.06, 0.05], ["t", "triangle", 1175, 1175, 0.06, 0.05, 0.06], ["t", "triangle", 880, 880, 0.12, 0.05, 0.12]],
  houselights: [["t", "sine", 523, 262, 0.7, 0.07], ["n", 900, 300, 0.5, 0.04, 0.1]],
  // His voice (order 107, ADR 0089), each in takes that differ in pitch and length (`TAKES`), all of his throat (`vowel`): a breath of
  // effort on a held high jump or a dash (a puff of breath, then a short "hø" rising a little); a grunt when he is hurt (a catch of
  // breath, then "uh" falling); a lower one when he lands from a great height; a sigh on a lost life, under its three notes.
  effort1: [["n", 2600, 900, 0.12, 0.045], ...vowel(125, 133, 0.1, 0.05, 0.02)],
  effort2: [["n", 2400, 800, 0.14, 0.04], ...vowel(117, 122, 0.12, 0.05, 0.03)],
  effort3: [["n", 2800, 1000, 0.1, 0.045], ...vowel(132, 142, 0.08, 0.045, 0.015)],
  grunt1: [["n", 1800, 500, 0.05, 0.045], ...vowel(140, 115, 0.14, 0.05)],
  grunt2: [["n", 1700, 450, 0.06, 0.04], ...vowel(131, 104, 0.17, 0.046)],
  grunt3: [["n", 1900, 550, 0.045, 0.045], ...vowel(148, 125, 0.12, 0.05)],
  oof1: [...vowel(100, 85, 0.17, 0.045), ["n", 1100, 380, 0.16, 0.022, 0.03]],
  oof2: [...vowel(95, 80, 0.2, 0.042), ["n", 1000, 350, 0.19, 0.022, 0.04]],
  oof3: [...vowel(106, 92, 0.14, 0.045), ["n", 1200, 400, 0.14, 0.022, 0.025]],
  sigh1: [["n", 1500, 420, 0.6, 0.025, 0.12], ...vowel(118, 88, 0.5, 0.025, 0.14)],
  sigh2: [["n", 1400, 400, 0.7, 0.023, 0.12], ...vowel(110, 80, 0.6, 0.023, 0.15)],
  // Talk blips (order 107, ADR 0089): while a line in a speaker's own voice comes, a blip every few letters, two takes a speaker (a
  // letter's vowel or not chooses). The hero low and soft (his throat, higher, short); the raven dry and clicking; Loki bright and glam
  // (a square and a saw a fifth apart); the troll from its growl, the plough from its rev, the serpent from its hiss, each lifted over
  // 250 Hz. The narrator (hints, what a boss is doing) has none. In play only Loki speaks in his own voice (`SPOKEN`): the others' are
  // here for the listening page and for when they speak.
  blipHero1: vowel(150, 146, 0.055, 0.035),
  blipHero2: vowel(165, 158, 0.05, 0.035),
  blipRaven1: [["n", 6000, 2600, 0.014, 0.08], ["t", "square", 880, 700, 0.022, 0.022]],
  blipRaven2: [["n", 5200, 2200, 0.014, 0.08], ["t", "square", 760, 620, 0.022, 0.022]],
  blipLoki1: [["t", "square", 660, 680, 0.06, 0.035], ["t", "sawtooth", 990, 1020, 0.05, 0.018]],
  blipLoki2: [["t", "square", 784, 808, 0.06, 0.035], ["t", "sawtooth", 1175, 1210, 0.05, 0.018]],
  blipTroll1: [["t", "sawtooth", 270, 235, 0.07, 0.045], ["n", 900, 400, 0.05, 0.035]],
  blipTroll2: [["t", "sawtooth", 300, 260, 0.07, 0.045], ["n", 900, 400, 0.05, 0.035]],
  blipPlough1: [["t", "sawtooth", 300, 420, 0.06, 0.04], ["n", 1200, 2400, 0.05, 0.03]],
  blipPlough2: [["t", "sawtooth", 340, 470, 0.06, 0.04], ["n", 1200, 2400, 0.05, 0.03]],
  blipSerpent1: [["n", 5200, 3000, 0.06, 0.06], ["t", "sine", 700, 880, 0.045, 0.02]],
  blipSerpent2: [["n", 4600, 2600, 0.06, 0.06], ["t", "sine", 620, 780, 0.045, 0.02]],
  // The interface (order 107, ADR 0089): a soft click when a button is pressed (a card's, the map's Feel, Walk and Help, the pause, the
  // sound switch), a lighter tick when keys or the gamepad move between a card's buttons. Of the same family: a breath of noise and a
  // short triangle, high and quiet.
  press: [["n", 4200, 1800, 0.016, 0.06], ["t", "triangle", 1400, 1250, 0.03, 0.035]],
  move: [["t", "triangle", 2100, 2050, 0.022, 0.03]]
} satisfies Record<string, readonly Voice[]>;
export type VoiceName = keyof typeof VOICES;

/**
 * The voices that repeat and so vary a little each time (order 78, ADR 0061): a hit, a stomp, a block, a throw, the landings, water and
 * pits, the dash's rush, the ledges, the pads, the carriers' stops, the statues, the swans, the bosses' hits and tells. Not the stings
 * (the glamour's and the encore's), not the encore's tune, not the chimes and notes that mean one thing (a station opening, a flag's
 * tick, a heart filled). Undo: an empty set (or `vary: false` in `SFX_OPTS`).
 */
export const VARIED = new Set<VoiceName>(["hurt", "stomp", "block", "throw", "land", "thud", "splash", "quickDash", "pit", "rattle", "crumble", "glug", "arrive", "wake", "freeze", "hiss", "honk", "cry", "wings", "bossHit", "growl", "rev", "rear"]);

/**
 * His voice's and the blips' takes (order 107, ADR 0089): each sound's alternates, played in turn, each varied a little more by the
 * synth (`VARIED`): a repeated sound is never the same twice (A2.3, order 78's rule).
 */
export const TAKES = {
  effort: ["effort1", "effort2", "effort3"],
  grunt: ["grunt1", "grunt2", "grunt3"],
  oof: ["oof1", "oof2", "oof3"],
  sigh: ["sigh1", "sigh2"],
  hero: ["blipHero1", "blipHero2"],
  raven: ["blipRaven1", "blipRaven2"],
  loki: ["blipLoki1", "blipLoki2"],
  troll: ["blipTroll1", "blipTroll2"],
  plough: ["blipPlough1", "blipPlough2"],
  serpent: ["blipSerpent1", "blipSerpent2"]
} as const satisfies Record<string, readonly VoiceName[]>;
/** Who may speak in his own voice, with blips (order 107): the narrator is not one. */
export type Speaker = "hero" | "raven" | "loki" | "troll" | "plough" | "serpent";
/** His own voice (order 107): the cap's world rank, below his own events and a boss's, so it never takes a hit's or a stomp's place. */
export const HIS_VOICE: readonly VoiceName[] = [...TAKES.effort, ...TAKES.grunt, ...TAKES.oof, ...TAKES.sigh];
/** The blips and the interface (order 107): the cap's music rank, below the world's too, so a blip never takes a warning's place. */
export const UNDER: readonly VoiceName[] = [...TAKES.hero, ...TAKES.raven, ...TAKES.loki, ...TAKES.troll, ...TAKES.plough, ...TAKES.serpent, "press", "move"];
for (const n of [...HIS_VOICE, ...UNDER]) VARIED.add(n);
/**
 * His voice, few (order 107): an effort at most once in `gap` steps (five seconds), on a jump still held and rising `held` steps after
 * it left the ground (a plain hop is let go sooner and is cut), or a dash; never on every jump.
 */
export const EFFORT = { gap: 300, held: 10 };
/** A landing voiced (order 107): from higher than five tiles, his lower grunt with the thud (whose own is three). */
export const FALL_VOICED = 5 * TILE;
/** Talk blips (order 107): one every `gap` steps (and two more every other), one for every `per` letters, at least `least`, at most `most`. */
export const BLIPS = { gap: 6, per: 9, least: 3, most: 5 };
/** A blip's take: the line's letter where it falls a vowel, the first; else the second. */
export const blipTake = (text: string, n: number) => (/[aeiouyæøå]/i.test(text[n * BLIPS.per] ?? "") ? 0 : 1);
/** How many blips a line has. */
export const blipsOf = (text: string) => Math.max(BLIPS.least, Math.min(BLIPS.most, Math.round(text.replace(/\s/g, "").length / BLIPS.per)));

/**
 * The page's voices the music ducks under (order 80, ADR 0062; with the kit's `DUCKS`): what happens to him (a hit, a fall, a life
 * lost), what he does that counts (a stomp, a block), the tells and arrivals of what turns on him (a statue, a swan, the bosses'
 * growl, rev and rear, the encore's stings) and a station opening. Not what comes all the time: his steps, jumps, landings (a hard
 * landing too: four to seven a minute, it made Gamlebyen's music pump) and dashes, the carriers coming and going, a flag's tick, a
 * heart, the coins (the kit's). The encore's band is not ducked at all (`heard.ts`).
 */
export const DUCKED: readonly VoiceName[] = ["hurt", "stomp", "bossHit", "block", "splash", "pit", "lifeLost", "crumble", "wake", "hiss", "honk", "growl", "rev", "rear", "headliner", "stab", "snap", "open", "lifted"];

/**
 * The page's voices of the world (order 93, ADR 0075): when the cap is full they give way before his own and a boss's (the rest of
 * `VOICES`), and take from the music and the bed. What the world does by itself: a throw, a carrier's stop and start, a ledge's
 * warning and its going, a pad sinking, a statue waking or freezing, a swan's warning and its coming, a gull's
 * cry, a pigeon's wings, an invader turning on him, the map's station and stone and line 2 opening, a flag's tick, and the card's glamour lifted.
 */
export const WORLDLY: readonly VoiceName[] = ["throw", "arrive", "leave", "rattle", "crumble", "glug", "wake", "freeze", "hiss", "honk", "cry", "wings", "neon", "open", "stone", "rise", "tick", "lifted"];

/**
 * The mix (order 93, ADR 0075; `tools/review/o93/`): how deep the music ducks under each sound, dB (#230), by the cap's ranks. His
 * own and a boss's keep the kit's full 6 (and the swan's hiss, a warning); the world's 4 (a ledge crumbling, a statue waking, a swan
 * coming, line 2 opening, the glamour lifted, the kit's stone), the carve taking the rest in the sound's own band; the coin 1 (the
 * kit's 2), brighter (`MIX_COIN`); the kit's stomp its 2.
 */
const WORLD_DUCKED: readonly VoiceName[] = ["crumble", "wake", "honk", "open", "lifted"];
/** What he plays himself (order 134): the music leans back a little for each note, so that the tune is his while he plays it. */
export const CHIME_DUCK = -3;
export const DUCK_DEPTH = new Map<SfxName | readonly Voice[], number>([["coin", -1], ["stone", -4], ...WORLD_DUCKED.map((n) => [VOICES[n] as readonly Voice[], -4] as const), ...SOUND_LISTS.map((l) => [l, CHIME_DUCK] as const)]);
/** The carve: 9 dB out of the music round a ducking sound's own pitch, an octave wide (a peaking filter's Q 1.4), back over 0.15 s. */
export const MIX_CARVE = { db: -9, q: 1.4, release: 0.15 };
/** The coin, brighter: the kit's triangle at its own 0.18 and a sine an octave over it at 0.14, for a phone's speaker. */
export const MIX_COIN = { vol: 0.18, octave: 0.14 };
/** The effects' low cut, Hz: their booms under it are what no phone plays and what the limiter took; the music's bass untouched. */
export const MIX_CUT = 150;
/**
 * The limiter's threshold, dB (the kit's -6): 4 dB louder, the encore's loudest moment (its tune with a jump, a hit and a cannon at
 * once) came through at -1.0 dBFS at the kit's; half a decibel lower holds it at -1.1 (`hear.ts --check`).
 */
export const MIX_LIMIT = -6.5;

/**
 * The viking page's synth (order 78, ADR 0061): heard louder than the front page and the maze (`level`, toward a handheld level; the
 * kit's limiter holds what piles up), a click on the kit's low sounds for a phone's speaker (`bright`), and the repeated sounds varied.
 * Since order 79 (ADR 0062) a music bus for the score and the places' beds (`music`); since order 80 the bus ducks under a key sound
 * (`duck`: `DUCKED` and the kit's `DUCKS`; how far and how fast, the kit's `DUCK`).
 * Since order 93 the cap's ranks for the page's own voices (`rank`: `WORLDLY` the world's, the rest his own and a boss's), and the mix
 * (ADR 0075): 4 dB louder (a minute of play -17 LUFS as a phone plays it), the effects' low cut (`fxCut`), the carve (`carve`), a
 * depth per sound (`depth`), the brighter coin (`coin`), the limiter's threshold half a decibel lower (`limit`); none under
 * `?debug&mix=0`.
 * Undo, each in one line: `level` out (the kit's 0.14), `bright: false`, `vary: false`, `music: false` (no music, no beds), `duck: false`,
 * `rank` out (every voice his own); order 93's mix: `28` back to `24` and `fxCut`, `carve`, `depth`, `coin`,
 * `limit` each out.
 */
/**
 * The volumes in effect (order 116, ADR 0097), in steps of ten: as kept (`game/settings.ts`), or for the visit
 * `?debug&volumes=<music>,<effects>` (each 0 to 10).
 */
const steps = ((): Record<Part, number> => {
  const q = typeof location === "undefined" ? null : new URLSearchParams(location.search);
  const asked = q?.has("debug") ? (q.get("volumes") ?? "").split(",").map((v) => (/^\d+$/.test(v) ? Math.min(10, Number(v)) : NaN)) : [];
  return { music: asked[0] >= 0 ? asked[0] : readVolume("music"), effects: asked[1] >= 0 ? asked[1] : readVolume("effects") };
})();
/** A part's volume in effect, in steps of ten (the settings card's rows). */
export const volumeNow = (part: Part) => steps[part];
/**
 * A part's volume set (order 116): kept, and the synth's moved there by a short ramp; the music's only where it plays (with the choice
 * "effects only" the synth's music is at nothing, and comes up to its volume when the music is on again: `musicHook`).
 */
export function setVolume(part: Part, step: number) {
  steps[part] = step;
  keepVolume(part, step);
  if (part === "effects" || !musicOff) made?.volume?.(part, gainOf(step));
}
musicHook.on = (off) => made?.volume?.("music", off ? 0 : gainOf(steps.music));

export const SFX_OPTS = {
  level: 0.14 * 10 ** ((MIX92 ? 24 : 28) / 20),
  bright: true,
  vary: true,
  music: true,
  duck: new Set(DUCKED.map((n) => VOICES[n])),
  rank: new Map<readonly Voice[], Rank>([...[...WORLDLY, ...HIS_VOICE].map((n) => [VOICES[n] as readonly Voice[], RANK.world] as const), ...UNDER.map((n) => [VOICES[n] as readonly Voice[], RANK.music] as const), ...SOUND_LISTS.map((l) => [l, RANK.bed] as const)]),
  ...(MIX92 ? {} : { fxCut: MIX_CUT, carve: MIX_CARVE, depth: DUCK_DEPTH, coin: MIX_COIN, limit: MIX_LIMIT }),
  volumes: { music: gainOf(steps.music), effects: gainOf(steps.effects) },
  // "Effects only": an iPhone lets the player's own music go on (order 149, #204). Undo: this line.
  mixes: () => musicOff,
  ...(MIX115 ? {} : { named: { door: { body: DOOR_BODY }, gate: { body: GATE_BODY }, step: { db: LOUDER.step }, land: { db: LOUDER.land }, ...(MIX118 ? {} : { stone: { body: STONE_BODY } }) } })
} satisfies SfxOptions;

/**
 * The page's events and the sound each one makes: its own voice here, or the kit's named sound (the page
 * plays those as before). For the table in `tools/review/o19/` and the test that holds them apart.
 */
export const SOUND_OF: Record<string, VoiceName | `kit:${string}`> = {
  hit: "hurt",
  stomp: "stomp",
  "boss stomped": "bossHit",
  "dud stomp": "dud",
  skilling: "kit:coin",
  cheese: "kit:life",
  bracteate: "kit:gold",
  feather: "feather",
  pole: "pole",
  "shield given": "kit:fanfare",
  "shield blocks": "block",
  "dash, the snappy body's": "quickDash",
  "flag up": "kit:flag",
  "flag's tick": "tick",
  bench: "kit:bench",
  "heart filled": "heart",
  rune: "kit:pickup",
  "hard landing": "thud",
  water: "splash",
  pit: "pit",
  "life lost": "lifeLost",
  "game over": "kit:over",
  "ledge about to go": "rattle",
  "ledge goes": "crumble",
  "pad starts to sink": "glug",
  "carrier arrives": "arrive",
  "carrier about to leave": "leave",
  "hook comes in to a landing": "arrive",
  "hook turns at a landing": "leave",
  "statue wakes": "wake",
  "statue freezes": "freeze",
  "thrower throws": "throw",
  "gull cries": "cry",
  "pigeon flies up": "wings",
  "guard's heels": "freeze",
  "swan turns": "hiss",
  "swan comes": "honk",
  "door opens": "kit:door",
  "troll's tell": "growl",
  "troll pulls up its spruce": "crumble",
  "troll throws it": "throw",
  "the trunk comes down": "thud",
  "plough's tell": "rev",
  "plough tips its blade": "rev",
  "plough throws the snow": "throw",
  "the snow comes down": "thud",
  "plough through the bank": "crumble",
  "serpent's tell": "rear",
  "boss hit": "bossHit",
  "boss beaten": "kit:fanfare",
  "station opens": "open",
  "stone arrives": "stone",
  "line 2 opens": "rise",
  "invader turns on him": "neon",
  "glamour breaks": "unglam",
  "boss arrives": "headliner",
  "line's glamour lifted": "lifted",
  "Loki's club raised (the troll's tell)": "growl",
  "Loki revs (the plough's tell)": "rev",
  "Loki's ring (the serpent's tell)": "rear",
  "Loki poses": "stab",
  "the jaws come up": "snap",
  "a piece of his glamour off": "piece",
  "a stretch he had dressed up, itself again": "piece",
  "the stage goes plain": "houselights",
  // Order 107 (ADR 0089): his voice (each the first of its takes), Loki's talk blips, the interface.
  "his effort (a held high jump, a dash)": "effort1",
  "his grunt (hurt)": "grunt1",
  "his lower grunt (a landing from a great height)": "oof1",
  "his sigh (a life lost)": "sigh1",
  "Loki says a line (his talk blips)": "blipLoki1",
  "a button pressed": "press",
  "keys or the gamepad move between a card's buttons": "move"
};

// --- Particles and rings: fixed pools ----------------------------------------------------------------

const px = new Float32Array(PARTICLES);
const py = new Float32Array(PARTICLES);
const pvx = new Float32Array(PARTICLES);
const pvy = new Float32Array(PARTICLES);
const pg = new Float32Array(PARTICLES);
const plife = new Int16Array(PARTICLES);
const psize = new Uint8Array(PARTICLES);
const pcol: string[] = Array.from({ length: PARTICLES }, () => "");

/** A particle: the slot of one burnt out, or of the one with least life left. */
/**
 * True while a carrier that stops on its way stands at one of its stops by its own timetable: a lift waiting at either end,
 * a train or a raft at one of its `stops` (order 71: never from its drawn place's rounding; a raft bobs while it waits).
 */
export function resting(d: CarrierDef, t: number): boolean {
  if (d.kind === "lift") {
    const travel = Math.ceil((d.bottom - d.top) / d.speed);
    const period = liftPeriod(d);
    const k = (((t + (d.offset ?? 0)) % period) + period) % period;
    return k < d.wait || (k >= d.wait + travel && k < 2 * d.wait + travel);
  }
  return d.kind === "path" && !!d.stops?.some((_, i) => untilStop(d, i, t) === 0);
}

/** A lift or a train that stands and will set off within two thirds of a second (order 19; its own function since order 118, for its fair test). */
export const leavingSoon = (d: CarrierDef, t: number) => (d.kind === "lift" || (d.kind === "path" && !!d.stops?.length)) && resting(d, t) && !resting(d, t + 40);

/**
 * How much faster than the classic body's his own time runs (order 72): 1 for the classic body, `K` (1.25) for the snappy one, whose
 * arcs are the classic ones run through in four fifths of the steps (ADR 0059). What answers his own motion keeps his pace by it.
 */
export const paceOf = (b: Body) => feelOf(b).move.run / MOVE.run;
/** His speed at landing (px a step) over which a landing sounds and kicks up dust: from a drop of about 11 px with either body. */
export const SOFT_LANDING = 3;

/** The play feel's answers were last given (`reset`, `before`): where the footsteps ask what is under his feet (order 73). */
const ground: { p: Play | null } = { p: null };

/**
 * His own speed over the ground (order 73), for his footsteps: his speed less a belt's where the ground carries him, and none where his
 * keys have no grip (the inrun) or he is carried (on the sledge). Asked of the play feel was last given, when it is his body's.
 */
export function ownSpeed(b: Body): number {
  const p = ground.p;
  if (!p || p.body !== b) return b.vx;
  if (p.riding) return 0;
  const sf = b.onGround && p.def.surfaceAt ? p.def.surfaceAt(b.x + PLAYER.w / 2, b.y + PLAYER.h, p.t) : null;
  return !sf ? b.vx : sf.grip > 0 ? b.vx - (sf.belt ?? 0) : 0;
}

/**
 * Footsteps by his stride (order 72; the page hands it to the kit's `afterStep` as its `steps`): the walk counted as the kit's
 * `footsteps` counts it, the first footstep as there, seven steps into a walk, and then one every 22.4 px he walks (fourteen steps of the
 * classic body's full run). With the classic body at a full run that is every fourteen steps still, on the same steps; the snappy body's
 * fall with his feet, every 11.2 of its steps; a slower walk's further apart. Since order 73 by his own speed (`ownSpeed`): none while
 * he sits on the sledge or slides down the inrun, and on a belt by what he walks on it, with either body.
 */
export function strideSteps(state: { walk: number; stride?: number }, b: Body, sfx: Pick<Sfx, "play">) {
  const own = Math.abs(ownSpeed(b));
  const walking = b.onGround && own > 0.2;
  const stride = 14 * MOVE.run;
  state.walk = walking ? state.walk + 1 : 0;
  if (state.walk < 7) state.stride = 0;
  else if (state.walk === 7) sfx.play("step");
  // (A hair under the stride, so a sum of fourteen steps of 1.6 px is a stride whichever way its last bit rounds.)
  else if ((state.stride = (state.stride ?? 0) + own) > stride - 1e-6) {
    state.stride -= stride;
    sfx.play("step");
  }
}

function spark(x: number, y: number, vx: number, vy: number, life: number, c: string, size = 1, g = 0.03) {
  let k = 0;
  let least = 1e9;
  for (let i = 0; i < PARTICLES; i++) {
    if (plife[i] <= 0) {
      k = i;
      break;
    }
    if (plife[i] < least) {
      least = plife[i];
      k = i;
    }
  }
  px[k] = x;
  py[k] = y;
  pvx[k] = vx;
  pvy[k] = vy;
  pg[k] = g;
  plife[k] = life;
  psize[k] = size;
  pcol[k] = c;
}

/** `n` particles out from (x, y) in a ring, at `speed`, two colours taking turns. */
function burst(x: number, y: number, n: number, speed: number, life: number, a: string, b = a, g = 0.03, size = 1) {
  if (view.reduced) return;
  for (let k = 0; k < n; k++) {
    const ang = (k / n) * Math.PI * 2 + 0.3;
    spark(x, y, Math.cos(ang) * speed, Math.sin(ang) * speed - 0.15, life, k % 2 ? b : a, size, g);
  }
}

/** How many particles are alive (for the tests and the perf line). */
export function particlesAlive(): number {
  let n = 0;
  for (let i = 0; i < PARTICLES; i++) if (plife[i] > 0) n++;
  return n;
}

/** The pools' arrays, for the test that nothing new is made. */
export const pools = { px, py, plife, pcol };

// --- The alert: a "!" over what has just turned on him (order 22) ---------------------------------------

const ALERTS = 4;
/** What each "!" stands over: an enemy (by its index), the troll, or the boss; and the step it came. */
const alertKind = new Int8Array(ALERTS);
const alertIdx = new Int16Array(ALERTS);
const alertAt = new Int32Array(ALERTS).fill(-9999);
/** A boss's "!" whose waking its entrance holds (order 115, #266): it goes by the entrance's own clock while held. */
const alertHeld = new Uint8Array(ALERTS);
/** How long the "!" stands over it, in steps; how long it swells and shrinks (twice) as it comes (order 23). */
export const ALERT_STEPS = 40;
export const ALERT_PULSE = 24;
let alertNext = 0;
/** A "!" over what has just turned on him: an enemy (`kind` 0, by index), the troll (1) or the boss (2). */
function alert(kind: number, idx: number, now: number, held = false) {
  const k = alertNext++ % ALERTS;
  alertKind[k] = kind;
  alertIdx[k] = idx;
  alertAt[k] = now;
  alertHeld[k] = held ? 1 : 0;
}
/**
 * The age a boss's "!" is drawn at where its entrance holds the game (order 115, #266): while held, the entrance's own held steps (it
 * springs up and swells twice as the camera shows the boss, then stands, full, through the rest of the hold, as the plate goes on by
 * the same clock); after it, its last steps standing (`age`, the game's steps since it came, past its swelling). It was drawn at its first
 * frame, a stub of two pixels, for the whole held second.
 */
export function heldAlertAge(age: number, held: number | null): number {
  return held !== null ? Math.min(held, ALERT_PULSE) : age + ALERT_PULSE;
}
/** How big the "!" is `age` steps after it came: it springs up, swells and shrinks twice, and stands (still, full, with reduced motion). */
export function alertSize(age: number, reduced: boolean): number {
  if (reduced) return 1;
  const up = Math.min(1, (age + 1) / 3);
  return age < ALERT_PULSE ? up * (1 + 0.45 * Math.abs(Math.sin((age / (ALERT_PULSE / 2)) * Math.PI))) : 1;
}
/**
 * The "!": a red bar and dot with a dark edge all round, `h` of its full height (wider as it swells), its foot at (x, y). Since order 42
 * three pixels wide (five as it swells), its dot two pixels tall under a one-pixel gap: two wide, its dot a pixel and its foot open, it read
 * as a thin bar on snow and stone. Its colours are the warning's (ADR 0044).
 */
function bang(x: number, y: number, h: number) {
  const n = Math.max(1, Math.round(7 * h));
  const w = h > 1.25 ? 5 : 3;
  const l = x - (w >> 1);
  R(l - 1, y - n - 1, w + 2, n + 2, ENEMY.line);
  R(l, y - n, w, n - (n > 3 ? 3 : 0), ENEMY.warning);
  if (n > 3) R(l, y - 2, w, 2, ENEMY.warning);
}
/** An arrow at the screen's edge, pointing out to `dir`, its tip at (x, y): something about to come into view (order 23). */
function arrow(x: number, y: number, dir: number) {
  for (let k = 0; k < 4; k++) {
    R(x - dir * k - (dir > 0 ? 1 : 0), y - k - 1, 2, 2 * k + 3, ENEMY.line);
    R(x - dir * k - (dir > 0 ? 0 : 0), y - k, 1, 2 * k + 1, ENEMY.warning);
  }
}
/** Arrows at the screen's edge for throwers and flyers about to come into view: on (order 23, section 5, tried; see the hand-back). */
export const EDGE_ARROWS = { on: true };
/** `?debug&natural` (order 38): every invader drawn as its natural self, as the rune's ring leaves it, for a picture in place. */
export const LIFT_ALL = { on: false };

const RINGS = 6;
const rx = new Float32Array(RINGS);
const ry = new Float32Array(RINGS);
const rt = new Int32Array(RINGS).fill(-9999);
const rdur = new Int16Array(RINGS);
const rr0 = new Float32Array(RINGS);
const rr1 = new Float32Array(RINGS);
const rcol: string[] = Array.from({ length: RINGS }, () => "");
let ringNext = 0;
/** Twelve points round a circle, worked out once. */
const COS = Float32Array.from({ length: 12 }, (_, k) => Math.cos((k / 12) * Math.PI * 2));
const SIN = Float32Array.from({ length: 12 }, (_, k) => Math.sin((k / 12) * Math.PI * 2));

/**
 * A ring that grows from r0 to r1 over `dur` steps (or shrinks, r1 < r0): where something happened, in its
 * role's colour. With reduced motion it does not grow: it stands at r1 for the time, a still answer.
 */
function ring(x: number, y: number, r0: number, r1: number, dur: number, c: string, now: number) {
  const k = ringNext++ % RINGS;
  rx[k] = x;
  ry[k] = y;
  rt[k] = now;
  rdur[k] = dur;
  rr0[k] = r0;
  rr1[k] = r1;
  rcol[k] = c;
}

// --- Sounds waiting their turn ------------------------------------------------------------------------

const LATER = 4;
const lAt = new Int32Array(LATER).fill(-1);
const lVoice: (VoiceName | null)[] = Array.from({ length: LATER }, () => null);
/** Where each is heard (order 119): a station's x on the map, or not a number (the middle). */
const lX = new Float64Array(LATER).fill(NaN);

// --- The answers ---------------------------------------------------------------------------------------

/** What the page gives: its synth, and the header's hearts, lives, skilling and gold, when there is a page. */
export interface Host {
  /** The synth: the page's own voices, and the kit's named sounds where feel asks for one (the dash's, order 72). */
  sfx: Pick<Sfx, "voice"> & Partial<Pick<Sfx, "play">>;
  hearts?: SVGSVGElement[];
  lives?: HTMLElement;
  coins?: HTMLElement;
  gold?: HTMLElement;
}

/** A beaten enemy's shape as it was drawn the moment before: its rectangles and colours (order 27: for its broken glamour). */
interface Shape {
  r: number[];
  c: string[];
}

export type Feel = ReturnType<typeof createFeel>;
/** The show's file here (order 128), for `?debug&glamour` on a stepped page. */
export let quayReady: () => Promise<void> = () => Promise.resolve();

/** A bubble's lines as `fit` broke them, by the font and the room they were broken for (order 60). */
const fitted = { key: "", lines: new Map<string, string[]>() };

/** A bubble's measure in the kit's bubble font, its plates' height, and what they keep to across the screen (order 60). `bar`: its rows. */
function plates(bar: number) {
  const a = { w: view.cssW, left: safeSides.left, right: safeSides.right, bar: bar * unit(), h: view.cssH };
  // In the game's own letters (order 91): a plate as the hand draws it, its padding as the kit's was taken off for `say.ts`.
  if (lettered()) {
    const c = cellNow();
    return { measure: (t: string) => plateWOf(t, c, view.dpr) - PLATE_PAD, h: plateHOf(c, view.dpr), a };
  }
  const u = textCtx();
  const font = `600 ${Math.max(12, fontPx())}px ${FONT}`;
  const measure = (t: string) => ((u.font = font), u.measureText(t).width);
  return { measure, h: Math.max(24, fontPx() + 12), a };
}
/** Which of a boss's places (`besideBoss`) its words stood in last, and for which words: kept there while it is clear. */
const stood = { key: "", at: -1 };
/** A sign's words (order 135) are this many steps in coming, and in going, and come up by so many art pixels. */
const COMES = 8;
const GOES = 6;
const RISES = 4;
/** A rectangle by its edges. */
const edges = (r: Rect) => ({ x0: r.x, y0: r.y, x1: r.x + r.w, y1: r.y + r.h });

/** A level's moving air (order 86, `alive/air.ts`): its own, Langkaia's from here (the first script's level, ADR 0053). */
/** The air of a place; none on the quality ladder's rung 3 and under (order 90, ADR 0072). */
// The first level's falling light comes with this file (order 124); every other level's with its own.
FIRST.falls = langkaiaFalls;
const airIn = (def: LevelDef): Air | undefined => (quality.rung < 4 ? undefined : (def.art.air ?? (def.id === "langkaia" ? LANGKAIA_AIR : undefined)));

/**
 * The interface's sounds (order 107, ADR 0089, A2.6): a soft click when one of the page's buttons is pressed (a card's, the map's Feel,
 * Walk and Help, the pause, the sound switch: with the sound off, the switch turning it on is the first heard), and the pause coming and
 * going however it was asked (its button, P or Esc, the gamepad: the card's `paused` showing or going); a lighter tick when keys or the
 * gamepad move between a card's buttons. The touch pad is not buttons: its presses stay silent, as the jump and the dash they make
 * sound already. The listening page's buttons (`data-quiet`) none, over what is listened to. Two within 80 ms are one. Installed once a
 * page, where there is one (not in a tool's).
 */
const interfaced = new WeakSet<object>();
function interfaceSounds(sfx: Host["sfx"]) {
  if (typeof document === "undefined" || typeof document.addEventListener !== "function" || interfaced.has(document)) return;
  interfaced.add(document);
  let last = -1;
  let pointing = false;
  const sound = (name: "press" | "move") => {
    const at = performance.now();
    if (at - last < 80) return;
    last = at;
    sfx.voice(VOICES[name], true);
  };
  const button = (e: Event) => (e.target as Element | null)?.closest?.("button");
  document.addEventListener("pointerdown", () => (pointing = true), true);
  document.addEventListener("keydown", () => (pointing = false), true);
  document.addEventListener("click", (e) => {
    const b = button(e);
    if (b && !b.closest("[data-quiet]")) sound("press");
  });
  document.addEventListener("focusin", (e) => {
    const from = (e as FocusEvent).relatedTarget as Element | null;
    if (!pointing && button(e) && from?.tagName === "BUTTON" && !from.closest("[data-quiet]")) sound("move");
  });
  const card = document.getElementById?.("finish");
  if (!card || typeof MutationObserver === "undefined") return;
  const up = () => !card.hidden && card.classList.contains("paused");
  let was = up();
  new MutationObserver(() => up() !== was && ((was = !was), sound("press"))).observe(card, { attributes: true, attributeFilter: ["class", "hidden"] });
}

/** There is something to read here, for whoever stops: a scrap of a bubble with three dots in it, standing on the middle of a board's top. */
function toRead(x: number, y: number) {
  R(x - 6, y - 8, 13, 6, INK);
  R(x - 5, y - 9, 11, 8, INK);
  R(x - 1, y - 1, 3, 1, INK);
  R(x - 5, y - 7, 11, 4, PALETTE.wool);
  R(x - 4, y - 8, 9, 6, PALETTE.wool);
  R(x, y - 2, 1, 1, PALETTE.wool);
  for (const dx of [-3, 0, 3]) R(x + dx, y - 5, 1, 1, INK);
}

export function createFeel(host: Host) {
  /** Where he stands on the screen, for all that is far away (order 138). */
  const footing: Stand = { row: null, top: 0, street: NaN, floor: NaN };
  // Mono as kept (order 119, ADR 0099): every sound in the middle.
  mono.on = readSettings().mono === "on";
  /** Where a thing at world x is heard (order 119, `game/score/pan.ts`): to its side of the view, a little quieter beyond its edge. */
  const at = there;
  /** A page voice; `x`, a thing of the world's: heard where it is (order 119); his own and the interface's in the middle. */
  const voice = (name: VoiceName, x?: number) => host.sfx.voice(VOICES[name], VARIED.has(name), x === undefined ? undefined : at(x));
  /** A sound of his voice or a speaker's blips, its takes in turn (order 107). */
  const turns = new Map<string, number>();
  const take = (k: keyof typeof TAKES, i?: number, x?: number) => {
    const list: readonly VoiceName[] = TAKES[k];
    const n = i ?? turns.get(k) ?? 0;
    turns.set(k, (n + 1) % list.length);
    voice(list[n % list.length], x);
  };
  /** What he plays with (order 134), where it hangs and as loud as he came to it; whether the place may answer him now. */
  const chime = (parts: readonly Voice[], x: number, db: number) => {
    const w = at(x);
    host.sfx.voice(parts, false, { pan: w?.pan ?? 0, db: (w?.db ?? 0) + db });
  };
  const answerable = () => !stinging() && !(stepped && bossAwake(stepped));
  /** The line being said with blips (order 107): who, its words, the blips said and left, the step of the next. */
  const said = { who: null as Speaker | null, text: "", n: 0, left: 0, next: 0 };
  /** His effort's clock (order 107): the step his last jump left the ground, and of his last effort. */
  const breath = { jumped: -999, at: -999 };
  interfaceSounds(host.sfx);
  // Where he was (order 111, ADR 0093): the run kept as he plays, and brought back on the next load.
  const backs = createBack();
  // Loki seen from afar at Langkaia, once (order 128, ADR 0106): the calm quay and the show's clock; the show's drawing is a file of its own.
  const quay = createQuay(voice, () => import("../show/quay").then((m) => m.show));
  quayReady = quay.ready;
  /** How far the view looks on, or back, for the raven now (`company.leans`). */
  let leant = 0;
  // The raven who comes along (order 150, ADR 0136), and what he says.
  const company = createCompany({
    sound: (parts, x) => host.sfx.voice(parts, true, at(x)),
    hush: hushed,
    voices,
    mute: (on) => made?.volume?.("effects", on ? 0 : gainOf(steps.effects)),
    holdSound: (on) => made?.hold?.(on),
    night: () => hourOf() !== "day",
    // The place's name has gone first; a sign he stands at is read first; one he has gone on from gives way, and comes back if it was not read.
    taken: () => telling.named || (!!telling.up && telling.by0 === telling.up.sign.i && telling.up.seen < wholeOf(telling.up.sign.lines))
  });
  lastly = company;
  /** Felt in the hand (order 112, ADR 0094): a short pulse on a pad or a phone for the step's largest blow, after the last device used. */
  const pulses = createPulse();
  // The settings card's ways in (order 112): its buttons on the pause card and the map, the motion chosen put on.
  wireSettings((touch) => pulses.can(touch));
  // A pad's hand over the pause (order 113): Start in a level and on the map, the cards' buttons, what it held let go.
  const padHand = wirePadPause(letGo);
  /** The play of the last step, for Start while the game is held (`wait`). */
  let stepped: Play | null = null;
  /** A life lost and a boss met, staged (order 83, `alive/moments.ts`); a boss's arena framed (`alive/arena.ts`). */
  const moments = createMoments(
    () => voice("headliner"),
    () => voice("gift")
  );
  /** The feather is gold (as the page last said): the moment as it reaches him is the golden feather's. */
  let golden = false;
  const zone = createZone();
  /** Where the camera's middle stood as a boss's showing at its entrance ended (order 115): its way back to him starts there. */
  let back: number | null = null;
  /** The camera's lead: his facing as it comes round, his speed as it follows it (order 84, `alive/lead.ts`). */
  const lead = createLead();
  /** What a closer level's view has less of than the page's own (order 130, `alive/closer.ts`). */
  let less: Less = { w: 0, h: 0 };
  const later = (name: VoiceName, at: number, x = NaN) => {
    for (let k = 0; k < LATER; k++)
      if (lAt[k] < 0) {
        lAt[k] = at;
        lVoice[k] = name;
        lX[k] = x;
        return;
      }
  };

  /** His place, hearts and lives before the step; the top of his flight. */
  const was = { x: 0, y: 0, hearts: HEARTS, lives: 0, apex: Infinity, vx: 0, vy: 0, air: 0, facing: 1, thrown: false };
  /** The page's step count now. */
  let now = 0;
  /** Steps the page is asked to stop the game for, after this step's answers (`stop`). */
  let stopFor = 0;
  /** He flashes the hurt red until this step. */
  let flashUntil = -1;
  /** The camera's nudge, and until when (order 94: its way, amplitude and steps, from the step of the blow, `at`). */
  const nudge = { x: 0, y: 0, until: -1, amp: 0, steps: 0, at: -99 };
  /** Benches he has sat on in this scene. */
  const sat = new Uint8Array(8);
  /**
   * A sign's words as he plays (order 135, `render/read.ts`): whose turn it is, the room they stand in, and what is drawn of them (`up`,
   * since when; `gone`, the step their time ran out, for the moment they take to go).
   */
  const telling = { by: reader(), at: 0, by0: -1, named: false, r: null as Room | null, pad: [] as Room["pad"], up: null as Up | null, since: 0, gone: -1, place: "sky" as Place, ready: new Set<number>(), x: 0, box: null as Rect | null };
  /** Upright the map's buttons lie where a sign's words come: they stand aside while those are up (`.reading` in `styles.css`, order 158). */
  let reading = false;
  /** A bubble was shown a picture ago: the mound-dweller's words, which come as high up on a short phone (order 159). */
  let bubbled = false;
  const stand = (on: boolean) => {
    if (on === reading) return;
    reading = on;
    if (typeof document !== "undefined") document.body?.classList.toggle("reading", on);
  };
  /** A sign's words drawn (`read`): they come up the last few pixels to their place, once, and go in a blink; with reduced motion they are simply there. */
  const telltale = () => {
    const { up, r, place } = telling;
    if (!up || !r) return;
    const { lines, box } = blockAt(place, up.sign.lines, r, typeNow());
    const { gone, at } = telling;
    const a = view.reduced ? 1 : Math.min(1, (at - telling.since + 1) / COMES) * (gone < 0 ? 1 : 1 - (at - gone + 1) / (GOES + 1));
    const y = box.y0 + (gone < 0 ? (1 - a) * RISES * r.unit : 0);
    telling.box = { x: box.x0, y, w: box.x1 - box.x0, h: box.y1 - box.y0 };
    if (lettered()) {
      const x = sx(telling.x);
      tell(lines, box.x0, y, x > 0 && x < r.w ? x : null, place === "foot", a);
    } else {
      const g = textCtx();
      const { h } = plates(0);
      g.globalAlpha = a;
      lines.forEach((l, i) => bubble((box.x0 + box.x1) / 2, y + h + i * (h + 4), l));
      g.globalAlpha = 1;
    }
  };
  const typeNow = (): Type => {
    const { measure, h } = plates(0);
    if (!lettered()) return { key: `${fontPx()}`, measure, tall: (n) => n * (h + 4) - 4, tail: 0 };
    const c = cellNow();
    return { key: `${c}@${view.dpr}`, measure, tall: (n) => ((PLATE.rows + PITCH * (n - 1)) * c) / view.dpr, tail: (TAIL * c) / view.dpr };
  };
  /** Beaten enemies' broken glamours (order 27), and enemies' calm a step ago (statues, guards). */
  const shapes = new Map<Enemy, Broken>();
  /** When what an enemy says as it answers him was last heard (order 149). */
  const spoke = new Map<VoiceName, number>();
  /** What was in flight before this step (order 76: for what struck him). */
  const flying: Shot[] = [];
  /** The level's id (the names its looks go by), and the rune's ring of daylight (order 27): the step it set off, where from, and what it has lifted. */
  let level = "";
  /** The play of the level that has just begun, for `arrival`. */
  let begun: Play | null = null;
  const lift = { at: -1, x: 0, y: 0, done: new Set<Enemy>() };
  /**
   * What the invaders throw is theirs (order 28, ADR 0051): a short trail behind it in its level's first neon (`lean`, as
   * its thrower's marks are), three pixels fading, clear of its outline, over the night's tint so it glows after dark. The shot itself and its
   * outline are as they were, so it is never harder to see. None once the shield has spent it (it falls, harmless), none
   * inside the rune's ring of daylight (the glamour is lifted there), none with reduced motion (nothing streaks).
   */
  function trails(p: Play) {
    if (view.reduced) return;
    const neon = lean[NEON_A] ?? NEON_A;
    for (const sh of p.shots) {
      if (sh.spent !== undefined) continue;
      if (lift.at >= 0 && Math.hypot(sh.x - lift.x, sh.y - lift.y) <= liftRadius(now - lift.at)) continue;
      const speed = Math.hypot(sh.vx, sh.vy);
      if (speed < 0.6) continue;
      const ux = sh.vx / speed;
      const uy = sh.vy / speed;
      const g = ctx();
      const a = g.globalAlpha;
      for (let k = 0; k < 3; k++) {
        const d = 6 + k * 2;
        g.globalAlpha = a * (1 - k * 0.3);
        R(Math.round(sh.x - ux * d), Math.round(sh.y - uy * d), k ? 1 : 2, 1, neon);
      }
      g.globalAlpha = a;
    }
  }
  let calm: boolean[] = [];
  /** A step has been taken in this scene: what is stone from the start is not heard turning to stone. */
  let primed = false;
  /** Carriers near him: the step a "leaving" sound was last played for each. */
  let told: number[] = [];
  /** The header: hearts shown while they fill one by one after a bench or a lost life; the step a pop began on each part. */
  let fill: { from: number; at: number } | null = null;
  const pop = { hearts: -99, coins: -99, lives: -99, gold: -99, broke: -99, broken: -1, livesDown: false };
  /** Things that rise where they were taken: the cheese, the bracteate. */
  const risen = { cheese: { x: 0, y: 0, at: -99 }, bract: { x: 0, y: 0, at: -99 }, pole: { at: -99 } };
  /**
   * What picks his frame (order 23), all of it state the game keeps: when he last landed and from how high, when he
   * was last hit, the last step the rules stepped (walking into a door they do not), and how the ground under him has
   * sloped of late (on the sledge).
   */
  const his = { landAt: -99, deep: false, hurtAt: -999, ruled: -1, ruledT: -1, x: 0, y: 0, moved: false, slope: 0, ...still() };
  /**
   * Him in motion (order 73, `alive/him.ts`, kept by `moving`): how far his last landing dropped; whether he went up in this flight; the
   * pixels he has walked by himself since he set off, his own speed over the ground (less a belt's) and its grip; a skid (a stop or a
   * turn) and since when, his fastest since he set off, his steps at a run, the step he began to slow and his speed a step ago; the steps of
   * the feather's jump, of a jump and of a dash's end; the belt under him; whether he walked since he landed, and whether he was going
   * the way he faces on its own step (order 75).
   */
  function still() {
    return { drop: 0, rose: false, trod: 0, own: 0, grip: 1 as number | null, skid: "" as "" | "stop" | "turn", skidAt: -99, peak: 0, lastA: 0, featherAt: -99, dashEnd: -99, dashed: false, jumpAt: -99, belt: null as number | null, walked: false, across: false, ran: 0, braked: -99, lean: 0, leanTo: 0, leanFor: 0, turnAt: -99, stood: 0, threat: false, leg: -1, legStep: 0 };
  }

  /** The hearts the header shows: while they fill one by one, fewer than he has. */
  function heartsShown(p: Play): number {
    if (!fill) return p.hearts;
    if (now < fill.at) return fill.from;
    const k = Math.floor((now - fill.at) / 8);
    if (fill.from + k + 1 >= p.hearts) {
      fill = null;
      return p.hearts;
    }
    return fill.from + k + 1;
  }

  const hold = (steps: number) => {
    stopFor = Math.max(stopFor, steps);
  };
  /**
   * A blow shakes the view (order 94): the picture knocked the blow's way (`dx`, `dy`, one of them 1 or -1) and swinging back, as
   * `SHAKES` says for its kind. A blow while one shakes takes over only if it is at least as large as what is left of it, so two at once
   * never add past the larger. `?debug&motion=0`: the camera's fixed offset held 6 steps, as before (`ox`, `oy`, art pixels).
   */
  const jolt = (dx: number, dy: number, kind: keyof typeof SHAKES, ox: number, oy: number) => {
    if (view.reduced) return;
    if (!MOTION94.on) return void Object.assign(nudge, { x: ox, y: oy, until: now + 6, amp: 0 });
    const { amp, steps } = SHAKES[kind];
    const left = nudge.amp * (1 - (now - nudge.at) / nudge.steps);
    if (nudge.amp && now - nudge.at < nudge.steps && amp < left) return;
    Object.assign(nudge, { x: dx, y: dy, until: now + steps, amp, steps, at: now });
  };
  /** True when (x, y) is in view, or near it. */
  const seen = (x: number, y: number, margin = 2 * TILE) => x > view.camX - margin && x < view.camX + view.w + margin && y > view.camY - margin && y < view.camY + view.h + margin;
  const near = (p: Play, x: number, tiles: number) => Math.abs(x - (p.body.x + PLAYER.w / 2)) < tiles * TILE;

  /**
   * Him in motion, after each step of the rules (order 73): his own speed over the ground and its grip, the pixels he has walked by
   * himself, whether this flight went up, the feather's jump, a dash's end, whether he walked since he landed, and a skid: a turn (his
   * facing turned on the ground while he went the other way at 0.4 of his run or more; at a run the step of order 72's puff), or a stop
   * (the second step he slows under 0.85 of his run, after four steps at it; or from faster than he runs; on ice any slide to a stop),
   * shown at least `LEAST_STEPS` steps and until he goes the way he faces (a turn) or stands or runs on (a stop). Read from the play,
   * never written.
   */
  function moving(p: Play, ev: Events, pace: number) {
    const b = p.body;
    const t = now;
    const run = feelOf(b).move.run;
    const sf = b.onGround && p.def.surfaceAt ? p.def.surfaceAt(b.x + PLAYER.w / 2, b.y + PLAYER.h, p.t) : null;
    const own = b.vx - (sf && sf.grip > 0 ? (sf.belt ?? 0) : 0);
    const a = Math.abs(own);
    const seated = !!p.sitting || p.riding;
    his.own = own;
    his.grip = b.onGround ? (sf ? sf.grip : 1) : null;
    his.trod = b.onGround && !seated && !p.dash && his.grip !== 0 && a > 0.2 ? his.trod + a : 0;
    // The snappy body's eight (order 94): from frame 0 the step he sets off, then on by the ground he covers in each step, to the nearest
    // frame (`LEAN_STRIDE` a frame): a frame a step at his run, so a planted foot holds; none in a step he lets go (0.6 px), one as he
    // sets off again (1.4), so it slides no more than 0.6 px then, where a frame by the sum of what he walked jumped 1.4.
    his.legStep = his.trod && his.leg >= 0 ? Math.round(a / LEAN_STRIDE) : 0;
    his.leg = his.trod ? (his.leg < 0 ? 0 : (his.leg + his.legStep) % 8) : -1;
    if (b.onGround) his.rose = false;
    else if (b.vy / (b.thrown === true ? 1 : pace) < -TOP_SPEED) his.rose = true;
    if (ev.step.jumped && b.airJumps < was.air) his.featherAt = t;
    if (his.dashed && !p.dash) his.dashEnd = t;
    his.dashed = !!p.dash;
    if (!b.onGround || seated || p.dash || his.grip === 0) {
      his.skid = "";
      his.peak = 0;
      his.walked = false;
      his.ran = 0;
      his.belt = null;
    } else {
      const along = own * b.facing > 0;
      // The ground's own speed under him changed (onto a belt or off it): his speed over it jumped, not his doing.
      const belt = sf && sf.grip > 0 ? (sf.belt ?? 0) : 0;
      const same = his.belt === belt;
      his.belt = belt;
      if (b.facing !== was.facing && was.vx * was.facing > 0.4 * run) {
        his.skid = "turn";
        his.skidAt = t;
      } else if (b.facing !== was.facing && Math.abs(was.vx) <= 0.2) {
        // From a stand (order 94): a step half round (`MOTION.turn`).
        his.turnAt = t;
      } else if (!his.skid && same && his.braked === t - 1 && (along ? a < his.lastA - 0.005 : a <= 0.2)) {
        // The second step he slows (or he has stopped): a stop, so a skid. On the first he holds his stride (below): a key let go for a
        // single step and pressed again (a tap, the scripted players' way to a mark) is no stop, and shows none.
        his.skid = "stop";
        his.skidAt = t;
      } else if (!his.skid && same && along && a > 0.2 && a < his.lastA - 0.005 && ((his.ran > LEAST_STEPS && a < 0.85 * run) || (his.peak >= 0.95 * run && a > run) || (his.grip ?? 1) < 1)) {
        // Slowing from a run, or from faster than he runs (a cannon's or the inrun's speed) with no key to keep it; on ice, sliding to a stop.
        his.braked = t;
      } else if (his.skid === "stop" && along && a >= his.lastA && a >= 0.85 * run) his.skid = "";
      // (Running on again the way he went: the stop is over at once, or the skid would hold his feet at a run.)
      else if (his.skid && t - his.skidAt >= LEAST_STEPS && (his.skid === "turn" ? along && a > 0.2 : a <= 0.2 || a >= his.lastA)) his.skid = "";
      // A skid ends a landing: no squash comes back after it.
      if (his.skid && his.skidAt === t) his.drop = 0;
      his.peak = a <= 0.2 ? 0 : Math.max(his.peak, a);
      // He walked since he last landed: the landing is a dip from then on, never the squash that stands his feet still.
      if (a > 0.2 && along) his.walked = true;
      // Steps he has run on at his run the way he faces: a stop is a stop from a run of four or more, not a pause in the keys' tapping.
      his.ran = along && a >= 0.95 * run ? his.ran + 1 : 0;
      his.lastA = a;
    }
    if (ev.step.jumped && b.airJumps >= was.air) his.jumpAt = t;
    // Standing still on the ground, and for how long (order 94): his breath comes after a moment of it, held while a threat is near. Still
    // by his own speed over the ground (order 95, #332): on a belt, carried with his feet still, he stands, and breathes and blinks.
    his.stood = b.onGround && !seated && !p.dash && a <= 0.2 ? his.stood + 1 : 0;
    his.threat = his.stood >= BREATH_AFTER && threatNear(p, b.x + PLAYER.w / 2, b.y + PLAYER.h / 2) !== null;
  }

  /**
   * His frame (orders 23 and 73), undressed: picked from what the rules keep and his body's own numbers (`motionFrame`). The page draws
   * it (`him`); order 73's strips and the tests ask it here, so what they show is what the page draws. `body`: his body as drawn (blended
   * between two steps), `walk`: steps he has walked.
   */
  function pose(p: Play, body: Body, walk: number): Frame {
    const b = p.body;
    const by = company.pose ?? rest.resting(p);
    if (by) return by;
    return motionFrame(body, {
      t: p.t,
      walking: walk > 0,
      landed: now - his.landAt,
      deep: his.deep,
      dashing: !!p.dash,
      shield: (p.shield?.raise ?? 0) > 0 && b.onGround,
      seated: !!p.sitting || p.riding,
      // The sledge's lean, held steady (order 74): 1 back, -1 forward, 0 upright, as `motionFrame` reads a slope.
      slope: his.lean,
      thrown: !b.onGround && now - his.hurtAt < 60 && !!b.launched,
      entering: now - his.ruled > 1 && his.moved,
      reduced: view.reduced,
      run: feelOf(b).move.run,
      pace: b.thrown === true ? 1 : paceOf(b),
      own: his.own,
      grip: his.grip,
      // Between two steps, by where he is drawn: the frame turns over where he is, as it did by his place before (never further back
      // than his own step, whatever carries him).
      trod: his.trod - (his.trod > 0 ? Math.min(Math.abs(b.x - body.x), Math.abs(his.own)) : 0),
      leg: legDrawn(b, body),
      skid: his.skid,
      drop: his.drop,
      rose: his.rose,
      feather: now - his.featherAt,
      dashEnd: now - his.dashEnd,
      jumped: now - his.jumpAt,
      braking: his.braked === now && !his.skid,
      walked: his.walked,
      across: his.across,
      turned: now - his.turnAt,
      stood: his.stood,
      threat: his.threat,
      gaze: !!p.def.skyEnd && p.runeAt !== null && p.t - p.runeAt >= LOOKS_UP
    });
  }

  /**
   * The frame of the snappy body's eight drawn between two steps (order 94): the newest step's, the one before it while he is drawn more
   * than half a frame's walk behind it, and the next while a lead after a press (order 92) draws him as far ahead.
   */
  function legDrawn(b: Body, body: Body) {
    if (his.leg < 0) return 0;
    const back = (b.x - body.x) * Math.sign(his.own || b.facing);
    if (back > LEAN_STRIDE / 2) return (his.leg - his.legStep + 8) % 8;
    if (back < -LEAN_STRIDE / 2) return (his.leg + Math.round(Math.abs(his.own) / LEAN_STRIDE)) % 8;
    return his.leg;
  }

  /** Is the fall at x (just before it) into water, or into a pit with no floor? */
  function water(p: Play, x: number, y: number) {
    const c = Math.floor(x / TILE);
    for (let r = Math.max(0, Math.floor(y / TILE)); r < p.map.rows; r++) {
      if (p.map.isWater(c, r)) return true;
      if (p.map.isSolid(c, r)) return false;
    }
    return false;
  }

  return {
    /** A play just made for a scene, before it is drawn (order 111): a kept run put back on it, or dropped (`alive/back.ts`). */
    back: (p: Play, pause: (look?: boolean) => boolean, session: Parameters<typeof backs.open>[2]) => (padHand && (padHand.pause = pause), backs.open(p, pause, session, storyTold())),
    /** A new scene: nothing in the air, nothing held, nothing remembered. */
    reset(p: Play) {
      into(p.def.id);
      backs.again(p);
      moments.reset();
      said.left = 0;
      zone.w = 0;
      leanFor(p.def.id);
      level = p.def.id;
      begun = p;
      company.visit(p);
      rest.begins(p.def.id);
      // What answers him in the level (order 54): every branch, flock, tuft and print at rest.
      resetAnswers(p.def.id);
      resetChimes(p.def.id);
      lift.at = -1;
      lift.done.clear();
      forget();
      plife.fill(0);
      rt.fill(-9999);
      alertAt.fill(-9999);
      lAt.fill(-1);
      flashUntil = nudge.until = -1;
      nudge.amp = 0;
      stopFor = 0;
      sat.fill(0);
      telling.by = reader();
      telling.up = telling.box = null;
      stand(false);
      telling.ready.clear();
      shapes.clear();
      struck.s = null;
      calm = p.enemies.map((e) => !!e.calm);
      primed = false;
      told = p.def.carriers.map(() => -999);
      fill = null;
      // The page's steps begin again with the scene: what changed in the last one has not changed in this one (order 152: a count was drawn a hundred times its size).
      Object.assign(pop, { hearts: -99, coins: -99, lives: -99, gold: -99, broke: -99, broken: -1 });
      risen.cheese.at = risen.bract.at = risen.pole.at = -99;
      was.apex = Infinity;
      was.hearts = p.hearts;
      was.lives = p.lives;
      his.landAt = his.hurtAt = -999;
      his.slope = 0;
      Object.assign(his, still());
      ground.p = p;
    },

    /** Before the rules' step: where he is, what he has. */
    before(p: Play, steps: number) {
      now = steps;
      moments.before(p, steps);
      ground.p = p;
      was.x = p.body.x;
      was.y = p.body.y;
      was.vx = p.body.vx;
      was.vy = p.body.vy;
      was.air = p.body.airJumps;
      was.facing = p.body.facing;
      was.thrown = p.body.thrown === true;
      was.hearts = p.hearts;
      was.lives = p.lives;
      // What is in flight before the step (order 76): one that is gone after it, having hit him, is drawn where it struck him.
      flying.length = 0;
      for (const s of p.shots) flying.push(s);
    },

    /**
     * After the rules' step: the answers to what happened. `poleNew`: this rune gave the ski pole; `gold`: the
     * feather is gold; `owned`: this level's bracteate was found before (then it is quiet).
     */
    /**
     * The world's sounds of a step, as the page played them before the rest of its answer (order 106 moved them here from the first
     * script, for room: the synth comes with this file, so without it they were never heard). In the order the page played them.
     */
    heard(p: Play, ev: Events) {
      // The world's things heard where they are (order 119): a cannon, a flag, a ledge's bell, a sheep, a drum; his own in the middle.
      const mid = (l: { x: number; w: number }) => at(l.x + l.w / 2);
      if (ev.loaded !== null) host.sfx.play?.("door", 0, mid(p.cannons[ev.loaded]));
      if (ev.fired !== null) host.sfx.play?.("cannon", 0, mid(p.cannons[ev.fired]));
      if (ev.flag !== null) host.sfx.play?.("flag", 0, at(p.flags[ev.flag].x));
      // A ledge on a beat rings its bell when he lands on it; one with no note (an oar) does not.
      if (ev.bell !== null && (p.def.timed[ev.bell].note ?? 0) >= 0) host.sfx.play?.("bell", p.def.timed[ev.bell].note ?? ev.bell, mid(p.def.timed[ev.bell]));
      if (ev.bleat) host.sfx.play?.("bleat", 0, at(nearest(p.sheep, p.body.x + PLAYER.w / 2)));
      if (ev.drum !== null) host.sfx.play?.("stomp", 0, mid(p.drums[ev.drum]));
      if (ev.coin !== null) host.sfx.play?.("coin", ev.coin);
      if (ev.life) host.sfx.play?.("life");
      if (ev.bench !== null) host.sfx.play?.("bench");
      if (ev.gift) host.sfx.play?.("fanfare");
    },

    react(p: Play, ev: Events, poleNew = false, gold = false, owned = false, device?: Device) {
      backs.react(p, ev);
      const b = p.body;
      const cx = b.x + PLAYER.w / 2;
      const t = now;
      /** His own time against the classic body's (order 72): what answers his own motion keeps his pace. */
      const pace = paceOf(b);
      moving(p, ev, pace);
      // A life lost: its beat, where he was, thrown away from what struck him; a boss's first waking in the visit: its entrance (order 83).
      const staged = moments.react(p, ev, was, ev.lifeLost ? threatNear(p, was.x + PLAYER.w / 2, was.y + PLAYER.h / 2, flying) : null);
      // The shield given (order 109): its moment, the first time in this browser.
      moments.use(device);
      if (padHand) padHand.device = device;
      golden = gold;
      // Where the shield lies to be taken, its face is fetched for the moment beforehand (the page has its file there already).
      if (p.gift) void ready("shield");
      if (ev.gift) moments.gift("shield");
      // Dust when he turns at speed, a streak behind a dash, the feather's trail on a second jump.
      if (!view.reduced) {
        if (b.onGround && Math.abs(was.vx) > 1.2 && Math.sign(b.vx) !== Math.sign(was.vx)) spark(cx, b.y + PLAYER.h - 1, -was.vx * 0.2, -0.3, 14, DUST, 1, 0);
        // The snappy body turns at a run in three steps, and nothing else shows it (order 72): a small puff of dust at his heel on the
        // step he turns, thrown the way he was running. The classic body's turn takes fifteen steps and is left as it was.
        if (pace > 1 && b.onGround && b.facing !== was.facing && was.vx * was.facing > 0.75 * MOVE.run * pace)
          for (let k = 0; k < 3; k++) spark(cx + was.facing * (2 + k), b.y + PLAYER.h - 1, was.facing * (0.25 + k * 0.1), -0.2 - k * 0.08, 10, DUST, 1, 0.02);
        // The dash's streak, every step of the dash (ten steps, or the snappy body's eight), each mark fading in its pace.
        if (p.dash) for (let k = 0; k < 3; k++) spark(cx - p.dash.dir * (6 + k * 2), b.y + 3 + k * 4, -p.dash.dir * 0.4, 0, Math.round(12 / pace), k === 1 ? SWEATER : STREAK, 1, 0);
        if (ev.step.jumped && b.airJumps < was.air) for (let i = 0; i < 3; i++) spark(cx + (i - 1) * 3, b.y + PLAYER.h - 2 + i, (i - 1) * 0.12, 0.02, 70 + i * 12, gold ? METAL.gold : FEATHER.vane, 1, 0);
      }
      // The ski pole's rush (order 72: here since, for the first script's room): the kit's, or the snappy body's in its own eight steps.
      if (ev.dash) pace > 1 ? voice("quickDash") : host.sfx.play?.("dash");
      // His voice (order 107, ADR 0089): a breath of effort on a dash, or on a jump still held and rising `EFFORT.held` steps after it
      // left the ground (a plain hop has been let go and cut by then); at most once in `EFFORT.gap` steps.
      if (ev.step.jumped) breath.jumped = p.t;
      if ((ev.dash || (p.t - breath.jumped === EFFORT.held && b.cutReady && b.vy < 0)) && p.t - breath.at >= EFFORT.gap) (take("effort"), (breath.at = p.t));
      // Talk blips (order 107, ADR 0089): a line the level says is in a speaker's own voice (`spoken`) starts them, a blip every few
      // steps, as many as its letters ask, until they are said or another line comes; the narrator's lines have none.
      const who = ev.boss && p.def.spoken?.keys.includes(ev.boss) ? p.def.spoken.who : null;
      if (who) {
        const text = p.def.bossWords?.[ev.boss as string]?.en ?? "";
        Object.assign(said, { who, text, n: 0, left: blipsOf(text), next: p.t });
      }
      if (said.who && said.left > 0 && p.t >= said.next) {
        take(said.who, blipTake(said.text, said.n), bossAt(p));
        said.n++;
        said.left--;
        said.next = p.t + BLIPS.gap + (said.n % 2) * 2;
      }
      if (ev.zap) burst(cx, b.y + PLAYER.h - 2, 8, 1.1, 20, ENEMY.warning, ENEMY.pale);
      // The flourish's fireworks (Slottet), within the forty: thirteen to a burst.
      const bursts = ev.rune ? p.def.fireworks : undefined;
      if (bursts && !view.reduced)
        for (let k = 0; k < 3; k++) {
          const [fx, fy] = bursts[k % bursts.length];
          for (let i = 0; i < 13; i++) {
            const a = (i / 13) * Math.PI * 2;
            const v = 0.6 + ((i * 7) % 5) / 10;
            spark(fx, fy, Math.cos(a) * v, Math.sin(a) * v - 0.2, 50 + k * 12, FIRE[(i + k) % 4]);
          }
        }
      // The top of his flight, for a fall of more than three tiles.
      let deep = false;
      if (!b.onGround) was.apex = Math.min(was.apex, b.y);
      else if (ev.step.landed > 0 && !ev.splash) {
        const fell = b.y - was.apex;
        was.apex = Infinity;
        his.landAt = t;
        his.deep = fell > DEEP_FALL;
        his.drop = fell;
        // Going the way he faces on the landing's own step (`moving` has just said so): the dip, not the squash (order 75).
        his.across = his.walked;
        if (fell > 3 * TILE) {
          deep = true;
          voice("thud");
          // From a great height, his lower grunt with it (order 107).
          if (fell > FALL_VOICED) take("oof");
          jolt(0, 1, "land", 0, 1);
          for (let k = 0; k < 8; k++) spark(cx + (k - 3.5) * 1.6, b.y + PLAYER.h - 1, (k - 3.5) * 0.22, -0.35 - (k % 3) * 0.15, 20, k % 2 ? DUST : PALETTE.earth);
        } else if (ev.step.landed > SOFT_LANDING * (was.thrown ? 1 : pace) && !ev.bleat && ev.drum === null && ev.stomp === null) {
          // (His speed at landing grows by his pace for the same drop: the snappy body falls K times faster. What the world threw
          // falls as the classic body fell, ADR 0059, unless it flew on his own clock: then at his pace, order 89.)
          voice("land");
          if (!view.reduced) for (const dx of [-2, 2]) spark(cx + dx, b.y + PLAYER.h - 1, dx * 0.15, -0.25, 14, DUST);
        }
      } else was.apex = Infinity;
      pulses.feel(pulseOf(ev, deep), device, t);

      if (ev.coin !== null) {
        const s = p.skilling.find((k) => k.at === p.t);
        if (s) {
          ring(s.box.x + 4, s.box.y + 4, 2, 9, 10, COIN.shine, t);
          burst(s.box.x + 4, s.box.y + 4, 4, 0.6, 14, COIN.shine, COIN.gold, 0);
        }
        pop.coins = t;
      }
      if (ev.stomp !== null) {
        const e = p.enemies[ev.stomp];
        voice("stomp");
        // The glamour breaks (order 27): a burst of glitter in its level's neons, a sting gliding down.
        voice("unglam");
        if (!view.reduced) burst(e.x, e.y - e.h / 2, 12, 1.3, 20, lean[ENEMY.hotPink] ?? ENEMY.hotPink, lean[ENEMY.blue] ?? ENEMY.blue, 0.04);
        jolt(0, 1, "stomp", 0, 2);
        hold(HOLDS.stomp);
        // His bounce: a little dust kicked off its back.
        if (!view.reduced) for (const dx of [-3, 3]) spark(cx + dx, b.y + PLAYER.h, dx * 0.2, 0.3, 10, WHITE, 1, 0);
        // A jumper out of water (the salmon): its water's top, which its going does not show under (order 77).
        if (e.def.kind === "jumper")
          for (let r = 0, c = Math.floor(e.x / TILE); r <= e.def.r; r++)
            if (p.map.isWater(c, r)) {
              waterOf.set(e, r * TILE);
              break;
            }
      }
      if (ev.dud) {
        // A stomp that does nothing: a hard white spark and two dry ticks, no squash.
        voice("dud");
        burst(cx, b.y + PLAYER.h, 6, 1.4, 8, WHITE, ENEMY.pale, 0);
        ring(cx, b.y + PLAYER.h, 2, 7, 6, WHITE, t);
      }
      if (ev.hurt) {
        his.hurtAt = t;
        // What struck him, if something thrown did: the rules took it away on this step (order 76, `render/dusk.ts`).
        const hit = flying.find((s) => s.spent === undefined && !p.shots.includes(s) && Math.abs(s.x - cx) < PLAYER.w && Math.abs(s.y - (b.y + PLAYER.h / 2)) < PLAYER.h);
        if (hit) (struck.s = hit), (struck.at = p.t);
        const fell = ev.splash;
        voice("hurt");
        // His grunt (order 107); a lost life has his sigh instead, under its beat.
        if (!ev.lifeLost) take("grunt");
        // A life's beat flashes him itself, on its own clock (order 83): none after it, at the flag.
        flashUntil = moments.moment?.kind === "fall" ? -1 : t + 3;
        if (!fell) {
          hold(HOLDS.hit);
          // Away from what struck him, the way the hit knocks him (order 94; the old offset went by his facing, whichever side it came from).
          jolt(b.launched && b.vx ? Math.sign(b.vx) : -b.facing, 0, "hurt", b.facing * -2, 0);
          // Where he was struck: a lost life has already put him back at the flag (order 83: the burst was drawn there).
          burst(ev.lifeLost ? was.x + PLAYER.w / 2 : cx, (ev.lifeLost ? was.y : b.y) + PLAYER.h / 2, 6, 1, 12, ENEMY.warning, ENEMY.pale, 0.02);
        }
        if (view.reduced) ring(cx, b.y + PLAYER.h / 2, 11, 11, 30, ENEMY.warning, t);
        pop.broke = t;
        pop.broken = Math.min(fullHearts(p) - 1, ev.lifeLost ? 0 : p.hearts);
        if (!ev.lifeLost) pop.hearts = t;
      }
      // A life lost, the last too: his sigh, quiet, under the beat's three notes (order 107).
      if (ev.lifeLost) take("sigh");
      if (ev.lifeLost && !ev.over) {
        voice("lifeLost");
        pop.lives = t;
        pop.livesDown = true;
        // The hearts come back one by one once the last has broken.
        fill = { from: 0, at: t + 30 };
      }
      if (ev.life) {
        pop.lives = t;
        pop.livesDown = false;
        if (p.cheese && p.cheese.at === p.t) {
          // The slice rises from where it was and is gone; the lives count goes up.
          risen.cheese = { x: p.cheese.box.x, y: p.cheese.box.y - 2, at: t };
          burst(p.cheese.box.x + 6, p.cheese.box.y, 8, 0.7, 20, FOOD.cheeseLight, COIN.shine);
        }
      }
      if (ev.bench !== null) {
        sat[ev.bench] = 1;
        const s = p.benches[ev.bench];
        ring(s.x, s.bottom - 12, 4, 14, 14, ROLES.speech.bubble, t);
        // The hearts fill one by one (to five with help, order 106).
        if (was.hearts < fullHearts(p)) fill = { from: was.hearts, at: t + 6 };
      }
      if (ev.flag !== null) {
        const f = p.flags[ev.flag];
        ring(f.x + 4, f.bottom - POLE.h, 3, 12, 12, WHITE, t);
        // What Loki put on this stretch comes off (order 129): one quiet answer, under the flag's own.
        if (DRESSED.on) later("piece", t + 24, f.x + 60);
      }
      if (ev.blocked) {
        const sh = p.shield;
        const fx = cx + (sh ? sh.facing : b.facing) * 9;
        voice("block");
        burst(fx, b.y + 4, 6, 1.3, 9, WHITE, PALETTE.iron, 0);
        ring(fx, b.y + 5, 2, 8, 6, WHITE, t);
      }
      if (ev.gift) {
        ring(cx, b.y + 6, 4, 18, 20, COIN.gold, t);
        burst(cx, b.y + 4, 10, 0.8, 24, COIN.gold, COIN.shine);
      }
      if (ev.bracteate && p.bracteate && !owned) {
        risen.bract = { x: p.bracteate.x, y: p.bracteate.y, at: t };
        ring(p.bracteate.x + 6, p.bracteate.y + 6, 4, 16, 16, COIN.gold, t);
        burst(p.bracteate.x + 6, p.bracteate.y + 6, 10, 0.9, 22, COIN.gold, WHITE);
        pop.gold = t;
      }
      // (Where the wind has stopped, order 153, nothing shines and nothing lifts: ADR 0145.)
      if (ev.rune && p.rune && !company.still) {
        ring(p.rune.x + 8, p.rune.y + 8, 4, 20, 18, COIN.gold, t);
        // The glamour lifts (order 27): a ring of plain daylight runs out from the stone, and every invader it passes is itself again.
        lift.at = t;
        lift.x = p.rune.x + 8;
        lift.y = p.rune.y + 8;
        runeUp(p.t, lift.x, lift.y);
        if (poleNew) {
          risen.pole.at = t;
          voice("pole");
        }
      }
      if (ev.thrown.length) voice("throw", p.enemies[ev.thrown[0]].x);
      if (ev.splash) {
        const x = was.x + PLAYER.w / 2;
        const y = was.y + PLAYER.h;
        if (water(p, x, y - 2)) {
          voice("splash", x);
          // A splash where he went in, in the water's own colours, and its rings.
          const top = Math.floor(y / TILE) * TILE;
          for (let k = 0; k < 10; k++) spark(x + (k - 4.5) * 1.3, top + 2, (k - 4.5) * 0.16, -0.9 - (k % 4) * 0.25, 26, k % 2 ? PALETTE.foam : PALETTE.water);
          ring(x, top + 3, 3, 14, 18, PALETTE.foam, t);
        } else {
          voice("pit");
          // Dust off the pit's edge, falling in after him.
          const edge = Math.round(x / TILE) * TILE;
          for (let k = 0; k < 6; k++) spark(edge + (k - 2.5) * 2, y - 4 - (k % 3) * 3, (k - 2.5) * 0.05, 0.4 + (k % 3) * 0.2, 30, k % 2 ? DUST : PALETTE.earth, 1, 0.05);
        }
        // Where he is put back: a ring closing on him, so the eye finds him.
        ring(cx, b.y + PLAYER.h / 2, 16, 4, 16, ROLES.speech.bubble, t);
      }
      if (ev.lifeLost) ring(cx, b.y + PLAYER.h / 2, 20, 4, 24, ROLES.speech.bubble, t);
      // The troll rising, the plough starting up, the serpent's first rise: a "!" over it (order 23).
      if (ev.troll === "wake") alert(1, 0, t, staged);
      if (ev.boss === "wake") alert(2, 0, t, staged);
      // The headliner arrives (order 27): at once, unless its entrance plays it after the sound has fallen away (order 83).
      if ((ev.troll === "wake" || ev.boss === "wake") && !staged) voice("headliner", bossAt(p));
      if (ev.troll) {
        const tr = p.troll;
        const box = tr && p.def.trollRules?.box(tr);
        if (ev.troll === "windup") {
          voice("growl", box ? box.x + box.w / 2 : undefined);
          if (box) ring(box.x + box.w / 2, box.y + 6, 6, 18, 16, ROLES.now, t);
        }
        if (ev.troll === "hit" && box) {
          hold(HOLDS.hit);
          voice("bossHit", box.x + box.w / 2);
          // (Order 99: in its own colour, not the enemies' white: `LevelDef.bossFlash`.)
          burst(box.x + box.w / 2, box.y + 8, 10, 1.2, 16, ROLES.now, (BLOW99.on && p.def.bossFlash) || WHITE);
        }
        if (ev.troll === "stone" && box) burst(box.x + box.w / 2, box.y + 8, 14, 1, 30, COIN.gold, ROLES.now);
        if (ev.troll === "slam") jolt(0, 1, "slam", 0, 3);
        // Its spruce (order 149): the roots tear, it is thrown, it comes down and rolls (a small jolt and its needles), it goes to pieces.
        const sound = { pull: "crumble", throw: "throw", down: "thud", split: "crumble" }[ev.troll as string] as VoiceName | undefined;
        if (sound && box) voice(sound, box.x + box.w / 2);
        if (ev.troll === "down" && tr) jolt(0, 1, "slam", 0, 2), burst(tr.x + tr.dir * 46, tr.def.floor - 4, 9, 1, 22, FOREST.needlesLight, FOREST.needles);
        if (ev.troll === "split" && tr?.log) burst(tr.log.dir > 0 ? tr.def.x1 : tr.def.x0, tr.def.floor - 6, 12, 1.2, 26, FOREST.needlesLight, FOREST.trunk);
      }
      if (ev.boss && p.boss) {
        const top = p.boss.rules.top(p.boss.state);
        if (ev.boss === "windup") {
          voice(p.def.id === "nabolaget" ? "rev" : "rear", top.x);
          ring(top.x, top.y + 4, 6, 18, 16, ROLES.now, t);
        }
        if (ev.boss === "hit") {
          hold(HOLDS.hit);
          voice("bossHit", top.x);
          burst(top.x, top.y + 2, 10, 1.3, 14, ROLES.now, (BLOW99.on && p.def.bossFlash) || WHITE);
          // A blow that lands on a boss shakes the view as a stomp on an enemy does (order 99; until then it did not shake at all).
          if (BLOW99.on) jolt(0, 1, "stomp", 0, 2);
          ring(top.x, top.y + 2, 3, 14, 10, ROLES.now, t);
        }
        if (ev.boss === "beaten") {
          const end = p.boss.rules.end?.(p.boss.state) ?? { x: top.x, y: top.y + 6 };
          burst(end.x, end.y, 14, 1, 30, COIN.gold, ROLES.now);
        }
        if (ev.boss === "slam") jolt(0, 1, "slam", 0, 3);
        // The bank the plough leaves him (order 149): the blade tips (its rev), it throws, the snow comes down, and later it goes through it.
        const snow = p.def.id === "nabolaget" && (p.boss.state as { snow?: { x: number } | null; x: number; dir: number });
        if (snow) {
          const sound = { tip: "rev", throw: "throw", bank: "thud", through: "crumble" }[ev.boss] as VoiceName | undefined;
          if (sound) voice(sound, snow.snow?.x ?? top.x);
          if (ev.boss === "bank" || ev.boss === "through") jolt(0, 1, "slam", 0, 2), burst(snow.snow?.x ?? snow.x + snow.dir * 50, top.y + 44, 12, 1.2, 24, SNOW.lying, WHITE);
        }
        // The encore (order 29): Loki's borrowed tells sound as the boss they are borrowed from, in the "now" violet; his
        // pose strikes a chord; the jaws snap; a piece of his glamour flies off in glitter; the stage goes plain.
        const tell = ENCORE_TELLS[ev.boss];
        if (tell) {
          voice(tell, top.x);
          ring(top.x, top.y + 4, 6, 18, 16, ROLES.now, t);
        }
        if (ev.boss === "pose") voice("stab", top.x);
        if (ev.boss === "bite") voice("snap", top.x);
        if (ev.boss.startsWith("piece")) {
          voice("piece", top.x);
          burst(top.x, top.y + 4, 12, 0.8, 26, ENEMY.hotPink, ENEMY.poison);
        }
        if (ev.boss === "beaten" && p.def.id === "encore") later("houselights", t + 10);
      }
    },

    /** Every step, held or not: what is in the air moves on, what waits to be heard is heard; and what the clock alone brings on. */
    step(p: Play, steps: number) {
      quay.step(p);
      company.step(p);
      rest.step(p, view.reduced);
      now = steps;
      const story = wayIn();
      story?.step();
      stepped = p;
      padHand?.step(p, !!story);
      // Whether the rules stepped (walking into a door they do not, and he moves), and the slope under him of late.
      const bd = p.body;
      if (p.t !== his.ruledT) {
        his.ruledT = p.t;
        his.ruled = steps;
      }
      his.moved = Math.abs(bd.x - his.x) > 0.05;
      const dx = Math.abs(bd.x - his.x);
      if (dx > 0.2) his.slope = his.slope * 0.8 + 0.2 * ((bd.y - his.y) / dx);
      // The lean the slope asks for on the sledge (back down a slope, forward up one, upright between), held until the slope has asked
      // for another `LEAST_STEPS` steps running (order 74: where the run's slope changes for a step or two it flickered pose to pose).
      const lean = his.slope > 0.3 ? 1 : his.slope < -0.3 ? -1 : 0;
      if (lean === his.lean) his.leanFor = 0;
      else if (lean !== his.leanTo) (his.leanTo = lean), (his.leanFor = 1);
      else if (++his.leanFor >= LEAST_STEPS) (his.lean = lean), (his.leanFor = 0);
      his.x = bd.x;
      his.y = bd.y;
      // What answers him in the level (order 54, `alive/answers.ts`): what this step did to each, read from the play, never written.
      stepAnswers(p);
      // What he plays with on the way (order 134, `alive/chimes.ts`): what this step brought him to is rung at once, where it hangs; the place
      // answers a whole phrase, never over a stinger or a boss.
      stepChimes(p, chime, answerable);
      // Which enemies have just turned (order 76: drawn narrowed for the turn's two steps, `alive/parts.ts`), and the boss (order 77).
      noteTurns(p.enemies, p.t, (p.troll ?? p.boss?.state) as { dir?: number } | null);
      // Which of them have seen him, and what each shows of it (order 132: drawing alone, `alive/notice.ts`).
      noteNotice(p);
      for (let i = 0; i < PARTICLES; i++)
        if (plife[i] > 0) {
          px[i] += pvx[i];
          py[i] += pvy[i];
          pvy[i] += pg[i];
          plife[i]--;
        }
      for (let k = 0; k < LATER; k++)
        if (lAt[k] >= 0 && now >= lAt[k]) {
          voice(lVoice[k]!, lX[k]);
          lAt[k] = -1;
        }
      const t = p.t;
      const b = p.body;
      // Loki's wig, going in behind his curtain (order 131).
      if (heard.x !== null) voice("piece", heard.x), (heard.x = null);
      // On the map (order 144): a bracteate falls into its place, with a coin's small sound.
      const fell = p.def.art.landed?.(t) ?? null;
      if (fell !== null) host.sfx.play?.("coin", 0, at(fell));
      // A flag's tick, as it appears at the top of its pole once the flag is up.
      for (let i = 0; i < p.raisedAt.length; i++) {
        const up = p.raisedAt[i];
        if (up === null || t - up !== HOIST_STEPS) continue;
        const f = p.flags[i];
        ring(f.x + 5, f.bottom - POLE.h - 6, 2, 10, 10, WHITE, now);
        voice("tick", f.x + 5);
      }
      // Ledges on a beat near him: a rattle as one starts its warning, a crumble as it goes.
      for (let i = 0; i < p.def.timed.length; i++) {
        const l = p.def.timed[i];
        const ph = timedPhase(t, l);
        const was = timedPhase(t - 1, l);
        if (ph === was || !near(p, l.x + l.w / 2, 4) || Math.abs(l.y - b.y) > 4 * TILE) continue;
        if (ph === "warn") voice("rattle", l.x + l.w / 2);
        if (ph === "off" && (l.note ?? 0) >= 0) {
          voice("crumble", l.x + l.w / 2);
          for (let k = 0; k < 4; k++) spark(l.x + 2 + ((k * 5) % l.w), l.y + 1, (k - 1.5) * 0.15, 0.2, 20, STAND.warn, 1, 0.06);
        }
      }
      // Pads and bundles: as one starts to go under.
      const pads = (p.grounds?.state as { pads?: { sinkAt: number | null }[] } | undefined)?.pads;
      if (pads)
        for (let i = 0; i < pads.length; i++)
          if (pads[i].sinkAt === t) {
            voice("glug", b.x + PLAYER.w / 2);
            for (let k = 0; k < 4; k++) spark(b.x + 1 + k * 3, b.y + PLAYER.h + 1, 0, -0.3 - k * 0.05, 18, PALETTE.foam, 1, 0);
          }
      // Statues and guards that wake and freeze; swans that turn. Turning between two statues wakes one and
      // freezes the other in the same step: one sound for the pair, the grind of the one that wakes (order 20).
      let woke = false;
      let froze = false;
      /** Where the first statue that woke or froze, and the invader that turned, stand (order 119: heard there). */
      let stood = NaN;
      let turnedAt = NaN;
      /** An invader turned on him this step: the glamour's sting (order 27), once. */
      let turned = false;
      for (let i = 0; i < p.enemies.length; i++) {
        const e = p.enemies[i];
        const c = !!e.calm;
        if (primed && e.alive && c !== calm[i] && STONY.has(e.def.look) && seen(e.x, e.y)) {
          if (c) froze = true;
          else woke = true;
          if (stood !== stood) stood = e.x;
          if (!c) for (let dx = -4; dx <= 4; dx += 8) spark(e.x + dx, e.y - 1, dx * 0.08, -0.2, 16, DUST);
          else ring(e.x, e.y - e.h / 2, e.w / 2 + 6, e.w / 2 + 2, 8, WHITE, now);
        }
        // Whatever turns on him gets a "!" over it (order 22; order 23: more moments): its outline turning from the calm
        // pale to the warning red (a statue, a guard), a swan's warning, a thrower taking aim at him.
        if (primed && e.alive && !c && calm[i] && seen(e.x, e.y)) {
          alert(0, i, now);
          turned = true;
          if (turnedAt !== turnedAt) turnedAt = e.x;
        }
        if (e.alive && e.def.kind === "thrower" && untilThrow(e, t) === WINDUP && seen(e.x, e.y, 0) && Math.abs(e.x - (b.x + PLAYER.w / 2)) < (e.def.reach ?? 7) * TILE) alert(0, i, now);
        calm[i] = c;
        // One that answers him (order 149): what says something is heard, each kind at most once in two seconds.
        const a = e.act;
        if (a && e.alive && seen(e.x, e.y)) {
          const say = a.as === "cry" ? "cry" : a.as === "rise" ? "wings" : a.as === "heels" ? "freeze" : null;
          if (say && t - a.at === (say === "freeze" ? HEELS : 0) && now - (spoke.get(say) ?? -999) >= 120) {
            spoke.set(say, now);
            voice(say, e.x);
          }
          if (a.as === "cry" && t === a.at) alert(0, i, now);
        }
        if (e.def.look === "swan" && e.alive) {
          if (e.n === 180) {
            alert(0, i, now);
            voice("hiss", e.x);
            ring(e.x, e.y - 8, 4, 14, 14, ENEMY.warning, now);
          }
          if (e.n === 240) voice("honk", e.x);
        }
      }
      if (woke) voice("wake", stood);
      else if (froze) voice("freeze", stood);
      if (turned) voice("neon", turnedAt);
      primed = true;
      // Carriers near him: a clunk as one comes to a stop; a ding-dong two thirds of a second before it leaves. One of each a step
      // for what stops on its way (order 71): a raft is two carriers, its deck and its cabin's roof, and two rafts that meet stand
      // still in the same step; the parts sounded together, in step, each as loud as the one.
      let clunk = false;
      let dingDong = false;
      /** Where the carrier that clunked or rang stands (order 119: the first one's middle). */
      let clunkAt = NaN;
      let dingAt = NaN;
      for (let i = 0; i < p.def.carriers.length; i++) {
        const d = p.def.carriers[i];
        // A hook swinging between two landings never stops: a clunk as it comes within four pixels of one,
        // the ding-dong as it turns there and goes back (order 20).
        if (d.kind === "travel" && p.def.landings?.includes(i)) {
          const a = carrierDrawn(d, t, 1);
          if (!near(p, a.x + d.w / 2, 8) || Math.abs(a.y - b.y) > 6 * TILE) continue;
          const span = Math.hypot(d.to.x - d.from.x, d.to.y - d.from.y);
          const k = (s: number) => (1 - Math.cos((2 * Math.PI * (s + (d.offset ?? 0))) / d.period)) / 2;
          const landed = (s: number) => Math.min(k(s), 1 - k(s)) * span <= 4;
          // (Two hooks in step, at Bjørvika, turn at their landings on the same step: one sound for the pair, as for a raft's parts.
          // Order 74: each asked its own, the ding-dong twice as loud.)
          if (landed(t) && !landed(t - 1)) {
            clunk = true;
            if (clunkAt !== clunkAt) clunkAt = a.x + d.w / 2;
            spark(a.x + 1, a.y + 2, 0, -0.2, 12, DUST);
            spark(a.x + d.w - 2, a.y + 2, 0, -0.2, 12, DUST);
          }
          const half = (s: number) => Math.floor(((s + (d.offset ?? 0)) * 2) / d.period);
          if (half(t) !== half(t - 1)) {
            dingDong = true;
            if (dingAt !== dingAt) dingAt = a.x + d.w / 2;
          }
          continue;
        }
        // Only what stops on its way: a lift at its ends, a train at its platforms. Whether it stands is asked of its own
        // timetable, not of its drawn place: a carrier slower than a pixel a step stands still in that rounding on every
        // second or third step, and a raft bobs while it waits (order 70 heard the clunk 33 times a second by Akerselva's
        // logs; order 71). So the clunk comes once, on the step it comes to rest, and the ding-dong once, two thirds of a
        // second before it goes on (at once, for a stop shorter than that).
        if (!(d.kind === "lift" || (d.kind === "path" && d.stops?.length)) || !carrierShown(d, t)) continue;
        const a = carrierDrawn(d, t, 1);
        if (!near(p, a.x + d.w / 2, 8) || Math.abs(a.y - b.y) > 6 * TILE) continue;
        if (!resting(d, t)) continue;
        if (!resting(d, t - 1)) {
          clunk = true;
          if (clunkAt !== clunkAt) clunkAt = a.x + d.w / 2;
          spark(a.x + 1, a.y + 2, 0, -0.2, 12, DUST);
          spark(a.x + d.w - 2, a.y + 2, 0, -0.2, 12, DUST);
        }
        if (t - told[i] > 60 && !resting(d, t + 40)) {
          told[i] = t;
          dingDong = true;
          if (dingAt !== dingAt) dingAt = a.x + d.w / 2;
        }
      }
      if (clunk) voice("arrive", clunkAt);
      if (dingDong) voice("leave", dingAt);
    },

    /** A shadow under everything that moves (order 23), drawn on the street under it: `body` is where he is drawn. Sets the frames' clock. */
    shadows(p: Play, body: { x: number; y: number } | null, alpha: number) {
      clock.t = p.t;
      drawChimes(p);
      shadows(p, body && rests.x ? { x: body.x + rests.x, y: body.y } : body, alpha);
      company.draw(p, alpha);
    },

    /**
     * Something in front of him now and then (order 23), over him on the text canvas, in a dark tone of the level's air;
     * never over the touch pad's buttons or the banner, and gone while a bubble is up or he sits (order 24).
     */
    fore(def: LevelDef, phase: Phase, banner: { x: number; y: number; w: number; h: number } | null, quiet: boolean) {
      const pad = document.body.classList.contains("touch") ? document.getElementById("pad") : null;
      const stageTop = document.getElementById("stage")?.getBoundingClientRect().top ?? 0;
      // Where the picture is seen from: under the page's bar, which the canvases run on up behind.
      const bar = Math.max(0, (document.querySelector("header")?.getBoundingClientRect().bottom ?? 0) - stageTop);
      telltale();
      quiet ||= !!telling.box;
      drawFore(def.id, pad && !pad.hidden ? pad.getBoundingClientRect().top - stageTop : null, airOf(def, phase), banner, quiet, bar);
      // A life's beat going dark, a boss's plate (order 83); a gift's moment, clear of the pad's controls (order 109).
      moments.draw(bar, () => padBoxes(pad, stageTop));
    },

    /** Loki is on, across the water (order 128): the place's name and a sign's words wait. */
    holds: quay.holds,

    /**
     * How low the view goes here (order 138, `floorAt` in `alive/rise.ts`): by where he is, and not by how far it looks on for the raven (order 154's
     * review: by the view's sign on Ekeberg that was over the edge of the deck, and the picture went ninety pixels down and up again just before he called).
     */
    floor: (def: LevelDef, x: number, foot: number, elapsedMs: number, snap: boolean) => floorAt(footing, def, x - leant, foot, elapsedMs, snap),

    /**
     * How far the view stands above where it rests for him on the street here (order 81, ADR 0063), art pixels: the camera's place
     * (`at`, as `camera()` in main.ts has it) against where the same camera puts him standing on the street (`alive/rise.ts`), eased in
     * toward the most the layers part (`PART`).
     * `room`: the pad's, on a touch screen (`below`: what it keeps clear of besides, on the map). Every layer's share of the vertical goes by
     * it; on the line map nothing rises. And with it the height he stands at (order 138, `stand` in `alive/rise.ts`), by which all that is
     * far away is placed: `y`, the height the camera follows, held while he is in the air; `him`, as he is drawn.
     */
    placed(y: number, elapsedMs: number, snap: boolean, at: { x: number; y: number }, focus: Focus, bounds: Bounds, def: LevelDef, map: TileMap, him: { x: number; facing: number; onGround: boolean }, room?: Pad["room"], below?: number): [stands: number, rise: number] {
      /** The top of the view where the camera comes to rest for `f`, with him standing at the height `y`. */
      const rest = (f: Focus, b: Bounds, y: number, facing: number) => {
        const a = follow(at, f, b, view, 0, true);
        return (room?.(a, a, f, b, 0, true, { x: him.x, y: y - PLAYER.h / 2 }, facing, 0, below) ?? a).y;
      };
      const stands = standing(footing, y, rest(focus, bounds, y, him.facing), at.y, him.onGround, elapsedMs, snap);
      glideOn(def, at.y, him.x + PLAYER.w / 2, stands, elapsedMs, snap);
      if (def.id === "kart") return [stands, 0];
      const rf = { x: focus.x, y: streetAt(map, def, focus.x) - PLAYER.h / 2, facing: focus.facing };
      const { floor } = footing;
      const rb = { ...bounds, bottom: view.h > view.w ? Math.max(floor, Math.round(rf.y + view.h / 3)) : floor };
      return [stands, (RISE.now = soften(streetRest(footing, rest(rf, rb, rf.y, rf.facing), elapsedMs, snap) - at.y))];
    },

    /** A far layer's skirt under its share of the vertical (order 81, `alive/rise.ts`), on the layer's pass. */
    skirt(s: number, camY: number, f: number, def: LevelDef, map: TileMap) {
      // The mid-ground's bank runs down to the view's foot: it needs no skirt, and hides what is behind it.
      const m = def.art.midground ?? (def.id === "langkaia" ? LANGKAIA_MID : undefined);
      const banked = !!m && !m.spans;
      if ((f === MID && banked) || f === BETWEEN) return;
      const bank = banked ? (m!.sink ?? 4) - Math.round((1 - MID) * RISE.now) : null;
      skirt(ctx(), s, skirtSpans(map, def, view.camX, camY, Math.abs(s), view.w, view.h, bank), !!def.underground, view.w, view.h);
    },

    /** The mid-ground's haze in a level (order 81): between its near layer's and the street's; the layer between's (order 103), less. */
    midHaze: (def: LevelDef, f = MID) => (f === BETWEEN ? betweenHaze : midHaze)(hazeOf(def)[2]),

    /**
     * The mid-ground (order 81, `alive/midground.ts`), on its own canvas at 0.6 of the camera's speed, in its pass; and the air that moves
     * (order 86, `alive/air.ts`): the far air before its row, the mid air after it.
     */
    midground(def: LevelDef, p: Play, phase: Phase, f = MID) {
      // Order 103 (`alive/between.ts`): the place's own things close behind him, on their own canvas at 0.8 of the camera's speed.
      if (f === BETWEEN) {
        const b = def.art.between ?? (def.id === "langkaia" ? LANGKAIA_BETWEEN : undefined);
        dress(def, phase, "between");
        if (b) drawBetween(def, b, p.map, phase);
        noteLamps();
        return;
      }
      const m = def.art.midground ?? (def.id === "langkaia" ? LANGKAIA_MID : undefined);
      dress(def, phase, "mid");
      const air = airIn(def);
      if (air) drawAirFar(def, air, p.map, p.t, airOf(def, phase));
      if (m) drawMidground(def, m, p.map, def.art.ground(0).top);
      if (air) drawAirMid(def, air, m, p.map, p.t, airOf(def, phase));
    },

    /**
     * The near band (order 81, `alive/band.ts`) on its own canvas: `play`, what he must read on the screen, which it keeps under; `feet`,
     * his feet's row on the screen; `rise`, how far the view stands above where it rests; `pad`, the touch pad's buttons as shown (CSS
     * pixels of the window), which nothing of it lies under.
     */
    band(g: CanvasRenderingContext2D, def: LevelDef, play: Play, phase: Phase, feet: number, rise: number, pad: readonly Rect[]) {
      const band = def.art.band ?? (def.id === "langkaia" ? LANGKAIA_BAND : undefined);
      dress(null, phase, "back");
      // In art pixels, as the pad's room counts them (`roomy` in `game/frame.ts`), with two to spare round each.
      const k = view.dpr / view.k;
      const keep = pad.map((r) => ({ x: Math.floor(r.x * k) - 2, y: Math.floor(r.y * k) - 2, w: Math.ceil(r.w * k) + 4, h: Math.ceil(r.h * k) + 4 }));
      if (band) drawBand(g, def.id, band, play.map, play, airOf(def, phase), feet, rise, keep);
      // A few motes in front of the lane (order 86, `alive/air.ts`), on the band's canvas, off everything he must read.
      const air = airIn(def);
      if (!air?.near) return;
      const prev = ctx();
      setTarget(g);
      drawAirNear(air, play, phase, airOf(def, phase), keep);
      setTarget(prev);
    },

    /**
     * The kit's falling snow kept off the stretch he reads and what else he must read (order 96, #289: `snowOff` in `alive/air.ts`), as
     * the near motes are; with `?debug&tall=0`, as it was.
     */
    snow<F extends { x: number; y: number; size: number }>(snow: F[], play: Play): F[] {
      return TALL96.on ? snowOff(snow, play) : snow;
    },

    /** The page's step count, for a frame drawn without a step (a stepped page's still frame). */
    at(steps: number) {
      now = steps;
      moments.at(steps);
    },

    /** Behind the lane: what the Neon Invaders left in this level (order 27, `alive/invasion.ts`); the air's motes behind it (order 86). */
    invasion(def: LevelDef, v: View) {
      const level = def.id;
      flagsAt(def, v);
      invasion(level, v.t);
      // What else he has dressed up here (order 129, `alive/dressed.ts`).
      drawWorn(def, 1, v.t);
      quay.back(v.t);
      company.behind(v.t);
      const air = airIn(def);
      if (air) drawAirBack(air, v.t);
      // Langkaia's answers (order 55): the first script's level, so they live here, in feel's file.
      if (level === "langkaia") drawLangkaiaAnswers(v.t);
      // Upright, snow falling behind the lane wherever it snows (order 58: the kit's flakes were sparse over a tall view).
      if (view.h > view.w && v.sky.snow) snowBehind(v);
      noteWindows();
    },
    /** The light that falls (order 124, `alive/falling.ts`): 0 once the layers behind the street are drawn, 1 on its backdrop, 2 on the ground. */
    fall(...a: Parameters<typeof fallen>) {
      fallen(...a);
      if (a[0] === 1) lateWorn(a[1], a[2], a[4]);
      if (a[0] === 2) edgesAgain(a[1].depth(1), EDGE_AGAIN[a[4].sky.phase]);
      if (a[0] === 1 || a[0] === 2) drawRing(a[0], a[1].depth(1));
      if (a[0]) return;
      noEdges();
      glide(a[1]);
      quay.far(a[1]);
      farWorn(a[1], a[2], a[4], a[5]);
    },
    /**
     * The card at a level's end filled under its title (`render/finish.ts`, order 42: out of the first script); a line's glamour lifted
     * with it plays its sting (order 27). What a screen reader is told. Its best is read where it is kept, by the body he played and
     * help (order 107, #379: `keptAs`), from the play feel was last given, his.
     */
    card(r: CardResult, def: LevelDef, progress: Progress, lang: "nb" | "en", touch: boolean, bracteate: boolean, toMap: string): string {
      // Low on an upright screen where the sky over him is what he won (order 137), and where the lights are and the feather (order 153).
      document.getElementById("finish")?.classList.toggle("low", !!def.skyEnd || company.still);
      const p = ground.p;
      // The one time the rune does not help (order 153, ADR 0145): the place, the rune, and the button on. Nothing is counted out, and nothing sounds.
      if (company.still) return quietCard(def, toMap);
      // The ski pole's line is the moment's, if it had one (order 109): the card does not say it again.
      const f = fillFinish(moments.told === "pole" ? { ...r, pole: false } : r, def, progress, lang, touch, bracteate, toMap, p ? keptAs(def.id, feelOf(p.body).name, p.help) : def.id);
      // The card's sound (the kit's `clear`), the page's until order 107, which moved it here for the first script's room.
      host.sfx.play?.("clear");
      if (f.lifted) voice("lifted");
      // A run that came back after a reload (order 111): its time is whole, the time away not counted, and the card says so.
      return `${f.say} ${backs.card(lang)}`.trim();
    },
    /**
     * The line under a place's name as he arrives, where the story has one (order 27): the map's until the opening card has
     * been read, the first level's until it is cleared (`first`), Rådhuset's always. Null: the place's own.
     */
    arrival(id: string, lang: "nb" | "en", first: boolean): string | null {
      // A new visit (order 83): its bosses not met yet.
      moments.visit(lang);
      if (begun) quay.visit(begun);
      const s = STORY[lang];
      if (id === "kart") return storyTold() ? null : s.mapSub;
      if (id === "langkaia") return first ? s.arrival.langkaia : null;
      // The encore's own line (order 29), from its block of the story.
      return s.arrival[id] ?? (id === "encore" ? ENCORE[lang].arrival : null);
    },
    /**
     * The story's way in (order 27's opening card; since order 108 told in beats in the game's own hand, `render/wayin.ts`, ADR 0090):
     * the first time he arrives on the map, once (`again` shows it whatever). Its element when shown, so the page can hold the place's
     * name back until it has gone (order 42); null when not. Marks the story told.
     */
    opening(lang: "nb" | "en", stage: HTMLElement, again = false): HTMLElement | null {
      if (!again && storyTold()) return null;
      try {
        localStorage.setItem("viking.told", "1");
      } catch {
        /* A browser that keeps nothing is told every time. */
      }
      return openWayIn(STORY[lang], stage, lang);
    },

    /** What is thrown, as the page draws it: in flight, and what has just struck him (order 76, `render/dusk.ts`). */
    shots: shotsOf,

    /** After dark, under the outlines: each invader's glow of its own neon (order 27). */
    glows(g: CanvasRenderingContext2D) {
      glows(g);
    },

    /** The steps the page should now stop the game for, after a stomp or a hit in this step's answers; asked once, then nought. */
    stop() {
      const n = Math.max(stopFor, moments.hold(), company.hold());
      stopFor = 0;
      return n;
    },
    /**
     * One held step of the page's loop (order 83), `left` steps having been left: a stop's steps count down; a moment's go by its own
     * clock and a key or a touch cuts it short once its first steps are over. The steps left now.
     */
    wait(left: number, input: Pick<Input, "pressed"> & Partial<Pick<Input, "endStep" | "pollPad">>): number {
      // Start pauses while the game is held too (a life's beat, a boss's entrance, a gift), as Escape does (order 113).
      if (padHand && stepped && !company.page) padHand.step(stepped, !!wayIn());
      return company.wait(input) ?? moments.wait(left, input);
    },
    /**
     * The rune's flight over (order 109): the ski pole's moment where this rune gave it, the first time in this browser, then the card
     * (`show`) once it is over (at once where nothing is held). True: the page does not show the card itself.
     */
    toCard<R extends { pole: boolean }>(r: R, show: (r: R) => void): true {
      if (r.pole) moments.gift("pole");
      return moments.after(() => company.atEnd(() => show(r)));
    },
    /** The card after the rune is to go (order 160): whether he has something to do first, and then goes by himself (`company.stays`). */
    stays: company.stays,
    /** The moments of this page (order 83): what is going on, for the tests and `?debug`. */
    moments,
    /** The loop gave no hold for what has just begun (the encore's band plays): no beat, no entrance (order 83). Nought, the steps to hold. */
    unheld(): number {
      // (But what happens once over his stage is let through, order 157: his band is not playing then.)
      return Math.max(moments.unheld(), company.hold());
    },
    /** Run `f` when the beat now beginning is over (the Game over card waits for it): true, so the page does not run it itself. */
    after(f: () => void): true {
      return moments.after(f);
    },
    /** As the page draws a held step: him where a beat has him, and how far the camera may ease (none but in an entrance). */
    held(shown: Body, elapsed: number, halt: boolean): number {
      return moments.held(shown, elapsed, halt);
    },
    /** The least width `def` is drawn at on the screen `el` (order 130): the page asks at each layout, before the view is made. */
    least(def: LevelDef, el: HTMLElement): number {
      const r = el.getBoundingClientRect();
      const v = closerView(r.width, r.height, window.devicePixelRatio || 1, !!def.closer && !WIDE);
      less = v.less;
      return v.min;
    },
    /**
     * Where the camera looks: his lead, a turn eased and growing with his speed (order 84, `alive/lead.ts`), folded into `focus`; then
     * `focus` moved to keep what can reach him in view with him (order 84; his motion in the last step with what carries him, order 95);
     * then, from there, to frame a boss's arena while he is in it and it is awake (order 83, `alive/arena.ts`; order 95: eased from where
     * the threats left it, so the fight's framing comes in and goes out without a jolt). `touch`: the touch pad's controls, whose
     * sides are kept clear of the boss on a phone on its side (order 84, #265). And (order 95, #149) a height the level keeps clear of the bar (`bar` art px tall)
     * looked up to. In a closer view (order 130) the back is what is cut off, and a deep drop is looked down. True when the camera is to jump there now (the cut under a beat's dark, or a beat cut short).
     */
    framing(p: Play, focus: Focus, vw: number, elapsedMs: number, snap: boolean, touch?: readonly Rect[], bar = 0): boolean {
      const pad = touch && view.w > view.h ? padSides(touch, view.cssW, view.k / view.dpr) : undefined;
      const jump = moments.jumps() || company.jumps();
      focus.lookUp = (focus.lookUp ?? 0) + lookUp(p.def.above, p.body.x + PLAYER.w / 2, focus.y, view.h, bar);
      const moved = movedBy(lead, p.body.vx, p.body.x - was.x, elapsedMs, snap || jump);
      // On the sledge the camera looks well ahead, so he is drawn left of the middle and sees what comes.
      focus.x += seated(lead, p, vw, elapsedMs, snap || jump);
      focus.x += leadOf(lead, focus.facing, p.body.vx, elapsedMs, snap || jump, p.riding, less.w, wayOf(p, moved));
      if (less.w) focus.x = backCut(lead, focus.x, less.w, vw, p.map.width, p.def.closer?.opens);
      focus.x += leant = company.leans(focus.x, vw, elapsedMs, snap || jump);
      if (less.h) focus.y += lookDown(p.def.closer, p.body.x + PLAYER.w / 2, focus.y + PLAYER.h / 2, less.short);
      focus.facing = 0;
      // `?debug&fight=0`: the order before (the arena, else the threats).
      if (!FIGHT95.on) {
        if (!frameArena(zone, p, focus, vw, elapsedMs, snap || jump, moments.revealing(), pad)) threats(p, focus, vw, Math.sign(lead.face) || p.body.facing);
        return jump;
      }
      threats(p, focus, vw, Math.sign(lead.face) || p.body.facing, moved, less.w ? lead : undefined, { lead, elapsedMs, snap: snap || jump });
      const held = moments.entering();
      const framed = frameArena(zone, p, focus, vw, elapsedMs, snap || jump, moments.revealing(), pad, held !== null);
      // Back on him by the end of a boss's entrance (order 115, #266): from where the camera stood as the boss's showing ended.
      if (framed && held !== null && held >= ENTRANCE.reveal && !snap && !jump) {
        const cam = view.camXf + vw / 2;
        back ??= cam;
        focus.x = settleX(back, focus.x, cam, held, ENTRANCE.reveal, ENTRANCE.steps, elapsedMs);
      } else back = null;
      if (framed && held !== null && held < ENTRANCE.reveal && !snap && !jump) {
        const cam = view.camXf + vw / 2;
        focus.x = cam + (focus.x - cam) * setOut(held);
      }
      return jump;
    },
    /** A boss's state as it is drawn: in a beat, as before the blow (the rules have already sent it back). */
    was<S>(s: S, troll: boolean): S {
      return moments.was(s, troll);
    },
    /**
     * How far the camera is nudged now (art pixels): order 94's shake at its step (the camera against the blow, so the picture goes its
     * way), or the old fixed offset. The steps are the page's, which stand while the game is held after a blow: the shake holds its first.
     */
    nudge(steps: number) {
      if (steps >= nudge.until) return null;
      if (!nudge.amp) return nudge;
      const v = shakeAt(nudge.amp, nudge.steps, steps - nudge.at);
      return v ? { x: nudge.x ? -nudge.x * v : 0, y: nudge.y ? -nudge.y * v : 0 } : null;
    },

    /**
     * A beaten enemy (order 27): its glamour breaks. Its glammed self flashed as the stomp lands, its marks flying off, then
     * its natural self in the calm outline, leaving its own way, away from him (`alive/death.ts`); the skilling it gave
     * rising. True while drawn.
     */
    beaten(e: Enemy, t: number, look: () => void): boolean {
      const age = t - (e.beatenAt ?? t);
      if (age < 0 || age >= BREAK.end) return true;
      let s = shapes.get(e);
      if (!s) {
        s = broken(e, look, level, Math.sign(e.x - (was.x + PLAYER.w / 2)) || 1);
        shapes.set(e, s);
      }
      drawBreak(s, age, view.reduced);
      // The skilling it gave goes up and is gone.
      if (age < 24 && !view.reduced) drawSkilling(Math.round(e.x - 2), Math.round(e.y - e.h - 4 - age * 0.8), t, 0);
      return true;
    },

    /**
     * After the rune (order 27): an invader the ring of daylight has passed is itself again, drawn in its natural self and
     * the calm outline wherever the rules have it (drawing only: the level is won). True when drawn so.
     */
    lifted(e: Enemy, look: () => void): boolean {
      // Before Loki's ring has reached it (order 128): any bird on the quay.
      if (LIFT_ALL.on || glamour.calm(e.x, e.y)) return natural(e, look, level), true;
      if (lift.at < 0) return false;
      if (!lift.done.has(e)) {
        if (Math.hypot(e.x - lift.x, e.y - e.h / 2 - lift.y) > liftRadius(now - lift.at)) return false;
        lift.done.add(e);
      }
      natural(e, look, level);
      return true;
    },

    /** What is in the air and on the ground of a scene: particles, rings, things rising, marks of things done. Over the street, after the night's tint. */
    world(p: Play, t: number) {
      // The ground's edge over a level's own dark, a little (order 146).
      if (p.def.art.night) edgesAgain(ctx(), EDGE_IN_THE_DARK);
      drawGlitter();
      quay.over(p);
      for (let i = 0; i < PARTICLES; i++) if (plife[i] > 0) R(px[i], py[i], psize[i], psize[i], pcol[i]);
      // The rune's ring of daylight (order 27): plain light running out from the stone, the width of the screen and more.
      if (lift.at >= 0 && now - lift.at < LIFT_STEPS) daylight(lift.x, lift.y, now - lift.at);
      trails(p);
      for (let k = 0; k < RINGS; k++) {
        const age = now - rt[k];
        if (age < 0 || age >= rdur[k]) continue;
        const f = view.reduced ? 1 : age / rdur[k];
        const r = rr0[k] + (rr1[k] - rr0[k]) * f;
        for (let j = 0; j < 12; j++) R(rx[k] + COS[j] * r, ry[k] + SIN[j] * r * 0.8, 1, 1, rcol[k]);
      }
      // A "!" over what has just turned on him: it springs up, swells and shrinks twice, and stands (still, at its full
      // height, with reduced motion).
      for (let k = 0; k < ALERTS; k++) {
        const age = alertHeld[k] ? heldAlertAge(now - alertAt[k], moments.entering()) : now - alertAt[k];
        if (now < alertAt[k] || age >= ALERT_STEPS) continue;
        let x = 0;
        let y = 0;
        if (alertKind[k] === 0) {
          const e = p.enemies[alertIdx[k]];
          if (!e || !e.alive || e.calm) continue;
          x = e.x;
          // Clear of its head (order 41): four pixels higher than it stood, where a crest or a hat's red outline met the "!"'s foot and
          // the two read as one shape.
          y = e.y - e.h - 8;
        } else if (alertKind[k] === 1) {
          const box = p.troll && p.def.trollRules?.box(p.troll);
          if (!box) continue;
          x = box.x + box.w / 2;
          y = box.y - 6;
        } else {
          if (!p.boss) continue;
          const top = p.boss.rules.top(p.boss.state);
          x = top.x;
          y = top.y - 6;
        }
        bang(Math.round(x), Math.round(y), alertSize(age, view.reduced));
      }
      // An arrow at the screen's edge for a flyer about to come into view, or a thrower that could throw at him within a second (order
      // 84), at its height, pointing where it is (`arrowFor`).
      if (EDGE_ARROWS.on && !p.def.underground)
        for (let i = 0; i < p.enemies.length; i++) {
          const e = p.enemies[i];
          const dir = arrowFor(e, view.camX, view.camY, view.w, view.h, lead.run, p.body.x + PLAYER.w / 2);
          if (!dir) continue;
          // Clear of a notch on that side (order 41: with one on its side the arrow stood under it); the safe sides are CSS pixels.
          const notch = Math.ceil((dir > 0 ? safeSides.right : safeSides.left) / unit());
          arrow(dir > 0 ? view.camX + view.w - 3 - notch : view.camX + 2 + notch, Math.round(e.y - e.h / 2), dir);
        }
      // The rune stone glows when he is near it (order 23): a ring of its light, breathing, within four tiles.
      if (p.rune && runeFree(p) && p.runeAt === null && near(p, p.rune.x + 8, 4) && Math.abs(p.rune.y - p.body.y) < 4 * TILE) {
        const r = 11 + (view.reduced ? 0 : Math.sin(now * 0.08) * 1.5);
        for (let j = 0; j < 12; j++) R(p.rune.x + 8 + COS[j] * r, p.rune.y + 8 + SIN[j] * r, 1, 1, PALETTE.runeGlow);
      }
      // Benches he has sat on keep a tick at the end of their back.
      for (let i = 0; i < p.benches.length; i++) {
        const s = p.benches[i];
        if (sat[i] && seen(s.x, s.bottom)) tick(s.x + 7, s.bottom - 21);
      }
      // The cheese and the bracteate rise from where they were, and are gone.
      const c = now - risen.cheese.at;
      if (c < 30 && !view.reduced) {
        const g = ctx();
        g.globalAlpha = 1 - c / 30;
        drawCheese(risen.cheese.x, risen.cheese.y - Math.round(c * 0.6), t);
        g.globalAlpha = 1;
      }
      const a = now - risen.bract.at;
      if (a < 40) {
        const g = ctx();
        g.globalAlpha = view.reduced ? 1 : 1 - Math.max(0, a - 20) / 20;
        const y = risen.bract.y - (view.reduced ? 6 : Math.round(Math.min(a, 20) * 0.6));
        drawBracteate(risen.bract.x, y, t);
        // Its glint: a four-pointed star, on and off.
        if (view.reduced || (a >> 2) % 2 === 0) glint(risen.bract.x + 6, y + 1);
        g.globalAlpha = 1;
      }
      // The ski pole, the first time: it stands up beside him out of the snow, with a glint.
      const pa = now - risen.pole.at;
      if (pa < 50) {
        const b = p.body;
        const h = view.reduced ? PLAYER.h + 4 : Math.min(PLAYER.h + 4, Math.round(pa * 1.2));
        const x = Math.round(b.x + PLAYER.w + 4);
        R(x, b.y + PLAYER.h - h, 1, h, METAL.lampPost);
        R(x - 1, b.y + PLAYER.h - 3, 3, 1, METAL.lampPost);
        if (view.reduced || (pa >> 2) % 2 === 0) glint(x, b.y + PLAYER.h - h + 1);
      }
    },

    /**
     * Things to use (order 19): doors, benches and signs have their corners marked in the "use" cyan, one
     * family at a glance, and keep their light after dark.
     */
    use(p: Play, doors: readonly { x: number; w: number; h: number; bottom: number }[], boards: readonly { cx: number; y: number; w: number; post?: number; h?: number }[], map: boolean) {
      for (let i = 0; i < doors.length; i++) {
        const d = doors[i];
        corners(d.x - 1, d.bottom - d.h - 1, d.w + 2, d.h + 1);
      }
      if (!map)
        for (let i = 0; i < p.benches.length; i++) {
          const s = p.benches[i];
          corners(s.x - 12, s.bottom - 15, 24, 15);
        }
      for (let i = 0, n = 0; i < boards.length; i++) {
        const b = boards[i];
        if (b.post === undefined) continue;
        corners(Math.round(b.cx - b.w / 2) - 1, b.y - 1, Math.round(b.w) + 2, (b.h ?? 10) + 2);
        // A sign that keeps quiet (order 150): three dots over its board, still, until it speaks; and none while the raven has the words, when it would not.
        // (The posts' boards are the signs, in their order.)
        if (p.def.signs[n]?.quiet && telling.up?.sign.i !== n && !company.speaks()) toRead(Math.round(b.cx), b.y);
        n++;
      }
    },

    /**
     * A bubble's lines broken to fit across the screen, off its safe sides, never inside a word (order 60, `render/say.ts`): each
     * line of the kit's bubble is a plate of its own and was not broken, so a long line ran off the screen. Measured in the bubble's
     * font; a line that fits is as it was.
     */
    fit(lines: string[]): string[] {
      const u = textCtx();
      const font = `600 ${Math.max(12, fontPx())}px ${FONT}`;
      const room = roomAcross(view.cssW, safeSides);
      const own = lettered() ? plates(0).measure : null;
      const key = `${own ? `letters ${cellNow()}@${view.dpr}` : font}|${room}`;
      if (fitted.key !== key) (fitted.key = key), fitted.lines.clear();
      return lines.flatMap((line) => {
        let out = fitted.lines.get(line);
        if (!out) {
          u.font = font;
          fitted.lines.set(line, (out = fitLine(line, room, own ?? ((t) => u.measureText(t).width))));
        }
        return out;
      });
    },

    /**
     * A bubble as the page shows it (order 60): its lines fitted (`fit`), and where its top line would stand under the bar (the line
     * map's bar is tall on a short phone, and on a short phone on its side the pad lifts him up the screen), lowered to just under it
     * over his head, or else beside him clear of the pad (`placed`). `bar`: the bar's rows; `pad`: its controls shown, CSS pixels.
     * With the plates it stands in, for the place's name to keep off.
     */
    settle<B extends { x: number; y: number; lines: string[] }>(b: B, him: { x: number; y: number; facing: number }, bar: number, pad: readonly Rect[]): B & { plates: Rect[] } {
      // A boss's plate up (order 83): its words come after it. A gift's (order 109) too; and his bubble that would only say again what it
      // said (the shield's), or say it while the feather falls before it, is not shown.
      if (moments.quiet() || moments.said(b.lines)) return { ...b, lines: [], plates: [] };
      const { measure, h, a } = plates(bar);
      const n = unit();
      const box = { x0: sx(him.x - 2), y0: sy(him.y - 4), x1: sx(him.x + PLAYER.w + 2), y1: sy(him.y + PLAYER.h) };
      const at = placed({ lines: this.fit(b.lines), cx: sx(b.x), foot: sy(b.y) - 8 }, measure, h, a, box, him.facing, pad.map(edges));
      const shown = platesOf(at, measure, h, a).map((q) => ({ x: q.x0, y: q.y0, w: q.x1 - q.x0, h: q.y1 - q.y0 }));
      bubbled = at.lines.length > 0;
      return { ...b, lines: at.lines, x: b.x + (at.cx - sx(b.x)) / n, y: b.y + (at.foot - sy(b.y) + 8) / n, plates: shown };
    },

    /**
     * The words of the sign he runs by, or ran by: where he reads them as he plays (order 135, ADR 0114, `render/read.ts`; drawn in
     * `fore`). `him` as drawn; `name`, the place's name while it is up, which a sign waits for and which then gives way to it; `cut`, something
     * else has the words (a bubble, a talk panel, a card). What a screen reader says: the words whose turn it is.
     */
    read(p: Play, him: { x: number; y: number }, signs: readonly { x: number; bottom: number; i: number }[], lang: "nb" | "en", touch: boolean, steps: number, name: { since: number } | null, cut: boolean, bar: number, pad: readonly Rect[]): string[] | null {
      const t = telling;
      const { by } = t;
      const went = steps - t.at;
      t.at = steps;
      const s = quay.holds() ? undefined : signs.find((q) => isAt(him.x + PLAYER.w / 2, him.y + PLAYER.h, q));
      const words = s && p.def.signs[s.i];
      t.by0 = s?.i ?? -1;
      const lines = words && ((touch && words.touch) || words.lines)[lang];
      const wait = !!name && bannerAlpha(steps - name.since) > 0;
      t.named = wait;
      if (name && wait && by.next && steps - name.since >= NAME.least) name.since = Math.min(name.since, steps - 135) - went;
      // The pad's controls as last shown: it is put away for a moment now and then, and the words stay where they were.
      if (pad.length || !touch) t.pad = pad.map(edges);
      const n = unit();
      const r = (t.r = { w: view.cssW, h: view.cssH, left: safeSides.left, right: safeSides.right, bar: bar * n, unit: n, pad: t.pad });
      const type = typeNow();
      let need: ReturnType<typeof needs> | null = null;
      const met = (place: Place, ls: readonly string[], near: boolean, rests: boolean) => {
        const { all } = blockAt(place, ls, r, type);
        const m = near ? NEAR : 0;
        need ??= needs(p, him);
        return need.some(([what, q]) => !(rests && what === "a ledge") && sx(q.x - m) < all.x1 && all.x0 < sx(q.x + q.w + m) && sy(q.y - m) < all.y1 && all.y0 < sy(q.y + q.h + m));
      };
      const home = homeOf(r, type);
      const was = t.up;
      const up = by.step({
        at: s && lines?.length ? { i: s.i, lines, turned: isTurned(p.def.id, s.i, home), warns: words?.warns, quiet: words?.quiet } : null,
        steps,
        cut: (cut ||= company.speaks()) || moments.quiet(),
        raven: company.speaks(),
        wait,
        still: Math.abs(p.body.vx) < 0.1 && p.body.onGround,
        home,
        met
      });
      // A page stepped with no frame between has them in their place.
      if (up && (up.sign.i !== was?.sign.i || up.place !== t.place || t.gone >= 0)) (t.since = went > COMES ? steps - COMES : steps), (t.gone = -1);
      if (up) (t.up = up), (t.place = up.place);
      // Their time out, they are a moment in going; for anything that comes to them, or speaks, they are gone at once.
      else if (was && t.gone < 0) t.gone = by.turn || cut || view.reduced ? steps - GOES : steps;
      if (!up && was && (cut || steps - t.gone >= GOES || met(t.place, was.sign.lines, false, false))) t.up = null;
      stand(level === "kart" && ((!!t.up && t.place === "sky") || bubbled));
      bubbled = false;
      t.box = null;
      // A sign he nears has its rows painted before he is there, one a frame.
      const near = lettered() ? signs.find((q) => Math.abs(q.x - him.x) < 320 && !t.ready.has(q.i)) : undefined;
      if (near) {
        const w = p.def.signs[near.i];
        const place = isTurned(p.def.id, near.i, home) === (home === "sky") ? "foot" : "sky";
        if (!tellAhead(blockAt(place, ((touch && w.touch) || w.lines)[lang], r, type).lines)) t.ready.add(near.i);
      }
      t.x = signs.find((q) => q.i === t.up?.sign.i)?.x ?? 0;
      return by.turn?.sign.lines ?? null;
    },
    /** The flag the raven sits on the top of (order 150): the tick there waits until he has gone. */
    perched: () => company.onFlag(),
    /** Where the raven sits on the bench, its label stands over him, and not at all while he speaks (order 151): it lay on top of him. */
    clears: (x: number, y: number) => company.lifts(x, y),
    /** By a bench with a game on it: what the button and the label say there, and how far from where the rules have him he is drawn (order 155). */
    rests: (lang: "nb" | "en") => (rests.board ? rest.REST_WORDS[lang] : null),
    aside: () => rests.x,

    /** Where a sign's words are drawn now, CSS pixels: for the pad's note, and `?debug`. */
    words: () => telling.box,

    /**
     * Where a boss's words stand (order 60; the page's rule since order 13: beside its head on the side away from him, never over him
     * nor over its head): there, where the kit's sliding along to keep it on the screen leaves it clear of him, its head, the pad and
     * the bar; else on his side; else over its head; then the same with each line broken to half the screen (`besideBoss`). World
     * pixels, as the page hands the kit a bubble. Its top is the troll's or the boss's, at the height of its top (the page's
     * `bossBubbleAt` until order 98); none, no bubble.
     */
    besideBoss(p: Play, lines: string[], him: { x: number; y: number }, bar: number, pad: readonly Rect[]): { x: number; y: number; lines: string[] } | null {
      let top: { x: number; y: number; w: number } | null = null;
      if (p.troll && p.def.trollRules) {
        const box = p.def.trollRules.box(p.troll);
        top = { x: p.troll.x, y: box.y, w: box.w };
      } else if (p.boss) {
        const t = p.boss.rules.top(p.boss.state);
        top = { x: t.x, y: t.y, w: t.w ?? 32 };
      }
      if (!top) return null;
      const { measure, h, a } = plates(bar);
      const key = lines.join("\n");
      const r = besideBoss(this.fit(lines), top, him, PLAYER, { measure, board: boardWidth, x: sx, y: sy, plateH: h, a }, pad.map(edges), stood.key === key ? stood.at : -1);
      Object.assign(stood, { key, at: r.at });
      return r;
    },

    /** The bubble that says which key (up at a door, at a bench; down at the shield's lesson): framed in the same cyan. */
    hint(h: { x: number; y: number; text: string } | null) {
      if (!h) return;
      if (lettered()) {
        // In the game's own letters (order 91): a glyph pixel's frame round the hand's plate, its corners cut.
        const w = HAND.plateW(h.text);
        const hh = HAND.plateH();
        const left = Math.max(6 + safeSides.left, Math.min(view.cssW - w - 6 - safeSides.right, sx(h.x) - w / 2));
        return hintFrame(left, sy(h.y) - 8 - hh, w, hh);
      }
      const u = textCtx();
      u.font = `600 ${Math.max(12, fontPx())}px ${FONT}`;
      const w = u.measureText(h.text).width + 18;
      const hh = Math.max(24, fontPx() + 12);
      // Where the kit's bubble stands: off the safe sides too (order 60: under a notch the frame stood beside its bubble).
      const left = Math.max(6 + safeSides.left, Math.min(view.cssW - w - 6 - safeSides.right, sx(h.x) - w / 2));
      const bottom = sy(h.y) - 8;
      u.strokeStyle = ROLES.use;
      u.lineWidth = 2;
      u.beginPath();
      if (u.roundRect) u.roundRect(left - 1, bottom - hh - 1, w + 2, hh + 2, hh / 2 + 1);
      else u.rect(left - 1, bottom - hh - 1, w + 2, hh + 2);
      u.stroke();
    },

    /**
     * A lift or a train that stands and will set off within two thirds of a second: its stripe flashes (steady with reduced motion).
     * Asked of its own timetable, as the ding-dong is (`resting`; order 72): its drawn place in whole pixels stood still on every
     * second or third step of a carrier slower than a pixel a step, and a raft bobs while it waits.
     */
    leaving(d: CarrierDef, t: number): boolean {
      return leavingSoon(d, t) && (view.reduced || (t >> 3) % 2 === 0);
    },

    /** How strongly he is drawn: blinking after a hit, he is drawn half there every other fifth of a step. */
    alpha(p: Play): number {
      if (!blink(p) || view.reduced) return 1;
      return Math.floor(p.t / 5) % 2 ? 0.35 : 1;
    },

    /**
     * Over him, on the text canvas: the hurt red as he is hit; while he blinks, a pale figure every other
     * fifth of a step (it reads after dark as well as by day; with reduced motion, a still pale outline);
     * and under any sky but the day's, a warm rim round him, as the enemies have theirs (his blue is near the
     * evening's water).
     */
    him(p: Play, body: Body, walk: number, phase: "day" | "evening" | "twilight" | "night", look: Look, alpha: number) {
      // (By a bench that is taken he is at its end: `alive/rests.ts`.)
      if (rests.x) body = { ...body, x: body.x + rests.x };
      // Where he stands on the screen, for the way in's view that starts on him (order 108).
      wayIn()?.him(sx(body.x + PLAYER.w / 2), sy(body.y + PLAYER.h / 2));
      if (alpha <= 0) return;
      const g = textCtx();
      const n = unit();
      // A life's beat (order 83): him as it has him, his helmet flying; and lying there under the Game over card.
      const beat = moments.pose();
      if (beat) return void drawBeat(g, beat, phase, look, n);
      // Nothing blinks or flashes while the beat holds the game (the clock it goes by is stopped).
      const still = moments.moment?.kind === "fall";
      const seated = !!p.sitting || p.riding;
      // Seated the page lowers him three pixels, as the front page's person sits; his frames sit by themselves.
      const ox = snap(sx(body.x));
      const oy = snap(sy(body.y - (seated ? 3 : 0)));
      // His frame (order 23): picked from what the rules keep. While the helmet comes down onto him at a door the
      // front page's person is drawn, helmet and cape as they come.
      const arriving = look.helmetOffset !== undefined || look.capeRows !== undefined;
      // What of him reaches out of his box into a wall is not drawn (order 74: the cape streaming up by a wall as he drops).
      const wx = Math.round(body.x);
      const wy = Math.round(body.y - (seated ? 3 : 0));
      const f = arriving ? null : outOfWalls(dressed(worn(pose(p, body, walk), p.t), phase, !!look.gold, look.pompom), body.facing, wx, wy, (x, y) => solidAt(p, x, y));
      drawHim(g, f, body, walk, phase, look, ox, oy, n, alpha * (blink(p) && !view.reduced && !still && Math.floor(p.t / 5) % 2 ? 0.35 : 1));
      fillGrid(f, body, walk, phase, look);
      // The place's light on him, and he in its wet stone (order 124).
      if (!blink(p)) {
        onHim(g, p.def, phase, p.t, grid, GW, GH, ox - GM * n, oy - GM * n, n, alpha);
        if (body.onGround && !seated && solidAt(p, Math.round(body.x + PLAYER.w / 2), Math.round(body.y + PLAYER.h + 2))) inWet(g, p.def, phase, snap(sy(body.y + PLAYER.h)), n, () => drawHim(g, f, body, walk, phase, look, ox, oy, n, alpha));
      }
      const blinking = blink(p);
      // By day on an upright screen (order 84, G38) a rim as well, so he is found by his shape where he is 23 CSS px tall.
      const day = phase === "day" && view.h > view.w ? DAY_RIM[HIM_RIM.day] : null;
      if (phase !== "day" || day || (blinking && view.reduced)) {
        g.globalAlpha = alpha * (blinking && view.reduced && phase === "day" ? 0.75 : day ? day[1] : phase === "day" ? 0.75 : RIM_ALPHA[phase]);
        g.fillStyle = blinking && view.reduced ? WHITE : day ? day[0] : RIM;
        for (let r = 0; r < GH; r++)
          for (let c = 0; c < GW; c++) {
            if (grid[r * GW + c]) continue;
            if (grid[r * GW + c - 1] || grid[r * GW + c + 1] || grid[(r - 1) * GW + c] || grid[(r + 1) * GW + c]) g.fillRect(ox + (c - GM) * n, oy + (r - GM) * n, n, n);
          }
      }
      const flash = now < flashUntil && !view.reduced && !still;
      const pale = blinking && !view.reduced && !still && Math.floor(p.t / 5) % 2 === 1;
      if (flash || pale) {
        g.globalAlpha = flash ? 0.85 : 0.7 * alpha;
        g.fillStyle = flash ? ENEMY.warning : PALE;
        for (let r = 0; r < GH; r++) for (let c = 0; c < GW; c++) if (grid[r * GW + c]) g.fillRect(ox + (c - GM) * n, oy + (r - GM) * n, n, n);
      }
      g.globalAlpha = 1;
    },

    heartsShown,
    pose,

    /** The header, every frame: a heart breaking, the rest pulsing once, the last one's slow pulse, the counts ticking. */
    hud(p: Play, map: boolean) {
      quay.drawn();
      company.drawn();
      if (!map) ahead(p.def);
      tidy();
      // The way in over the map (order 108), drawn on its own canvas once a frame.
      wayIn()?.draw();
      const hearts = host.hearts;
      if (!hearts) return;
      const shown = map ? fullHearts(p) : heartsShown(p);
      // A heart filled: a blip, once each.
      if (fill && shown !== lastShown && shown > lastShown) {
        voice("heart");
        pop.hearts = now;
      }
      lastShown = shown;
      const reduced = view.reduced;
      for (let i = 0; i < hearts.length; i++) {
        const h = hearts[i];
        let s = 1;
        let glow = "";
        const age = now - pop.hearts;
        if (i < shown && age < 12 && !reduced) s = 1 + 0.3 * (1 - age / 12);
        // One heart left: it keeps a slow pulse (with reduced motion, a still red ring).
        if (!map && shown === 1 && i === 0) {
          if (reduced) glow = `drop-shadow(0 0 1.5px ${ENEMY.warning})`;
          else s = Math.max(s, 1 + 0.14 * (0.5 + 0.5 * Math.sin((now / 60) * Math.PI * 2)));
        }
        style(h, s === 1 ? "" : `scale(${s.toFixed(2)})`, glow);
      }
      // The heart lost: it breaks in two where it was, the halves falling apart (still, with reduced motion).
      const broke = now - pop.broke;
      const host0 = hearts[pop.broken];
      if (broke < 30 && host0) {
        const bh = brokenHeart(host0);
        const k = reduced ? 0.2 : Math.min(1, broke / 24);
        bh.svg.style.display = "";
        bh.left.setAttribute("transform", `translate(${(-1.5 * k).toFixed(2)} ${(3 * k * k).toFixed(2)}) rotate(${(-25 * k).toFixed(1)} 3 6)`);
        bh.right.setAttribute("transform", `translate(${(1.5 * k).toFixed(2)} ${(3 * k * k).toFixed(2)}) rotate(${(25 * k).toFixed(1)} 4 6)`);
        bh.svg.style.opacity = reduced ? "1" : (1 - Math.max(0, broke - 12) / 18).toFixed(2);
      } else if (bh0) bh0.svg.style.display = "none";
      // Lit colours, read on the bar's board (order 85: they were dark, for its cream).
      ticked(host.coins, now - pop.coins, "#e8a46a");
      ticked(host.lives, now - pop.lives, pop.livesDown ? ENEMY.warning : "#86d993");
      ticked(host.gold, now - pop.gold, "#ffd36b");
    },

    /** The maze's feather comes to rest on his shoulder: a glint and three high notes; then its moment (order 109). */
    feather(x: number, y: number) {
      ring(x, y, 3, 12, 14, WHITE, now);
      burst(x, y, 8, 0.6, 20, FEATHER.vane, WHITE, 0.01);
      voice("feather");
      moments.gift(golden ? "gold" : "feather");
    },

    /**
     * On the map after a level cleared for the first time: its stone's tick arrives with a flourish, and the
     * station it opened answers (line 2's first, when Vålerenga opened it). Once only.
     */
    arrive(cleared: number, opened: number | null, line2: boolean) {
      const x = stationX(cleared);
      const y = LINE_Y - 38;
      ring(x, y, 4, 18, 22, COIN.gold, now);
      burst(x, y, 12, 0.8, 26, COIN.gold, WHITE, 0.01);
      voice("stone", x);
      if (opened !== null) {
        ring(stationX(opened), LINE_Y - 12, 18, 6, 26, ROLES.speech.bubble, now + 30);
        later("open", now + 30, stationX(opened));
        if (line2) later("rise", now + 60);
      }
    }
  };
}

// --- Drawing helpers -----------------------------------------------------------------------------------

/** The pale of his blinking figure; the warm rim round him after dusk (not the enemies' cold one), and how strongly it is drawn. */
const PALE = "#fff6e0";
export const RIM = "#ffe2a0";
export const RIM_ALPHA = { evening: 0.75, twilight: 0.75, night: 0.9 };
/**
 * His rim by day on an upright screen (order 84, G38, ADR 0066): its colour and strength, by name; `HIM_RIM.day` is the one drawn
 * (`?debug&rim=<name>` tries another; `none` is the page before order 84). With reduced motion his blinking is still the white rim.
 */
export const DAY_RIM: Record<string, [string, number] | null> = { warm: [RIM, 0.75], dark: ["#16131c", 0.7], none: null };
export const HIM_RIM = { day: "warm" };
/** The dash's streak beside his blue; the fireworks' colours, the flag's and a lamp's. */
const STREAK = "#90a3c6";
const FIRE = [FLAG.red, FLAG.white, FLAG.blue, LAMP];
/** A four-pointed glint round (x, y). */
function glint(x: number, y: number) {
  R(x - 2, y, 5, 1, WHITE);
  R(x, y - 2, 1, 5, WHITE);
}

const CHECK = [3, 4, 3, 2, 1];
/** The corners of a thing to use, two pixels each way, in the "use" cyan. */
function corners(x: number, y: number, w: number, h: number) {
  if (x + w < view.camX || x > view.camX + view.w || y + h < view.camY || y > view.camY + view.h) return;
  const c = ROLES.use;
  R(x, y, 3, 1, c);
  R(x, y, 1, 3, c);
  R(x + w - 3, y, 3, 1, c);
  R(x + w - 1, y, 1, 3, c);
  R(x, y + h - 1, 3, 1, c);
  R(x, y + h - 3, 1, 3, c);
  R(x + w - 3, y + h - 1, 3, 1, c);
  R(x + w - 1, y + h - 3, 1, 3, c);
}

/** A tick: the dark disc with the pale check, as on a raised flag and an earned rune. */
function tick(x: number, y: number) {
  R(x + 1, y, 5, 7, "#1f1a17");
  R(x, y + 1, 7, 5, "#1f1a17");
  for (let k = 0; k < 5; k++) R(x + 1 + k, y + CHECK[k], 1, 1, WHITE);
}

/** The looks that are stone until he looks away or comes near (Vigelandsparken's statues, Gamlebyen's guards). */
const STONY = new Set(["statue", "bronze", "guard"]);

/** True while he blinks after a hit. */
const blink = (p: Play) => p.t < p.safeUntil && p.run.state === "running";

/** A world pixel inside solid ground: a solid tile of the map, not a ledge he jumps up through, nor a slope (order 74, `outOfWalls`). */
function solidAt(p: Play, x: number, y: number): boolean {
  const c = Math.floor(x / TILE);
  const r = Math.floor(y / TILE);
  return c >= 0 && r >= 0 && c < p.map.cols && r < p.map.rows && p.map.isSolid(c, r) && !p.map.isOneWay(c, r) && p.map.rampAt(x) === null;
}

/** His pixels this frame, on a grid a pixel bigger all round than his frames reach, made once. */
const GM = MARGIN + 1;
const GW = PLAYER.w + 2 * GM;
const GH = PLAYER.h + 2 * GM;
const grid = new Uint8Array(GW * GH);
function fillGrid(f: Frame | null, body: Body, walk: number, phase: "day" | "evening" | "twilight" | "night", look: Look) {
  grid.fill(0);
  if (f) pixels(f, body.facing, PLAYER.w, setCell);
  else playerPixels(body, walk, phase, setCell, look);
}
const setCell = (c: number, r: number) => {
  if (c + GM >= 0 && c + GM < GW && r + GM >= 0 && r + GM < GH) grid[(r + GM) * GW + c + GM] = 1;
};

/**
 * Him, on the text canvas over everything: a faint glow behind him (as the front page's person has), then his frame,
 * a rectangle a run; while the helmet comes down onto him, the front page's person.
 */
/**
 * Him in a life's beat (order 83, `alive/moments.ts`): his frame where the beat has him (in the hurt red on the blow's own steps), his
 * helmet turning over as it flies, a little dust where he lands. Never blinking.
 */
function drawBeat(g: CanvasRenderingContext2D, b: Pose, phase: string, look: Look, n: number) {
  const ox = snap(sx(b.x));
  const oy = snap(sy(b.y));
  const body = { facing: b.facing } as Body;
  if (b.frame) drawHim(g, dressed(worn(b.frame), phase, !!look.gold, look.pompom), body, 0, phase, look, ox, oy, n, 1);
  if (b.frame && b.flash) {
    g.globalAlpha = 0.85;
    g.fillStyle = ENEMY.warning;
    pixels(b.frame, b.facing, PLAYER.w, (c, r) => g.fillRect(ox + c * n, oy + r * n, n, n));
    g.globalAlpha = 1;
  }
  if (b.helmet) {
    const h = dressed(b.helmet.frame, phase, !!look.gold, look.pompom);
    const hx = snap(sx(b.helmet.x));
    const hy = snap(sy(b.helmet.y));
    pixels(h, b.facing, h.x1, (c, r, colour) => {
      g.fillStyle = colour;
      g.fillRect(hx + c * n, hy + r * n, n, n);
    });
  }
  if (b.dust >= 0 && b.dust < 8) {
    // Dust off the ground on each side of him as he lands, spreading and settling.
    const cx = sx(b.x + PLAYER.w / 2);
    const gy = sy(b.y + (b.frame?.y1 ?? PLAYER.h)) - n;
    g.globalAlpha = 1 - b.dust / 8;
    g.fillStyle = DUST;
    for (const k of [-1, 1]) for (let j = 0; j < 3; j++) g.fillRect(snap(cx + k * (6 + j * 3 + b.dust) * n), snap(gy - (j + Math.min(2, b.dust / 3)) * n), n, n);
    g.globalAlpha = 1;
  }
}

function drawHim(g: CanvasRenderingContext2D, f: Frame | null, body: Body, walk: number, phase: string, look: Look, ox: number, oy: number, n: number, alpha: number) {
  const cx = ox + (PLAYER.w / 2) * n;
  const cy = oy + (PLAYER.h / 2) * n;
  g.globalAlpha = alpha;
  const glow = g.createRadialGradient(cx, cy, 0, cx, cy, 11 * n);
  const tone = phase === "day" ? "255, 255, 255" : "255, 232, 190";
  glow.addColorStop(0, `rgba(${tone}, ${phase === "day" ? 0.09 : 0.11})`);
  glow.addColorStop(1, `rgba(${tone}, 0)`);
  g.fillStyle = glow;
  g.fillRect(cx - 11 * n, cy - 11 * n, 22 * n, 22 * n);
  if (f) {
    const r = f.runs;
    for (let i = 0; i < r.length; i += 4) {
      g.fillStyle = f.ink[r[i + 3]];
      const x = body.facing > 0 ? r[i] : PLAYER.w - r[i] - r[i + 2];
      g.fillRect(ox + x * n, oy + r[i + 1] * n, r[i + 2] * n, n);
    }
  } else
    playerPixels(body, walk, phase as "day", (c, r, colour) => {
      g.fillStyle = colour;
      g.fillRect(ox + c * n, oy + r * n, n, n);
    }, look);
  g.globalAlpha = 1;
}

/** Records a beaten enemy's look as it was alive: its rectangles and colours (each through `ink`). */
function record(e: Enemy, look: () => void, ink: (c: string) => string = (c) => c): Shape {
  const r: number[] = [];
  const c: string[] = [];
  const g = ctx();
  const rec = {
    fillStyle: "",
    fillRect(x: number, y: number, w: number, h: number) {
      r.push(x + view.camX, y + view.camY, w, h);
      c.push(ink(rec.fillStyle));
    }
  } as unknown as CanvasRenderingContext2D & { fillStyle: string };
  // The look is drawn as it was a step before it was beaten, into the recorder only.
  const alive = e.alive;
  e.alive = true;
  setTarget(rec);
  try {
    look();
  } finally {
    setTarget(g);
    e.alive = alive;
  }
  return { r, c };
}


/** The touch pad's controls as they stand over the stage (CSS pixels from its top left), for a gift's moment to keep clear of. */
function padBoxes(pad: HTMLElement | null, top: number): Box[] {
  if (!pad || pad.hidden || pad.classList.contains("off")) return [];
  const left = document.getElementById("stage")?.getBoundingClientRect().left ?? 0;
  return [...pad.querySelectorAll<HTMLElement>(".move, button")]
    .filter((e) => !e.hidden)
    .map((e) => e.getBoundingClientRect())
    .filter((r) => r.width > 0)
    .map((r) => ({ x: r.left - left, y: r.top - top, w: r.width, h: r.height }));
}

/** Whether the story has been told in this browser (`localStorage["viking.told"]`); showing its way in marks it so. */
function storyTold(): boolean {
  try {
    return localStorage.getItem("viking.told") === "1";
  } catch {
    return true;
  }
}

/** How long the rune's ring of daylight runs, in steps, and how far it has gone (world pixels). */
const LIFT_STEPS = 50;
const liftRadius = (age: number) => 8 + Math.max(0, age) * (view.reduced ? 99 : 9);
const DAYLIGHT = "#fff6e0";

/** The ring of daylight at `age` steps: two pixels thick, fading as it goes (with reduced motion, nothing moves: it is not drawn, and every invader in view is itself at once). */
function daylight(x: number, y: number, age: number) {
  if (view.reduced) return;
  const r = liftRadius(age);
  const g = ctx();
  const a = g.globalAlpha;
  g.globalAlpha = a * (1 - age / LIFT_STEPS) * 0.8;
  // A dot every four pixels or so round it (at most 200: the ring is drawn for under a second, after the level is won).
  const n = Math.min(200, Math.round(r * 1.6));
  for (let j = 0; j < n; j++) {
    const k = (j / n) * Math.PI * 2;
    R(Math.round(x + Math.cos(k) * r), Math.round(y + Math.sin(k) * r), 3, 2, DAYLIGHT);
  }
  g.globalAlpha = a;
}

/**
 * An invader's broken glamour (order 27): its look drawn a step before, glammed (in its level's lean), its natural self
 * (bare of its marks, in its natural ramp) still and a step on in its cycle, and its marks alone.
 */
/** The top of the water a stomped jumper leapt from (order 77), noted on the step it is stomped. */
const waterOf = new WeakMap<Enemy, number>();
function broken(e: Enemy, look: () => void, level: string, away: number): Broken {
  const name = naturalName(drawnLook(e.def), e.def.kind, level);
  const nat = NATURAL[name];
  const leaned = (c: string) => lean[c] ?? c;
  const ink = (c: string) => nat?.ink[c] ?? c;
  const glammed = record(e, look, leaned);
  glam.mode = "bare";
  const x = e.x;
  const was = forced.state;
  try {
    forced.state = nat?.leave === "stay" ? "idle" : "move";
    const n0 = record(e, look, ink);
    e.x += 3 * e.dir;
    const n1 = nat?.leave === "stay" ? n0 : record(e, look, ink);
    e.x = x;
    forced.state = was;
    glam.mode = "marks";
    const marks = record(e, look, leaned);
    return { glammed, natural: [n0, n1], marks: marks.r.length ? marks : null, leave: nat?.leave ?? "run", away, struck: struckOf(name), feet: Math.round(e.y), under: waterOf.get(e) };
  } finally {
    e.x = x;
    forced.state = was;
    glam.mode = "glam";
  }
}

/** An invader drawn as its natural self (bare of its marks, in its natural ramp), outlined in the calm pale. */
function natural(e: Enemy, look: () => void, level: string) {
  const ink = NATURAL[naturalName(drawnLook(e.def), e.def.kind, level)]?.ink ?? {};
  const kept = { ...lean };
  for (const k of Object.keys(lean)) delete lean[k];
  Object.assign(lean, ink);
  glam.mode = "bare";
  try {
    outlined(look, e, ROLES.calm);
  } finally {
    glam.mode = "glam";
    for (const k of Object.keys(lean)) delete lean[k];
    Object.assign(lean, kept);
  }
}

/** A count in the header that has just changed: it swells and shrinks back (with reduced motion it only takes a colour a moment). */
function ticked(el: HTMLElement | undefined, age: number, colour: string) {
  if (!el) return;
  if (age < 0 || age >= 16) return style(el, "", "");
  if (view.reduced) return style(el, "", "", colour);
  style(el, `scale(${(1 + 0.35 * (1 - age / 16)).toFixed(2)})`, "", colour);
}

/** Sets an element's transform, filter and colour only when they change. */
function style(el: HTMLElement | SVGElement, transform: string, filter: string, colour = "") {
  const s = (el as HTMLElement).style;
  if (s.transform !== transform) s.transform = transform;
  if (s.filter !== filter) s.filter = filter;
  if (s.color !== colour) s.color = colour;
}

let lastShown = HEARTS;
let bh0: { svg: SVGSVGElement; left: SVGGElement; right: SVGGElement } | null = null;
/** The broken heart: the waffle heart in two halves along a crack, laid over the heart that was lost. */
function brokenHeart(over: SVGSVGElement) {
  const SVG = "http://www.w3.org/2000/svg";
  if (!bh0) {
    const svg = document.createElementNS(SVG, "svg");
    svg.setAttribute("viewBox", "0 0 7 7");
    svg.setAttribute("aria-hidden", "true");
    svg.classList.add("broken");
    const left = svg.appendChild(document.createElementNS(SVG, "g"));
    const right = svg.appendChild(document.createElementNS(SVG, "g"));
    // The crack runs down the middle, zigzagging: on each row, the columns left of it go with the left half.
    const CRACK = [3, 3, 4, 3, 3, 4, 4];
    WAFFLE.forEach((row, y) =>
      [...row].forEach((ch, x) => {
        if (ch === ".") return;
        const r = document.createElementNS(SVG, "rect");
        r.setAttribute("x", String(x));
        r.setAttribute("y", String(y));
        r.setAttribute("width", "1");
        r.setAttribute("height", "1");
        r.setAttribute("fill", ch === "c" ? FOOD.waffleCrust : ch === "o" ? FOOD.waffleShade : FOOD.waffleDough);
        (x < CRACK[y] ? left : right).appendChild(r);
      })
    );
    svg.style.cssText = "position:absolute;pointer-events:none;overflow:visible;display:none";
    bh0 = { svg, left, right };
  }
  const parent = over.parentElement!;
  if (bh0.svg.parentElement !== parent) parent.appendChild(bh0.svg);
  if (getComputedStyle(parent).position === "static") parent.style.position = "relative";
  const at = over.getBoundingClientRect();
  const box = parent.getBoundingClientRect();
  bh0.svg.style.left = `${at.left - box.left}px`;
  bh0.svg.style.top = `${at.top - box.top}px`;
  bh0.svg.style.width = `${at.width}px`;
  bh0.svg.style.height = `${at.height}px`;
  return bh0;
}
/** The header's waffle heart (`WAFFLE_HEART` in main.ts), its edge the crust's shade (order 41). */
const WAFFLE = [".oo.oo.", "odcocdo", "ocdcdco", "odcdcdo", ".ocdco.", "..odo..", "...o..."];

/**
 * A troll's or a boss's event made audible and said (order 98, ADR 0080: the page's own until then, `react` in `main.ts`, called at the
 * same place among its other sounds): the troll's sounds (its tell and a hit are `createFeel`'s), the other bosses', and their words,
 * which are their levels'. Only levels after Langkaia have them, and every such level's file brings this one with it.
 */
/** What `gone` asks before it shows the card (`company.atLast`). */
let lastly: Pick<ReturnType<typeof createCompany>, "atLast" | "asks"> | null = null;

/**
 * The encore over (order 29): he has gone. No rune and nothing counted: its best time, kept under `key` (`timeKey`: by body, and apart
 * with help), and its card. Order 106 moved it here from the first script, for room: the encore's file brings this one.
 */
export function gone(p: Play, progress: Progress, key: string, save: (p: Progress) => void, card: (r: CardResult) => void) {
  const ms = elapsedMs(p);
  const newBest = !(progress.best[key] <= ms);
  if (newBest) save({ ...progress, best: { ...progress.best, [key]: ms } });
  // Since order 157 there may be something before it, once: then the card comes when that is over.
  const show = () => card({ ms, newBest, gold: false, found: p.found, total: p.skilling.length, clean: !p.hurt, pole: false, home: false, opened: false });
  lastly ? lastly.atLast(show) : show();
}

/** Where a thing at world x is heard (order 119, `game/score/pan.ts`), in the view as it is now. */
const there = (x: number) => whereOf(x, view.camX, view.w);
/** Where the troll or the boss stands, for its sounds (order 119): the troll's box's middle, the boss's top; else not a number. */
function bossAt(p: Play): number {
  const box = p.troll && p.def.trollRules?.box(p.troll);
  if (box) return box.x + box.w / 2;
  return p.boss ? p.boss.rules.top(p.boss.state).x : NaN;
}
/** The x of the one of `things` nearest x (the sheep he landed on), or x itself where there is none. */
function nearest(things: readonly { x: number }[], x: number): number {
  let best = x;
  for (const t of things) if (best === x || Math.abs(t.x - x) < Math.abs(best - x)) best = t.x;
  return best;
}

export function bossHeard(p: Play, ev: Events, lang: "nb" | "en", sfx: Pick<Sfx, "play">, says: (lines: string[], steps: number, key?: string) => void) {
  if (ev.troll) {
    const sound: Record<string, SfxName> = { wake: "gate", slam: "cannon", stone: "fanfare" };
    if (sound[ev.troll]) sfx.play(sound[ev.troll], 0, there(bossAt(p)));
    const words = p.def.bossWords?.[ev.troll === "hit" ? `hit${Math.min(3, p.troll?.hits ?? 1)}` : ev.troll === "rest" ? "miss" : ev.troll];
    if (words) says(words[lang].split("\n"), ev.troll === "miss" || ev.troll === "rest" ? BOSS_HINT_STEPS : BOSS_LINE_STEPS);
  }
  if (ev.boss) {
    const sound: Record<string, SfxName> = { wake: "gate", slam: "cannon", line: "stomp", beaten: "fanfare" };
    if (sound[ev.boss]) sfx.play(sound[ev.boss], 0, there(bossAt(p)));
    // (His last line not when he has something to ask, order 157: then he says that in its place.)
    const asks = ev.boss === "beaten" && !!lastly?.asks();
    const words = asks ? undefined : p.def.bossWords?.[ev.boss];
    if (asks) says([], 0);
    if (words) says(words[lang].split("\n"), /^miss|^rest/.test(ev.boss) ? BOSS_HINT_STEPS : BOSS_LINE_STEPS, ev.boss);
  }
}
/** Steps after the rune he looks up at the sky he won (order 137), where the level has one: the ring is gone by then. */
const LOOKS_UP = 60;
/** How long a boss's line, and a hint after a round with no hit, stay over it (steps). */
const BOSS_LINE_STEPS = 180;
const BOSS_HINT_STEPS = 300;

/** While he sits in a cannon's barrel: the first second of its arc, dotted (order 98: the page's own until then; only Akershus has cannons). */
export function cannonDots(p: Play, i: number) {
  for (const d of cannonArc(p, i, 60, 2)) {
    R(Math.round(d.x), Math.round(d.y), 2, 2, SHIMMER);
    R(Math.round(d.x) + 1, Math.round(d.y) + 2, 2, 1, INK);
  }
}
