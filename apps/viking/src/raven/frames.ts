import { frame, type Frame, type Piece } from "@larshansen/pixelkit/frames";
import { INK, PALETTE } from "@larshansen/pixelkit/palette";

// The raven as he sits and flies in a level (order 150, ADR 0136): the one of the story's pages (`page/ravens.ts`), small. He is broad and low, his
// flat heavy head sunk in his shoulders, a deep hooked bill, a beard, a pale eye. Half as large again as a crow, and he sits, where a crow is always
// on the wing. All of him is drawn looking right, with his feet at y = `FEET` and the middle of them at x = `MID`.
//
//   k his black   d black with a little light in it   s the blue-violet sheen   S its light   g the bill   G its light   W the eye   e its black
//   m the inside of the bill

const INKS: Record<string, string> = { k: PALETTE.raven, d: "#2b2b40", s: "#454b74", S: "#7079ab", g: "#55525c", G: PALETTE.ravenBeak, W: PALETTE.ravenEye, e: INK, m: "#8a4a52", c: "#3a3842" };
export const FEET = 17;
export const MID = 9;
/** What he is turned about when he looks the other way. */
export const WIDE = 2 * MID + 1;

const make = (name: string, ...p: Piece[]): Frame => frame(`the raven, ${name}`, INKS, ...p);

// --- His bodies: from the shoulders down ------------------------------------------------------------------------------------------------
/** As he always sits: low, his weight on both feet, his back a long slope. */
const BODY: Piece = [[
  "......kSsskkkk....",
  ".....kSssskkkkk...",
  "....kSsssdkkkdk...",
  "...kSssssdkkdkk...",
  "...kssssdkkkkk....",
  "..kksssdkkkkkk....",
  "..kkssddkkkkk.....",
  ".kkksddkkkkk......",
  ".kkkkkkkkkk.......",
  "kkk..ckkck........",
  "kk....c..c........",
  "k.....cc.cc......."
], 0, 5];
/** Drawn up tall: he wants something, or he has heard something. */
const TALL: Piece = [[
  ".......kSskkk.....",
  "......kSsskkkk....",
  "......kSsskkkk....",
  ".....kSsssdkkdk...",
  ".....kSsssdkdkk...",
  "....kSssssdkkkk...",
  "....kssssdkkkk....",
  "...kksssdkkkkk....",
  "...kkssddkkkk.....",
  "..kkksddkkkk......",
  "..kkkkkkkkk.......",
  ".kkk..ckkck.......",
  ".kk....c..c.......",
  ".k.....cc.cc......"
], 0, 3];
/** Every feather out and his head down among them: he has been left sitting. */
const HUFFED: Piece = [[
  "....k.kSskk.k.k...",
  "...kkkSssskkkkk...",
  "..k.kSssssdkkkkk..",
  "..kkSssssdkkkkk...",
  ".k.kssssddkkkkkk..",
  ".kkkssssdkkkkkk...",
  "..kksssddkkkkkkk..",
  ".kkkkssdkkkkkkk...",
  ".kkkkkkkkkkkkk.k..",
  "kkk.kkckkckkk.....",
  "kk....c..c........",
  "k.....cc.cc......."
], 0, 5];
/** Flat down on his perch, for something over him. */
const FLAT: Piece = [[
  "....kkSSsskkkkk...",
  "...kSsssssdkkkkk..",
  "..kSssssssdkkkkk..",
  "..kksssssdkkkkkk..",
  ".kkkkssddkkkkkk...",
  "kkkkkkkkkkkkkk....",
  "kkk...cc.cc......."
], 0, 10];
/** One wing let down, his bill in it. */
const WINGOUT: Piece = [[
  "......kSsskkkk....",
  ".....kSssskkkkk...",
  "....kSsssskkkkk...",
  "...kSsssssskkkk...",
  "..kkSssssssskk....",
  "..kkdsssssssk.....",
  "..kkkdsssdsk......",
  ".kkkkkdsdkk.......",
  ".kkkkkkdkk........",
  "kkk..ckkck........",
  "kk....c..c........",
  "k.....cc.cc......."
], 0, 5];

