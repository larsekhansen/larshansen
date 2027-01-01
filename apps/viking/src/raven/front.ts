import { paint } from "@larshansen/pixelkit/frames";
import { R, view } from "@larshansen/pixelkit/paint";
import { ROLES } from "@larshansen/pixelkit/palette";
import { CHAIR, SEAT, drawChair } from "../alive/chair";
import type { Play } from "../game/play";
import type { Loki } from "../game/loki";
import type { Last } from "../levels/types";
import { outlined } from "../render/sprite";
import { PROPPED } from "./brother";
import { CROUCH, FEET, FLY, AIR_MID, LAND, MID, SIT, WIDE, type Sit } from "./frames";

// The front row (order 157, ADR 0158): the two chairs from Ekeberg before the last stage, in a gap that Oslo has left round them. In one his brother has been propped
// up. Ours was there before the viking; he looks at him for a while, and then sits down in the other. That is all he does: he is not looked at, he does not look at
// the stage, and nothing either of them does is of any use in the fight. All of it is drawn; the stage's own drawing asks `Last.house` where they are.

/** How long he stands there and looks, from when he is first in the picture: till the viking is this near, or this long. */
const LOOKS = { near: 74, most: 190, least: 44 } as const;
/** Up on the chair: down on his legs, over, and down. */
const HOP = { crouch: 7, n: 24, land: 17, high: 13 } as const;
/** What he looks at while he sits there: the one beside him, the planks, the water. Never up. */
const SITS: readonly (readonly [steps: number, look: Sit])[] = [[130, "back"], [90, "down"], [170, "dry"], [4, "shut"], [100, "dry"], [120, "backdry"], [90, "sunk"], [110, "down"], [4, "shut"], [60, "level"]];
const ROUND = SITS.reduce((n, [k]) => n + k, 0);
/** Before he sits: at his brother, up at him, his head on one side. */
const STANDS: readonly (readonly [steps: number, look: Sit])[] = [[46, "level"], [30, "up"], [34, "tilt"], [26, "up"], [4, "shut"], [60, "level"]];
const of = (track: readonly (readonly [number, Sit])[], t: number): Sit => {
  let k = t % track.reduce((n, [s]) => n + s, 0);
  for (const [n, look] of track) if ((k -= n) < 0) return look;
  return track[0][1];
};

export function createFront(o: { ruffle(x: number): void }) {
  let d: Last | null = null;
  let play: Play | null = null;
  let t = 0;
  /** The step he was first seen, the one he went up at; -1 before. */
  let seen = -1;
  let hops = -1;
  const rim = {};
  const sitsAt = () => d!.chairs[1] + 2;
  const on = (x: number, r = 24) => !view.w || (x > view.camX - r && x < view.camX + view.w + r);
  const drawn = () => {
    if (!d || !play) return;
    const { chairs: [his, ours], floor, perch } = d;
    if (on(d.house.at!, 50)) spot(Math.round(d.house.at!), floor);
    if (on(his)) {
      chair(his, floor);
      // (No light round him, as round what lives: the lamp's edge along his back, and the chair's.)
      paint(PROPPED, his - CHAIR.w / 2 + 3, floor - SEAT.y - 13, 1, 16);
    }
    if (on(ours)) chair(ours, floor);
    if (!on(ours, 60)) return;
    const k = hops < 0 ? -1 : t - hops;
    const draw = (look: Sit, x: number, y: number, dir: 1 | -1) => outlined(() => paint(SIT[look], x - MID, y - FEET, dir, WIDE), rim, ROLES.calm);
    if (k < 0) return draw(of(STANDS, seen < 0 ? 0 : t - seen), perch, floor, -1);
    if (k >= HOP.n) return draw(of(SITS, (k - HOP.n) % ROUND), sitsAt(), floor - SEAT.y, 1);
    if (k < HOP.crouch) return outlined(() => paint(CROUCH, perch - MID, floor - FEET, -1, WIDE), rim, ROLES.calm);
    const q = (k - HOP.crouch) / (HOP.n - HOP.crouch);
    const x = Math.round(perch + (sitsAt() - perch) * q);
    const y = Math.round(floor - SEAT.y * q - Math.sin(q * Math.PI) * HOP.high);
    if (k >= HOP.land) return outlined(() => paint(LAND, x - MID, y - FEET, -1, WIDE), rim, ROLES.calm);
    outlined(() => paint(FLY[view.reduced ? 1 : Math.floor(k / 3) % 4], x - AIR_MID[0], y - 6 - AIR_MID[1], -1, 2 * AIR_MID[0] + 1), rim, ROLES.calm);
  };
  const house = (to: boolean) => {
    if (!d) return;
    d.house.at = to ? (d.chairs[0] + d.chairs[1]) / 2 : null;
    d.house.draw = to ? drawn : null;
    d.house.quiet = false;
  };
  return {
    visit(p: Play) {
      house(false);
      d = p.def.last ?? null;
      play = p;
      t = 0;
      seen = hops = -1;
      house(true);
    },
    /** They have gone home. */
    leave() {
      house(false);
      d = play = null;
    },
    step(p: Play) {
      if (!d || p !== play) return;
      t++;
      const x = p.body.x + 5;
      if (seen < 0 && on(d.perch, 0)) seen = t;
      const k = t - seen;
      if (seen >= 0 && hops < 0 && k > LOOKS.least && (x > d.chairs[0] - LOOKS.near || k > LOOKS.most || (p.boss!.state as Loki).phase !== "asleep")) (hops = t), o.ruffle(d.perch);
    },
    /** The view goes a little ahead to them as the viking comes over the gangway, till he has sat down or the show is on; and again when Loki asks: it is of one of them. */
    get looked(): number | null {
      if (d?.house.quiet) return d.chairs[play!.body.x < d.house.at! ? 1 : 0];
      return d && play && (hops < 0 || t < hops + HOP.n + 20) && (play.boss!.state as Loki).phase === "asleep" && play.body.x > d.chairs[0] - 190 ? d.perch : null;
    },
    /** Loki has asked what he had to ask: he does nothing more that is a show. */
    quiet(on: boolean) {
      if (d) d.house.quiet = on;
    },
    get state() {
      return { seen, hops, t };
    }
  };
}

/** One of the stage's lamps has been turned round, and stands still: it is on the two of them. (What is black on a dark stage is nothing; before this it is somebody.) */
function spot(x: number, floor: number) {
  for (const [rx, ry, light] of [[40, 21, 0.2], [34, 17, 0.2], [26, 13, 0.18]] as const)
    for (let y = -ry; y < ry; y++) {
      const half = Math.round(rx * Math.sqrt(1 - (y / ry) ** 2));
      const at = floor - 17 + y;
      if (at > floor - 30 && at < floor + 2) R(x - half, at, 2 * half, 1, `rgba(255,214,188,${light})`);
    }
}

/** The chair, and the evening along the top of its back and the front of its seat, as on Ekeberg (`once.ts`). */
function chair(x: number, floor: number) {
  drawChair(x, floor, 1, false);
  const l = x - CHAIR.w / 2;
  R(l + 1, floor - CHAIR.h, 5, 1, LIT);
  R(l + 5, floor - CHAIR.h, 1, 13, LIT);
  R(l + 6, floor - SEAT.y, 14, 1, LIT);
}
const LIT = "#d99a78";
