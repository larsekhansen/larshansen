import { PLAYS, type Homeward } from "./homeward";
import { type cut, wide } from "./where";

// What moves over the pictures of the way home (order 157, ADR 0156), step by step: the word that goes out over the park and gets small, and the one that comes up
// from below. The words themselves are painted by the worker, once (`SPRITES`); here they are only moved.

/** One that is painted for it, by its place among `SPRITES`; undefined while it is not here. */
export type Piece = (i: number) => CanvasImageSource & { width: number; height: number } | undefined;

const UP = "Hviðuðr!";
export const SPRITES: readonly { text: string; cell: number }[] = [
  { text: "Vindr?", cell: 4 },
  { text: "Vindr?", cell: 2 },
  { text: "Vindr?", cell: 1 },
  ...[...UP].map((text) => ({ text, cell: 6 }))
];
const LETTERS = 3;

const ease = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : 1 - (1 - t) ** 3);
/** Comes up past where it is to be, and sinks back. */
const over = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : 1 + 2.3 * (t - 1) ** 3 + 1.3 * (t - 1) ** 2);
/** How long the word is on its way out. */
export const FLIES = 120;

/** Draws what there is for this step; false, there is nothing (and the canvas is clean). `w` and `h` are the picture's pixels. */
export function live(g: CanvasRenderingContext2D, size: { w: number; h: number }, home: Homeward, piece: Piece, calm: boolean, said?: ReturnType<typeof cut>): boolean {
  const { id, t } = home;
  if (id === "silence") {
    moth(g, size, t, calm);
    if (t <= FLIES + 20) word(g, size, t, piece, calm);
    if (t > FLIES + 60) leaf(g, size, t - FLIES - 60, calm);
    return true;
  }
  if (id === "answer") return moth(g, size, PLAYS.silence.lasts, calm, t), answer(g, size, t, piece, calm), true;
  if (home.blows > 0) {
    if (!said) return leaves(g, size, home.blows, calm);
    // Behind what somebody says: a leaf on a letter makes another word of it.
    g.save();
    g.beginPath();
    g.rect(0, 0, size.w, size.h);
    g.rect(Math.round(said.x - said.rx), Math.round(said.y - said.ry), Math.round(2 * said.rx), Math.round(2 * said.ry));
    g.clip("evenodd");
    leaves(g, size, home.blows, calm);
    g.restore();
    return true;
  }
  return false;
}

/** «Vindr?» goes from him out over the front row, the water and the hill, and gets small, and there is none of it left. */
function word(g: CanvasRenderingContext2D, { w, h }: { w: number; h: number }, t: number, piece: Piece, calm: boolean) {
  const at = wide({ x: 0, y: 0, w, h });
  // (Nothing moves for one who asked for that: it stands there, and there, and there.)
  const k = Math.min(1, (calm ? Math.floor(t / 28) * 28 : t) / FLIES);
  const far = 1 / (1 + k ** 1.7 * 15);
  const [x0, y0] = at.side ? [at.X(-20), at.Y(262)] : [at.X(150), at.Y(606)];
  const [x1, y1] = [at.X(at.out[0]), at.Y(at.out[1])];
  // What goes away from us goes a long way on the picture first, and then hardly at all.
  const q = (1 - far) / (1 - 1 / 16);
  const big = far * 4.2;
  const p = piece(big > 2.6 ? 0 : big > 1.15 ? 1 : 2);
  if (!p) return;
  const cell = big > 2.6 ? 4 : big > 1.15 ? 2 : 1;
  const s = Math.max(0.34, big / cell);
  const [pw, ph] = [Math.max(2, Math.round(p.width * s)), Math.max(1, Math.round(p.height * s))];
  const x = x0 + (x1 - x0) * q + (at.side ? 0 : Math.sin(q * Math.PI) * 14 * at.u);
  const y = y0 + (y1 - y0) * q - Math.sin(q * Math.PI) * 26 * at.u;
  g.globalAlpha = t > FLIES ? Math.max(0, 1 - (t - FLIES) / 18) : 1;
  g.imageSmoothingEnabled = false;
  g.drawImage(p, Math.round(Math.max(1, Math.min(w - pw - 1, x - pw / 2))), Math.round(y - ph / 2), pw, ph);
  g.globalAlpha = 1;
}

