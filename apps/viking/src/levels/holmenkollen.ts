import { box, column, layerWorldX, lit } from "@larshansen/pixelkit/backdrop";
import type { CarrierDef, Lift, Travel } from "@larshansen/pixelkit/carrier";
import { PLAYER, TILE } from "@larshansen/pixelkit/config";
import { kept, stamp } from "@larshansen/pixelkit/kept";
import { LOAD_STEPS, type Launcher } from "@larshansen/pixelkit/launcher";
import { R, layerX, light, mix, view } from "@larshansen/pixelkit/paint";
import { BRICK, CREATURE, FACADE, FLAG, GLASS, ICY, INK, LAND, LAMP, METAL, PAINT, PALETTE, PARADE, PLANTS, ROOF, SNOW, STONE, WHITE } from "@larshansen/pixelkit/palette";
import { ICE, type Surface } from "@larshansen/pixelkit/surface";
import { timedPhase, type TimedLedge } from "@larshansen/pixelkit/timed";
import { rampHeight, type Ramp, type TileMap } from "@larshansen/pixelkit/tilemap";
import type { EnemyDef } from "../game/enemies";
import { tbaneDoor } from "../render/furniture";
import { drawLook, drawLookShot } from "../render/looks";
import { FOE_INK, SHADES, foeLooks, mark, seeing, type Looks } from "../alive/foes";
import { part, type Poses, type Upper } from "../alive/notice";
import { frame } from "../alive/frames";
import { mapBuilder } from "./build";
// What he may play with on the way (order 134): registers itself.
import "./holmenkollenChimes";
import { hisHolmenkollen } from "./holmenkollenHis";
import { plane } from "../alive/depth";
import { darker, drawFar, farPiece } from "../alive/far";
import { crowdFlag, flagFlying, person } from "../alive/things";
import { birdIn } from "../alive/dent";
import { custom, drawProp, hash, tile as textured, type Grain } from "../alive/ground";
import { CAST, box as pbox, dot, post, prop, skiWood, skis, tone, type Grid, type Stuff } from "../alive/props";
import { inTheGround, skyBand, underBand } from "../alive/upright";
import { answers, drawAnswers, prints, shed } from "../alive/answers";
import { along, cast, cover, glints, halo, lay, motes, over, rgba, road, stepsOf, sun, thrown, tops, treeShade, wash } from "../alive/falling";
import type { LevelDef, View } from "./types";

/** Whether world x0..x1 is on the screen (as the kit's `seen`; kept here so this level's file takes no new import, as order 51 found). */
const seen = (x0: number, x1: number) => x1 > view.camX && x0 < view.camX + view.w;

// Level 5, rune H: Holmenkollen. Winter, snowing. Off the train at the top, along a path where the
// snow has turned to ice, down icy steps with red rails that stop a slide, over two gullies (one by
// the snow cannon, one by the chairlift) to the start hut at the top of the jump. Then the inrun:
// no steering, the speed climbs past anything he can run, and one button matters, the jump at the
// lip. Rune H hangs in the flight path; miss it and the landing hill lets him down, the steps under
// the inrun take him back up to try again. The city lies below in the far backdrop.
// New: ice, and the inrun (surfaces). Snowball kids throw; a mountain hare (order 47) and fire baskets are spiky.
//
//   #  snow   I  ice   H  a red rail (a solid post)   K  rock   =  the walkway's planks
//   -  the hut's roof   _  a snow-laden branch   c  the snow cannon   b  a bench   $  skilling
//
// Sections: the path from the station (teach: ice where nothing can go wrong), the icy steps
// (practise: ice over small drops and gaps), the gullies (twist: the snow cannon onto ice, the
// chairlift), and the jump (set piece: the hut, the inrun, the flight, the rune).

const COLS = 280;
const ROWS = 40;
const b = mapBuilder(COLS, ROWS);
/** The snow cannon's barrel: a quieter ochre than a warning yellow, which is the paint on what he stands on (order 22). */
const LAUNCHER = "#c9a45e";

// --- The path from the station, and the first ice -------------------------------------------------
b.ground(0, 40, 9);
b.run(15, 26, 9, "I");
b.put(27, 8, "H");
// A snow cave under the path: in through a hole, out through a crust of snow.
b.fill(29, 39, 10, 12, ".");
b.put(31, 9, ".");
b.run(37, 38, 11, "_");
b.run(38, 39, 9, "-");
// A snow bank above the path with a bench on it, a little off the way.
b.run(19, 22, 7, "=");
// Down a step to the second ice, with a rail at its end.
b.ground(41, 56, 10);
b.run(41, 52, 10, "I");
b.put(53, 9, "H");

// --- The icy steps ----------------------------------------------------------------------------------
b.ground(57, 64, 10);
b.ground(65, 72, 11);
b.run(65, 71, 11, "I");
b.put(72, 10, "H");
b.ground(73, 80, 12);
b.run(73, 79, 12, "I");
b.put(80, 11, "H");
// The first gap: the rail, and one tile of nothing.
b.ground(82, 91, 13);
b.run(82, 90, 13, "I");
b.put(91, 12, "H");
b.ground(92, 99, 14);
// The second gap, three tiles, onto ice.
b.ground(103, 111, 14);
b.run(103, 110, 14, "I");
b.put(111, 13, "H");
// Snow-laden branches high over the steps: up from a rail's top, a nook of skilling.
b.run(79, 81, 9, "_");
b.run(83, 86, 7, "_");

// --- The gullies ---------------------------------------------------------------------------------------
b.ground(112, 119, 14);
// The first gully, crossed by the snow cannon, onto ice that ends at a rail.
b.ground(129, 138, 15);
b.run(129, 137, 15, "I");
b.put(138, 14, "H");
// The second, crossed by the chairlift.
b.ground(151, 157, 16);
// The third, on slabs of ice that crack and sink, and come back: ledges on a beat.
b.ground(170, 175, 16);
// The kids' jump: a little inrun and a lip over flat snow, where the inrun can be learnt and
// nothing can go wrong.
export const KIDS_LIP = { x: 184 * TILE, y: 19 * TILE };
const KIDS: Ramp = {
  points: [
    [176 * TILE, 16 * TILE],
    [177 * TILE, 16 * TILE],
    [KIDS_LIP.x, KIDS_LIP.y]
  ]
};
b.put(175, 16, "#");
b.ground(176, 183, 21);
b.ground(184, 191, 21);
// Down into the hollow under the jump.
const DOWN = b.slope(192, 21, 197, 25, "V");

// --- The jump --------------------------------------------------------------------------------------------
/** The jump's first column: the set piece is laid out from here. */
const J = 192;
// The hollow under the jump runs at the knoll's height; the landing hill goes down from there.
b.ground(J + 5, J + 48, 25);
// The hut: its floor, its roof, beside the tower's lift.
b.fill(J + 15, J + 20, 16, 16, "#");
b.run(J + 15, J + 21, 14, "-");
b.ground(J + 69, J + 79, 35);
b.ground(J + 84, COLS - 1, 33);
// The landing hill starts two tiles past the lip, with a tile of plain ground between: two slopes
// meeting at different heights would lift him from the knoll onto the inrun as he walked back up.
const HILL = b.slope(J + 49, 25, J + 69, 35, "V");
const RISE = b.slope(J + 79, 35, J + 84, 33, "V");
b.fill(COLS - 2, COLS - 1, 0, 32, "K");

/** The inrun: from the hut's door down to the lip, on stilts, open below. */
export const LIP = { x: (J + 47) * TILE, y: 22 * TILE + 8 };
const INRUN: Ramp = {
  points: [
    [(J + 21) * TILE, 16 * TILE],
    [(J + 22) * TILE, 16 * TILE],
    [(J + 44) * TILE, 22 * TILE],
    [LIP.x, LIP.y]
  ]
};

// Marks: the start, the door, signs, flags, benches, the cannon, the rune, the bracteate, the cheese.
b.put(3, 8, "t").put(5, 8, "S").put(9, 8, "i").put(21, 6, "b");
b.put(55, 9, "i").put(57, 9, "f").put(95, 13, "f").put(112, 13, "f").put(114, 13, "i").put(117, 13, "c");
b.put(136, 14, "f").put(152, 15, "f").put(171, 15, "i").put(173, 15, "f").put(J + 16, 15, "f").put(J + 19, 15, "b");
b.put(J + 51, 19, "r").put(J + 18, 8, "o").put(34, 12, "&");

const COINS: [number, number][] = [
  [11, 8], [12, 8], [13, 8],
  [16, 8], [17, 8], [24, 8], [25, 8],
  [19, 6], [22, 6],
  [29, 8], [36, 8],
  [32, 12], [33, 12], [35, 12], [36, 12],
  [43, 9], [45, 8], [47, 9],
  [59, 9], [60, 9],
  [67, 9], [69, 9],
  [79, 8], [81, 8], [83, 6], [84, 6], [85, 6], [86, 6],
  [81, 11],
  [93, 13], [97, 13],
  [100, 12], [101, 11], [102, 12],
  [121, 10], [124, 8], [127, 9],
  [133, 14], [135, 14],
  [142, 14], [145, 14], [148, 14],
  [159, 15], [162, 15], [165, 15], [168, 15],
  [179, 16], [182, 17],
  [186, 18], [188, 18], [190, 19],
  [J + 9, 24], [J + 11, 24],
  [J + 17, 13], [J + 20, 13],
  [J + 28, 16], [J + 34, 18], [J + 40, 20],
  [J + 48, 20], [J + 50, 19], [J + 53, 19], [J + 55, 21]
];
for (const [c, r] of COINS) b.put(c, r, "$");

export const MAP = b.rows_();
const map = MAP;
const at = (c: number, r: number) => (r >= 0 && r < ROWS && c >= 0 && c < COLS ? map[r][c] : ".");

// --- Surfaces: the ice, and the inrun -------------------------------------------------------------------
/** The inrun: his keys do nothing on it, the slope draws him on, and his speed climbs to well past a run. */
export const INRUN_SURFACE: Surface = { grip: 0, belt: 4.5, cap: 3.8 };
export function surfaceAt(x: number, y: number): Surface | null {
  for (const [ramp, lip] of [
    [INRUN, LIP],
    [KIDS, KIDS_LIP]
  ] as const)
    if (x >= ramp.points[0][0] && x <= lip.x + PLAYER.w / 2) {
      const s = rampHeight([ramp], Math.min(x, lip.x));
      if (s !== null && Math.abs(s - y) < 2) return INRUN_SURFACE;
    }
  const r = Math.round(y / TILE);
  if (Math.abs(y - r * TILE) > 0.5) return null;
  return at(Math.floor(x / TILE), r) === "I" ? ICE : null;
}

