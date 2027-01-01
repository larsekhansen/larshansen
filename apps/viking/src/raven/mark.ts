// The small mark that says that what is said waits for a press (order 156): a key with a point on it, at the balloon's lower edge. It neither moves nor
// blinks. In cells, for a talk's balloon (`panel.ts`) and for the corner of a page over a level (`page/over.ts`).

const KEY = [
  ".#########.",
  "#ooooooooo#",
  "#ooooooooo#",
  "#oo#####oo#",
  "#ooo###ooo#",
  "#oooo#oooo#",
  "#ooooooooo#",
  "#ooooooooo#",
  "#---------#",
  ".#########."
];
const INKS: Record<string, string> = { "#": "#141018", o: "#fffcf6", "-": "#b9b3c4" };
/** With its middle in (x, y), `u` pixels a cell. */
export function drawMark(g: CanvasRenderingContext2D, x: number, y: number, u: number) {
  const [x0, y0] = [Math.round(x - (KEY[0].length * u) / 2), Math.round(y - (KEY.length * u) / 2)];
  KEY.forEach((row, j) =>
    [...row].forEach((c, i) => {
      if (!INKS[c]) return;
      g.fillStyle = INKS[c];
      g.fillRect(x0 + i * u, y0 + j * u, u, u);
    })
  );
}