/** A moth about the lamp: it is all that goes on, and it has nothing to do with any of them. When somebody answers (`off`, steps since) it is away, up out of the light. */
function moth(g: CanvasRenderingContext2D, { w, h }: { w: number; h: number }, t: number, calm: boolean, off = 0) {
  const at = wide({ x: 0, y: 0, w, h });
  const [lx, ly] = [at.X(at.lamp[0]), at.Y(at.lamp[1] - 236 * at.lamp[2])];
  const u = Math.max(1, Math.round(at.u));
  const r = at.lamp[2] * at.u;
  // (For one who asked for less to move it sits on the glass.)
  const s = calm ? 0 : t + 6 * Math.sin(t * 0.031);
  const near = calm ? 0 : 22 + 9 * Math.sin(s * 0.023) + 4 * Math.sin(s * 0.17);
  const x = lx + (calm ? 7 * r : Math.cos(s * 0.075) * near * r + Math.sin(s * 0.21) * 3 * r) - off * 1.1 * at.u;
  const y = ly + (calm ? 12 * r : Math.sin(s * 0.061 + 0.8) * near * 0.9 * r + Math.sin(s * 0.27) * 3 * r) - off ** 1.4 * 0.5 * at.u;
  if (y < -4 || (calm && off)) return;
  const flat = calm || Math.floor(t / 3) % 2 === 0;
  g.fillStyle = "#f2e2bd";
  g.fillRect(Math.round(x) - (flat ? 2 : 1) * u, Math.round(y), (flat ? 5 : 3) * u, u);
  g.fillRect(Math.round(x) - (flat ? 1 : 2) * u, Math.round(y) - u, u, u);
  g.fillRect(Math.round(x) + (flat ? 1 : 2) * u, Math.round(y) - u, u, u);
  g.fillStyle = "#6a5238";
  g.fillRect(Math.round(x), Math.round(y), u, 2 * u);
}

/** One leaf, straight down: there is no wind to take it. */
function leaf(g: CanvasRenderingContext2D, { w, h }: { w: number; h: number }, t: number, calm: boolean): boolean {
  const at = wide({ x: 0, y: 0, w, h });
  const ground = at.Y(at.seat + 128 * at.chair);
  const from = at.Y(at.truss + 40);
  const fell = calm ? 1 : Math.min(1, t / 210);
  const y = Math.round(from + (ground - from) * fell);
  const x = Math.round(at.X((at.left + at.right) / 2) + (fell < 1 ? Math.sin(t * 0.06) * 3 * at.u : 0));
  const u = Math.max(1, Math.round(at.u * 1.4));
  const turn = fell < 1 ? Math.floor(t / 12) % 4 : 0;
  g.fillStyle = "#8a5a2c";
  for (const [dx, dy, n] of [[[-2, 0, 5], [-1, -1, 3], [3, 0, 2]], [[-1, -1, 3], [-2, 0, 3], [-3, 1, 2]], [[-1, -2, 2], [-1, -1, 2], [0, 0, 1]], [[-2, -1, 2], [-1, 0, 4], [1, 1, 2]]][turn]) g.fillRect(x + dx * u, y + dy * u, n * u, u);
  g.fillStyle = "#c98a3e";
  g.fillRect(x - u, y - (turn === 1 ? 1 : 0) * u, 2 * u, u);
  return true;
}

