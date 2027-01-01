// Where a talk stands on a screen (order 150, ADR 0137): two faces, the words between them, and the place they are in still seen, with the two of them
// in it. In the pixels of the talk's own plate, `scale` of the screen's each. As it is drawn the raven has the left and the viking the right; as they
// stand in the street it is mostly the other way, and then the page turns the plate over (`talk.ts`).

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}
export interface Set {
  scale: number;
  w: number;
  h: number;
  /** Both faces are as large as this. */
  raven: Rect;
  viking: Rect;
  /** The middle of the balloon, the widest its words may be, the pixels of a letter's cell, and where its tail ends for each who speaks. */
  words: { x: number; y: number; most: number; cell: number; raven: readonly [number, number]; viking: readonly [number, number] };
  /** Where one picture of the two of them stands in place of the faces (order 155), and the small word in it: its middle, and his bill. */
  near: Rect & { word: readonly [number, number]; bill: readonly [number, number] };
}
/** The picture there: as large as there is room for in `r`, in its own shape, against its `side` or in its middle. */
const nearIn = (r: Rect, side: 0 | 1): Set["near"] => {
  const u = Math.min(r.w / 344, r.h / 160);
  const [w, h] = [Math.round(344 * u), Math.round(160 * u)];
  const [x, y] = [Math.round(r.x + ((r.w - w) / 2) * side), Math.round(r.y + ((r.h - h) / 2) * side)];
  return { x, y, w, h, word: [x + 152 * u, y + 22 * u], bill: [x + 152 * u, y + 64 * u] };
};

/** `w`, `h`: the screen in CSS pixels. `ground`: how far down it the street is that they stand in; `bar`: the rows of the page's bar; `cell`: a letter's cell in the game's bubbles, in the screen's own pixels. */
export function setFor(o: { w: number; h: number; dpr: number; ground: number; bar: number; cell: number }): Set {
  // A phone's width is 360 of them. Upright on a larger screen as many as there is room for under the street.
  const wide = Math.max(1, Math.round((Math.min(o.w, o.h) * o.dpr) / 360));
  const room = Math.floor(((o.h - o.ground) * o.dpr) / 242);
  const scale = o.h > o.w && room > 1 ? Math.min(wide, room) : wide;
  const css = scale / o.dpr;
  const [w, h] = [Math.ceil(o.w / css), Math.ceil(o.h / css)];
  const [ground, bar] = [o.ground / css, o.bar / css];
  const cell = Math.max(2, Math.min(5, Math.round(o.cell / scale)));
  const M = 8;
  if (w > h) {
    // On its side: a face in each upper corner, clear of the thumbs, and the words between them, over the two in the street.
    const fw = Math.round(Math.min(166, w * 0.28, (h - bar) * 0.56));
    const fh = Math.round(fw * 0.95);
    const middle = w / 2;
    const out = Math.min(middle - M, fw + 190);
    const y = Math.round(bar + M);
    const [rx, vx] = [Math.round(middle - out), Math.round(middle + out - fw)];
    // In two lines rather than one long one: under them the two of them stand in the street.
    const most = Math.max(90, Math.min(100 * cell, vx - rx - fw - 56));
    return {
      scale, w, h,
      raven: { x: rx, y, w: fw, h: fh },
      viking: { x: vx, y, w: fw, h: fh },
      words: { x: Math.round(middle), y: Math.round(y + fh * 0.34), most, cell, raven: [rx + fw * 0.93, y + fh * 0.62], viking: [vx + fw * 0.2, y + fh * 0.72] },
      near: nearIn({ x: rx, y, w: Math.min(344, middle + 20 - rx), h: fh }, 0)
    };
  }
  // Upright: under the street they stand in, over the thumbs' own ground.
  const fw = Math.round(Math.min(190, (w - 2 * M - 6) / 2));
  const talks = 27 + 12 * cell;
  let fh = Math.round(fw * 0.95);
  let y = Math.round(ground + 10 + talks + 14);
  if (y + fh > h - M) (y = Math.max(Math.round(bar + talks + 20), h - M - fh)), (fh = Math.min(fh, h - M - y));
  const rx = Math.round(w / 2 - 3 - fw);
  const vx = Math.round(w / 2 + 3);
  return {
    scale, w, h,
    raven: { x: rx, y, w: fw, h: fh },
    viking: { x: vx, y, w: fw, h: fh },
    words: { x: Math.round(w / 2), y: Math.round(y - 14 - talks / 2), most: Math.min(w - 44, 330), cell, raven: [rx + fw * 0.8, y + fh * 0.3], viking: [vx + fw * 0.24, y + fh * 0.66] },
    near: nearIn({ x: rx, y, w: vx + fw - rx, h: fh }, 1)
  };
}
