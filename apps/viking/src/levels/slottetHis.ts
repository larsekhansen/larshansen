import { ENEMY as E, PLANTS } from "@larshansen/pixelkit/palette";
import { view } from "@larshansen/pixelkit/paint";
import { crown } from "../alive/crown";
import { ALDER } from "../alive/craft";
import type { Frame } from "../alive/frames";
import type { LevelDef } from "./types";

// What Loki has done to Karl Johan on 17 May (order 131, ADR 0107, 0110), a piece at each of the five flags and himself on the balcony: his
// hair on Stortinget's dome, a chorus line's legs on the theatre's columns, his washing over the roofs, a tree dyed to match, the horse before
// the palace in his boots. Slottet's own, in its file's own chunk; what they are made of is his wardrobe's (`his`).

type His = Parameters<NonNullable<LevelDef["art"]["dressed"]>>[0];
type Pix = ReturnType<His["pix"]>;

interface Line {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
}
/** What the level says of its own buildings. */
export interface Places {
  /** Stortinget: the dome's middle, the street under it, the left wing's end; and the flag on its lantern, over whatever is there. */
  dome: { cx: number; base: number; x0: number; flag: () => void };
  /** The theatre: its left, its street, and its columns' left edges from there. */
  theatre: { x0: number; base: number; columns: readonly number[] };
  /** Where the washing line goes: up over the ridge on two posts, or, where the view has no room over the roofs (a phone on its side), along the eaves from chimney to chimney; and the chimney by its end. */
  line: { high: Line; low: Line; ridge: number; chimney: { x: number; y: number } };
  /** The street's top at an x. */
  street: (x: number) => number;
  /** The palace's balcony: its floor, its left, and its balusters, which stand before whoever is on it. */
  balcony: { x: number; y: number; rail: () => void };
}

/** Between his pinks: less than a tenth in luminance from each other and from his pink, so what passes in them does not flash (ADR 0098). */
const SHEEN = "#fb45a5";
const CREASE = "#d726a4";

const rnd = (i: number, k: number) => {
  const v = Math.sin(i * 91.7 + k * 217.3) * 43758.5453;
  return v - Math.floor(v);
};

// --- 1. The dome is a head ------------------------------------------------------------------------------------------------------------------

/**
 * His hair on Stortinget's dome, the flag stuck in it, the ends of his headband trailing over the wing's roof. Somebody pulls the end: the hair
 * goes round like a top, winds itself up into a soft ice, and takes off.
 */
function domeHair(his: His, at: Places["dome"]) {
  const { once, stamp, star, gull, smooth, R, PLAIN } = his;
  const hair = { up: 27, side: 66, down: 62, big: 2.5, locks: 25, teased: true };
  const W = 176;
  const H = 128;
  const BROW = 62;
  const on = (k: number) => once(`the dome's hair ${k}`, () => his.hairOn(W, H, W / 2, BROW, 80, { ...hair, turn: k * 0.2, lean: k ? 2.5 : 0 }, 4));
  /** Going round: `m` from hair (0) to a soft ice (3), four turns of each. */
  const FULL = [44, 56, 72, 88] as const;
  /** `m` in three from the hair as it is to a soft ice, `turn` in four round; `up`, on its way, its strands so near each other in tone that they do not flash as they pass (ADR 0098). */
  const whirl = (m: number, turn: number, up = false) =>
    once(`the dome's hair, whirling ${m} ${turn}${up ? ", up" : ""}`, () => {
      const p = his.pix(W, H);
      const q = m / 3;
      const tall = FULL[m];
      const tier = 14 + q * 3;
      for (let y = 0; y < tall; y++) {
        const v = y / tall; // 0 at its foot
        const round = 60 * Math.sqrt(Math.max(0, 1 - v * v));
        const cone = 42 * (1 - v) ** 0.72 + 1.5;
        const half = round * (1 - q) + cone * q;
        for (let x = Math.ceil(-half - 3); x <= half + 3; x++) {
          // Wound: each turn of it a fat strand, sloping down to the right, round as cream is: lit along its upper left, dark where it lies on
          // the next; the lime lock runs along the middle of it.
          const s = (y + (x / Math.max(6, half)) * tier * 0.4) / tier + 0.2;
          const in01 = s - Math.floor(s);
          const round01 = Math.sin(in01 * Math.PI);
          const bulge = q * (6 * round01 - 4.5) + (1 - q) * 3 * Math.sin(x * 0.7 + turn * 2 + y * 0.5);
          if (Math.abs(x) > half + bulge) continue;
          const u = x / (half + 3);
          const light = (in01 - 0.5) * 1.7 - u * 0.75;
          // Turning: the lime comes round from the left.
          const seen = (u + 1) / 2;
          const phase = turn / 4;
          const lime = in01 > 0.4 && in01 < 0.58 && ((seen * 1.5 + phase + Math.floor(s) * 0.4) % 1) < 0.42;
          const c = in01 < 0.13 ? (up ? CREASE : E.plum) : lime && !up ? E.lime : light > 0.62 ? (up ? SHEEN : E.plumLight) : light > -0.18 ? E.hotPink : E.magenta;
          his.put(p, W / 2 + x, BROW + 34 - y, c);
        }
      }
      // The soft ice's tip, curled over.
      if (m > 1) for (const [dx, dy, c] of [[1, 0, E.hotPink], [2, 0, E.hotPink], [2, -1, E.plumLight], [3, -1, E.hotPink], [4, -1, E.magenta], [5, 0, E.magenta], [5, 1, E.plumDark]] as const) his.fill(p, W / 2 + dx - 1, BROW + 34 - tall + dy, 2, 2, c);
      // The band, still round its foot.
      his.fill(p, W / 2 - 45, BROW + 32, 90, 4, E.lime);
      his.fill(p, W / 2 - 45, BROW + 35, 90, 1, E.poison);
      return p;
    });
  const { cx, base, x0 } = at;
  const brow = base - 97;
  /** The band's two ends: from its knot at the hall's side down on the wing's roof, along it, and over the corner. */
  const ribbon = (age: number, t: number) => {
    const roof = base - 77;
    const k = Math.max(0, age);
    // Pulled: tight as a string first, then off and away down into the crowd.
    const tight = age < 0 ? 0 : smooth(k / 6);
    const gone = Math.max(0, k - 9);
    if (gone > 30) return;
    for (const [end, drop, c, d] of [[x0 - 4, 20, E.lime, E.poison], [x0 + 16, 0, E.poison, "#4c7a10"]] as const) {
      let last: number | null = null;
      let lastX: number | null = null;
      for (let x = cx - 46; x > end; x--) {
        const u = (cx - 46 - x) / (cx - 46 - end);
        const slack = u < 0.24 ? brow + 2 + (roof - brow - 2) * (u / 0.24) ** 1.6 : roof + 1 + Math.sin(u * 17) * 1.2 + (drop && u > 0.92 ? (u - 0.92) * 12.5 * drop : 0);
        const twist = Math.abs(Math.sin(u * 15));
        const y = slack * (1 - tight) + (brow + 2 + u * 34) * tight + gone * gone * 0.16 * (0.5 + u) + (gone ? Math.sin(u * 9 + gone * 0.5) * 3 : 0);
        const px = Math.round(x - gone * 4.4 * (0.4 + u));
        // A band, turning over as it lies: broad and light, then its dark edge; and no gap where it runs steep.
        const top = Math.round(y - twist * 2);
        const h = 2 + Math.round(twist * 3);
        const join = last === null ? 0 : Math.max(0, Math.abs(top - last) - 1);
        R(px, last !== null && last < top ? top - join : top, lastX === null ? 1 : Math.max(1, lastX - px), h + join, twist < 0.35 ? d : c);
        R(px, top + h - 1, 1, 1, d);
        (last = top), (lastX = px);
      }
      // The end hanging over the corner stirs.
      if (drop && age < 0) {
        const stir = view.reduced ? 0 : Math.round(Math.sin(t * 0.05));
        for (let i = 0; i < 16; i++) R(end - 1 + (i > 7 ? stir : 0), roof + 16 + i, 4, 1, i % 6 === 5 ? d : c);
        for (let i = 0; i < 4; i++) R(end - 1 + stir + (i < 2 ? 0 : 0), roof + 32 + i, 4 - i, 1, c);
      }
    }
    // The knot.
    if (!gone) R(cx - 49, brow - 1, 6, 6, E.lime), R(cx - 48, brow + 1, 4, 2, E.poison);
  };
  const put = (f: Frame, dx: number, dy: number) => stamp(f, Math.round(cx + dx) - W / 2, Math.round(brow + dy) - BROW);
  const SPIN = 8;
  const UP = 66;
  return {
    ahead: [() => on(0), () => on(1), ...[0, 1, 2, 3].flatMap((m) => [0, 1, 2, 3].map((n) => () => whirl(m, n))), () => whirl(3, 0, true)],
    draw(_x: number, _y: number, age: number, t: number) {
      const calm = age >= PLAIN;
      if (age < 0) {
        ribbon(age, t);
        put(on(!view.reduced && t % 120 < 20 ? 1 : 0), 0, 0);
        return at.flag();
      }
      if (!calm) {
        if (age < SPIN) put(on(age % 8 < 4 ? 1 : 0), age % 8 < 4 ? -1 : 1, 0), at.flag();
        else {
          const k = age - SPIN;
          const m = k < 8 ? 0 : k < 16 ? 1 : k < 24 ? 2 : 3;
          // Faster and faster; a moment as a soft ice, which stands and sways; then up over the pole and away.
          // (Four pictures a turn, and a turn no faster than twice in a second: ADR 0098.)
          const turn = Math.floor(k / 7) % 4;
          const q = Math.max(0, age - UP);
          const dip = age > UP - 8 && !q ? Math.round((age - UP + 8) * 0.4) : 0;
          if (q < 70) put(q ? whirl(3, 0, true) : whirl(m, turn), q ? Math.sin(q * 0.16) * 5 + q * 0.3 : m === 3 ? Math.sin(k * 0.3) * 1.2 : 0, -32 + dip - q * 0.7 - q * q * 0.062);
          if (age > 38 && age < 54) star(cx + 16, brow - 30, age - 38, 6);
          if (q > 0 && q < 14) for (let i = 0; i < 9; i++) R(Math.round(cx + (i - 4) * (6 + q)), Math.round(brow + rnd(i, 3) * 4 - 1), 3 - Math.floor(q / 5), 2, i % 2 ? "#f2ece0" : "#d8d0c4");
        }
        ribbon(age, t);
      }
      gull(cx - 26, brow - 1, 1, calm ? PLAIN : age - 96, t);
      gull(cx + 24, brow - 1, -1, calm ? PLAIN : age - 116, t);
    }
  };
}

