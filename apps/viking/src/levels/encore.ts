import { layerWorldX } from "@larshansen/pixelkit/backdrop";
import { byColumn, cast, cover, fallOf, farRow, foot, glow, lay, onlyWater, rgba, road, sheet, stepsOf, thrown, tops, wash, waters, wave, whole, windows } from "../alive/falling";
import { flakes, moonlit, pool as poolOf, poolOn } from "../alive/lamplight";
import { PLAYER, TILE } from "@larshansen/pixelkit/config";
import { R, ctx, layerX, light, mix, view } from "@larshansen/pixelkit/paint";
import { ENEMY, INK, LAND, METAL, PALETTE, STONE, WHITE } from "@larshansen/pixelkit/palette";
import { sx, sy, unit } from "@larshansen/pixelkit/text";
import type { TileMap } from "@larshansen/pixelkit/tilemap";
import { DECK, custom, drawProp, hash, tile as textured, type Grain } from "../alive/ground";
import { DEEP_WATER, inTheGround, skyBand, underBand } from "../alive/upright";
import { keptStrips, seen } from "@larshansen/pixelkit/kept";
import { darker, drawFar, farPiece, lighter } from "../alive/far";
import { mirrorBall } from "../alive/invasion";
import { STEEL, lamp, pool, prop, railing, dot, box as pbox, tone, type Stuff, KEY } from "../alive/props";
import { ENCORE as WORDS, ENCORE_FACES } from "../game/story";
import { LOKI_STEPS, lokiBoss, type Loki, type LokiDef } from "../game/loki";
import { encoreMusic, shoutFrom } from "../game/tune";
import { drawOsloHills } from "../render/backdrop";
import { tbaneDoor } from "../render/furniture";
import { HOUSE, drawLoki, drawRing, drawWave } from "../render/loki";
import { drawPanel, measured, placePanel, screenNow } from "../render/talk";
import { mapBuilder } from "./build";
import type { LevelDef, Talk, View } from "./types";

// The encore (order 29, ADR 0052): a small festival stage on the water in Middelalderparken, past the last station of line 2,
// where Loki, the Neon Invaders' front man, plays one more song. It is extra: it opens only once every rune of both lines is
// held, gives no rune, opens nothing and counts in no total; it keeps a best time (`best.encore`) and nothing else.
//
// Why here: Middelalderparken, the medieval park in Gamlebyen, held Oslo's big summer festival for years before it moved to
// Tøyen, so a stage there is true of the place; and the park's water mirror lies where the shore was in the Middle Ages, so
// the stage stands on the water, on a pontoon, at the end of the old shore.
//
// One screen and a half of stage: from the T-bane up the park's path past a flag and a bench (the bench before the fight, ADR
// 0017, 0033), over a gangway onto the stage. A flat floor, no pits; three speaker stacks to stand on, the two PA stacks at
// the wings and the backline in the middle, yellow on their tops (ADR 0044). Loki waits at his mark at the back; the show
// starts as he comes onto the stage (`game/loki.ts`). Built from the textured set, the props kit and scenery.
//
//   #  the park's path   G  the gangway's planks   D  the stage's deck   =  a speaker stack's top   ~  the water mirror
//   t  T-banen   S  start   f  flag   b  bench

const COLS = 48;
const ROWS = 16;
/** The floor's row (the park's path, the gangway, the stage), and the speaker stacks' tops. */
export const FLOOR = 12;
const TOPS = 10;
/** The stage, by column: from the gangway's end to the right wing. */
export const STAGE = { c0: 14, c1: 46 };
/** The speaker stacks (their left column): the left PA, the backline in the middle, the right PA; two tiles wide each. */
export const STACKS = [17, 29, 41];

const b = mapBuilder(COLS, ROWS);
b.ground(0, 10, FLOOR);
b.run(11, 13, FLOOR, "G");
b.run(STAGE.c0, COLS - 1, FLOOR, "D");
b.fill(11, COLS - 1, FLOOR + 1, ROWS - 1, "~");
for (const c of STACKS) b.run(c, c + 1, TOPS, "=");
b.put(2, FLOOR - 1, "t").put(4, FLOOR - 1, "S").put(7, FLOOR - 1, "f").put(9, FLOOR - 1, "b");

/** Loki's stage: its floor, its ends, where he waits (in front of the backline), how far on the show starts. */
export const LOKI_DEF: LokiDef = { floor: FLOOR * TILE, x0: STAGE.c0 * TILE, x1: STAGE.c1 * TILE, home: 30 * TILE, wakeAt: 16 * TILE };

// --- The materials -------------------------------------------------------------------------------------------------------

/** The stage's deck: black-stained plywood sheets, their joints, the gaffer's marks lighter. */
const STAGE_DECK: Grain = { name: "stage deck", kind: "planks", ramp: ["#141216", "#1e1b20", "#29252b", "#36313a"], h: 8 };
/** The gangway's planks: the park's own wood. */
const GANGWAY = DECK;
/** A speaker's black cabinet, its grille, the steel of its corners. */
const CAB: Stuff = { name: "speaker cabinet", ramp: ["#0e0d10", "#19171c", "#24212a", "#34303a"] };
const GRILLE = "#2c2a30";
/** The stage's truss: galvanised steel, as the harbour's. */
const TRUSS = STEEL;

// --- Is the show on? --------------------------------------------------------------------------------------------------

/** The state the art reads: Loki (null before the first frame), and the step; and his middle (world pixels), for the talk panel (order 65). */
const show = { loki: null as Loki | null, t: 0, phase: "evening" as View["sky"]["phase"], him: null as { x: number; y: number } | null };
/** The glamour is on the stage: the neon, the sweeping lights, the turning ball. Off once he stands there plain. */
const glammed = () => plainness() < 0.5;
/** How far the stage has gone plain (0 to 1): over the second after he stands there plain. */
function plainness(): number {
  const s = show.loki;
  if (!s || s.hits < 3 || s.phase === "reel") return 0;
  if (s.phase === "plain") return Math.min(1, (show.t - s.since) / 60);
  return 1;
}
/** Loki has not woken yet: one cold light on him at his mark. */
const waiting = () => !show.loki || show.loki.phase === "asleep";

// --- The far layers: Ekeberg's hillside, Bjørvika's towers, the park's trees ------------------------------------------------

const ground = FLOOR * TILE;
function far(v: View) {
  drawOsloHills(v.sky, ground - 6);
  // Ekeberg's hillside over the park (order 44): behind the towers and between them, in the farthest layer, so they stand as
  // they were.
  drawFar(ekeberg(), layerX(200, 0.12) - 180, ground - 2);
}

/** Ekeberg's hillside, standing over the park: wooded to its brow, the steep face's rock showing grey among the trees, lit on its left. */
const ekeberg = () =>
  farPiece("encore ekeberg", 360, 70, (b) => {
    const wood = mix(LAND.forestDark, LAND.farHills, 0.3);
    const rock = mix("#8e8a84", LAND.farHills, 0.3);
    const at = (x: number) => 34 + 30 * Math.min(1, Math.max(0, (x - 40) / 200)) ** 0.8 + 3 * Math.sin(x * 0.05) + 2 * Math.sin(x * 0.17);
    for (let x = 0; x < 360; x++) {
      const h = Math.round(at(x)) + ((x * 7) % 5 === 0 ? 1 : 0);
      const slope = at(x + 3) - at(x - 3);
      b.fill(x, 1, 1, h, slope > 0.6 ? lighter(wood, 0.06) : wood);
      b.dot(x, h, lighter(wood, 0.18));
      // The steep face: grey rock in ledges among the trees, low on the hill.
      for (const [x0, x1] of [[86, 118], [170, 196], [238, 262]]) if (x >= x0 && x < x1) b.fill(x, 1, 6, 14 + Math.round(5 * Math.sin(((x - x0) / (x1 - x0)) * Math.PI)) - ((x * 5) % 3), x - x0 < 3 ? lighter(rock, 0.15) : rock);
      for (let u = h - 4 - (x % 3); u > 20; u -= 7 + ((x * 5) % 4)) if ((x * 11 + u) % 6 < 2) b.fill(x, 1, u - 1, u, darker(wood, 0.15));
    }
  });

/**
 * Bjørvika's tall slim towers to the west, seen over the park (order 59: they were flat boxes with a lit edge): the Barcode's row,
 * each its own, a piece painted once and copied: glass in floor bands with its mullions and a sky's sheen high on its left, white
 * panels in a bar code of slots, or dark stone with deep-set windows; a roof's plant on top; the panes lit after dusk, about half,
 * the same ones every night (`drawFar`). Where they stood, as tall and as wide, at the same parallax.
 */
