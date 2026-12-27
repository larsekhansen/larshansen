import { view } from "@larshansen/pixelkit/paint";
import { ENEMY as E } from "@larshansen/pixelkit/palette";
import type { Frame } from "../alive/frames";
import type { LevelDef } from "./types";

// What Loki has done to Østensjøvannet (order 141, ADR 0120): he has put on a ballet round the whole lake, from the seats to the scenery, with nobody
// in it but himself. It is a nature reserve in spring, and those who live there build. At each flag the ring wakes some of them, and they take what
// they can use and go off with it: the wigs from his audience, his tutus one by one, the curtain, the end of his skirt, and at last the painted
// sunrise, which had the real one behind it. Nobody is angry with him; they have not noticed that it was a ballet.

type His = Parameters<NonNullable<LevelDef["art"]["dressed"]>>[0];
type Worn = ReturnType<NonNullable<LevelDef["art"]["dressed"]>>[number];
type Pix = ReturnType<His["pix"]>;
type Art = readonly string[];

const rnd = (i: number, k: number) => {
  const v = Math.sin(i * 91.7 + k * 217.3) * 43758.5453;
  return v - Math.floor(v);
};
/** On its side a phone shows half as much over the lane, and twice as much along it. */
const upright = () => view.h > view.w;

// --- The colours: his, and the lake's own ---------------------------------------------------------------------------------------------------------

const INK: Record<string, string> = {
  // His.
  H: E.hotPink, h: E.magenta, P: E.plumLight, p: E.plum, D: E.plumDark, L: E.lime, l: E.poison, K: E.line, U: E.purple, u: E.purpleDark, F: E.pale, f: E.pink, A: E.amber, a: E.orange, M: E.white, m: E.whiteShade,
  q: "#ffb6e4", Q: "#f07cc8", T: "#9fd4ee",
  // The birds'.
  g: "#2f6a48", G: "#47885f", y: "#d9b64a", Y: "#ead9a4", o: "#e0944a", O: "#c4743a", w: "#fbf4e2", W: "#d6d0c4", b: "#b9b6aa", B: "#a2988a", c: "#7a4f42", C: "#96664f", n: "#84796b", N: "#c6baa6", d: "#5c564e", e: "#1c1c20", t: "#33343c",
  s: "#4a6fa8", v: "#6b7480", V: "#8b939e", x: "#4d3d34", X: "#7a604a", r: "#b2603a", R: "#dc8f4e", i: "#ffe68a", I: "#dcb858",
  z: "#2c2636", j: "#d99a94", J: "#ffdf9e",
  // The reeds and twigs.
  1: "#6d7a4a", 2: "#8c9a5c", 3: "#4e5a3a", 4: "#a88f5a", 5: "#7f6a44", 6: "#5c4c34"
};

// --- The birds, a letter a pixel, facing right -------------------------------------------------------------------------------------------------------

/** On the wing: its wings up, half way, down (and half way again). */
const FLY = {
  drake: [
    [".......wW............", "......wWWn...........", "......wWWn...........", ".....wWWWn...........", ".....wWWWn......gGg..", "tt...sWWWn.....ggegYy", ".twbbbbWWWbbbwwgGGyyy", "..wwbbbbWbbccCwgg....", "...wwbbbbbcccc.......", ".....wwwwwcc.........", "......o.o............"],
    [".....................", ".....................", ".....................", ".....................", "................gGg..", "tt.............ggegYy", ".twbbbbbbbbbbwwgGGyyy", "..wWWWWWWWWnccCwgg...", ".wWWWWWWWnnbccc......", ".ssWWWWnnwwwcc.......", "...nnn.o.o..........."],
    [".....................", ".....................", ".....................", ".....................", "................gGg..", "tt.............ggegYy", ".twbbbbbbbbbbwwgGGyyy", "..wwbbWWWWWbccCwgg...", "...wwbWWWWWccc.......", ".....wWWWWn..........", ".....wWWWn...........", ".....sWWWn...........", "......wWn............", "......wn............."]
  ],
  hen: [
    [".......iI............", "......iIIn...........", "......iIIn...........", ".....iIIIn...........", ".....iIIIn......XxX..", "II...sIIIn.....XxexRo", ".IXRXRXIIIRXRXRXXRRoo", "..RXRXRXIXRXRXRXX....", "...RRXRXRXRXRX.......", ".....IIIIIRR.........", "......o.o............"],
    [".....................", ".....................", ".....................", ".....................", "................XxX..", "II.............XxexRo", ".IXRXRXRXRXRXRXXRRooo", "..iIIIIIIIInXRXRXX...", ".iIIIIIIInnXRXR......", ".ssIIIInnIIIRR.......", "...nnn.o.o..........."],
    [".....................", ".....................", ".....................", ".....................", "................XxX..", "II.............XxexRo", ".IXRXRXRXRXRXRXXRRooo", "..RXRXIIIIIRXRXRXX...", "...RRXIIIIIXRX.......", ".....iIIIIn..........", ".....iIIIn...........", ".....sIIIn...........", "......iIn............", "......in............."]
  ],
  gull: [
    ["....t................", "....tW...............", ".....wV..............", ".....wVV.............", "......wVV............", "......wVVV......xXx..", "ww.....wVVVwwwwxxexO.", ".wwwwwwwVVwwwwwwxxxOO", "..wwwwwwwwwwwwww.....", ".....wwwwwww........."],
    [".....................", ".....................", ".....................", ".....................", ".....................", "................xXx..", "ww..........wwwxxexO.", ".wwVVVVVVVVwwwwwxxxOO", "ttVVVVVVVVwwwwww.....", ".twwwwwwwwwww........"],
    [".....................", ".....................", ".....................", ".....................", ".....................", "................xXx..", "ww..........wwwxxexO.", ".wwwwwVVVVwwwwwwxxxOO", "..wwwwVVVVwwwwww.....", "......VVVVwww........", ".....wVVV............", ".....wVV.............", "....tV...............", "....t................"]
  ],
  goose: [
    ["..........nN.................", "..........nNN................", "..........nNNN...............", "..........nnNNN..............", "...........nNNNN.............", "...........nnNNNN............", "............nNNNNN......BBB..", "ww..........nnNNNNN...BBBBeoo", ".wwBBNBNBNBNBnNNNNBBBBBBBBooo", "..wwNBNBNBNBNBNNNBBBBBBB.....", "....wbbNBNBNBBBBBBB..........", "......wwbbbbbbbb.............", "..........o.o................"],
    [".............................", ".............................", ".............................", ".............................", ".............................", ".............................", "........................BBB..", "ww....................BBBBeoo", ".wwBBNBNBNBNBNBNBBBBBBBBBBooo", "..wNNNNNNNNNNNBNBBBBBBBB.....", ".NNNNNNNNNNNbBBBBBB..........", "nnNNNNNnnwwbbbbb.............", ".nnnnn....o.o................"],
    [".............................", ".............................", ".............................", ".............................", ".............................", ".............................", "........................BBB..", "ww....................BBBBeoo", ".wwBBNBNBNBNBNBNBBBBBBBBBBooo", "..wwNBNNNNNNNBNBBBBBBBBB.....", "....wbNNNNNNBBBBBBB..........", "......NNNNNbbbbb.............", "......nNNNN..................", "......nNNN...................", ".......nNN...................", ".......nN....................", "........n...................."]
  ],
  thrush: [
    ["....iC.......", "....iCC......", ".....CCC.....", ".....CCCVV...", "tt.VVCCCVeV..", ".tVVCCCCVVVYy", "...iiCiIII...", "....iiiii...."],
    [".............", ".............", ".............", "........VV...", "tt.VVCCCVeV..", ".tVVCCCCVVVYy", "...CCCCIII...", "..iCCiiii....", "..iC........."]
  ]
} as const satisfies Record<string, readonly Art[]>;
type Flier = keyof typeof FLY;
/** The row of its picture its body's middle is on. */
const BODY: Record<Flier, number> = { drake: 7, hen: 7, gull: 7, goose: 9, thrush: 5 };
/** Sitting, swimming, standing. */
const BIRD = {
  drakeAsleep: [".....gGGg......", "tt..bgGGgbbb...", ".tbbbbyyybbbcc.", ".wbbbbbbbbbcccc", ".wwbbbbbbbbccc.", "...wwwwwwwwc..."],
  drakeUp: ["..........gGg..", ".........gGegYy", ".........gGGyyy", "..........ww...", "tt...bbbb.cc...", ".tbbbbbbbbccc..", ".wbbbbbbbbbccc.", ".wwbbbbbbbbccc.", "...wwwwwwwwc..."],
  henAsleep: [".....XxxX......", "II..RXxXxRXR...", ".IXRXRRRoRXRX..", ".RXRXRXRXRXRXR.", ".IRXRXRXRXRXR..", "...IIRIRIRI...."],
  henUp: ["..........XxX..", ".........XxexRo", ".........XXXRoo", "..........RX...", "II...RXRX.RX...", ".IXRXRXRXRXRX..", ".RXRXRXRXRXRXR.", ".IRXRXRXRXRXR..", "...IIRIRIRI...."],
  gull: [".........xXx..", "........xxexO.", "........xxxxOO", ".........www..", "....VVVVwwww..", "..VVVVVVVwww..", "ttVVVVVVwwww..", ".tttVVwwwww...", "....wwwwww....", ".....O..O....."]
} as const satisfies Record<string, Art>;
type Sitting = keyof typeof BIRD;

/** His wig as a bird sees it: something soft, already round. */
const WIG: Art = ["....H...H...H....", "...HHH.HHH.HHHH..", "..HHPHHHHHPHHHHH.", ".HHPPHHHHHHPHHHH.", "HHHPHHHHHHHHHHHHH", ".HHHHHHHHHHHHHHh.", "HHHHLLLLLLLLLHHHh", "HHHhL.......LhHHh", ".HHh.........hHh.", "HHHh.........hHHh", ".HHh.........hHh.", "HHh...........hHh", ".h.............h."];
/** And as a nest: the right way down. */
const WIG_NEST: Art = ["..H...........H..", ".HHh4.......4hHH.", "4HHHh4.....4HHHh4", ".hHPHhh4hhhhHPHh.", "4HHHHHHPHHHHHHHh4", ".4hHHPHHHHHPHHh4.", "..44hhHHHHHhh44..", "....444hhh444...."];