// --- 2. The columns are legs -----------------------------------------------------------------------------------------------------------------

const BOOT = ["PHHHHh.....", "PHHLHh.....", "PHLLLh.....", "PHHLHh.....", "PHHHHhh....", "PHHHHHHHh..", "PHHHHHHHHh.", "SSSSSSSSSSs", "SWSSSSSSSss", "SSs..sSSSss"];
/** The theatre's paired columns are two dancers: leopard tights, platform boots, a frill at the hip. They have waited all day to kick. */
function chorus(his: His, at: Places["theatre"]) {
  const { once, stamp, gull, star, under, PLAIN, leopard } = his;
  const LEG = 34;
  /** A leg from the hip (at 60, 60 of 120 x 120), `deg` from straight down, clockwise less than nought (out to the right); `dir` where its toe points; bare of its boot when `off`. */
  const leg = (deg: number, dir: 1 | -1, off = false) =>
    once(`a dancer's leg ${deg} ${dir}${off ? ", its boot gone" : ""}`, () => {
      const p = his.pix(120, 120);
      for (let v = 0; v < LEG + (off ? 6 : 1); v++) {
        const half = 4.4 - v * 0.045;
        for (let u = -Math.round(half); u <= Math.round(half); u++) {
          const c = v < 3 ? E.hotPink : off && v > LEG + 1 ? E.pale : (leopard(v + (dir > 0 ? 3 : 0), u + 20) ?? (u < -half * 0.3 ? "#ffd27a" : u > half * 0.4 ? E.orange : E.amber));
          his.put(p, 60 + u, 60 + v, c);
        }
      }
      if (!off) {
        const b = his.pix(11, 10);
        his.rows(b, 0, 0, BOOT, his.INK);
        const art = dir > 0 ? b : his.flipped(b);
        for (let y = 0; y < 10; y++) for (let x = 0; x < 11; x++) if (art.c[y * 11 + x]) his.put(p, 60 + (dir > 0 ? x - 4 : x - 6), 60 + LEG - 1 + y, art.c[y * 11 + x]);
      }
      return deg ? his.turn(p, deg, 60, 60, 120, 120, 60, 60) : p;
    });
  const bootOff = (deg: number) =>
    once(`a dancer's boot ${deg}`, () => {
      const p = his.pix(11, 10);
      his.rows(p, 0, 0, BOOT, his.INK);
      return his.turn(p, deg, 5, 5, 20, 20, 10, 10);
    });
  /** The frill at the hip, `w` wide: three rows of ruffle, lace under it. */
  const frill = (w: number) =>
    once(`a dancer's frill ${w}`, () => {
      const p = his.pix(44, 18);
      for (let r = 0; r < 3; r++) {
        const half = (w * (0.68 + r * 0.16)) / 2;
        for (let x = -half; x <= half; x++) {
          const wave = Math.abs(((x + r * 2.5 + 60) % 6) - 3);
          for (let y = 0; y < 5 + (wave < 1.6 ? 1 : 0); y++) his.put(p, 22 + x, 2 + r * 4 + y, y > 4 ? E.white : y > 3 && wave < 2 ? E.plumLight : wave > 2 ? E.magenta : r === 1 ? E.plumLight : E.hotPink);
        }
      }
      his.fill(p, 22 - Math.round(w * 0.32), 0, Math.round(w * 0.64), 3, E.lime);
      return p;
    });
  const { x0, base, columns } = at;
  const hip = base - 79;
  // Two dancers, two legs each: where each leg hangs, and which way its toe points.
  const pairs = [0, 2].map((i) => [x0 + columns[i] + 3, x0 + columns[i + 1] + 3] as const);
  const DEGS = [0, 20, 45, 75, 100];
  // Three kicks: the right leg, the left, the right again; at the third the boots fly.
  // (Twenty steps apart, and a hop with each: three in a second and no more, ADR 0098.)
  const KICKS = [[7, 1], [27, 0], [47, 1]] as const;
  const FALL = 64;
  const lift = (k: number) => (k < 0 || k >= 16 ? 0 : [1, 2, 3, 4, 4, 4, 3, 2, 1][Math.min(8, Math.floor(k / 1.8))]);
  return {
    ahead: [
      () => frill(28), () => frill(34), () => frill(22),
      ...([1, -1] as const).flatMap((d) => DEGS.map((a) => () => leg(-a * d, d))),
      () => leg(0, 1, true), () => leg(0, -1, true), ...DEGS.slice(1).map((a) => () => leg(-a, 1, true)),
      ...[0, 1, 2, 3, 4, 5, 6, 7].map((k) => () => bootOff(k * 45))
    ],
    draw(_x: number, _y: number, age: number, t: number) {
      const calm = age >= PLAIN;
      if (!calm && age < 150) {
        const flown = age >= KICKS[2][0] + 7;
        pairs.forEach((legs, who) => {
          const hop = KICKS.some(([s]) => age >= s + 2 && age < s + 12) ? 1 : 0;
          legs.forEach((lx, i) => {
            const dir = i ? 1 : -1;
            let n = 0;
            for (const [s, which] of KICKS) if (which === i) n = Math.max(n, lift(age - s));
            // While they wait: a toe is tried now and then, the two a beat apart.
            if (age < 0 && !view.reduced && i === 1 && (t + who * 14) % 96 < 9) n = 1;
            const bare = flown && i === 1;
            if (age < FALL) return stamp(leg(-DEGS[n] * dir, dir, bare), lx - 60, hip - 60 - hop);
            // Then they fall down, as tights do, a heap round the column's foot, and over the edge.
            const k = age - FALL - who * 5 - i * 3;
            const down = k < 0 ? 0 : Math.min(LEG - 6, k * k * 0.16);
            const over = Math.max(0, k - 22);
            const drop = over * over * 0.2;
            if (drop > 44) return;
            const top = Math.round(hip + down + drop);
            const tall = Math.max(7, LEG + 6 - down);
            const done = under(base - 2);
            for (let y = 0; y < tall; y++) {
              const fold = k > 0 && Math.floor(y / 2) % 2;
              const half = 4 + (down > 14 ? 1 : 0) + (fold ? 1 : 0);
              for (let u = -half; u <= half; u++) his.R(lx + u, top + y, 1, 1, Math.abs(u) === half ? E.line : y < 2 ? E.hotPink : (leopard(y + Math.round(down), u + 20) ?? (u < -1 ? "#ffd27a" : u > 2 ? E.orange : E.amber)));
            }
            if (!i && k < 26) stamp(bootOff(0), lx - 14, top + tall - 12);
            done();
          });
          // The boots of the third kick, up over the roof, end over end.
          const b = age - KICKS[2][0] - 7;
          if (b >= 0 && b < 70) stamp(bootOff((Math.floor(b / 3) % 8) * 45), Math.round(legs[1] + 40 + b * (1.1 + who * 0.5)) - 10, Math.round(hip - 4 - b * 3.1 + b * b * 0.034) - 10);
          // The frill: up at each kick; at the end it lets go, and swims off over the roof like a jellyfish.
          const mid = (legs[0] + legs[1]) / 2;
          const f = age - FALL + 4 - who * 9;
          const beat = Math.floor(Math.max(0, f) / 7) % 2;
          if (f < 90) stamp(frill(f > 0 ? (beat ? 22 : 34) : 28), Math.round(mid + (f > 0 ? Math.sin(f * 0.09) * 5 + f * 0.25 : 0)) - 22, Math.round(hip - 7 - hop - (f > 0 ? f * 1.1 + f * f * 0.014 + beat * 2 : 0)));
        });
        if (age > 52 && age < 65) star(pairs[1][1] + 42, hip - 6, age - 52, 6);
      }
      // Gulls on the roof again.
      gull(x0 + 81, base - 114, -1, calm ? PLAIN : age - 108, t);
      gull(x0 + 14, base - 96, 1, calm ? PLAIN : age - 126, t);
    }
  };
}

