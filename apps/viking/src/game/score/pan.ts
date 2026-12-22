import type { Where } from "@larshansen/pixelkit/sfx";

// Sound where it happens (order 119, ADR 0099, A3.4): a thing of the world is heard to its side of the view, and a little quieter
// beyond its edge. His own sounds, the interface's and the music stay in the middle; with Mono chosen (X1) everything does.
//
// - **How far**: the thing's x against the middle of the view, over the view's half width, so a thing at the view's edge is as far to
//   its side upright as on a wide screen (the view is narrower upright, and its half width with it); at most `PAN.most` to a side.
// - **How gently**: a phone's one speaker or one earbud must lose nothing. A panner sends a sound to each side by the specification's
//   equal power, and the kit makes it up (`PANNED`, √2) so that in the middle it is the sound unpanned on both sides; at `PAN.most` the
//   two sides added are 0.84 dB under the sound unpanned (at 0.6 they would be 1.003 under, just over the 1 dB the order allows).
// - **Beyond the edge**: `PAN.far` dB quieter at half a view's width past it and further, in a straight line from nothing at the edge
//   (in decibels); never silent, and its sign is drawn as ever (ADR 0040).

/** At most this far to a side; and how much quieter (dB) a thing half a view or more beyond the view's edge is. */
export const PAN = { most: 0.55, far: 4 } as const;

/** Every sound in the middle (Mono on the settings card, `viking.mono`): set by feel's file as it starts and by the card. */
export const mono = { on: false };

/**
 * Where a thing at world x is heard, for a view whose left is at `camX` and `w` wide (art pixels): its pan and how much quieter, or
 * undefined in the middle of the view (the sound as it always was).
 */
export function whereOf(x: number, camX: number, w: number): Where | undefined {
  const half = w / 2;
  if (!(half > 0) || !Number.isFinite(x)) return undefined;
  const d = (x - (camX + half)) / half;
  const pan = mono.on ? 0 : PAN.most * Math.max(-1, Math.min(1, d));
  const db = -PAN.far * Math.min(1, Math.max(0, Math.abs(d) - 1));
  return pan || db ? { pan, db } : undefined;
}

/** A place's own sound (order 80) to its side, `across` over its reach: as far as a named sound at most, and none with Mono. */
export const placePan = (across: number) => (mono.on ? 0 : Math.max(-1, Math.min(1, across)) * PAN.most);