// --- Things that move -------------------------------------------------------------------------------------
/** The chairlift over the second gully: two chairs on its cable, back and forth, slow at each end, half a round apart: one is never far off. */
const CHAIR_Y = 15 * TILE - 6;
const CHAIR_ROUND = 480;
export const CHAIRS: Travel[] = [0, 1].map((k) => ({ kind: "travel", from: { x: 139 * TILE, y: CHAIR_Y }, to: { x: 149 * TILE, y: CHAIR_Y }, w: 2 * TILE, period: CHAIR_ROUND, offset: (k * CHAIR_ROUND) / 2 }));
/** The lift up the tower: from the hollow under the jump to the hut's floor. */
export const LIFT: Lift = { kind: "lift", x: (J + 13) * TILE, top: 16 * TILE, bottom: 25 * TILE, w: 2 * TILE, speed: 1.5, wait: 90 };
const CARRIERS: CarrierDef[] = [...CHAIRS, LIFT];
/**
 * Slabs of ice over the third gully, three tiles each with a tile of water between: there three
 * seconds, cracking for one, sunk for two; each half a second after the one before, so a wave of
 * them stands to be walked across, and one going under can be seen coming.
 */
export const SLABS: TimedLedge[] = [158, 162, 166].map((c, k) => ({ x: c * TILE, y: 16 * TILE, w: 3 * TILE, on: 180, warn: 60, off: 120, offset: -30 * k }));

export const ENEMIES: EnemyDef[] = [
  { kind: "thrower", look: "kid", c: 33, r: 8, period: 180 },
  { kind: "flyer", look: "crow", c: 47, r: 6, range: 3, rise: 6, period: 170 },
  { kind: "walker", look: "fox", c: 62, r: 9, range: 1, w: 12 },
  { kind: "walker", look: "fox", c: 87, r: 12, range: 2, dir: -1, w: 12 },
  { kind: "flyer", look: "crow", c: 145, r: 10, range: 3, rise: 6, period: 180 },
  { kind: "thrower", look: "kid", c: J + 22, r: 24, period: 190, offset: 120 },
  { kind: "spiky", look: "grill", c: J + 8, r: 24, speed: 0, w: 12, h: 12 },
  // A mountain hare in its white winter coat where the hedgehog was (order 47, Lars: "swap it for a mountain hare"): a hedgehog
  // sleeps through the winter. Drawn as the hare; its box, speed and behaviour the hedgehog's, which the rules and run files name.
  { kind: "spiky", look: "hedgehog", drawAs: "hare", c: J + 30, r: 24, range: 3 }
];

// --- The mountain hare (order 47; order 35 drew one that read as a pale blob and was taken out): 15 x 12 over the hedgehog's
// box of 15 x 10, its long ears two rows over it, so its silhouette says hare at a glance: two ears up and a little back, each
// with its black tip (a mountain hare's own, and dark against the snow), the near one pink inside; a round head with a dark
// eye, a pink nose; the back rounding down to the rump and the scut; a long hind foot, the fore paws under its chest. In its
// white winter coat, lit along its top, its shade under its belly and round its thigh. Glammed, a teased crest of neon spikes
// stands along its back, three of them, sharp, in the level's two neons (it hurts from above, as the hedgehog's spines did)
// and shades over its eye. An idle of two (its ears turning) and a hop of four by the distance it covers.
const HARE_EARS = [
  ["........ll..ll.", "........ww..Wp.", ".........ww.Wp.", "..........w.Wp.", "..........wWWW."],
  [".......ll...ll.", ".......ww...Wp.", "........ww..Wp.", ".........ww.Wp.", "..........wWWW."]
];
const HARE_BODY = [".........WWWWWW", "...wWWWW.WWlWWp", "..wWWWWWWWWWWw.", ".wWWWWWWWWWWw..", "wWWWwwwwWWWW..."];
/** Its legs as it hops: gathered, pushing off (the hind foot out behind, the fore paws reaching), stretched, landing. */
const HARE_LEGS = [
  ["wWWwWWWWwWWw...", ".wwwwww..ww...."],
  ["wwwWWWWWWWWWWw.", "ww..........ww."],
  ["wWwWWWWWWWWWww.", ".ww.........ww."],
  ["wWWwWWWwwWWw...", "..wwww...ww...."]
];
const HARE_CREST = (dy: number) => mark(["N..N...", "Nn.Nn.N", "nnnnnnn"], 2, 3 + dy);
const hare = (name: string, ears: number, legs: number, dy = 0) =>
  frame(name, FOE_INK, [HARE_EARS[ears], 0, dy], [HARE_BODY, 0, 5 + dy], [HARE_LEGS[legs], 0, 10], HARE_CREST(dy), mark(SHADES, 10, 6 + dy));
/**
 * What it shows when it has seen him (order 132): its ears. Ahead of it, both are pricked at him; behind it, they turn back and its eye with
 * them. Startled, both stand straight up; one beside it stomped, they lie flat. It has hit him: its ears go turn about.
 */
const EARS: Record<string, readonly string[]> = {
  ahead: [".........ll..ll", ".........Wp..Wp", "........wWp.Wp.", "........wW.WWp.", "........wWWWWW."],
  back: ["......ll..ll...", "......wW..Wp...", "......wW..Wp...", ".......wW.wWp..", "........wWWWWW."],
  up: ["........ll..ll.", "........ww..Wp.", "........ww..Wp.", "........ww..Wp.", "........wwWWWW."],
  flat: ["...............", "...............", "...............", "....llwww......", "...llwwWWWWWWW."],
  left: ["........ll.....", "........ww.....", "........ww.....", "........ww..ll.", "........wwWWWp."],
  right: ["............ll.", "............Wp.", "............Wp.", "........ll..Wp.", "........wwWWWW."]
};
const HARE_HOP = [[0, 0], [1, 0], [0, 1], [0, 2], [1, 3]];
const hareSeen = (ears: string, face: readonly string[], x = 9, y = 4): Upper => (k) => {
  const dy = HARE_HOP[k][0];
  return [part(EARS[ears], 0, dy), [HARE_BODY, 0, 5 + dy], part(face, x, y + dy), HARE_CREST(dy)];
};
const HARE_SEEN: Poses = {
  glow: "n",
  legs: (k) => [[HARE_LEGS[HARE_HOP[k][1]], 0, 10]],
  level: hareSeen("ahead", ["WWWWW", "WWllWW", "WWlepp", "WWWWp"]),
  up: hareSeen("ahead", ["WWlle", "WWllpp", "WWWWp", "WWWW"]),
  over: hareSeen("back", ["WllWp", "WleWWp", "WWWWW", "WWWW"]),
  back: hareSeen("back", ["WWWWW", "llWWWW", "elWWWp", "WWWWp"]),
  start: [hareSeen("up", ["WeeeW", "WelleW", "Wellep", "WeeeWp"]), hareSeen("up", ["WWWWW", "WWllWW", "WWlepp", "WWWWp"])],
  flinch: [hareSeen("flat", ["WeeeW", "WelleW", "WWeeep", "WWWWp"]), hareSeen("flat", ["WWWWW", "WWllWW", "WWlepp", "WWWWp"])],
  pleased: [hareSeen("left", ["WWWWW", "WWlWWp", "WlWlWp", "WWWWW"]), hareSeen("right", ["WWWWW", "WWlWWp", "WlWlWp", "WWWWW"])]
};
const HARE: Looks = {
  w: 15,
  h: 12,
  seen: HARE_SEEN,
  idle: [hare("hare, sitting", 0, 0), hare("hare, its ears turning", 1, 0)],
  move: [hare("hare, hopping 1", 0, 0, 1), hare("hare, hopping 2", 1, 1), hare("hare, hopping 3", 1, 2), hare("hare, hopping 4", 0, 3, 1)]
};
foeLooks({ hare: HARE });
seeing({ hare: HARE });

// --- Art ----------------------------------------------------------------------------------------------------
const P = PALETTE;
/** Snow under the landing hill's slope: one even colour, so the tiles under it do not show as steps. */
const UNDER_SLOPE = mix(SNOW.lying, ICY.groove, 0.4);
/** Under the inrun's slope: packed snow, in layers (order 26). */
const UNDER_SLOPES: Grain = { name: "hk-under", kind: "snow", ramp: [mix(UNDER_SLOPE, ICY.steelShade, 0.45), mix(UNDER_SLOPE, ICY.steelShade, 0.3), UNDER_SLOPE] };

/** Snow (order 26, from the textured set): wind-packed layers, a white crust with sparkles on top, its blue shadow side, darker deeper down in four steps. */
const SNOWS: Grain[] = [0, 1, 2, 3].map((d) => {
  const base = mix(SNOW.lying, ICY.groove, 0.35 + (d / 3) * 0.45);
  return { name: `hk-snow ${d}`, kind: "snow", ramp: [mix(base, ICY.steelShade, 0.45), mix(base, ICY.steelShade, 0.25), base, WHITE], accent: { sparkle: ICY.iceLight } };
});
function snowTile(c: number, r: number, x: number, y: number, m: TileMap) {
  const d = Math.min(3, Math.max(0, Math.round(((r - surfaceRow(c)) / 6) * 3)));
  textured(SNOWS[d], c, r, x, y, m, null, undefined, d);
  if ((c * 7 + r * 3) % 5 === 0 && d > 0) R(x + ((c * 3 + r) % 10) + 2, y + 8, 4, 3, mix(STONE.base, SNOWS[d].ramp[2], 0.4));
  if (!m.isSolid(c, r - 1)) for (const s of [-1, 1] as const) if (!m.isSolid(c + s, r) && !m.isSolid(c + s, r - 1)) snowLip(x, y, s);
}
/**
 * Where the snow stops in the air (order 140): the crust stands out a little over its own blue shade, as a drift's lip does. Pale snow
 * ended against a pale sky and a pale hollow with nothing between them, and he had to land on it.
 */
const LIP_SHADE = [mix(ICY.steelDark, "#4a5f86", 0.3), mix(ICY.groove, ICY.steelDark, 0.7)];
function snowLip(x: number, y: number, side: -1 | 1) {
  // From the crust down, how far in the shade goes: deepest right under the lip, a line down the end of it.
  for (let i = 4; i < TILE; i++) {
    const [deep, soft] = i < 5 ? [6, 2] : i < 8 ? [4, 2] : i < 12 ? [3, 1] : [2, 1];
    R(side > 0 ? x + TILE - deep : x, y + i, deep, 1, LIP_SHADE[0]);
    R(side > 0 ? x + TILE - deep - soft : x + deep, y + i, soft, 1, LIP_SHADE[1]);
  }
}
function surfaceRow(c: number) {
  for (let r = 0; r < ROWS; r++) if (at(c, r) === "#" || at(c, r) === "I") return r;
  return ROWS;
}

