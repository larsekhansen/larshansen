export const V = "../../src";
export const PK = "../../../../packages/pixelkit/src";
const imp = (p: string) => import(`${V}/${p}`);
const _play = await imp("game/play.ts");
const _phys = await import(`${PK}/physics.ts`);
/** The shield's rules go into every play: in line 1 he does not have it, Bygdøy gives it at its prow, and after Bygdøy it is his. */
const _shield = (await imp("game/shield.ts")).SHIELD_RULES;
/**
 * The body the players play (order 71, ADR 0059): `FEEL=snappy` in the environment for the viking page's body; the classic one
 * otherwise, as every run file before order 71 was played (then no play is given a body, and the runs are as they were, byte for byte).
 */
export const FEEL: string = process.env.FEEL ?? "classic";
/**
 * Order 89's rules turned off by name (`OFF=corner,ledge,apex,clock`, or `OFF=all`): with all four off the snappy body is the one before
 * order 89, and its run files are order 72's (`o89/levels.md`). The classic body has none of them, so `OFF` changes nothing for it.
 */
const _kit = await import(`${PK}/snappy.ts`);
export const OFF: string[] = process.env.OFF === "all" ? [..._kit.RULES] : (process.env.OFF ?? "").split(",").filter(Boolean);
for (const r of OFF) if (!_kit.RULES.includes(r)) throw new Error(`OFF=${r}: no such rule (${_kit.RULES.join(", ")})`);
const _feel = FEEL === "classic" ? {} : { feel: OFF.length ? _kit.without(_kit.FEELS[FEEL], OFF) : _kit.FEELS[FEEL] };
if (FEEL !== "classic" && !_feel.feel) throw new Error(`FEEL=${FEEL}: no such body`);
/**
 * Help (order 106, ADR 0088): `HELP=1` in the environment plays every level with it on (five hearts; the players then go on after a
 * Game over, `sloppy.ts`). Without it no play is given help, and every run is as it was, byte for byte.
 */
export const HELP = process.env.HELP === "1";
const _help = HELP ? { help: true } : {};
export const play = { ..._play, newPlay: (def: any, opts: any = {}) => _play.newPlay(def, { shield: _shield, hasShield: def.rune > 10 || def.id === "encore", ..._feel, ..._help, ...opts }), placeBodyAt: (p: any, x: number, bottom: number) => _phys.placeBody(p.body, x, bottom) };
export const physics = _phys;
export const bot = await imp("game/bot.ts");
export const R = await imp("levels/routes.ts");
/**
 * The routes the players play (order 72): the classic routes unless `ROUTES=snappy`, which plays the snappy body's own route where a
 * level has one (`SNAPPY_OWN` in `levels/routes.ts`; every other level and the encore share theirs). `FEEL=snappy` alone is order 71's
 * reference: the snappy body on the classic routes, its run files kept byte for byte; `FEEL=snappy ROUTES=snappy` is order 72's.
 */
export const ROUTES: string = process.env.ROUTES ?? "classic";
if (ROUTES !== "classic" && ROUTES !== "snappy") throw new Error(`ROUTES=${ROUTES}: no such set of routes`);
const own = (id: string, route: unknown) => (ROUTES === "snappy" ? (R.SNAPPY_OWN[id] ?? route) : route);
export const LEVELS = [
  ["langkaia", (await imp("levels/langkaia.ts")).LANGKAIA, own("langkaia", R.LANGKAIA_ROUTE)],
  ["akershus", (await imp("levels/akershus.ts")).AKERSHUS, own("akershus", R.AKERSHUS_ROUTE)],
  ["radhuset", (await imp("levels/radhuset.ts")).RADHUSET, own("radhuset", R.RADHUSET_ROUTE)],
  ["slottet", (await imp("levels/slottet.ts")).SLOTTET, own("slottet", R.SLOTTET_ROUTE)],
  ["holmenkollen", (await imp("levels/holmenkollen.ts")).HOLMENKOLLEN, own("holmenkollen", R.HOLMENKOLLEN_ROUTE)],
  ["akerselva", (await imp("levels/akerselva.ts")).AKERSELVA, own("akerselva", R.AKERSELVA_ROUTE)],
  ["nordmarka", (await imp("levels/nordmarka.ts")).NORDMARKA, own("nordmarka", R.NORDMARKA_ROUTE)],
  ["stortinget", (await imp("levels/stortinget.ts")).STORTINGET, own("stortinget", R.STORTINGET_ROUTE)],
  ["ekeberg", (await imp("levels/ekeberg.ts")).EKEBERG, own("ekeberg", R.EKEBERG_ROUTE)],
  ["nabolaget", (await imp("levels/nabolaget.ts")).NABOLAGET, own("nabolaget", R.NABOLAGET_ROUTE)],
  ["bygdoy", (await imp("levels/bygdoy.ts")).BYGDOY, own("bygdoy", R.BYGDOY_ROUTE)],
  ["vigelandsparken", (await imp("levels/vigelandsparken.ts")).VIGELANDSPARKEN, own("vigelandsparken", R.VIGELANDSPARKEN_ROUTE)],
  ["korketrekkeren", (await imp("levels/korketrekkeren.ts")).KORKETREKKEREN, own("korketrekkeren", R.KORKETREKKEREN_ROUTE)],
  ["ostensjovannet", (await imp("levels/ostensjovannet.ts")).OSTENSJOVANNET, own("ostensjovannet", R.OSTENSJOVANNET_ROUTE)],
  ["bjorvika", (await imp("levels/bjorvika.ts")).BJORVIKA, own("bjorvika", R.BJORVIKA_ROUTE)],
  ["gamlebyen", (await imp("levels/gamlebyen.ts")).GAMLEBYEN, own("gamlebyen", R.GAMLEBYEN_ROUTE)],
  // The encore (order 29): every rune is held, so he has the pole and the shield.
  ["encore", (await imp("levels/encore.ts")).ENCORE, own("encore", R.ENCORE_ROUTE)],
] as const;
export const POLE = new Set(["akerselva", "nordmarka", "stortinget", "ekeberg", "nabolaget", "bygdoy", "vigelandsparken", "korketrekkeren", "ostensjovannet", "bjorvika", "gamlebyen", "encore"]);