// --- 3. His washing ----------------------------------------------------------------------------------------------------------------------------

const SPARROW = [["...oo..", "..obko.", "wooobyy", ".dDoo..", "..DD...", "..y.y.."], [".......", "...oo..", "..obkoy", "wdDoob.", "..DDo..", "..y.y.."], ["d.....d", ".d...d.", "..Dooko", "...oobY", "..w....", "......."], [".......", "...oo..", "..Dooko", ".dDoobY", "d.w.d..", "......."]];
/**
 * A line between two chimneys with his washing on it: his gloves, his tights, his jacket, his shorts. At the ring each goes its own way (the
 * gloves fly off as a bird does, the tights run along the line, the jacket takes the wind under its arms, the shorts drop over a chimney and are
 * blown off it), and the house's own towels and socks are run out in their place, with sparrows on the line.
 */
function washing(his: His, at: Places["line"]) {
  const { once, stamp, clamp, smooth, R, PLAIN, leopard } = his;
  let { x0, y0, x1, y1 } = at.high;
  let long = x1 - x0;
  const lineY = (x: number) => y0 + ((y1 - y0) * (x - x0)) / long + 9 * (1 - ((2 * (x - x0)) / long - 1) ** 2);
  const INK = { ...his.INK, a: E.amber, o: E.orange, f: "#efe9da", F: "#d2cbbb", g: "#8a919b", G: "#6b727d", b: "#5f86ae", m: "#4a4e58" };
  const art = (name: string, rows: readonly string[]) => () =>
    once(name, () => {
      const p = his.pix(rows[0].length, rows.length);
      his.rows(p, 0, 0, rows, INK);
      return p;
    });
  const glove = [art("his glove, hanging", ["HHHHH", "WWWWW", "WWWWw", ".WWWw", ".WWWw", ".WWWw", ".WWWw", "WWWWw", "WWWWww", "WWWWwW", "W.W.w.", "W.W.w."]), art("his gloves, wings up", ["W.W.......W.W", "WWWW.....WWWW", ".WWWW...WWWW.", "..wWWW.WWWw..", "...wWWWWWw...", "....HHHHH...."]), art("his gloves, wings down", ["....HHHHH....", "...wWWWWWw...", "..WWWWwWWWW..", ".WWWw...wWWW.", "WWWW.....WWWW", "W.W.......W.W"])];
  const jacketAt = (deg: number) =>
    once(`his jacket ${deg}`, () => {
      const p = his.pix(30, 20);
      for (let y = 0; y < 18; y++)
        for (let x = 0; x < 30; x++) {
          const arm = y > 1 && y < 7 && (x < 9 || x > 20);
          const body = x > 8 && x < 21;
          if (!arm && !body) continue;
          if (body && Math.abs(x - 14.5) < 1 + y * 0.06) continue;
          his.put(p, x, y, (arm && (x < 2 || x > 27)) || (y === 17 && body) ? (x % 2 ? E.white : E.line) : (leopard(y, x) ?? (x > 17 || y > 13 ? E.orange : E.amber)));
        }
      his.rows(p, 5, 0, ["WWWWWW", "WWWWWWw", ".wwwww."], INK);
      his.rows(p, 18, 0, [".WWWWWW", "WWWWWWw", ".wwwww."], INK);
      return deg ? his.turn(p, deg, 15, 8, 40, 40, 20, 20) : his.turn(p, 0, 15, 8, 40, 40, 20, 20);
    });
  const shorts = art("his shorts", ["LLLLLLLLLLLLLL", "HHHHHHHHHHHHHh", "HPHHHWHHHHHHHh", "HHHHWWWHHHHHhh", "HHHWWWWWHHHHhh", "HHHHWWWHHHHHhh", "HHHHWhWHHHHHhh", "HHHHHhhHHHHhhh", "HHHHHh.hHHHHhh", "HHHHh...hHHHhh"]);
  const legs = (k: number) =>
    once(`his washing, the tights ${k}`, () => {
      const p = his.pix(26, 26);
      for (const [i, s] of [[0, 1], [1, -1]] as const) {
        const swing = k === 0 ? 0.12 * s : (k === 1 ? 0.75 : k === 2 ? 0.1 : -0.75) * s;
        for (let v = 0; v < 19; v++) {
          const bend = k && v > 9 ? (v - 9) * 0.5 : 0;
          const cx = 13 + (i ? 2.6 : -2.6) + swing * Math.min(v, 11) - bend;
          for (let u = -2; u <= 2; u++) his.put(p, cx + u, 3 + v * (k ? 0.92 : 1), v > 16 ? E.white : v > 13 ? (v % 2 ? E.hotPink : E.plumLight) : (leopard(v + i * 4, u + 20) ?? (u > 0 ? E.orange : E.amber)));
        }
      }
      his.fill(p, 8, 0, 11, 3, E.line);
      his.fill(p, 12, 0, 3, 3, E.lime);
      return p;
    });
  const SP = { o: "#9a7350", b: "#d8c7a8", d: "#5a4432", D: "#7a5a3e", k: "#26201c", y: "#8b7a55", Y: "#b99a52", w: "#6a523c" };
  const sparrow = (k: number) => {
    const p = () => {
      const g = his.pix(7, 6);
      his.rows(g, 0, 0, SPARROW[k], SP);
      return g;
    };
    return once(`a sparrow on a line ${k}`, p, null);
  };
  const towel = once.bind(null, "the house's own towel", () => {
    const p = his.pix(16, 17);
    his.fill(p, 0, 0, 16, 17, INK.f);
    his.fill(p, 13, 0, 3, 17, INK.F);
    his.fill(p, 0, 12, 16, 2, INK.b);
    his.fill(p, 0, 15, 16, 1, INK.b);
    return p;
  }, "#a9a395");
  const socks = once.bind(null, "the house's own socks", () => {
    const p = his.pix(16, 13);
    for (const x of [0, 9]) his.rows(p, x, 0, ["fgfg", "gggG", "gggG", "gggG", "gggG", "gggGg", "gggggg", ".ggggG"], INK);
    return p;
  }, "#59606a");
  const peg = (x: number, y: number) => R(Math.round(x), Math.round(y) - 1, 1, 3, "#c9a874");
  // Where each hangs along the line (its middle), his and the house's.
  const HIS = { gloves: 0.14, tights: 0.33, jacket: 0.58, shorts: 0.83 };
  const xAt = (u: number) => x0 + u * long;
  const hang = (f: Frame, u: number, w: number, dy = 0, sway = 0) => {
    const x = xAt(u);
    const y = lineY(x);
    stamp(f, Math.round(x - w / 2 + sway), Math.round(y + dy));
    peg(x - w / 3, y), peg(x + w / 3, y);
  };
  const LAST = 150;
  return {
    ahead: [glove[0], glove[1], glove[2], ...[0, -15, 15, 30].map((d) => () => jacketAt(d)), shorts, ...[0, 1, 2, 3].map((k) => () => legs(k)), ...[0, 1, 2, 3].map((k) => () => sparrow(k)), () => towel(), () => socks()],
    ends: LAST + 10,
    draw(_x: number, _y: number, age: number, t: number) {
      const calm = age >= PLAIN || age >= LAST + 10;
      const high = view.h > view.w;
      ({ x0, y0, x1, y1 } = high ? at.high : at.low);
      long = x1 - x0;
      // Its two posts on the ridge, each with its arm.
      if (high)
        for (const [px, dir] of [[x0, 1], [x1, -1]] as const) {
          R(px - 1, y0 - 3, 3, at.ridge - y0 + 4, "#8a7358"), R(px - 1, y0 - 3, 1, at.ridge - y0 + 4, "#a98f70"), R(px - 5, y0 - 1, 11, 2, "#8a7358"), R(px - 5, y0 - 1, 11, 1, "#a98f70");
          for (let i = 0; i < 6; i++) R(px + dir * i, y0 + 7 - i, 1, 2, "#6e5a44");
        }
      // The line itself, and a jolt along it as the ring passes.
      for (let x = x0; x < x1; x++) R(x, Math.round(lineY(x) + (!calm && age >= 0 && age < 30 ? Math.sin(x * 0.2 + age) * (1 - age / 30) * 1.6 : 0)), 1, 1, "#4a4e58");
      const breeze = (k: number) => (view.reduced ? 0 : Math.round(Math.sin(t * 0.05 + k * 1.7)));
      if (age < 0) {
        hang(glove[0](), HIS.gloves - 0.035, 6, 0, 0), hang(glove[0](), HIS.gloves + 0.04, 6, 0, breeze(1));
        hang(legs(0), HIS.tights, 26, 0, 0);
        stamp(jacketAt(0), Math.round(xAt(HIS.jacket)) - 20, Math.round(lineY(xAt(HIS.jacket))) - 12);
        peg(xAt(HIS.jacket) - 7, lineY(xAt(HIS.jacket))), peg(xAt(HIS.jacket) + 7, lineY(xAt(HIS.jacket)));
        return hang(shorts(), HIS.shorts, 14, 0, 0);
      }
      if (!calm) {
        // The gloves: a flap, and off over the roofs, a bird.
        const g = age - 4;
        if (g < 0) hang(glove[0](), HIS.gloves - 0.035, 6), hang(glove[0](), HIS.gloves + 0.04, 6);
        else if (g < 96) stamp(glove[1 + (Math.floor(g / 5) % 2)](), Math.round(xAt(HIS.gloves) + g * 0.5 + g * g * 0.008) - 6, Math.round(lineY(xAt(HIS.gloves)) - 4 - g * 0.9 - g * g * 0.007 + (Math.floor(g / 5) % 2) * 2));
        // The tights: along the line on their toes, over the chimney, gone.
        const r = age - 14;
        if (r < 0) hang(legs(0), HIS.tights, 26);
        else {
          const x = xAt(HIS.tights) - r * 0.95;
          const on = x > x0 - 2;
          const f = on ? 0 : (x0 - 2 - x) / 0.95;
          if (f < 40) stamp(legs(1 + (Math.floor(r / 4) % 3)), Math.round(x) - 13, Math.round((on ? lineY(Math.max(x0, x)) - 22 : y0 - 22) - Math.abs(Math.sin(r * 0.39)) * 4 + (f ? -f * 0.9 + f * f * 0.075 : 0)));
        }
        // The jacket: the wind gets in under its arms.
        const j = age - 24;
        const jx = xAt(HIS.jacket);
        if (j < 110) stamp(jacketAt(j < 0 ? 0 : j < 10 ? -15 : Math.floor(j / 14) % 2 ? 15 : 30), Math.round(jx + Math.max(0, j) * 0.9) - 20, Math.round(lineY(jx) - 12 - (j < 0 ? 0 : Math.sin(Math.min(1, j / 26) * 1.57) * 16 + Math.max(0, j - 26) * 0.75 + Math.sin(j * 0.12) * 3)));
        // The shorts: down over the chimney on the right, which cannot breathe; out they go.
        const s = age - 34;
        const sx = xAt(HIS.shorts);
        if (s < 0) hang(shorts(), HIS.shorts, 14);
        else if (s < 100) {
          const over = smooth(s / 16);
          const blown = s < 40 ? 0 : s - 40;
          const swell = s > 20 && s < 40 ? Math.floor(s / 3) % 2 : 0;
          stamp(shorts(), Math.round(sx + (at.chimney.x - sx) * over + blown * 0.35) - 7, Math.round(lineY(sx) + (at.chimney.y - 5 - lineY(sx)) * over - Math.sin(over * Math.PI) * 13 - swell - blown * 2.6 + blown * blown * 0.012));
          for (let i = 0; i < 5; i++) {
            const k = blown - i * 5;
            if (k > 0 && k < 30) R(Math.round(at.chimney.x - 2 + Math.sin(k * 0.2 + i) * 3), Math.round(at.chimney.y - 3 - k * 1.1), 4 + (k >> 3), 3 + (k >> 3), i % 2 ? "#e8e4dc" : "#cfcac0");
          }
        }
      }
      // The house's own, run out along the line from the right.
      const own = calm ? 1 : smooth((age - 84) / 40);
      if (own > 0) {
        for (const [f, u, w, k] of [[towel(), 0.2, 16, 0], [socks(), 0.42, 16, 1], [towel(), 0.66, 16, 2]] as const) {
          const at01 = u + (1 - own) * 0.9;
          if (at01 < 0.96) hang(f, at01, w, 0, calm || own === 1 ? breeze(k) * (k === 1 ? 1 : 0) : 0);
        }
      }
      for (const [i, u] of [0.32, 0.8, 0.86].entries()) {
        const k = calm ? 999 : age - 100 - i * 9;
        if (k < 0) continue;
        const x = xAt(u);
        const q = clamp(1 - k / 34);
        const y = lineY(x) - 5 - q * q * 44;
        const look = !view.reduced && k > 34 && Math.floor(t / 43 + i * 1.7) % 4 === 0 ? 1 : 0;
        stamp(sparrow(q > 0 ? 2 + (Math.floor(k / 3) % 2) : look), Math.round(x + q * 40) - 3, Math.round(y));
      }
    }
  };
}