function mid() {
  for (let k = 0; k < 9; k++) {
    const wx = 120 + k * 46;
    const x = Math.round(wx - view.camX * 0.2);
    const w = 18 + ((k * 7) % 10);
    const h = 58 + ((k * 37) % 46);
    drawFar(barcode(k, w, h + 24), x, ground);
  }
  void layerWorldX;
}

/** One of Bjørvika's towers, `w` x `h` from its foot, by its place in the row. */
const barcode = (k: number, w: number, h: number) =>
  farPiece(`encore barcode ${k}`, w, h, (b) => {
    const base = mix(LAND.farHills, k % 2 ? "#7a8494" : "#8e96a2", 0.55);
    const kind = [0, 1, 2, 1, 0, 2, 1, 0, 1][k];
    const glass = mix(base, "#5d7088", 0.35);
    const top = h - ((k * 5) % 4);
    if (kind === 0) {
      // Glass: floor bands every seven rows, mullions every three columns, the sky's sheen down its upper left.
      b.fill(0, w, 1, top, glass);
      for (let u = 1; u <= top; u++)
        for (let x = 0; x < w; x++) {
          const sheen = x + (top - u) * 0.35 < w * 0.45 && u > top * 0.45;
          if (u % 7 === 0) b.dot(x, u, darker(glass, 0.22));
          else if (x % 3 === 0) b.dot(x, u, darker(glass, 0.12));
          else if (sheen) b.dot(x, u, lighter(glass, 0.14));
        }
      for (let u = 4; u < top - 3; u += 7) for (let x = 1; x < w - 1; x += 3) if ((x * 5 + u * 3 + k) % 9 === 0) b.pane(x, 2, u, u + 1, darker(glass, 0.3));
    } else if (kind === 1) {
      // White panels in a bar code: dark slots of three widths, a few panels' worth apart, floor by floor.
      const panel = lighter(base, 0.32);
      b.fill(0, w, 1, top, panel);
      const slots: number[] = [];
      for (let x = 1, n = k; x < w - 1; n++) {
        const sw = 1 + ((n * 7) % 3);
        slots.push(x, sw);
        x += sw + 2 + ((n * 3) % 3);
      }
      for (let u = 3; u < top - 2; u++) {
        if (u % 6 === 0) continue;
        for (let i = 0; i < slots.length; i += 2) b.fill(slots[i], Math.min(slots[i + 1], w - 1 - slots[i]), u, u, darker(base, 0.25));
      }
      for (let u = 4; u < top - 3; u += 6) for (let i = 0; i < slots.length; i += 2) if ((i + u + k) % 7 === 0) b.pane(slots[i], Math.min(slots[i + 1], w - 1 - slots[i]), u, u + 2, darker(base, 0.25));
      b.fill(0, 1, 1, top, lighter(panel, 0.1));
    } else {
      // Dark stone, deep-set windows in rows, lit on their left reveal.
      const stone = darker(base, 0.18);
      b.fill(0, w, 1, top, stone);
      for (let u = 4; u < top - 3; u += 5)
        for (let x = 2; x < w - 2; x += 4) {
          b.fill(x, 2, u, u + 2, darker(stone, 0.3));
          b.dot(x - 1, u + 1, lighter(stone, 0.08));
          if ((x * 3 + u + k) % 5 === 0) b.pane(x, 2, u, u + 2, darker(stone, 0.3));
        }
    }
    // Lit down its left edge, shaded down its right, as every far piece.
    b.fill(0, 1, 1, top, lighter(base, 0.18));
    b.fill(w - 1, 1, 1, top, darker(base, 0.14));
    // The roof: a parapet and a plant room set back.
    b.fill(0, w, top, top, lighter(base, 0.3));
    const pw = Math.max(4, Math.round(w * 0.4));
    b.fill(Math.round((w - pw) / 2), pw, top + 1, Math.min(h, top + 3), darker(base, 0.1));
  });

/**
 * The park's trees behind the stage (order 59: rounds of two greens on a bar): limes and maples, each one piece painted once and
 * copied, its crown of leaf clumps lit from the top left with gaps where the evening shows through, a trunk forking into it, its
 * bark lit on its left. Where the trees stood, as large.
 */
const LEAVES = [mix(PALETTE.grassDark, INK, 0.3), PALETTE.grassDark, mix(PALETTE.grassDark, PALETTE.grass, 0.45), mix(PALETTE.grassDark, PALETTE.grass, 0.8)];
const BARK = [mix(PALETTE.woodDark, INK, 0.35), PALETTE.woodDark, mix(PALETTE.woodDark, PALETTE.wood, 0.3)];
const parkTree = (k: number, r: number) =>
  farPiece(`encore park tree ${k}`, 2 * r + 12, 2 * r + 34, (b) => {
    const w = 2 * r + 12;
    const cx = r + 6;
    // The crown's foot, counted up from the piece's foot (the trunk's), as the old drawing stood it.
    const foot = 30;
    const clumps: [number, number, number][] = [];
    for (let i = 0; i < 7; i++) {
      const a = i * 2.4 + k;
      const d = i === 0 ? 0 : r * (0.42 + 0.12 * Math.sin(k + i));
      clumps.push([cx + Math.round(Math.cos(a) * d), foot + r + Math.round(Math.sin(a) * d * 0.8), Math.round(r * (i === 0 ? 0.72 : 0.48 + 0.08 * Math.cos(i * 1.7 + k)))]);
    }
    // The trunk, and two limbs up into the crown.
    for (let u = 1; u <= foot + r; u++) {
      const tw = u < foot ? 3 : 2;
      for (let i = 0; i < tw; i++) b.dot(cx - 1 + i, u, BARK[i === 0 ? 2 : i === tw - 1 ? 0 : 1]);
    }
    for (let i = 0; i < r * 0.7; i++) {
      b.dot(cx - 1 - Math.round(i * 0.6), foot + 4 + i, BARK[1]);
      b.dot(cx + 1 + Math.round(i * 0.5), foot + 6 + i, BARK[0]);
    }
    // The clumps, back to front: each pixel's tone by the light from the top left on its clump, with the leaves' grain.
    const shade = new Map<number, number>();
    for (const [x0, u0, rr] of clumps)
      for (let x = x0 - rr; x <= x0 + rr; x++)
        for (let u = u0 - rr; u <= u0 + rr; u++) {
          const dx = x - x0;
          const du = u - u0;
          const d2 = dx * dx + du * du;
          if (d2 > rr * rr) continue;
          // A ragged edge: the outermost ring has gaps.
          if (d2 > (rr - 1.5) * (rr - 1.5) && hash(k, x, u, 7) < 0.35) continue;
          const lit = (-dx * 0.6 + du * 0.8) / rr;
          let t = lit > 0.5 ? 3 : lit > 0.05 ? 2 : lit > -0.45 ? 1 : 0;
          const g = hash(k, x >> 1, u >> 1, 11);
          if (g < 0.18 && t > 0) t--;
          else if (g > 0.86 && t < 3) t++;
          shade.set(x * 1000 + u, t);
        }
    for (const [key, t] of shade) b.dot(Math.floor(key / 1000), key % 1000, LEAVES[t]);
    // Here and there the evening shows through the crown.
    for (let i = 0; i < 5; i++) {
      const x = cx - r + 4 + Math.floor(hash(k, i, 3) * (2 * r - 8));
      const u = foot + 6 + Math.floor(hash(k, i, 5) * (2 * r - 10));
      if (shade.has(x * 1000 + u) && shade.has((x + 1) * 1000 + u)) {
        b.dot(x, u, LEAVES[0]);
        b.dot(x + 1, u + 1, LEAVES[0]);
      }
    }
    void w;
  });

/**
 * The ruin's low wall of grey stone along the park (order 59: blocks of two greys): the medieval town's walls as the park keeps them,
 * fieldstones of the front page's ruined stone laid in their mortar, each lit on its upper left, moss on the top course; now and then
 * a pier standing higher with the spring of an arch. A piece a stretch, painted once, copied along the layer.
 */