/** Leaned out over his own feet to see what somebody is, or what a wall has in it. */
const LEANED: Piece = [[
  "......kkkkkk......",
  "....kkSssskkkk....",
  "..kkSsssssskkkk...",
  ".kkSsssssdkkkkkk..",
  "kkkssssddkkdkkk...",
  "kkkkkkkkkkkkkk....",
  "kk..kkkkkkkk......",
  "k....kkkkk........",
  ".....ck.ck........",
  "......c..c........",
  "......cc.cc......."
], -1, 6];
/** A wing up out of the water, and down in it (order 152). */
const WINGUP: Piece = [[
  "k..k..k....",
  "kk.kk.kk...",
  ".kkkskkkk..",
  "..kkSsskk..",
  "...kkSsssk.",
  "....kkSssk.",
  ".....kkssk."
], 0, 3];
const WINGIN: Piece = [[
  "...kkSssk..",
  "..kkSssskk.",
  ".kkSssskk..",
  "kkkssskkk..",
  "kk.kkkk....",
  "k..kk......"
], -2, 9];

/** As small as he can be made: in a chair that is too large, with nobody to look at him. */
const SMALL: Piece = [[
  "....kkSskkk.......",
  "...kSssskkkkk.....",
  "..kSssssdkkkkk....",
  "..kssssddkkdkk....",
  "..kkssddkkkkkk....",
  ".kkkkkdkkkkkk.....",
  ".kkkkkkkkkkkk.....",
  "kkk.kcckcck......."
], 0, 9];

// --- His heads laid at the shoulders -----------------------------------------------------------------------------------------
const HEADS = {
  level: [
    "..kkkk.......",
    ".kSskkkk.....",
    "kSskkkkggg...",
    "kskkkWegggGg.",
    "kkkkkWWkgggGg",
    "kkkkkkkkcccgG",
    "kkkdkkkkcc..g",
    ".kkdkkk......"
  ],
  /** The same with the lid down. */
  shut: [
    "..kkkk.......",
    ".kSskkkk.....",
    "kSskkkkggg...",
    "kskkkkkgggGg.",
    "kkkkkSSkgggGg",
    "kkkkkkkkcccgG",
    "kkkdkkkkcc..g",
    ".kkdkkk......"
  ],
  /** The lid half down: he has seen this before. */
  dry: [
    "..kkkk.......",
    ".kSskkkk.....",
    "kSskkkkggg...",
    "kskkkSSgggGg.",
    "kkkkkWekgggGg",
    "kkkkkkkkcccgG",
    "kkkdkkkkcc..g",
    ".kkdkkk......"
  ],
  down: [
    "..kkkk.......",
    ".kSskkkk.....",
    "kSskkkkkk....",
    "kskkkWWkgg...",
    "kkkkkWekggg..",
    "kkkkkkkkgggG.",
    ".kkdkkkccggG.",
    "..kkkk..ccgG.",
    "..........gG."
  ],
  up: [
    "..........gg.",
    "..kkkk..ggGg.",
    ".kSkkkggggGg.",
    "kSskWegggcc..",
    "kskkWWkgcc...",
    "kskkkkkk.....",
    "kkkkkkk......",
    "kkkkkkk......"
  ],
  /** His bill to the sky, and open. */
  call: [
    ".........gg..",
    ".......ggGg..",
    "..kkk.ggGm..c",
    ".kSkkkggmm.cc",
    "kSkWekgmmccc.",
    "kSkWWkkmccc..",
    "kskkkkkkcc...",
    "kkkkkkkk.....",
    "kkkkkkkkk.k.."
  ],
  /** On one side, to hear with. */
  tilt: [
    "....kkkk...",
    "..kkSsskk..",
    ".WekkkkSsk.",
    ".WWkkkkkkk.",
    ".kkkgkkkeW.",
    "..kgGgkkWW.",
    "..kgGGgkkk.",
    "...cggGkk..",
    "....ccgk..."
  ],
  /** At us, or at whoever stands before him. */
  front: [
    "...kkkkk...",
    "..kSskSsk..",
    "..kkkkkkk..",
    ".WekkgkkeW.",
    ".WWkgGgkWW.",
    "..kkgGgkk..",
    "..kkgGgkk..",
    "...kggGk...",
    "....kck...."
  ],
  /** Back over his own shoulder. */
  back: [
    ".......kkkk..",
    ".....kkkksSk.",
    "...gggkkkksSk",
    ".gGgggeWkkksk",
    "gGgggkWWkkkkk",
    "Ggccckkkkkkkk",
    "g..cckkkkdkkk",
    "......kkkdkk."
  ],
  backdry: [
    ".......kkkk..",
    ".....kkkksSk.",
    "...gggkkkksSk",
    ".gGgggSSkkksk",
    "gGgggkeWkkkkk",
    "Ggccckkkkkkkk",
    "g..cckkkkdkkk",
    "......kkkdkk."
  ],
  /** Up at something, and his bill a little open: that may be somebody. */
  hopes: [
    "..........gg.",
    "..kkkk..ggGg.",
    ".kSkWWWggGg..",
    "kSskWeWggcm..",
    "kskkWWWgcmc..",
    "kskkkkkkcc...",
    "kkkkkkkk.....",
    "kkkkkkk......"
  ],
  /** Let down between his shoulders: it was not. */
  sunk: [
    "..kkkk.......",
    ".kSskkkk.....",
    "kSskkkkkk....",
    "kskkkSSkg....",
    "kkkkkWekgg...",
    "kkkkkkkkggg..",
    ".kkdkkkcgGg..",
    "..kkkk.ccGg..",
    "........cgG..",
    ".........gG.."
  ],
  /** Turned to one side and to the other: no. */
  no: [
    "...kkkk....",
    "..kSsskkk..",
    ".kkkkkkkkk.",
    ".kkkkgkSSk.",
    ".kkkgGgkek.",
    ".kkkgGggkk.",
    "..kkcgGgk..",
    "...kkcgg..."
  ],
  no2: [
    "....kkkk...",
    "..kkkssSk..",
    ".kkkkkkkkk.",
    ".kSSkgkkkk.",
    ".kekgGgkkk.",
    ".kkggGgkkk.",
    "..kgGgckk..",
    "...ggckk..."
  ],
  /** Down in his own wing. */
  preen: [
    "...kkkkk...",
    "..kkkkSsk..",
    ".kkkkkkSsk.",
    ".gkSSkkksk.",
    "gGgkkkkkkk.",
    "cGggkkkkk..",
    ".cggckkk...",
    "..cg......."
  ]
} as const satisfies Record<string, readonly string[]>;
export type HeadName = keyof typeof HEADS;
const head = (n: HeadName, dx = 0, dy = 0): Piece => [HEADS[n], dx, dy];

