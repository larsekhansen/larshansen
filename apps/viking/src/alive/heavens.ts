import type { Phase, Sky } from "@larshansen/pixelkit/oslo";
import { ctx, mix, seeded, view } from "@larshansen/pixelkit/paint";
import { HORIZON } from "@larshansen/pixelkit/sky";
import type { LevelDef, SkyLook } from "../levels/types";
import { custom, drawProp, type Piece } from "./ground";
import { across, cumulus, rainPiece, stratus, toneOf } from "./upright";
import { come, comes } from "./comes";
import { hashed } from "./seeds";
import { CLOUD } from "@larshansen/pixelkit/sky";

// A sky for each place (order 82, the colour script, `docs/games/COLOUR.md`, ADR 0064). Each level whose sky the kit's hour gave it
// alike with its neighbours has its own (`LevelDef.looks`): the same hour in its own colours and weather, drawn here in place of the
// kit's sky (`pixelkit/sky.ts`) on the sky's canvas, on every screen. What it may change: the sky's colours top to horizon and a band
// between, where the sun stands and how warm it is, its clouds (fair-weather puffs, high streaks, a grey deck) and their number, rain
// falling far off. What it may not: the hour. The night's tint, the dark line after dusk and the lights follow from the hour as before;
// the far layers' haze goes toward its horizon (`render/haze.ts`), and the upright sky takes its colours (`alive/upright.ts`). The sun,
// the clouds and the rain are painted once and copied (ADR 0036), so a place's sky draws fewer rectangles than the kit's.

// Order 88 (G35, ADR 0070): where a place keeps no hour of its own (Langkaia, by the clock), the kit's sky is drawn by day, and its
// clouds were flat white discs. They are drawn by day as the places' clouds are: cumulus lit on its top and
// shaded under, in the day's colours (`cumulus`, `toneOf`), at the kit's places and sizes. At evening (the cumulus's warm underside came
// within 10 of an enemy's pink), at twilight and at night, and in a place that keeps an hour of its own (Nordmarka's dusk, Gamle Oslo's
// and the neighbourhood's nights), the kit's own clouds stay. The front page never sets the hook.
let kitClouds = false;
CLOUD.draw = (x, y, s, phase, k) => {
  if (phase !== "day" || kitClouds) return false;
  const w = Math.round(25 * s);
  const p = cumulus(toneOf(phase), w, 300 + k);
  put(p, x - 5 * s, y + 5 * s - p.h, w);
  return true;
};

/** The line map's skies while snow lies (order 127), given with its look (`levels/kartDays.ts`): the hours it leaves out are the kit's. */
export const SNOWY: { map?: LevelDef["looks"] } = {};
/** The painter of a level's own sky in an hour, or nothing, and the kit's is drawn (`beginLayers`). */
export function heaven(def: Pick<LevelDef, "looks" | "sky"> & { id?: string }, phase: Phase, snow = false) {
  kitClouds = !!def.sky && def.sky !== "winterday";
  const look = snow && def.id === "kart" ? SNOWY.map?.[phase] : def.looks?.[phase];
  return look && ((sky: Sky, t: number, horizonY?: number, low?: number) => drawLook(look, sky, t, horizonY, low));
}

/** The glow round a place's sun: its colour lightened, a third seen through (as the kit's sun's is). */
export function sunGlow(colour: string) {
  const c = mix(colour, "#ffffff", 0.2);
  return `rgba(${parseInt(c.slice(1, 3), 16)}, ${parseInt(c.slice(3, 5), 16)}, ${parseInt(c.slice(5, 7), 16)}, 0.35)`;
}

/** The sun with its glow, low or high: a disc `r` across in its colour, a ring of glow round it. */
function sunPiece(colour: string, r: number): Piece {
  const R = r + 4;
  const glow = sunGlow(colour);
  return custom(`look sun ${colour} ${r}`, R * 2 + 1, R * 2 + 1, (x, y) => {
    const d = (x - R) ** 2 + (y - R) ** 2;
    return d <= r * r + r ? colour : d <= R * R ? glow : null;
  });
}