/** Himself in cardboard, without the wig: moved to tears. One with a handkerchief, one with both hands to his heart, one quite undone. */
const HEAD: Art = ["....FFFFFFF....", "...FFFFFFFFF...", "...FFFFFFFFF...", "...FFFFFFFFF...", "..KKKKKKKKKKK..", "..KUUHKKKUUHK..", "..TKKKFFFKKKT.."];
const CRY: readonly Art[] = [
  [...HEAD.map((r) => `.${r}.`), "...T.FFFfFFF.TT..", "..TT.FFKKKFF..T..", ".....FFKFKFF.....", "......FFFFF.MM...", ".MMMM..fff.MMMMM.", "MMMMAAAAAAAMMMMMM", "MMMAAaAAAaAAMMMFM", ".AAAAAHHHAAAAFFA.", ".AaAAHHHHHAAFFAA.", ".AAAAAHHHAAAAaAA.", "..AAaAAAAAaAAAA..", "..AAAAAaAAAAAaA.."],
  [...HEAD.map((r) => `.${r}.`), "..TT.FFFfFFF.TT..", "..T..FFKKKFF..T..", ".....FFKKKFF.....", "......FFFFF......", ".MMMM..fff..MMMM.", "MMMMAAAAAAAAAMMMM", "MMMAAaAFFFAAaAMMM", ".AAAAFFFFFFFAAAA.", ".AaAAFFfFfFFAaAA.", ".AAAAAFFFFFAAAAA.", "..AAaAAAFAAAaAA..", "..AAAAAaAAAAAaA.."],
  [...HEAD.map((r) => `.${r}.`), "..TT.FFKKKFF.TT..", ".TT..FKKHKKF..TT.", ".T...FKHHHKF...T.", "......FKKKF......", ".MMMM..fff..MMMM.", "MMMMAAAAAAAAAMMMM", "MMMAAaAAAAAAaAMMM", ".AAAAAHHHAAAAAAA.", ".AaAAHHHHHAAAaAA.", ".AAAAAHHHAAAAAAA.", "..AAaAAAAAAAaAA..", "..AAAAAaAAAAAaA.."]
];
/** A plush seat: its back, and what is in front of whoever sits in it. */
const SEAT_BACK: Art = [".....AAAAAAAAAAA.....", "...AAPPPPPPPPPPPAA...", "..APPpPPPpPPPpPPPPA..", ".APPPPPPPPPPPPPPPPPA.", ".APPPPpPPPpPPPpPPPPA.", "APPPPPPPPPPPPPPPPPPPA", "APPPpPPPpPPPpPPPpPPPA", "APPPPPPPPPPPPPPPPPPPA", "APPPPPpPPPpPPPpPPPPPA", "APPPPPPPPPPPPPPPPPPPA", "APPPpPPPpPPPpPPPpPPPA", "APPPPPPPPPPPPPPPPPPPA", "ApppppppppppppppppppA"];
const SEAT_FRONT: Art = ["AAAA.............AAAA", "PPPPp...........pPPPP", "PPPPpPPPPPPPPPPPpPPPP", "PPPPpPPPPPPPPPPPpPPPP", "PPPPppppppppppppPPPPP", "PPPPpDDDDDDDDDDDpPPPP", "pppDDDDDDDDDDDDDDDppp", ".AA...............AA."];
const REEDS: Art = [".......2...........2.", ".5.....1....5......1.", ".6..2..1....6..2.5.1.", ".6..1..12...6..1.6.1.", ".6.21..1.1..62.1.6.1.", ".1.1.1.1.1.61.11.12.1", ".121.1.121.1.11.21.21", "1.1.21.1.1.12.1.1.1.1", "1211.1.121121.1211.11", ".112121.1121.1211211.", ".31211213121132112131", "..313131313313313133."];

// --- The birds that walk, and the two that dance ----------------------------------------------------------------------------------------------------------

const GOOSE_WALK: readonly Art[] = [
  ["..................BBB...", ".................BBBBB..", ".................BBeBBoo", ".................BBBBooo", ".................nBB....", ".................nBB....", ".................nBB....", "................nnBB....", "...............nnnBB....", ".ww...NNNNNNNNnnnBBB....", "wwwNNNnnnnnnnnnnBBBB....", ".wwNnnNNNNNNNnnBBBBB....", "..wnnnnnnnnnnnnBBBB.....", "...bbnnNNNNNnnBBBB......", "....bbbbbbbbbbbbb.......", "......bbbbbbbbb.........", "........oo...oo.........", "........o.....o.........", ".......oo......oo......."],
  ["........................", "..................BBB...", ".................BBBBB..", ".................BBeBBoo", ".................BBBBooo", ".................nBB....", ".................nBB....", "................nnBB....", "...............nnnBB....", ".ww...NNNNNNNNnnnBBB....", "wwwNNNnnnnnnnnnnBBBB....", ".wwNnnNNNNNNNnnBBBBB....", "..wnnnnnnnnnnnnBBBB.....", "...bbnnNNNNNnnBBBB......", "....bbbbbbbbbbbbb.......", "......bbbbbbbbb.........", ".........ooo............", ".........oo.............", ".........ooo............"]
];
const GOSLING: readonly Art[] = [
  ["......iii.", ".....iiei4", ".....iiii4", ".....Iii..", "iIIIIiii..", ".IIIIIii..", ".iIIIIi...", "...o..o...", "..oo.oo..."],
  ["......iii.", ".....iiei4", ".....iiii4", ".....Iii..", "iIIIIiii..", ".IIIIIii..", ".iIIIIi...", "....oo....", "...oo....."],
  ["......iii.", ".....iiiii", ".....iiiii", ".....Iii..", "iIIIIiii..", ".IIIIIii..", ".iIIIIi...", "...o..o...", "..oo.oo..."]
];
const COOT: readonly Art[] = [
  ["..........ttt..", ".........tttMM.", ".........tetMMM", ".........ttttM.", "..........tt...", "..tvvtttt.tt...", ".tvvvvvttttt...", "ttttvvtttttt...", ".ttttttttttt...", "...tttttttt...."],
  ["...............", "...............", "...............", "..........ttt..", ".........tttMM.", "..tvvtttttetMMM", ".tvvvvvtttttM..", "ttttvvttttt....", ".ttttttttttt...", "...tttttttt...."]
];

/**
 * The great crested grebe in its spring dress: the crown in two tufts, the ruff like a fan, a white face and a breast like satin. On the water its body is
 * one and its head is another picture: level, shaken to one side and to the other, with weed in the bill.
 */
const GREBE_BODY: Art = ["...............zxrwW......", "................zww.......", "................zww.......", "................zww.......", "...............zxwww......", "x.............zxwwww......", "xxx..xxxxxxxxzxxwwwww.....", ".xxxxxXXXXXXXXxrwwwwww....", ".xxXXXxxxxxxxxrrwwwwwwJ...", "..xrXXXxxxXXrrrrwwwwwwJ...", "..xrrrrrrrrrrrrwwwwwwJ....", "...rrrrrrrrrrrwwwwwwJ.....", ".....rrrrrrrrwwwwwJ......."];
const GREBE_HEAD = {
  level: ["..............zz...zz.....", "..............zzz.zzzz....", "...............zzzzzzz....", "..............rzzzzzzzz...", ".............rrwwwwejjjjj.", ".............rRrwwwwwjjj..", ".............rRRrwwwww....", "..............rrrrrrw....."],
  out: ["..............z.....z.....", "..............zz...zz.....", "..............zzzzzzz.....", ".............rzzzzzzzr....", "............rrwezzzewrr...", "............rRwwwjwwwRr...", "............rRrwwjwwrRr...", ".............rrrwjwrrr...."],
  away: [".............zz...zz......", "............zzzz.zzz......", "............zzzzzzz.......", "...........zzzzzzzzr......", ".........jjjjewwwwrr......", "..........jjjwwwwwrRr.....", "............wwwwwrRRr.....", ".............wrrrrrr......"],
  weed: ["..............zz...zz.....", "..............zzz.zzzz....", "...............zzzzzzz.2..", "..............rzzzzzzz1.2.", ".............rrwwwwejj1jj2", ".............rRrwwwww21.1.", ".............rRRrwwww1.2.1", "..............rrrrrrw.1.2."]
} as const satisfies Record<string, Art>;
/** Going under: its back, and its head already on the way. */
const GREBE_UNDER: Art = ["......xxxxxxx.............", "...xxxXXXXXXXxxx..........", "..xxXXXXxxxxxxXxxzzz......", "..xrrrrrrrrrrrxxxzzzz.....", "...rrrrrrrrrrrrrrwwejjj...", "....rrrrrrrrrrrrwwww......"];
/** Risen, treading water: the back of a penguin, the breast of a swan. */
const RISEN_BODY: Art = [".....zzrrr..............", "......zxwwJ.............", "......zxwwJ.............", "......zxwwJ.............", ".....zxwwwJ.............", ".....zxwwwJ.............", ".....zxwwwwJ............", "....zxrwwwwwJ...........", "....zxrwwwwwwJ..........", "...zxxrwwwwwwwJ.........", "...zxrrwwwwwwwJ.........", "..zxxrrwwwwwwwwJ........", "..zxXrrWwwwwwwwJ........", "..zxXrrWwwwwwwwJ........", ".zxxXrrWwwwwwwwJ........", ".zxXrrrWwwwwwwwJ........", ".zxXrrrWwwwwwwJ.........", ".zxXXrrrWwwwwwJ.........", ".zxXXrrrWwwwwwJ.........", "..zxXXrrrWwwwJ..........", "..zxXXrrrWwwwJ..........", "...zxXXrrrWwJ...........", "...zxxXrrrWJ............", "....zxxXrrr.............", ".....zxxrr.............."];
const RISEN_HEAD: readonly Art[] = [
  ["....zz....zz............", "....zzz..zzzz...........", ".....zzzzzzzz...........", ".....zzzzzzzzz..........", "....rzzzzzzzzz....2.....", "...rrrwwwwejjjjjj1.2....", "..rrRrwwwwwwjjjj21.1.2..", "..rRRrrwwwwww..1.2.2.1..", "..rrRRrrwwwwr..2.1..2...", "...rrRRrrrrr..1.2..1....", "....zrrrrrr......1......"],
  ["...zz....zz.............", "...zzzz.zzzz............", "....zzzzzzzz............", "....zzzzzzzzz......2....", "...rzzzzzzzzzjjjj.1.....", "..rrrwwwwwejjjjj12.1.2..", ".rrRrwwwwwwwj..2.1.2....", ".rRRrrwwwwww..1.2..1.2..", ".rrRRrrwwwwr..2..1......", "..rrRRrrrrr....1.2......", "....zrrrrr.....2........"],
  // Shaken round, the weed flung across.
  ["....z......z............", "....zz....zz............", "....zzz..zzz............", "....zzzzzzzz............", "...rzzzzzzzzr...........", "..rrwezzzewwrr..........", "..rRwwwjjwwwRr..........", "..rRrwwjjwwrRr2.........", ".1.2r12jj121r2.1........", "..2.1.212.1.21.2........", "....2.1.1.2.1..........."]
];

