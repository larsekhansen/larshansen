// The viking page's own locks (order 92, ADR 0074): how long the page holds him, in steps of a sixtieth of a second, and what cuts
// each short. The rules' locks (the dash, the shield, a cannon) are the rules' own (`play.ts`, `shield.ts`), the moments' (a life lost,
// a boss met) `alive/moments.ts`'s, the holds after a hit or a stomp `render/feel.ts`'s, the card's `card.ts`'s. Every one of them is a
// row of the cancel table in `apps/viking/docs/DESIGN.md` ("Nothing in the way"), and `locks.test.ts` holds the table to the code.

/** The arrival from the front page: the helmet drops onto him, the cape unrolls (left alone, 70 steps, as since order 27). */
export const ARRIVE_STEPS = 70;
/** The rune's flight to its slot in the bar; the card comes at its end (or the level's flourish's, if longer). */
export const FLIGHT_STEPS = 50;
/** The rune's flight's first steps, which no press cuts short (order 92): the rune is seen to leave. After them a key or a tap shows the card. */
export const FLIGHT_BEAT = 12;
/** What cuts the arrival short (order 92): a press of a move, the jump, up (a jump here: he stands clear of the door) or the dash. */
export const ARRIVE_CUT = ["left", "right", "jump", "up", "dash"] as const;

/** Order 92's rules on the page, each off under `?debug` by its name (`&arrive=0`, `&flight=0`, `&door=0`, `&lead=0`). */
export const RULES = ["arrive", "flight", "door", "lead"] as const;
export const ruleOn = (q: URLSearchParams, rule: (typeof RULES)[number]) => !(q.has("debug") && q.get(rule) === "0");
/**
 * The viking page's walk through a door (order 92; the kit's `walkIn`, whose own pace, the front page's and the maze's, is 10, 20 and 14,
 * 44 steps): drawn to the door's middle in 6 steps (half the way left each step), the door open as he fades into it over 10, the dark over
 * 8: 24 steps. The next place then comes up out of the dark over 10 steps with his keys his own (`stepOnce`, as after the mound).
 */
export const DOOR_WALK = { draw: 6, ease: 0.5, open: 10, dark: 8 };
/** The steps the next place takes to come up out of the dark after a door (order 92), his keys his own from the first. */
export const DOOR_FADE_IN = 10;
