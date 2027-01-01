import { frame, type Frame, type Piece } from "@larshansen/pixelkit/frames";
import { INK, PALETTE } from "@larshansen/pixelkit/palette";
import { FEET } from "./frames";

// His brother as he sits in a chair at the end of a deck (order 153), small: narrower than ours and quicker, a thinner bill, feathers on his crown that will not
// lie down, and an eye that is amber where ours is pale (`page/ravens.ts` has him large). Drawn looking right, on the same feet as ours (`frames.ts`).

const INKS: Record<string, string> = { k: PALETTE.raven, d: "#2b2b40", s: "#454b74", S: "#7079ab", g: "#55525c", W: "#f0a63a", e: INK, c: "#3a3842" };
const make = (name: string, ...p: Piece[]): Frame => frame(`his brother, ${name}`, INKS, ...p);

const BODY: Piece = [[
  "....kSkk...",
  "...kSskkk..",
  "..kSsdkkk..",
  "..kssdkkk..",
  ".kksddkk...",
  ".kkkkkk....",
  "kk.c.c.....",
  "k..cccc...."
], 1, 9];
const HEAD = [
  ".k.k....",
  ".kkkk...",
  "kkkkkk..",
  "kkkWekgg",
  "kSkkkkg.",
  ".kkkkk.."
];
const TIPPED = [
  "...k.k..",
  "..kkk...",
  ".kkkkk..",
  "kkkWek..",
  "kkkkkkgg",
  ".Skkk.g."
];
export const BROTHER = {
  sits: make("he sits", BODY, [HEAD, 5, 4]),
  tips: make("his head on one side", BODY, [TIPPED, 5, 4]),
  up: make("he has seen who comes", BODY, [HEAD, 5, 3])
} as const;
/**
 * Propped up in a chair, dead (order 157): nobody sits like that who has sat down himself. His back is against the chair's, and not one thing in him holds: his
 * head has gone over the edge of his breast and hangs by the neck, bill straight down, his crown's feathers after it; a wing has come open and hangs down past the
 * seat; his feet stick out over the edge of it, side by side, and touch nothing. (0, 13) is the back corner of the seat. Nothing in him moves till it is over.
 */
export const PROPPED = make("propped up in a chair", [[
  "...kkkk.........",
  "..kSssskkk......",
  ".kSssskkkkkk....",
  ".kSssdkkkkkkk...",
  ".kSsdkkk.kkkkk..",
  ".kssdkkk...kSkk.",
  ".kssdkkk..kkkkk.",
  ".kssdkkk..kcckkk",
  ".kssdkkkk.kkkkkk",
  ".kkddkkkk.kkkk.k",
  "..kkdkkkk..gg.k.",
  "..kkkkkkk..gg..k",
  "...kkkkkcccc....",
  "...kSk....cc....",
  "...ksk....c.....",
  "..kSsk..........",
  "..ksdk..........",
  ".k.dk...........",
  ".k..k..........."
], 0, 0]);
/** The middle of his feet. */
export const BROTHER_MID = 5;
export { FEET };
