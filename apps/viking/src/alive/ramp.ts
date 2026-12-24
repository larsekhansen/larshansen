// Ramps that shift hue (order 88, G35, ADR 0070). A material is drawn in a few tones of one colour, darkest first; until order 88 each
// step was that colour mixed toward the game's near-black or toward white, so a ramp stayed within one hue and its shadows went brown
// and its lights went chalky: the materials read flat. The way pixel artists teach it, each step toward the light is warmer as well as
// lighter and each step into shadow cooler as well as darker. Here a step keeps the lightness (CIE L*) it is given and turns its hue
// (CIELAB) toward a warm light (`WARM`, a low sun's yellow) or a cool shade (`COOL`, a blue-violet), `TURN` degrees a step from the
// face; a grey, whose hue is nothing, is given a little colour in that direction. Worked out once a ramp, as the page starts (no cost a
// frame: what is painted with them is painted once and copied, ADR 0036). The front page's colours are untouched: every ramp here is
// the viking game's own, built from the kit's swatches.

type Lab = [number, number, number];

const lin = (v: number) => {
  const s = v / 255;
  return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
};
const gam = (v: number) => 255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055);
const f = (t: number) => (t > 216 / 24389 ? Math.cbrt(t) : (24389 / 27 * t + 16) / 116);
const fi = (t: number) => (t ** 3 > 216 / 24389 ? t ** 3 : (116 * t - 16) / (24389 / 27));

const LABS = new Map<string, Lab>();
/** A colour (#rrggbb) in CIE L*a*b* (D65). Worked out once a colour (order 125: a ramp asks for every role's at each of its steps). */
export function lab(hex: string): Lab {
  let c = LABS.get(hex);
  if (!c) {
    if (LABS.size > 5000) LABS.clear();
    LABS.set(hex, (c = labOf(hex)));
  }
  return c;
}
function labOf(hex: string): Lab {
  const [r, g, b] = [1, 3, 5].map((i) => lin(parseInt(hex.slice(i, i + 2), 16)));
  const X = f((r * 0.4124 + g * 0.3576 + b * 0.1805) / 0.95047);
  const Y = f(r * 0.2126 + g * 0.7152 + b * 0.0722);
  const Z = f((r * 0.0193 + g * 0.1192 + b * 0.9505) / 1.08883);
  return [116 * Y - 16, 500 * (X - Y), 200 * (Y - Z)];
}

/** A colour from CIE L*a*b*, brought inside sRGB by losing chroma (never lightness or hue). */
export function fromLab([L, a, b]: Lab): string {
  for (let k = 1; k >= 0; k -= 0.05) {
    const fy = (L + 16) / 116;
    const X = fi(fy + (a * k) / 500) * 0.95047;
    const Y = fi(fy);
    const Z = fi(fy - (b * k) / 200) * 1.08883;
    const rgb = [3.2406 * X - 1.5372 * Y - 0.4986 * Z, -0.9689 * X + 1.8758 * Y + 0.0415 * Z, 0.0557 * X - 0.204 * Y + 1.057 * Z].map(gam);
    if (rgb.every((v) => v > -0.5 && v < 255.5) || k <= 0) return "#" + rgb.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join("");
  }
  return "#000000";
}

/** Lightness, chroma and hue (degrees, CIELAB) of a colour. */
export function lch(hex: string) {
  const [L, a, b] = lab(hex);
  return { L, C: Math.hypot(a, b), h: ((Math.atan2(b, a) * 180) / Math.PI + 360) % 360 };
}
const fromLch = (L: number, C: number, h: number) => fromLab([L, C * Math.cos((h * Math.PI) / 180), C * Math.sin((h * Math.PI) / 180)]);

/** The hue the light turns a tone toward (a low sun's warm yellow), and the shade's (a cool blue-violet: bluer, a grey's shade would
 * come toward his helmet's blue-grey). */
export const WARM = 80;
export const COOL = 285;
/** A grey's shade turns toward a cool blue-green: toward blue or violet it would come toward his helmet's blue-grey and a boss's violet. */
export const GREY_COOL = 200;
/** Degrees of hue a step turns, at most (the teaching sources: about 15 to 20). */
export const TURN = 16;

