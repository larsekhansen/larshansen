import type { Voice } from "@larshansen/pixelkit/sfx";

/** His wings when he is in a hurry: the only sound there is then. */
export const WINGS: readonly Voice[] = [["n", 700, 260, 0.09, 0.05], ["n", 1500, 500, 0.05, 0.018, 0.015]];
/** The one who answers: a bird too, a third higher and quicker, three small knocks and a tail, and the wind has taken the bottom out of it. */
export const ANSWER: readonly Voice[] = [
  ["t", "triangle", 392, 523, 0.09, 0.05], ["t", "sawtooth", 784, 1046, 0.08, 0.012], ["n", 2200, 2600, 0.1, 0.02],
  ["t", "triangle", 587, 494, 0.1, 0.055, 0.13], ["t", "sawtooth", 1175, 988, 0.09, 0.012, 0.13],
  ["t", "triangle", 523, 330, 0.34, 0.05, 0.25], ["t", "sawtooth", 1046, 660, 0.26, 0.011, 0.25], ["n", 2400, 1200, 0.42, 0.026, 0.2]
];
/** The same from far down, who thinks that he has to shout: smaller, and a little too loud (order 158). */
export const SHOUTS: readonly Voice[] = ANSWER.map((v) => (v[0] === "t" ? ["t", v[1], v[2] * 1.12, v[3] * 1.12, v[4], v[5] * 1.3, v[6] ?? 0] : ["n", v[1], v[2], v[3], v[4] * 1.2, v[5] ?? 0]) as Voice);
