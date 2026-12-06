import { TILE } from "@larshansen/pixelkit/config";
import type { View } from "../levels/types";
import { GULL, WAGTAIL, answers, drawAnswers, flock } from "./answers";

// What answers him at Langkaia (order 55), wholly in feel's file: Langkaia is the first script's level, and what it draws itself
// costs every visitor, so its own file is not touched. Gulls sit on the iron bollards of the quay's kerb (the kit's quay draws one
// every ninth column, its cap six pixels over the kerb) and lift off as he comes along the quay, as the gull on the jetty's last post
// has since order 13; they are back once he has long gone. Drawn behind the lane by feel's `invasion` hook, which the page calls for
// every level after its backdrop; the bollards stand clear of the gulls' feet, so the tiles drawn after them do not cover them.

/**
 * The quay's kerb row and the bollards with a gull: two along the quay under the Opera's roof, which he comes down past and walks; the
 * others have a coin, an enemy or a bench beside or over them, or a glammed gull flying over (a bird beside a coin could be taken for
 * something to take, a gull under a glammed one for its likeness). The second was on the bollard at 49 until order 56, 8 pixels from
 * the glammed pigeon who starts there (`alive/answers.test.ts` holds every resting bird a tile from such things).
 */
const KERB = 16;
const BOLLARDS = [13, 40];

/**
 * Order 66: a pair of white wagtails on the quay, each on its own: one short of the post of the sign "The Opera", one in front of
 * Runesmia's right-hand corner by the crates (Runesmia's door, the coins over the quay and the crates a tile and more off); each flies
 * off along the quay ahead of him as he comes to it, and is back once he has long gone.
 */
const WAGTAILS = [19 * TILE + 12, 28 * TILE + 12];

const LIST = answers("langkaia", [
  ...BOLLARDS.map((c, i) => flock(`a gull on the bollard at ${c}`, GULL, [{ x: c * TILE + 8, y: KERB * TILE - 6, facing: i % 2 ? 1 : -1 }])),
  ...WAGTAILS.map((x, i) => flock(`a white wagtail on the quay ${i + 1}`, WAGTAIL, [{ x, y: KERB * TILE, facing: i ? 1 : -1 }]))
]);

/** Langkaia's answers, those on the screen (the flock needs only the clock of the view). */
export function drawLangkaiaAnswers(t: number) {
  drawAnswers(LIST, { t } as View, "back");
}
