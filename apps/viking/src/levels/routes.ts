// The scripted routes through all ten levels, played by the tests with the real rules and the
// front page's single jump: each must clear its level without a fall or a heart lost, raising
// every flag, and take at least a minute. Each lives in its own file, so the page under
// `?debug&auto` fetches only the one it plays.

export { LANGKAIA_ROUTE } from "./routes/langkaia";
export { AKERSHUS_ROUTE } from "./routes/akershus";
export { RADHUSET_ROUTE } from "./routes/radhuset";
export { SLOTTET_ROUTE } from "./routes/slottet";
export { HOLMENKOLLEN_ROUTE } from "./routes/holmenkollen";
export { AKERSELVA_ROUTE } from "./routes/akerselva";
export { NORDMARKA_ROUTE } from "./routes/nordmarka";
export { STORTINGET_ROUTE } from "./routes/stortinget";
export { EKEBERG_ROUTE } from "./routes/ekeberg";
export { NABOLAGET_ROUTE } from "./routes/nabolaget";
export { BYGDOY_ROUTE } from "./routes/bygdoy";
export { VIGELANDSPARKEN_ROUTE } from "./routes/vigelandsparken";
export { KORKETREKKEREN_ROUTE } from "./routes/korketrekkeren";
export { OSTENSJOVANNET_ROUTE } from "./routes/ostensjovannet";
export { BJORVIKA_ROUTE } from "./routes/bjorvika";
export { GAMLEBYEN_ROUTE } from "./routes/gamlebyen";
export { ENCORE_ROUTE } from "./routes/encore";

import type { Move } from "../game/bot";
import { AKERSELVA_SNAPPY_ROUTE } from "./routes/akerselva";
import { AKERSHUS_SNAPPY_ROUTE } from "./routes/akershus";
import { EKEBERG_SNAPPY_ROUTE } from "./routes/ekeberg";
import { GAMLEBYEN_SNAPPY_ROUTE } from "./routes/gamlebyen";
import { HOLMENKOLLEN_SNAPPY_ROUTE } from "./routes/holmenkollen";
import { RADHUSET_SNAPPY_ROUTE } from "./routes/radhuset";
import { STORTINGET_SNAPPY_ROUTE } from "./routes/stortinget";
import { VIGELANDSPARKEN_SNAPPY_ROUTE } from "./routes/vigelandsparken";

/**
 * The routes the snappy body plays where the classic body's go another way with it (order 72, ADR 0059): each a copy of the classic
 * route with the few moves its timing needs changed, beside it in the level's route file. Rådhuset, Holmenkollen, Akerselva and Gamlebyen
 * for the scripted player (its clear, a flag or a heart); Stortinget and Ekeberg, and more of Holmenkollen and Akerselva, for the sloppy
 * player, which went somewhere the route never goes far more often than with the classic body. Since order 89 (ADR 0071), for the hang at the
 * top of a held jump: Vigelandsparken for a heart (it carried him onto the plinth statue's head), Akershus for the sloppy player (into the
 * crow over the wall-walk's first gap). Every other level and the encore play one route with both bodies.
 */
export const SNAPPY_OWN: Record<string, Move[]> = {
  radhuset: RADHUSET_SNAPPY_ROUTE,
  holmenkollen: HOLMENKOLLEN_SNAPPY_ROUTE,
  akerselva: AKERSELVA_SNAPPY_ROUTE,
  stortinget: STORTINGET_SNAPPY_ROUTE,
  ekeberg: EKEBERG_SNAPPY_ROUTE,
  gamlebyen: GAMLEBYEN_SNAPPY_ROUTE,
  vigelandsparken: VIGELANDSPARKEN_SNAPPY_ROUTE,
  akershus: AKERSHUS_SNAPPY_ROUTE
};