/** What four corners have between them, in the picture's own pixels. */
function four(g: CanvasRenderingContext2D, p: readonly (readonly [x: number, y: number])[], u: number, ink: string) {
  g.fillStyle = ink;
  const ys = p.map(([, y]) => y);
  for (let y = Math.floor(Math.min(...ys) / u) * u; y <= Math.max(...ys); y += u) {
    const xs = p.flatMap(([ax, ay], i) => {
      const [bx, by] = p[(i + 1) % p.length];
      return ay <= y !== by <= y ? [ax + ((bx - ax) * (y - ay)) / (by - ay)] : [];
    });
    if (xs.length > 1) g.fillRect(Math.round(Math.min(...xs)), y, Math.max(u, Math.round(Math.max(...xs) - Math.min(...xs))), u);
  }
}

/**
 * «Hviðuðr!», from below: first something that pushes at the picture's lower edge, and then it is there, up through the boards, one of which it has no time to go round, with its tail after it, and the
 * letters hop in it as they come to rest. It is the brother's air (`drawAnswer` in `raven/wind.ts`), broken line and all, and too large for the place.
 */
function answer(g: CanvasRenderingContext2D, { w, h }: { w: number; h: number }, t: number, piece: Piece, calm: boolean) {
  const at = wide({ x: 0, y: 0, w, h });
  const ps = [...UP].map((_, i) => piece(LETTERS + i));
  if (ps.some((p) => !p)) return;
  const sizes = ps.map((p) => p!.width);
  const gap = 3;
  const long = sizes.reduce((a, b) => a + b, 0) + gap * (sizes.length - 1);
  const tall = Math.max(...ps.map((p) => p!.height));
  // No wider than the picture: on a narrow one the letters are as large as there is room for.
  const s = Math.min(1, (w - 44) / long, (h * 0.2) / tall);
  // (First there is light under the boards. Then the letters come, one after the other, and the air swells as they fill it.)
  const own = (k: number) => (calm ? 1 : ease((t - 10 - k * 4) / 24));
  const swell = calm ? 1 : over((t - 16) / 40);
  const cx = Math.round(Math.min(w - (long * s) / 2 - 20, Math.max((long * s) / 2 + 20, at.X(at.comes[0]))));
  const cy = Math.round(at.Y(at.comes[1]));
  const [rx, ry] = [((long * s) / 2 + 15) * swell, ((tall * s) / 2 + 13) * swell];
  const wob = (k: number) => (calm || t > 110 ? 0 : Math.sin(t * 0.5 + k * 1.1) * Math.max(0, 1 - Math.max(0, t - 30 - k * 4) / 44));
  // The air, its shade, and the broken line round it; the tail goes straight down and out.
  const u = Math.max(1, Math.round(at.u));
  const edge = at.Y(at.stage);
  const room = h - edge;
  /** Where the boards' cracks are, `b` of them from where it comes up, and at what height of the floor. */
  const crack = (b: number, y: number) => w / 2 + ((at.X(at.tail) + b * 21 * at.u - w / 2) / (190 * at.u)) * (y - edge + 190 * at.u);
  const [far, near] = [Math.round(edge + room * 0.2), Math.round(edge + room * 0.78)];
  const gone = calm ? 1 : Math.min(1, Math.max(0, (t - 7) / 26));
  const tail = (y: number): [number, number] | null => {
    const k = (y - cy - ry + 3) / Math.max(20, near - cy - ry + 3);
    if (k < 0 || k > 0.86) return null;
    // (It goes down in the hole and no further: whoever has the other end of it is a long way under the floor.)
    return [at.X(at.tail) + Math.sin(k * 2.4) * 7 * at.u, (12 - 6 * k) * at.u];
  };
  // There is light under the boards where it comes up, in the cracks between them.
  const glow = calm ? 1 : Math.min(1, t / 8) * (t > 130 ? Math.max(0.35, 1 - (t - 130) / 60) : 1);
  for (let b = -5; b <= 5; b++) {
    g.fillStyle = `rgba(190,232,236,${(glow * (1 - Math.abs(b) / 6) * 0.75).toFixed(2)})`;
    for (let y = Math.round(edge + 2); y < h; y += u) g.fillRect(Math.round(crack(b, y)), y, u, u);
  }
  if (gone) {
    // One board is out of the floor, and it is light and deep where it lay.
    four(g, [[crack(-0.5, far), far], [crack(0.5, far), far], [crack(0.5, near), near], [crack(-0.5, near), near]], u, "#0b0714");
    for (let y = far; y <= near; y += u) {
      const k = (y - far) / (near - far);
      g.fillStyle = `rgba(190,232,236,${(glow * 0.72 * k * k).toFixed(2)})`;
      g.fillRect(Math.round(crack(-0.5, y)), y, Math.round(crack(0.5, y) - crack(-0.5, y)), u);
    }
    // It turns over once in the air, and lies where it falls.
    const up = Math.sin(gone * Math.PI) * 74 * at.u;
    const [bx, by] = [crack(0, (far + near) / 2) + gone * 46 * at.u, (far + near) / 2 + gone * room * 0.12 - up];
    const a = Math.PI / 2 - gone * (Math.PI * 1.5 - 0.42) + (gone >= 1 ? 0 : 0.0001);
    const [lx, ly] = [Math.cos(a) * 24 * at.u, Math.sin(a) * (gone < 1 ? 24 : 15) * at.u];
    const broad = (k: number) => [Math.sin(a) * k * at.u, -Math.cos(a) * k * at.u] as const;
    const side = (k: number) => [[bx - lx, by - ly], [bx + lx, by + ly], [bx + lx + broad(k)[0], by + ly + broad(k)[1]], [bx - lx + broad(k)[0], by - ly + broad(k)[1]]] as const;
    four(g, side(7), u, "#3a2d50");
    four(g, side(1.6), u, "#9a88b4");
  }
  const half = (y: number) => {
    const v = Math.abs(y - cy) / ry;
    return v > 1 ? 0 : rx * (1 - v ** 5) ** 0.32;
  };
  for (let y = Math.max(0, Math.floor((cy - ry) / u) * u); y < h; y += u) {
    const b = half(y);
    const tl = tail(y);
    if (!b && !tl) continue;
    const [x0, x1] = b ? [cx - b, cx + b] : [tl![0] - tl![1], tl![0] + tl![1]];
    if (swell < 0.04) continue;
    g.fillStyle = "rgba(38,22,48,0.62)";
    g.fillRect(Math.round(x0), y, Math.round(x1 - x0), u);
    const [nb, nt] = [half(y - u), tail(y - u)];
    const [p0, p1] = nb ? [cx - nb, cx + nb] : nt ? [nt[0] - nt[1], nt[0] + nt[1]] : [cx, cx];
    g.fillStyle = "rgba(255,244,226,0.85)";
    for (const [a, c, dir] of [[x0, p0, 1], [x1, p1, -1]] as const) {
      const wide = Math.max(u, Math.abs(Math.round(a) - Math.round(c)));
      for (let x = 0; x < wide; x += u) {
        const px = Math.round(a) + (c > a ? x : -x) * (Math.abs(c - a) < u ? 0 : 1);
        if ((((Math.floor(px / u) + Math.floor(y / u) * 2) % 5) + 5) % 5 < 3) g.fillRect(px - (dir < 0 ? u : 0), y, u, u);
      }
    }
  }
  for (let x = -rx * 0.6; x < rx * 0.6; x += 5 * u) g.fillRect(Math.round(cx + x), Math.round(cy - ry), 3 * u, u);
  let x = cx - (long * s) / 2;
  g.imageSmoothingEnabled = false;
  ps.forEach((p, k) => {
    // Out of the crack the tail goes down in, small, and up through it, and along to where it is to stand; each a little too high or too low, and the last highest.
    const q = own(k);
    const lift = [0, -1, 2, -1, 1, -2, 1, -4][k] * 1.5;
    const [tx, ty] = [x, cy - (tall * s) / 2 + (tall - p!.height) * s + lift + wob(k) * 7 * at.u];
    const size = s * (0.3 + 0.7 * q);
    const turn = Math.max(0, q * 1.5 - 0.5);
    if (q > 0.02) g.drawImage(p!, Math.round(at.X(at.tail) - p!.width * size * 0.5 * (1 - turn) + (tx - at.X(at.tail)) * turn), Math.round(near - 4 * at.u + (ty - near + 4 * at.u) * Math.min(1, q * 1.25) - Math.sin(q * Math.PI) * 10 * at.u), Math.max(1, Math.round(p!.width * size)), Math.max(1, Math.round(p!.height * size)));
    x += (sizes[k] + gap) * s;
  });
  // What was loosened on the way up falls down again.
  if (!calm) for (let k = 0; k < 14; k++) {
    const age = t - 10 - (k % 5) * 3;
    if (age < 0 || age > 60) continue;
    const r = (a: number) => (((Math.sin(k * 91.7 + a * 17.3) * 43758.5) % 1) + 1) % 1;
    g.fillStyle = k % 3 ? "#4a3a52" : "#8a7a92";
    g.fillRect(Math.round(cx + (r(1) - 0.5) * rx * 1.9 + (r(2) - 0.5) * age * 1.2), Math.round(h - 30 * at.u - r(3) * 90 * at.u * Math.sin(Math.min(1, age / 46) * Math.PI) + age * 0.8), u * (1 + (k % 2)), u * (1 + (k % 2)));
  }
}

