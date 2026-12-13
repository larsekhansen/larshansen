import { PALETTE as P, PLANTS } from "@larshansen/pixelkit/palette";
import { mix } from "@larshansen/pixelkit/paint";
import { kept, rampOf } from "./ramp";
import { toneOf } from "./upright";
import { ROLE_GUARD } from "./ground";

// The materials order 88 redrew (G35, ADR 0070), as ramps that shift hue (`alive/ramp.ts`): five tones darkest first, the face in the
// middle, each step into shade cooler and each toward the light warmer. Worked out once, as feel's file comes. (A level's own swatches
// are its own file's, so the park's limes and the mills' brick are worked out in their levels' files: feel's file may not import them.)

/**
 * Leaves: 14 degrees a step, their lit leaf a little less saturated than their face and their shade much less (a dark tone of the same
 * chroma is a more saturated colour to the eye: behind the lane it would stand out against the figures, order 88's G36).
 */
export const LEAVES = { turnBy: 14, chroma: 0.9, shade: 0.72 };
/** The mid-ground's broad-leafed trees (a summer green, hazed by its pass): deep, shade, face, light, a lit leaf. */
export const LEAF = rampOf("#5b7354", 2, 2, 7, LEAVES);
/** The mid-ground's birches: a lighter, yellower green. */
export const BIRCH = rampOf("#7c9a52", 2, 2, 7, LEAVES);
/** The mid-ground's spruce: a dark blue-green, a step of light on its boughs' tips. */
export const NEEDLE = rampOf("#40574b", 2, 2, 6, LEAVES);
/** The bank's trees by the river (Akerselva): an alder's green and a birch's. */
export const ALDER = rampOf(PLANTS.leaves, 2, 2, 7, LEAVES);
export const BIRCH_LEAF = rampOf(PLANTS.birchLeaves, 2, 2, 6, LEAVES);
/**
 * The lane's water (order 88): deepest first, its face the kit's water. Lighter at its top, where it takes the sky's light, toward cyan,
 * and deeper below toward the blue-violet of the deep, each tone kept from his blue (`kept`): the water is a field he stands over.
 */
export const WATER = rampOf(P.water, 2, 2, 5, { turnBy: 12 }).map((c, i) => (i === 2 ? c : kept(i < 2 ? mix(P.water, "#2b6a8e", i ? 0.5 : 1) : mix(P.water, P.foam, i === 3 ? 0.2 : 0.45), c, ROLE_GUARD)));
/** The kit's cloud by day, drawn since order 88 as the places' cumulus is (`alive/heavens.ts`): darkest first. */
export const cloudDay = () => toneOf("day").cumulus.slice().reverse();