const RUIN_W = 96;
const ruin = (k: number) =>
  farPiece(`encore ruin ${k}`, RUIN_W, 30, (b) => {
    const pier = k % 3 === 1 ? 20 + (k % 5) * 3 : -1;
    const high = (x: number) => (pier >= 0 && x >= pier && x < pier + 14 ? 26 - Math.max(0, x - pier - 9) * 2 : 12 - ((x * 7 + k) % 9 === 0 ? 1 : 0));
    for (let x = 0; x < RUIN_W; x++) b.fill(x, 1, 1, high(x), STONE.mortar);
    // The stones: courses of three or four rows, each stone its own width, staggered by a hash of its place.
    for (let row = 0; row < 7; row++) {
      const u0 = 1 + row * 4;
      for (let x = -((row * 5 + k) % 7); x < RUIN_W; ) {
        const sw = 4 + Math.floor(hash(k, row, x, 3) * 6);
        const sh = 3 + (hash(k, row, x, 9) < 0.3 ? 1 : 0);
        const tone = hash(k, row, x, 5);
        const face = tone < 0.33 ? STONE.dark : tone < 0.8 ? STONE.base : STONE.light;
        for (let i = 1; i < sw; i++)
          for (let j = 0; j < sh - 1; j++) {
            const xx = x + i;
            const uu = u0 + j;
            if (xx < 0 || xx >= RUIN_W || uu > high(xx)) continue;
            b.dot(xx, uu, i === 1 || j === sh - 2 ? lighter(face, 0.12) : j === 0 || i === sw - 1 ? darker(face, 0.1) : face);
          }
        x += sw;
      }
    }
    // Moss along the top, a tuft of grass at the foot now and then.
    for (let x = 0; x < RUIN_W; x++) {
      if (hash(k, x, 1) < 0.55) b.dot(x, high(x), STONE.moss);
      if (hash(k, x, 2) < 0.12) b.fill(x, 1, 1, 2, PALETTE.grassDark);
    }
  });

/** The park's trees behind the stage and the ruin's low wall in front of their trunks. */
function near() {
  for (let k = 0; k < 7; k++) {
    const x = Math.round(30 + k * 110 - view.camX * 0.4);
    const r = 16 + ((k * 5) % 7);
    const t = parkTree(k, r);
    drawFar(t, x - (r + 6), ground + 2);
  }
  const wall = Math.round(-view.camX * 0.4);
  for (let x = wall, k = 0; x < view.w; x += RUIN_W, k++) drawFar(ruin(k % 6), x, ground - 1);
}

// --- The stage -----------------------------------------------------------------------------------------------------------

const X0 = STAGE.c0 * TILE;
const X1 = STAGE.c1 * TILE;
/** The roof's truss, high over the deck; and the backdrop's top. */
const ROOF = ground - 7 * TILE;
const CURTAIN = "#16131a";
/** The stage's chrome (the glamour's metal, order 59): a rail, a can's ring, darkest first. */
const CHROME = ["#4a4852", "#7d7b86", "#b4b2bc", "#e2e0ea"];

/** A tower of truss: two chords and the zigzag between them, lit on the left. */
function tower(x: number, top: number, bottom: number) {
  prop("truss tower", [TRUSS], `${bottom - top}`, 8, bottom - top, x, top, (g) => {
    for (let y = 0; y < bottom - top; y++) {
      dot(g, 0, y, tone(TRUSS, 3));
      dot(g, 7, y, tone(TRUSS, 1));
      const z = y % 8;
      dot(g, z < 4 ? 1 + z : 8 - z, y, tone(TRUSS, 2));
    }
  });
}
/** The truss across the top: two chords, the zigzag. */
function roofTruss(x0: number, x1: number, y: number) {
  prop("roof truss", [TRUSS], `${x1 - x0}`, x1 - x0, 7, x0, y, (g) => {
    for (let x = 0; x < x1 - x0; x++) {
      dot(g, x, 0, tone(TRUSS, 3));
      dot(g, x, 6, tone(TRUSS, 1));
      const z = x % 8;
      dot(g, x, z < 4 ? 1 + z : 8 - z, tone(TRUSS, 2));
    }
  });
}
/**
 * The roof's front (order 59: a flat band of black with a lit line): a valance of the curtain's cloth in short pleats over the truss,
 * a chrome rail along its top and its foot; while the glamour is on, sequins in swags along it. One piece each way, copied.
 */
const valance = (glam: boolean) =>
  custom(`encore valance ${glam}`, X1 - X0 + 16, 10, (x, y) => {
    if (y === 0) return x % 9 === 3 ? CHROME[3] : CHROME[2];
    if (y === 9) return x % 7 === 0 ? CHROME[2] : CHROME[1];
    if (y === 8) return CHROME[0];
    const f = x % 6;
    if (glam) {
      // Swags: a sagging line of sequins every 48 pixels, their glints white now and then.
      const sag = 2 + Math.round(4 * Math.sin((Math.PI * (x % 48)) / 48));
      if (y === sag && (x + y) % 2 === 0) return hash(x, y, 13) < 0.2 ? "#f2eaff" : SEQUINS[(x * 5) % 5];
    }
    return VELVET[f === 0 ? 3 : f < 3 ? 2 : f < 5 ? 1 : 0];
  });
function roof() {
  drawProp(valance(glammed()), X0 - 8, ROOF - 10, X1 - X0 + 16);
}

/** A speaker stack: two cabinets, their grilles, a horn, the steel corners; its top is the "=" letter's (the paint's). */
function stack(c: number) {
  const x = c * TILE;
  const top = TOPS * TILE + 4;
  const h = ground - top;
  // Order 59: road cabinets as a touring band's are, where they were two boxes with a dotted grille: black tolex with its grain,
  // aluminium edges lit on the left and along the top, ball corners, a recessed handle, the cone's rim showing through a perforated
  // grille with its sheen, the horn's flare in the top cabinet. Their tops are the map's (the "=" letter, painted).
  prop("speaker stack", [CAB, STEEL], `${h} road`, 2 * TILE, h, x, top, (g) => {
    const W = 2 * TILE;
    const half = Math.floor(h / 2);
    for (let yy = 0; yy < h; yy++) for (let xx = 0; xx < W; xx++) dot(g, xx, yy, hash(xx, yy, 21) < 0.18 ? tone(CAB, 2) : tone(CAB, 1));
    for (const y0 of [0, half]) {
      const ch = y0 === 0 ? half : h - half;
      // Aluminium edges: the top and the left lit, the right and the foot in shade.
      pbox(g, 0, y0, W, 1, tone(STEEL, 3));
      pbox(g, 0, y0 + ch - 1, W, 1, tone(STEEL, 0));
      pbox(g, 0, y0, 1, ch, tone(STEEL, 2));
      pbox(g, W - 1, y0, 1, ch, tone(STEEL, 1));
      // Ball corners.
      for (const [cx, cy] of [[0, y0], [W - 2, y0], [0, y0 + ch - 2], [W - 2, y0 + ch - 2]]) {
        pbox(g, cx, cy, 2, 2, tone(STEEL, 1));
        dot(g, cx, cy, tone(STEEL, 3));
      }
      // The grille: a perforated sheet over the cone, a sheen down its left, the cone's rim showing through.
      const gx0 = 3;
      const gx1 = W - 3;
      const gy0 = y0 + 3;
      const gy1 = y0 + ch - 3;
      const mx = (gx0 + gx1) / 2;
      const my = (gy0 + gy1) / 2;
      const rr = Math.min(gx1 - gx0, gy1 - gy0) / 2 - 1;
      for (let yy = gy0; yy < gy1; yy++)
        for (let xx = gx0; xx < gx1; xx++) {
          const d = Math.hypot(xx + 0.5 - mx, yy + 0.5 - my);
          const rim = Math.abs(d - rr) < 0.8;
          if ((xx + yy) % 2 === 0) dot(g, xx, yy, xx - gx0 < 2 ? mix(GRILLE, METAL.rail, 0.25) : rim ? tone(CAB, 3) : GRILLE);
          else if (rim) dot(g, xx, yy, tone(CAB, 2));
        }
      // A recessed handle on its side.
      pbox(g, W - 4, y0 + Math.floor(ch / 2) - 1, 2, 3, tone(CAB, 0));
      dot(g, W - 4, y0 + Math.floor(ch / 2) - 1, tone(STEEL, 2));
    }
    // A horn's flare in the top cabinet, over the grille.
    pbox(g, 9, 3, 14, 4, tone(CAB, 0));
    pbox(g, 10, 4, 12, 2, tone(CAB, 1));
    pbox(g, 13, 4, 6, 2, tone(CAB, 2));
    pbox(g, 15, 5, 2, 1, tone(STEEL, 2));
  });
}
/** The top of a speaker stack, for the "=" letter: the cabinet's lid, the paint goes on it. */
function stackTop(x: number, y: number) {
  R(x, y, TILE, 4, tone(CAB, 2));
  R(x, y + 4, TILE, 1, tone(CAB, 0));
}