/** The upright phone's sky (order 45): a winter's day, snowing: grey cover high up, small clouds far off over the city, thick air at the horizon, a few crows. */
const UPRIGHT_SKY = { cover: 3, far: 3, haze: 110, birds: "few", ridgeDown: 18, streaks: 2, bands: 5, near: 2, seed: 4, low: 2 } as const;
/** Under the snow, on an upright screen (order 45): boulders in the packed snow, darkening into the mountain's rock. */
const BOULDER = mix(STONE.base, ICY.steelShade, 0.35);
const UNDER = {
  letters: "#V",
  from: 3,
  over: 120,
  dark: "#1c2433",
  most: 0.85,
  things: inTheGround({ stone: BOULDER, deep: 3, every: 64 }),
  // Order 46: the snow going down to packed blue-grey snow (its deepest layer's darkest step) and then the rock its boulders are of.
  deep: { "#": [SNOWS[3].ramp[0], mix(BOULDER, INK, 0.3)], V: [UNDER_SLOPES.ramp[0], mix(BOULDER, INK, 0.3)] }
};

/** Ice: a glassy blue sheet with streaks of light and a crack, over snow (order 26). */
const ICE_SHEET: Grain = { name: "hk-ice", kind: "ice", ramp: [ICY.iceDark, mix(ICY.ice, ICY.iceDark, 0.4), ICY.ice, ICY.iceLight], accent: { snow: mix(SNOW.lying, ICY.groove, 0.4), snowShade: ICY.groove } };

/**
 * The ski course's padding (order 34; ADR 0044 amended, Lars: "Scenery in the kit's red: move it off the red too"): blue, as a
 * course's padded fences often are, where it was the kit's red, 6.1 from the warning red. Its tones leaning a little to teal, off
 * his tunic: the face 14.7 off every role, its lit top 13.6, its shade 12.8 (`render/warning.test.ts`, `render/palette.test.ts`).
 */
const PADDING = { face: "#3384b0", lit: "#7fb0cc", shade: "#2a6a8c" };

/** A padded rail: the fence of a ski course, as high as a tile, that stops a slide. */
function railTile(x: number, y: number) {
  R(x + 1, y + 2, 14, 13, PADDING.face);
  R(x + 1, y + 2, 14, 1, PADDING.lit);
  for (let k = 0; k < 14; k += 4) R(x + 1 + k, y + 7, 2, 4, WHITE);
  R(x + 1, y + 14, 14, 1, PADDING.shade);
  R(x + 2, y + 15, 2, 1, ICY.steelDark);
  R(x + 12, y + 15, 2, 1, ICY.steelDark);
}

/**
 * Inside the snow cave: its back wall in blue shadow, so it reads as a hollow and not as sky (order 68; it was one flat blue-grey with a
 * fleck here and there). Packed snow in its layers, each winter's band with a wavy line between them a shade darker, the vault's underside
 * darkest along the top, the daylight falling in through the hole he drops through lighting the wall under it and fading off to both
 * sides, a few glints of ice. One piece, kept and copied. Nothing in it is stood on; the hole and the cave's opening are where they were.
 */
const CAVE_SNOW: Stuff = { name: "cave snow", ramp: [mix(ICY.groove, ICY.steelDark, 0.62), mix(ICY.groove, ICY.steelDark, 0.48), mix(ICY.groove, ICY.steelDark, 0.34), mix(ICY.groove, ICY.steelDark, 0.18)] };
/** The hole's own shade, deeper than the cave's: under its lips, and down its middle. */
const HOLE_SHADE = [mix(ICY.steelShade, ICY.steelDark, 0.75), mix(ICY.groove, ICY.steelDark, 0.8)];
const CAVE = { x: 29 * TILE, y: 9 * TILE, w: 11 * TILE, h: 4 * TILE };
function cavePiece(g: Grid) {
  const C = (i: number) => tone(CAVE_SNOW, i);
  const hole = 31 * TILE + 8 - CAVE.x;
  for (let y = 0; y < CAVE.h; y++)
    for (let x = 0; x < CAVE.w; x++) {
      // Only the cave's own rows, and the hole over it.
      if (y < TILE && (x < hole - 8 || x >= hole + 8)) continue;
      const light = y < TILE ? 1 : Math.max(0, 1 - Math.abs(x - hole) / (14 + (y - TILE) * 1.2)) * Math.max(0.35, 1 - (y - TILE) / 50);
      const line = (y + Math.round(Math.sin(x / 9 + y / 31) * 2)) % 7 === 0;
      let i = 1 + Math.round(light * 2);
      if (line) i = Math.max(0, i - 1);
      if (y >= TILE && y < TILE + 3) i = Math.min(i, y === TILE ? 0 : 1);
      if (hash(x, y, 7, 91) < 0.012 && !line) i = 3;
      // The hole itself, seen from above (order 140): in shade under its two lips, the day only down its middle. It was the palest of all,
      // and pale snow on either side of it.
      if (y < TILE) i = Math.abs(x + 0.5 - hole) > 4 || y < 3 ? 0 : 1;
      dot(g, x, y, y < TILE ? HOLE_SHADE[i] : C(i));
    }
}
function cave() {
  if (seen(CAVE.x, CAVE.x + CAVE.w)) prop("snow cave", [CAVE_SNOW], "", CAVE.w, CAVE.h, CAVE.x, CAVE.y, cavePiece);
}

/** The old spruce whose snowy branches (the map's ledges) are the way up to the nook over the steps: a tall trunk, its tiers of needles behind. */
function bigSpruce() {
  const x = 82 * TILE + 8;
  const top = 3 * TILE;
  const foot = 13 * TILE;
  const needles = mix(PLANTS.spruce, ICY.steelDark, 0.15);
  spire(x, top, needles);
  for (let y = top; y < foot - 8; y++) {
    const k = y - top;
    const half = Math.min(26, Math.floor(2 + (k % 22) * 0.9 + k * 0.08));
    const color = k % 22 === 0 ? SNOW.lying : k % 22 === 1 ? SNOW.shade : needles;
    R(x - half, y, half * 2 + 1, 1, color);
  }
  R(x - 2, top + 8, 5, foot - top - 8, PLANTS.spruceTrunk);
  R(x - 2, top + 8, 1, foot - top - 8, mix(PLANTS.spruceTrunk, WHITE, 0.15));
}

/**
 * A spruce's spire over its top tier (order 26, section 3c: its top was a flat tier five wide): a single pixel, a pixel,
 * then three, snow lying on the tip; the tier under it, five wide, starts with its snow as before.
 */
function spire(x: number, top: number, green: string, snow: string = SNOW.lying) {
  R(x, top - 4, 1, 1, snow);
  R(x, top - 3, 1, 1, green);
  R(x - 1, top - 2, 3, 1, green);
  R(x - 1, top - 1, 3, 1, green);
  R(x, top - 2, 1, 1, snow);
}

/** A spruce weighed down with snow, from its foot. */
function spruce(x: number, foot: number, h: number) {
  // A piece kept and copied (order 124), so the light can lie on its edge.
  if (seen(x - 20, x + 21)) stamp(`hk spruce ${h}`, x - 20 - view.camX, foot - h - 4 - view.camY, 41, h + 5, () => spruceAt(20, h + 4, h));
}
function spruceAt(x: number, foot: number, h: number) {
  spire(x, foot - h, PLANTS.spruce);
  R(x - 1, foot - 4, 3, 4, PLANTS.spruceTrunk);
  for (let i = 0; i < h - 4; i++) {
    const half = Math.floor(2 + (i % 7) * 0.8 + i * 0.22);
    R(x - half, foot - h + i, half * 2 + 1, 1, i % 7 === 0 ? SNOW.lying : PLANTS.spruce);
    if (i % 7 === 1) R(x - half + 1, foot - h + i, half, 1, SNOW.shade);
  }
}

/**
 * What answers him (order 54, `alive/answers.ts`): the spruces behind the path let go of the snow on their lowest tier as he passes
 * them or lands near; the old spruce's branches (the map's ledges up to the nook) shed theirs when he lands on them; and the path's
 * snow keeps his footprints (not the ice, which takes none). The flakes in the snow's own white and shade; the prints its shade.
 */
const BACK_SPRUCES = [[16, 34], [36, 40], [62, 30], [76, 44], [98, 36], [118, 42], [133, 34], [156, 38]] as const;
const FLAKES = [SNOW.lying, SNOW.lying, SNOW.shade] as const;
// (The flakes and the prints are in the snow's own colours, off every role's: `alive/answers.test.ts`.)
const ANSWERS = answers("holmenkollen", [
  ...BACK_SPRUCES.map(([c, h]) => {
    const foot = surfaceRow(c) * TILE;
    // From its middle tier's snow row down over two tiers, as wide as the lower, as `spruce` draws them.
    const i = 7 * Math.floor((h - 4) / 14);
    const half = Math.floor(2 + (i + 7) * 0.22);
    return shed(`snow off the spruce at ${c}`, c * TILE - half, foot - h + i, half * 2 + 1, foot, FLAKES, { n: 12, reach: 10, rows: 14 });
  }),
  ...[
    [79, 9, 3],
    [83, 7, 4]
  ].map(([c, r, w]) => shed(`snow off the old spruce's branch at ${c}`, c * TILE, r * TILE + 1, w * TILE, surfaceRow(c + 1) * TILE, FLAKES, { n: 10, reach: 4 })),
  // Order 55: a dent in the crust in the snow's shadow blue, darker than any tone of the crust (two pixels of the crust's shade read
  // as its texture). Order 56: five pixels long, its far lip in the snow's own white, the far foot and the near foot two rows apart,
  // fading into the crust after four seconds.
  prints("footprints in the path's snow", 0, J * TILE, "#", mix(ICY.steelShade, INK, 0.3), WHITE, SNOWS[0].ramp[2])
]);

/**
 * The station's name board (order 48, ADR 0058: calm Oslo, less technological): an old enamel board, its blue a step toward the
 * snow's grey, the name in white capitals; where it was a white panel with a row of blue squares, which read as a screen.
 */
const BOARD_BLUE = mix(PAINT.tbane, ICY.steelShade, 0.3);
/** Capitals three pixels wide (M and N four), five high: the ones HOLMENKOLLEN needs. */
const CAPS: Record<string, string[]> = {
  H: ["#.#", "#.#", "###", "#.#", "#.#"],
  O: ["###", "#.#", "#.#", "#.#", "###"],
  L: ["#..", "#..", "#..", "#..", "###"],
  M: ["#..#", "####", "#..#", "#..#", "#..#"],
  E: ["###", "#..", "##.", "#..", "###"],
  N: ["#..#", "##.#", "#.##", "#..#", "#..#"],
  K: ["#.#", "#.#", "##.", "#.#", "#.#"]
};
/**
 * The platform's shelter roof (order 68; it was a bar of slate with two rows of snow on it): its roof edge a fascia board of slate lit along
 * its top over the shade of its soffit, a bracket under it at each post, and the snow lying on it a hand deep, its top heaped and rounded,
 * lit along the top, its lip curling over the edge in shade. One piece, kept and copied. Nothing on it is stood on.
 */