/**
 * `h` turned `by` degrees toward the light's hue (`up` true) or the shade's, the short way round, stopping there. So greens light toward
 * yellow and shade toward teal, browns and reds light toward orange and shade toward crimson, blues light toward cyan and shade toward
 * violet; a yellow already at the light's hue stays there as it is lit, and shades toward orange.
 */
function turned(h: number, up: boolean, by: number, warm: number, cool: number) {
  const d = ((((up ? warm : cool) - h) % 360) + 540) % 360 - 180;
  return (h + Math.sign(d) * Math.min(by, Math.abs(d)) + 360) % 360;
}

/**
 * A tone `steps` steps from the face (negative: into shade, positive: toward the light), at lightness `L` (its own unless given). A
 * coloured tone (chroma 10 or more) turns its hue `turnBy` degrees a step (`TURN`) toward the light's pole or the shade's, its chroma
 * scaled by `chroma` a step toward the light (0.96 unless given) and by `shade` a step into shade (0.88: a dark tone of the same chroma
 * is a more saturated colour to the eye). A grey or a muted tone, whose hue says little, is nudged instead: `grey` of chroma a step in the
 * direction of the pole (so a warm grey's shade first loses its warmth and then goes cool).
 */
export function step(hex: string, steps: number, o: { L?: number; turnBy?: number; grey?: number; chroma?: number; shade?: number; warm?: number; cool?: number } = {}) {
  const [L0, a, b] = lab(hex);
  const L = o.L ?? L0;
  if (!steps) return o.L === undefined ? hex : fromLab([L, a, b]);
  const n = Math.abs(steps);
  const up = steps > 0;
  const warm = o.warm ?? WARM;
  const cool = o.cool ?? COOL;
  const C = Math.hypot(a, b);
  if (C < 10) {
    const to = ((up ? warm : o.cool ?? GREY_COOL) * Math.PI) / 180;
    const g = (o.grey ?? 3) * n;
    return fromLab([L, a + g * Math.cos(to), b + g * Math.sin(to)]);
  }
  const h = ((Math.atan2(b, a) * 180) / Math.PI + 360) % 360;
  return fromLch(L, C * (up ? o.chroma ?? 0.96 : o.shade ?? o.chroma ?? 0.88) ** n, turned(h, up, (o.turnBy ?? TURN) * n, warm, cool));
}

/**
 * A ramp re-toned (darkest first): each tone keeps its lightness, and its hue turns by its place from the face (`face`, its index)
 * toward the cool below it and the warm above it. The face is as it was, so a material keeps its colour where it is seen most.
 */
export function shifted(ramp: readonly string[], face: number, o: Parameters<typeof step>[2] = {}): string[] {
  return ramp.map((c, i) => step(c, i - face, o));
}

/** A tone lighter by `dL` of L* and a step warmer (the light). */
export const warmer = (hex: string, dL: number, o: Parameters<typeof step>[2] = {}) => step(hex, 1, { ...o, L: lch(hex).L + dL });
/** A tone darker by `dL` of L* and a step cooler (the shade). */
export const cooler = (hex: string, dL: number, o: Parameters<typeof step>[2] = {}) => step(hex, -1, { ...o, L: lch(hex).L - dL });

/**
 * A ramp of `below + 1 + above` tones round a face colour, darkest first: `below` steps into shade and `above` toward the light, each
 * `dL` of lightness and a step of hue.
 */
export function rampOf(face: string, below: number, above: number, dL = 9, o: Parameters<typeof step>[2] = {}): string[] {
  const L = lch(face).L;
  const out: string[] = [];
  for (let i = -below; i <= above; i++) out.push(i ? step(face, i, { ...o, L: L + i * dL }) : face);
  return out;
}

