import type { Phase } from "@larshansen/pixelkit/oslo";
import { mix } from "@larshansen/pixelkit/paint";
import { horizonColor } from "@larshansen/pixelkit/sky";
import type { LevelDef } from "../levels/types";

// The haze behind the play lane (order 22, A6; it was there since the far layers were, toward the horizon's colour):
// each far layer is washed toward the level's air, more the further it is, so what he plays with stands forward.
// The wash is the fill each far pass already made toward the horizon (`stage.ts`'s haze), now toward the level's air:
// no rectangle and no canvas of its own. The street's backdrop pass gains that one fill. (Folding the haze and the
// night's tint into one fill was tried; it cost a quarter of a kilobyte of the first script, which order 21 had used.)

/** The far, mid and near layers' haze, unless a level says otherwise: the farthest most. */
export const HAZE: readonly [number, number, number] = [0.5, 0.4, 0.3];

/** A level's haze for its far, mid and near layers. */
export const hazeOf = (def: Pick<LevelDef, "haze">): readonly [number, number, number] => def.haze ?? HAZE;

/** The street's own backdrop (the buildings right behind him): the lightest of the haze; none under the ground, nor on the line map, whose stations are its backdrop. */
export const BACK_HAZE = 0.08;
export const backHazeOf = (def: Pick<LevelDef, "id" | "haze" | "underground">): number => (def.id === "kart" || def.underground || (def.haze && def.haze.every((h) => h === 0)) ? 0 : BACK_HAZE);

/**
 * The colour of a level's air under a phase: the sky's own at its horizon (cool pale blue by day, warm at sunset,
 * deep blue at night), or, in snow and mist (`LevelDef.air`), a grey-white by day and the night's blue a little
 * lightened by it after dusk.
 */
export function airOf(def: Pick<LevelDef, "air" | "looks">, phase: Phase, looked = true): string {
  // A place's own sky (order 82): its horizon; only while it can be drawn (order 86, #254: without feel's file the kit's sky is).
  const sky = (looked ? def.looks?.[phase]?.low : undefined) ?? horizonColor(phase);
  if (!def.air) return sky;
  return phase === "day" ? def.air : mix(sky, def.air, 0.25);
}

/**
 * Order 86 (#255): the light a level's far layers and mid-ground are washed toward: its own far light in an hour it names one for
 * (`LevelDef.farLight`: a morning's lilac shade, rain's green slate, a spring day's green), else its air. So neighbours' far views stand apart.
 */
export const farAirOf = (def: Pick<LevelDef, "air" | "looks" | "farLight">, phase: Phase, looked = true): string => def.farLight?.[phase] ?? airOf(def, phase, looked);
