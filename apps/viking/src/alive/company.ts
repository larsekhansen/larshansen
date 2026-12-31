import type { Voice } from "@larshansen/pixelkit/sfx";
import type { Play } from "../game/play";
import type { Raven } from "../raven/raven";

// The raven's place in feel's file (order 150, ADR 0136): what the page asks of him, and nothing of him himself. He is a file of his own (`raven/`),
// asked for after the first picture of a level that has places for him. Take the
// line `createCompany` out of `render/feel.ts` and he is gone.

type Company = {
  visit(p: Play): void;
  /** After a picture of the level. */
  drawn(): void;
  step(p: Play): void;
  draw(p: Play, alpha: number): void;
  /** The flag he sits on the top of, or null. */
  onFlag(): number | null;
};

export function createCompany(o: { sound(parts: readonly Voice[], x: number): void; }): Company {
  const q = typeof location === "undefined" ? new URLSearchParams() : new URLSearchParams(location.search);
  const alone = q.has("debug") && q.has("alone");
  let play: Play | null = null;
  let raven: Raven | null = null;
  let asked = false;
  let drawn = 0;
  const fetchAll = async () => {
    const r = await import("../raven/raven");
    raven = r.createRaven({ sound: o.sound });
    if (play) raven.visit(play);
  };
  // For `?debug` and the tools: where he is and what he is at (`document.getElementById("stage").company()`, on a stepped page alone).
  const state = () => ({ raven: raven?.state ?? null });
  if (q.has("debug") && typeof document !== "undefined") Object.assign(document.getElementById?.("stage") ?? {}, { company: state });
  return {
    visit(p) {
      play = p;
      drawn = 0;
      raven?.visit(p);
    },
    drawn() {
      if (alone || !play?.def.ravens || ++drawn < 3) return;
      if (!asked) {
        asked = true;
        void fetchAll().catch(() => void (asked = false));
      }
    },
    step: (p) => raven?.step(p),
    draw: (p, alpha) => raven?.draw(p, alpha),
    onFlag: () => raven?.onFlag ?? null
  };
}