/** A light on the roof truss: its black can, its lens in its colour; and its beam down onto the deck, sweeping slowly. */
const LENSES = [ENEMY.hotPink, ENEMY.white, ENEMY.magenta, ENEMY.magenta, ENEMY.white, ENEMY.hotPink];
/** A par can on its yoke: 7 x 7 from the truss's foot; the lens (3 x 2, its colour the show's) is drawn over its mouth. */
const can = () => custom("encore par can", 7, 7, (x, y) => {
  const rows = ["..YYY..", ".Y...Y.", "lbbbbbd", "lbbbbbd", "lbbbbbd", "lcbbbcd", "lc...cd"];
  const k = rows[y][x];
  return k === "." ? null : k === "Y" ? CHROME[1] : k === "l" ? "#3a3640" : k === "d" ? "#0e0d10" : k === "c" ? CHROME[3] : "#1d1a21";
});
const CANS = [18, 22, 26, 34, 38, 42];
/** The show comes on a can at a time from the left, four steps apart, as he wakes (order 126: all at once was one long frame); with reduced motion all of them at once. */
const canOn = (k: number) => view.reduced || show.loki?.phase !== "waking" || show.t - show.loki.since >= (k + 1) * 4;
function lights(v: View) {
  const p = plainness();
  const g = ctx();
  CANS.forEach((c, k) => {
    const x = c * TILE + 4;
    const y = ROOF + 7;
    // Order 59: a par can on its yoke from the truss's foot, its body lit on the left, a chrome ring round the lens (it was a black square).
    drawProp(can(), x - 3, y - 1, 7);
    const colour = mix(LENSES[k], "#fff4dc", p);
    R(x - 1, y + 4, 3, 2, colour);
    // The beam: a slow sweep (none with reduced motion, nor once the stage is plain or before the show), down to the deck.
    if (waiting()) return;
    // After dark the lens is lit, its own colour over the dark (order 32, ADR 0054).
    light(x - 1, y + 4, 3, 2, "window", colour);
    const swing = p > 0 || view.reduced ? 0 : Math.sin(v.t * 0.012 + k * 1.3) * 34;
    // Order 126: the same beam, as strong and as slow, with its own soft sides and haze (`FALLS` lays its core, and where it lands).
    if (fallOf(ENCORE, v.sky.phase)) {
      if (!canOn(k)) return;
      g.globalCompositeOperation = "lighter";
      const c = whole(beamSheet(`own ${colour}`, Math.round(swing / 2) * 2, stepsOf(colour, 4, 0.2 + 0.04 * p, 0.05)));
      g.drawImage(c, x - BEAM.half - view.camX, y + 6 - view.camY);
      g.globalCompositeOperation = "source-over";
      return;
    }
    // Light adds to what it falls on: the beam brightens the curtain and the deck under it. (Its light after dark is the lens's: the
    // beam as lights, a rectangle a slice, cost over a hundred rectangles a frame for a haze.)
    g.globalAlpha = 0.16 + 0.04 * p;
    g.globalCompositeOperation = "lighter";
    for (let s = 0; s < 10; s++) {
      const yy = y + 6 + s * ((ground - y - 6) / 10);
      const w = 4 + s * 2.6;
      const cx = x + 0.5 + (swing * s) / 10;
      const [bx, by, bw] = [Math.round(cx - w / 2), Math.round(yy), Math.round(w)];
      R(bx, by, bw, Math.ceil((ground - y - 6) / 10), colour);
    }
    g.globalCompositeOperation = "source-over";
    g.globalAlpha = 1;
  });
  // A cold spot on him at his mark while he waits.
  if (waiting() && show.loki) {
    g.globalAlpha = 0.12;
    R(Math.round(show.loki.x) - 12, ROOF + 7, 24, ground - ROOF - 7, "#dfe8ff");
    g.globalAlpha = 1;
    beamLight(Math.round(show.loki.x) - 12, ROOF + 7, 24, ground - ROOF - 7, "rgba(223, 232, 255, 0.12)");
  }
}

/** A slice of a beam as a light, but where a speaker stack stands in front of it. */
function beamLight(x: number, y: number, w: number, h: number, colour: string) {
  const top = TOPS * TILE + 4;
  if (y + h <= top) return void light(x, y, w, h, KEY, colour);
  // Below the stacks' tops: the slice in the gaps between them.
  if (y < top) light(x, y, w, top - y, KEY, colour);
  let from = x;
  for (const c of STACKS) {
    const [s0, s1] = [c * TILE, c * TILE + 2 * TILE];
    if (s1 <= from || s0 >= x + w) continue;
    if (s0 > from) light(from, Math.max(y, top), s0 - from, y + h - Math.max(y, top), KEY, colour);
    from = Math.max(from, s1);
  }
  if (x + w > from) light(from, Math.max(y, top), x + w - from, y + h - Math.max(y, top), KEY, colour);
}

/** The neon round the stage's mouth (the glamour's: off once he is plain, dark glass then). */
function neon(v: View) {
  const on = glammed();
  const a = on ? ENEMY.hotPink : "#3a3440";
  const b2 = on ? ENEMY.lime : "#34383a";
  // A tube, and while the glamour is on, its light: after dark the neon is its own colour over the dark (order 32, ADR 0054),
  // as the encore's stop on the map is (order 30). Neon is the glamour's, and this stage is the glamour's.
  const tube = (x: number, y: number, w: number, h: number, c: string) => {
    R(x, y, w, h, c);
    if (on) light(x, y, w, h, "window", c);
  };
  // The tubes along the stage's mouth; their light only where nothing hangs in front of them (the lights' cans, the ball's wire).
  const front = [...CANS.map((c) => [c * TILE + 2, c * TILE + 7] as const), [BALL_X, BALL_X + 1] as const].sort((p, q) => p[0] - q[0]);
  for (const [y, c] of [[ROOF + 10, a], [ROOF + 12, b2]] as const) {
    R(X0 + 2, y, X1 - X0 - 4, 1, c);
    if (!on) continue;
    let x = X0 + 2;
    for (const [h0, h1] of front) {
      if (h0 > x) light(x, y, h0 - x, 1, "window", c);
      x = Math.max(x, h1);
    }
    if (X1 - 2 > x) light(x, y, X1 - 2 - x, 1, "window", c);
  }
  // Two lightning bolts on the backdrop, in tubes, either side of the ball: a zigzag of three strokes each.
  for (const bx of [24 * TILE, 36 * TILE]) {
    const by = ROOF + 26;
    for (let k = 0; k < 8; k++) tube(bx + k, by + k, 2, 1, a);
    for (let k = 0; k < 6; k++) tube(bx + 8 - k, by + 8, 1, 1, a);
    for (let k = 0; k < 9; k++) tube(bx + 3 + k, by + 8 + k, 2, 1, a);
  }
  void v;
}

/** The mirror ball over the middle of the stage, turning until the stage is plain, then still. */
/** Where the mirror ball hangs: its wire comes down through the neon along the stage's mouth. */
const BALL_X = 30 * TILE;
function ball(v: View) {
  const x = BALL_X;
  R(x, ROOF + 7, 1, 10, METAL.castIron);
  mirrorBall(x, ROOF + 21, glammed() && !waiting() ? v.t : 0);
}

/**
 * The glamour's sequins on the backdrop and its marquee of bulbs along the stage's mouth (order 48; DESIGN, "Calm Oslo, loud
 * glamour": where the glamour read tame, more sequins and stage light in what Loki has laid over a thing). Before the show the stage
 * was a black box with two bolts of neon; now it glitters and its bulbs burn as soon as he is there, and both go out with his glamour:
 * plain, the curtain is black cloth and the bulbs dark glass. Still things, drawn once and copied (ADR 0036); the bulbs on the screen
 * are lights after dark, each its own small rectangle.
 */
const SEQUINS = [mix(CURTAIN, ENEMY.purple, 0.45), mix(CURTAIN, ENEMY.purple, 0.45), mix(CURTAIN, ENEMY.hotPink, 0.45), mix(CURTAIN, ENEMY.purple, 0.6), mix(CURTAIN, ENEMY.hotPink, 0.45), "#f2eaff", ENEMY.hotPink];
/**
 * The backdrop's cloth (order 59: it was stripes of two near-blacks): velvet hung in folds ten pixels apart, each fold lit along its
 * crest from the left and deep in its trough, the hem darker; the same cloth plain or glammed. Dark, so he, Loki and every tell
 * read on it as before. One piece, copied.
 */
const VELVET = ["#0f0c12", CURTAIN, "#211b26", "#2e2634"];
const FOLD = [3, 2, 2, 2, 1, 1, 0, 0, 1, 2];
const cloth = (key: string, w: number, h: number) =>
  custom(key, w, h, (x, y) => {
    const t = FOLD[x % 10];
    if (y >= h - 3) return VELVET[Math.max(0, t - 1)];
    // Gathered under the truss: the first rows' folds a pixel narrower.
    if (y < 2 && x % 10 === 9) return VELVET[0];
    return VELVET[t];
  });