// --- 4. A tree dyed to match -------------------------------------------------------------------------------------------------------------------

const DYE = [E.plumDark, E.magenta, E.hotPink, "#ff7fc4", E.plumLight] as const;
const LEAF = ALDER;
/** A park tree he has had done: the crown pink, his band round it, his shades on. It shakes itself like a wet dog, and the dye comes down as blossom. */
function dyedTree(his: His) {
  const { once, stamp, star, smooth, clamp, R, PLAIN } = his;
  const W = 64;
  const H = 52;
  const tones = crown(W, H, 17, { clump: 0.9, open: 1 });
  const top = (dyed: number, lean = 0) =>
    once(`a park tree's crown, ${dyed} dyed, ${lean}`, () => {
      const p = his.pix(W + 12, H);
      for (let y = 0; y < H; y++)
        for (let x = 0; x < W; x++) {
          const n = tones[y * W + x];
          if (n < 0) continue;
          // The dye goes from the top down, clump by clump.
          const still = rnd(x >> 2, y >> 2) * 0.3 + (y / H) * 0.7 > 1 - dyed;
          his.put(p, 6 + x + lean * (1 - y / H) * 5, y, still && dyed > 0 ? DYE[n] : LEAF[n]);
        }
      return p;
    }, null);
  const face = once.bind(null, "a tree's shades and band", () => {
    const p = his.pix(66, 24);
    const s = his.shades(40, 13);
    for (let x = 0; x < 58; x++) for (let j = 0; j < 4; j++) his.put(p, 4 + x, 2 + j + Math.round(Math.sin((x / 57) * Math.PI) * 2), j === 3 ? E.poison : E.lime);
    for (let y = 0; y < 13; y++) for (let x = 0; x < 40; x++) if (s.c[y * 40 + x]) his.put(p, 13 + x, 10 + y, s.c[y * 40 + x]);
    return p;
  });
  const glasses = (deg: number) => once(`a tree's shades ${deg}`, () => his.turn(his.shades(40, 13), deg, 20, 6, 48, 48, 24, 24));
  const TRUNK = 40;
  const LANDS = 118;
  return {
    ahead: [() => top(1), () => top(1, 1), () => top(1, -1), () => top(0.66, 1), () => top(0.33, -1), () => top(0), () => face(), ...[0, 15, 30, 45, 60, 75, 90].map((d) => () => glasses(d))],
    ends: 200,
    draw(x: number, foot: number, age: number, t: number) {
      const calm = age >= PLAIN;
      const cy = foot - TRUNK - H + 14;
      const cx = x - (W + 12) / 2;
      // The trunk, two boughs into the crown.
      R(x - 3, foot - TRUNK, 6, TRUNK, PLANTS.bark);
      R(x - 3, foot - TRUNK, 2, TRUNK, "#7d6a55");
      R(x + 2, foot - TRUNK, 1, TRUNK, "#3e3329");
      R(x - 4, foot - 3, 8, 3, PLANTS.bark);
      if (age < 0) {
        stamp(top(1), cx, cy);
        stamp(face(), x - 33, cy + 11);
        const k = view.reduced ? 99 : t % 170;
        if (k < 13) star(x - 8, cy + 24, k, 6);
        return;
      }
      if (calm || age >= 200) return stamp(top(0), cx, cy), songbird(his, x + 15, cy + 5, t);
      // It shakes: over and back, quick, then slower; the dye goes with every shake.
      const k = age - 3;
      const lean = k < 0 || k > 48 ? 0 : Math.round(Math.sin(k * 0.62));
      const dyed = k < 12 ? 1 : k < 24 ? 0.66 : k < 36 ? 0.33 : 0;
      stamp(top(dyed, dyed === 1 ? lean : dyed > 0.5 ? 1 : dyed ? -1 : 0), cx, cy);
      // The shades slide down its nose, off, and swing to the ground.
      const g = age - 11;
      if (g < 0) stamp(face(), x - 33 + lean, cy + 11);
      else if (g < 40) stamp(glasses(Math.min(90, Math.floor(g / 5) * 15)), Math.round(x - 24 + g * 0.5), Math.round(cy + 3 + g * 0.4 + g * g * 0.05));
      // The band flies off like a hoop.
      if (g >= 0 && g < 46) for (let i = 0; i < 24; i++) R(Math.round(x - 20 + g * 2.2 + i * 1.6), Math.round(cy + 12 - g * 1.6 + g * g * 0.03 + Math.sin(i * 0.4 + g * 0.4) * 4), 2, 3, i % 7 ? E.lime : E.poison);
      // The dye: petals off both sides at each shake, then turning in the air all the way down.
      for (let i = 0; i < 120; i++) {
        const b = age - 4 - Math.floor(i / 16) * 6 - rnd(i, 5) * 4;
        if (b < 0) continue;
        const dir = i % 2 ? 1 : -1;
        const out = 12 + rnd(i, 1) * 30 * smooth(b / 16) + b * 0.12;
        const px = x + dir * out + Math.sin(b * 0.09 + i) * 5 + b * 0.1;
        const py = cy + 8 + rnd(i, 2) * 30 - Math.max(0, 9 - b) * 0.6 + b * (0.36 + rnd(i, 4) * 0.24) + b * b * 0.0012;
        if (py > foot - 1) {
          // On the grass a while.
          if (age < 186 - i * 0.4) R(Math.round(x + dir * (out + 6)), foot - 1, 2, 1, i % 3 ? "#ffb3da" : E.plumLight);
          continue;
        }
        const big = i % 5 === 0 ? 1 : 0;
        R(Math.round(px), Math.round(py), (Math.floor(b / 5 + i) % 2 ? 2 : 1) + big, (Math.floor(b / 5 + i) % 2 ? 1 : 2) + big, i % 4 === 0 ? E.hotPink : i % 4 === 1 ? "#ffb3da" : i % 4 === 2 ? E.plumLight : "#ffe3f1");
      }
      if (age > LANDS) {
        const q = clamp(1 - (age - LANDS) / 40);
        songbird(his, Math.round(x + 15 - q * 60), Math.round(cy + 5 - q * 26 - Math.sin(q * 9) * 3), t, q > 0);
      }
    }
  };
}
const BLACKBIRD = [["....kk..", "...kkkYY", "k.kkkk..", ".kkkkk..", "..kkk...", "...y.y.."], ["....kkYY", "...kkk..", "k.kkkk..", ".kkkkk..", "..kkk...", "...y.y.."], ["k......k", ".kk..kk.", "..kkkkkY", "...kkk..", "..k.....", "........"], ["........", "........", "..kkkkkY", ".kkkkk..", "kk.k.kk.", "........"]];
/** A blackbird in the crown's edge, which sings now and then; or coming in. */
function songbird(his: His, x: number, y: number, t: number, flying = false) {
  const n = flying ? 2 + (Math.floor(t / 4) % 2) : !view.reduced && t % 150 < 60 && Math.floor(t / 6) % 3 ? 1 : 0;
  his.stamp(his.once(`a blackbird ${n}`, () => {
    const p = his.pix(8, 6);
    his.rows(p, 0, 0, BLACKBIRD[n], { k: "#26252b", Y: "#c98a3a", y: "#6a5a3a" });
    return p;
  }, null), x - 4, y - 5);
}