const SHELTER_SNOW: Stuff = { name: "shelter snow", ramp: [mix(SNOW.shade, ICY.steelDark, 0.35), SNOW.shade, mix(SNOW.lying, SNOW.shade, 0.4), SNOW.lying] };
const SHELTER_ROOF: Stuff = { name: "shelter roof", ramp: [mix(ROOF.slate, INK, 0.4), mix(ROOF.slate, INK, 0.2), ROOF.slate, mix(ROOF.slate, WHITE, 0.15)] };
function shelterPiece(g: Grid) {
  const S = (i: number) => tone(SHELTER_SNOW, i);
  const R0 = (i: number) => tone(SHELTER_ROOF, i);
  const w = 14 * TILE;
  for (let x = 0; x < w; x++) {
    // The snow: heaped a little higher here and there, its top lit, its lip over the edge.
    const heap = Math.round(1.5 + Math.sin(x / 11) * 0.8 + Math.sin(x / 4.3) * 0.5);
    for (let y = 4 - heap; y < 6; y++) dot(g, x, y, y === 4 - heap ? S(3) : y === 5 ? S(1) : S(2));
    if (x > 0 && x < w - 1 && Math.sin(x / 6.1) > 0.3) dot(g, x, 6, S(0));
    // The fascia board: slate lit along its top, its face, the soffit in shade under it.
    dot(g, x, 7, R0(3)), dot(g, x, 8, R0(2)), dot(g, x, 9, R0(1)), dot(g, x, 10, R0(0));
  }
  // A bracket under the roof at each post.
  for (const px of [8, 100, 200]) for (let k = 0; k < 2; k++) dot(g, px + 1 - k, 11 + k, R0(1)), dot(g, px + 2 + k, 11 + k, R0(1)), dot(g, px + 1, 11 + k, R0(2));
}
/** Holmenkollen station at the top of the line: a platform roof, the T sign, the name; skis against the shelter's post. */
function station(v: View) {
  const y = 9 * TILE;
  if (seen(0, 14 * TILE)) prop("station shelter", [SHELTER_SNOW, SHELTER_ROOF], "", 14 * TILE, 13, 0, y - 41, shelterPiece);
  // The platform roof's posts, steel painted dark (order 28).
  for (const x of [8, 100, 200]) post(CAST, x, y - 30, y, 3);
  // Drawn once and copied (ADR 0036): its letters are a hundred rectangles.
  kept("holmenkollen name board", 80, y - 26, 60, 10, () => {
    R(80, y - 26, 60, 10, mix(BOARD_BLUE, INK, 0.25));
    R(81, y - 25, 58, 8, BOARD_BLUE);
    let at = 84;
    for (const ch of "HOLMENKOLLEN") {
      CAPS[ch].forEach((row, ry) => [...row].forEach((on, rx) => on === "#" && R(at + rx, y - 23 + ry, 1, 1, mix(WHITE, BOARD_BLUE, 0.12))));
      at += CAPS[ch][0].length + 1;
    }
  });
  // Skis against the post, as everyone up here carries them (the props kit's, order 48).
  skis(SKIS, 104, y);
  tbaneDoor(v.doors.get("tbane"));
}
/** Pale birch skis, as at Frognerseteren (a warmer wood comes near a coin's copper). */
const SKIS = skiWood("#b8a888");

// --- The jump's tower, its inrun and the judges' box (order 52) -----------------------------------------------------------
// The tower at the top of the jump as the steel frame it is: columns, girders and cross-bracing over the pale net that clads
// it, the glazed room at its top under a roof slab with its railing, snow lying along every girder and on the roof; the start
// hut under it in red planks with its window and the start gate. The inrun on its truss of white steel, its deck of packed snow
// with the grooves exactly where they were, the legs braced and standing on footings capped with snow. Beside the landing hill
// the judges' box on its concrete stem, its windows turned to the hill. Each a piece of the props kit kept and copied while on
// the screen (they were some 2,600 rectangles a frame at the top of the jump); what he rides is where it was, to the pixel.

/** The jump's white steel: its shadow, its shade, its face, its light. */
const JUMP_STEEL: Stuff = { name: "jump steel", ramp: [ICY.steelDark, ICY.steelShade, ICY.steel, mix(ICY.steel, WHITE, 0.4)] };
/** The packed snow on what is flat and on the inrun's deck. */
const JUMP_SNOW: Stuff = { name: "jump snow", ramp: [ICY.groove, SNOW.shade, ICY.crust, SNOW.lying] };
/** The glass of the tower's room and the judges' box. */
const JUMP_GLASS: Stuff = { name: "jump glass", ramp: [mix(GLASS.farWindow, INK, 0.35), GLASS.farWindow, mix(GLASS.farWindow, WHITE, 0.35)] };
/** The start hut's red planks. */
const HUT_RED: Stuff = { name: "hut red", ramp: [mix(PAINT.redLine, INK, 0.3), PAINT.redLine, PAINT.red, mix(PAINT.red, WHITE, 0.12)] };
/** The judges' box's concrete. */
const JUDGES_CONCRETE: Stuff = { name: "judges' concrete", ramp: [mix(FACADE.marbleSeam, INK, 0.3), mix(FACADE.marbleSeam, INK, 0.12), FACADE.marbleSeam, FACADE.marbleWall] };

/** The tower and the hut, from the roof's top (`TOWER_TOP`) down to the hut's floor. */
const TOWER_TOP = 70;
const TX = (J + 15) * TILE;
function towerPiece(g: Grid) {
  const at = (x: number, y: number, c: string | null) => dot(g, x - TX, y - TOWER_TOP, c);
  const S = (i: number) => tone(JUMP_STEEL, i);
  const N = (i: number) => tone(JUMP_SNOW, i);
  const G = (i: number) => tone(JUMP_GLASS, i);
  const Hr = (i: number) => tone(HUT_RED, i);
  const x0 = TX + 6;
  const x1 = TX + 6 * TILE - 6;
  // The net that clads the frame: pale steel in a fine diamond, lighter toward its lit side.
  for (let y = 99; y < 14 * TILE; y++)
    for (let x = x0; x < x1; x++) at(x, y, (x + y) % 4 === 0 || (x - y + 400) % 4 === 0 ? (x - x0 < 30 ? S(2) : S(1)) : x - x0 < 30 ? S(3) : S(2));
  // The frame: three columns, girders every sixteen rows, an X of bracing in every bay; snow along every girder's top.
  const cols = [x0, x0 + 40, x1 - 4];
  for (let y = 99; y < 14 * TILE; y++) for (const c of cols) for (let i = 0; i < 4; i++) at(c + i, y, i === 0 ? S(3) : i === 3 ? S(0) : S(2));
  for (let gy = 99; gy < 14 * TILE; gy += 16) {
    for (let x = x0; x < x1; x++) {
      at(x, gy, N(3));
      at(x, gy + 1, S(3));
      at(x, gy + 2, S(1));
      at(x, gy + 3, S(0));
    }
    if (gy + 16 > 14 * TILE) break;
    for (const [a, b] of [[cols[0] + 4, cols[1]], [cols[1] + 4, cols[2]]] as const)
      for (let k = 0; k <= b - a; k++) {
        const t = k / (b - a);
        const yy = Math.round(gy + 4 + t * 11);
        at(a + k, yy, S(1));
        at(b - k, yy, S(0));
      }
  }
  // The room at the top: its floor slab, the glass all round in its mullions, the roof slab with snow lying on it, a railing.
  for (let x = x0 - 4; x < x1 + 4; x++) {
    at(x, 96, S(3));
    at(x, 97, S(2));
    at(x, 98, S(0));
    for (let y = 80; y < 96; y++) at(x, y, x === x0 - 4 ? S(3) : x === x1 + 3 ? S(0) : (x - x0 + 4) % 8 === 0 ? S(2) : y === 80 ? G(0) : y === 81 && (x - x0 + 4) % 8 === 1 ? G(2) : y > 90 ? G(0) : G(1));
    at(x, 79, S(1));
    at(x, 78, S(2));
    at(x, 77, S(3));
    at(x, 76, N(1));
    at(x, 75, N(3));
  }
  for (let x = x0 - 2; x < x1 + 2; x += 6) for (let y = 71; y < 75; y++) at(x, y, S(1));
  for (let x = x0 - 2; x < x1 + 2; x++) at(x, 71, S(2));
  for (let x = x0 - 2; x < x1 + 2; x++) at(x, 70, N(3));
  // The start hut: red planks lit down their left, battens, its window framed in white, the start gate's bar at its door.
  for (let y = 14 * TILE + 5; y < 16 * TILE; y++)
    for (let x = TX; x < TX + 6 * TILE; x++) {
      const k = (x - TX) % 4;
      at(x, y, x === TX ? Hr(3) : k === 3 ? Hr(0) : k === 0 ? Hr(3) : Hr(2));
    }
  for (let x = TX; x < TX + 6 * TILE; x++) at(x, 14 * TILE + 5, Hr(0));
  for (let y = 15 * TILE - 5; y < 15 * TILE + 6; y++)
    for (let x = TX + 19; x < TX + 35; x++) {
      const i = x - TX - 19;
      const j = y - (15 * TILE - 5);
      at(x, y, i === 0 || j === 0 ? PAINT.trim : i === 15 || j === 10 ? mix(PAINT.trim, INK, 0.2) : i === 8 ? PAINT.trim : j === 1 ? G(0) : j === 2 && i === 1 ? G(2) : G(1));
    }
  for (let y = 15 * TILE + 4; y < 16 * TILE; y++) at((J + 20) * TILE + 12, y, S(3)), at((J + 20) * TILE + 13, y, S(0));
}

/**
 * Somebody has walked down the inrun (order 152, line 1's trail): a bird, one foot and then the other, a little pigeon-toed, in no hurry, down the middle of
 * the track to the lip, where the last one is half a foot. After the lip there are none. They are as long as the viking is tall (order 160): at a run the thirty-two
 * small ones there were, were a pattern on the truss. `x`, how far along; `low`, the nearer foot.
 */
