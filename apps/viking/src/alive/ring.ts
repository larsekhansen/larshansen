// How far the glamour has come along the quay (order 128): everywhere, but the first time anyone is at Langkaia, when it runs out from Loki
// (`quay.ts`). Asked by whatever draws a thing of Loki's there, or an invader.

export const ring = {
  /** Something is not glammed yet. */
  on: false,
  /** Where it runs out from, in the world, and how far it has come. */
  x: 0,
  y: 0,
  r: 0,
  /** How many of the billboard's tubes are lit: its letters, then the one along its foot. */
  tubes: 9,
  /** With reduced motion there is no ring: how far everything has faded in. */
  fade: 1,
  /** Whether the thing at (x, y) of the world is still itself. */
  calm: (x: number, y: number) => ring.on && Math.hypot(x - ring.x, y - ring.y) > ring.r
};