// --- 5. The rider before the palace --------------------------------------------------------------------------------------------------------------

type Dot3 = readonly [x: number, y: number, r: number];
/** The horse's four ways of standing: still; its head thrown up; its head down, shaking; its hind legs out behind it. */
const STANCES = [
  { neck: [[25, 37, 6.4], [17, 26, 4.4]], head: [[17, 25, 4], [9, 31, 2.6]], hind: [[[46, 44, 5.4], [49, 55, 2.6], [47, 64, 2]], [[43, 45, 4.6], [44, 56, 2.4], [41, 64, 2]]], wig: [19, 26], hoofs: [[24, 65], [18, 58], [47, 65], [41, 65]], rise: 0 },
  { neck: [[25, 37, 6.4], [19, 23, 4.4]], head: [[18, 21, 4], [10, 20, 2.6]], hind: [[[46, 44, 5.4], [49, 55, 2.6], [47, 64, 2]], [[43, 45, 4.6], [44, 56, 2.4], [41, 64, 2]]], wig: [22, 21], hoofs: [[24, 65], [18, 58], [47, 65], [41, 65]], rise: 0 },
  { neck: [[25, 38, 6.4], [14, 32, 4.4]], head: [[13, 32, 4], [7, 40, 2.6]], hind: [[[46, 44, 5.4], [49, 55, 2.6], [47, 64, 2]], [[43, 45, 4.6], [44, 56, 2.4], [41, 64, 2]]], wig: [14, 33], hoofs: [[24, 65], [18, 58], [47, 65], [41, 65]], rise: 0 },
  { neck: [[25, 40, 6.4], [15, 31, 4.4]], head: [[14, 30, 4], [7, 37, 2.6]], hind: [[[47, 38, 5.4], [57, 36, 2.8], [65, 31, 2]], [[46, 41, 4.6], [56, 41, 2.6], [64, 38, 2]]], wig: [16, 31], hoofs: [[24, 65], [18, 58], [66, 31], [65, 38]], rise: 0 }
] as const;
const HOOF_BOOT = [".PHHHh", ".PHLHh", ".PHHHh", "PHHHHh", "HHHHHh", "SSSSSs", "SS..ss"];
/**
 * The rider on his plinth, whose hat has been raised to the street as long as anyone remembers, on a horse in platform boots, a leopard cloth and a
 * mane like Loki's. At the ring the horse has had enough: it shakes off the mane, which comes down on the raised hat, kicks off the boots, and is a
 * statue again. The rider has noticed nothing.
 */