export const PRINTS = Array.from({ length: 13 }, (_, i) => ({ x: LIP.x - 4 - (12 - i) * 30, low: i % 2 === 0 }));
/** How deep the snow lies there, under the deck's line. */
const LYING = 27;
/** One of them: from the ball of the foot three toes ahead, spread, and one behind; turned a little toward the other foot (pigeon-toed). `slope`: the way he goes, in radians. */
const printed = (dot: (x: number, y: number, c: string) => void, x: number, y: number, slope: number, low: boolean) => {
  const way = slope + (low ? -0.16 : 0.16);
  const toes = [[0, 11], [0.62, 9.5], [-0.62, 9.5], [Math.PI, 6]] as const;
  // (Trodden into it: the far wall of each toe is light, its floor dark.)
  for (const [dy, c] of [[2, "#ffffff"], [0, "#4a4a72"], [1, "#3b3b61"]] as const)
    for (const [turn, long] of toes) for (let k = 0; k <= long; k += 0.5) for (const w of k > long - 2 ? [0] : [0, 1]) dot(Math.round(x + Math.cos(way + turn) * k) + w, Math.round(y + Math.sin(way + turn) * k) + dy, c);
};
/** A post by the lip (order 152): he sits on it, and looks at the last of them. */
const POST = { x: LIP.x - 26, y: LIP.y - 46 };
/** The inrun's truss from its deck down to `foot`: what was drawn a column at a time, one piece. */
function inrunPiece(g: Grid, ramp: Ramp, lip: { x: number; y: number }, foot: number) {
  const x0 = ramp.points[0][0];
  const top = Math.min(...ramp.points.map((p) => p[1]));
  const at = (x: number, y: number, c: string | null) => dot(g, x - x0, y - top, c);
  const S = (i: number) => tone(JUMP_STEEL, i);
  const N = (i: number) => tone(JUMP_SNOW, i);
  const deck = (x: number) => Math.round(rampHeight([ramp], x) ?? 0);
  for (let x = x0; x < lip.x; x++) {
    const y = deck(x);
    // The deck of packed snow and its grooves, exactly as it was.
    at(x, y, ICY.crust);
    at(x, y + 1, ICY.groove);
    at(x, y + 2, ICY.crust);
    // The truss's side: its top chord lit, the panel between with a diagonal every sixteen pixels, its bottom chord and the
    // shadow under it.
    at(x, y + 3, S(3));
    for (let k = 4; k < 10; k++) {
      const d = (x - x0) % 16;
      const diag = d === (k - 4) * 2 || d === 15 - (k - 4) * 2;
      at(x, y + k, diag ? S(1) : k === 4 ? S(2) : S(2));
    }
    at(x, y + 10, S(1));
    at(x, y + 11, S(0));
  }
  // The legs where they were (every 40 pixels, three wide), lit down their left; between each two an X of bracing; each on a
  // footing with snow lying on it.
  const line = (xa: number, ya: number, xb: number, yb: number) => {
    const n = Math.max(Math.abs(xb - xa), Math.abs(yb - ya), 1);
    for (let k = 0; k <= n; k++) at(Math.round(xa + ((xb - xa) * k) / n), Math.round(ya + ((yb - ya) * k) / n), S(1));
  };
  const legs: number[] = [];
  for (let x = x0; x < lip.x; x++) if (x % 40 === 0) legs.push(x);
  for (let i = 0; i + 1 < legs.length; i++) {
    const a = legs[i] + 3;
    const b = legs[i + 1] - 1;
    if (deck(b) + 20 > foot - 6) continue;
    line(a, deck(a) + 12, b, foot - 5);
    line(a, foot - 5, b, deck(b) + 12);
  }
  for (const x of legs) {
    for (let yy = deck(x) + 12; yy < foot - 3; yy++) for (let i = 0; i < 3; i++) at(x + i, yy, i === 0 ? S(3) : i === 1 ? S(2) : S(0));
    for (let i = -2; i < 5; i++) {
      at(x + i, foot - 3, N(3));
      at(x + i, foot - 2, i === -2 ? S(3) : i === 4 ? S(0) : S(2));
      at(x + i, foot - 1, S(1));
    }
  }
  if (ramp !== INRUN) return;
  // The jump's own track, wide enough to walk in: snow nobody has skied in since it fell (order 152), and who has walked in it.
  for (let x = x0; x < lip.x; x++) {
    // (It thins out toward the top, where the track begins at the hut's floor, and its foot is uneven, as snow's is.)
    const deep = Math.min(LYING, 8 + (x - x0) * 0.8) + (hash(x >> 2, 3, 5, 9) < 0.4 ? 1 : 0);
    for (let k = 3; k < deep; k++) at(x, deck(x) + k, k === 3 ? SNOW.lying : k >= deep - 2 ? SNOW.shade : ICY.crust);
    at(x, deck(x) + Math.round(deep), S(1));
  }
  for (const p of PRINTS) printed((x, y, c) => x < lip.x && at(x, y, c), p.x, deck(Math.min(p.x, lip.x - 1)) + (p.low ? 18 : 11), Math.atan2(deck(Math.min(p.x + 10, lip.x - 1)) - deck(p.x - 10), Math.min(20, lip.x + 9 - p.x)), p.low);
}

/**
 * And where he came down (order 160): in the landing hill, a good way out, bill first, his wings out as he had them all the way. The snow has him to the last finger. It is
 * in view from the lip till the card comes, and the viking lands beside it. `x`, `y`: his middle; he went in where the crust is heaped up.
 */
const HOLE = { x: 3982, y: Math.round(rampHeight([HILL], 3982) ?? 0) + 25, half: 27, turn: 2.45, size: 1 };
const HOLE_INK = [null, "#6d7ab2", "#465189", "#2d3463"] as const;
const holeAt = (x: number, y: number): string | null => {
  const [dx, dy] = [x - HOLE.half, y - HOLE.half];
  const is = (i: number, j: number) => birdIn(dx + i, dy + j, HOLE.turn, HOLE.size);
  const d = is(0, 0);
  // Darkest under his upper edge, where no light comes in; and the edge below him and to his right is snow in the sun.
  if (d) return HOLE_INK[!is(0, -1) || !is(-1, -1) ? 3 : !is(0, -3) ? 2 : d];
  return is(0, -1) || is(-1, 0) || is(-1, -1) ? "#ffffff" : null;
};
function hole() {
  const { x, y, half } = HOLE;
  if (!seen(x - half, x + half)) return;
  drawProp(custom("where he came down", half * 2, half * 2, holeAt), x - half, y - half, half * 2);
  // What he threw up, on the crust to both sides.
  for (const [dx, w, h] of [[-25, 7, 3], [-16, 4, 2], [12, 5, 2], [19, 8, 4]] as const) {
    const foot = Math.round(rampHeight([HILL], x + dx + w / 2) ?? 0);
    for (let k = 0; k < h; k++) R(x + dx + k, foot - k, w - k * 2, 1, k === h - 1 ? "#ffffff" : SNOW.lying);
  }
}

/** The judges' box beside the landing hill: a stem of concrete, the glazed box over it, its windows turned to the hill. */
const JUDGES_X = (J + 63) * TILE;
function judgesPiece(g: Grid) {
  const C = (i: number) => tone(JUDGES_CONCRETE, i);
  const G = (i: number) => tone(JUMP_GLASS, i);
  const N = (i: number) => tone(JUMP_SNOW, i);
  // The box: 30 wide, its roof with snow on it, a band of glass in five panes facing the hill, the concrete under them.
  for (let x = 0; x < 30; x++) {
    dot(g, x, 0, N(3));
    dot(g, x, 1, N(1));
    dot(g, x, 2, C(3));
    dot(g, x, 3, C(1));
    for (let y = 4; y < 12; y++) dot(g, x, y, x === 0 ? C(3) : x === 29 ? C(0) : x % 6 === 0 ? C(2) : y === 4 ? G(0) : y === 5 && x % 6 === 1 ? G(2) : G(1));
    for (let y = 12; y < 16; y++) dot(g, x, y, y === 12 ? C(3) : x === 0 ? C(3) : x === 29 ? C(0) : C(2));
    dot(g, x, 16, C(0));
  }
  // The stem: lit down its left, its shade on its right.
  for (let y = 17; y < 70; y++) for (let x = 11; x < 19; x++) dot(g, x, y, x === 11 ? C(3) : x >= 17 ? C(0) : C(2));
  for (let y = 17; y < 20; y++) for (let x = 6; x < 24; x++) if (Math.abs(x - 14.5) < 9 - (y - 17) * 2) dot(g, x, y, C(1));
}

/** The jump: the steel tower at the top, the hut, the inrun on its legs, the lip, the landing hill and its marks. */
function jump(v: View) {
  const tx = TX;
  // The tower, the room at its top and the start hut (order 52), its room's glass and the hut's window lit after dark.
  if (seen(tx, tx + 6 * TILE)) {
    prop("jump tower", [JUMP_STEEL, JUMP_SNOW, JUMP_GLASS, HUT_RED], "top", 6 * TILE, 16 * TILE - TOWER_TOP, tx, TOWER_TOP, towerPiece);
    // Some of the room's panes lit, not the whole band: a lit row reads as the paint.
    for (let x = tx + 3, k = 0; x < tx + 93; x += 8, k++) if (k % 3 !== 1) light(x, 82, Math.min(7, tx + 93 - x), 8);
    light(tx + 20, 15 * TILE - 4, 7, 9);
    light(tx + 28, 15 * TILE - 4, 7, 9);
  }
  R(tx + 6 * TILE / 2, 2 * TILE, 1, TOWER_TOP - 2 * TILE, METAL.flagpole);
  // The flag on the tower: the game's own, in the mountain's wind (order 26, section 3b).
  flagFlying(tx + 6 * TILE / 2 + 1, 2 * TILE - 1, v.t, 5);
  // The lift's shaft: a steel frame from the hollow up to the hut, beside it (order 68: one piece).
  if (seen(LIFT.x - 4, LIFT.x + LIFT.w + 4)) prop("lift shaft", [JUMP_STEEL], "", LIFT.w + 8, 25 * TILE - SHAFT_TOP, LIFT.x - 4, SHAFT_TOP, shaftPiece);
  // The post by the lip (order 152), behind the track.
  R(POST.x - 1, POST.y, 2, 25 * TILE - POST.y, ICY.steelDark);
  R(POST.x - 1, POST.y, 1, 25 * TILE - POST.y, ICY.steel);
  R(POST.x - 4, POST.y, 8, 2, ICY.steelDark);
  // The inrun: its deck of packed snow with two grooves, on its truss and braced legs down to the ground (order 52: one piece each,
  // the jump's and the kids').
  for (const [ramp, lip, foot, key] of [
    [INRUN, LIP, 25 * TILE, "jump"],
    [KIDS, KIDS_LIP, 21 * TILE, "kids"]
  ] as const) {
    const x0 = ramp.points[0][0];
    const top = Math.min(...ramp.points.map((p) => p[1]));
    if (seen(x0, lip.x)) prop("inrun", [JUMP_STEEL, JUMP_SNOW], key, lip.x - x0, foot - top, x0, top, (g) => inrunPiece(g, ramp, lip, foot));
  }
  R(KIDS_LIP.x - 3, KIDS_LIP.y - 1, 4, 6, PADDING.face);
  // The lip, marked in the padding's blue (it was the kit's red), and the green of the take-off table's edge.
  R(LIP.x - 3, LIP.y - 1, 4, 9, PADDING.face);
  R(LIP.x - 3, LIP.y - 1, 4, 1, PADDING.lit);
  // The judges' box beside the landing hill (order 52), its foot under the hill's snow, its panes lit after dark.
  const jy = Math.round(rampHeight([HILL], JUDGES_X + 15) ?? 0);
  if (seen(JUDGES_X, JUDGES_X + 30)) {
    prop("judges box", [JUDGES_CONCRETE, JUMP_GLASS, JUMP_SNOW], "box", 30, 74, JUDGES_X, jy - 70, judgesPiece);
    for (let x = JUDGES_X + 1; x < JUDGES_X + 29; x += 6) light(x, jy - 65, Math.min(5, JUDGES_X + 29 - x), 7);
  }
  // The landing hill and the rise at the end of the outrun: packed snow along the slope.
  // Only the columns on the screen (order 90, #248: the whole slope's 1,600 rectangles were drawn every frame, most off it).
  for (const ramp of [DOWN, HILL, RISE]) {
    const xs = ramp.points.map((p) => p[0]);
    const [x0, end] = [Math.min(...xs), Math.min(Math.max(...xs), view.camX + view.w)];
    for (let x = x0 + Math.max(0, Math.ceil(view.camX - 1 - x0)); x < end; x++) {
      const y = Math.round(rampHeight([ramp], x) ?? 0);
      R(x, y, 1, 3, WHITE);
      R(x, y + 3, 1, 1, SNOW.shade);
      R(x, y + 4, 1, Math.ceil((y + 4) / TILE) * TILE - y - 4 + TILE, UNDER_SLOPE);
    }
  }
  // Blue marks on the landing hill, every few metres.
  for (let c = J + 50; c < J + 69; c += 3) {
    const x = c * TILE;
    const y = Math.round(rampHeight([HILL], x) ?? 0);
    R(x, y + 2, 6, 1, ICY.mark);
  }
  // Floodlight masts, lit in the flourish.
  for (const fx of [J + 30, J + 40, J + 58]) {
    const base = fx < J + 47 ? 25 * TILE : Math.round(rampHeight([HILL], fx * TILE) ?? 0);
    R(fx * TILE, base - 120, 2, 120, ICY.steelDark);
    R(fx * TILE - 4, base - 124, 10, 4, ICY.steelDark);
    R(fx * TILE - 3, base - 123, 8, 2, v.flourish !== null ? LAMP : ICY.steel);
    if (v.flourish !== null) light(fx * TILE - 3, base - 123, 8, 2, "lamp");
  }
}