/**
 * While the glamour is on: sequins on the folds' crests where the light catches them, sparse in the troughs, and swags of them under the
 * bulbs. Order 84 (G39): half as many as order 48 sewed (0.055 and 0.0125 a pixel, were 0.11 and 0.025), and none in the band where he
 * and the show's threats are (`CLEAR`: from the deck up past his head on a stack and Loki's crest), so the glitter stands over the
 * play and not behind it.
 */
const CLEAR = 4 * TILE;
const spangles = () => custom("encore spangles", X1 - X0, ground - ROOF - 10, (x, y) => {
  const crest = FOLD[x % 10] >= 2;
  const n = hash(x, y, 31);
  const swag = y === 6 + Math.round(9 * Math.sin((Math.PI * (x % 64)) / 64)) && (x + y) % 2 === 0;
  if (ROOF + 8 + y >= ground - CLEAR) return null;
  if (!swag && n > (crest ? 0.055 : 0.0125)) return null;
  const c = SEQUINS[Math.floor(hash(x, y, 33) * SEQUINS.length)];
  return c;
});
function sequins() {
  if (!glammed()) return;
  drawProp(spangles(), X0, ROOF + 8, X1 - X0);
}
/** Where the marquee's bulbs hang: a row under the neon along the stage's mouth, every fourteen pixels. */
const BULB_Y = ROOF + 16;
const BULBS = Array.from({ length: Math.floor((X1 - X0 - 16) / 14) + 1 }, (_, k) => X0 + 8 + k * 14);
/** White, the bulbs' own (the stage's warm white came within 7 of a coin's glint). */
const BULB = "#ffffff";
function marquee() {
  const on = glammed();
  keptStrips(`marquee ${on}`, X0, BULB_Y - 1, X1 - X0, 4, () => {
    for (const x of BULBS) {
      R(x, BULB_Y - 1, 2, 1, "#2a2630");
      R(x, BULB_Y, 2, 2, on ? BULB : "#3a3440");
      if (on) R(x + 1, BULB_Y + 1, 1, 1, "#e6e2f0");
    }
  });
  if (!on) return;
  // Lit after dark, their own warm white over the dark (ADR 0054); only those on the screen (order 32: a light is drawn wherever it is).
  for (const x of BULBS) if (x + 2 > view.camX && x < view.camX + view.w) light(x, BULB_Y, 2, 2, "window", BULB);
}

/** The back of the stage: the backdrop curtain in folds, the roof, the towers, the truss, the lights, the ball. */
function stageBack(v: View) {
  // The backdrop: velvet in folds from the truss to the deck (order 59).
  drawProp(cloth("encore backdrop", X1 - X0, ground - ROOF - 7), X0, ROOF + 7, X1 - X0);
  sequins();
  neon(v);
  marquee();
  roof();
  roofTruss(X0 - 8, X1 + 8, ROOF);
  for (const x of [X0 - 8, X1]) tower(x, ROOF, ground);
  lights(v);
  ball(v);
  for (const c of STACKS) stack(c);
}

/** In front: the stage's front edge (its skirt over the pontoon) and the right wing's curtain, which he goes out behind. */
function stageFront() {
  // Order 59: the wing's velvet in its folds, as the backdrop's (it was a flat black with dashes).
  drawProp(cloth("encore wing", 2 * TILE - 8, ground - ROOF - 7), X1 + 8, ROOF + 7, 2 * TILE - 8);
  crowd();
  HOUSE.draw?.();
  if (fallOf(ENCORE, show.phase)) onHeads();
}

/**
 * The crowd (order 59: there was none, and his leaving line thanks one): Oslo come out on a summer evening, seen from behind on the
 * bank in front of the water mirror, heads and shoulders under the stage's front edge. Woolly hats with a bobble, hoods, bare heads,
 * a child on her father's shoulders; anoraks and wool in the calm side's colours. Nobody dances: they stand still (nothing of it
 * moves, with motion or without), and never above the deck, so nothing of the play is behind them. A few pieces, copied.
 */
const CROWD_TOP = ground + 1;
/** How far from the two chairs the nearest of them stand, on their left and (the raven stands there at first) on their right. */
const FREE = [34, 46] as const;
/** Which piece of the crowd stands at x: one of its four; or, where the two chairs are (order 157), that one with nobody in the gap, which its number says too. */
const crowdNo = (k: number, x: number) => (HOUSE.at === null || HOUSE.at + FREE[1] < x || HOUSE.at - FREE[0] > x + 128 ? k % 4 : (k % 4) + 4 * (Math.round(HOUSE.at) - FREE[0] - x + 200));
const COATS = ["#2e3a52", "#34503c", "#55565e", "#6e5a44", "#3e5470", "#4a3d4e", "#5e6a52"];
const HAIR = ["#3a2a1e", "#6b5236", "#b59a64", "#8c8880", "#1f1b1a"];
const HATS = ["#7a2e38", "#2f4f6a", "#c9c2b0", "#4c6b44", "#8a6a3a"];
/** A row of the crowd, 128 wide: nine people, each a head (from behind) on shoulders, `top` rows down from the deck's line or more. */
const audience = (k: number) => custom(`encore crowd ${k}`, 128, 30, crowdAt(k));
const crowdAt = (n: number) => (x: number, y: number): string | null => {
    const k = n % 4;
    const from = n < 4 ? 1e9 : Math.floor(n / 4) - 200;
    let out: string | null = null;
    for (let i = 0; i < 9; i++) {
      const cx = 7 + i * 14 + Math.floor(hash(k, i, 1) * 5) - 2;
      const dx = x - cx;
      if (Math.abs(dx) > 6 || (cx > from && cx < from + FREE[0] + FREE[1])) continue;
      // His head's top: 7 to 10 rows under the deck's line; a child on her father's shoulders over one in a row.
      const head = 7 + Math.floor(hash(k, i, 2) * 4);
      const child = i === (k * 4 + 2) % 9;
      const kind = Math.floor(hash(k, i, 3) * 5);
      const coat = COATS[Math.floor(hash(k, i, 4) * COATS.length)];
      const hair = HAIR[Math.floor(hash(k, i, 6) * HAIR.length)];
      const hat = HATS[Math.floor(hash(k, i, 5) * HATS.length)];
      const dy = y - head;
      const sy = head + 7;
      let c: string | null = null;
      if (y >= sy) {
        // Shoulders and back, widening from the neck; lit on the left, in shade on the right.
        const half = Math.min(6, 2 + (y - sy));
        if (Math.abs(dx) <= half) c = dx === -half ? mix(coat, WHITE, 0.14) : dx >= half - 1 ? mix(coat, INK, 0.22) : coat;
      } else if (dy >= 0 && Math.abs(dx) <= (dy === 0 || dy === 6 ? 1 : 2)) {
        // The head from behind: a woolly hat (its band under it), a hood, or hair, lit on its upper left.
        if (kind < 2 && dy < 4) c = dy === 3 ? mix(hat, INK, 0.28) : dx < 0 ? mix(hat, WHITE, 0.14) : hat;
        else if (kind === 2) c = dx < 0 ? mix(coat, WHITE, 0.08) : mix(coat, INK, 0.12);
        else c = dy === 0 || dx === -2 ? mix(hair, WHITE, 0.16) : hair;
      } else if (kind < 2 && dy === -1 && dx === 0) c = mix(hat, WHITE, 0.25);
      if (child && y < head && y >= head - 7 && Math.abs(dx) <= 1) {
        // Her small head in a pale hat, her mittens either side on his hat's brim.
        const cy = y - (head - 7);
        c = cy < 2 ? "#c9c2b0" : cy === 2 ? "#9a8e78" : cy < 6 ? HAIR[2] : coat;
      }
      if (child && y === head + 1 && Math.abs(dx) === 3) c = "#c9c2b0";
      if (c) out = c;
    }
    return out;
};
/**
 * What they stand on (order 60: upright, with the water mirror under them, they read as standing in the water): a low jetty along
 * the near side, the gangway's own weathered planks on piles, its deck under their feet, its front edge in shadow, a pile every two
 * tiles going down into the water with the water's line round it, the piles fainter under it. Drawn only, under the deck's line: no
 * box, nothing he meets. Kept and copied, as the crowd is.
 */