/** What the smaller ones have made of it: twigs, and a little of his. */
const NEST: Art = ["..4..H.4..", ".4H4h4544.", "4544H45h54", "5h45545454", ".56565656.", "...6565..."];

/** Steps to a beat of what plays at the lake (`game/score/line2.ts`: 96 a minute). */
export const BEAT = 37.5;

// --- His theatre ------------------------------------------------------------------------------------------------------------------------------------------

/** One of the four, his arms across to his neighbours': the weight on one foot, and on the other. */
const SWAN_TOP: Art = ["......H..H..H......", ".....HHHHHHHHH.....", "...HHHPHHHHHPHHH...", "..HHHPHHHHHHHHHHh..", "..HHHHHHHHHHHHHHh..", "..HHLLLLLLLLLLLHh..", ".HHhFFFFFFFFFFFhHh.", "..HhKKKKKKKKKKKhH..", ".HHhKUHKFFFKUHKhHh.", "..HhFFFFFfFFFFFhH..", "...h.FFFKKKFFF.h...", "......FFFFFFF......", "........fff........", ".....HHHHHHHHH.....", "FFFFFFHHHHHHHFFFFFF", "fffffFFHHHHHFFfffff", "......FFFFFFF......", "......HHHHHHH......", "...qqqqqqqqqqqqq...", ".qqqQqqqQqqqQqqqqq.", "PqqqqqQqqqQqqqQqqqP", ".PPqPPPqPPPqPPPqPP.", "...P..P..P..P..P..."];
const SWANLET: readonly Art[] = [
  [...SWAN_TOP, "......ii...ii......", "......ii...ii......", "......ii...ii......", "......iI...iI......", "......iI...iI......", "......iI...iI......", "......iI...iI......", "......HH...HH......", "......HH...HH......", ".......H...H......."],
  [...SWAN_TOP, "......ii...iiii....", "......ii.....iii...", "......ii......ii...", "......iI.....iI....", "......iI....iI.....", "......iI...iI......", "......iI..HH.......", "......HH..H........", "......HH...........", ".......H..........."]
];
const BOAT: Art = [
  "..............................H..H..H........", ".............................HHHHHHHHHH......", "...........................HHHPHHHHHPHHH.....", "..........................HHHPHHHHHHHHHHH....", "...........................HHHHHHHHHHHHHh....", "..........................HHHLLLLLLLLLLHHh...", "...........................HHhFFFFFFFFFHh....", "..........................HHHhFKKKKKKKKKKK...", "...........................HHhFFKUUHKKUUHK...", "...........................HHhFFFKKKFFKKK....", "............................HhFFFFFFFFAAAA...", "............................hh.FFFFFFAAAaa...", "................................FFFFF........", "................................qqqq.........", "................................qqqQ.........", "................................qqqQ.........", "................................qqqQ.........",
  "...............................qqqqQ.........", "..............................qqqqqQ.........", "PP...........................qqqqqqQ.........", "PPPP..........MMMMMMMMMM....qqqqqqqQ.........", ".PPPPP........MKKKKKKKKM...qqqqqqqqQ.........", "..PPPPPP......M........M..qqqqqqqqqQ.........", "..qPPPPPPPP...M........Mqqqqqqqqqqqq.........", "...qqPPPPPPPPqqqqqqqqqqqqqqqqqqqqqqqQ........", "...qqqqPPPPPPPPPqqqqqqqqqqqqqqqqqqqqQ........", "....qqqqqqPPPPPPPPPqqqqqqqqqqqqqqqqqQ........", "....QqqqqqqqqqPPPPqqqqqqqqqqqqqqqqqQ.........", ".....QqqqqqqqqqqqqqqqqqqqqqqqqqqqqQQ.........", "......QQqqqqqqqqqqqqqqqqqqqqqqqqqQQ..........", ".......hHHHHHHHHHHHHHHHHHHHHHHHHHh...........", "........hhhhhhhhhhhhhhhhhhhhhhhhh............", ".........MMMMMMMMMMMMMMMMMMMMMMM.............", "..........mmmmmmmmmmmmmmmmmmmmm.............."
];
const COOT_NEST: Art = ["....4..4......4....4....", ".4.44544.4.4.44544.44.4.", "4454H4454454454454P45444", "545445445H45445445445454", ".5645564556455645564556.", "..656565656565656565656.", "....6.66.66.66.66.6....."];
/** What one sees of a thrush in a nest. */
const THRUSH_HEAD: Art = ["...VVV..", "..VVVVV.", "..VVeVYy", "..VVwww.", ".VVwCwC.", ".VVwwCw.", ".VVCwww."];
const MIRROR: Art = [
  "..AAAAAAAAAAAAAAAAAA..", ".AAAAAYAAAAAAAYAAAAAA.", "AAKKKKKKKKKKKKKKKKKKAA", "AYKTTTTTTTTTTTTTTTTKYA", "AAKTTMMTTTTTTTTTTTTKAA", "AAKTMMTTTTTTTTTTTTTKAA", "AAKTMTTTTTTTTTTTTTTKAA", "AAKTTTTTTTTTTTTTTTTKAA", "AAKTTTTTTTTTTTTTTTTKAA", "AAKTTTTTTTTTTTTTTTTKAA", "AAKTTTTTTTTTTTTTMTTKAA", "AYKTTTTTTTTTTTTMMTTKYA", "AAKTTTTTTTTTTTTMTTTKAA", "AAKTTTTTTTTTTTTTTTTKAA", "AAKKKKKKKKKKKKKKKKKKAA", ".AAAAAAAAAAAAAAAAAAAA.", "...AA............AA...", "PPPPPPPPPPPPPPPPPPPPPP", "pppppppppppppppppppppp",
  ".pp................pp.", ".pD................pD.", ".pD................pD.", ".pD................pD.", ".pD................pD.", ".pD................pD.", ".pD................pD."
];
const LILY: readonly Art[] = [
  ["......qq......", ".....qqqq.....", ".....qQQq.....", ".33333QQ33333."],
  ["......qq......", "...q.qqqq.q...", "...qqqQQqqq...", "....qQQQQq....", ".33333QQ33333."],
  ["......qq......", ".q...qqqq...q.", ".qqq.qQQq.qqq.", "..qqqqYYqqqq..", "...QQqYYqQQ...", "13333QQQQ33331", ".111333333111."]
];
/** A pair of white gloves on the end of a stick: apart, and together; and what they turn out to have been. */
const GLOVES: readonly Art[] = [
  ["..w.w.w........w.w.w..", ".ww.w.ww......ww.w.ww.", ".wwwwwww......wwwwwww.", ".wwwwwww.w..w.wwwwwww.", ".wwWwWwwww..wwwwWwWww.", ".wwWwWwww....wwwWwWww.", "..wwwwww......wwwwww..", "...wwwww......wwwww...", "...WWWWWW....WWWWWW...", "...wwwwwH....Hwwwww...", ".......HHH..HHH.......", ".........HHHH.........", "..........HH.........."],
  ["......................", "........w.ww.w........", ".......ww.wwww........", ".......wwwWwwww.......", ".......wwwWwwww.......", ".......wwwWwwwww......", ".......wwwWwwwww......", "........wwWwwww.......", "........wwWwww........", ".......WWWWWWWW.......", "........wwwwww........", ".........HHHH.........", "..........HH.........."],
  ["..w.w.w....w.w.w......", ".ww.w.ww..ww.w.ww.....", ".wwwwwww..wwwwwww.....", ".wwwwwwwwwwwwwwww.....", ".wwWwWwwwwwWwWwww.....", "..wWwWww.wwWwWww......", "...wwWwwwwwWwww...xx..", "ww..wwwwwwwwwwwwxxxxx.", ".wwwwwwwwwwwwwwwxxxexO", "..wwwwwwwwwwwwwwwxxxOO", "....wwwwwwwwwwwww.....", "......wwwwwwww........"]
];