/** The chairlift: a cable between two pylons over the second gully; each chair hangs from it. */
function chairlift() {
  const y = CHAIR_Y - 30;
  R(138 * TILE, y, 13 * TILE, 1, METAL.wire);
  for (const px of [138 * TILE, 151 * TILE]) {
    R(px - 2, y - 4, 4, 15 * TILE - y + 40, ICY.steelDark);
    R(px - 6, y - 6, 12, 3, ICY.steelDark);
  }
}

/** The chairs' frame: steel painted the cable's dark grey, darkest first (order 32). */
const CHAIR_FRAME: Stuff = { name: "chair frame", ramp: [mix(METAL.wire, INK, 0.4), METAL.wire, mix(METAL.wire, WHITE, 0.12), mix(METAL.wire, WHITE, 0.2)] };
/** Their seats: slats painted the ski arena's red, darkest first (the backs are the frame's steel since order 33). */
const CHAIR_RED: Stuff = { name: "chair red", ramp: [mix(ICY.rail, INK, 0.4), mix(ICY.rail, INK, 0.18), ICY.rail, mix(ICY.rail, WHITE, 0.18)] };

/**
 * A chair of the chairlift, drawn as the props kit draws a thing (order 32; ADR 0051): the grip clamped on the cable, the hanger
 * down from it (a tube, lit on its left), the frame bending under the seat, the back of two slats on its uprights, the seat
 * of slats (its top where it was: the page paints it yellow, he stands on it), a footrest on two rods. One piece, copied; the
 * chairs run level on their cable, so the hanger is always as long. 32 x 38 from the grip; its box is the seat as before.
 * Order 33: the back's slats are the frame's painted steel; in the red they were a field 6.1 from the warning red, which is
 * what hurts (ADR 0044; `render/warning.test.ts`). The thin seat keeps its red, under the paint but for its foot.
 */
function chair(at: { x: number; y: number }) {
  const x = Math.round(at.x);
  const hang = Math.round(at.y) - CHAIR_Y;
  prop("chair", [CHAIR_FRAME, CHAIR_RED], `${hang}`, 2 * TILE, 38 + hang, x, CHAIR_Y - 31, (g) => {
    const F = (i: number) => tone(CHAIR_FRAME, i);
    const S = (i: number) => tone(CHAIR_RED, i);
    const seat = 31 + hang;
    // The grip on the cable: a clamp over it and under it, its bolt lit.
    pbox(g, 13, 0, 6, 1, F(2));
    pbox(g, 13, 2, 6, 1, F(0));
    dot(g, 13, 1, F(1));
    dot(g, 18, 1, F(1));
    dot(g, 15, 0, F(3));
    // The hanger: a tube two wide, lit on its left, down to the back's top rail.
    for (let r = 3; r < seat - 10; r++) dot(g, 15, r, F(2)), dot(g, 16, r, F(0));
    // The back: a rail across, its two uprights, two slats between in the frame's steel, lit on their tops.
    pbox(g, 2, seat - 10, 28, 1, F(2));
    dot(g, 15, seat - 10, F(3));
    for (const c of [2, 29]) for (let r = seat - 9; r < seat; r++) dot(g, c, r, c === 2 ? F(2) : F(0));
    for (const r of [seat - 8, seat - 5]) {
      pbox(g, 3, r, 26, 1, F(3));
      pbox(g, 3, r + 1, 26, 1, F(1));
      for (let c = 5; c < 29; c += 6) dot(g, c, r + 1, F(0));
    }
    // The seat: three rows of slats, its front edge rounded, shaded under; the frame under it.
    pbox(g, 0, seat, 32, 1, S(3));
    pbox(g, 0, seat + 1, 32, 1, S(2));
    pbox(g, 0, seat + 2, 32, 1, S(1));
    dot(g, 0, seat + 2, S(0));
    dot(g, 31, seat + 2, S(0));
    for (let c = 4; c < 31; c += 6) dot(g, c, seat + 1, S(1));
    pbox(g, 1, seat + 3, 30, 1, F(1));
    // The footrest on two rods.
    for (const c of [5, 26]) dot(g, c, seat + 4, F(1)), dot(g, c, seat + 5, F(1));
    pbox(g, 4, seat + 6, 24, 1, F(2));
    dot(g, 4, seat + 6, F(3));
  });
}

/**
 * The lift up the tower (order 68; the shaft was two grey bars with dots between them and a bar across their top, the cage a grey floor
 * under a rail of lines). The shaft: a lattice of the jump's white steel from the hollow up to the hut, its two columns lit down their left,
 * braced in an X in every bay and strutted between, its head frame over the hut's floor carrying the sheave the cable runs over, its feet
 * on a concrete footing. The cage: a floor of tread plate (what he stands on, where it was; the page paints it), its side bars and a mid
 * rail, a hanger over it where the cable takes it, its top rail the darker red of order 33. Each one piece, copied where it is.
 */
const SHAFT_TOP = 14 * TILE - 6;
function shaftPiece(g: Grid) {
  const S = (i: number) => tone(JUMP_STEEL, i);
  const w = LIFT.w + 8;
  const h = 25 * TILE - SHAFT_TOP;
  // The columns: three pixels each, lit, face, shade; the bays between them every 24 rows, braced in an X behind the cage.
  for (let y = 7; y < h; y++) for (const [x, k] of [[1, 3], [2, 2], [3, 1], [w - 4, 3], [w - 3, 2], [w - 2, 1]] as const) dot(g, x, y, S(k));
  for (let b = 10; b < h - 4; b += 24) {
    for (let x = 4; x < w - 4; x++) dot(g, x, b, S(2)), dot(g, x, b + 1, S(0));
    for (let k = 0; k < 22 && b + 2 + k < h - 4; k++) {
      const u = Math.round((k / 21) * (w - 9));
      dot(g, 4 + u, b + 2 + k, S(0));
      dot(g, w - 5 - u, b + 2 + k, S(0));
    }
  }
  // The head frame: a beam over the columns, lit along its top, the sheave on its axle in the middle, its spokes.
  for (let x = 0; x < w; x++) dot(g, x, 4, S(3)), dot(g, x, 5, S(2)), dot(g, x, 6, S(0));
  // The sheave: a wheel standing on the beam, its rim lit at its top left, its hub, the cable over it.
  const cx = w / 2 - 0.5;
  for (let y = 0; y < 7; y++)
    for (let x = -4; x <= 4; x++) {
      const d = Math.hypot(x + 0.5 - 0.5, y - 3);
      if (d > 3.6) continue;
      const rim = d > 2.4;
      dot(g, Math.round(cx + x), y, rim ? (x < 0 && y < 3 ? S(3) : x > 0 && y > 3 ? S(0) : S(1)) : d < 1 ? S(0) : S(2));
    }
  // The footing: concrete, lit along its top.
  for (let x = 0; x < w; x++) for (let y = h - 3; y < h; y++) dot(g, x, y, y === h - 3 ? S(3) : x === w - 1 ? S(0) : S(1));
}
function cagePiece(g: Grid) {
  const S = (i: number) => tone(JUMP_STEEL, i);
  const w = LIFT.w;
  const red = mix(ICY.rail, INK, 0.18);
  // The hanger: a yoke over the cage where the cable takes it.
  for (let x = 10; x < w - 10; x++) dot(g, x, 0, S(2));
  for (const x of [10, w - 11]) for (let y = 1; y < 4; y++) dot(g, x, y, S(1));
  // The top rail, the darker red; the mid rail; the side bars, lit on their left.
  for (let x = 4; x < w - 4; x++) dot(g, x, 4, red), dot(g, x, 5, mix(red, INK, 0.3));
  for (let x = 1; x < w - 1; x++) dot(g, x, 11, S(1));
  for (const x of [0, 7, 15, 23, w - 1]) for (let y = 4; y < 16; y++) dot(g, x, y, x === 0 ? S(3) : x === w - 1 ? S(0) : S(1));
  // The floor of tread plate: its lit top (under the paint), the plate's studs, its edge in shade.
  for (let x = 0; x < w; x++) dot(g, x, 16, S(3)), dot(g, x, 17, x % 3 === 1 ? S(3) : S(2)), dot(g, x, 18, S(1)), dot(g, x, 19, S(0));
}
function liftCage(at: { x: number; y: number }) {
  R(at.x + LIFT.w / 2, 14 * TILE, 1, at.y - 14 * TILE - 16, METAL.wire);
  prop("lift cage", [JUMP_STEEL], "", LIFT.w, 20, at.x, at.y - 16, cagePiece);
}