/** A high streak of cloud: two or three rows drawn out, thinner at the ends, lit on top. */
function streakPiece(lit: string, shade: string, k: number): Piece {
  const w = 40 + ((k * 29) % 46);
  return custom(`look streak ${lit} ${shade} ${k}`, w, 3, (x, y) => {
    const r = seeded(hashed(17, k, y));
    const a = 1 + Math.floor(r() * 9) + y * 4;
    const b = w - 2 - Math.floor(r() * 9) - (2 - y) * 3;
    if (x < a || x > b || (x + y * 3 + k) % 11 === 0) return null;
    return y === 0 ? lit : y === 1 ? mix(lit, shade, 0.4) : shade;
  });
}

const put = (p: Piece, x: number, y: number, w: number) => drawProp(p, Math.round(x) + view.camX, Math.round(y) + view.camY, w);

/**
 * A place's sky (`SkyLook`) in place of the kit's: as the kit's does, it reaches its horizon's colour at the screen row `low`, and what
 * stands in it is placed by the horizon's world y `horizonY` and moves with the camera at a sliver of its speed.
 */
export function drawLook(look: SkyLook, sky: Sky, t: number, horizonY = HORIZON, low = view.h) {
  const g = ctx();
  const grad = g.createLinearGradient(0, 0, 0, low);
  grad.addColorStop(0, look.top);
  if (look.band) grad.addColorStop(look.band[1], look.band[0]);
  grad.addColorStop(1, look.low);
  g.fillStyle = grad;
  g.fillRect(0, 0, view.w, view.h);
  const horizon = horizonY - view.camY;
  if (look.sun) {
    const r = sky.phase === "day" ? 6 : 9;
    put(sunPiece(look.sun.colour, r), view.w * look.sun.x - r - 4, Math.max(10, horizon - look.sun.up) - r - 4, (r + 4) * 2 + 1);
  }
  const c = look.clouds;
  if (!c) return;
  const tone = toneOf(sky.phase, look);
  const room = Math.max(20, horizon - 64);
  // As many to the height of sky as on a screen on its side (about 120 rows of room there): the tall sky of a phone held upright
  // holds more, not the same few spread thinner (order 81's fill kept).
  // One more or less as the view goes up and down comes and goes in two thirds of a second (order 138).
  const n = comes(CLOUDS, look, Math.round(c.n * Math.max(1, room / 120)), t, 40);
  for (let k = 0; k < n; k++) {
    g.globalAlpha = Math.min(1, n - k);
    // Hashed first: the kit's generator gives near seeds near first numbers, and every cloud stood in one column.
    const h = Math.sin(c.seed * 12.9898 + k * 78.233) * 43758.5453;
    const r = seeded(1 + Math.floor((h - Math.floor(h)) * 2147483645));
    const x0 = r() * (view.w + 120);
    const y = 12 + r() * room * (c.kind === "deck" ? 0.55 : 1);
    if (c.kind === "puffs") {
      const w = 22 + Math.floor(r() * 22);
      put(cumulus(tone, w, c.seed + k), across(x0, 0.06 * (0.6 + w / 60), t, 0.03 * (w / 44), w), y, w);
    } else if (c.kind === "streaks") {
      const p = streakPiece(c.lit, c.shade, c.seed + k);
      put(p, across(x0, 0.03, t, 0.012, 86), y * 0.7, 86);
    } else {
      const p = stratus(tone, c.seed + k);
      const x = across(x0, 0.04, t, 0.015, 170);
      put(p, x, y, 170);
      if (look.rain) put(rainPiece(look.rain), x + 20 + ((k * 23) % 30), y + 8, 120);
    }
  }
  g.globalAlpha = 1;
}
const CLOUDS = come();
