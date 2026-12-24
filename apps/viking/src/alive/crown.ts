// A crown of leaves (order 88, G35, ADR 0070). Until order 88 the game's trees were discs: an ellipse in two or three tones split by a
// line, the way a tree is drawn before it is drawn. A pixel artist draws one as clumps of leaves, each lit on its upper left and shaded
// on its lower right, the shade of the clump over it falling on the next one's lit edge; a darker core where the light does not reach;
// a few single leaves catching the light; and an edge that is leaves, not a line. This works out such a crown once, as tones on a grid,
// and the tree that has it paints it in its own ramp into its own piece (drawn once and copied, ADR 0036).

/** A small, fixed generator: the same crown for the same seed. */
function rng(seed: number) {
  let a = (seed * 2654435761) >>> 0 || 1;
  return () => {
    a ^= a << 13;
    a ^= a >>> 17;
    a ^= a << 5;
    return (a >>> 0) / 4294967296;
  };
}

/** The tones: nothing, then darkest first. */
export const NONE = -1;
export const DEEP = 0;
export const SHADE = 1;
export const FACE = 2;
export const LIGHT = 3;
export const SHINE = 4;

/**
 * A crown `w` by `h` (row 0 its top): each cell a tone (`NONE`, or `DEEP` to `SHINE`, an index into a five-tone ramp, darkest first).
 * `clump` scales its clumps (1: about a quarter of the crown's smaller side; a hedge or a park's lime wants smaller, a birch's lighter
 * crown fewer), `open` how ragged its edge is.
 */
export function crown(w: number, h: number, seed: number, o: { clump?: number; open?: number } = {}): Int8Array {
  const r = rng(seed + 1);
  const out = new Int8Array(w * h).fill(NONE);
  const cx = (w - 1) / 2;
  const cy = (h - 1) / 2;
  const rx = w / 2;
  const ry = h / 2;
  const rc = Math.max(2.2, Math.min(w, h) * 0.27 * (o.clump ?? 1));
  // The clumps: a ring round the crown inside its edge, and a few within; drawn from the top down, so each lower one lies over the one
  // above it and its lit edge stands against that one's shade.
  const clumps: { x: number; y: number; r: number }[] = [];
  const ring = Math.max(4, Math.round((Math.PI * (rx + ry)) / (rc * 1.5)));
  for (let i = 0; i < ring; i++) {
    const a = (i / ring) * Math.PI * 2 + r() * 0.5;
    clumps.push({ x: cx + Math.cos(a) * (rx - rc * 0.95), y: cy + Math.sin(a) * (ry - rc * 0.95), r: rc * (0.85 + r() * 0.3) });
  }
  const inner = Math.max(1, Math.round((rx * ry) / (rc * rc * 3)));
  for (let i = 0; i < inner; i++) clumps.push({ x: cx + (r() - 0.5) * rx * 0.8, y: cy + (r() - 0.5) * ry * 0.8, r: rc * (0.9 + r() * 0.3) });
  clumps.sort((a, b) => a.y - b.y);
  // Whose each cell is: the last clump that covers it, each clump marking its own (order 125: every cell asked them all).
  const owns = new Int16Array(w * h).fill(-1);
  clumps.forEach((c, i) => {
    for (let y = Math.max(0, Math.floor(c.y - c.r)); y <= Math.min(h - 1, c.y + c.r + 1); y++)
      for (let x = Math.max(0, Math.floor(c.x - c.r)); x <= Math.min(w - 1, c.x + c.r + 1); x++) if ((x - c.x) ** 2 + (y - c.y) ** 2 <= c.r * c.r) owns[y * w + x] = i;
  });
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      // The crown's whole form, lit from the upper left: lighter up there, darker down on its right, darkest low in its core.
      const gx = (x - cx) / rx;
      const gy = (y - cy) / ry;
      const G = -(gx * 0.5 + gy * 0.85);
      const owner = owns[y * w + x];
      if (owner < 0) {
        // Between the clumps, inside the crown: its core, in shade.
        if (gx * gx + gy * gy < 0.6) out[y * w + x] = G > 0.3 ? SHADE : DEEP;
        continue;
      }
      const c = clumps[owner];
      const lx = (x - c.x) / c.r;
      const ly = (y - c.y) / c.r;
      const l = -(lx * 0.55 + ly * 0.83);
      let t = G > 0.4 ? LIGHT : G > -0.2 ? FACE : G > -0.65 ? SHADE : DEEP;
      if (l > 0.42) t++;
      else if (l < -0.45) t--;
      if (lx * lx + ly * ly > 0.7 && l < -0.1) t--;
      out[y * w + x] = Math.max(DEEP, Math.min(LIGHT, t));
    }
  // Its edge: leaves, not a line. Some of its outermost cells go, and a leaf stands out here and there over its top half.
  const at = (x: number, y: number) => (x < 0 || y < 0 || x >= w || y >= h ? NONE : out[y * w + x]);
  const edge: number[] = [];
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) if (at(x, y) !== NONE && (at(x - 1, y) === NONE || at(x + 1, y) === NONE || at(x, y - 1) === NONE || at(x, y + 1) === NONE)) edge.push(y * w + x);
  for (const i of edge) if (r() < (o.open ?? 0.22)) out[i] = NONE;
  for (let y = 0; y < h * 0.6; y++)
    for (let x = 0; x < w; x++)
      if (at(x, y) === NONE && at(x, y + 1) >= FACE && r() < 0.2) out[y * w + x] = at(x, y + 1);
  // A few single leaves catching the light, on lit cells with nothing or something darker over them or to their left.
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++)
      if (at(x, y) === LIGHT && (at(x, y - 1) < LIGHT || at(x - 1, y) < LIGHT) && r() < 0.18) out[y * w + x] = SHINE;
  return out;
}
