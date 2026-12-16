import { PLAYER } from "@larshansen/pixelkit/config";
import { carrierAt, carrierShown, pathClock, pathPeriod, rides, stopAt, type CarrierDef, type Path } from "@larshansen/pixelkit/carrier";
import type { Move } from "../../game/bot";
import type { Play } from "../../game/play";

/** A carrier over him, at its riding height, wide enough under him to land on from a jump straight up. */
export const over = (p: Play, d: CarrierDef, y: number) => {
  if (!carrierShown(d, p.t)) return false;
  const at = carrierAt(d, p.t);
  return at.y === y && at.x + 4 <= p.body.x && at.x + d.w - 4 >= p.body.x + PLAYER.w + 12;
};
export const onOne = (p: Play, ds: CarrierDef[], y: number) => ds.some((d) => over(p, d, y));
/** Riding: standing on ground that is not the map's. */
export const riding = (p: Play) => p.body.onGround && !p.map.supports(p.body);
export { rides };

const STILL = { left: false, right: false, jumpHeld: false, jumpPressed: false };

/**
 * Walks on to x as a person with the shield does: whenever `danger` says something is coming (and the
 * way it comes from), stops, turns to face it and holds the shield up, a few steps longer than the
 * danger lasts; then walks on.
 */
export const shieldedWalk = (name: string, x: number, danger: (q: Play) => 1 | -1 | null, hold: number, until?: (q: Play) => boolean): Move => ({
  name,
  keys(q, s) {
    const face = danger(q);
    if (face !== null) {
      s.hold = hold;
      s.face = face;
    }
    if (face !== null || (s.hold as number) > 0) {
      s.hold = Math.max(0, (s.hold as number) - 1);
      return { ...STILL, left: s.face === -1 && q.body.facing !== -1, right: s.face === 1 && q.body.facing !== 1, shield: true };
    }
    const dx = x - (q.body.x + PLAYER.w / 2);
    if (Math.abs(dx) <= 2 && q.body.onGround && Math.abs(q.body.vx) < 0.05) return !until || until(q) ? "done" : STILL;
    const near = Math.abs(dx) < Math.abs(q.body.vx) * 4;
    return { ...STILL, left: !near && dx < 0, right: !near && dx > 0 };
  }
});

/** No key held. */
const NONE = { left: false, right: false, jumpHeld: false, jumpPressed: false };
/** (Order 101.) The step the first of `lines` to leave its stop `stop` after step `after` leaves it. */
function leaves(lines: readonly Path[], stop: number, after: number): number {
  return Math.min(
    ...lines.map((d) => {
      const s = stopAt(d, stop);
      const p = pathPeriod(d);
      return after + 1 + ((((s.from + s.steps - pathClock(d, after + 1)) % p) + p) % p);
    })
  );
}
/**
 * (Order 101.) He waits at stop `stop` of `lines` for the one he got on before a ride was made shorter (the first that, when he comes,
 * still has more than `left` steps before it goes: the old wait's choice), and is ready to get on it once it goes in fewer than `soon`
 * steps (its stand's length: as soon as it stands; less: on it late, so he stands on it less). Never on another one than before, so he
 * comes to all after it in its old phase (ADR 0083).
 */
export const boardLate = (name: string, lines: readonly Path[], stop: number, left: number, soon: number): Move => ({
  name,
  keys(q, s) {
    if (s.goes === undefined) s.goes = leaves(lines, stop, q.t + left);
    return (s.goes as number) - q.t < soon ? "done" : NONE;
  }
});