const JETTY_H = 16;
const PLANK = [PALETTE.woodDark, mix(PALETTE.wood, PALETTE.woodDark, 0.45), PALETTE.wood, mix(PALETTE.wood, WHITE, 0.25)];
const jetty = (k: number) =>
  custom(`encore jetty ${k}`, 128, JETTY_H, (x, y) => {
    // The deck: its lit top row, its planks' ends every eight to twelve pixels, a nail now and then.
    if (y === 0) return PLANK[3];
    if (y < 3) {
      const seam = (x + Math.floor(hash(k, Math.floor(x / 10), 7) * 4)) % 10 === 0;
      return seam ? PLANK[0] : y === 1 && hash(k, x, 8) < 0.06 ? mix(PLANK[1], METAL.rail, 0.5) : PLANK[y === 1 ? 2 : 1];
    }
    // The front edge, a beam in shadow, and its shadow on the water under it.
    if (y < 5) return y === 3 ? PLANK[1] : PLANK[0];
    // A pile every 32 pixels, two wide, lit on the left; the water's line round it; under it, the pile into the water's own colour.
    const px = (x + k * 11) % 32;
    if (px > 1) return y === 6 && (px === 2 || px === 31) ? mix(MIRROR, WHITE, 0.35) : null;
    const wet = y > 6 ? Math.min(0.75, (y - 6) / 12) : 0;
    return mix(px === 0 ? PLANK[2] : PLANK[0], MIRROR, wet);
  });
function crowd() {
  const x0 = X0 - 3 * TILE;
  for (let x = x0, k = 0; x < X1 + 8; x += 128, k++)
    if (seen(x, x + 128)) {
      drawProp(jetty(k % 2), x, CROWD_TOP + 30, 128);
      drawProp(audience(crowdNo(k, x)), x, CROWD_TOP, 128);
    }
}

// --- The park --------------------------------------------------------------------------------------------------------------

function park() {
  // The old town's cast-iron lamp by the path (ADR 0051: of its place).
  lamp("old", 6 * TILE + 2, ground, 26);
  // The gangway's rope rail on its posts: the props kit's (order 59: it was three bars and a line).
  railing("rope", 11 * TILE + 2, 14 * TILE, ground - 9, 9, 22);
}

// --- The tiles -------------------------------------------------------------------------------------------------------------

function tileArt(t: string, c: number, r: number, x: number, y: number, map: TileMap): boolean {
  if (t === "D") textured(STAGE_DECK, c, r, x, y, map, null);
  else if (t === "G") textured(GANGWAY, c, r, x, y, map, null);
  else if (t === "=") stackTop(x, y);
  else return false;
  return true;
}

// --- On an upright phone (order 46) ------------------------------------------------------------------------------------------
// The stage, its figures and its lights are as ADR 0052 has them; on a screen taller than wide the sky over the park and what lies
// under the path and in the water mirror are filled, as order 45 filled the levels' (`alive/upright.ts`).

/** The evening's tall sky over the park: high streaks lit from below, small clouds far off over the fjord, the air thick toward the horizon, a few gulls. */
const UPRIGHT_SKY = { streaks: 3, far: 3, birds: "few", haze: 100, near: 3, seed: 9, bands: 5, plane: true, cirrus: 2, low: 2, horizon: ROWS * TILE - 4 * TILE - 34 } as const;
/** What lies under the park's path: a stone now and then, the lime trees' roots (not in the water). */
const STONES = inTheGround({ stone: mix("#8e8a84", PALETTE.earth, 0.3), root: mix(PALETTE.woodDark, INK, 0.25), every: 64 });
/** Under the path, the earth to dark wet earth; under the water mirror, its water to its deep with its depth strips. */
const UNDER = {
  letters: "#~",
  from: 3,
  over: 120,
  dark: "#14131c",
  most: 0.85,
  deep: { "#": [mix(PALETTE.earth, INK, 0.38)], "~": DEEP_WATER },
  things: (c: number, d: number, x: number, y: number) => void (c < 11 && STONES(c, d, x, y))
};
/** The water mirror's colour under its surface (the tiles' deep water), which the stage's mirror image is laid faintly into; what is dark mirrors as the water's own dark. */
const [MIRROR, MIRROR_DARK] = DEEP_WATER;
/** The water line: the top of the water under the deck. */
const MIRROR_AT = ground + TILE;
/**
 * The water mirror under the stage, what it mirrors (order 46): the stage upside down from the water line, its deck, the dark
 * curtain, the truss towers and the roof, laid faintly into the water and fainter the deeper, broken by the water's ripples. Still:
 * the stage's lights, the neon and Loki are not in it.
 */
const mirroring = () => custom("encore mirror", X1 - X0 + 16, 140, (x, y) => {
  // The water's ripples: a row in six broken, and the rows either side of it shifted a pixel.
  if (y % 6 === 0 && (x * 7 + y) % 5 < 3) return null;
  const sx = X0 - 8 + x + (y % 6 === 1 ? 1 : y % 6 === 5 ? -1 : 0);
  // The row of the stage it mirrors: the water line lies under the deck (`MIRROR_AT`), and this piece begins two rows under it.
  const from = 2 * MIRROR_AT - 1 - (MIRROR_AT + 2 + y);
  const k = 0.62 * (1 - y / 200);
  let c: string | null = null;
  if (from >= ground) c = MIRROR_DARK;
  else if ((sx >= X0 - 8 && sx < X0) || (sx >= X1 && sx < X1 + 8)) {
    // A truss tower: its chords and the zigzag between, as the tower is drawn.
    const tx = sx < X0 ? sx - (X0 - 8) : sx - X1;
    const z = (from - ROOF) % 8;
    if (from >= ROOF) c = tx === 0 || tx === 7 || tx === (z < 4 ? 1 + z : 8 - z) ? METAL.rail : null;
    else if (from >= ROOF - 10) c = MIRROR_DARK;
  } else if (sx < X0 - 8 || sx >= X1 + 8) c = null;
  else if (from >= ROOF + 7) c = (sx >> 2) % 2 ? MIRROR_DARK : mix(MIRROR_DARK, WHITE, 0.05);
  else if (from >= ROOF) c = from === ROOF || from === ROOF + 6 ? METAL.rail : null;
  else if (from >= ROOF - 10) c = from === ROOF - 10 ? mix(MIRROR_DARK, WHITE, 0.15) : MIRROR_DARK;
  return c && mix(MIRROR, c, k);
});
/** On an upright screen only: the mirror image under the stage, before the water's dark goes over it. */
function mirrored() {
  if (seen(X0 - 8, X1 + 8)) drawProp(mirroring(), X0 - 8, MIRROR_AT + 2, X1 - X0 + 16);
}


/** The stage's words his own (order 47): the encore's line of `bossWords` by its key in the story's block (he says `leaving` as the boss's `beaten`). */
export const SAID: Record<string, keyof typeof ENCORE_FACES> = { wake: "wake", piece1: "piece1", piece2: "piece2", piece3: "piece3", beaten: "leaving", shout1: "shout1", shout2: "shout2", shout3: "shout3", shout4: "shout4" };
/** How high over the stage's floor the play he must see reaches: Loki with his club raised and the stars over his pose, him on a speaker. */
export const PLAY_TALL = 80;

/**
 * Loki's talk panel (order 47, ADR 0057): his portrait and the hero's beside his words, as `game/story.ts` tags each line; a line he
 * says (it came up when said, goes when its time is up) or one the music has him shout (it came up when the music first said so).
 */
/** His tune, which also says when a shouted line came in. */
const MUSIC = encoreMusic();

/** His box on the screen (CSS pixels), from his middle as the page hands the art its view: as the page keeps words off him (order 60). */
const himOnScreen = (m: { x: number; y: number }) => ({ x: sx(m.x - PLAYER.w / 2 - 2), y: sy(m.y - PLAYER.h / 2 - 4), w: (PLAYER.w + 4) * unit(), h: (PLAYER.h + 4) * unit() });