/** A slab of ice over the gully: clear blue; cracking (lines across it, blinking) a second before it sinks; a faint ring of foam where it went down. */
function slab(i: number, t: number) {
  const l = SLABS[i];
  const phase = timedPhase(t, l);
  if (phase === "off") {
    for (let x = l.x; x < l.x + l.w; x += 3) R(x, l.y + 2, 2, 1, mix(ICY.iceLight, ICY.steelShade, 0.5));
    return;
  }
  const sink = phase === "warn" && !view.reduced ? Math.floor((t / 6) % 2) : 0;
  R(l.x, l.y + sink, l.w, 6, ICY.ice);
  R(l.x, l.y + sink, l.w, 1, ICY.iceLight);
  R(l.x, l.y + 6 + sink, l.w, 1, ICY.iceDark);
  R(l.x + 4, l.y + 2 + sink, 7, 1, ICY.iceLight);
  if (phase === "warn" && (view.reduced || Math.floor(t / 8) % 2 === 0)) {
    // Cracks; its paint crumbles as every ledge's does that is about to go (`standTop`).
    for (const [dx, dy, w] of [[5, 1, 6], [10, 3, 8], [20, 2, 5], [24, 4, 6]] as const) R(l.x + dx, l.y + dy + sink, w, 1, INK);
  }
}

/** The snow cannon: a fan in a barrel on a stand, white snow puffing out when it fires. */
function snowCannon(l: Launcher, t: number, loadedAt: number, firedAt: number) {
  const bottom = l.y + l.h;
  const loaded = t - loadedAt >= 0 && t - loadedAt < LOAD_STEPS;
  const shake = loaded && !view.reduced ? Math.floor(t / 2) % 2 : 0;
  R(l.x + 6, bottom - 8, 3, 8, ICY.steelDark);
  R(l.x + 15, bottom - 8, 3, 8, ICY.steelDark);
  R(l.x + 3, bottom - 2, 18, 2, ICY.steelDark);
  for (let i = 0; i < 20; i++) R(l.x + 2 + i, bottom - 16 - Math.floor(i / 4) + shake, 1, 9, i < 2 ? INK : LAUNCHER);
  R(l.x + 21, bottom - 21 + shake, 2, 10, ICY.steelDark);
  for (let k = 0; k < 3; k++) R(l.x + 4 + k * 6, bottom - 13 - k + shake, 2, 2, INK);
  const age = t - firedAt;
  if (age >= 0 && age < 40 && !view.reduced)
    for (let i = 0; i < 10; i++) {
      const k = (age + i * 3) / 40;
      R(l.x + 24 + k * 50 + (i % 3) * 3, bottom - 20 - k * 30 + Math.sin(i * 2) * 4, 2, 2, SNOW.lying);
    }
}

/**
 * Where a far layer puts something drawn at screen y `s` when the view is at the height of the
 * flight: the layers move up and down less than the world does, so the city stays below him as he
 * comes down the hill, and sinks out of sight up by the station.
 */
const sink = (s: number, k: number) => s + view.camY - k * (view.camY - 20 * TILE);

const WATER_FAR = mix(P.water, LAND.farHills, 0.3);

/** The far city, seen from up here: hills beyond the fjord, the water, the town along its shore. */
function farCity() {
  const horizon = sink(100, 0.25);
  for (let x = 0; x < view.w; x++) {
    const wx = layerWorldX(x, 0.12);
    const hills = 20 + 8 * Math.sin(wx * 0.004 + 1) + 4 * Math.sin(wx * 0.017);
    column(x, horizon - hills - 20, horizon - 20, LAND.farHills);
    if (hills > 24) column(x, horizon - hills - 20, horizon - hills - 18, SNOW.far);
  }
  // The water under the hills, the same down every column: one rectangle, its colour mixed once (order 90, #248). Every piece here
  // is a column a pixel wide, so the order down each column is what counts: the hills (whose foot, rounded, can reach a row into
  // the water), then the water over them, then the foam and the town.
  box(0, horizon - 20, view.w, 260, WATER_FAR);
  const foam = mix(P.foam, LAND.farHills, 0.3);
  for (let x = 0; x < view.w; x++) {
    // In the layer's own pixels, so blocks keep their width however far away they are.
    const lx = Math.floor(layerWorldX(x, 0.12) * 0.12);
    if ((lx * 7) % 23 === 0) column(x, horizon - 12 + (lx % 3), horizon - 11 + (lx % 3), foam);
    // The town: blocks five to eight pixels wide in two rows, a dark gap between each.
    for (const [row, w] of [
      [0, 6],
      [9, 8]
    ] as const) {
      const block = Math.floor((lx + row) / w);
      const inBlock = (lx + row) % w;
      if (inBlock === 0) continue;
      const h = 3 + ((block * 13 + row) % 6);
      const foot = horizon + 6 + row;
      const n = FACADE.blocks.length;
      const color = mix(FACADE.blocks[(((block * 3 + row) % n) + n) % n], LAND.farHills, 0.15);
      column(x, foot - h, foot, inBlock === w - 1 ? mix(color, INK, 0.15) : color);
      if (inBlock === 2 && (block + row) % 3 === 0) lit(x, foot - h + 2, 1, 1);
    }
  }
  // Out on the fjord, the islands; by the water, once, Rådhuset's two brick towers (order 43: they stood every 160 pixels of
  // the layer, two or three to a screen).
  drawFar(island(26, 3), layerX(1250, 0.12), horizon - 12);
  drawFar(island(34, 4), layerX(3500, 0.12), horizon - 11);
  drawFar(radhuset(), layerX(2450, 0.12), horizon + 7);
}

/** Rådhuset far below by the harbour: two brick towers, the east one taller, the hall between them. */
const radhuset = () =>
  farPiece("holmenkollen radhuset", 15, 17, (b) => {
    const brick = mix(BRICK.red, LAND.farHills, 0.2);
    b.block(4, 7, 1, 6, brick);
    b.block(0, 4, 1, 15, brick);
    b.block(10, 5, 1, 17, brick);
    b.fill(11, 2, 13, 14, mix(PAINT.trim, LAND.farHills, 0.2));
    b.pane(1, 1, 6, 11, darker(brick, 0.4));
    b.pane(12, 1, 5, 10, darker(brick, 0.4));
  });

/** An island out on the fjord, low and wooded, a pale rim of rock. */
const island = (w: number, h: number) =>
  farPiece(`holmenkollen island ${w}`, w, h + 1, (b) => {
    for (let x = 0; x < w; x++) {
      const t = (x - (w - 1) / 2) / (w / 2);
      const top = Math.max(1, Math.round((h + 1) * Math.pow(Math.max(0, 1 - t * t), 0.7)));
      b.fill(x, 1, 1, 1, mix(STONE.light, LAND.farHills, 0.3));
      if (top > 1) b.fill(x, 1, 2, top, mix(x < w / 2 ? LAND.island : darker(LAND.island, 0.15), LAND.farHills, 0.25));
    }
  });

/** Forested ridges in between, white with snow on their tops. */
function ridges(t: number) {
  const base = sink(178, 0.45);
  for (let x = 0; x < view.w; x++) {
    const wx = layerWorldX(x, 0.2);
    const h = 30 + 14 * Math.sin(wx * 0.006 + 2) + 6 * Math.sin(wx * 0.02);
    column(x, base - h, base + 240, LAND.headland);
    column(x, base - h, base - h + 2, SNOW.far);
    if ((Math.floor(wx / 2) * 7) % 5 === 0) column(x, base - h - 3, base - h, LAND.headlandDark);
  }
  // The snowfield under the ridges, running down toward him as a plane (order 23): strips each a little faster
  // than the one above, sparkling, still.
  plane({ layer: 0.2, top: base - 4, bottom: base + 56, from: 0.2, to: 0.42, tones: [mix(SNOW.far, LAND.headland, 0.25), SNOW.far, SNOW.lying, SNOW.shade], glint: WHITE, drift: 0, strip: 2, near: 6 }, t);
}

/** Spruces just behind the path, white with snow. */
function nearSpruces() {
  for (let i = 0; i < 70; i++) {
    const wx = i * 60 + ((i * 23) % 30);
    const x = layerX(wx, 0.4);
    if (x < -12 || x > view.w + 12) continue;
    const c = Math.floor(wx / TILE);
    const foot = surfaceRow(Math.min(COLS - 1, c)) * TILE + 6;
    const h = 30 + ((i * 17) % 22);
    stamp(`hk near spruce ${h}`, x - 18, foot - h - 4 - view.camY, 37, h + 5, () => {
      const green = mix(PLANTS.spruce, LAND.headland, 0.3);
      spire(18, 4, green, SNOW.far);
      R(17, h, 3, 4, PLANTS.spruceTrunk);
      for (let k = 0; k < h - 4; k++) {
        const half = Math.floor(2 + (k % 7) * 0.8 + k * 0.22);
        R(18 - half, 4 + k, half * 2 + 1, 1, k % 7 === 0 ? SNOW.far : green);
      }
    });
  }
}

/** Spectators along the outrun, in front, with flags and cowbells. */
function outrunCrowd(t: number, cheering: boolean) {
  for (let x = (J + 68) * TILE; x < (J + 79) * TILE; x += 7) {
    const g = 35 * TILE + 8;
    const k = Math.floor(x / 7);
    const head = g - 7 - ((k * 37) % 3);
    // Drawn as frames since order 25 (`person` in alive/things.ts): knitted hats, each copied.
    person(x, head - 1, [PARADE.bunadBlue, CREATURE.kidJacket, PARADE.bunadRed, P.ironDark, PARADE.silkGreen][k % 5], [FLAG.red, PARADE.russ, PARADE.silkBlue, WHITE][k % 4], true);
    if (k % 3 === 0) {
      const wave = cheering && !view.reduced ? Math.floor((t + k * 7) / 6) % 2 : 0;
      crowdFlag(x + 5, head - 9 - wave * 2, wave);
    }
  }
}

/** The flourish: the floodlights come on (drawn by the jump), the crowd waves, the board lights. */
function flourish(age: number, v: View) {
  const x = (J + 69) * TILE;
  const y = 30 * TILE;
  R(x, y, 60, 22, INK);
  R(x + 2, y + 2, 56, 18, mix(INK, WHITE, 0.08));
  const on = Math.min(5, Math.floor(age / 6));
  for (let i = 0; i < on; i++) {
    R(x + 6 + i * 10, y + 7, 6, 8, LAMP);
    light(x + 6 + i * 10, y + 7, 6, 8, "soft");
  }
  R(x + 28, y + 22, 3, 5 * TILE - 22, ICY.steelDark);
  void v;
}

/** Its own sky (order 82, `docs/games/COLOUR.md`): a white still winter day on the hill: a pale cold sky, the low winter sun, thin streaks. */
const LOOKS: LevelDef["looks"] = { day: { top: "#a3b9cb", low: "#eef3f6", sun: { x: 0.3, up: 26, colour: "#fdf3dc" }, clouds: { kind: "streaks", n: 3, lit: "#f6f9fb", shade: "#c9d6e2", seed: 4 } } };