/** The CIEDE2000 difference between two colours in CIE L*a*b* (as `render/fields.ts` measures it for the tests). */
export function de2000([L1, a1, b1]: Lab, [L2, a2, b2]: Lab): number {
  const rad = Math.PI / 180;
  const Cm = (Math.hypot(a1, b1) + Math.hypot(a2, b2)) / 2;
  const G = 0.5 * (1 - Math.sqrt(Cm ** 7 / (Cm ** 7 + 25 ** 7)));
  const a1p = (1 + G) * a1;
  const a2p = (1 + G) * a2;
  const C1p = Math.hypot(a1p, b1);
  const C2p = Math.hypot(a2p, b2);
  const h = (x: number, y: number) => (x === 0 && y === 0 ? 0 : (Math.atan2(y, x) / rad + 360) % 360);
  const h1p = h(a1p, b1);
  const h2p = h(a2p, b2);
  let dhp = 0;
  if (C1p * C2p !== 0) {
    dhp = h2p - h1p;
    if (dhp > 180) dhp -= 360;
    else if (dhp < -180) dhp += 360;
  }
  const dHp = 2 * Math.sqrt(C1p * C2p) * Math.sin((dhp / 2) * rad);
  const Lmp = (L1 + L2) / 2;
  const Cmp = (C1p + C2p) / 2;
  let hmp = h1p + h2p;
  if (C1p * C2p !== 0) hmp = Math.abs(h1p - h2p) > 180 ? (h1p + h2p < 360 ? (h1p + h2p + 360) / 2 : (h1p + h2p - 360) / 2) : (h1p + h2p) / 2;
  const T = 1 - 0.17 * Math.cos((hmp - 30) * rad) + 0.24 * Math.cos(2 * hmp * rad) + 0.32 * Math.cos((3 * hmp + 6) * rad) - 0.2 * Math.cos((4 * hmp - 63) * rad);
  const dTheta = 30 * Math.exp(-(((hmp - 275) / 25) ** 2));
  const Rc = 2 * Math.sqrt(Cmp ** 7 / (Cmp ** 7 + 25 ** 7));
  const Sl = 1 + (0.015 * (Lmp - 50) ** 2) / Math.sqrt(20 + (Lmp - 50) ** 2);
  const Sc = 1 + 0.045 * Cmp;
  const Sh = 1 + 0.015 * Cmp * T;
  const Rt = -Math.sin(2 * dTheta * rad) * Rc;
  const dCp = C2p - C1p;
  return Math.sqrt(((L2 - L1) / Sl) ** 2 + (dCp / Sc) ** 2 + (dHp / Sh) ** 2 + Rt * (dCp / Sc) * (dHp / Sh));
}

/** At most the difference between two colours, by their lightness alone, for a tenth of its price (what is left of it is never less than nothing). */
function atLeast([L1]: Lab, [L2]: Lab) {
  const m = ((L1 + L2) / 2 - 50) ** 2;
  return Math.abs(L2 - L1) / (1 + (0.015 * m) / Math.sqrt(20 + m)) - 1e-6;
}
/** The nearest of `at` to a colour. */
function least(c: Lab, at: readonly Lab[]) {
  let d = Infinity;
  for (const x of at) if (atLeast(c, x) < d) d = Math.min(d, de2000(c, x));
  return d;
}
/** Whether none of `at` is nearer to a colour than `floor`: `least(c, at) >= floor`, done at the first that is. */
function clear(c: Lab, at: readonly Lab[], floor: number) {
  for (const x of at) if (atLeast(c, x) < floor && de2000(c, x) < floor) return false;
  return true;
}

/**
 * A shifted tone kept from what he plays with: `now` (a tone of `was`, shifted) drawn back toward `was`, as little as it must be, until
 * it is no nearer any of `roles` (each a list of colours, with the distance at which it is far enough whatever it comes to) than `was`
 * stood. So a ramp shifts hue as far as the roles' colours let it, and no farther (order 88: the colour tests are not loosened).
 */