function lokiTalk(): Talk {
  // The line the panel shows and the step it came up; the place it found, kept while the line is up, it still fits and the screen's
  // own room is the same (the bar, the pad's controls: they come up a frame after a level starts on a touch screen), and whether it has
  // moved once for him already (order 65).
  const kept = { key: "", since: 0, spot: -1, moved: false, exact: false, room: "" };
  return (line, shout, sung, room, boss, steps) => {
    const s = boss as Loki | null;
    // A shout came in when the music brought it in (a stepped picture sees it first well after that), else when the panel first saw it.
    const woke = MUSIC.woke?.() ?? null;
    const sungFrom = () => (kept.key === shout ? kept.since : woke !== null && s ? Math.min(steps, shoutFrom(steps, woke, s.since)) : steps);
    const said = line?.key && ENCORE_FACES[SAID[line.key]] ? { key: line.key, lines: line.lines, since: line.since ?? steps, left: line.until - steps } : shout && sung && ENCORE_FACES[SAID[shout]] ? { key: shout, lines: sung, since: sungFrom(), left: null } : null;
    if (!said || !s) return (kept.key = ""), null;
    const here = `${room.bar} ${room.pad.map((r) => `${r.x},${r.y}`).join(" ")}`;
    if (said.key !== kept.key || here !== kept.room) Object.assign(kept, { key: said.key, spot: -1, moved: false, exact: false, room: here });
    kept.since = said.since;
    // Clear of him (order 65): where he is this frame, from the view the page handed the art (`back`) before it asks for the panel.
    const l = placePanel(screenNow(room.bar, room.pad, s.def.floor, PLAY_TALL), said.lines, measured, show.him ? himOnScreen(show.him) : null, kept);
    if (!l) return null;
    const faces = ENCORE_FACES[SAID[said.key]]!;
    // His portrait as he is now: the wig gone with the first hit, the shades with the second, plain after the third.
    const stage = Math.min(3, s.hits);
    return () => drawPanel(l, faces, stage, steps - said.since, said.left);
  };
}

/** Its own sky (order 82, `docs/games/COLOUR.md`): a loud glam evening: deep purple over magenta and pink, a big low sun, pink streaks. */
const LOOKS: LevelDef["looks"] = { evening: { top: "#2a1b4c", band: ["#9a3480", 0.6], low: "#ef7a92", sun: { x: 0.5, up: 22, colour: "#ffa27a" }, clouds: { kind: "streaks", n: 3, lit: "#f590b4", shade: "#5c2c6c", seed: 12 } } };

// --- The light (order 126, ADR 0104) ----------------------------------------------------------------------------------------------------
// The last of the evening and the first of the show. The sun is low behind the towers and has gone from the ground. On the stage the
// beams have haze in them, sweep as slowly as they did, and land: an oval on the deck, a rim on the heads of the first rows, their colour
// down in the water between. The footlights model the curtain's folds from under. When he stands there plain they are all one warm white.
const SUNSET = "#ffd9c0";
const BLUSH = "#ffd0e8";
const LILAC = "#d8c8ff";
const PLAIN = "#fff4dc";
const VIOLET = "#1a0a28";
const BEAM = { half: 56, h: ground - ROOF - 13 };
/** What each can's light is where it lands: the show's colours seen on wood and wool, or one warm white. */
const LANDS = [BLUSH, LILAC, BLUSH, BLUSH, LILAC, BLUSH];

/** A beam from its lens down to the deck, leaning `swing` to its side at its foot: soft sides, a bright heart, haze that lies in it. */
const beamSheet = (key: string, swing: number, steps: readonly string[], narrow = 1) =>
  sheet(`beam ${key} ${swing}`, BEAM.half * 2 + 1, BEAM.h, steps, (x, y) => {
    const l = y / BEAM.h;
    const wide = (2 + 14 * l) * narrow;
    const u = Math.abs(x - BEAM.half - swing * l) / wide;
    if (u >= 1) return 0;
    const haze = 0.72 + 0.5 * wave(y / 13 + x / 19, 6) * (0.5 + wave(x / 6 - y / 31, 8));
    return Math.min(steps.length, Math.ceil(Math.min(1, (1 - u) * 1.7) * (1.05 - 0.55 * l) * haze * steps.length - 0.25));
  });
/** The cans' beams now: the lens's x, how far each leans at its foot (in steps of two), and its colour where it lands. */
function beams(draw: (x: number, swing: number, colour: string, k: number) => void) {
  if (waiting()) return;
  const p = plainness();
  CANS.forEach((c, k) => {
    if (!canOn(k)) return;
    const swing = p > 0 || view.reduced ? 0 : Math.round((Math.sin(show.t * 0.012 + k * 1.3) * 34) / 2) * 2;
    draw(c * TILE + 4, swing, p > 0.5 ? PLAIN : LANDS[k], k);
  });
}
/** The folds from under: each crest lit from the deck up, the troughs and the top in the dark. */
const footlit = () =>
  sheet("footlit", X1 - X0, ground - ROOF - 7, [rgba(VIOLET, 0.24), rgba(VIOLET, 0.42), ...stepsOf(SUNSET, 5, 0.32, 0.05)], (x, y) => {
    const up = ground - ROOF - 7 - y;
    const t = FOLD[x % 10];
    // The neon and the bulbs along the stage's mouth are lights: none of the dark lies on them.
    if (y < 12 + 3 * wave(x / 4, 2)) return 0;
    const reach = 58 + 26 * wave(x / 10, 5);
    const k = (1 - up / reach) * (t === 3 ? 1.15 : t === 2 ? 0.72 : 0.3);
    if (t > 0 && k > 0.04) return 2 + Math.min(5, Math.ceil(k * 5));
    return t === 0 ? (up > 46 ? 2 : 1) : up > 78 ? (t === 1 ? 2 : 1) : t === 1 ? 1 : 0;
  });
/** The rim of light on the crowd's heads and shoulders, over each row's own pixels that nothing stands over. */
const headRim = (k: number, colour: string) => whole(sheet(`head rim ${k} ${colour}`, 128, 30, [rgba(colour, 0.7), rgba(colour, 0.34)], (x, y) => rimAt(k)[y * 128 + x]));
/** Where it lies on a stretch of the crowd: the same for every colour, so looked for once. */
const rimAt = byColumn((k) => {
  const at = crowdAt(k);
  return Uint8Array.from({ length: 128 * 30 }, (_, i) => {
    const [x, y] = [i % 128, Math.floor(i / 128)];
    return at(x, y) === null ? 0 : y === 0 || at(x, y - 1) === null ? 1 : y === 1 || at(x, y - 2) === null ? 2 : 0;
  });
});
function onHeads() {
  const g = ctx();
  const x0 = X0 - 3 * TILE;
  // From x `a` to `b` in the world, `strong` of it.
  const rim = (a: number, b: number, colour: string, strong: number) => {
    for (let x = x0, k = 0; x < X1 + 8; x += 128, k++) {
      const [l, r] = [Math.max(a, x, view.camX), Math.min(b, x + 128, view.camX + view.w)];
      if (r <= l) continue;
      g.globalAlpha = strong;
      g.drawImage(headRim(crowdNo(k, x), colour), l - x, 0, r - l, 30, l - view.camX, CROWD_TOP - view.camY, r - l, 30);
    }
    g.globalAlpha = 1;
  };
  rim(X0 - 8, X1 + 8, SUNSET, 0.34);
  beams((x, swing, colour) => {
    const c = x + swing * 1.12;
    rim(c - 26, c + 26, colour, 0.5);
    rim(c - 13, c + 13, colour, 0.9);
  });
}