/** Sitting. The first number is how far the head is moved, as he is made of two pieces and the lower holds still. */
export const SIT = {
  level: make("looking ahead", BODY, head("level", 7, 0)),
  shut: make("a blink", BODY, head("shut", 7, 0)),
  dry: make("his lid half down", BODY, head("dry", 7, 0)),
  down: make("looking down", BODY, head("down", 8, 1)),
  up: make("looking up", BODY, head("up", 7, 0)),
  tilt: make("his head on one side", BODY, head("tilt", 5, -2)),
  front: make("looking at us", BODY, head("front", 4, -1)),
  back: make("looking back", BODY, head("back", 0, 0)),
  backdry: make("looking back, his lid half down", BODY, head("backdry", 0, 0)),
  preen: make("his bill in his wing", WINGOUT, head("preen", 3, 4)),
  preen2: make("his bill deeper in his wing", WINGOUT, head("preen", 2, 6)),
  /** Drawn up. */
  tall: make("drawn up", TALL, head("level", 7, -2)),
  tallshut: make("drawn up, a blink", TALL, head("shut", 7, -2)),
  tallfront: make("drawn up, looking at us", TALL, head("front", 4, -3)),
  talltilt: make("drawn up, his head on one side", TALL, head("tilt", 5, -4)),
  tallback: make("drawn up, looking back", TALL, head("back", 1, -2)),
  call: make("calling", TALL, head("call", 6, -4)),
  /** Put out. */
  huff: make("his feathers out", HUFFED, head("dry", 7, 1)),
  huffshut: make("his feathers out, a blink", HUFFED, head("shut", 7, 1)),
  huffback: make("his feathers out, looking back", HUFFED, head("backdry", -1, 1)),
  huffaway: make("his feathers out, looking away", HUFFED, head("dry", 8, 1)),
  /** Order 151: leaned out; no; listening up; in the chair. */
  lean: make("leaned out to see", LEANED, head("level", 8, 6)),
  leanshut: make("leaned out, a blink", LEANED, head("shut", 8, 6)),
  no: make("no", BODY, head("no", 4, -1)),
  no2: make("no, the other way", BODY, head("no2", 5, -1)),
  hopes: make("drawn up, his bill up and open", TALL, head("hopes", 6, -3)),
  sunk: make("his head let down", BODY, head("sunk", 7, 3)),
  small: make("small", SMALL, head("down", 6, 5)),
  smalldry: make("small, his lid half down", SMALL, head("dry", 6, 5)),
  smallshut: make("small, his eyes shut", SMALL, head("shut", 6, 5)),
  smallup: make("small, looking up", SMALL, head("level", 6, 4)),
  /** Order 152: he bathes. His face in it; a wing up, a wing in; and he has been seen, wet through. */
  dips: make("his face in the water", FLAT, head("sunk", 8, 7)),
  splash: make("bathing, a wing up", FLAT, head("shut", 8, 6), WINGUP),
  splash2: make("bathing, a wing in the water", FLAT, head("shut", 8, 7), WINGIN),
  wet: make("wet through, looking at us", HUFFED, head("front", 4, 0)),
  talldry: make("drawn up, his lid half down", TALL, head("dry", 7, -2)),
  /** Flat, for something over him. */
  flat: make("flat on his perch", FLAT, head("level", 8, 7)),
  flatup: make("flat on his perch, one eye up", FLAT, head("up", 8, 5))
} as const;
export type Sit = keyof typeof SIT;

