import { TILE } from "@larshansen/pixelkit/config";
import type { View } from "../levels/types";
import { GULL, answers, drawAnswers, flock } from "./answers";

// What answers him at Langkaia (order 55), wholly in feel's file: Langkaia is the first script's level, and what it draws itself
// costs every visitor, so its own file is not touched. Gulls sit on the iron bollards of the quay's kerb (the kit's quay draws one
// every ninth column, its cap six pixels over the kerb) and lift off as he comes along the quay, as the gull on the jetty's last post
// has since order 13; they are back once he has long gone. Drawn behind the lane by feel's `invasion` hook, which the page calls for
// every level after its backdrop; the bollards stand clear of the gulls' feet, so the tiles drawn after them do not cover them.

/** The quay's kerb row and the bollards with a gull: the first three along the quay where he walks it from the Opera, and one by the ship. */
const KERB = 16;
const BOLLARDS = [22, 40, 58, 184];

const LIST = answers(
  "langkaia",
  BOLLARDS.map((c, i) => flock(`a gull on the bollard at ${c}`, GULL, [{ x: c * TILE + 8, y: KERB * TILE - 6, facing: i % 2 ? 1 : -1 }]))
);

/** Langkaia's answers, those on the screen (the flock needs only the clock of the view). */
export function drawLangkaiaAnswers(t: number) {
  drawAnswers(LIST, { t } as View, "back");
}