/** What a picture is drawn from: letters, and nothing round it. */
export function hisOstensjovannet(his: His, at: { bank: number }): Worn[] {
  const { once, pix, rows, put, clamp, smooth, flipped, turn } = his;
  // Everything here is drawn by these two, which say where (`marked`).
  const stamp: typeof his.stamp = (f, x, y) => (his.marks(x, y, f.x1, f.y1), his.stamp(f, x, y));
  const R: typeof his.R = (x, y, w, h, c) => (his.marks(x, y, w, h), his.R(x, y, w, h, c));
  const art = (name: string, a: Art, w = Math.max(...a.map((r) => r.length)), rim: string | null = null): Frame => once(`lake: ${name}`, () => laid(a, w, a.length, 0, 0), rim);
  const laid = (a: Art, w: number, h: number, x: number, y: number): Pix => {
    const p = pix(w, h);
    rows(p, x, y, a, INK);
    return p;
  };
  const both = (name: string, a: Art, w: number): readonly [Frame, Frame] => [once(`lake: ${name}`, () => laid(a, w, a.length, 0, 0), null), once(`lake: ${name}, turned`, () => flipped(laid(a, w, a.length, 0, 0)), null)];
  const WINGS = Object.fromEntries(Object.entries(FLY).map(([k, f]) => [k, () => f.map((a: Art, i: number) => both(`${k} on the wing ${i}`, a, a[0].length))])) as unknown as Record<Flier, () => (readonly [Frame, Frame])[]>;
  /** The steps of one who is on the way before the ring is there. */
  const step = (k: number, soon: number) => 48 + (k < 0 ? -soon : k);
  /**
   * Who comes for something comes from behind him, out of the edge of the picture, and is on the way from the touch on (never out of thin air). How
   * much of the way is left, 1 to 0: there at age `at`, after `long` steps, which is no more than there are from the touch to then.
   */
  const yet = (k: number, soon: number, at: number, long: number) => clamp((at - (k < 0 ? -soon : k)) / long) ** 1.35;
  /** How far off (x, y) that is: over the left edge of an upright picture; over the upper one of a low picture. `after`: a place further back in the line; `flat`: how far along for each one down. */
  const comes = (x: number, y: number, e: number, after = 0, flat = 1.1): XY => {
    if (upright()) return [-(x - view.camX + 20 + after) * e, -44 * e];
    const up = (y - view.camY + 16 + after / 4) * e;
    return [-up * flat, -up];
  };
  /** One on the wing, the middle of its body at (x, y); `beat` steps a stroke. */
  const flier = (kind: Flier, x: number, y: number, k: number, facing: 1 | -1 = 1, beat = 6) => {
    const f = WINGS[kind]();
    const order = f.length === 3 ? [0, 1, 2, 1] : [0, 1];
    const [r, l] = f[order[Math.floor(Math.max(0, k) / beat) % order.length]];
    stamp(facing > 0 ? r : l, Math.round(x) - (FLY[kind][0][0].length >> 1), Math.round(y) - BODY[kind]);
  };
  /** One sitting, its foot at y. */
  const sitting = (kind: Sitting, x: number, y: number, facing: 1 | -1 = 1) => {
    const a = BIRD[kind];
    const w = a[0].length;
    stamp(both(kind, a, w)[facing > 0 ? 0 : 1], Math.round(x) - (w >> 1), Math.round(y) - a.length);
  };
  const wings = (...kinds: Flier[]) => kinds.flatMap((k) => FLY[k].map((_, i) => () => WINGS[k]()[i][0]));

  // --- The audience -------------------------------------------------------------------------------------------------------------------------------
  const SEATS = [-23, 0, 23] as const;
  const CARD = "#f2e6c8";
  const wig = () => art("a wig", WIG);
  const nest = () => art("a wig for a nest", WIG_NEST);
  const crying = (i: number) => art(`the audience ${i}`, CRY[i], 17, CARD);
  /** Falling flat, a picture of it lower and lower. */
  const flat = (i: number, q: number) => once(`lake: the audience ${i}, falling ${q}`, () => turn(laid(CRY[i], 19, 20, 1, 0), 0, 9, 19, 19, 20, 9, 19, 1, 1 - q * 0.3), CARD);
  const LAID = [66, 76] as const;
  function audience(x: number, foot: number, k: number) {
    const gone = k < 0 ? 0 : smooth((k - 36) / 26);
    // The reeds that were there before, and are again.
    if (gone > 0)
      SEATS.forEach((dx, i) => {
        const up = Math.round(12 * smooth((k - 42 - i * 4) / 22));
        if (up > 0) cut(art("reeds", REEDS), x + dx - 10, foot - up, foot);
      });
    if (gone < 1) {
      const sunk = Math.round(gone * 30);
      SEATS.forEach((dx, i) => {
        cut(art("a seat", SEAT_BACK), x + dx - 10, foot - 21 + sunk, foot);
        const down = k < 0 ? 0 : clamp(Math.floor((k - 22 - i * 6) / 3), 0, 3);
        if (down < 3) cut(down ? flat(i, down) : crying(i), x + dx - 8 - (down ? 1 : 0), foot - 26 + sunk, foot);
        if (i === 1 && down < 3) stamp(wig(), x + dx - 8, foot - 29 + sunk + down * 6);
        cut(art("a seat's front", SEAT_FRONT), x + dx - 10, foot - 8 + sunk, foot);
      });
    }
    // Two of them have had somebody asleep on top since before he came.
    for (const [i, kind] of [[0, "drake"], [2, "hen"]] as const) {
      const from = x + SEATS[i];
      const head = foot - 29;
      if (k < 0) {
        stamp(wig(), from - 8, head);
        sitting(`${kind}Asleep`, from, head + 3, i ? -1 : 1);
        continue;
      }
      const q = k - i * 4;
      const land = LAID[i ? 1 : 0];
      const to = x + (i ? 84 : 58);
      if (q < 9) {
        stamp(wig(), from - 8, head);
        sitting(`${kind}Up`, from, head + 3, 1);
      } else if (q < land) {
        const s = (q - 9) / (land - 9);
        const up = Math.sin(Math.min(1, s * 1.15) * Math.PI * 0.87) * 34;
        const bx = from + (to - from) * smooth(s);
        const by = head - 1 + (foot - 11 - head) * s * s - up;
        stamp(wig(), Math.round(bx) - 8, Math.round(by) + 3);
        flier(kind, bx, by, q, 1, 5);
      } else {
        stamp(nest(), to - 8, foot - 8);
        sitting(q > land + 60 ? `${kind}Asleep` : `${kind}Up`, to, foot - 5, i ? -1 : 1);
      }
    }
  }
  /** A picture's rows from `top` down to `foot`, and no further: what sinks, and what grows. */
  function cut(f: Frame, x: number, top: number, foot: number) {
    const back = his.under(foot);
    stamp(f, x, top);
    back();
  }

  // --- Four little swans ------------------------------------------------------------------------------------------------------------------------------
  const PITCH = 17;
  const swan = (i: number) => art(`a little swan ${i}`, SWANLET[i], 19, CARD);
  /** Going over sideways, onto the next. */
  const over = (q: number) => once(`lake: a little swan, over ${q}`, () => turn(laid(SWANLET[0], 19, 34, 0, 0), q * 30, 9, 33, 52, 40, 16, 36), CARD);
  function little(x0: number, foot: number, k: number, t: number, _me: XY2, soon = 0) {
    // (On its side the signpost by the flag stands in front of the first of them.)
    const x = x0 + (upright() ? 0 : 16);
    const still = view.reduced;
    const slide = k < 0 && !still ? Math.round(Math.sin(t / 46) * 7) : 0;
    const sink = k < 0 ? 0 : Math.round(smooth((k - 58) / 22) * 9);
    const lead = -58 + (k < 0 ? -soon : k) * 1.75;
    if (k < 0 || sink < 9) {
      // The rail they run on, and its two buffers.
      const back = his.under(foot);
      R(x - 52, foot - 2 + sink, 104, 1, INK.V);
      R(x - 52, foot - 1 + sink, 104, 1, INK.v);
      for (let i = -48; i <= 48; i += 12) R(x + i, foot + sink, 4, 1, INK[6]);
      for (let i = 0; i < 4; i++) {
        const px = x - PITCH * 1.5 + i * PITCH + slide;
        // The goose's breast has come to him.
        const hit = k < 0 ? -1 : (px - x - lead - 10) / -1.75;
        const q = hit < 0 ? 0 : Math.min(3, 1 + Math.floor(hit / 4));
        if (q === 0) stamp(swan(still ? 0 : Math.floor(t / (BEAT / 2)) % 2), Math.round(px) - 9, foot - 34 + (still ? 0 : Math.floor(t / (BEAT / 2)) % 2));
        else stamp(over(q), Math.round(px) - 16, foot - 37 + sink);
      }
      back();
    }
    // Greylags, out of the reeds and on their way to the water. They have right of way.
    if (k < 0 && !soon) return;
    const gx = Math.min(lead, 46);
    const walks = lead < 46;
    const now = step(k, soon);
    // (She was lying in them.)
    const low = k < 0 ? Math.round(Math.max(0, soon - 4) * 1.9) : 0;
    cut(art(`a goose walking ${walks ? Math.floor(now / 6) % 2 : 0}`, GOOSE_WALK[walks ? Math.floor(now / 6) % 2 : 0]), Math.round(x + gx) - 12, foot - 19 + low, foot);
    for (let i = 0; i < 4; i++) {
      const own = PITCH * (1 - i) - 6;
      const cx = Math.min(lead - 26 - i * 13, own);
      const on = lead - 26 - i * 13 < own;
      const f = on ? Math.floor(now / 5 + i) % 2 : view.reduced || Math.floor(t / (BEAT / 2)) % 2 ? 0 : 2;
      cut(art(`a gosling ${f}`, GOSLING[f]), Math.round(x + cx) - 5, foot - 9 - (on || f === 0 ? 0 : 1) + low, foot);
    }
  }

  // --- The swan boat ----------------------------------------------------------------------------------------------------------------------------------
  /** Tipped back on its stern, `q` twelfths of a right angle, near enough. */
  const boat = (q: number) => once(`lake: the swan boat ${q}`, () => turn(laid(BOAT, 60, 40, 2, 2), -q * 7, 12, 34, 70, 64, 26, 54), null);
  const FULL = 10;
  function swanBoat(x: number, foot: number, k: number, t: number, _me: XY2, soon = 0) {
    const lean = k < 0 ? 0 : smooth((k - 18) / 48);
    const sunk = k < 0 ? 0 : smooth((k - 60) / 84);
    const bob = view.reduced || k > 150 ? 0 : Math.round(Math.sin(t / 40));
    if (sunk < 1) {
      const back = his.under(foot);
      stamp(boat(Math.round(lean * FULL)), x - 34, Math.round(foot - 55 + sunk * 56 + lean * 6) + bob);
      back();
    }
    // She has built on the stern. When it goes, what she has built does not.
    const nx = x - 14;
    const ny = Math.round(foot - 14 + (lean + smooth((k - 50) / 50)) * 5.5) + (sunk < 1 ? bob : 0);
    const takes = k > 9 && k < 20;
    stamp(art("a coot's nest", COOT_NEST), nx - 12, ny - 3);
    stamp(art(`a coot ${takes ? 1 : 0}`, COOT[takes ? 1 : 0]), nx - 7, ny - 11);
    if (k > 16) R(nx - 11, ny - 4, 15, 1, INK[4]);
    // Her mate has been under for one more straw, and comes up with it as the flag is touched.
    if (k < 0 && !soon) return;
    const low = k < 0 ? Math.round(clamp((soon - 3) / 9) * 12) : 0;
    const off = clamp((k - 24) / 60);
    const mx = nx - 30 - (k < 9 ? (9 - Math.max(0, k)) * 2.6 : 0) - off * 14;
    const away = k > 24;
    cut(both("a coot swimming", COOT[0], 15)[away ? 1 : 0], Math.round(mx) - 7, foot - 8 + low, foot);
    if (k <= 16 && low < 4) R(Math.round(mx) + 6, foot - 5 + low - Math.round(Math.max(0, k - 9) * 1.1), 15, 1, INK[4]);
  }

  // --- The dressing room ------------------------------------------------------------------------------------------------------------------------------
  const tutu = (w: number) =>
    once(`lake: a tutu ${w}`, () => {
      const h = Math.round(w * 0.42);
      const p = pix(w + 2, h + 4);
      for (let y = 0; y < h; y++)
        for (let i = 0; i < w; i++) {
          const u = (i + 0.5) / w - 0.5;
          const v = (y + 0.5) / h;
          if (Math.abs(u) * 2 > 0.3 + v * 0.75) continue;
          if (y >= h - 2 && i % 3 === 0) continue;
          put(p, i + 1, y + 2, v < 0.22 ? E.hotPink : (i + y) % 4 === 0 ? INK.Q : v > 0.75 ? E.plumLight : INK.q);
        }
      for (let i = 0; i < 4; i++) put(p, w / 2 - 1 + i, 1, E.hotPink);
      return p;
    }, null);
  const TUTUS = [10, 16, 24, 36] as const;
  const HANG = [-6, 9, 31, 63] as const;
  const TEAM = [1, 1, 2, 3] as const;
  /** The step each is taken at. */
  const TAKEN = (i: number) => 6 + i * 6;
  const PERCH = [[-44, 40], [-31, 52], [27, 49], [43, 38]] as const;
  function dressing(x: number, foot: number, k: number, t: number, _me: XY2, soon = 0) {
    // The thrushes, out of the leaves of the birch as the flag is touched: in front of them once they are clear.
    const now = k < 0 ? -soon : k;
    const come = (front: boolean) => {
      if (k < 0 && !soon) return;
      TUTUS.forEach((_, i) => {
        const e = clamp((TAKEN(i) - now) / (13 + i * 6));
        if (now >= TAKEN(i) || e < 0.6 !== front) return;
        for (let b = 0; b < TEAM[i]; b++) flier("thrush", x + HANG[i] + (b - (TEAM[i] - 1) / 2) * 11 + (-38 - HANG[i]) * smooth(e), foot - 31 - 24 * smooth(e) - Math.sin(e * Math.PI) * 5, step(k, soon) + b * 3, 1, 4);
      });
    };
    come(false);
    birch(x - 38, foot, 62, 1);
    birch(x + 36, foot, 58, 2);
    const down = k < 0 ? 0 : Math.round(smooth((k - 46) / 30) * 40);
    if (down < 40) {
      const back = his.under(foot);
      stamp(art("his mirror", MIRROR), x - 40, foot - MIRROR.length + down);
      // Lamps, all the way round.
      for (let i = 0; i < 6; i++) for (const [bx, by] of [[1 + i * 4, 0], [1 + i * 4, 15]] as const) R(x - 41 + bx, foot - MIRROR.length + by + down, 1, 1, "#fff6d8");
      for (let i = 0; i < 4; i++) for (const bx of [0, 21]) R(x - 40 + bx, foot - MIRROR.length + 2 + i * 4 + down, 1, 1, "#fff6d8");
      R(x - 14, foot - 29 + down, 98, 2, INK.V);
      R(x - 14, foot - 27 + down, 1, 27, INK.v);
      R(x - 13, foot - 27 + down, 1, 27, INK.V);
      R(x + 82, foot - 27 + down, 1, 27, INK.V);
      R(x + 83, foot - 27 + down, 1, 27, INK.v);
      back();
    }
    TUTUS.forEach((w, i) => {
      const f = tutu(w);
      const [hx, hy] = [x + HANG[i], foot - 27];
      const [tx, ty] = [x + PERCH[i][0], foot - PERCH[i][1]];
      const from = TAKEN(i);
      const long = 28 + i * 4;
      const team = TEAM[i];
      if (k < from) return stamp(f, Math.round(hx - w / 2) - 1, hy);
      const s = clamp((k - from) / long);
      const ax = hx + (tx - hx) * smooth(s);
      const ay = hy - 4 + (ty - hy) * s - Math.sin(s * Math.PI) * (12 + i * 2);
      if (s < 1) {
        stamp(f, Math.round(ax - w / 2) - 1, Math.round(ay) + 4);
        for (let b = 0; b < team; b++) flier("thrush", ax + (b - (team - 1) / 2) * 11, ay + (Math.floor(k / 4 + b) % 2), k + b * 3, tx < hx ? -1 : 1, 4);
        return;
      }
      const looks = !view.reduced && Math.floor(t / 80 + i * 1.7) % 4 === 0;
      for (let b = 0; b < team; b++) stamp(both("a thrush's head", THRUSH_HEAD, 8)[(b + (looks ? 1 : 0)) % 2], Math.round(tx + (b - (team - 1) / 2) * 10) - 4, Math.round(ty) - 6);
      // The right way up for somebody to sit in.
      stamp(cup(w), Math.round(tx - w / 2) - 2, Math.round(ty) - 2);
    });
    come(true);
  }
  /** One the other way up: a cup, with its frill for an edge. */
  const cup = (w: number) => once(`lake: a tutu for a nest ${w}`, () => turn(tutuPix(w), 180, (w + 2) / 2, 8, w + 4, 20, (w + 4) / 2, 8), null);
  const tutuPix = (w: number): Pix => {
    const h = Math.max(4, Math.round(w * 0.32));
    const p = pix(w + 2, h + 4);
    for (let y = 0; y < h; y++)
      for (let i = 0; i < w; i++) {
        const u = (i + 0.5) / w - 0.5;
        const v = (y + 0.5) / h;
        if (Math.abs(u) * 2 > 0.3 + Math.sqrt(v) * 0.7) continue;
        put(p, i + 1, y + 2, y >= h - 1 && i % 3 === 0 ? INK[4] : (i + y) % 4 === 0 ? INK.Q : v > 0.7 ? E.plumLight : INK.q);
      }
    return p;
  };
  /** A birch by the water: white, thin, its leaves just out. */
  const birch = (x: number, foot: number, h: number, seed: number) => stamp(birchOf(h, seed), x - 32, foot - h - 4);
  const birchOf = (h: number, seed: number): Frame =>
    once(`lake: a birch ${h} ${seed}`, () => {
      const p = pix(64, h + 4);
      const cx = 32;
      for (let y = 0; y < h; y++) {
        const w = y < h * 0.4 ? 1 : y < h * 0.8 ? 2 : 3;
        const lean = Math.round(Math.sin(y / 23 + seed) * 2);
        for (let i = 0; i < w; i++) put(p, cx + lean + i, y + 4, rnd(y, seed) > 0.8 ? INK.d : i === 0 ? INK.w : INK.W);
      }
      for (let i = 0; i < 260; i++) {
        const v = Math.pow(rnd(i, seed + 3), 0.8);
        const side = rnd(i, seed + 5) - 0.5;
        const wide = 26 * Math.sin(Math.min(1, v * 1.25) * Math.PI * 0.86) + 6;
        const lx = cx + side * wide * 2;
        const ly = v * h * 0.72 + Math.abs(side) * 10;
        const c = INK[rnd(i, seed + 7) > 0.6 ? 2 : rnd(i, seed + 9) > 0.4 ? 1 : 3];
        fill3(p, lx, ly, c);
      }
      return p;
    }, null);
  const fill3 = (p: Pix, x: number, y: number, c: string) => (put(p, x, y, c), put(p, x + 1, y, c), put(p, x, y + 1, c));

  /** One of the small nests, `y` its middle, and who sits in it. */
  function small(who: "thrush" | "gull" | "henAsleep", x: number, y: number) {
    if (who !== "thrush") sitting(who, x, y + 1, 1);
    else stamp(both("a thrush's head", THRUSH_HEAD, 8)[1], x - 4, y - 7);
    stamp(art("a small nest", NEST), x - 5, y - 2);
  }

  // --- The curtain ------------------------------------------------------------------------------------------------------------------------------------
  const HALF = 42;
  const TALL = 64;
  const VELVET = [E.plumDark, "#8a2f86", E.plum, "#d24a9f"] as const;
  /** One half, `w` wide of its 42, from its tree (`side` -1: the left one) to where the two meet; hanging from `top`. */
  function half(side: 1 | -1, inner: number, w: number, top: number, sway: number, off = 0) {
    // Carried, it hangs from three beaks, and its foot trails behind.
    const parts = off ? 5 : 1;
    for (let i = 0; i < w; i++) {
      const u = ((i + 0.5) / w) * HALF;
      const f = Math.sin(u * 0.9 + sway) * 0.6 + Math.sin(u * 0.37 + 1) * 0.4;
      const c = VELVET[f > 0.55 ? 3 : f > 0 ? 2 : f > -0.55 ? 1 : 0];
      const cx = Math.round(inner + side * i);
      const long = TALL + Math.round(Math.sin(u * 0.45 + sway) * 1.4) - 3;
      let y = top;
      let dx = 0;
      for (let q = 0; q < parts; q++) {
        const to = top + Math.round((long * (q + 1)) / parts);
        dx = parts > 1 ? Math.round(-side * Math.min(1, off / 24) * q * q * 0.7 + Math.sin(off * 0.11 - q * 0.9) * q * 0.5) : 0;
        R(cx + dx, y, 1, to - y, c);
        y = to;
      }
      R(cx + dx, y, 1, 2, i % 3 ? E.amber : E.orange);
    }
  }
  function curtain(x: number, foot: number, k: number, t: number, _me: XY2, soon = 0) {
    birch(x - HALF - 6, foot, 76, 3);
    birch(x + HALF + 6, foot, 80, 4);
    small("thrush", x + HALF + 15, foot - 41);
    if (k > 150) return;
    const top = foot - TALL + 4;
    const still = view.reduced;
    const sway = still ? 0 : Math.sin(t / 60) * 0.5;
    const open = k < 0 ? 0 : smooth((k - 14) / 30);
    const w = Math.round(HALF - (HALF - 9) * open);
    const off = Math.max(0, k - 46);
    const lift = off * off * 0.018 + off * 0.35;
    if (off === 0) {
      R(x - HALF - 4, top - 2, HALF * 2 + 8, 1, E.amber);
      R(x - HALF - 4, top - 1, HALF * 2 + 8, 1, E.orange);
    }
    for (const side of [-1, 1] as const) {
      const inner = x + side * (HALF - w);
      const dx = side * off * (side > 0 ? 1.1 : 0.9);
      half(side, inner + dx - (side > 0 ? 0 : 1), w, Math.round(top - lift), sway, off);
      if (k < 0 && !soon) continue;
      const e = yet(k, soon, 14, 23);
      for (let b = 0; b < 3; b++) {
        const kind = (["gull", "drake", "hen"] as const)[(b + (side > 0 ? 1 : 0)) % 3];
        // To the middle, and each to its own fold.
        const bx = x + side * 9 + side * (HALF - w) * open + dx + side * b * off * 0.1;
        const by0 = top + 8 + b * 17;
        const by = off ? top - lift - 3 + b * 2 + (by0 - top) * Math.max(0, 1 - off / 16) : by0;
        const [cx, cy] = comes(x, top + 50, e, b * 14 + (side > 0 ? 0 : 7));
        flier(kind, bx + cx + (off ? side * (b - 1) * 9 * Math.min(1, off / 16) : 0), by + cy, step(k, soon) + b * 5, e > 0.05 ? 1 : side, 5);
      }
    }
  }

  // --- Himself ----------------------------------------------------------------------------------------------------------------------------------------
  interface Pose {
    face: "front" | "side" | "back";
    /** Knee and foot from the hip, elbow and hand from the shoulder, the picture's left and right. */
    legs: readonly [XY, XY, XY, XY];
    arms: readonly [XY, XY, XY, XY];
    up?: number;
    lean?: number;
    /** How far down his shoulders have come, bowing. */
    bend?: number;
    /** How much of the skirt there is left: 1 to 0. */
    skirt?: number;
    hair?: number;
  }
  const W = 56;
  const H = 52;
  const FOOT = 48;
  /** Two pixels thick, from place to place. */
  const limb = (p: Pix, pts: readonly XY[], lit: string, dark: string) => {
    for (let i = 0; i + 1 < pts.length; i++) {
      const [[ax, ay], [bx, by]] = [pts[i], pts[i + 1]];
      const n = Math.max(Math.abs(bx - ax), Math.abs(by - ay), 1);
      const steep = Math.abs(by - ay) >= Math.abs(bx - ax);
      for (let j = 0; j <= n; j++) {
        const [x, y] = [ax + ((bx - ax) * j) / n, ay + ((by - ay) * j) / n];
        put(p, x + (steep ? 1 : 0), y + (steep ? 0 : 1), dark);
        put(p, x, y, lit);
      }
    }
  };
  /** One picture of him, on the tip of one toe. */
  function dancer(q: Pose): Pix {
    const p = pix(W, H);
    const cx = W / 2;
    const hip = FOOT - 13 - (q.up ?? 0);
    const bend = q.bend ?? 0;
    const sh = hip - 8 + bend;
    const lean = q.lean ?? 0;
    const skirt = q.skirt ?? 1;
    const at = (o: XY, d: XY): XY => [o[0] + d[0], o[1] + d[1]];
    const hx = cx + lean;
    const head = sh - 5;
    const wild = { up: 10, side: 9, down: q.face === "back" ? 10 : 8, lean: q.hair ?? 0, turn: 0.3 };
    if (q.face !== "back") his.wig(p, hx, head, wild);
    // Wool to the ankle, and a pink shoe.
    const hips: readonly XY[] = [[cx - 2, hip], [cx + 1, hip]];
    const leg = (i: 0 | 1) => {
      const foot = at(hips[i], q.legs[i * 2 + 1]);
      limb(p, [hips[i], at(hips[i], q.legs[i * 2]), foot], i ? "#cfc6b0" : "#efe6d0", "#b3a98f");
      put(p, foot[0], foot[1], E.hotPink);
      put(p, foot[0], foot[1] + 1, E.hotPink);
      put(p, foot[0] + 1, foot[1], E.magenta);
    };
    leg(0);
    // (One held up behind him is seen over the skirt.)
    const high = q.legs[3][1] < 2;
    if (!high) leg(1);
    // The bodice, which goes with the skirt; under it he is buttoned up.
    const long = 9 - bend;
    for (let y = 0; y < long; y++) {
      const mx = cx + lean * (1 - y / long);
      const half2 = 3.6 - (y / long) * 0.9 + (bend > 2 ? 1 : 0);
      for (let i = Math.round(mx - half2); i <= Math.round(mx + half2); i++) {
        const wool = y / long > skirt * 1.4 - 0.1 || skirt <= 0;
        const mid = Math.abs(i - mx) < 0.6 && q.face !== "back";
        put(p, i, sh + y, wool ? (mid && y % 2 === 0 ? INK.d : i > mx + 1.4 ? "#cfc6b0" : "#efe6d0") : i > mx + 1.4 ? E.magenta : E.hotPink);
      }
    }
    if (skirt > 0) {
      const r = 4 + skirt * 9;
      for (let y = -2; y <= 3; y++) {
        const wide = r * (y === -2 ? 0.7 : y === 3 ? 0.8 : 1);
        for (let i = Math.round(-wide); i <= wide; i++) if (y < 3 || i % 2) put(p, cx + i, hip + y - 1, y < -1 ? INK.q : (i + y * 2 + 60) % 5 === 0 ? INK.Q : y > 1 ? E.plumLight : INK.q);
      }
    }
    if (high) leg(1);
    const shoulders: readonly XY[] = [[cx - 4 + lean, sh + 1], [cx + 3 + lean, sh + 1]];
    for (const i of [0, 1] as const) {
      const hand = at(shoulders[i], q.arms[i * 2 + 1]);
      const bare = skirt > 0.3;
      limb(p, [shoulders[i], at(shoulders[i], q.arms[i * 2]), hand], bare ? E.pale : "#efe6d0", bare ? "#e0b890" : "#b3a98f");
      put(p, hand[0], hand[1], E.pale);
    }
    if (q.face === "back") {
      his.wig(p, hx, head, { ...wild, back: true });
      for (let i = -6; i <= 6; i++) put(p, hx + i, head - 2, E.lime);
      return p;
    }
    const f: Art = q.face === "front" ? ["LLLLLLLLL", ".FFFFFFF.", ".KKKKKKK.", ".KUKFKUK.", ".FFFfFFF.", "..FFKFF..", "...FFF..."] : [".LLLLLLL.", "..FFFFFF.", "..FKKKKKK", "..FFFKUK.", "..FFFFFFF", "..FFFFK..", "...FFF..."];
    rows(p, hx - 4, head - 3, f, INK);
    return p;
  }
  const UP5: Pose["arms"] = [[-5, -4], [-2, -12], [5, -4], [2, -12]];
  const OUT: Pose["arms"] = [[-5, 0], [-11, -2], [5, 0], [11, -2]];
  const LOW: Pose["arms"] = [[-4, 4], [-2, 8], [4, 4], [2, 8]];
  const POINTE: Pose["legs"] = [[0, 6], [1, 12], [0, 6], [0, 12]];
  const PASSE: Pose["legs"] = [[0, 6], [1, 12], [6, 3], [1, 6]];
  const POSES = {
    stand: { face: "front", legs: POINTE, arms: UP5 },
    flutter: { face: "front", legs: [[-1, 6], [1, 12], [1, 6], [-1, 11]], arms: UP5 },
    plie: { face: "front", legs: [[-5, 4], [-2, 10], [5, 4], [2, 10]], arms: LOW, up: -2 },
    leap: { face: "front", legs: [[-7, 3], [-14, 4], [7, 3], [14, 4]], arms: OUT, up: 2 },
    look: { face: "side", legs: POINTE, arms: LOW, hair: -2 },
    spin: { face: "front", legs: PASSE, arms: LOW },
    spinSide: { face: "side", legs: PASSE, arms: LOW, hair: -4 },
    spinBack: { face: "back", legs: PASSE, arms: LOW },
    arabesque: { face: "side", legs: [[0, 6], [0, 12], [-9, -4], [-18, -8]], arms: [[-5, 2], [-10, 4], [6, -2], [13, -6]], lean: 3, bend: 1 },
    bow: { face: "side", legs: [[0, 6], [0, 12], [-5, 5], [-8, 12]], arms: [[-5, -1], [-11, -3], [4, 4], [8, 8]], lean: 4, up: -1, bend: 1 },
    deep: { face: "side", legs: [[1, 5], [0, 10], [-7, 5], [-13, 10]], arms: [[-6, -4], [-12, -7], [5, 4], [10, 9]], lean: 9, up: -3, bend: 5 },
    // Unwound.
    oh: { face: "front", legs: PASSE, arms: [[-5, 1], [-10, -3], [5, 1], [10, -3]], skirt: 0 },
    last: { face: "side", legs: [[0, 6], [0, 12], [-5, 5], [-8, 12]], arms: [[-5, -1], [-11, -3], [4, 4], [8, 8]], lean: 4, up: -1, bend: 1, skirt: 0 },
    lastDeep: { face: "side", legs: [[1, 5], [0, 10], [-7, 5], [-13, 10]], arms: [[-6, -4], [-12, -7], [5, 4], [10, 9]], lean: 9, up: -3, bend: 5, skirt: 0 }
  } as const satisfies Record<string, Pose>;
  const pose = (n: keyof typeof POSES) => both2(`himself, ${n}`, () => dancer(POSES[n]));
  const both2 = (name: string, make: () => Pix): readonly [Frame, Frame] => [once(`lake: ${name}`, make, E.plumDark), once(`lake: ${name}, turned`, () => flipped(make()), E.plumDark)];
  const wound = (n: "spin" | "spinSide" | "spinBack", s: number) => both2(`himself, ${n} ${s}`, () => dancer({ ...POSES[n], skirt: s / 5 }));
  /** The dance, in the beats of the level's own piece: which picture, and how high. Four bars, so nobody sees it all twice on the way over. */
  function dance(t: number): readonly [Frame, number] {
    const b = (t / BEAT) % 16;
    const quarter = Math.floor(b * 4);
    // On the tips of his toes; and now the jump.
    if (b < 3) return [pose(quarter % 2 ? "flutter" : "stand")[0], 0];
    if (b < 3.4) return [pose("plie")[0], 0];
    if (b < 3.8) return [pose("leap")[0], b < 3.5 || b > 3.7 ? 0 : -1];
    if (b < 4) return [pose("plie")[0], 0];
    // Did they see it?
    if (b < 5.5) return [pose("look")[b < 4.75 ? 0 : 1], 0];
    if (b < 8) return [[pose("spin")[0], pose("spinSide")[0], pose("spinBack")[0], pose("spinSide")[1]][quarter % 4], 0];
    if (b < 11) return [pose("arabesque")[b < 9.5 ? 0 : 1], 0];
    if (b < 11.5) return [pose("stand")[0], 0];
    if (b < 13.5) return [pose(b < 11.8 || b > 13.2 ? "bow" : "deep")[0], 0];
    if (b < 15) return [pose("look")[b < 14.2 ? 0 : 1], 0];
    return [pose(quarter % 2 ? "flutter" : "stand")[0], 0];
  }
  const RAFT_W = 46;
  function raft(x: number, foot: number, t: number, dark = 0) {
    const bob = view.reduced ? 0 : Math.round(Math.sin(t / 34) * 0.7);
    const y = foot - 5 + bob;
    R(x - RAFT_W / 2, y, RAFT_W, 2, INK[4]);
    R(x - RAFT_W / 2 + 1, y + 2, RAFT_W - 2, 2, INK[5]);
    R(x - RAFT_W / 2 + 3, y + 4, RAFT_W - 6, 1, INK[6]);
    for (let i = 0; i < 6; i++) {
      const lx = x - RAFT_W / 2 + 3 + i * 8;
      R(lx - 1, y - 1, 3, 2, E.amber);
      if (dark < 1) his.glow(lx, y - 1, 1, 1, "window", "#ffe9b0");
      R(lx, y - 1, 1, 1, "#fff6d8");
    }
    return y;
  }
  /** Where the raft is while he is on his way over (world x on its layer), by where he is: it keeps abreast of its only audience. */
  const START_X = 2290;
  const END_X = 2992;
  const RAFT = { from: near(2204, 16), to: near(3004, 2) };
  const raftAt = (x: number) => RAFT.from + (RAFT.to - RAFT.from) * clamp((x - START_X) / (END_X - START_X)) + Math.sin(clamp((x - START_X) / (END_X - START_X)) * Math.PI * 3) * 26;
  /** After the last flag of the crossing: the steps he goes round, stands there, bows, and goes in. */
  const PULL = 24;
  const TURNS = 62;
  const BOW = PULL + TURNS + 24;
  const IN = BOW + 44;
  const LILY_X = 62;
  function himself(x: number, foot: number, k: number, t: number, me: XY2, soon = 0) {
    if (k < 0 && view.reduced) {
      // Nothing goes along with him: there he stands behind the curtain, and there he stands by the stone.
      for (const [rx, f] of [[x - 786, pose("arabesque")[0]], [x, pose("look")[1]]] as const) stamp(f, rx - W / 2, raft(rx, foot, t) - FOOT - 1);
      return;
    }
    if (k < 0) {
      const rx = Math.round(x + (raftAt(me.x) - RAFT.to) * 0.4);
      const y = raft(rx, foot, t);
      const [f, up] = dance(t);
      stamp(f, rx - W / 2, y - FOOT + up - 1);
      if (soon) geese(x, foot, k, soon);
      return;
    }
    // Two geese take the end of it, and are on their way. He goes round; as long as it holds, the raft goes with them.
    const rx = Math.round(x + (LILY_X - 14) * smooth((k + 20) / (PULL + TURNS + 60)));
    const gone = k - IN;
    const sunk = Math.round(clamp((gone - 10) / 30) * 12);
    if (sunk < 12) {
      const back = his.under(foot);
      const y = raft(rx, foot + sunk, t, gone > 4 ? 1 : 0);
      let f: Frame;
      let up = 0;
      if (k < PULL) [f, up] = dance(t);
      else if (k < PULL + TURNS) {
        const q = k - PULL;
        // Slowly at first, and then not.
        const s = Math.floor(q < 24 ? q / 8 : 3 + (q - 24) / 5) % 4;
        const left = 5 - Math.floor((q / TURNS) * 5);
        f = s === 0 ? wound("spin", left)[0] : s === 1 ? wound("spinSide", left)[0] : s === 2 ? wound("spinBack", left)[0] : wound("spinSide", left)[1];
      } else f = k < BOW ? pose("oh")[Math.floor(k / 9) % 2] : k < BOW + 8 || k > BOW + 36 ? pose("last")[0] : pose("lastDeep")[0];
      if (gone < 22) stamp(f, Math.round(rx - W / 2 + Math.max(0, gone) * 0.9), Math.round(y - FOOT + up - 1 + Math.max(0, gone) ** 2 * 0.14));
      back();
      his.marks(rx - 14, foot - 16, 60, 20);
      his.splash(rx + 16, foot, gone - 14, 7);
    }
    if (gone > 40) {
      const s = clamp(Math.floor((gone - 40) / 9), 0, 2);
      stamp(art(`a water lily ${s}`, LILY[s]), Math.round(x + LILY_X) - 8, foot - LILY[s].length);
    }
    // The ribbon, from him to them; then it goes after them, over the trees.
    if (k > 215) return;
    const g = k - TAKE;
    if (g > 0) {
      const [fx, fy] = flown(g);
      const [x1, y1] = [x + fx, foot - fy];
      // Let go, its end goes after them as fast as they do.
      const q = Math.max(0, k - PULL - TURNS);
      const free = Math.min(1, 0.3 + q / 24);
      const [ox, oy] = flown(Math.min(g, PULL + TURNS - TAKE));
      const [x0, y0] = [rx + 3 + (fx - ox) * free, foot - 21 - (fy - oy) * free];
      const n = Math.max(1, Math.ceil(Math.max(x1 - x0, y0 - y1) / 2));
      const slack = Math.min(1, (x1 - x0) / 60);
      for (let i = 0; i <= n; i++) {
        const u = i / n;
        const wx = Math.round(x0 + (x1 - x0) * u);
        const wy = Math.round(y0 + (y1 - y0) * u + slack * (Math.sin(u * 10 - k * 0.14) * 3 * Math.sin(u * Math.PI) + 16 * u * (1 - u)));
        R(wx, wy, 3, 3, i % 6 < 2 ? INK.Q : INK.q);
      }
    }
    geese(x, foot, k, 0);
  }
  /** The age they have it at, and how far on and up from there they have it `g` steps later. */
  const TAKE = 22;
  const flown = (g: number): XY => [22 + g * 0.92 + g * g * 0.004, 22 + g * 0.62 + g * g * 0.006];
  function geese(x: number, foot: number, k: number, soon: number) {
    if (view.reduced) return;
    const e = yet(k, soon, TAKE, 29);
    const [fx, fy] = flown(Math.max(0, k - TAKE));
    for (const n of [0, 1]) {
      const [cx, cy] = comes(x + 35, foot - 22, e, 18);
      flier("goose", x + fx + 13 + n * 14 + cx, foot - fy - n * 13 + cy, step(k, soon) + n * 9, 1, 7);
    }
  }

  // --- The applause -----------------------------------------------------------------------------------------------------------------------------------
  const STICKS = [[-48, 24], [-24, 38], [0, 26], [24, 40], [48, 27]] as const;
  function applause(x: number, foot: number, k: number, t: number) {
    // (She has slept through better.)
    small("henAsleep", x + 12, foot - 4);
    STICKS.forEach(([dx, h], i) => {
      const go = 13 + ((i * 3) % 5) * 3;
      const sink = k < 0 ? 0 : smooth((k - 40 - i * 3) / 30);
      // The stick, which was a bulrush.
      const up = Math.round(h - sink * 8);
      for (let y = 0; y < up; y += 4) R(x + dx, foot - y - 4, 1, 4, sink > 0.5 ? INK[1] : (y >> 2) % 2 ? E.lime : E.hotPink);
      if (sink > 0.5) R(x + dx - 1, foot - up - 5, 3, 6, INK[6]);
      if (k >= go) {
        const s = k - go;
        const bx = x + dx + s * (0.9 + (i % 3) * 0.25);
        const by = foot - h - 4 - s * (0.55 + ((i * 3) % 4) * 0.12) - s * s * 0.006;
        if (s < 9) stamp(art("his gloves 2", GLOVES[2]), Math.round(bx) - 11, Math.round(by) - 9);
        else if (s < 110) flier("gull", bx, by, s, 1, 6);
        return;
      }
      const beat = view.reduced ? 0 : k >= 0 ? (k < 8 ? 1 : 0) : Math.floor((t + i * 17) / 13) % 3 === 0 ? 1 : 0;
      stamp(art(`his gloves ${beat}`, GLOVES[beat]), x + dx - 11, foot - h - 13);
    });
  }

  // --- The scenery ------------------------------------------------------------------------------------------------------------------------------------
  const CLOTH_W = 88;
  const CLOTH_H = 58;
  const cloth = () =>
    once("lake: the painted sunrise", () => {
      const p = pix(CLOTH_W, CLOTH_H);
      const [cx, cy] = [CLOTH_W / 2, 32];
      for (let y = 0; y < CLOTH_H; y++)
        // (Its tones are near each other: it is lifted past the eye, and must not flicker as it goes, ADR 0098.)
        for (let i = 0; i < CLOTH_W; i++) {
          const d = Math.hypot(i - cx, (y - cy) * 1.05);
          const a = Math.atan2(y - cy, i - cx);
          const ray = Math.floor(((a + Math.PI) / (Math.PI * 2)) * 22) % 2 === 0;
          let c = ray ? "#ffb070" : "#ff9db0";
          if (d < 20) c = d > 18.4 ? "#ff9db0" : "#ffbf80";
          if (y > 45) c = (y + Math.round(Math.sin(i / 5) * 1.2)) % 4 < 2 ? "#c4acf2" : "#cdb4f0";
          if (y > 45 && Math.abs(i - cx) < 14 - (y - 45) * 0.4 && (y + i) % 3) c = "#f4a38a";
          if (y < 2 || y > CLOTH_H - 3) c = "#f0a070";
          put(p, i, y, c);
        }
      // His face on it.
      rows(p, cx - 13, cy - 7, ["KKKKKKKKKKKKKKKKKKKKKKKKKK", "KKUUUUUUUKKKKKKUUUUUUUKKKK", ".KUUMMUUHK....KUUMMUUHHK..", ".KUMMUUHHK....KUMMUUHHHK..", "..KUUUHHK......KUUUHHHK...", "...KKKKK........KKKKKK...."], INK);
      rows(p, cx - 8, cy + 4, ["K..............K", "KK............KK", ".KMMMMMMMMMMMMK.", "..KMMMMMMMMMMK..", "...KKKKKKKKKK..."], INK);
      return p;
    }, null);
  const BACK = 84;
  const FLOCK = ["gull", "drake", "goose", "hen", "goose", "drake", "gull"] as const;
  function scenery(x0: number, foot: number, k: number, _t: number, _me: XY2, soon = 0) {
    const x = x0 + (upright() ? 0 : 50);
    const top = foot - CLOTH_H - 8;
    const off = Math.max(0, k - 30);
    const lift = off * off * 0.017 + off * 0.1;
    const side = -off * off * 0.006 - off * 0.1;
    const pole = k < 0 ? 0 : smooth((k - 50) / 30);
    for (const s of [-1, 1]) {
      const h = Math.round(CLOTH_H + 12 - pole * (CLOTH_H - 6));
      R(x + s * (CLOTH_W / 2 + 2) - 1, foot - h, 1, h, INK[4]);
      R(x + s * (CLOTH_W / 2 + 2), foot - h, 1, h, INK[6]);
    }
    if (lift < 260) {
      const f = cloth();
      if (off === 0) stamp(f, x - CLOTH_W / 2, top);
      else ripple(f, x - CLOTH_W / 2 + side, top - lift, k);
      // From behind him, over his head, in a line.
      const e = yet(k, soon, 26, 41);
      if (k >= 0 || soon)
        FLOCK.forEach((kind, i) => {
          if (i === 0 && k > BACK) return;
          const ax = x - CLOTH_W / 2 + 5 + i * 13;
          // (On its side the hide's wall is before them soon enough: across the open sky first.)
          const [cx, cy] = comes(ax, top, e, (6 - i) * 13, 2.3);
          flier(kind, ax + side + cx, top - lift - 6 - (i % 2) * 3 + cy + (off ? wave(ax - x, k) : 0), step(k, soon) + i * 3, e > 0 ? 1 : -1, off && off < 26 ? 7 : 11);
        });
    }
    // One of them thinks better of it, and has the pole.
    if (k > BACK && k <= BACK + 34) {
      const u = smooth((k - BACK) / 34);
      flier("gull", x - CLOTH_W / 2 - 18 + u * 16, top - 61 + u * (foot - 22 - top + 61), k, 1, 6);
    }
    if (k > BACK + 34) small("gull", x - CLOTH_W / 2 - 2, foot - 18);
  }
  const wave = (u: number, k: number) => Math.round(Math.sin(u * 0.09 - k * 0.1) * 2);
  /** A cloth held along its upper edge: drawn a strip at a time, each hanging from its own bird. */
  function ripple(f: Frame, x: number, y: number, k: number) {
    strips(f).forEach((s, i) => stamp(s, Math.round(x) + i * 8, Math.round(y) + wave(i * 8 - CLOTH_W / 2, k)));
  }
  const strips = (f: Frame): Frame[] => Array.from({ length: CLOTH_W / 8 }, (_, i) => once(`${f.name}, strip ${i}`, () => {
    const p = pix(8, CLOTH_H);
    const r = f.runs;
    for (let j = 0; j < r.length; j += 4) for (let n = 0; n < r[j + 2]; n++) if (r[j] + n >= i * 8 && r[j] + n < i * 8 + 8) put(p, r[j] + n - i * 8, r[j + 1], f.ink[r[j + 3]]);
    return p;
  }, null));

  // --- The two who can ------------------------------------------------------------------------------------------------------------------------------
  const onWater = (head: keyof typeof GREBE_HEAD): readonly [Frame, Frame] => {
    const make = () => {
      const p = laid(GREBE_BODY, 26, 21, 0, 8);
      rows(p, 0, 0, GREBE_HEAD[head], INK);
      return p;
    };
    return [once(`lake: a grebe, ${head}`, make, null), once(`lake: a grebe, ${head}, turned`, () => flipped(make()), null)];
  };
  const risen = (n: number): readonly [Frame, Frame] => {
    const make = () => {
      const p = laid(RISEN_BODY, 24, 36, 0, 11);
      rows(p, 0, 0, RISEN_HEAD[n], INK);
      return p;
    };
    return [once(`lake: a grebe risen ${n}`, make, null), once(`lake: a grebe risen ${n}, turned`, () => flipped(make()), null)];
  };
  const diving = () => both("a grebe going under", GREBE_UNDER, 26);
  /** They shake their heads at each other, first the one and then the other. */
  const SHAKE = ["level", "out", "away", "out", "level", "level"] as const;
  /** From the rune: under, up again with weed, together, and up. */
  const UNDER = 12;
  const UP = 34;
  const MEET = 60;
  function grebes(x0: number, foot: number, k: number, t: number) {
    const still = view.reduced;
    // (Between the hide's last post and the edge of the view, both ways up.)
    const x = x0 + (upright() ? -8 : 12);
    // The sun's road, where they are.
    for (let j = 0; j < 9; j++)
      for (let i = 0; i < 7; i++) {
        const drift = still ? 0 : Math.floor(t / 16 + rnd(j, i) * 9);
        const at = (rnd(i + drift * 0.13 - (drift * 0.13) % 1, j) - 0.5) * (54 - Math.abs(j - 4) * 7);
        R(Math.round(x + at), foot - 9 + j * 2, 3 + Math.floor(rnd(j, i + 3) * 6), 1, (i + j) % 3 ? "#ffd894" : "#ffecc0");
      }
    for (const [s, i] of [[1, 0], [-1, 1]] as const) {
      const d = s > 0 ? 0 : 1;
      const at = (f: Frame, dx: number, dy: number, w: number, h: number) => stamp(f, Math.round(x - s * dx - w / 2), Math.round(foot - h + dy));
      const back = his.under(foot);
      if (k < UNDER) {
        const q = still ? 0 : Math.floor(t / 16 + i * 3) % SHAKE.length;
        at(onWater(k < 0 ? SHAKE[q] : "level")[d], 21, 0, 26, 20);
      } else if (k < UP) at(diving()[d], 21 - (k - UNDER) * 0.3, (k - UNDER) * 0.7 - 1, 26, 6);
      else if (k < MEET) at(onWater("weed")[d], 27 - 13 * smooth((k - UP - 4) / (MEET - UP - 4)), Math.max(0, UP + 8 - k) * 2.4, 26, 20);
      else {
        const up = smooth((k - MEET) / 14);
        // Treading water, they lean a little this way and that, together, and shake their weed by turns.
        const beat = still ? 0 : Math.floor(t / 14) % 8;
        const n = beat === 3 + i * 4 ? 2 : (beat + i) % 2;
        const sway = still ? 0 : Math.round(Math.sin(t / 28) * 2);
        at(risen(n)[d], 7 - s * sway, 17 * (1 - up) - (still ? 0 : (beat + i) % 2), 24, 35);
      }
      back();
      if (k < MEET) continue;
      const f = still ? 0 : Math.floor(t / 6 + i * 2) % 3;
      for (let j = 0; j < 5; j++) R(x - s * (2 + ((j * 4 + f * 2) % 15)), foot - ((j + f) % 3), 2, 1, "#fff2cc");
    }
  }

  // --- All of it, in the order of a theatre ---------------------------------------------------------------------------------------------------------
  // Their pictures, one a frame from the level's first on, so none is made as it is first seen.
  const walk = (n: 0 | 1) => art(`a goose walking ${n}`, GOOSE_WALK[n]);
  const sits = (...kinds: Sitting[]) => kinds.map((k) => () => both(k, BIRD[k], BIRD[k][0].length)[0]);
  const upTo = (n: number) => Array.from({ length: n }, (_, i) => i);
  const FIRST = [wig, nest, ...upTo(3).map((i) => () => crying(i)), () => art("a seat", SEAT_BACK), () => art("a seat's front", SEAT_FRONT), ...sits("drakeAsleep", "henAsleep", "drakeUp", "henUp"), ...wings("drake", "hen"), ...upTo(6).map((i) => () => flat(i >> 1, 1 + (i & 1))), () => art("reeds", REEDS)];
  const SECOND = [() => swan(0), () => swan(1), () => over(1), () => over(2), () => over(3), () => walk(0), () => walk(1), ...upTo(3).map((i) => () => art(`a gosling ${i}`, GOSLING[i]))];
  const THIRD = [...upTo(FULL + 1).map((i) => () => boat(i)), () => art("a coot's nest", COOT_NEST), () => art("a coot 0", COOT[0]), () => art("a coot 1", COOT[1]), () => both("a coot swimming", COOT[0], 15)[0]];
  const FOURTH = [() => birchOf(62, 1), () => birchOf(58, 2), () => art("his mirror", MIRROR), ...TUTUS.map((w) => () => tutu(w)), ...TUTUS.map((w) => () => cup(w)), ...wings("thrush"), () => both("a thrush's head", THRUSH_HEAD, 8)[0]];
  const FIFTH = [() => birchOf(76, 3), () => birchOf(80, 4), () => art("a small nest", NEST), ...wings("gull")];
  const names = Object.keys(POSES) as (keyof typeof POSES)[];
  const SIXTH = [...names.flatMap((n) => [() => pose(n)[0], () => pose(n)[1]]), ...[5, 4, 3, 2, 1].flatMap((s) => [() => wound("spin", s)[0], () => wound("spinSide", s)[0], () => wound("spinBack", s)[0], () => wound("spinSide", s)[1]]), ...wings("goose"), ...upTo(3).map((i) => () => art(`a water lily ${i}`, LILY[i]))];
  const SEVENTH = upTo(3).map((i) => () => art(`his gloves ${i}`, GLOVES[i]));
  const EIGHTH = [cloth, ...upTo(CLOTH_W / 8).map((i) => () => strips(cloth())[i]), ...sits("gull")];
  const LAST = [...(["level", "out", "away", "weed"] as const).flatMap((h) => [() => onWater(h)[0], () => onWater(h)[1]]), () => diving()[0], () => diving()[1], ...upTo(6).map((i) => () => risen(i >> 1)[i & 1])];
  return [
    { name: "audience", flag: 0, at: 0.4, own: true, marked: true, half: 104, ends: 150, x: near(460, 8), y: at.bank, ahead: FIRST, draw: audience },
    { name: "little swans", flag: 1, at: 0.4, own: true, marked: true, half: 96, ends: 110, x: near(908, 34), y: at.bank, ahead: SECOND, draw: little },
    { name: "swan boat", flag: 2, at: 0.4, own: true, marked: true, half: 82, ends: 170, x: near(1324, 53), y: at.bank + 2, ahead: THIRD, draw: swanBoat },
    { name: "dressing room", flag: 3, at: 0.4, own: true, marked: true, half: 104, ends: 120, x: near(1644, 10), y: at.bank, ahead: FOURTH, draw: dressing },
    // (Behind the curtain until it is taken: it is drawn after him.)
    { name: "himself", flag: 5, at: 0.4, own: true, marked: true, get half() { return view.reduced ? 820 : 400; }, ends: 220, x: RAFT.to, y: at.bank + 2, ahead: SIXTH, draw: himself },
    { name: "curtain", flag: 4, at: 0.4, own: true, marked: true, half: 110, ends: 151, x: near(2204, 16), y: at.bank, ahead: FIFTH, draw: curtain },
    { name: "applause", flag: 6, at: 0.4, own: true, marked: true, half: 170, ends: 170, x: near(3276, 26), y: at.bank, ahead: SEVENTH, draw: applause },
    { name: "scenery", flag: 7, at: 0.4, own: true, marked: true, half: 150, ends: 160, x: near(3756, 50), y: at.bank, ahead: EIGHTH, draw: scenery },
    // (Past the last flag nothing says where they are seen but this: with reduced motion no layer lags, and it is there that they are.)
    { name: "grebes", flag: 8, at: 0.4, own: true, marked: true, half: 56, ends: 100, get x() { return view.reduced ? 4110 : 4236; }, y: at.bank + 2, ahead: LAST, draw: grebes }
  ];
}
/** The place on the near layer that is seen `dx` px past the middle of the view as he touches the flag at x. */
function near(flag: number, dx: number): number {
  return Math.round(flag + 60 + dx / 0.4);
}
type XY = readonly [number, number];
type XY2 = Worn extends { draw(x: number, y: number, age: number, t: number, me: infer M): void } ? M : never;