// Its light (order 124, ADR 0102): a low winter sun on the left through air full of ice, with its ring and its two mock suns. Every spruce,
// post and lift lies long and blue over the snow, turned from it; the crusts and the ice take its pale gold, and the snow glints.
const FROST = "#fff0d2";
const COLD = "#24305a";
const OVER_SNOW = { colour: COLD, a: 0.42, gone: 0.5, deep: 58, long: 1.25, lean: 0.8 };
const FALLS: LevelDef["falls"] = {
  day: {
    edges: {
      sky: { side: -1, top: true, lit: rgba("#fffdf6", 0.7), soft: [rgba("#fff2d8", 0.32), 5], shade: [[rgba("#7f8fb8", 0.18), 9], [rgba("#7f8fb8", 0.18), 4]] },
      far: { side: -1, top: true, lit: rgba("#fff6e4", 0.7), soft: [rgba("#ffeccb", 0.24), 2], shade: [[rgba("#24305a", 0.24), 7], [rgba("#222c52", 0.22), 3]] },
      mid: { side: -1, top: true, lit: rgba("#fff6e4", 0.75), soft: [rgba("#ffeccb", 0.26), 2], shade: [[rgba("#2a3868", 0.28), 7], [rgba("#24305a", 0.24), 3]] },
      between: { side: -1, top: true, lit: rgba("#fff6e4", 0.85), soft: [rgba("#ffeccb", 0.28), 2], shade: [[rgba("#24305a", 0.3), 6], [rgba("#202a54", 0.24), 3]] },
      back: { side: -1, top: true, lit: rgba("#fff6e4", 0.7), soft: [rgba("#ffeccb", 0.2), 2], shade: [[rgba("#24305a", 0.22), 5], [rgba("#202a54", 0.22), 2]] }
    },
    him: { colour: "#fff4dc", shade: COLD, side: -1, at: () => 0.5 },
    most: {
      air: [["#fff0d0", 0.34], ["#24305a", 0.2]],
      ground: [["#fff0d2", 0.5], ["#24305a", 0.44]]
    },
    air(l) {
      const at = sun(l, { x: 0.3, up: 26, tall: 128, r: 8, colour: "#fffaec", glow: stepsOf("#fff6e0", 6, 0.8, 0.08), wide: 78 });
      const ring = halo("frost", 60, [rgba("#ffffff", 0.16), rgba("#fffdf4", 0.4), rgba("#fff3da", 0.72), "#fffdf2"]);
      lay(l.stage.g, ring, at.x - (ring.width >> 1), at.y - (ring.height >> 1), 1, false);
      const y = Math.round(l.him) + 8;
      if (!l.keep?.has(0.4)) {
        const near = l.stage.depth(0.4);
        over(near, rgba("#24305a", 0.2), y - 90, y + 40);
      }
      // The sun on the fjord far below, and the frost in the air before the trees, brighter toward it.
      const g = l.stage.depth(0.8);
      lay(g, wash("frost", "#fff0d0", 0.34, 0.3, 170), 0, y - 170, 1, false);
      if (l.lively) motes(g, l.t, 34, [255, 253, 244], 1, y - 170, y, 0.9, (x, r) => Math.max(0, 1 - Math.hypot(x - at.x, (r - at.y) * 0.8) / 130), 6);
    },
    wall(l, g) {
      cast(l, g, OVER_SNOW);
    },
    ground(l, g) {
      const seen = tops(l.map);
      const snow = treeShade("snow", 480, 132, [rgba("#fff6e6", 0.7), rgba(FROST, 0.5), ...[0.1, 0.2, 0.29, 0.37, 0.44].map((a) => rgba(COLD, a))], 0.8, 6, 51, [34, 72]);
      cover(g, snow, seen, rgba(COLD, 0.44));
      along(g, snow, (x) => { const y = rampHeight([HILL, RISE], x); return y === null ? null : Math.round(y); }, 4);
      thrown(g);
      // On the ice the sun itself, drawn out toward him.
      for (const s of tops(l.map, "I")) {
        g.save();
        g.beginPath();
        g.rect(s.x0 - view.camX, s.y - view.camY, s.x1 - s.x0, 9);
        g.clip();
        road(g, l.t, view.w * 0.3, s.y - view.camY + 1, s.y - view.camY + 12, [26, 44], [rgba(FROST, 0.5), rgba("#fffaf0", 0.8), "#ffffff"], 3, 1);
        g.restore();
      }
      glints(g, l, (x) => seen.find((s) => x >= s.x0 && x < s.x1)?.y ?? null, "#ffffff");
    }
  }
};

export const HOLMENKOLLEN: LevelDef = {
  id: "holmenkollen",
  rune: 4,
  name: "Holmenkollen",
  landmark: { nb: "Hoppbakken over byen", en: "The ski jump over the city" },
  place: { nb: "Hoppbakken", en: "The ski jump" },
  sky: "winterday",
  looks: LOOKS,
  falls: FALLS,
  bed: "snow",
  places: [{ kind: "crowd", x: 4248, y: 560 }, { kind: "flag", x: 3361, y: 160 }],
  // The air in the snow: the far layers fade into a grey-white (order 22).
  air: "#e6ebef",
  map: MAP,
  legend: { solid: "#IHKV", oneWay: "=_-", water: "" },
  ramps: [KIDS, INRUN, DOWN, HILL, RISE],
  carriers: CARRIERS,
  timed: SLABS,
  cannons: [{ vx: 5, vy: 6.5 }],
  // The raven's places (order 152). No call here: he has just had an answer, and there is nobody. By the lip he looks at the last of the footprints, and
  // does not go on before the viking has jumped and has the rune.
  ravens: {
    perches: [{ x: 344, y: 99 }, { flag: 0 }, { flag: 1 }, { flag: 3 }, { flag: 5 }, { x: POST.x, y: POST.y, stays: 1 }]
  },
  enemies: ENEMIES,
  surfaceAt: (x, y) => surfaceAt(x, y),
  flourish: 120,
  floor: (x) => (x < J * TILE ? Math.min(ROWS * TILE, (surfaceRow(Math.floor(x / TILE)) + 3) * TILE) : x < (J + 47) * TILE ? 28 * TILE : ROWS * TILE),
  signs: [
    {
      label: { nb: "Is", en: "Ice" },
      lines: { nb: ["Snøen på stien har blitt til is.", "Du sklir når du slipper. Rekkverket stopper deg."], en: ["The snow on the path has turned to ice.", "You slide when you let go. The rail stops you."] }
    },
    {
      label: { nb: "Trappene", en: "The steps" },
      quiet: true,
      lines: { nb: ["Trappene ned til hoppet er islagt.", "Ingen har strødd. Ingen kommer til å strø."], en: ["The steps down to the jump are iced over.", "Nobody has gritted them. Nobody will."] }
    },
    {
      label: { nb: "Snøkanon", en: "Snow cannon" },
      lines: { nb: ["Snøkanonen lager snø.", "Og sender deg over juvet."], en: ["The snow cannon makes snow.", "And sends you over the gully."] }
    },
    {
      label: { nb: "Starten", en: "The start" },
      lines: { nb: ["Ned unnarennet styrer du ikke. Hopp fra kanten.", "Prøv i barnebakken først. Bommer du, tar heisen deg opp."], en: ["Down an inrun you do not steer. Jump at the lip.", "Try the kids' jump first. Miss, and the lift takes you up."] }
    }
  ],
  doors: [{ id: "tbane", tile: "t", sign: "T-banen", href: "#kart" }],
  art: {
    hangs: { 0.12: () => sink(0, 0.25), 0.2: () => sink(0, 0.45) },
    dressed: (his) => hisHolmenkollen(his, { tower: { x: TX, flag: (t) => (R(TX + 3 * TILE, 2 * TILE, 1, TOWER_TOP - 2 * TILE, METAL.flagpole), flagFlying(TX + 3 * TILE + 1, 2 * TILE - 1, t, 5)) }, path: (x) => surfaceRow(Math.min(COLS - 1, Math.floor(x / TILE))) * TILE + 6 }),
    // The mid-ground at 0.6 of the camera (order 81, `alive/midground.ts`), a farther row at 0.5 (order 103): spruces and cabins in the snow, a birch.
    midground: { kinds: ["spruce", "cabin", "spruce", "birch", "spruce"], seed: 54, snow: true, farther: { kinds: ["spruce", "spruce", "cabin"] } },
    // The near band along the foot of the view (order 81, `alive/band.ts`): snow-laden spruce boughs, stumps and banks of snow.
    band: { kinds: ["branch", "stump", "snowbank", "branch"], seed: 25, snow: true },
    // The layer between at 0.8 of the camera, a few nearer at 0.9 (order 103, `alive/between.ts`): spruces in the snow, a snow fence and the flags by the jump.
    between: { kinds: ["spruce", "fence", "spruce", "flag", "birch"], seed: 75, snow: true, near: { kinds: ["spruce", "post"] } },
    // Order 86 (`alive/air.ts`): cloud drifting over the far hills, the cabins smoking; the snow falls in front already.
    air: { far: ["mist"], mid: ["smoke"], seed: 25, wind: 0.1 },
    far: () => farCity(),
    mid: (v) => ridges(v.t),
    near: () => nearSpruces(),
    back(v) {
      cave();
      bigSpruce();
      station(v);
      for (const [c, h] of BACK_SPRUCES) spruce(c * TILE, surfaceRow(c) * TILE, h);
      drawAnswers(ANSWERS, v, "back");
      chairlift();
      jump(v);
    },
    front(v) {
      hole();
      drawAnswers(ANSWERS, v, "front");
      outrunCrowd(v.t, v.flourish !== null);
    },
    edge: ["#ffffff", "#2b3448"],
    ground: () => ({ top: SNOW.lying, dot: SNOW.shade, fill: SNOW.shade, kind: "snow" }),
    // On an upright screen (order 45): a winter's grey cover over the snow falling, far clouds low over the city, the air thick
    // toward the horizon, crows; and under the snow the mountain's rock, darkening.
    sky: (v, top) => skyBand(v, { ...UPRIGHT_SKY, looks: LOOKS }, top),
    under: (_v, m) => underBand(m, UNDER),
    tile(t, c, r, x, y, m: TileMap) {
      if (t === "#") {
        snowTile(c, r, x, y, m);
        return true;
      }
      if (t === "I") return textured(ICE_SHEET, c, r, x, y, m, null);
      if (t === "V") return textured(UNDER_SLOPES, c, r, x, y, m, null, 0, 2);
      if (t === "H") {
        railTile(x, y);
        return true;
      }
      return false;
    },
    enemy: (e, v) => e.alive && drawLook(e, v.t),
    shot: (s, v) => drawLookShot(s, v.enemies[s.by]?.def.look),
    ledges: {
      "=": { body: P.wood, top: SNOW.lying, edge: P.woodDark, joint: P.woodDark },
      _: { body: PLANTS.spruce, top: SNOW.lying, edge: mix(PLANTS.spruce, INK, 0.3), joint: SNOW.shade },
      "-": { body: ROOF.slate, top: SNOW.lying, edge: INK, joint: ROOF.slate }
    },
    carrier: (i, at) => (i < CHAIRS.length ? chair(at) : liftCage(at)),
    timed: (i, v) => slab(i, v.t),
    cannon: (_i, l, loadedAt, firedAt, v) => snowCannon(l, v.t, loadedAt, firedAt),
    flourish: (age, v) => flourish(age, v)
  }
};

