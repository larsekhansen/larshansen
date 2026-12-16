import type { Path } from "./carrier";

// (Order 101, ADR 0083.) A path carrier whose legs go at speeds of their own: a train quicker through a tunnel, a tram up a trestle, a
// banner marching on over the water. The kit's carriers ask it through `Path.own`; it is a file of its own so the viking game's first
// script does not carry it (only the levels that use it fetch it).

const legLength = (d: Path, i: number) => Math.hypot(d.points[i + 1].x - d.points[i].x, d.points[i + 1].y - d.points[i].y);

/** A way along for a path, leg `i` (from point `i` to point `i + 1`) at `speeds[i]`, or at the path's own speed where that is not given. */
export function byLegs(speeds: readonly (number | undefined)[]): NonNullable<Path["own"]> {
  const v = (d: Path, i: number) => speeds[i] ?? d.speed;
  return {
    moves(d, to) {
      let n = 0;
      for (let i = 0; i < to; i++) n += legLength(d, i) / v(d, i);
      return n;
    },
    along(d, k) {
      // Leg by leg, standing at each stop on the way.
      const stands = new Map((d.stops ?? []).map((s) => [s.at, s.steps]));
      let left = k;
      let dist = 0;
      for (let i = 0; i < d.points.length - 1; i++) {
        const st = stands.get(i) ?? 0;
        if (left <= st) return dist;
        left -= st;
        const len = legLength(d, i);
        if (left <= len / v(d, i)) return dist + left * v(d, i);
        left -= len / v(d, i);
        dist += len;
      }
      return dist;
    }
  };
}