const FALLS: LevelDef["falls"] = {
  evening: {
    edges: {
      far: { side: 1, top: true, lit: rgba(SUNSET, 0.62), soft: [rgba(SUNSET, 0.2), 3], shade: [[rgba(VIOLET, 0.24), 7], [rgba(VIOLET, 0.2), 4]] },
      mid: { side: 1, top: true, lit: rgba(SUNSET, 0.62), soft: [rgba(SUNSET, 0.2), 2], shade: [[rgba(VIOLET, 0.28), 7], [rgba(VIOLET, 0.24), 3]] },
      between: { side: 1, top: true, lit: rgba(SUNSET, 0.55), shade: [[rgba(VIOLET, 0.34), 3]] }
    },
    him: {
      colour: "#ffd9b0",
      shade: VIOLET,
      side: 1,
      at(_l, x) {
        if (x < X0 - 6) return 0.6;
        let k = 0.25;
        beams((bx, swing) => (k = Math.max(k, 1 - Math.abs(bx + swing - x) / 26)));
        return k;
      }
    },
    most: {
      air: [[SUNSET, 0.42], [VIOLET, 0.3]],
      wall: [[SUNSET, 0.42], [BLUSH, 0.3], [LILAC, 0.3], [PLAIN, 0.34], [VIOLET, 0.42]],
      ground: [[SUNSET, 0.6], [BLUSH, 0.6], [LILAC, 0.5], [PLAIN, 0.6], [VIOLET, 0.55]]
    },
    air(l) {
      // The sun has gone down behind the towers: its light still low in the air between them, and the park's foot in shade.
      if (!l.keep?.has(0.2)) lay(l.stage.depth(0.2), wash("encore low", SUNSET, 0.42, 0.5, 96, 8), 0, farRow(ground, 0.2) - 92);
      if (!l.keep?.has(0.4)) lay(l.stage.depth(0.4), wash("encore shade", VIOLET, 0.3, 0.5, 40, 4), 0, farRow(ground, 0.4) - 38);
    },
    wall(l, g) {
      if (view.camX < X0) cast(l, g, { colour: VIOLET, a: 0.5, gone: 0.55, deep: 26, long: 0.5, lean: -1.2 });
      if (!seen(X0 - 60, X1 + 60)) return;
      lay(g, footlit(), X0 - view.camX, ROOF + 7 - view.camY);
      beams((x, swing, colour) => {
        if (!seen(x - 60, x + 60)) return;
        lay(g, beamSheet(`heart ${colour}`, swing, stepsOf(colour, 5, 0.3, 0.04), 0.62), x - BEAM.half - view.camX, ROOF + 13 - view.camY);
        lay(g, glow(`lens ${colour}`, 9, stepsOf(colour, 4, 0.3, 0.06), 1, 0.1), x - 9 + 0.5 - view.camX, ROOF + 12 - 9 - view.camY);
        if (l.lively) flakes(g, l.t * 0.3, x & 63, x - 50 - view.camX, ROOF + 13 - view.camY, 100, BEAM.h, 12, colour, (dx, dy) => (Math.abs(dx - 50 - (swing * dy) / BEAM.h) < 2 + (12 * dy) / BEAM.h ? 0.3 : 0));
      });
    },
    ground(l, g) {
      const seenNow = tops(l.map);
      const park = seenNow.filter((s) => s.x0 < X0 - 2 * TILE);
      foot(g, "park", park, VIOLET, [[6, 0.14], [18, 0.24], [38, 0.34], [70, 0.44]]);
      cover(g, moonlit("evening park", [SUNSET, 0.58], BLUSH, VIOLET, 0.2), park, rgba(VIOLET, 0.5));
      // The trees', the lamp's and the bench's long shade over the turf; the stage has its own light.
      const edge = X0 - 2 * TILE - view.camX;
      if (edge > 0) {
        g.save();
        g.beginPath();
        g.rect(0, 0, Math.min(edge, view.w), view.h);
        g.clip();
        thrown(g);
        g.restore();
        for (const w of windows) if (w.kind === "lamp") poolOn(g, park, poolOf("park lamp", 26, 10, stepsOf(SUNSET, 5, 0.5, 0.08)), w.x + w.w / 2, ground - 5);
      }
      if (!seen(X0 - 60, X1 + 60)) return;
      const deck = seenNow.filter((s) => s.x1 > X0 && s.y === ground);
      beams((x, swing, colour) => poolOn(g, deck, poolOf(`beam ${colour}`, 21, 9, stepsOf(colour, 5, 0.6, 0.1)), x + swing, ground - 4));
      const w = waters(l.map);
      if (!w.length) return;
      const rows = l.tall ? 78 : 44;
      onlyWater(g, w, rows, (y) => {
        beams((x, swing, colour) => road(g, l.t, x + Math.round((swing * 1.3) / 8) * 8 - view.camX, y + 1, y + rows, [5, 12], [0.14, 0.24, 0.36, 0.46].map((a) => rgba(colour, a)), 9, 2));
      });
    }
  }
};

export const ENCORE: LevelDef = {
  id: "encore",
  rune: -1,
  name: "Middelalderparken",
  landmark: { nb: "Ekstranummer", en: "The encore" },
  place: { nb: "Gamlebyen", en: "Gamlebyen" },
  sky: "evening",
  looks: LOOKS,
  falls: FALLS,
  bed: "lake",
  places: [{ kind: "crowd", x: 460, y: 192 }],
  map: b.rows_(),
  legend: { solid: "#GD", oneWay: "=", water: "~" },
  ramps: [],
  carriers: [],
  timed: [],
  cannons: [],
  signs: [],
  doors: [{ id: "tbane", tile: "t", sign: "T-banen", href: "#kart" }],
  boss: lokiBoss(LOKI_DEF),
  // Order 157 (ADR 0156): the two chairs in the front row, for whoever the story has come so far with.
  last: { chairs: [314, 340], floor: CROWD_TOP + 31, perch: 363, house: HOUSE },
  // Order 99: his burst when a stomp lands, in his glam's hot pink.
  bossFlash: ENEMY.hotPink,
  // Order 83 (ADR 0065): the stage framed while Loki is on (his entrance is his band's and his own line, never held: no plate).
  arena: { x0: LOKI_DEF.x0, x1: LOKI_DEF.x1, from: LOKI_DEF.wakeAt },
  bossWords: {
    wake: { nb: WORDS.nb.wake, en: WORDS.en.wake },
    piece1: { nb: WORDS.nb.piece1, en: WORDS.en.piece1 },
    piece2: { nb: WORDS.nb.piece2, en: WORDS.en.piece2 },
    piece3: { nb: WORDS.nb.piece3, en: WORDS.en.piece3 },
    beaten: { nb: WORDS.nb.leaving, en: WORDS.en.leaving },
    miss: { nb: WORDS.nb.miss, en: WORDS.en.miss },
    missClub: { nb: WORDS.nb.missClub, en: WORDS.en.missClub },
    missCharge: { nb: WORDS.nb.missCharge, en: WORDS.en.missCharge },
    missBite: { nb: WORDS.nb.missBite, en: WORDS.en.missBite },
    // Shouted while he struts, in time with the music (order 34): the page shows the one `music` says is up.
    shout1: { nb: WORDS.nb.shout1, en: WORDS.en.shout1 },
    shout2: { nb: WORDS.nb.shout2, en: WORDS.en.shout2 },
    shout3: { nb: WORDS.nb.shout3, en: WORDS.en.shout3 },
    shout4: { nb: WORDS.nb.shout4, en: WORDS.en.shout4 }
  },
  // His lines in his own voice, with his face and the hero's beside them (order 47, ADR 0057); the hints stay in the bubble.
  talk: lokiTalk(),
  // The lines he says (not the shouts, which his band plays as his tune's), with his talk blips (order 107, ADR 0089).
  spoken: { who: "loki", keys: ["wake", "piece1", "piece2", "piece3", "beaten"] },
  // His tune (order 34, ADR 0055): `game/tune.ts`.
  music: MUSIC,
  // The ending card's line (order 29): no runes to count here.
  cardLine: { nb: () => WORDS.nb.ending, en: () => WORDS.en.ending },
  art: {
    // The mid-ground at 0.6 of the camera (order 81, `alive/midground.ts`): the festival's tents and the park's trees.
    midground: { kinds: ["tent", "tree", "tent", "tree"], seed: 66 },
    // The near band along the foot of the view (order 81, `alive/band.ts`): the festival's crowd barriers, the park's grass and stones.
    band: { kinds: ["barrier", "grass", "rock", "barrier"], seed: 36 },
    // The layer between at 0.8 of the camera, a few nearer at 0.9 (order 103, `alive/between.ts`): the festival's light towers and flags, the park's trees, a lamp.
    between: { kinds: ["truss", "flag", "trunk", "lamp", "truss"], seed: 87, near: { kinds: ["flag", "trunk"] } },
    // Order 86 (`alive/air.ts`): the stage's smoke drifting over the water, dust in its lights (the glitter is its near air already).
    air: { far: ["mist"], back: "dust", seed: 37, wind: 0.1 },
    far: (v) => far(v),
    mid: () => mid(),
    near: () => near(),
    back(v) {
      show.loki = v.boss as Loki | null;
      show.t = v.t;
      show.phase = v.sky.phase;
      show.him = v.him;
      tbaneDoor(v.doors.get("tbane"));
      park();
      stageBack(v);
    },
    front() {
      // After dark the park's lamp lights the path under it (order 32, ADR 0054).
      pool(6 * TILE + 3, ground);
      stageFront();
    },
    edge: ["#f4e6f0", "#1a1020"],
    ground: () => ({ top: mix(PALETTE.grass, "#b8a888", 0.6), dot: PALETTE.grassDark, fill: PALETTE.earth, kind: "gravel" }),
    sky: (v, top) => skyBand(v, { ...UPRIGHT_SKY, looks: LOOKS }, top),
    under: (_v, m) => {
      mirrored();
      underBand(m, UNDER);
    },
    tile: tileArt,
    ledges: { "=": { body: "#19171c", top: "#34303a", edge: "#0e0d10", joint: "#0e0d10" } },
    boss(state, v) {
      const s = state as Loki;
      drawRing(s, v.t);
      drawLoki(s, v.t);
      drawWave(s, v.t);
    }
  }
};

/** For the tests: how long the stage takes to go plain after his third hit, and the lenses' colours. */
export const ENCORE_LOOK = { lenses: LENSES, plainAfter: LOKI_STEPS.reel };
