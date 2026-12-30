import { DUSK, FIRE, HILL_BANDS, LINE, NIGHT, VIOLET, neon } from "./colours";
import { Pen, Plate, Shape, hex, mix, type Ink } from "./ink";
import { inkOf, width } from "../render/letters";

// Loki's tour poster (order 147): Oslo crossed out, then Bergen, then everywhere else. It hangs by its top edge, so it says which way the wind blows and
// how hard, and when there is none. That is what it is for: nobody says that the wind has stopped.

type Lang = "nb" | "en";
/** What stands on it (`see` in `docs/games/story/script.json`: "Oslo er strøket over, så står det Bergen, så alle andre steder"). */
export const PLACES: Record<Lang, readonly string[]> = { nb: ["OSLO", "BERGEN", "ALLE ANDRE", "STEDER"], en: ["OSLO", "BERGEN", "EVERYWHERE", "ELSE"] };

export const SHEET = { w: 84, h: 132 };
/** The sheet itself, flat: his hair and shades at the top, the places under. */
function sheet(lang: Lang, c: (i: Ink) => Ink): Plate {
  const p = new Plate(SHEET.w, SHEET.h, c(mix(neon.purpleDark, NIGHT, 0.45)));
  const pen = new Pen(p, SHEET.w / 2, 30);
  const hot = c(neon.hot);
  for (let k = 0; k < 17; k++) {
    const a = -Math.PI * 1.12 + (k / 16) * Math.PI * 1.24;
    const r = 25 + (k % 2) * 7 + (k === 4 || k === 12 ? 6 : 0);
    pen.fill([[Math.cos(a - 0.12) * 13, Math.sin(a - 0.12) * 13 + 4, 1], [Math.cos(a) * r, Math.sin(a) * r + 4, 1], [Math.cos(a + 0.14) * 13, Math.sin(a + 0.14) * 13 + 4, 1]], k % 3 === 1 ? c(neon.magenta) : hot);
  }
  pen.fill([[-15, 4], [0, -14], [15, 4], [0, 9]], hot);
  pen.fill([[-15, 3, 1], [0, 5], [15, 3, 1], [12, 11], [4, 10], [0, 7], [-4, 10], [-12, 11]], c(LINE));
  pen.stroke([[-10, 9], [-7, 5]], 1, c(FIRE));
  pen.stroke([[6, 9], [9, 5]], 1, c(FIRE));
  let y = 52;
  PLACES[lang].forEach((name, k) => {
    // Two pixels a cell while they fit, as on a tour poster: the next place large, the rest of the world small.
    const cell = width(name) * 2 <= SHEET.w - 8 ? 2 : 1;
    const x = Math.round((SHEET.w - width(name) * cell) / 2);
    inkOf(name, (px, py) => {
      for (let j = 0; j < cell; j++) for (let i = 0; i < cell; i++) p.set(x + px * cell + i, y + (py - 2) * cell + j, c(k ? hex("#fff0cc") : mix(hex("#fff0cc"), neon.purpleDark, 0.25)));
    });
    if (!k) {
      const mark = new Pen(p, 0, 0);
      mark.stroke([[x - 6, y + 11], [SHEET.w / 2, y + 6], [x + width(name) * cell + 6, y + 2]], [1.4, 2.4, 1.2], c(neon.lime));
    }
    y += (cell === 2 ? 22 : 12) + (k ? 0 : 2);
  });
  for (let x = 0; x < SHEET.w; x++) for (const yy of [2, SHEET.h - 3]) p.set(x, yy, hot);
  return p;
}

/**
 * The poster hung by its top edge from (x, y) to the right by `u` times its width. `wind` 0: straight down. Over 0 it is blown out toward the left, its
 * foot highest, and waves run down it; the folds show which way.
 */
export function poster(plate: Plate, x: number, y: number, u: number, wind: number, lang: Lang, o: { over?: Ink; much?: number; beat?: number } = {}): Shape {
  const c = (i: Ink) => (o.over ? mix(i, o.over, o.much ?? 0) : i);
  const s = sheet(lang, c);
  const beat = o.beat ?? 0;
  const at = (a: number, b: number): [number, number, number] => {
    // a across, b down the sheet, 0 to 1. The further from the bar, the more the wind has it.
    const lift = wind * b;
    const wave = Math.sin(b * 7.5 + a * 1.6 + beat) * wind * b * 9;
    const w = SHEET.w * u;
    const h = SHEET.h * u;
    const turn = lift * 1.05;
    return [x + a * w * (1 - lift * 0.16) - Math.sin(turn) * h * b * 0.92 + wave * 0.35 * u, y + Math.cos(turn) * h * b * 0.98 + a * lift * 15 * u + wave * u + (wind ? 0 : Math.sin(a * 9) * 0.8 * b), Math.cos(b * 7.5 + a * 1.6 + beat) * wind];
  };
  const out = new Shape(Math.floor(x - SHEET.h * u - 12), Math.floor(y - 30), Math.ceil((SHEET.w + SHEET.h) * u + 24), Math.ceil(SHEET.h * u + 60));
  const k = Math.max(1, Math.ceil(u * 1.5));
  for (let j = 0; j < SHEET.h * k; j++)
    for (let i = 0; i < SHEET.w * k; i++) {
      const [px, py, slope] = at(i / (SHEET.w * k), j / (SHEET.h * k));
      let ink = s.px[Math.floor(j / k) * SHEET.w + Math.floor(i / k)];
      if (slope > 0.35) ink = mix(ink, NIGHT, 0.32);
      else if (slope < -0.45) ink = mix(ink, FIRE, 0.18);
      const [qx, qy] = [Math.round(px), Math.round(py)];
      plate.set(qx, qy, ink);
      if (qx >= out.x0 && qy >= out.y0 && qx < out.x0 + out.w && qy < out.y0 + out.h) out.a[(qy - out.y0) * out.w + qx - out.x0] = 1;
    }
  const pen = new Pen(plate, x, y, u);
  pen.stroke([[-5, -1], [40, -1], [SHEET.w + 5, -1]], 3, c(mix(hex(HILL_BANDS[1]), LINE, 0.72)));
  for (const a of [4, SHEET.w - 4]) pen.stroke([[a, -4], [a, 3]], 1.4, c(mix(DUSK, FIRE, 0.4)));
  return out;
}

export { VIOLET };