// --- In the air -------------------------------------------------------------------------------------------------------------------------
const AIR: Piece = [[
  "................kkkk......",
  "kkk......kkkkkkkSskkkggg..",
  "kkkkkkkkkssssskkkkWegggGg.",
  ".kkkkkkdsssdkkkkkkWWkgggGg",
  "..kkkkkkkkkkkkkkkkkkcccc.g",
  ".......kkkkkkkkkkkdk......"
], 0, 9];
/** Where his middle is as he flies, in the air's drawings. */
export const AIR_MID = [12, 12] as const;
export const FLY = [
  make("on the wing, wings up", AIR, [["..k..k..k..........", "..kk.kk.kk.........", "...kkkkkkkk........", "...kkskkskkk.......", "....kkskkskkk......", ".....kksskksskk....", "......kkSsskssk....", ".......kkSsssssk...", "........kkSsssskk..", ".........kkSssskk.."], 0, 0]),
  make("on the wing, wings out", AIR, [["......kkkkkkkkkk...", "...kkkkssssssskkk..", ".kkkkksssSSSsssskk.", "k.kkkkksssssssskk..", ".k.k.kkkkkkkkkk...."], 0, 9]),
  make("on the wing, wings down", AIR, [["......kkSsssskkk...", ".....kkSssssskk....", "....kkSssksskk.....", "....kkskkskkk......", "...kkskkskkk.......", "...kkkkkkkk........", "..kk.kk.kk.........", "..k..k..k.........."], 0, 11]),
  make("on the wing, wings coming up", AIR, [["..k..k.............", "..kk.kkkkk.........", "...kkkkksskkk......", "....kkkkssSsskkk...", "......kkkSSssssskk.", "........kkSsssskk.."], 0, 6])
] as const;
/** Coming down on something: his wings up and open, his feet before him. */
export const LAND = make("coming down", [[
  ".k..k..k..........",
  ".kk.kkkk..........",
  "..kkkkkkk.........",
  "...kkskkk..kkk....",
  "....kSsskkkSskkgg.",
  ".....kSsskkkWeggGg",
  "......kSskkkWWkggG",
  ".......kSkkkkkcc.g",
  "......kkkkkkkkk...",
  ".....kkkkkkkkk....",
  "....kkkkkkkkk.....",
  "...kkkkkkkkk......",
  "..kkkkkkkkcc......",
  ".kkkk....c..c.....",
  "kkk......c..cc....",
  "kk................"
], 0, 0]);
/** About to go: down on his legs, his bill where he is going. */
export const CROUCH = make("about to go", FLAT, head("level", 8, 8));

/** All of him, for the sheets and the tests. */
export const ALL: readonly Frame[] = [...Object.values(SIT), ...FLY, LAND, CROUCH];
