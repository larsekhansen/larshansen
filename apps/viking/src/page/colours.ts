import { ENEMY as E } from "@larshansen/pixelkit/palette";
import { hex, mix, type Ink } from "./ink";

// The page's colours (order 147): the level's own evening, its night lane, the ravens' black and Loki's neon, as the game has them. The hill's
// are written out here, not fetched with Ekeberg's file; `page.test.ts` holds them to the swatches they are taken from.

/** The game's near-black for a line, and the dark round the frames. */
export const LINE = hex("#141018");
export const DARK = hex("#0c0a10");
export const PAPER = hex("#f4efe4");

/** Munch's five bands (`swatches/hill.ts`), the evening they stand on, and the light that burns in them (`levels/ekeberg.ts`). */
export const HILL_BANDS = ["#9d4c4b", "#ad5954", "#b68870", "#bea571", "#ad5954"] as const;
export const HILL_FJORD = "#3d4260";
export const HILL_RAIL = "#2f3438";
export const FIRE = hex("#ffcfae");
export const DUSK = hex("#5a4868");
export const VIOLET = hex("#3a2f4e");
export const NIGHT = hex("#221b30");
export const LAMP = hex("#ffd98a");

/** A raven's own: `raven`, `ravenBeak` and `ravenEye` of the palette, and the blue-violet sheen the maze's portrait drew out of them. */
export const BLACK = hex("#17141a");
export const DEEP = hex("#0b090e");
export const DIM = hex("#262638");
export const SHEEN = hex("#3f4468");
export const BRIGHT = hex("#7079ab");
export const BILL = hex("#3a3842");
export const BILL_LIT = hex("#8f897d");
export const PALE_EYE = hex("#d9d4c8");
export const GOLD_EYE = hex("#d99a3a");
export const LID = hex("#a9b4c4");
export const MOUTH = hex("#5a2a38");

export const neon = {
  hot: hex(E.hotPink),
  magenta: hex(E.magenta),
  plum: hex(E.plumDark),
  lime: hex(E.lime),
  pale: hex(E.pale),
  pink: hex(E.pink),
  amber: hex(E.amber),
  orange: hex(E.orange),
  line: hex(E.line),
  purple: hex(E.purple),
  purpleDark: hex(E.purpleDark)
} as const;

/** What a bird is drawn with under one light: from its deepest black to the edge the light catches. */
export interface Plumage {
  deep: Ink;
  black: Ink;
  dim: Ink;
  sheen: Ink;
  bright: Ink;
  /** The light on its edge, and where it comes from (a direction on the picture, to the light). */
  rim: Ink;
  light: readonly [number, number];
  bill: Ink;
  billLit: Ink;
  lid: Ink;
}
export const plumage = (rim: Ink, light: readonly [number, number], over?: Ink, much = 0): Plumage => {
  const c = (i: Ink) => (over ? mix(i, over, much) : i);
  return { deep: c(DEEP), black: c(BLACK), dim: c(DIM), sheen: c(SHEEN), bright: c(BRIGHT), rim, light, bill: c(BILL), billLit: c(BILL_LIT), lid: c(LID) };
};