export function kept(was: string, now: string, roles: readonly { colours: readonly string[]; far: number; least?: number }[]): string {
  if (was === now) return now;
  const A = lab(was);
  const B = lab(now);
  const labs = roles.map((r) => ({ far: r.far, least: r.least ?? 0, at: r.colours.map(lab) }));
  // No nearer than it stood (a hair's margin past the far distance, for rounding), and a new colour never nearer than `least`.
  const floor = labs.map((r) => Math.max(Math.min(least(A, r.at), r.far + 0.2), r.least));
  const ok = (c: Lab) => labs.every((r, i) => clear(c, r.at, floor[i]));
  for (let k = 1; k > 0.05; k -= 0.1) {
    const C: Lab = [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k, A[2] + (B[2] - A[2]) * k];
    if (ok(C)) return k === 1 ? now : fromLab(C);
  }
  return was;
}

/**
 * A value step for a material whose hue cannot turn (order 105, ADR 0087): `to` (a tone lighter or darker than `from`, the tone it steps
 * from) drawn back toward `from`, as little as it must be, until it is no nearer any of `roles` (each a list of colours, with the distance
 * at which it is far enough whatever it comes to) than the nearest of the material's own tones (`own`, `from` among them) stands. So a
 * brick's lit top or a stone's catch of light stays within what the material already paints, which the order-26 ratchet has measured in
 * every level it is drawn in.
 */
export function held(from: string, to: string, own: readonly string[], roles: readonly { colours: readonly string[]; far: number }[]): string {
  const A = lab(from);
  const B = lab(to);
  const labs = roles.map((r) => r.colours.map(lab));
  const mine = [from, ...own].map(lab);
  const floor = labs.map((at, i) => Math.min(...mine.map((m) => least(m, at)), roles[i].far));
  for (let k = 1; k > 0.05; k -= 0.1) {
    const C: Lab = [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k, A[2] + (B[2] - A[2]) * k];
    if (labs.every((at, i) => clear(C, at, floor[i]))) return k === 1 ? to : fromLab(C);
  }
  return from;
}

/** A tone `dL` of L* lighter (or darker) than `hex`, its chroma scaled by `kC` and its hue turned by `dh` degrees. */
export function valued(hex: string, dL: number, kC = 1, dh = 0): string {
  const { L, C, h } = lch(hex);
  return fromLch(L + dL, C * kC, h + dh);
}

/**
 * A ramp re-toned as `shifted` does it, each tone then `kept` from the roles' colours; where a grey's shift toward the shade's pole is
 * held back, the shade is tried toward the other cool hues (blue-green, blue, green) and the light toward the other warm ones (yellow, gold,
 * orange), in that order: the first it can turn most of the way toward is taken, else the one it moves farthest toward. So a warm grey stone, whose blue shade would come toward his helmet, shades
 * toward a blue-green instead; a tone with no room at all stays as it was.
 */
export function guarded(ramp: readonly string[], face: number, roles: Parameters<typeof kept>[2], o: Parameters<typeof step>[2] = {}): string[] {
  return ramp.map((c, i) => {
    const steps = i - face;
    if (!steps) return c;
    const A = lab(c);
    let best = c;
    let moved = 0;
    // A coloured tone turns its own hue the short way to the pole, or less; only a grey, whose hue is nothing, may go another way.
    const grey = Math.hypot(A[1], A[2]) < 10;
    for (const pole of steps < 0 ? (grey ? [COOL, GREY_COOL, 230, 170] : [COOL]) : grey ? [WARM, 100, 60] : [WARM]) {
      const full = step(c, steps, steps < 0 ? { ...o, cool: pole } : { ...o, warm: pole });
      const k = kept(c, full, roles);
      const F = lab(full);
      const B = lab(k);
      const d = Math.hypot(B[1] - A[1], B[2] - A[2]);
      // The first hue it can turn most of the way toward, in that order; else the one it moves farthest toward.
      if (d >= 0.6 * Math.hypot(F[1] - A[1], F[2] - A[2])) return k;
      if (d > moved + 0.5) {
        best = k;
        moved = d;
      }
    }
    return best;
  });
}

/**
 * A colour quietened behind the lane (order 88, G36): its chroma down by `k`, its lightness and hue kept, so a painted wall or a sail
 * right behind him keeps its colour and its hour's light but stands back from the figures' saturation.
 */
export function quiet(hex: string, k = 0.3): string {
  const [L, a, b] = lab(hex);
  return fromLab([L, a * (1 - k), b * (1 - k)]);
}