function rider(his: His, bronze: readonly string[], granite: readonly string[]) {
  const { once, stamp, gull, star, PLAIN, leopard } = his;
  const W = 78;
  const H = 92;
  const TOP = 66;
  /** Thick lines through these places, as if cast: lit from the upper left. */
  const cast = (p: Pix, dots: readonly Dot3[], shade = 0) => {
    for (let i = 0; i + 1 < dots.length; i++) {
      const [ax, ay, ar] = dots[i];
      const [bx, by, br] = dots[i + 1];
      const l2 = (bx - ax) ** 2 + (by - ay) ** 2 || 1;
      // (Only where this length of it can reach: the whole picture for each took 40 ms.)
      const wide = Math.max(ar, br);
      for (let y = Math.max(0, Math.floor(Math.min(ay, by) - wide)); y < Math.min(TOP, Math.max(ay, by) + wide + 1); y++)
        for (let x = Math.max(0, Math.floor(Math.min(ax, bx) - wide)); x < Math.min(W, Math.max(ax, bx) + wide + 1); x++) {
          const q = his.clamp(((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / l2);
          const dx = x - ax - (bx - ax) * q;
          const dy = y - ay - (by - ay) * q;
          const r = ar + (br - ar) * q;
          const d = Math.hypot(dx, dy);
          if (d > r) continue;
          const l = (-0.55 * dx - 0.83 * dy) / Math.max(1, r);
          his.put(p, x, y, bronze[his.clamp((l > 0.52 ? 3 : l > -0.05 ? 2 : l > -0.6 ? 1 : 0) - shade, 0, 3)]);
        }
    }
  };
  const still = (n: number) =>
    once(`the rider before the palace ${n}`, () => {
      const p = his.pix(W, H);
      const s = STANCES[n];
      // Its far legs, the tail, then the near side of it; the rider over it, his hat out before him.
      cast(p, s.hind[1], 1);
      cast(p, [[24, 45, 4], [17, 50, 2.6], [18, 57, 1.8]], 1);
      cast(p, n === 3 ? [[52, 36, 3], [58, 28, 2.8], [66, 24, 1.4]] : [[52, 38, 3], [57, 46, 2.8], [55, 58, 1.4]], 1);
      cast(p, [[28, 41, 8], [44, 41, 8.4]]);
      cast(p, s.hind[0]);
      cast(p, [[26, 45, 4.6], [25, 55, 2.6], [24, 64, 2]]);
      cast(p, s.neck);
      cast(p, s.head);
      const [hx, hy] = s.head[0];
      his.put(p, hx + 1, hy - 5, bronze[3]), his.put(p, hx + 1, hy - 4, bronze[2]), his.put(p, hx + 3, hy - 4, bronze[1]);
      cast(p, [[37, 37, 4], [33, 47, 3], [34, 54, 2]]);
      cast(p, [[32, 54, 1.8], [35, 55, 1.8]], 1);
      cast(p, [[38, 35, 4.6], [37, 25, 5]]);
      cast(p, [[36, 17, 3.4], [36, 18, 3.2]]);
      cast(p, [[40, 26, 2.4], [36, 32, 2], [28, 33, 1.6]], 1);
      cast(p, [[34, 24, 2.4], [28, 20, 2], [25, 12, 1.6]]);
      cast(p, [[20, 10, 1.6], [24, 8, 2.6], [29, 10, 1.6]]);
      // The reins, and the plinth: a cap, the die with its sunk panel, a base, two steps.
      for (let i = 0; i < 12; i++) his.put(p, 14 + i, s.head[1][1] - 2 + Math.round(((32 - s.head[1][1]) * i) / 12), bronze[0]);
      const G = granite;
      const block = (x: number, y: number, w: number, h: number) => {
        for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) his.put(p, x + i, y + j, j === 0 ? G[3] : j === h - 1 ? G[0] : i < 2 ? G[3] : i > w - 3 ? G[0] : (i * 7 + j * 13) % 41 === 0 ? G[1] : G[2]);
      };
      block(14, TOP, 42, 3);
      block(17, TOP + 3, 36, 15);
      block(14, TOP + 18, 42, 3);
      block(10, TOP + 21, 50, 5);
      for (let i = 0; i < 26; i++) his.put(p, 22 + i, TOP + 6, G[0]), his.put(p, 22 + i, TOP + 14, G[3]);
      for (let j = 0; j < 9; j++) his.put(p, 22, TOP + 6 + j, G[0]), his.put(p, 47, TOP + 6 + j, G[3]);
      return p;
    }, null);
  const mane = (k: number) => once(`a horse's mane, his ${k}`, () => {
    const p = his.pix(52, 52);
    his.wig(p, 26, 24, { up: 15, side: 14, down: 21, lean: k ? -4 : 2, turn: k * 0.3 });
    // Its brow and its nose come out of it to the left.
    for (let y = 21; y < 40; y++) for (let x = 0; x < 24 - (y - 21) * 0.3; x++) if (x < 23 && y > 23) his.put(p, x, y, null);
    his.fill(p, 13, 20, 12, 3, E.lime);
    return p;
  });
  const loose = (deg: number) => once(`a horse's mane, off ${deg}`, () => his.looseWig(44, { up: 14, side: 14, down: 12 }, deg, 1, 0.9));
  const boot = (deg: number) =>
    once(`a hoof's boot ${deg}`, () => {
      const p = his.pix(6, 7);
      his.rows(p, 0, 0, HOOF_BOOT, his.INK);
      return his.turn(p, deg, 3, 4, 18, 18, 9, 9);
    });
  const cloth = once.bind(null, "a horse's cloth, leopard", () => {
    const p = his.pix(20, 20);
    for (let y = 0; y < 16; y++) for (let x = 0; x < 18; x++) his.put(p, x, y, y > 13 ? (x % 3 ? E.hotPink : E.plumLight) : y > 12 ? E.line : (leopard(y, x) ?? (x > 13 ? E.orange : E.amber)));
    return p;
  });
  const glasses = (deg: number) => once(`a horse's shades ${deg}`, () => his.turn(his.shades(13, 5), deg, 6, 2, 26, 26, 13, 13));
  const TOSS = 38;
  // Each boot's going: its hoof, when, how far and how high.
  const FLY = [[2, 52, 2.1, 3.1], [3, 55, 1.6, 2.6], [1, 74, -1.5, 2.7], [0, 82, -1, 2.2]] as const;
  return {
    ahead: [0, 1, 2, 3].map((n) => () => still(n)).concat([() => mane(0), () => mane(1), () => cloth(), () => glasses(-36), () => glasses(0), () => glasses(-60)], [0, 60, 120, 180, 240, 300].map((d) => () => loose(d)), [0, 1, 2, 3, 4, 5, 6, 7].map((k) => () => boot(k * 45))),
    ends: 190,
    draw(x: number, foot: number, age: number, t: number) {
      const calm = age >= PLAIN || age >= 190;
      const X = Math.round(x) - 36;
      const Y = foot - H;
      // Still; the shaking of it, up and down; a breath; the kick; and still.
      const n = calm || age < 6 ? 0 : age < TOSS ? [1, 2][Math.floor((age - 6) / 6) % 2] : age < 48 ? 1 : age < 60 ? 3 : age < 72 ? 2 : 0;
      stamp(still(n), X, Y);
      const s = STANCES[n];
      if (!calm) {
        // The cloth, sliding off its back at the kick.
        const c = age - 52;
        if (c < 0) stamp(cloth(), X + 37, Y + 34);
        else if (c < 34) {
          const done = his.under(foot - 1);
          stamp(cloth(), X + 37 + Math.round(c * 0.8), Y + 34 - Math.round(6 * Math.sin(Math.min(1, c / 12) * 3.14)) + Math.round(Math.max(0, c - 6) ** 2 * 0.09));
          done();
        }
        // The boots.
        s.hoofs.forEach(([bx, by], i) => {
          const f = FLY.find(([h]) => h === i)!;
          const b = age - f[1];
          if (b < 0) return stamp(boot(n === 3 && i > 1 ? -90 : 0), X + bx - 9, Y + by - 10);
          if (b > 60) return;
          const done = his.under(foot - 1);
          stamp(boot((((Math.floor(b / 3) * (f[2] > 0 ? 1 : -1)) % 8) + 8) % 8 * 45), Math.round(X + bx - 9 + b * f[2]), Math.round(Y + by - 10 - b * f[3] + b * b * 0.075));
          done();
        });
        // The mane, and the shades on its nose: off, up, and down on the raised hat; a moment there, and the wind has it.
        const m = age - TOSS;
        if (m < 0) {
          stamp(mane(age < 0 ? (!view.reduced && t % 130 < 18 ? 1 : 0) : Math.floor(age / 6) % 2), X + s.wig[0] - 26, Y + s.wig[1] - 24);
          stamp(glasses(n === 1 ? 0 : n === 2 ? -60 : -36), X + s.head[0][0] - 4 - 13, Y + s.head[0][1] + (n === 1 ? -1 : 2) - 13);
        } else {
          const hat = [24, 8] as const;
          const up = Math.min(1, m / 22);
          const w = m - 62;
          if (m < 22) stamp(loose(Math.floor(m / 4) % 6 * 60), Math.round(X + s.wig[0] + (hat[0] - s.wig[0]) * up) - 22, Math.round(Y + 26 + (hat[1] - 26) * up - Math.sin(up * Math.PI) * 26) - 22);
          else if (w < 0) stamp(loose(0), X + hat[0] - 22, Y + hat[1] - 24 + (m < 27 ? 2 : 0));
          else if (w < 90) stamp(loose(Math.floor(w / 8) % 6 * 60), Math.round(X + hat[0] + w * 0.8 + w * w * 0.012) - 22, Math.round(Y + hat[1] - 24 - w * 0.7 + Math.sin(w * 0.13) * 4) - 22 + 22);
          if (m > 28 && m < 40) star(X + hat[0] + 9, Y - 6, m - 28, 5);
          if (m < 50) {
            const done = his.under(foot - 1);
            stamp(glasses(m < 12 ? -60 : 0), Math.round(X + 8 - m * 0.7) - 13, Math.round(Y + 24 - m * 1.2 + m * m * 0.07) - 13);
            done();
          }
        }
      }
      gull(X + 36, Y + 14, -1, calm ? PLAIN : age - 128, t);
    }
  };
}

// --- What he wears where -------------------------------------------------------------------------------------------------------------------------

/** Slottet's pieces, a flag each, and the balcony, which is no flag's: he goes in by himself, and the rune takes the rest. */
export function hisSlottet(his: His, at: Places, bronze: readonly string[], granite: readonly string[]): ReturnType<NonNullable<LevelDef["art"]["dressed"]>> {
  const [grand, theatre, digs, park, square] = [0, 1, 2, 3, 4];
  const hair = domeHair(his, at.dome);
  const legs = chorus(his, at.theatre);
  const wash = washing(his, at.line);
  const tree = dyedTree(his);
  const horse = rider(his, bronze, granite);
  // Himself: a file of its own (`show/balcony.ts`). Until it is here, or if it does not come, nobody is there.
  let he: Awaited<ReturnType<His["upstairs"]>> | null = null;
  void his.upstairs().then((h) => void (he = h), () => undefined);
  const near = (x: number) => at.street(x) - 5;
  return [
    { name: "dome", flag: grand, at: 1, x: at.dome.cx, y: at.dome.base, half: 130, ends: 170, ahead: hair.ahead, draw: hair.draw },
    { name: "chorus", flag: theatre, at: 1, x: at.theatre.x0 + 80, y: at.theatre.base, half: 170, ends: 180, ahead: legs.ahead, draw: legs.draw },
    { name: "washing", flag: digs, at: 1, x: (at.line.high.x0 + at.line.high.x1) / 2, y: at.line.high.y0, half: 160, ends: wash.ends, ahead: wash.ahead, draw: wash.draw },
    { name: "tree", flag: park, at: 0.4, own: true, x: 2462, y: near(2462), half: 110, ends: tree.ends, ahead: tree.ahead, draw: tree.draw },
    { name: "horse", flag: square, at: 0.4, own: true, x: 3204, y: near(3204), half: 130, ends: horse.ends, ahead: horse.ahead, draw: horse.draw },
    {
      name: "balcony", flag: square + 1, at: 1, late: true, x: at.balcony.x, y: at.balcony.y, half: 60, ends: 20,
      get ahead() {
        return he?.ahead ?? [];
      },
      draw(x: number, y: number, age: number, t: number, me: { x: number; y: number }) {
        if (he?.draw(x, y, age, t, me, at.balcony.rail)) his.heard.x = x + 13;
      }
    }
  ];
}