/** A leaf in four turns: its rows, as [x, y, how long]. */
const LEAF = [
  [[1, -2, 3], [-1, -1, 5], [-3, 0, 6], [-4, 1, 4], [-5, 2, 1]],
  [[-1, -3, 1], [-2, -2, 3], [-2, -1, 4], [-2, 0, 4], [-1, 1, 3], [0, 2, 1]],
  [[-4, -1, 3], [-4, 0, 8], [-2, 1, 5]],
  [[-4, -2, 2], [-3, -1, 4], [-2, 0, 5], [0, 1, 4], [3, 2, 1]]
] as const;
/** The wind is back: leaves, sideways, a few at first and then as many as there are in the park; over everything, for it goes past us too. */
function leaves(g: CanvasRenderingContext2D, { w, h }: { w: number; h: number }, t: number, calm: boolean): boolean {
  const u = Math.max(1, Math.round(Math.min(w, h) / 360));
  const r = (k: number, a: number) => (((Math.sin(k * 127.1 + a * 311.7) * 43758.5) % 1) + 1) % 1;
  const age = calm ? 400 : t;
  for (let k = 0; k < 22; k++) {
    const begins = 46 + k * 15;
    if (age < begins) break;
    const every = 190 + r(k, 1) * 260;
    const round = Math.floor((age - begins) / every);
    const q = ((age - begins) % every) / (110 + r(k, 2) * 70);
    if (q > 1) continue;
    const n = k + round * 31;
    const x = w + 14 - q * (w + 40) - Math.sin(q * 5 + k) * 10;
    const y = h * (0.1 + r(n, 3) * 0.8) + Math.sin(q * 7 + n) * h * 0.05 + q * h * 0.06;
    const turn = calm ? k % 4 : Math.floor(t / 5 + k) % 4;
    const big = u * (r(k, 4) < 0.25 ? 2 : 1);
    g.fillStyle = ["#c8782a", "#a8452a", "#d8a03a", "#8a5a2c"][k % 4];
for (const [dx, dy, l] of LEAF[turn]) g.fillRect(Math.round(x) + dx * big, Math.round(y) + dy * big, l * big, big);
  }
  return true;
}
